/* On-device GCG recognition. Match independent cost/level corners and visible
   artwork patches. The reference file has no user images or photo metadata. */
(()=>{
'use strict';
const rgb=['Blue','Green','White','Red','Purple'],PI=Math.PI;
const load=data=>{
 const a=new Uint8Array(data),cards=[],digits=[[],[]];
 if(a[0]!==71||a[1]!==67||a[2]!==71||a[3]!==1||a[5]!==25||a[6]!==21)throw Error('Reference file');
 let i=8;
 for(let j=0;j<a[4];j++,i+=101){
  const v=a.slice(i+2,i+101),m=v.reduce((s,x)=>s+x,0)/99;
  const dir=Float32Array.from(v,x=>x-m),len=Math.sqrt(dir.reduce((s,x)=>s+x*x,0));
  digits[a[i]].push({n:a[i+1],v:dir.map(x=>x/len)});
 }
 for(;i+1066<=a.length;i+=1066){
  const code=String.fromCharCode(...a.slice(i,i+12)).split('\0')[0],art=new Float32Array(525*3);
  for(let j=0;j<525;j++){
   const u=a[i+16+j*2]|a[i+17+j*2]<<8;
   const r=(u>>11)*8,g=((u>>5)&63)*4,b=(u&31)*8;
   art[j*3]=.3*r+.55*g+.15*b;art[j*3+1]=r-g;art[j*3+2]=b-g;
  }
  cards.push({code,lv:a[i+12],cost:a[i+13],color:rgb[a[i+14]],art});
 }
 if(!cards.length||i!==a.length)throw Error('Incomplete reference');
 return {digits,cards};
};
// Connected strokes nominate pairs of digits even when the outer card edges touch.
function components(luma,w,h,t,neg){
 const mark=new Uint8Array(luma.length),q=new Int32Array(luma.length),items=[];
 for(let i=0;i<mark.length;i++)mark[i]=+(neg?luma[i]<t:luma[i]>t);
 const min=Math.max(6,Math.round(Math.min(w,h)/155)),max=Math.max(w,h)/4;
 for(let i=0;i<mark.length;i++){
  if(!mark[i])continue;
  let left=w,right=-1,top=h,bottom=-1,n=1;
  q[0]=i;mark[i]=0;
  for(let k=0;k<n;k++){
   const u=q[k],x=u%w,y=(u/w)|0;
   if(x<left)left=x;if(x>right)right=x;if(y<top)top=y;if(y>bottom)bottom=y;
   for(let v=u-w;v<=u+w;v+=w)for(let j=v-1;j<=v+1;j++)if(mark[j]){mark[j]=0;q[n++]=j}
  }
  const dx=right-left+1,dy=bottom-top+1,big=Math.max(dx,dy);
  if(big<min||big>max||Math.min(dx,dy)<big*.23||n<dx*dy*.14||n>dx*dy*.94)continue;
  items.push({x:(left+right)*.5,y:(top+bottom)*.5,n,big});
 }
 return items.sort((a,b)=>b.n-a.n).slice(0,800)
}
function pose(x,y,s,a){
 const c=Math.cos(a)*s,d=Math.sin(a)*s;
 return {x,y,s,a,c,d,ox:x-c*57+d*89,oy:y-d*57-c*89};
}
const at=(p,x,y,w)=>Math.round(p.ox+x*p.c-y*p.d)+w*Math.round(p.oy+x*p.d+y*p.c);
const rim=[[26,16],[22,50],[26,86],[86,89],[87,68],[86,114],[40,24],[53,53],[15,32],[22,119]];
function background(p,im,neg){
 let r=0,g=0,b=0;
 const {w,h,v}=im;
 for(const [x,y] of rim){
  const u=4*at(p,x,y,w);
  if(u<0||u>=v.length)return;
  r+=v[u];g+=v[u+1];b+=v[u+2];
 }
 r/=rim.length;g/=rim.length;b/=rim.length;
 const span=Math.max(r,g,b)-Math.min(r,g,b);
 if(neg)return span<65&&Math.min(r,g,b)>118?'White':null;
 if(span<42)return;
 if(g>r&&g>b)return 'Green';
 if(r>g&&r>b&&r-b>35)return 'Red';
 return g>r?'Blue':'Purple';
}
function digit(p,im,k,neg,bank){
 const {w}=im,l=neg?im.max:im.min,x=k?28:50,y=k?56:10,dx=(k?58:40)/9,dy=(k?66:44)/11;
 let sum=0,ss=0,i=0;const v=new Float32Array(99);
 for(let j=0;j<11;j++)for(let m=0;m<9;m++){
  const z=l[at(p,x+(m+.5)*dx,y+(j+.5)*dy,w)];
  if(z===undefined)return null;
  const u=neg?255-z:z;
  v[i++]=u;sum+=u;ss+=u*u;
 }
 const len=Math.sqrt(Math.max(0,ss-sum*sum/99));
 if(len<130)return null;
 let best=-1,num,second=-1;
 for(const ref of bank[k]){
  let n=0;for(let j=0;j<99;j++)n+=v[j]*ref.v[j];
  n/=len;
  if(n>best){second=best;best=n;num=ref.n}else if(n>second)second=n;
 }
 return {score:best,n:num,gap:best-second};
}
function evalPose(p,im,neg,bank){
 const color=background(p,im,neg);if(!color)return;
 const cost=digit(p,im,1,neg,bank);if(!cost||cost.score<.25)return;
 const lv=digit(p,im,0,neg,bank);if(!lv||lv.score<.15)return;
 return {...p,color,cost:cost.n,lv:lv.n,score:lv.score*.43+cost.score*.57,quality:[lv.score,cost.score],gap:[lv.gap,cost.gap]};
}
function corners(im,bank){
 const {w,h,max,min}=im,hits=[];
 for(const [t,neg] of [[165,false],[208,false],[120,false],[90,false],[192,true],[140,true]]){
  const parts=components(neg?max:min,w,h,t,neg);
  for(const c of parts){
   if(c.big<10)continue;
   for(const u of parts){
    if(u.n>c.n*.92)continue;if(u.n<c.n*.087)break;
    const dx=c.x-u.x,dy=c.y-u.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<c.big*.68||d>c.big*1.45||d<u.big*1.18||d>u.big*2.4)continue;
    const a=Math.atan2(dy,dx)-Math.atan2(58,-14),s=d/60;
    const fit=evalPose(pose(c.x,c.y,s,a),im,neg,bank);
    if(fit&&fit.score>.38)hits.push(fit);
    // In two-digit corners the trailing zero is a separate component.
    // Recenter that stroke pair before comparing both full glyphs.
    if(c.big>=d*.82&&u.big<d*.7&&u.n<c.n*.59){
     const turn=Math.atan2(dy,dx)-Math.atan2(58,-10),scale=d/59;
     const two=evalPose(pose(c.x-12*scale*Math.cos(turn),c.y-12*scale*Math.sin(turn),scale,turn),im,neg,bank);
     if(two?.cost>=10&&two.lv>=10&&two.score>.55)hits.push(two);
    }
   }
  }
 }
 const res=[];
 for(const seed of hits.sort((a,b)=>b.score-a.score).slice(0,175)){
  if(res.some(p=>Math.hypot(p.x-seed.x,p.y-seed.y)<p.s*38))continue;
  let p=seed;
  for(const step of [1,.5,.25]){
   for(const [dx,dy,da,ds] of [[0,0,.07,0],[0,0,0,.06],[3,0,0,0],[0,3,0,0],[0,0,.045,0],[0,0,0,.04]]){
    const start=p;
    for(const z of [-2,-1,1,2]){
     const m=step*z,q=evalPose(pose(start.x+m*dx*start.s,start.y+m*dy*start.s,start.s*(1+ds*m),start.a+da*m),im,start.color==='White',bank);
     if(q&&q.score>p.score)p=q;
    }
   }
  }
  if(p.score>.65&&Math.min(...p.quality)>.48)res.push(p);
  if(res.length>=18)break;
 }
 return res.sort((a,b)=>a.x-b.x);
}
function prepare({data:v,width:w,height:h}){
 const min=new Uint8Array(w*h),max=new Uint8Array(w*h);
 for(let i=0,j=0;i<w*h;i++,j+=4){min[i]=Math.min(v[j],v[j+1],v[j+2]);max[i]=Math.max(v[j],v[j+1],v[j+2])}
 return {min,max,v,w,h};
}
function match(im,db,p,poses){
 if(p.score<.735)return [];
 const {w,h,v}=im;
 const primary=db.cards.filter(c=>c.color===p.color&&c.lv===p.lv&&c.cost===p.cost);
 const nearby=poses.filter(q=>{
  const x=q.ox-p.ox,y=q.oy-p.oy;
  const nx=(x*p.c+y*p.d)/(p.s*p.s),ny=(y*p.c-x*p.d)/(p.s*p.s);
  return q.score>.79&&q.s>p.s*.53&&q.s<p.s*1.65&&nx>56&&nx<630&&Math.abs(ny)<320;
 });
 const rows=[],samples=new Float32Array(525*3);
 let l=0;
 for(let j=1;j<21;j++)for(let i=2;i<24;i++){
  if(j<=5&&i<=4)continue;
  const a=12+i*24,b=12+j*24,x=p.ox+a*p.c-b*p.d,y=p.oy+a*p.d+b*p.c;
  if(x<12||x>w-12||y<12||y>h-12)continue;
  if(nearby.some(q=>{
   const dx=x-q.ox,dy=y-q.oy,u=(dx*q.c+dy*q.d)/(q.s*q.s),t=(dy*q.c-dx*q.d)/(q.s*q.s);
   return u>-6&&u<615&&t>-12&&t<850;
  }))continue;
  rows.push({x:a-57,y:b-89,start:3*(j*25+i)});
  l++;
 }
 if(l<21)return [];
 const scores=new Map();
 const cards=primary.length&&p.score>.865&&Math.min(...p.gap)>.05?primary:db.cards.filter(c=>c.color===p.color&&(c.lv===p.lv||c.cost===p.cost));
 function test(scale,angle,tilt,aspect,options){
  const c=Math.cos(p.a+angle)*p.s*scale,d=Math.sin(p.a+angle)*p.s*scale;
  let r0=0,g0=0,b0=0,sum2=0,k=0;
  const pad=Math.round(6*p.s);
  for(const r of rows){
   const x=Math.max(pad,Math.min(w-pad-1,Math.round(p.x+(r.x+tilt*r.y)*c-r.y*d*aspect)));
   const y=Math.max(pad,Math.min(h-pad-1,Math.round(p.y+(r.x+tilt*r.y)*d+r.y*c*aspect)));
   let red=0,green=0,blue=0;
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const z=4*(x+i*pad+w*(y+j*pad));
    red+=v[z];green+=v[z+1];blue+=v[z+2];
   }
   red/=9;green/=9;blue/=9;
   const a=.30*red+.55*green+.15*blue,b=red-green,f=blue-green;
   samples[k++]=a;samples[k++]=b;samples[k++]=f;r0+=a;g0+=b;b0+=f;
   sum2+=a*a+.47*(b*b+f*f);
  }
  const spread=sum2-(r0*r0+.47*(g0*g0+b0*b0))/l;
  if(spread<l*105)return;
  for(const item of options){
   const art=item.art;
   let u=0,m=0,n=0,ab=0,aa=0,k=0;
   for(const row of rows){
    const i=row.start,a=art[i],b=art[i+1],f=art[i+2];
    u+=a;m+=b;n+=f;
    aa+=a*a+.47*(b*b+f*f);
    ab+=a*samples[k++]+.47*(b*samples[k++]+f*samples[k++]);
   }
   const corr=(ab-(r0*u+.47*(g0*m+b0*n))/l)/Math.sqrt(spread*Math.max(1,aa-(u*u+.47*(m*m+n*n))/l));
   const score=corr-.08*((item.lv!==p.lv)+(item.cost!==p.cost));
   if(score>(scores.get(item.code)?.score??0))scores.set(item.code,{code:item.code,score,scale,angle,cells:l});
  }
 }
 for(const s of [.9,.97,1.04,1.11])for(const a of [-.115,-.055,0,.055,.115])test(s,a,0,1,cards);
 const best=[...scores.values()].sort((a,b)=>b.score-a.score).slice(0,4);
 for(const r of best){
  const set=cards.filter(c=>c.code===r.code);
  for(const d of [-.05,0,.05])for(const a of [-.03,0,.03])for(const z of [-.06,0,.06])test(r.scale,r.angle+a,d,1+z,set)
 }
 return [...scores.values()].sort((a,b)=>b.score-a.score);
}
function identify(im,db){
 const poses=corners(im,db.digits),out=[];
 for(const p of poses){
  const [first,next]=match(im,db,p,poses);
  if(!first||first.score<.52||p.score<.76)continue;
  const gap=first.score-(next?.score||0);
  if(gap<.06||first.cells<32||p.score<.84&&first.score<.69)continue;
  const strong=gap>.17&&first.score>.66&&p.score>.84&&first.cells>=48;
  out.push({code:first.code,x:p.x/im.w,y:p.y/im.h,strong});
 }
 return out;
}
self.FanVision={load,prepare,corners,pose,match,identify};
})();
