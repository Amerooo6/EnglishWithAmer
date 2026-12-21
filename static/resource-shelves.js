(() => {
  'use strict';

  // The catalog is supplied by Hugo in newest-first order.
  const kinds = {
    clip:   {label:'مقاطع الدروس', icon:'▶️', color:'#2f80ed'},
    quiz:   {label:'اختبارات الوحدات', icon:'📝', color:'#216c62'},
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
    url:new URL('challenge.html?unit=g'+(i+4)+'-u1&v=8',document.currentScript.src).href
  }));
  games.push(...['الزيارة','المنزل','الصحة'].map((island,i)=>({
    kind:'gift', grade:i+1, game:true, unit:2,
    title:'رحلة الكنز · جزيرة '+island,
    description:'الوحدة الثانية · جزيرتان مع أبو عزمة · مفردات وقواعد',
    url:new URL('challenge.html?unit=g'+(i+4)+'-u2&v=8',document.currentScript.src).href
  })));
  const scoped = [...games,...libraryResources].filter(inScope);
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
    return '<a class="card'+visited+'"'+attr+' style="--c:'+type.color+'"><span class="tag">'+type.icon+' '+type.label+grade+'</span><h3>'+displayTitle(resource)+'</h3>'+
      (text ? '<p>'+esc(text)+'</p>' : '')+'</a>';
  }
  function byUnit(a,b) {
    return a.grade-b.grade || a.unit-b.unit;
  }
  function renderShelf(key) {
    const rows = scoped.filter(row=>row.kind===key);
    if (key==='quiz') rows.sort(byUnit);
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
    const query = input.value.trim();
    const overview = !kind && !query && (scope==='all' || gradeNames[scope]);
    const gradeView = Boolean(gradeNames[scope]);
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
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const rows = scoped.filter(row => {
      if (kind && kind!=='all' && kind!==row.kind) return false;
      const names = row.grade ? 'Top Goal '+row.grade+' الصف '+gradeNames[row.grade] : '';
      const searchable = normalize([row.title,row.description,kinds[row.kind].label,names].join(' '));
      return words.every(word=>searchable.includes(word));
    });
    // In the video collection, use the same order as the books.
    if (kind==='quiz') rows.sort(byUnit);
    if (kind==='clip') rows.sort((a,b)=>a.grade-b.grade || a.title.localeCompare(b.title,'en',{numeric:true}));
    const last = Math.max(1,Math.ceil(rows.length/pageSize));
    const page = Math.min(last,Math.max(1,parseInt(requestedPage,10)||1));
    grid.innerHTML = rows.length ? rows.slice((page-1)*pageSize,page*pageSize).map(row=>sampleLink(row,true)).join('') :
      '<p class="empty" role="status">لم نجد موردًا مطابقًا. جرّب اسم الدرس أو رقم الصفحة.</p>';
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
    const type = kind==='quiz' && (filter==='all' || gradeNames[filter]) ? 'quiz' : '';
    chip.onclick = () => location.assign(urlFor({filter:gradeGames?scope:filter,type:gradeGames?'gift':type,query:input.value.trim()}));
    chips.append(chip);
  }
  input.addEventListener('input', () => {
    history.replaceState(null,'',urlFor({type:kind,query:input.value.trim()}));
    renderPage();
  });
  renderPage(params.get('pg'));
})();

