// Thoughts page: builds the sidebar from the <article> elements in the DOM
// and shows one at a time. Adding a post means adding an article, nothing else.
(function () {
  var root = document.documentElement;
  var reader = document.getElementById('reader');
  var toc = document.getElementById('toc');
  if (!reader || !toc) return;

  var posts = Array.prototype.slice.call(reader.querySelectorAll('article'));
  if (!posts.length) return;

  // --- sidebar ---------------------------------------------------

  var links = posts.map(function (post) {
    var link = document.createElement('a');
    link.href = '#' + post.id;
    link.className = 'toc-item';
    link.innerHTML =
      '<span class="toc-title">' + post.dataset.title + '</span>' +
      '<span class="toc-date meta">' + post.dataset.date + '</span>';
    toc.appendChild(link);
    return link;
  });

  // --- routing ---------------------------------------------------

  var baseTitle = 'Thoughts · Ibrahim Sheikh';

  function show(id, push) {
    var index = posts.findIndex(function (p) { return p.id === id; });
    if (index === -1) index = 0;

    posts.forEach(function (post, i) {
      post.hidden = i !== index;
      if (i === index) {
        // Retrigger the entrance animation on every switch.
        post.classList.remove('enter');
        void post.offsetWidth;
        post.classList.add('enter');
      }
    });

    links.forEach(function (link, i) {
      link.classList.toggle('current', i === index);
      if (i === index) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    document.title = posts[index].dataset.title + ' · ' + baseTitle;
    if (push && location.hash !== '#' + posts[index].id) {
      history.pushState(null, '', '#' + posts[index].id);
    }
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      show(link.hash.slice(1), true);
      reader.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  });

  window.addEventListener('popstate', function () {
    show(location.hash.slice(1), false);
  });

  show(location.hash.slice(1), false);

  // --- theme -----------------------------------------------------

  var button = document.getElementById('theme');
  if (button) {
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
  }
})();
