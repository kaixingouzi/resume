(function () {
  var html = document.documentElement;

  /* ===== 主题色 ===== */
  var savedColor = localStorage.getItem('themeColor') || 'green';
  html.dataset.color = savedColor;
  var colorDots = document.querySelectorAll('.color-dot');
  function setColorDotActive(color) {
    for (var i = 0; i < colorDots.length; i++) {
      colorDots[i].classList.toggle('active', colorDots[i].dataset.color === color);
    }
  }
  setColorDotActive(savedColor);

  var paletteBtn = document.getElementById('paletteBtn');
  var palettePanel = document.getElementById('palettePanel');
  paletteBtn.onclick = function (e) {
    e.stopPropagation();
    palettePanel.classList.toggle('open');
  };
  for (var i = 0; i < colorDots.length; i++) {
    colorDots[i].onclick = function (e) {
      e.stopPropagation();
      var color = this.dataset.color;
      html.dataset.color = color;
      localStorage.setItem('themeColor', color);
      setColorDotActive(color);
    };
  }
  document.addEventListener('click', function () {
    palettePanel.classList.remove('open');
  });
  palettePanel.onclick = function (e) { e.stopPropagation(); };

  /* ===== 黑夜/白天 ===== */
  var themeBtn = document.getElementById('themeBtn');
  var savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') html.classList.add('dark');
  themeBtn.onclick = function () {
    html.classList.toggle('dark');
    var isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  /* ===== 历史文档 ===== */
  function escapeDocText(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function renderDocCards() {
    var docs = window.RESUME_DOCS || {};
    var ids = Object.keys(docs);
    var postListEl = document.getElementById('postList');
    if (!postListEl || !ids.length) return;
    var markup = ids.map(function (id) {
      var doc = docs[id];
      var tags = (doc.tags || []).map(function (tag) {
        return '<span class="post-tag"># ' + escapeDocText(tag) + '</span>';
      }).join('');
      var dateHtml = doc.date
        ? '<span class="doc-card-date"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>' + escapeDocText(doc.date) + '</span>'
        : '';
      return '<a class="post-card doc-card no-expand" data-cat="docs" data-doc="' + escapeDocText(id) + '" href="article.html?id=' + encodeURIComponent(id) + '" target="_blank" rel="noopener" aria-label="在新页签打开《' + escapeDocText(doc.title) + '》">' +
        '<div class="doc-card-head">' +
          '<span class="doc-card-kicker">' + escapeDocText(doc.kicker) + '</span>' +
          dateHtml +
        '</div>' +
        '<h2 class="doc-card-title">' + escapeDocText(doc.title) + '</h2>' +
        '<p class="doc-card-summary">' + escapeDocText(doc.summary) + '</p>' +
        '<div class="doc-card-foot">' +
          '<div class="post-tags-row">' + tags + '</div>' +
          '<span class="doc-card-more">阅读全文 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
        '</div>' +
      '</a>';
    }).join('');
    postListEl.insertAdjacentHTML('beforeend', markup);

    var docCount = document.getElementById('docCount');
    if (docCount) docCount.textContent = ids.length;
  }

  renderDocCards();

  var gameCountEl = document.getElementById('gameCount');
  if (gameCountEl && window.RESUME_GAMES) {
    gameCountEl.textContent = Object.keys(window.RESUME_GAMES).length;
  }

  /* ===== 通用收起/展开 ===== */
  function collapseCard(card) {
    if (!card._groups) return;
    card._groups.forEach(function (g) { g.style.display = 'none'; });
    card.classList.remove('open');
  }

  function expandAllCard(card) {
    if (!card._groups) return;
    card._groups.forEach(function (g) { g.style.display = ''; });
    card.classList.add('open');
  }

  /* ===== 初始化每个可展开卡片 ===== */
  var allCards = Array.prototype.slice.call(document.querySelectorAll('.post-card'));
  allCards.forEach(function (card) {
    if (card.classList.contains('no-expand')) return;
    var groups = Array.prototype.slice.call(card.querySelectorAll('.detail-group'));
    if (!groups.length) return;

    card._groups = groups;
    groups.forEach(function (g) { g.style.display = 'none'; });
    card.classList.remove('open');

    /* 右侧箭头按钮 */
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'expand-btn';
    btn.setAttribute('aria-label', '展开或收起');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    card.appendChild(btn);

    function toggleAll() {
      if (card.classList.contains('open')) {
        collapseCard(card);
      } else {
        expandAllCard(card);
      }
    }

    btn.onclick = function (e) {
      e.stopPropagation();
      toggleAll();
    };

    var head = card.querySelector('.post-head');
    var excerpt = card.querySelector('.post-excerpt');
    if (head) head.onclick = toggleAll;
    if (excerpt) excerpt.onclick = toggleAll;

    /* 底部收起按钮 */
    var detailContent = card.querySelector('.detail-content');
    if (detailContent) {
      var cbtn = document.createElement('button');
      cbtn.type = 'button';
      cbtn.className = 'collapse-btn';
      cbtn.innerHTML = '收起 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
      cbtn.onclick = function (e) {
        e.stopPropagation();
        collapseCard(card);
      };
      detailContent.appendChild(cbtn);
    }
  });

  /* ===== 卡片与分类 ===== */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.post-card'));
  var stripBtns = Array.prototype.slice.call(document.querySelectorAll('.cat-strip-item[data-filter]'));
  var listEl = document.getElementById('postList');
  var activeCat = 'work';

  cards.forEach(function (card) {
    var searchText = card.textContent;
    if (card.dataset.doc && window.RESUME_DOCS && window.RESUME_DOCS[card.dataset.doc]) {
      searchText += ' ' + window.RESUME_DOCS[card.dataset.doc].content.replace(/<[^>]*>/g, ' ');
    }
    card.dataset.search = searchText.toLowerCase();
  });

  function applyCategory(cat) {
    activeCat = cat;
    if (listEl) listEl.classList.toggle('docs-mode', cat === 'docs');
    stripBtns.forEach(function (b) {
      b.classList.toggle('active', b.dataset.filter === cat);
    });
    cards.forEach(function (card) {
      var show = card.dataset.cat === cat;
      card.style.display = show ? '' : 'none';
      if (card.classList.contains('no-expand')) return;
      if (!card._groups) return;
      if (show && cat === 'edu' && card.id === 'skillCard') {
        expandAllCard(card);
      } else {
        collapseCard(card);
      }
    });
  }

  function selectCategory(cat) {
    clearSearch();
    applyCategory(cat);
  }

  stripBtns.forEach(function (btn) {
    btn.onclick = function () {
      selectCategory(btn.dataset.filter);
    };
  });

  /* ===== 搜索 ===== */
  var searchBtn = document.getElementById('searchBtn');
  var searchBar = document.getElementById('searchBar');
  var searchInput = document.getElementById('searchInput');
  var searchCount = document.getElementById('searchCount');
  var searchClear = document.getElementById('searchClear');
  var searchKeyword = '';

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function escapeReg(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  function setHighlight(el, kw) {
    if (!el) return;
    if (!el.dataset.orig) el.dataset.orig = el.textContent;
    var orig = el.dataset.orig;
    if (!kw) { el.textContent = orig; return; }
    if (orig.toLowerCase().indexOf(kw.toLowerCase()) === -1) {
      el.textContent = orig;
      return;
    }
    var parts = orig.split(new RegExp('(' + escapeReg(kw) + ')', 'gi'));
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 1) out += '<mark>' + escapeHtml(parts[i]) + '</mark>';
      else out += escapeHtml(parts[i]);
    }
    el.innerHTML = out;
  }

  function filterCards() {
    var kw = searchKeyword.trim();
    if (kw) {
      var lower = kw.toLowerCase();
      var count = 0;
      cards.forEach(function (card) {
        var hit = card.dataset.search.indexOf(lower) !== -1;
        card.style.display = hit ? '' : 'none';
        if (hit) {
          count++;
          if (!card.classList.contains('no-expand') && card._groups) {
            expandAllCard(card);
          }
        } else {
          if (!card.classList.contains('no-expand') && card._groups) {
            collapseCard(card);
          }
        }
        setHighlight(card.querySelector('.post-title, .doc-card-title'), kw);
        setHighlight(card.querySelector('.post-excerpt, .doc-card-summary'), kw);
      });
      searchCount.textContent = '找到 ' + count + ' 条';
    } else {
      applyCategory(activeCat);
      cards.forEach(function (card) {
        setHighlight(card.querySelector('.post-title, .doc-card-title'), '');
        setHighlight(card.querySelector('.post-excerpt, .doc-card-summary'), '');
      });
      searchCount.textContent = '';
    }
  }

  function openSearch(text) {
    searchBar.classList.add('show');
    if (typeof text === 'string') searchInput.value = text;
    searchKeyword = searchInput.value;
    searchInput.focus();
    filterCards();
  }

  function clearSearch() {
    searchInput.value = '';
    searchKeyword = '';
    searchBar.classList.remove('show');
    searchCount.textContent = '';
    cards.forEach(function (card) {
      setHighlight(card.querySelector('.post-title, .doc-card-title'), '');
      setHighlight(card.querySelector('.post-excerpt, .doc-card-summary'), '');
    });
    applyCategory(activeCat);
  }

  searchBtn.onclick = function () {
    if (searchBar.classList.contains('show')) clearSearch();
    else openSearch();
  };
  searchInput.oninput = function () {
    searchKeyword = searchInput.value;
    filterCards();
  };
  searchClear.onclick = function () { clearSearch(); };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchBar.classList.contains('show')) clearSearch();
  });

  /* 标签点击搜索 */
  var tagEls = document.querySelectorAll('.tag-chip, .post-tag');
  for (var t = 0; t < tagEls.length; t++) {
    tagEls[t].onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      var txt = this.textContent.replace(/^#\s*/, '').trim();
      if (!txt) return;
      openSearch(txt);
    };
  }

  /* ===== 返回顶部 ===== */
  document.getElementById('backTopBtn').onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ===== 初始化 ===== */
  applyCategory('work');

})();
//（注：内容由AI生成）
