(function () {
  var html = document.documentElement;
  try {
    var savedColor = localStorage.getItem('themeColor') || 'green';
    html.dataset.color = savedColor;
    if (localStorage.getItem('theme') === 'dark') html.classList.add('dark');
  } catch (e) {}

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  var titleEl = document.getElementById('articleTitle');
  var kickerEl = document.getElementById('articleKicker');
  var subtitleEl = document.getElementById('articleSubtitle');
  var bodyEl = document.getElementById('articleBody');
  var docs = window.RESUME_DOCS || {};
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var doc = id ? docs[id] : null;

  if (!doc) {
    document.title = '没有找到文章 · 滕宏超';
    kickerEl.textContent = '历史文档';
    titleEl.textContent = '没有找到这篇文章';
    subtitleEl.style.display = 'none';
    bodyEl.innerHTML = '<p class="reader-empty">这篇文章可能已经不存在，或者链接里的文章编号不正确。</p>' +
      '<p class="reader-empty"><a class="reader-back" href="index.html">← 返回简历的“历史文档”</a></p>';
    return;
  }

  document.title = doc.title + ' · 滕宏超';
  kickerEl.textContent = '历史文档' + (doc.kicker ? ' · ' + doc.kicker : '');
  titleEl.textContent = doc.title || '';
  subtitleEl.textContent = doc.subtitle || '';
  subtitleEl.style.display = doc.subtitle ? '' : 'none';
  var metaHtml = doc.meta ? '<span class="doc-written-meta">' + escapeHtml(doc.meta) + '</span>' : '';
  var dateLine = doc.date
    ? '<p class="doc-written-at">写作时间：' + escapeHtml(doc.date) + metaHtml + '</p>'
    : '';
  bodyEl.innerHTML = dateLine + (doc.content || '');
})();
