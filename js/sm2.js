/**
 * SM-2 Spaced Repetition Algorithm
 * Ratings: 0=Blackout, 1=Wrong, 2=Hard, 3=Good, 4=Easy, 5=Perfect
 */

function scheduleCard(card, rating) {
  var state = Object.assign({
    interval: 1,
    repetitions: 0,
    easeFactor: 2.5,
    nextReviewDate: new Date().toISOString()
  }, card);

  if (rating < 3) {
    // Incorrect response - reset
    state.repetitions = 0;
    state.interval = 1;
  } else {
    // Correct response
    if (state.repetitions === 0) {
      state.interval = 1;
    } else if (state.repetitions === 1) {
      state.interval = 6;
    } else {
      state.interval = Math.round(state.interval * state.easeFactor);
    }
    state.repetitions += 1;
  }

  // Update ease factor
  state.easeFactor = state.easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
  if (state.easeFactor < 1.3) state.easeFactor = 1.3;

  // Set next review date
  var next = new Date();
  next.setDate(next.getDate() + state.interval);
  state.nextReviewDate = next.toISOString();

  return state;
}

function isDue(card) {
  if (!card.nextReviewDate) return true;
  return new Date(card.nextReviewDate) <= new Date();
}

function getDueCount(srsStates, cardIds) {
  var count = 0;
  cardIds.forEach(function(id) {
    var state = srsStates[id];
    if (!state || isDue(state)) count++;
  });
  return count;
}
