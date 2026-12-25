(() => {
  // A failed replacement should never leave an empty tile or retry indefinitely.
  for (const image of document.querySelectorAll('img[data-cover-fallback]')) {
    const restore = () => {
      const fallback = image.dataset.coverFallback;
      if (!fallback) return;
      image.removeAttribute('data-cover-fallback');
      image.removeAttribute('title');
      image.removeAttribute('style');
      image.src = fallback;
    };
    image.addEventListener('error', restore, {once: true});
    if (image.complete && !image.naturalWidth) restore();
  }
})();
