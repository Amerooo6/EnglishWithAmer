(() => {
  'use strict';
  const links = [...document.querySelectorAll('a.library-search-trigger')];
  if (!links.length || typeof HTMLDialogElement === 'undefined' ||
      typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  // All queries use the existing, first-semester catalog. No duplicate index,
  // no remote search service, and no change to the semester lock.
  const d = document.createElement('dialog');
  d.id = 'library-search-dialog';
  d.setAttribute('aria-labelledby', 'library-search-title');
  d.innerHTML = '<div class="library-search-top"><h2 id="library-search-title">البحث في المكتبة</h2><button class="library-search-close" type="button" aria-label="إغلاق البحث">×</button></div><form method="get"><input type="hidden" name="term" value="1"><label for="library-search-query">اسم الدرس أو رقم الصفحة</label><input type="search" id="library-search-query" name="q" placeholder="مثال: سادس صفحة 33" dir="auto" maxlength="120" required enterkeyhint="search" autocomplete="off"><button type="submit">بحث</button><small hidden>تُفتح النتائج في تبويب جديد لتبقى في صفحتك.</small></form>';
  const form = d.querySelector('form');
  const input = d.querySelector('input[type=search]');
  let opener;

  for (const link of links) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', d.id);
    link.addEventListener('click', e => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      opener = link;
      const url = new URL(link.href);
      url.search = '';
      url.hash = 'catalog';
      form.action = url.href;
      form.target = link.target === '_blank' ? '_blank' : '_self';
      form.rel = 'noopener';
      form.querySelector('small').hidden = form.target !== '_blank';
      // If a visitor is already searching the catalog, retain the query.
      const current = new URLSearchParams(location.search).get('q');
      input.value = current || '';
      if (!d.isConnected) document.body.append(d);
      input.disabled = false;
      if (!d.open) d.showModal();
      input.focus();
      if (input.value) input.select();
    });
  }

  d.querySelector('.library-search-close').addEventListener('click', () => d.close());
  d.addEventListener('close', () => {d.remove();opener?.focus({preventScroll:true});});
  form.addEventListener('submit', e => {
    input.value = input.value.trim();
    if (!input.value) {e.preventDefault();input.focus();return;}
    if (form.target === '_blank') setTimeout(() => d.close(), 0);
  });
})();
