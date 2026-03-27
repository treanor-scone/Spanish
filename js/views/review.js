/**
 * SRS Review session view
 */

var ReviewView = (function() {
  var queue = [];
  var currentIndex = 0;
  var sessionStats = { correct: 0, hard: 0, wrong: 0, total: 0 };
  var isFlipped = false;

  function render() {
    var main = document.getElementById('main-content');
    var srsStates = Storage.get('srs_states', {});
    var userCards = Storage.get('user_cards', []);
    var allCards = SEED_CARDS.concat(userCards);

    // Build review queue: due cards first, then new cards
    var dueCards = allCards.filter(function(c) { return isDue(srsStates[c.id]); });

    if (dueCards.length === 0) {
      _renderEmpty(main);
      return;
    }

    // Shuffle due cards
    queue = _shuffle(dueCards);
    currentIndex = 0;
    sessionStats = { correct: 0, hard: 0, wrong: 0, total: 0 };
    isFlipped = false;

    _renderSession(main);
  }

  function _renderEmpty(main) {
    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Card Review</h1>',
      '</div>',
      '<div class="empty-state">',
        '<div class="empty-icon">🎉</div>',
        '<h2>All caught up!</h2>',
        '<p>No cards are due for review right now. Come back later or check tomorrow.</p>',
        '<div class="empty-actions">',
          '<button class="btn btn-primary" onclick="Router.navigate(\'quiz\')">Take a Quiz Instead</button>',
          '<button class="btn btn-secondary" onclick="Router.navigate(\'dashboard\')">Back to Dashboard</button>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _renderSession(main) {
    var card = queue[currentIndex];
    var total = queue.length;
    var progress = Math.round((currentIndex / total) * 100);

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Card Review</h1>',
        '<span class="session-counter">' + (currentIndex + 1) + ' / ' + total + '</span>',
      '</div>',
      '<div class="progress-bar session-progress">',
        '<div class="progress-fill" style="width:' + progress + '%"></div>',
      '</div>',
      '<div class="review-container">',
        '<div class="tag-list">',
          (card.tags || []).map(function(t) { return '<span class="tag">' + t + '</span>'; }).join(''),
        '</div>',
        '<div class="flashcard" id="flashcard" onclick="ReviewView._flip()">',
          '<div class="flashcard-inner" id="flashcard-inner">',
            '<div class="flashcard-front">',
              '<div class="card-face-label">Question</div>',
              '<div class="card-content">' + card.front + '</div>',
              '<div class="flip-hint">Click to reveal answer</div>',
            '</div>',
            '<div class="flashcard-back">',
              '<div class="card-face-label">Answer</div>',
              '<div class="card-content">' + card.back + '</div>',
              (card.notes ? '<div class="card-notes"><strong>Note:</strong> ' + card.notes + '</div>' : ''),
            '</div>',
          '</div>',
        '</div>',
        '<div class="rating-buttons" id="rating-buttons" style="display:none">',
          '<p class="rating-prompt">How well did you know this?</p>',
          '<div class="rating-grid">',
            '<button class="btn btn-rating rating-wrong" onclick="ReviewView._rate(0)"><span class="rating-icon">✗</span><span class="rating-label">Again</span><span class="rating-sub">Forgot it</span></button>',
            '<button class="btn btn-rating rating-hard" onclick="ReviewView._rate(3)"><span class="rating-icon">~</span><span class="rating-label">Hard</span><span class="rating-sub">With difficulty</span></button>',
            '<button class="btn btn-rating rating-good" onclick="ReviewView._rate(4)"><span class="rating-icon">✓</span><span class="rating-label">Good</span><span class="rating-sub">Recalled it</span></button>',
            '<button class="btn btn-rating rating-easy" onclick="ReviewView._rate(5)"><span class="rating-icon">★</span><span class="rating-label">Easy</span><span class="rating-sub">Perfect recall</span></button>',
          '</div>',
        '</div>',
      '</div>'
    ].join('');

    isFlipped = false;
  }

  function _flip() {
    if (isFlipped) return;
    isFlipped = true;
    var inner = document.getElementById('flashcard-inner');
    var btns = document.getElementById('rating-buttons');
    var card = document.getElementById('flashcard');
    if (inner) inner.classList.add('flipped');
    if (btns) btns.style.display = 'block';
    if (card) card.style.cursor = 'default';
  }

  function _rate(rating) {
    var card = queue[currentIndex];
    var srsStates = Storage.get('srs_states', {});
    var currentState = srsStates[card.id] || {};
    var newState = scheduleCard(currentState, rating);
    srsStates[card.id] = newState;
    Storage.set('srs_states', srsStates);

    sessionStats.total++;
    if (rating >= 4) sessionStats.correct++;
    else if (rating === 3) sessionStats.hard++;
    else sessionStats.wrong++;

    currentIndex++;
    if (currentIndex >= queue.length) {
      _renderComplete();
    } else {
      var main = document.getElementById('main-content');
      isFlipped = false;
      _renderSession(main);
    }
  }

  function _renderComplete() {
    var main = document.getElementById('main-content');
    var pct = Math.round(sessionStats.correct / sessionStats.total * 100);

    // Update streak
    var history = Storage.get('quiz_history', []);
    history.push({ date: new Date().toISOString(), score: sessionStats.correct, total: sessionStats.total, tags: ['review'], type: 'review' });
    Storage.set('quiz_history', history);

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Session Complete!</h1>',
      '</div>',
      '<div class="complete-screen">',
        '<div class="complete-icon">' + (pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪') + '</div>',
        '<h2>' + (pct >= 80 ? 'Excellent work!' : pct >= 50 ? 'Good job!' : 'Keep practising!') + '</h2>',
        '<div class="complete-stats">',
          '<div class="cs-item cs-correct"><span class="cs-num">' + sessionStats.correct + '</span><span class="cs-lbl">Easy/Good</span></div>',
          '<div class="cs-item cs-hard"><span class="cs-num">' + sessionStats.hard + '</span><span class="cs-lbl">Hard</span></div>',
          '<div class="cs-item cs-wrong"><span class="cs-num">' + sessionStats.wrong + '</span><span class="cs-lbl">Again</span></div>',
        '</div>',
        '<div class="complete-actions">',
          '<button class="btn btn-primary" onclick="ReviewView.render()">Review Again</button>',
          '<button class="btn btn-secondary" onclick="Router.navigate(\'quiz\')">Take a Quiz</button>',
          '<button class="btn btn-outline" onclick="Router.navigate(\'dashboard\')">Dashboard</button>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  return { render: render, _flip: _flip, _rate: _rate };
})();
