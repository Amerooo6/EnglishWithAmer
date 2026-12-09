(() => {
  'use strict';
  const quiz = document.querySelector('[data-unit-quiz]');
  if (!quiz) return;
  const get = key => quiz.querySelector('[data-' + key + ']');
  const questions = JSON.parse(get('bank').textContent);
  const form = get('question');
  const radios = [...form.querySelectorAll('input[type=radio]')];
  const number = new Intl.NumberFormat('ar-SA');
  const skills = ['المفردات', 'القواعد', 'فهم المقروء'];
  let index, choices, rightSlots;

  function start(focus=false) {
    index = 0;
    choices = [];
    const firstSlot = Math.random() < 0.5 ? 0 : 1;
    rightSlots = questions.map((_, i) => (i + firstSlot) % 2);
    // Both positions occur in every short quiz.
    for (let j = rightSlots.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [rightSlots[j], rightSlots[k]] = [rightSlots[k], rightSlots[j]];
    }
    render(focus);
  }

  function render(focus=false) {
    const i = index;
    const finished = i === questions.length;
    form.hidden = finished;
    get('result').hidden = !finished;
    if (finished) {
      const score = choices.filter((chosen, j) => chosen === rightSlots[j]).length;
      get('score').textContent = number.format(score) + ' من ' + number.format(questions.length);
      if (focus) get('result').querySelector('h2').focus();
      return;
    }

    const q = questions[i];
    const selected = choices[i];
    const corrected = selected !== undefined;
    get('progress').textContent = 'السؤال ' + number.format(i+1) + ' من ' + number.format(questions.length) + ' · ' + skills[i];
    get('prompt').textContent = q.prompt;
    get('passage').hidden = !q.passage;
    get('passage').textContent = q.passage || '';
    radios.forEach((radio, slot) => {
      radio.nextElementSibling.textContent = slot === rightSlots[i] ? q.answer : q.other;
      radio.checked = selected === slot;
      radio.disabled = corrected;
    });
    get('feedback').hidden = !corrected;
    get('check').hidden = corrected;
    get('next').hidden = !corrected;
    if (corrected) {
      const right = selected === rightSlots[i];
      get('verdict').textContent = right ? '✓ إجابة صحيحة' : 'لنراجع الإجابة الصحيحة';
      get('answer').textContent = q.answer;
      get('contrast').hidden = right;
      get('contrast').textContent = right ? '' : q.contrast;
      get('why').textContent = q.why;
      get('source').href = quiz.dataset.home + '?' + new URLSearchParams({grade:quiz.dataset.grade, ask:1, p:q.page});
      get('source').textContent = 'راجع مع عزّام · ص ' + number.format(q.page);
      get('next').textContent = i+1 === questions.length ? 'عرض النتيجة' : 'السؤال التالي';
    }
    if (focus) {
      const questionStart = q.passage ? 'passage' : 'prompt';
      get(corrected ? 'verdict' : questionStart).focus();
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const selected = radios.findIndex(radio => radio.checked);
    if (selected < 0 || choices[index] !== undefined) return;
    choices[index] = selected;
    render(true);
  });
  get('next').addEventListener('click', () => {
    if (choices[index] === undefined) return;
    index++;
    render(true);
  });
  get('restart').addEventListener('click', () => start(true));
  start();
})();
