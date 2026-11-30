import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const DECK_DRIVERS = Object.freeze([
  {parser:'ptcg-city-official',game:'ptcg',store:'auto-data/ptcg-decks.json',output:'ptcg-auto-decks.js',module:'./ptcg-adapter.mjs',collect:'collectPtcgDelta',merge:'mergePtcgDecks',render:'renderPtcgDelta',feed:'toPtcgFeedItems'},
  {parser:'opcg-topdecks',game:'opcg',store:'auto-data/opcg-decks.json',output:'opcg-auto-decks.js',module:'./opcg-adapter.mjs',collect:'collectOpcgDelta',merge:'mergeOpcgDecks',render:'renderOpcgDelta',feed:'toOpcgFeedItems'},
  {parser:'ua-official-recipes',game:'unionarena',store:'auto-data/ua-official-decks.json',output:'ua-auto-decks.js',module:'./ua-adapter.mjs',collect:'collectUaDelta',merge:'mergeUaDecks',render:'renderUaDelta',feed:'toUaFeedItems'}
]);
export const GENERATED_OUTPUTS = Object.freeze([
  'data-pipeline/auto/approved.json','auto-data/gcg-events.json','gcg-auto-events.js',
  'activity-feed.json','data-pipeline/feed-first-collected.json',
  ...DECK_DRIVERS.flatMap(d=>[d.store,d.output])
]);
const hash=v=>crypto.createHash('sha256').update(v).digest('hex');
const validDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
const plain=v=>String(v??'').replace(/\s+/g,' ').trim();
const safeUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&(!u.port||u.port==='443')?u.href:null;}catch{return null;}};
const canonicalInputs=['gcg-data.js','gcg-x-data.js','gcg-visual-data.js','gcg-jp-recent.js','gcg-preview-increment.js','gcg-event-increment.js','gcg-official-decks.js','decks-data.js','ptcg-jp-recent.js','ptcg-jp-increment.js','ptcg-tw-public.js','ptcg-official-details.js','opcg-data.js','opcg-recent-data.js','opcg-photo-data.js','opcg-eb05-jp.js','opcg-eb05-increment.js','opcg-op18-cards.js','opcg-op18-jp.js','unionarena-data.js','unionarena-recipes.js','unionarena-jp-decks.js','unionarena-catalog.js','unionarena-catalog-jp.js','unionarena-card-details.js','unionarena-recommended.js'];
const atomic=(file,data)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file+'.tmp',JSON.stringify(data,null,2)+'\n');fs.renameSync(file+'.tmp',file);};
export const isDeckParser=parser=>DECK_DRIVERS.some(d=>d.parser===parser);
export function canonicalCatalogFingerprint(site){return hash(JSON.stringify(canonicalInputs.map(file=>[file,fs.existsSync(path.join(site,file))?hash(fs.readFileSync(path.join(site,file))):null])));}

