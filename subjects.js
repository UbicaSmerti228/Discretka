(() => {
  const picker = document.querySelector('.subjects');
  const current = picker.dataset.choice;
  let timer;
  function reset() {
    clearTimeout(timer);
    timer = null;
    picker.dataset.choice = current;
  }
  // Обычные ссылки сохраняют навигацию с клавиатуры и открытие в новой вкладке.
  picker.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute('aria-current')) { reset(); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (timer) return;
    picker.dataset.choice = link.dataset.subject;
    timer = setTimeout(() => location.assign(link.href), 265);
  });
  window.addEventListener('pageshow', reset);
  window.addEventListener('pagehide', reset);
})();
