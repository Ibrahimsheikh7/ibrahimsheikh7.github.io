// Theme toggle. Initial theme is applied inline in <head> to avoid a flash;
// this only handles the click and remembers the choice.
(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme');
  if (!button) return;

  button.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (dark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
})();
