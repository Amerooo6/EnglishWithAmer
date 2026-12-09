(() => {
  'use strict';
  const quiz = document.querySelector('[data-unit-quiz]');
  if (!quiz) return;
  const get = key => quiz.querySelector('[data-' + key + ']');
  const units = JSON.parse(get('bank').textContent);
  const selector = quiz.querySelector('select');
  const form = get('question');
  const radios = [...form.querySelectorAll('input[type=radio]')];
  const attempts = new Map();
  const number = new Intl.NumberFormat('ar-SA');
  const skills = ['المفردات', 'القواعد', 'فهم المقروء'];
  let unit, attempt;

  function chooseUnit() {
    const match = location.hash.match(/^#unit-([1-9]\d*)$/);
    const index = match && units[Number(match[1])-1] ? Number(match[1])-1 : 0;
    selector.selectedIndex = index;
    unit = units[index];
    if (!attempts.has(index)) {
      const firstSlot = Math.random() < 0.5 ? 0 : 1;
      const rightSlots = unit.questions.map((_, i) => (i + firstSlot) % 2);
      // Shuffle a balanced set so both positions occur in each short quiz.
      for (let j = rightSlots.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [rightSlots[j], rightSlots[k]] = [rightSlots[k], rightSlots[j]];
      }
      attempts.set(index, {index:0, choices:[], rightSlots});
    }
    attempt = attempts.get(index);
    render();
  }

  function render(focus=false) {
    const i = attempt.index;
    const finished = i === unit.questions.length;
    form.hidden = finished;
    get('result').hidden = !finished;
    if (finished) {
      const score = attempt.choices.filter((chosen, j) => chosen === attempt.rightSlots[j]).length;
      get('score').textContent = number.format(score) + ' من ' + number.format(unit.questions.length);
      if (focus) get('result').querySelector('h2').focus();
      return;
    }

    const q = unit.questions[i];
    const selected = attempt.choices[i];
    const corrected = selected !== undefined;
    get('progress').textContent = 'السؤال ' + number.format(i+1) + ' من ' + number.format(unit.questions.length) + ' · ' + skills[i];
    get('prompt').textContent = q.prompt;
    get('passage').hidden = !q.passage;
    get('passage').textContent = q.passage || '';
    radios.forEach((radio, slot) => {
      radio.nextElementSibling.textContent = slot === attempt.rightSlots[i] ? q.answer : q.other;
      radio.checked = selected === slot;
      radio.disabled = corrected;
    });
    get('feedback').hidden = !corrected;
    get('check').hidden = corrected;
    get('next').hidden = !corrected;
    if (corrected) {
      const right = selected === attempt.rightSlots[i];
      get('verdict').textContent = right ? '✓ إجابة صحيحة' : 'لنراجع الإجابة الصحيحة';
      get('answer').textContent = q.answer;
      get('contrast').hidden = right;
      get('contrast').textContent = right ? '' : q.contrast;
      get('why').textContent = q.why;
      get('source').href = quiz.dataset.home + '?' + new URLSearchParams({grade:quiz.dataset.grade, ask:1, p:q.page});
      get('source').textContent = 'راجع مع عزّام · ص ' + number.format(q.page);
      get('next').textContent = i+1 === unit.questions.length ? 'عرض النتيجة' : 'السؤال التالي';
    }
    if (focus) {
      const questionStart = q.passage ? 'passage' : 'prompt';
      get(corrected ? 'verdict' : questionStart).focus();
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const selected = radios.findIndex(radio => radio.checked);
    if (selected < 0 || attempt.choices[attempt.index] !== undefined) return;
    attempt.choices[attempt.index] = selected;
    render(true);
  });
  get('next').addEventListener('click', () => {
    if (attempt.choices[attempt.index] === undefined) return;
    attempt.index++;
    render(true);
  });
  get('restart').addEventListener('click', () => {
    attempts.delete(selector.selectedIndex);
    chooseUnit();
    get('prompt').focus();
  });
  selector.addEventListener('change', () => {
    history.replaceState(null, '', '#unit-' + selector.value);
    chooseUnit();
  });
  window.addEventListener('hashchange', chooseUnit);
  chooseUnit();
})();
