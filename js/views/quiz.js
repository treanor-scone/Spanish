/**
 * Quiz view
 */

var QuizView = (function() {
  var questions = [];
  var currentIndex = 0;
  var score = 0;
  var answered = false;
  var selectedTags = [];

  function render(params) {
    var main = document.getElementById('main-content');
    selectedTags = (params && params.tags) ? params.tags : [];
    _renderSetup(main);
  }

  function _renderSetup(main) {
    // Collect all unique tags
    var tagSet = {};
    QUIZ_QUESTIONS.forEach(function(q) {
      (q.tags || []).forEach(function(t) { tagSet[t] = true; });
    });
    var allTags = Object.keys(tagSet).sort();

    var tagLabels = {
      'ser-estar': 'Ser vs Estar', 'present': 'Present Tense', 'preterite': 'Preterite',
      'imperfect': 'Imperfect', 'future': 'Future', 'conditional': 'Conditional',
      'subjunctive': 'Subjunctive', 'pronouns': 'Pronouns', 'articles': 'Articles',
      'adjectives': 'Adjectives', 'prepositions': 'Prepositions', 'perfect': 'Perfect Tenses',
      'commands': 'Commands', 'gustar': 'Gustar-type', 'beginner': 'Beginner',
      'intermediate': 'Intermediate', 'advanced': 'Advanced', 'verbs': 'Verbs',
      'irregular': 'Irregular', 'usage': 'Usage', 'stem-changing': 'Stem-changing', 'reflexive': 'Reflexive'
    };

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Quiz</h1>',
        '<p class="subtitle">Test your Spanish grammar knowledge</p>',
      '</div>',
      '<div class="card quiz-setup">',
        '<h2>Choose a topic</h2>',
        '<p>Select topics to focus on, or leave all unselected for a mixed quiz.</p>',
        '<div class="tag-selector" id="tag-selector">',
          allTags.map(function(t) {
            return '<button class="tag-btn" data-tag="' + t + '" onclick="QuizView._toggleTag(this)">' + (tagLabels[t] || t) + '</button>';
          }).join(''),
        '</div>',
        '<div class="quiz-options">',
          '<label>Questions: <select id="q-count"><option value="5">5</option><option value="10" selected>10</option><option value="15">15</option><option value="20">20</option><option value="0">All</option></select></label>',
        '</div>',
        '<button class="btn btn-primary" onclick="QuizView._startQuiz()">Start Quiz</button>',
      '</div>'
    ].join('');
  }

  function _toggleTag(btn) {
    btn.classList.toggle('selected');
  }

  function _startQuiz() {
    var selectedBtns = document.querySelectorAll('.tag-btn.selected');
    selectedTags = Array.from(selectedBtns).map(function(b) { return b.dataset.tag; });
    var countEl = document.getElementById('q-count');
    var count = countEl ? parseInt(countEl.value) : 10;

    var pool = QUIZ_QUESTIONS.filter(function(q) {
      if (selectedTags.length === 0) return true;
      return (q.tags || []).some(function(t) { return selectedTags.indexOf(t) !== -1; });
    });

    if (pool.length === 0) {
      alert('No questions found for the selected topics. Try different topics.');
      return;
    }

    questions = _shuffle(pool);
    if (count > 0) questions = questions.slice(0, count);
    currentIndex = 0;
    score = 0;
    answered = false;

    _renderQuestion();
  }

  function _renderQuestion() {
    var main = document.getElementById('main-content');
    var q = questions[currentIndex];
    var progress = Math.round((currentIndex / questions.length) * 100);

    var questionHTML;
    if (q.type === 'multiple-choice') {
      questionHTML = _renderMC(q);
    } else if (q.type === 'fill-blank') {
      questionHTML = _renderFill(q);
    } else if (q.type === 'translation') {
      questionHTML = _renderTranslation(q);
    } else if (q.type === 'conjugation') {
      questionHTML = _renderConjugation(q);
    } else {
      questionHTML = _renderMC(q);
    }

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Quiz</h1>',
        '<span class="session-counter">' + (currentIndex + 1) + ' / ' + questions.length + '</span>',
      '</div>',
      '<div class="progress-bar session-progress">',
        '<div class="progress-fill" style="width:' + progress + '%"></div>',
      '</div>',
      '<div class="quiz-question-container">',
        '<div class="question-type-badge">' + _typeLabel(q.type) + '</div>',
        '<div class="card question-card">',
          '<div class="question-prompt">' + q.prompt + '</div>',
          questionHTML,
          '<div class="question-feedback" id="feedback" style="display:none"></div>',
          '<button class="btn btn-primary" id="next-btn" style="display:none" onclick="QuizView._next()">',
            currentIndex + 1 < questions.length ? 'Next Question →' : 'See Results',
          '</button>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _renderMC(q) {
    return '<div class="mc-options" id="mc-options">' +
      q.options.map(function(opt, i) {
        return '<button class="mc-option" data-idx="' + i + '" data-val="' + _escAttr(opt) + '" onclick="QuizView._submitMC(this, \'' + _escJS(q.answer) + '\')">' + opt + '</button>';
      }).join('') +
      '</div>';
  }

  function _renderFill(q) {
    return '<div class="fill-blank-area">' +
      '<input type="text" id="fill-input" class="fill-input" placeholder="Type your answer..." onkeydown="if(event.key===\'Enter\')QuizView._submitFill(\'' + _escJS(q.answer) + '\')" />' +
      '<button class="btn btn-secondary" onclick="QuizView._submitFill(\'' + _escJS(q.answer) + '\')">Check</button>' +
      '</div>';
  }

  function _renderTranslation(q) {
    return '<div class="translation-area">' +
      '<textarea id="translation-input" class="translation-input" placeholder="Write your translation here..."></textarea>' +
      '<button class="btn btn-secondary" onclick="QuizView._revealTranslation(\'' + _escJS(q.answer) + '\')">Reveal Answer</button>' +
      '</div>';
  }

  function _renderConjugation(q) {
    var persons = ['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos/ellas'];
    return '<div class="conj-table">' +
      persons.map(function(p) {
        return '<div class="conj-row">' +
          '<span class="conj-person">' + p + '</span>' +
          '<input type="text" class="conj-input" data-person="' + p + '" placeholder="..." />' +
          '</div>';
      }).join('') +
      '<button class="btn btn-secondary" onclick="QuizView._submitConjugation()">Check Conjugation</button>' +
      '</div>';
  }

  function _submitMC(btn, correctAnswer) {
    if (answered) return;
    answered = true;
    var chosen = btn.dataset.val;
    var isCorrect = chosen === correctAnswer;
    if (isCorrect) score++;

    var options = document.querySelectorAll('.mc-option');
    options.forEach(function(opt) {
      opt.disabled = true;
      if (opt.dataset.val === correctAnswer) opt.classList.add('correct');
      else if (opt === btn && !isCorrect) opt.classList.add('incorrect');
    });

    _showFeedback(isCorrect);
  }

  function _submitFill(correctAnswer) {
    if (answered) return;
    var input = document.getElementById('fill-input');
    if (!input) return;
    var val = input.value.trim().toLowerCase();
    var correct = correctAnswer.trim().toLowerCase();
    var isCorrect = val === correct || val === correct.replace(/[áéíóú]/g, function(c) {
      return {á:'a',é:'e',í:'i',ó:'o',ú:'u'}[c];
    });

    // Also accept without accents for the given answer
    var correctNoAccent = correct.replace(/[áéíóú]/g, function(c) {
      return {á:'a',é:'e',í:'i',ó:'o',ú:'u'}[c];
    });
    isCorrect = val === correct || val === correctNoAccent;

    if (isCorrect) score++;
    answered = true;
    input.disabled = true;
    input.classList.add(isCorrect ? 'input-correct' : 'input-incorrect');

    var feedback = document.getElementById('feedback');
    if (!isCorrect && feedback) {
      feedback.innerHTML += '<div class="correct-answer">Correct answer: <strong>' + correctAnswer + '</strong></div>';
    }
    _showFeedback(isCorrect);
  }

  function _revealTranslation(correctAnswer) {
    if (answered) return;
    answered = true;
    var input = document.getElementById('translation-input');
    if (input) input.disabled = true;

    var feedback = document.getElementById('feedback');
    if (feedback) {
      feedback.style.display = 'block';
      feedback.innerHTML = '<div class="translation-reveal"><strong>Sample answer:</strong> ' + correctAnswer + '</div>' +
        '<div class="self-grade">How did you do? ' +
        '<button class="btn btn-sm btn-correct" onclick="QuizView._selfGrade(true)">✓ Got it</button> ' +
        '<button class="btn btn-sm btn-incorrect" onclick="QuizView._selfGrade(false)">✗ Missed it</button>' +
        '</div>';
      return;
    }
    _showNextBtn();
  }

  function _selfGrade(correct) {
    if (correct) score++;
    var nextBtn = document.getElementById('next-btn');
    if (nextBtn) nextBtn.style.display = 'block';
    document.querySelectorAll('.btn-correct, .btn-incorrect').forEach(function(b) { b.disabled = true; });
  }

  function _submitConjugation() {
    if (answered) return;
    answered = true;
    var q = questions[currentIndex];
    var correct = q.answer;
    var inputs = document.querySelectorAll('.conj-input');
    var correctCount = 0;

    inputs.forEach(function(input) {
      var person = input.dataset.person;
      var val = input.value.trim().toLowerCase();
      var exp = (correct[person] || '').toLowerCase();
      var isCorrect = val === exp || val === exp.replace(/[áéíóú]/g, function(c) {
        return {á:'a',é:'e',í:'i',ó:'o',ú:'u'}[c];
      });
      input.disabled = true;
      input.classList.add(isCorrect ? 'input-correct' : 'input-incorrect');
      if (isCorrect) correctCount++;
      else {
        var hint = document.createElement('span');
        hint.className = 'conj-hint';
        hint.textContent = correct[person] || '';
        input.parentNode.appendChild(hint);
      }
    });

    if (correctCount === inputs.length) score++;
    _showFeedback(correctCount === inputs.length, correctCount + '/' + inputs.length + ' correct');
  }

  function _showFeedback(isCorrect, customMsg) {
    var q = questions[currentIndex];
    var feedback = document.getElementById('feedback');
    if (!feedback) return;

    var msg = customMsg || (isCorrect ? '✓ Correct!' : '✗ Incorrect');
    feedback.style.display = 'block';
    feedback.innerHTML = '<div class="feedback-result ' + (isCorrect ? 'feedback-correct' : 'feedback-incorrect') + '">' + msg + '</div>' +
      (q.explanation ? '<div class="feedback-explanation">' + q.explanation + '</div>' : '') +
      (feedback.innerHTML || '');

    _showNextBtn();
  }

  function _showNextBtn() {
    var btn = document.getElementById('next-btn');
    if (btn) btn.style.display = 'block';
  }

  function _next() {
    currentIndex++;
    answered = false;
    if (currentIndex >= questions.length) {
      _renderResults();
    } else {
      _renderQuestion();
    }
  }

  function _renderResults() {
    var main = document.getElementById('main-content');
    var pct = Math.round(score / questions.length * 100);
    var emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🌟' : pct >= 50 ? '👍' : '💪';
    var msg = pct >= 90 ? 'Outstanding!' : pct >= 70 ? 'Well done!' : pct >= 50 ? 'Good effort!' : 'Keep practising!';

    // Save to history
    var history = Storage.get('quiz_history', []);
    history.push({ date: new Date().toISOString(), score: score, total: questions.length, tags: selectedTags.length ? selectedTags : ['mixed'], type: 'quiz' });
    Storage.set('quiz_history', history);

    main.innerHTML = [
      '<div class="view-header"><h1>Quiz Results</h1></div>',
      '<div class="complete-screen">',
        '<div class="complete-icon">' + emoji + '</div>',
        '<h2>' + msg + '</h2>',
        '<div class="score-display">',
          '<div class="score-big">' + score + '<span class="score-total">/' + questions.length + '</span></div>',
          '<div class="score-pct">' + pct + '%</div>',
        '</div>',
        '<div class="complete-actions">',
          '<button class="btn btn-primary" onclick="QuizView._startQuiz()">Retry Quiz</button>',
          '<button class="btn btn-secondary" onclick="QuizView.render({})">New Quiz</button>',
          '<button class="btn btn-outline" onclick="Router.navigate(\'review\')">Study Cards</button>',
          '<button class="btn btn-outline" onclick="Router.navigate(\'dashboard\')">Dashboard</button>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _typeLabel(type) {
    var labels = { 'multiple-choice': 'Multiple Choice', 'fill-blank': 'Fill in the Blank', 'translation': 'Translation', 'conjugation': 'Conjugation' };
    return labels[type] || type;
  }

  function _shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function _escAttr(s) { return String(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function _escJS(s) { return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }

  return { render: render, _toggleTag: _toggleTag, _startQuiz: _startQuiz, _submitMC: _submitMC, _submitFill: _submitFill, _revealTranslation: _revealTranslation, _selfGrade: _selfGrade, _submitConjugation: _submitConjugation, _next: _next };
})();
