(() => {
  'use strict';

  // The catalog is supplied by Hugo in newest-first order.
  const kinds = {
    clip:   {label:'مقاطع الدروس', icon:'▶️', color:'#2f80ed'},
    gift:   {label:'تحديات وألعاب', icon:'🧩', color:'#9051c5'},
    lesson: {label:'الدروس', icon:'📖', color:'#d1517e'},
    act:    {label:'الأنشطة', icon:'✏️', color:'#c98228'},
    rev:    {label:'المراجعات', icon:'🔄', color:'#248766'},
    essay:  {label:'خواطر تربوية', icon:'🖋️', color:'#198284'}
  };
  const gradeNames = {'1':'الرابع','2':'الخامس','3':'السادس'};
  const filters = {all:'الكل','1':'الرابع','2':'الخامس','3':'السادس',gift:'تحديات وألعاب',essay:'خواطر تربوية'};
  const pageSize = 4;
  const params = new URLSearchParams(location.search);
  let scope = params.get('grade') || params.get('g') || params.get('section') || params.get('s') || 'all';
  scope = ({'4':'1','5':'2','6':'3',gifted:'gift',essays:'essay'})[scope] || scope;
  if (!Object.hasOwn(filters, scope)) scope = 'all';
  const rawKind = params.get('kind');
  const review = document.getElementById('grade-review');
  if (gradeNames[scope]) review.search = '?grade='+(Number(scope)+3);
  if (rawKind==='quiz' && (!params.has('term') || params.get('term')==='1')) {
    // Old bookmarks used the catalog's course number, not the school grade.
    location.replace(review.href);
    return;
  }
  const kind = rawKind === 'all' || Object.hasOwn(kinds, rawKind) ? rawKind : '';
  const scopeName = gradeNames[scope] ? 'الصف '+gradeNames[scope] : filters[scope];
  const grid = document.getElementById('grid');
  const pager = document.getElementById('catalog-nav');
  const input = document.getElementById('find');
  const title = document.getElementById('catalog');
  const normalize = value => value.toLowerCase().replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)).replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآٱ]/g,'ا');
  input.value = params.get('q') || '';

  function urlFor({filter=scope, type='', query='', page=1}={}) {
    const queryParams = new URLSearchParams();
    if (params.get('term')==='1') queryParams.set('term','1');
    if (gradeNames[filter]) queryParams.set('grade',filter);
    else if (filter !== 'all') queryParams.set('s',filter);
    if (type) queryParams.set('kind',type);
    if (query) queryParams.set('q',query);
    if (page > 1) queryParams.set('pg',page);
    const queryString = queryParams.toString();
    return location.pathname + (queryString ? '?'+queryString : '') + '#catalog';
  }

  function inScope(resource) {
    if (scope === 'all') return true;
    if (scope === 'essay' || scope === 'gift') return resource.kind === scope && (!resource.grade || resource.game);
    return String(resource.grade) === scope || (!resource.grade && resource.kind !== 'essay');
  }
  const games = ['العائلة','الاهتمامات','الحشرات'].map((island,i)=>({
    kind:'gift', grade:i+1, game:true, unit:1,
    title:'رحلة الكنز · جزيرة '+island,
    description:'الوحدة الأولى · جزيرتان مع أبو عزمة · مفردات وقواعد',
    url:new URL('challenge.html?unit=g'+(i+4)+'-u1&v=9',document.currentScript.src).href
  }));
  games.push(...['الزيارة','المنزل','الصحة'].map((island,i)=>({
    kind:'gift', grade:i+1, game:true, unit:2,
    title:'رحلة الكنز · جزيرة '+island,
    description:'الوحدة الثانية · جزيرتان مع أبو عزمة · مفردات وقواعد',
    url:new URL('challenge.html?unit=g'+(i+4)+'-u2&v=9',document.currentScript.src).href
  })));
  games.push(...['القصص','المهن','الهوايات'].map((island,i)=>({
    kind:'gift', grade:i+1, game:true, unit:3,
    title:'رحلة الكنز · جزيرة '+island,
    description:'الوحدة الثالثة · جزيرتان مع أبو عزمة · مفردات وقواعد',
    url:new URL('challenge.html?unit=g'+(i+4)+'-u3&v=10',document.currentScript.src).href
  })));
  games.push(...['المرح','المذاق','الفضاء'].map((island,i)=>({
    kind:'gift', grade:i+1, game:true, unit:4,
    title:'رحلة الكنز · جزيرة '+island,
    description:'الوحدة الرابعة · جزيرتان مع أبو عزمة · مفردات وقواعد',
    url:new URL('challenge.html?unit=g'+(i+4)+'-u4&v=11',document.currentScript.src).href
  })));
  const study = JSON.parse(document.getElementById('study-index').textContent);
  const skillWords = {Grammar:'قواعد قرامر جرامر',Vocabulary:'مفردات كلمات',Reading:'قراءة قراءه فهم المقروء',Spelling:'تهجئة تهجئه املاء'};
  const reviews = [1,2,3].map(grade=>({
    grade, kind:'rev', title:'المراجعة الشاملة · الصف '+gradeNames[grade],
    description:'تدرّب على المفردات والقواعد والتهجئة وفهم المقروء، ثم راجع أخطاءك مع عزّام.',
    url:review.pathname+'?grade='+(grade+3)
  })).filter(inScope);
  const scoped = [...games,...study,...libraryResources].filter(inScope);
  const guides = [1,2,3].map(grade => ({
    grade, kind:'lesson', title:'دروس الإنجليزي ومراجعة Top Goal '+grade,
    description:'شرح الوحدات الأربع حسب الصفحة ومراجعة الفصل الأول وقائمة الفيديوهات.',
    url:new URL('top-goal-'+grade+'/',document.currentScript.src).href
  })).filter(inScope);
  function displayTitle(resource) {
    if (resource.kind === 'clip') return '<bdi lang="en">Top Goal '+resource.grade+'</bdi> · '+esc(resource.title);
    return '<bdi>'+esc(resource.title)+'</bdi>';
  }
  function blurb(resource) {
    const desc = (resource.description || '').trim();
    if (desc && desc !== resource.title) return desc;
    if (resource.kind === 'clip' && resource.grade) return 'شرح بالفيديو من كتاب الصف '+gradeNames[resource.grade]+'.';
    return resource.grade ? 'من مقرر الصف '+gradeNames[resource.grade]+'.' : '';
  }
  const mascot = `<span class="azma" aria-hidden="true">
    <svg viewBox="0 0 100 100" width="54" height="54" focusable="false">
      <circle cx="50" cy="52" r="39" fill="#f1e6ff"/>
      <g stroke="#15374b" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M32 69 18 93l20-7 9-15" fill="#2683bd"/>
        <path d="M31 44Q16 79 48 85Q78 88 75 49" fill="#0eac86"/>
        <path d="M43 52Q31 81 58 82Q75 78 71 56" fill="#ffcf45" stroke="none"/>
        <path d="M29 52Q47 67 74 51L69 63Q44 76 29 52" fill="#ed5061"/>
        <path d="M35 83Q38 77 42 84M54 85Q58 79 62 85" stroke="#ed8727" stroke-width="6"/>
        <g class="azma-head">
          <path d="M30 48Q17 33 35 19L27 11Q38 8 45 15L44 6Q57 7 60 16Q81 19 78 42Q76 56 54 57Q38 58 30 48" fill="#14c18c"/>
          <path d="M44 37C40 19 71 15 74 34S49 57 44 37" fill="#fffcef" stroke="none"/>
          <g class="azma-eye"><circle cx="60" cy="33" r="7" fill="#14243e" stroke="none"/><circle cx="62" cy="30" r="2.5" fill="white" stroke="none"/></g>
          <ellipse cx="51" cy="44" rx="5" ry="2.8" fill="#ff9781" stroke="none"/>
          <path d="M66 46Q68 60 80 48L76 40Z" fill="#ef8124"/>
          <path d="M67 43Q69 30 80 35Q91 39 84 55Q79 45 67 43" fill="#ffca30"/>
        </g>
        <g class="azma-wing">
          <path d="M35 56Q19 56 10 34Q2 39 10 53Q1 55 14 66Q7 70 22 76Q39 83 41 65" fill="#079c8d"/>
          <path d="M10 53 20 60M14 66 24 69" fill="none" stroke="#93f4c7"/>
        </g>
        <path class="azma-star" fill="#ffda42" stroke="#e89016" stroke-width="2" d="M86 7l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>
      </g>
    </svg></span>`;
  const greetings = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    for (const {target,isIntersecting,intersectionRatio} of entries) {
      if (!isIntersecting) target.classList.remove('greet');
      else if (intersectionRatio >= .55) target.classList.add('greet');
    }
  }, {threshold:[0,.55]}) : null;
  function sampleLink(resource, fullCard=false) {
    const type = kinds[resource.kind];
    const visited = done.includes(resource.url) ? ' done' : '';
    const attr = ' data-s="'+esc(resource.url)+'" href="'+esc(resource.url)+'"';
    const text = blurb(resource);
    if (!fullCard) {
      return '<a class="shelf-sample'+visited+'"'+attr+'><strong>'+displayTitle(resource)+'</strong>'+
        (text ? '<small>'+esc(text)+'</small>' : '')+'</a>';
    }
    const grade = resource.grade && resource.kind !== 'clip' ? ' · الصف '+gradeNames[resource.grade] : '';
    const tag = '<span class="tag">'+type.icon+' '+type.label+grade+'</span>';
    const label = resource.game ? '<span class="treasure-label">'+tag+mascot+'</span>' : tag;
    return '<a class="card'+visited+'"'+attr+' style="--c:'+type.color+'">'+label+'<h3>'+displayTitle(resource)+'</h3>'+
      (text ? '<p>'+esc(text)+'</p>' : '')+'</a>';
  }
  function renderShelf(key) {
    const rows = scoped.filter(row=>row.kind===key);
    if (!rows.length) return '';
    const type = kinds[key];
    let sample = rows[0];
    if (gradeNames[scope]) sample = rows.find(row=>String(row.grade)===scope) || sample;
    else if (key==='gift') sample = rows.find(row=>row.game) || sample;
    const link = rows.length===1 ? sample.url : urlFor({type:key});
    const aria = rows.length===1 ? 'المزيد عن '+sample.title : 'المزيد من '+type.label;
    const visit = rows.length===1 ? ' data-s="'+esc(sample.url)+'"' : '';
    return '<section class="resource-shelf" data-kind="'+key+'" style="--c:'+type.color+'"><div class="shelf-head"><h3><span aria-hidden="true">'+type.icon+'</span>'+type.label+'</h3>'+
      '<a class="shelf-more"'+visit+' href="'+esc(link)+'" aria-label="'+esc(aria)+'">المزيد <span aria-hidden="true">←</span></a></div>'+sampleLink(sample)+'</section>';
  }
  function navLink(href,label,rel='') {
    return '<a href="'+esc(href)+'"'+(rel?' rel="'+rel+'"':'')+'>'+esc(label)+'</a>';
  }
  function renderPage(requestedPage=1) {
    greetings?.disconnect();
    const query = input.value.trim();
    const overview = !kind && !query && (scope==='all' || gradeNames[scope]);
    const gradeView = Boolean(gradeNames[scope]);
    review.hidden = !(overview && gradeView);
    grid.className = overview ? 'shelves' : 'grid';
    document.getElementById('home-intro').hidden = scope!=='all' || Boolean(kind);
    document.getElementById('home-extras').hidden = !overview || scope!=='all';
    document.getElementById('to-grades').hidden = scope==='all' && !kind;
    const books = document.querySelector('.book-sources');
    books.hidden = !overview;
    books.querySelectorAll('a').forEach(book => {
      book.hidden = gradeView && book.id !== 'book-'+(Number(scope)+3);
    });
    if (overview) {
      title.textContent = gradeView ? 'موارد '+scopeName : 'مختارات من المكتبة';
      grid.innerHTML = Object.keys(kinds).map(renderShelf).join('');
      pager.innerHTML = scoped.length ? navLink(urlFor({type:'all'}),gradeView?'كل موارد '+scopeName:'تصفّح كل الموارد') : '';
      return;
    }
    const viewName = kinds[kind]?.label || (gradeView || scope==='all' ? 'كل الموارد' : scopeName);
    title.textContent = (query ? 'نتائج البحث' : viewName)+(gradeView?' · '+scopeName:'');
    const words = normalize(query).replace(/(?:^|\s)(?:ص|صفحة|صفحه|page)\s*(?=[0-9])/g,' ').split(/\s+/).filter(Boolean);
    const catalog = query && !kind ? [...guides,...scoped] : scoped;
    const rows = (kind==='rev' || query ? [...reviews,...catalog] : catalog).filter(row => {
      if (kind && kind!=='all' && kind!==row.kind) return false;
      const names = row.grade ? 'Top Goal '+row.grade+' TG'+row.grade+' توب قول '+row.grade+' توب جول '+row.grade+' الصف '+gradeNames[row.grade]+' الابتدائي انجليزي اللغة الإنجليزية' : '';
      const intent = row.kind==='clip' ? 'شرح دروس الانجليزي فيديو' : reviews.includes(row) ? 'مراجعة مراجعات اختبار اختبارات الوحدات' : '';
      const searchable = normalize([row.title,row.description,row.topic,row.subject,skillWords[row.subject],kinds[row.kind].label,names,intent].join(' '));
      return words.every(word=>{
        if (/^\d{2,3}$/.test(word) && Number(word)>=10 && Number(word)<=105) {
          const range = String(row.pages||'').match(/\d+/g);
          return range ? Number(range[0])<=Number(word) && Number(word)<=Number(range[range.length-1]) : false;
        }
        return searchable.includes(word);
      });
    });
    if (query && (!kind || kind==='rev' || kind==='all')) {
      const score = row => {
        const phrases = skillWords[row.subject];
        if (!phrases) return 0;
        return words.some(w=>[...phrases.split(' '),row.subject.toLowerCase()].includes(w)) ? 1 : 0;
      };
      rows.sort((a,b)=>score(b)-score(a));
    }
    // In the video collection, use the same order as the books.
    if (kind==='clip') rows.sort((a,b)=>a.grade-b.grade || a.title.localeCompare(b.title,'en',{numeric:true}));
    const last = Math.max(1,Math.ceil(rows.length/pageSize));
    const page = Math.min(last,Math.max(1,parseInt(requestedPage,10)||1));
    grid.innerHTML = rows.length ? rows.slice((page-1)*pageSize,page*pageSize).map(row=>sampleLink(row,true)).join('') :
      '<p class="empty" role="status">لم نجد موردًا مطابقًا. جرّب اسم الدرس أو رقم الصفحة.</p>';
    grid.querySelectorAll(".azma").forEach(bird=>greetings?.observe(bird.closest(".card")));
    const links = [];
    if (page>1) links.push(navLink(urlFor({type:kind,query,page:page-1}),'السابق','prev'));
    if (page<last) links.push(navLink(urlFor({type:kind,query,page:page+1}),'التالي','next'));
    if (!gradeView && scope!=='all' || kind || query) {
      links.push(navLink(urlFor({filter:gradeView?scope:'all'}),gradeView?'العودة إلى مختارات '+scopeName:'العودة إلى المختارات'));
    }
    pager.innerHTML = links.join('');
  }
  const chips = document.getElementById('chips');
  for (const filter of ['all','1','2','3','gift','essay']) {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = filters[filter];
    const gradeGames = filter==='gift' && Boolean(gradeNames[scope]);
    chip.setAttribute('aria-pressed',String(kind==='gift' ? filter==='gift' : scope===filter));
    chip.onclick = () => location.assign(urlFor({filter:gradeGames?scope:filter,type:gradeGames?'gift':'',query:input.value.trim()}));
    chips.append(chip);
  }
  input.addEventListener('input', () => {
    history.replaceState(null,'',urlFor({type:kind,query:input.value.trim()}));
    renderPage();
  });
  renderPage(params.get('pg'));
})();

