(() => {
  'use strict';
  const stars = document.getElementById('stars');
  function visits(completed) {
    try {
      const saved = JSON.parse(localStorage.getItem('ewa_done') || '[]');
      const pages = new Set(Array.isArray(saved) ? saved : []);
      if (completed) {
        pages.add(location.pathname);
        localStorage.setItem('ewa_done', JSON.stringify([...pages]));
      }
      if (stars) stars.textContent = '⭐ ' + pages.size;
    } catch { /* Activities also work without device storage. */ }
  }
  if (stars) visits(false);
  for (const puzzle of document.querySelectorAll('[data-puzzle]')) {
    const rounds = [...puzzle.querySelectorAll('.puzzle-round')];
    const finish = puzzle.querySelector('.puzzle-finish');
    function showRound(index, focus = true) {
      finish.hidden = true;
      rounds.forEach((round, i) => { round.hidden = i !== index; });
      if (focus) rounds[index].querySelector('legend').focus();
    }
    rounds.forEach((round, index) => {
      const next = round.querySelector('[data-next]');
      const feedback = round.querySelector('[role="status"]');
      round.addEventListener('change', event => {
        if (!event.target.matches('input[type=radio]')) return;
        const correct = event.target.hasAttribute('data-right');
        next.hidden = !correct;
        feedback.dataset.state = correct ? 'right' : 'retry';
        feedback.textContent = correct ? '✓ أحسنت!' : 'جرّب ثانية. ' + round.dataset.hint;
      });
      next.addEventListener('click', () => {
        if (!round.querySelector('[data-right]:checked')) return;
        if (index + 1 < rounds.length) return showRound(index + 1);
        round.hidden = true;
        finish.hidden = false;
        finish.querySelector('h2').focus();
        visits(true);
      });
    });
    puzzle.querySelector('[data-restart]').addEventListener('click', () => {
      for (const round of rounds) {
        round.querySelectorAll('input').forEach(input => { input.checked = false; });
        round.querySelector('[role="status"]').textContent = '';
        round.querySelector('[data-next]').hidden = true;
      }
      showRound(0);
    });
    if (rounds.length) showRound(0, false);
  }
})();
