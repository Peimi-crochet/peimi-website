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

  function display(index, announce) {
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
