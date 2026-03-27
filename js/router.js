/**
 * Hash-based SPA router
 */

var Router = (function() {
  var routes = {};
  var currentRoute = null;

  function register(path, handler) {
    routes[path] = handler;
  }

  function navigate(path, params) {
    window.location.hash = path;
    _resolve(path, params);
  }

  function _resolve(hash, params) {
    var path = hash.replace(/^#\/?/, '') || 'dashboard';
    var base = path.split('?')[0];
    var handler = routes[base];

    // Update active nav
    document.querySelectorAll('.nav-link').forEach(function(el) {
      el.classList.toggle('active', el.dataset.route === base);
    });

    if (handler) {
      currentRoute = base;
      handler(params || {});
    }
  }

  function init() {
    window.addEventListener('hashchange', function() {
      _resolve(window.location.hash);
    });
    _resolve(window.location.hash);
  }

  function getCurrent() { return currentRoute; }

  return { register: register, navigate: navigate, init: init, getCurrent: getCurrent };
})();
