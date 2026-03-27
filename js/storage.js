/**
 * LocalStorage wrapper with namespacing
 */

var Storage = (function() {
  var PREFIX = 'esp_';

  function get(key, defaultValue) {
    try {
      var raw = localStorage.getItem(PREFIX + key);
      if (raw === null) return defaultValue !== undefined ? defaultValue : null;
      return JSON.parse(raw);
    } catch(e) {
      return defaultValue !== undefined ? defaultValue : null;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch(e) {
      console.error('Storage write failed:', e);
    }
  }

  function update(key, fn, defaultValue) {
    var current = get(key, defaultValue);
    var updated = fn(current);
    set(key, updated);
    return updated;
  }

  function remove(key) {
    localStorage.removeItem(PREFIX + key);
  }

  function init() {
    if (!get('initialized')) {
      set('srs_states', {});
      set('user_cards', []);
      set('quiz_history', []);
      set('settings', { theme: 'light', dailyGoal: 20, streak: 0, lastStudyDate: null });
      set('initialized', true);
    }
  }

  return { get: get, set: set, update: update, remove: remove, init: init };
})();
