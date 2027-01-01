(() => {
  'use strict';
  const dialog = document.getElementById('pm-list');
  const form = document.getElementById('quoteForm');
  if (!dialog || !form || !Array.isArray(window.peimiStyles)) return;

  const styles = new Map(window.peimiStyles.map(item => [String(item.id), item]));
  const rows = dialog.querySelector('.pm-list-rows');
  const apply = dialog.querySelector('.pm-list-apply');
  const browse = dialog.querySelector('.pm-list-browse');
  const category = form.querySelector('#productCategory');
  const quantity = form.querySelector('#quote-quantity');
  const summary = dialog.querySelector('#pm-list-summary').content.firstElementChild.cloneNode(true);
  const details = summary.querySelector('textarea');
  const storageKey = 'peimi.shortlist.v1';
  const saved = new Map();
  let applied = null;
  let previous = null;

  // Only trusted catalog entries are rendered. Store estimates, never buyer contact details.
  try {
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(items)) {
      for (const pair of items) {
        if (!Array.isArray(pair) || !styles.has(pair[0])) continue;
        const [id, units] = pair;
        saved.set(id, Number.isInteger(units) && units > 0 && units <= 999999999 ? units : null);
      }
    }
  } catch { /* Browsing without local storage still works. */ }

  function updateButtons() {
    document.querySelectorAll('[data-save]').forEach(button => {
      const id = button.dataset.save;
      if (!styles.has(id)) return;
      button.setAttribute('aria-pressed', String(saved.has(id)));
      button.classList.toggle('pm-list-saved', saved.has(id));
      button.setAttribute('aria-label', (saved.has(id)?'Remove ':'Save ') + styles.get(id).name + (saved.has(id)?' from shortlist':' to shortlist'));
    });
    document.querySelectorAll('[data-list]').forEach(button => {
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
      button.querySelectorAll('[data-count]').forEach(badge => {
        badge.textContent = String(saved.size);
        badge.hidden = !saved.size;
        button.setAttribute('aria-label', 'View shortlist, ' + saved.size + (saved.size === 1 ? ' style' : ' styles'));
      });
    });
  }

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { /* Session only. */ }
  }

  function updateTotal() {
    const total = [...saved.values()].reduce((sum, n) => sum + n, 0);
    const label = saved.size === 1 ? '1 style' : saved.size + ' styles';
    dialog.querySelector('.pm-list-total').textContent = saved.size
      ? label + (total ? ' · ' + total.toLocaleString('en-US') + ' units entered' : '') : '';
    return total;
  }

  function renderRows() {
    const empty = !saved.size;
    rows.replaceChildren();
    rows.hidden = empty;
    apply.hidden = empty;
    apply.textContent = applied ? 'Update inquiry' : 'Continue to inquiry';
    browse.textContent = empty ? 'Explore styles' : 'Keep browsing';
    dialog.querySelector('#pm-list-help').textContent = empty
      ? 'Select the heart on a product to save it here and request a quote for several styles together.'
      : 'Enter an estimated quantity for each style. We’ll confirm minimums and pricing when we reply.';
    for (const [id, units] of saved) {
      const item = styles.get(id);
      const row = dialog.querySelector('#pm-list-item').content.firstElementChild.cloneNode(true);
      row.dataset.styleId = id;
      row.querySelector('img').src = item.image;
      row.querySelector('strong').textContent = item.name;
      row.querySelector('button').setAttribute('aria-label', 'Remove ' + item.name + ' from shortlist');
      const field = row.querySelector('input');
      field.setAttribute('aria-label', 'Estimated units for ' + item.name);
      field.value = units ?? '';
      rows.append(row);
    }
    updateTotal();
  }

  function setCategory(value) {
    category.value = value;
    category.dispatchEvent(new Event('change', {bubbles:true}));
  }

  function detach(restore) {
    summary.remove();
    quantity.readOnly = false;
    if (restore && previous) {
      quantity.value = previous.quantity;
      setCategory(previous.category);
    }
    previous = null;
    applied = null;
  }

  // A saved list never overwrites the inquiry on load or on a single-product referral.
  function syncQuote() {
    const categories = new Set([...applied.keys()].map(id => styles.get(id).category));
    setCategory(categories.size === 1 ? [...categories][0] : 'Multiple Categories');
    const total = [...applied.values()].reduce((sum, n) => sum + n, 0);
    quantity.value = total.toLocaleString('en-US') + ' pcs total';
    quantity.readOnly = true;
    details.value = [...applied].map(([id,n]) => styles.get(id).name + ' — ' + n + ' pcs').join('\n');
    details.rows = Math.min(8, applied.size * 2);
  }

  function toggle(id) {
    if (!styles.has(id)) return;
    if (saved.has(id)) {
      saved.delete(id);
      if (applied?.has(id)) {
        applied.delete(id);
        if (!applied.size) detach(true);
        else syncQuote();
      }
    } else saved.set(id,200);
    persist();
    updateButtons();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-save],[data-list]');
    if (!button) return;
    event.preventDefault();
    if (button.hasAttribute('data-save')) {
      toggle(button.dataset.save);
      return;
    }
    const otherDialog = button.closest('dialog[open]');
    if (otherDialog) otherDialog.close();
    renderRows();
    dialog.showModal();
  });

  dialog.querySelector('.pm-list-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  rows.addEventListener('input', event => {
    const field = event.target;
    const id = field.closest('.pm-list-row').dataset.styleId;
    saved.set(id, field.validity.valid ? field.valueAsNumber : null);
    persist();
    updateTotal();
  });
  rows.addEventListener('click', event => {
    const remove = event.target.closest('.pm-list-remove');
    if (!remove) return;
    const row = remove.closest('.pm-list-row');
    const next = row.nextElementSibling || row.previousElementSibling;
    toggle(row.dataset.styleId);
    row.remove();
    if (!saved.size) {
      renderRows();
      browse.focus();
    } else {
      updateTotal();
      next.querySelector('input').focus();
    }
  });
  rows.addEventListener('submit', event => { event.preventDefault(); apply.click(); });
  browse.addEventListener('click', event => {event.preventDefault();dialog.close();document.querySelector('[data-open="catalog"]').click()});
  apply.addEventListener('click', event => {
    if (!saved.size || !rows.reportValidity()) {
      event.preventDefault();
      return;
    }
    if (!previous) previous = {quantity:quantity.value,category:category.value};
    applied = new Map(saved);
    form.dispatchEvent(new CustomEvent('peimi:apply-styles'));
    form.querySelector('#quote-form-help').after(summary);
    syncQuote();
    updateButtons();
    dialog.close();
    requestAnimationFrame(() => {
      if (innerWidth <= 720) form.scrollIntoView();
      form.querySelector('#quote-email').focus({preventScroll:true});
    });
  });
  summary.querySelector('.pm-list-detach').addEventListener('click', () => {
    detach(true);
    quantity.focus();
  });
  // Keep saved styles in the shortlist. A single sample must not carry a bulk order total.
  form.addEventListener('peimi:sample', () => {
    if (applied) detach(true);
  }, true);
  form.addEventListener('peimi:quote-sent', () => {
    if (!applied) return;
    for (const [id,n] of applied) if (saved.get(id) === n) saved.delete(id);
    detach(false);
    persist();
    updateButtons();
  });
  document.addEventListener('peimi:styles-rendered', updateButtons);
  document.querySelector('.tools .btn').addEventListener('click', event=>{
    if(saved.size){event.preventDefault();renderRows();dialog.showModal();}
  });
  updateButtons();
})();