export class DeckStores {
  constructor(site,stateDir,{loadAdapter=d=>import(d.module)}={}){
    this.site=site;this.stateDir=stateDir;this.loadAdapter=loadAdapter;this.stores=new Map();
    for(const d of DECK_DRIVERS){
      const file=path.join(site,d.store),value=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{schemaVersion:1,decks:[]};
      if(value.schemaVersion!==1||!Array.isArray(value.decks))throw Error('Invalid existing '+d.game+' store;refusing to replace');
      this.stores.set(d.game,value);
    }
  }
  fingerprint(){return Object.fromEntries([...this.stores].map(([game,value])=>[game,value.decks]));}
  checkpoint(){for(const d of DECK_DRIVERS)atomic(path.join(this.site,d.store),this.stores.get(d.game));}
  async render(){this.checkpoint();for(const d of DECK_DRIVERS){const adapter=await this.loadAdapter(d);const code=adapter[d.render](this.stores.get(d.game).decks);if(typeof code!=='string')throw Error('invalid_'+d.game+'_render');fs.writeFileSync(path.join(this.site,d.output),code);}}
  async collect(source,body,{now,fetchImpl,fetchBounded,prior={},localDay}={}){
    const d=DECK_DRIVERS.find(x=>x.parser===source.parser);if(!d)throw Error('unsupported_deck_driver');
    const adapter=await this.loadAdapter(d),store=this.stores.get(d.game),oldCount=store.decks.length;
    const cacheDir=path.join(this.stateDir,'detail-pages',hash(source.id).slice(0,20));
    fs.mkdirSync(cacheDir,{recursive:true});let requests=0,cacheHits=0;
    const maxRequests=Math.min(300,Math.max(1,source.maxRequests||100));
    const fetchPage=async(value,options={})=>{
      const url=safeUrl(value),hosts=source.allowedHosts||[];
      if(!url||!hosts.includes(new URL(url).hostname))throw Error('detail_source_host_not_allowed');
      const file=path.join(cacheDir,hash(url)+'.json');let cached;
      try{if(fs.statSync(file).size<=8*1024*1024){const c=JSON.parse(fs.readFileSync(file,'utf8'));if(c.url===url&&c.revision===(source.revision||1)&&c.body?.hash===hash(c.body.text))cached=c;}}catch{}
      const fetched=Date.parse(cached?.fetchedAt),success=Date.parse(prior.lastSuccessAt||'1970-01-01');
      if(cached&&!options.force&&fetched>success&&now.getTime()-fetched>=0&&now.getTime()-fetched<3600000){cacheHits++;return{...cached.body,resumedFromCheckpoint:true};}
      if(++requests>maxRequests)throw Error('detail_request_budget_reached');
      const detailSource={...source,url,parser:options.parser||'public-deck-detail',maxBytes:Math.min(source.maxBytes||4*1024*1024,options.maxBytes||4*1024*1024),timeoutMs:Math.min(20000,options.timeoutMs||20000),allowedHosts:hosts};
      const result=await fetchBounded(detailSource,cached?{etag:cached.body.etag,lastModified:cached.body.lastModified,parserRevision:cached.revision}:{},{fetchImpl,force:Boolean(options.force)});
      if(result.notModified){if(!cached)throw Error('detail_304_without_checkpoint');return{...cached.body,notModified:false,revalidatedAt:now.toISOString()};}
      const saved={url,revision:source.revision||1,fetchedAt:now.toISOString(),body:result};
      if(fs.existsSync(file)||fs.readdirSync(cacheDir).length<400)atomic(file,saved);
      return result;
    };
    const result=await adapter[d.collect]({body,source,site:this.site,now,fetchImpl,fetchPage,existingDecks:store.decks});
    if(!Array.isArray(result?.decks))throw Error('invalid_'+d.game+'_adapter_result');
    const merged=adapter[d.merge](structuredClone(store.decks),result.decks);
    if(!Array.isArray(merged?.decks)||merged.decks.length<oldCount)throw Error('deck_merge_would_discard_existing_data');const mergedRecords=new Set(merged.decks.map(row=>JSON.stringify(row)));if(store.decks.some(row=>!mergedRecords.has(JSON.stringify(row))))throw Error('deck_merge_would_discard_existing_data');const storedBySource=new Map(merged.decks.flatMap(row=>[row.sourceUrl,row.url,row.recipe].filter(Boolean).map(url=>[url,row])));
    const pending=[...(result.pending||[]),...(merged.pending||[])].map(row=>({sourceId:source.id,sourceUrl:safeUrl(row.sourceUrl||row.url)||source.url,title:plain(row.title||row.name||row.deckCode).slice(0,300),reason:plain(row.reason||row.reasons?.join(';')||'deck_conflict_or_incomplete').slice(0,500),checkedAt:now.toISOString()}));
    const feed=[];
    const feedRows=typeof adapter[d.feed]==='function'?adapter[d.feed](merged.decks,{source}):result.feedItems||(d.game==='unionarena'?result.decks.map(row=>({title:[row.series,row.title].filter(Boolean).join(' · '),sourceUrl:row.recipe,publishedOn:row.publishedOn??null,sourceUpdatedOn:row.sourceUpdatedOn??null,sourceLanguage:row.language||source.language,printEdition:row.printLanguage||'unknown',semanticKey:'ua-official|'+row.deckCode,usageEligible:false})):[]);
    for(const row of feedRows){
      const sourceUrl=safeUrl(row.sourceUrl),title=plain(row.title),publishedOn=row.publishedOn==null?null:row.publishedOn,eventOn=row.eventOn==null?null:row.eventOn;
      if(!sourceUrl||!(source.linkHosts||source.allowedHosts).includes(new URL(sourceUrl).hostname)||title.length<4||title.length>400||publishedOn&&(!validDate(publishedOn)||publishedOn>localDay(now))||eventOn&&(!validDate(eventOn)||eventOn>localDay(now))){pending.push({sourceId:source.id,sourceUrl:sourceUrl||source.url,title:title.slice(0,300),reason:'invalid_deck_feed_metadata',checkedAt:now.toISOString()});continue;}
      const stored=storedBySource.get(row.sourceUrl);const originalCheck=row.verifiedOn||stored?.checked||stored?.checkedOn;
      feed.push({game:d.game,type:'deck',title,sourceUrl,sourceName:source.name,sourceLanguage:row.sourceLanguage||source.language||'unknown',printEdition:row.printEdition||'unknown',publishedOn,eventOn,sourceUpdatedOn:validDate(row.sourceUpdatedOn)?row.sourceUpdatedOn:null,verifiedOn:validDate(originalCheck)?originalCheck:localDay(now),status:'verified',sourceScope:d.game==='unionarena'?'official-recommended':'complete-deck',usageEligible:d.game==='unionarena'?false:row.usageEligible!==false,internalUrl:d.game+'-decks.html',semanticKey:row.semanticKey||source.id+'|'+sourceUrl,firstCollectedOn:localDay(now),aliases:row.aliases||[],ingestEvidence:{...(row.ingestEvidence||{}),schemaVersion:1,sourceId:source.id,sourceUrl,evidenceUrl:body.url,fetchedAt:row.ingestEvidence?.fetchedAt||stored?.ingestEvidence?.fetchedAt||now.toISOString(),indexFetchedAt:now.toISOString(),indexSha256:body.hash,contentSha256:body.hash,adapter:source.parser,verification:'complete-deck',deckRole:d.game==='unionarena'?'official-recommended':'source-reported-event'}});
    }
    store.decks=merged.decks;
    return{decksAdded:store.decks.length-oldCount,pending,feedItems:feed,meta:{...(result.meta||{}),detailRequests:requests,resumedDetailPages:cacheHits}};
  }
}