/* joegarvin.com light and dark theme. Loaded in the head of every page so the saved choice applies before the page is drawn.
   Any button with data-theme-set="light" or "dark" switches it; the choice is kept in localStorage. */
(function () {
  var root = document.documentElement, KEY = 'jg.theme';
  try { if (localStorage.getItem(KEY) === 'dark') root.classList.add('dark'); } catch (e) {}
  function mark() {
    var dark = root.classList.contains('dark');
    document.querySelectorAll('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-theme-set') === 'dark') === dark)); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-set]'); if (!b) return;
    var dark = b.getAttribute('data-theme-set') === 'dark';
    root.classList.toggle('dark', dark);
    try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (err) {}
    mark();
  });
  document.addEventListener('DOMContentLoaded', mark);
})();
