(() => {
  const panel = document.getElementById('buyer-studio');
  if (!panel) return;
  const tabs = [...panel.querySelectorAll('.bs-picker button')];
  const options = [...panel.querySelectorAll('.bs-choice')];
  const quote = panel.querySelector('.bs-go');
  const live = panel.querySelector('.bs-live');
  const date = panel.querySelector('input[type=date]');
  const fitting = panel.querySelector('select');
  if (!quote || !tabs.length || tabs.length !== options.length) return;
  let active = 0;

  // A lazy image inside a hidden choice may not start loading until the first click.
  // Warm only this panel's photos as it approaches the viewport.
  function preparePhoto(img) {
    const status = document.createElement('div');
    status.className = 'bs-photo-status';
    const message = document.createElement('span');
    message.setAttribute('role', 'status');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Retry photo';
    status.append(message, retry);
    img.after(status);
    const source = new URL(img.src);
    let attempts = 0;
    let timer;
    function loaded() {
      clearTimeout(timer);
      status.hidden = true;
    }
    function unavailable() {
      clearTimeout(timer);
      message.textContent = 'Photo unavailable';
      retry.hidden = false;
    }
    function loading() {
      clearTimeout(timer);
      message.textContent = 'Loading photo…';
      retry.hidden = true;
      timer = setTimeout(unavailable, 12000);
    }
    function reload() {
      loading();
      attempts++;
      if (source.protocol !== 'file:') source.searchParams.set('photo_retry', attempts);
      img.src = source.href;
    }
    retry.addEventListener('click', reload);
    img.addEventListener('load', loaded);
    img.addEventListener('error', () => attempts === 0 ? reload() : unavailable());
    loading();
    img.loading = 'eager';
    if (img.complete) {
      if (img.naturalWidth) loaded();
      else reload();
    }
  }
  let observer;
  let prepared = false;
  function preparePhotos() {
    if (prepared) return;
    prepared = true;
    observer?.disconnect();
    panel.querySelectorAll('.bs-photo img').forEach(preparePhoto);
  }
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) preparePhotos();
    }, { rootMargin: '500px 0px' });
    observer.observe(panel);
  } else {
    preparePhotos();
  }

  function display(index, announce) {
    if (announce) preparePhotos();
    active = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-pressed', String(index === i));
      options[i].hidden = i !== index;
    });
    if (announce) live.textContent = options[index].querySelector('h3').textContent;
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => display(i, true)));
  if (date) {
    const now = new Date();
    date.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  }
  display(0, false);
  panel.classList.add('bs-ready');

  // Keep buyer-entered dates out of URLs and analytics. The home page consumes this once.
  quote.addEventListener('click', event => {
    if (date && !date.reportValidity()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const choice = options[active];
    const summary = choice.dataset.brief + (fitting ? ' Preferred attachment — ' + fitting.value + '.' : '');
    try {
      sessionStorage.setItem('peimiQuoteCategory', quote.dataset.quoteCategory);
      sessionStorage.setItem('peimiBuyerBrief', JSON.stringify({
        time: Date.now(), category: quote.dataset.quoteCategory,
        note: summary, date: date?.value || ''
      }));
      sessionStorage.removeItem('peimiQuoteProduct');
    } catch (_) {
      // Only add the public category on a real click when storage is blocked.
      const fallback = new URL(quote.href);
      fallback.searchParams.set('category', quote.dataset.quoteCategory);
      quote.href = fallback.href;
    }
  }, true);
})();
