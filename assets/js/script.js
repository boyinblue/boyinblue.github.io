(function () {
  function toggle(btn, panel, onOpen) {
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      if (panel.id === 'search-panel') panel.hidden = !open;
      else panel.classList.toggle('open', open);
      if (open && onOpen) onOpen();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.click(); btn.focus(); }
    });
  }
  var nav = document.getElementById('site-nav');
  var input = document.getElementById('search-input');
  toggle(document.getElementById('menu-open'), nav);
  toggle(document.getElementById('search-open'), document.getElementById('search-panel'), function () { input.focus(); });

  if (nav) Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
    if (a.pathname === location.pathname) a.setAttribute('aria-current', 'page');
  });

  // 넓은 표가 화면을 밀어내지 않도록 감싼다
  Array.prototype.forEach.call(document.querySelectorAll('.prose table'), function (t) {
    if (t.closest('.highlight, .table-wrap')) return;
    var w = document.createElement('div');
    w.className = 'table-wrap'; w.tabIndex = 0;
    t.parentNode.insertBefore(w, t); w.appendChild(t);
  });

  if (window.SimpleJekyllSearch && input) window.SimpleJekyllSearch({
    searchInput: input,
    resultsContainer: document.getElementById('results-container'),
    json: '/search.json',
    searchResultTemplate: '<li><a href="{url}">{title}</a></li>',
    noResultsText: '<li>찾는 글이 없습니다.</li>',
    limit: 30,
    fuzzy: false
  });
})();
