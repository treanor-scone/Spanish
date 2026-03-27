/**
 * Flashcard Creator view
 */

var CreatorView = (function() {
  var editingId = null;
  var activeTab = 'browse';

  function render(params) {
    activeTab = (params && params.tab) || 'browse';
    _renderShell();
  }

  function _renderShell() {
    var main = document.getElementById('main-content');
    var userCards = Storage.get('user_cards', []);

    main.innerHTML = [
      '<div class="view-header">',
        '<h1>Flashcard Creator</h1>',
        '<p class="subtitle">Create and manage your own cards</p>',
      '</div>',
      '<div class="creator-tabs">',
        '<button class="tab-btn ' + (activeTab === 'browse' ? 'active' : '') + '" onclick="CreatorView._switchTab(\'browse\')">My Cards (' + userCards.length + ')</button>',
        '<button class="tab-btn ' + (activeTab === 'create' ? 'active' : '') + '" onclick="CreatorView._switchTab(\'create\')">' + (editingId ? 'Edit Card' : 'Create New') + '</button>',
      '</div>',
      '<div id="tab-content">',
        activeTab === 'browse' ? _renderBrowse(userCards) : _renderForm(),
      '</div>'
    ].join('');
  }

  function _renderBrowse(userCards) {
    if (userCards.length === 0) {
      return [
        '<div class="empty-state">',
          '<div class="empty-icon">📝</div>',
          '<h2>No custom cards yet</h2>',
          '<p>Create your own flashcards to add to your study deck.</p>',
          '<button class="btn btn-primary" onclick="CreatorView._switchTab(\'create\')">Create Your First Card</button>',
        '</div>'
      ].join('');
    }

    var deckGroups = {};
    userCards.forEach(function(c) {
      var deck = c.deckId || 'custom';
      if (!deckGroups[deck]) deckGroups[deck] = [];
      deckGroups[deck].push(c);
    });

    return [
      '<div class="browse-header">',
        '<p>' + userCards.length + ' card' + (userCards.length !== 1 ? 's' : '') + ' in your collection</p>',
        '<button class="btn btn-primary btn-sm" onclick="CreatorView._switchTab(\'create\')">+ New Card</button>',
      '</div>',
      '<div class="card-collection">',
        userCards.map(function(card) {
          return [
            '<div class="card user-card">',
              '<div class="user-card-header">',
                '<div class="tag-list">',
                  (card.tags || []).map(function(t) { return '<span class="tag">' + t + '</span>'; }).join(''),
                '</div>',
                '<div class="user-card-actions">',
                  '<button class="btn btn-icon" title="Edit" onclick="CreatorView._editCard(\'' + card.id + '\')">✏️</button>',
                  '<button class="btn btn-icon btn-danger" title="Delete" onclick="CreatorView._deleteCard(\'' + card.id + '\')">🗑️</button>',
                '</div>',
              '</div>',
              '<div class="user-card-front"><strong>Q:</strong> ' + card.front + '</div>',
              '<div class="user-card-back"><strong>A:</strong> ' + card.back + '</div>',
              card.notes ? '<div class="user-card-notes"><em>Note: ' + card.notes + '</em></div>' : '',
            '</div>'
          ].join('');
        }).join(''),
      '</div>'
    ].join('');
  }

  function _renderForm() {
    var userCards = Storage.get('user_cards', []);
    var editing = editingId ? userCards.find(function(c) { return c.id === editingId; }) : null;

    var deckOptions = [
      { value: 'custom', label: 'Custom' },
      { value: 'ser-estar', label: 'Ser vs Estar' },
      { value: 'present', label: 'Present Tense' },
      { value: 'preterite', label: 'Preterite' },
      { value: 'imperfect', label: 'Imperfect' },
      { value: 'future', label: 'Future' },
      { value: 'conditional', label: 'Conditional' },
      { value: 'subjunctive', label: 'Subjunctive' },
      { value: 'pronouns', label: 'Pronouns' },
      { value: 'vocabulary', label: 'Vocabulary' },
      { value: 'phrases', label: 'Phrases' },
    ];

    return [
      '<div class="card creator-form">',
        '<h2>' + (editing ? 'Edit Card' : 'Create New Flashcard') + '</h2>',
        '<form id="card-form" onsubmit="CreatorView._saveCard(event)">',
          '<div class="form-group">',
            '<label for="card-front">Front (Question / Spanish)</label>',
            '<textarea id="card-front" name="front" class="form-control" rows="3" placeholder="e.g. ¿Cómo se dice \'butterfly\' en español?" required>' + (editing ? _escHtml(editing.front) : '') + '</textarea>',
            '<small>You can use basic HTML: &lt;strong&gt;, &lt;em&gt;, &lt;br&gt;</small>',
          '</div>',
          '<div class="form-group">',
            '<label for="card-back">Back (Answer / English)</label>',
            '<textarea id="card-back" name="back" class="form-control" rows="4" placeholder="e.g. mariposa" required>' + (editing ? _escHtml(editing.back) : '') + '</textarea>',
          '</div>',
          '<div class="form-group">',
            '<label for="card-notes">Notes (optional)</label>',
            '<input type="text" id="card-notes" name="notes" class="form-control" placeholder="Memory tip, example sentence, etc." value="' + (editing ? _escAttr(editing.notes || '') : '') + '" />',
          '</div>',
          '<div class="form-row">',
            '<div class="form-group">',
              '<label for="card-deck">Topic / Deck</label>',
              '<select id="card-deck" name="deck" class="form-control">',
                deckOptions.map(function(o) {
                  return '<option value="' + o.value + '"' + ((editing && editing.deckId === o.value) ? ' selected' : '') + '>' + o.label + '</option>';
                }).join(''),
              '</select>',
            '</div>',
            '<div class="form-group">',
              '<label for="card-level">Level</label>',
              '<select id="card-level" name="level" class="form-control">',
                ['beginner', 'intermediate', 'advanced'].map(function(l) {
                  var sel = editing && editing.tags && editing.tags.indexOf(l) !== -1;
                  return '<option value="' + l + '"' + (sel ? ' selected' : '') + '>' + l.charAt(0).toUpperCase() + l.slice(1) + '</option>';
                }).join(''),
              '</select>',
            '</div>',
          '</div>',
          '<div class="form-actions">',
            '<button type="submit" class="btn btn-primary">' + (editing ? 'Save Changes' : 'Add Card') + '</button>',
            editing ? '<button type="button" class="btn btn-outline" onclick="CreatorView._cancelEdit()">Cancel</button>' : '',
          '</div>',
        '</form>',
        '<div class="import-section">',
          '<hr>',
          '<h3>Bulk Import</h3>',
          '<p>Paste cards as CSV: <code>front,back,notes,deck,level</code> (one per line)</p>',
          '<textarea id="import-csv" class="form-control" rows="5" placeholder="La mariposa,butterfly,,vocabulary,beginner&#10;El ordenador,computer,,vocabulary,beginner"></textarea>',
          '<button class="btn btn-secondary" onclick="CreatorView._importCSV()">Import Cards</button>',
          '<div id="import-result"></div>',
        '</div>',
      '</div>'
    ].join('');
  }

  function _switchTab(tab) {
    if (tab !== 'create') editingId = null;
    activeTab = tab;
    _renderShell();
  }

  function _editCard(id) {
    editingId = id;
    activeTab = 'create';
    _renderShell();
  }

  function _deleteCard(id) {
    if (!confirm('Delete this card? It will also be removed from your review queue.')) return;
    Storage.update('user_cards', function(cards) {
      return (cards || []).filter(function(c) { return c.id !== id; });
    }, []);
    Storage.update('srs_states', function(states) {
      var s = states || {};
      delete s[id];
      return s;
    }, {});
    _switchTab('browse');
  }

  function _saveCard(e) {
    e.preventDefault();
    var form = e.target;
    var front = form.front.value.trim();
    var back = form.back.value.trim();
    var notes = form.notes.value.trim();
    var deck = form.deck.value;
    var level = form.level.value;

    if (!front || !back) return;

    var id = editingId || ('u_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5));
    var card = { id: id, deckId: deck, front: front, back: back, notes: notes, tags: [deck, level] };

    Storage.update('user_cards', function(cards) {
      var arr = cards || [];
      if (editingId) {
        return arr.map(function(c) { return c.id === editingId ? card : c; });
      }
      return arr.concat([card]);
    }, []);

    editingId = null;
    activeTab = 'browse';
    _renderShell();
  }

  function _cancelEdit() {
    editingId = null;
    activeTab = 'browse';
    _renderShell();
  }

  function _importCSV() {
    var raw = document.getElementById('import-csv').value.trim();
    if (!raw) return;
    var lines = raw.split('\n');
    var imported = 0, failed = 0;

    lines.forEach(function(line) {
      var parts = line.split(',');
      if (parts.length < 2) { failed++; return; }
      var front = parts[0].trim();
      var back = parts[1].trim();
      var notes = (parts[2] || '').trim();
      var deck = (parts[3] || 'custom').trim();
      var level = (parts[4] || 'beginner').trim();
      if (!front || !back) { failed++; return; }

      var id = 'u_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
      var card = { id: id, deckId: deck, front: front, back: back, notes: notes, tags: [deck, level] };
      Storage.update('user_cards', function(cards) { return (cards || []).concat([card]); }, []);
      imported++;
    });

    var result = document.getElementById('import-result');
    if (result) {
      result.innerHTML = '<p class="' + (failed ? 'text-warning' : 'text-success') + '">' +
        'Imported ' + imported + ' card' + (imported !== 1 ? 's' : '') +
        (failed ? ' (' + failed + ' lines skipped)' : '') + '.</p>';
    }
    if (imported > 0) {
      setTimeout(function() { activeTab = 'browse'; _renderShell(); }, 1500);
    }
  }

  function _escHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function _escAttr(s) { return String(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

  return { render: render, _switchTab: _switchTab, _editCard: _editCard, _deleteCard: _deleteCard, _saveCard: _saveCard, _cancelEdit: _cancelEdit, _importCSV: _importCSV };
})();
