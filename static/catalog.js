const filters = document.querySelector('.filters');
const search = document.querySelector('#search');
const grade = document.querySelector('#grade');
const kind = document.querySelector('#kind');
const result = document.querySelector('#result');
const cards = [...document.querySelectorAll('.cards article')];
const normalize = text => text.replace(/[٠-٩]/g, n => '٠١٢٣٤٥٦٧٨٩'.indexOf(n)).toLowerCase().replace(/[\u064B-\u065F\u0670ـ]/g, '').replace(/[أإآٱ]/g, 'ا');
const format = new Intl.NumberFormat('ar-SA');

function applyFilters() {
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const heading = document.querySelector('#catalog-heading');
  const labels = {'4':'الصف الرابع · Top Goal 1','5':'الصف الخامس · Top Goal 2','6':'الصف السادس · Top Goal 3'};
  if (heading) heading.textContent = [labels[grade.value], kind.value].filter(Boolean).join(' · ') || 'كل الموارد';
  let count = 0;
  for (const card of cards) {
    const content = normalize(card.textContent);
    const matches = (!grade.value || grade.value === card.dataset.grade)
      && (!kind.value || kind.value === card.dataset.kind)
      && terms.every(term => content.includes(term));
    card.hidden = !matches;
    if (matches) count++;
  }
  result.textContent = count ? 'عدد الموارد المعروضة: ' + format.format(count) : 'لا توجد موارد مطابقة.';
}

const params = new URLSearchParams(location.search);
grade.value = params.get('grade') || '';
kind.value = ({essays:'الخواطر التربوية',gifted:'موهبة وإثراء'})[params.get('section')] || '';
filters.hidden = false;
search.addEventListener('input', applyFilters);
grade.addEventListener('change', applyFilters);
kind.addEventListener('change', applyFilters);
applyFilters();
