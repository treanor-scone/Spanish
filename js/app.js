/**
 * App entry point — initialise, wire up routing and UI
 */

(function() {
  function init() {
    Storage.init();
    _setupTheme();
    _setupNav();
    _registerRoutes();
    Router.init();
  }

  function _setupTheme() {
    var settings = Storage.get('settings', {});
    document.documentElement.dataset.theme = settings.theme || 'light';

    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function() {
        var current = document.documentElement.dataset.theme;
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        Storage.update('settings', function(s) { return Object.assign(s || {}, { theme: next }); }, {});
        btn.textContent = next === 'dark' ? '☀️' : '🌙';
      });
      var t = Storage.get('settings', {}).theme || 'light';
      btn.textContent = t === 'dark' ? '☀️' : '🌙';
    }
  }

  function _setupNav() {
    document.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        Router.navigate(this.dataset.route);
        // Close mobile nav
        document.getElementById('sidebar').classList.remove('open');
      });
    });

    var menuBtn = document.getElementById('menu-toggle');
    if (menuBtn) {
      menuBtn.addEventListener('click', function() {
        document.getElementById('sidebar').classList.toggle('open');
      });
    }

    // Close sidebar on main content click (mobile)
    var mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.addEventListener('click', function() {
        document.getElementById('sidebar').classList.remove('open');
      });
    }
  }

  function _registerRoutes() {
    Router.register('dashboard', function() { DashboardView.render(); });
    Router.register('review', function() { ReviewView.render(); });
    Router.register('quiz', function(p) { QuizView.render(p); });
    Router.register('creator', function(p) { CreatorView.render(p); });
  }

  // Wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
