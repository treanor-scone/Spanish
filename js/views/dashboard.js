/**
 * Dashboard view
 */

var DashboardView = (function() {

  function render() {
    var main = document.getElementById('main-content');
    var srsStates = Storage.get('srs_states', {});
    var quizHistory = Storage.get('quiz_history', []);
    var settings = Storage.get('settings', {});
    var userCards = Storage.get('user_cards', []);

    var allCards = SEED_CARDS.concat(userCards);
    var dueCards = allCards.filter(function(c) { return isDue(srsStates[c.id]); });
    var learnedCount = Object.keys(srsStates).length;

    // Streak calculation
    var streak = _calculateStreak(quizHistory);

    // Recent quiz scores
    var recentQuizzes = quizHistory.slice(-5).reverse();

    // Deck breakdown
    var deckMap = {};
    allCards.forEach(function(c) {
      if (!deckMap[c.deckId]) deckMap[c.deckId] = { due: 0, total: 0 };
      deckMap[c.deckId].total++;
      if (isDue(srsStates[c.id])) deckMap[c.deckId].due++;
    });

    var deckNames = {
      'ser-estar': 'Ser vs Estar', 'present': 'Present Tense', 'preterite': 'Preterite',
      'imperfect': 'Imperfect', 'future': 'Future', 'conditional': 'Conditional',
      'subjunctive': 'Subjunctive', 'pronouns': 'Pronouns', 'articles': 'Articles',
      'adjectives': 'Adjectives', 'prepositions': 'Prepositions', 'perfect': 'Perfect Tenses',
      'commands': 'Commands', 'gustar': 'Gustar-type Verbs', 'custom': 'My Custom Cards'
    };

    var avgScore = 0;
    if (recentQuizzes.length) {
      avgScore = Math.round(recentQuizzes.reduce(function(s, q) { return s + (q.score / q.total * 100); }, 0) / recentQuizzes.length);
    }

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Dashboard</h1>',
        '<p class="subtitle">Track your Spanish learning progress</p>',
      '</div>',

      '<div class="stats-grid">',
        _statCard('Cards Due', dueCards.length, 'due', '#4f8ef7', dueCards.length > 0 ? 'Review now!' : 'All caught up!'),
        _statCard('Cards Learned', learnedCount, 'learned', '#22c55e', 'Total reviewed'),
        _statCard('Study Streak', streak + ' days', 'streak', '#f59e0b', streak > 0 ? 'Keep it up!' : 'Start today!'),
        _statCard('Avg Quiz Score', avgScore + '%', 'quiz', '#a855f7', recentQuizzes.length + ' recent quizzes'),
      '</div>',

      '<div class="dashboard-grid">',
        '<section class="card">',
          '<h2>Study Queue</h2>',
          dueCards.length > 0
            ? '<p>' + dueCards.length + ' card' + (dueCards.length !== 1 ? 's' : '') + ' due for review.</p>' +
              '<button class="btn btn-primary" onclick="Router.navigate(\'review\')">Start Review Session</button>'
            : '<p class="text-success">You\'re all caught up! No cards due right now.</p>' +
              '<button class="btn btn-secondary" onclick="Router.navigate(\'review\')">Review Anyway</button>',
        '</section>',

        '<section class="card">',
          '<h2>Quick Actions</h2>',
          '<div class="quick-actions">',
            '<button class="btn btn-outline" onclick="Router.navigate(\'quiz\')">Take a Quiz</button>',
            '<button class="btn btn-outline" onclick="Router.navigate(\'review\')">Study Cards</button>',
            '<button class="btn btn-outline" onclick="Router.navigate(\'creator\')">Make Flashcards</button>',
          '</div>',
        '</section>',

        '<section class="card full-width">',
          '<h2>Topic Progress</h2>',
          '<div class="deck-list">',
            Object.keys(deckMap).map(function(deckId) {
              var d = deckMap[deckId];
              var pct = d.total > 0 ? Math.round((1 - d.due / d.total) * 100) : 100;
              return [
                '<div class="deck-item">',
                  '<div class="deck-info">',
                    '<span class="deck-name">' + (deckNames[deckId] || deckId) + '</span>',
                    '<span class="deck-meta">' + d.due + ' due / ' + d.total + ' total</span>',
                  '</div>',
                  '<div class="progress-bar">',
                    '<div class="progress-fill" style="width:' + pct + '%"></div>',
                  '</div>',
                  '<span class="deck-pct">' + pct + '%</span>',
                '</div>'
              ].join('');
            }).join(''),
          '</div>',
        '</section>',

        recentQuizzes.length > 0 ? [
          '<section class="card full-width">',
            '<h2>Recent Quizzes</h2>',
            '<div class="quiz-history">',
              recentQuizzes.map(function(q) {
                var pct = Math.round(q.score / q.total * 100);
                var cls = pct >= 80 ? 'good' : pct >= 50 ? 'ok' : 'poor';
                return '<div class="quiz-record">' +
                  '<span class="quiz-date">' + new Date(q.date).toLocaleDateString() + '</span>' +
                  '<span class="quiz-tags">' + (q.tags || ['mixed']).join(', ') + '</span>' +
                  '<span class="quiz-score score-' + cls + '">' + q.score + '/' + q.total + ' (' + pct + '%)</span>' +
                  '</div>';
              }).join(''),
            '</div>',
          '</section>'
        ].join('') : '',
      '</div>'
    ].join('');
  }

  function _statCard(label, value, icon, color, sub) {
    return [
      '<div class="stat-card" style="--accent:' + color + '">',
        '<div class="stat-icon">' + _icon(icon) + '</div>',
        '<div class="stat-body">',
          '<div class="stat-value">' + value + '</div>',
          '<div class="stat-label">' + label + '</div>',
          '<div class="stat-sub">' + sub + '</div>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _icon(type) {
    var icons = {
      due: '📚', learned: '✅', streak: '🔥', quiz: '📊'
    };
    return icons[type] || '📌';
  }

  function _calculateStreak(history) {
    if (!history.length) return 0;
    var sorted = history.slice().sort(function(a, b) { return new Date(b.date) - new Date(a.date); });
    var streak = 0;
    var today = new Date(); today.setHours(0,0,0,0);
    var check = new Date(today);

    for (var i = 0; i < sorted.length; i++) {
      var d = new Date(sorted[i].date); d.setHours(0,0,0,0);
      if (d.getTime() === check.getTime()) {
        streak++;
        check.setDate(check.getDate() - 1);
      } else if (d.getTime() < check.getTime()) {
        break;
      }
    }
    return streak;
  }

  return { render: render };
})();
