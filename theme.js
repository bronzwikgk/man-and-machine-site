(() => {
  const key = 'man-and-machine.theme';
  const root = document.documentElement;
  let control;
  function apply(value) {
    const light = value === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    if (control) {
      control.setAttribute('aria-pressed', String(light));
      control.title = light ? 'Switch to dark theme' : 'Switch to light theme';
    }
  }
  function restore() {
    try { apply(localStorage.getItem(key)); }
    catch { apply(root.dataset.theme); }
  }
  restore();
  document.addEventListener('DOMContentLoaded', () => {
    control = document.querySelector('body > header > button');
    apply(root.dataset.theme);
    control.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); }
      catch { /* The switch still works when storage is disabled. */ }
    });
  });
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
})();
