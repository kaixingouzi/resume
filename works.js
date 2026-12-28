(function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  var grid = document.getElementById('worksGrid');
  var games = window.RESUME_GAMES || {};
  if (!grid) return;

  grid.innerHTML = Object.keys(games).map(function (id) {
    var game = games[id];
    return '<a class="work-card" href="' + escapeHtml(game.path || '#') + '" target="_blank" rel="noopener" aria-label="在新页签打开游戏《' + escapeHtml(game.title) + '》">' +
      (game.cover ? '<img class="work-card-cover" src="' + escapeHtml(game.cover) + '" alt="' + escapeHtml(game.title) + '封面" decoding="async">' : '') +
      '<span class="work-card-shade"></span>' +
      '<div class="work-card-content">' +
        '<div class="work-card-topline">' +
          '<span class="work-card-kicker">' + escapeHtml(game.kicker) + '</span>' +
          '<span class="work-card-play"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 8h10a4 4 0 0 1 3.9 4.9l-.8 3.4a2.4 2.4 0 0 1-4.2 1L14.3 16H9.7l-1.6 1.3a2.4 2.4 0 0 1-4.2-1l-.8-3.4A4 4 0 0 1 7 8z"/><path d="M8 11v4M6 13h4M15.5 12h.01M18 14h.01"/></svg>PLAY</span>' +
        '</div>' +
        '<h2 class="work-card-title">' + escapeHtml(game.title) + '</h2>' +
        '<p class="work-card-summary">' + escapeHtml(game.summary) + '</p>' +
        '<span class="work-card-cta">开始游戏 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
      '</div>' +
    '</a>';
  }).join('');
})();
