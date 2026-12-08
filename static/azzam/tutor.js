(() => {
  'use strict';
  // Original explanations and practice items, keyed to the printed student-book page.
  const lessons = [
    [4,48,'السؤال بـ Did','did|didnt|السؤال في الماضي|النفي في الماضي','في السؤال عن الماضي نبدأ بـ Did ثم الفاعل ثم أصل الفعل. بعد didn’t نستخدم الأصل أيضًا.','Did Sara go? — She didn’t go.','تحمل Did علامة الماضي، لذلك نعود من went إلى go.','Did Ali ___ home?',['went','go'],1,'بعد Did نختار أصل الفعل go.'],
    [4,48,'أفعال الماضي','past|went|played|الماضي البسيط|ماضي','في جملة الإثبات نضيف غالبًا ed للفعل المنتظم. بعض الأفعال يتغيّر شكلها، مثل go الذي يصبح went.','I played on Monday. I went home early.','تخيّل أن الرحلة انتهت أمس. عند الإخبار عنها نقول went.','Yesterday, we ___ to the park.',['went','go'],0,'الجملة تخبر عن رحلة حدثت أمس، وماضي go هو went.'],
    [4,52,'كيف حدث الفعل؟','quickly|slowly|quietly|loudly|carefully|ظروف|بسرعة|ببطء|بهدوء','كلمة quickly تعني بسرعة، وslowly تعني ببطء. ونصف الصوت بـ quietly للهدوء أو loudly للصوت المرتفع.','Nora speaks quietly in the library.','تخيّل سلحفاة تمشي. كلمة slowly تصف طريقة مشيها.','The turtle walks ___. 🐢',['quickly','slowly'],1,'نختار slowly لوصف مشية السلحفاة البطيئة.'],
    [4,53,'السبب والنتيجة','because|so|السبب|النتيجة','نضع السبب بعد because، ونضع النتيجة بعد so.','I stayed home because I was tired.','اسأل نفسك: لماذا بقيت في البيت؟ الجواب هو السبب ويأتي بعد because.','I took my coat ___ it was cold.',['because','so'],0,'البرد هو سبب أخذ المعطف.'],
    [4,53,'الربط بين فكرتين','but|and|when|الربط|روابط','تجمع and فكرتين، وتدلّ but على اختلاف بينهما، وتربط when الفعل بوقت حدوثه.','I can swim, but I can’t dive.','لاحظ الفرق بين ما أستطيع فعله وما يصعب عليّ. أستخدم but بينهما.','I like running, ___ my sister prefers walking.',['when','but'],1,'نقارن بين تفضيلين مختلفين فنستخدم but.'],
    [5,48,'النصيحة والتحذير','should|had better|نصيحة|النصيحة|تحذير','نستخدم should للنصيحة وhad better لنصيحة أقوى حين نتوقّع مشكلة. بعدهما يأتي الفعل بصيغته الأساسية.','You should rest. You had better hurry or you’ll miss the bus.','تخيّل أنك تنصح زميلًا. اختر should ثم قل الفعل مباشرة، مثل check.','You should ___ the recipe.',['checks','check'],1,'بعد should يأتي check بصيغته الأساسية.'],
    [5,52,'أفعال الطبخ','stir|pour|mix|measure|dough|طبخ|الطبخ|صب|تحريك','نستخدم pour عندما نصبّ سائلًا، وstir عندما نحرّك الطعام بالملعقة. وتعني measure أن نقيس الكمية.','Pour the milk into the bowl. Stir it with a spoon.','راقب الحركة: ينتقل الحليب من الإبريق عند الصبّ وتدور الملعقة عند التحريك.','___ the soup with a spoon.',['Stir','Pour'],0,'حركة الملعقة داخل الحساء هي stir.'],
    [5,53,'الشرط الصفري','الشرط|شرط|if|conditional|zero','عندما نصف عادة أو نتيجة تتكرر، نستخدم المضارع البسيط في جزأي الجملة. يبدأ الشرط بـ if.','If the soup is cold, I heat it.','فكّر في وصفة تتبعها كل مرة. ماذا تفعل كلما برد الحساء؟','If the sauce is thick, we ___ water.',['added','add'],1,'نصف ما نفعله عادة، فنستخدم add في المضارع.'],
    [6,48,'الماضي المستمر','while|when|was|were|past|ماضي|الماضي المستمر','لوصف حدث كان مستمرًا، نستخدم was أو were مع فعل ينتهي بـ ing. وقد يحدث فعل قصير في أثنائه.','We were reading when the bell rang.','تخيّل خطًا طويلًا للقراءة ونقطة عليه لرنين الجرس. القراءة كانت مستمرة.','They ___ working when I arrived.',['were','was'],0,'مع They نستخدم were ثم working.'],
    [6,52,'مَن يساعد في الحريق؟','firefighter|fire station|fire truck|ambulance|إطفاء|اطفائي|حريق|المهن','firefighter هو رجل الإطفاء، وfire station محطة الإطفاء، وfire truck سيارة الإطفاء.','The firefighter drives a fire truck.','رتّبها في ذهنك: شخص، مكان، مركبة. firefighter يدل على الشخص.','Which word names a person?',['fire truck','firefighter'],1,'firefighter اسم الشخص، وfire truck اسم المركبة.'],
    [6,53,'متى أستخدم who وwhich؟','who|which|that|relative|الموصول|وصل','تساعدنا جملة الوصل على تحديد شخص أو شيء. نستخدم who للشخص وwhich للشيء، ويمكن استخدام that لكليهما في هذا النوع من الجمل.','The teacher who helped me is here.','انظر إلى الاسم قبل الفراغ: إذا كان إنسانًا يمكنك اختيار who.','The truck ___ carries water is red.',['which','who'],0,'الشاحنة شيء، لذا نختار which.'],
    [6,24,'الشرط الأول','first conditional|الشرط الاول|will','للتحدث عن احتمال حقيقي في المستقبل، يأتي المضارع بعد if، ثم will مع أصل الفعل في النتيجة.','If it rains tomorrow, we will stay home.','تخيّل أن الغد لم يأت بعد. النتيجة المتوقعة نعبر عنها بـ will.','If I finish early tomorrow, I ___ you.',['will call','called'],0,'النتيجة متوقعة في المستقبل، فنقول will call.'],
    [6,24,'الشرط الصفري','zero conditional|الشرط الصفري|شرط|conditional|if','لوصف حقيقة عامة نستخدم المضارع البسيط في الشرط والنتيجة.','If ice gets warm enough, it melts.','فكّر فيما يحدث للجليد كلما ارتفعت حرارته بما يكفي.','If water freezes, it ___ into ice.',['turned','turns'],1,'الجملة تصف حقيقة عامة فنستخدم turns.']
  ];
  // If the learner names a vocabulary word, keep both the explanation and the check on that word.
  const vocabulary = [
    [4,'quickly','بسرعة','ببطء','The rabbit runs quickly.'],[4,'slowly','ببطء','بسرعة','The turtle moves slowly.'],
    [4,'quietly','بهدوء','بصوت مرتفع','We speak quietly in the library.'],[4,'loudly','بصوت مرتفع','بهدوء','He sings loudly.'],
    [4,'carefully','بحذر','بسرعة','I carry the glass carefully.'],
    [5,'stir','يحرّك بالملعقة','يصبّ','I stir the soup.'],[5,'pour','يصبّ','يقيس','I pour the juice into a cup.'],
    [5,'measure','يقيس','يخلط','We measure the flour.'],[5,'mix','يخلط','يقطع','We mix the eggs and milk.'],
    [5,'dough','عجين','صلصة','The dough is soft.'],
    [6,'firefighter','رجل إطفاء','مركز إطفاء','The firefighter helps people.'],
    [6,'fire truck','سيارة إطفاء','سيارة إسعاف','The fire truck is red.'],
    [6,'fire station','محطة إطفاء','مركز شرطة','The truck is at the fire station.'],
    [6,'ambulance','سيارة إسعاف','سيارة إطفاء','The ambulance is at the hospital.']
  ];
  function wordLesson([grade, word, meaning, other, example]) {
    const answers = word.length % 2 ? [meaning,other] : [other,meaning];
    return [grade,52,word,word,'معنى '+word+' في هذا الدرس: '+meaning+'.',example,
      'اربط الكلمة بمعناها ثم اقرأ المثال بصوتك: '+word+' — '+meaning+'.',
      'ما معنى '+word+' في المثال؟',answers,answers.indexOf(meaning),'معنى '+word+' هنا هو '+meaning+'.'];
  }

  const byId = id => document.getElementById(id);
  const messages = byId('msgs'), choices = byId('qs'), form = byId('f'), input = byId('q');
  const grades = {4:'الرابع',5:'الخامس',6:'السادس'};
  let grade, current;

  function say(text, who='b', lang='ar') {
    const item = document.createElement('div');
    item.className = 'm ' + who;
    item.lang = lang;
    item.dir = lang === 'en' ? 'ltr' : 'auto';
    item.textContent = text;
    messages.append(item);
    messages.scrollTop = messages.scrollHeight;
    return item;
  }

  function options(items, allowQuestion=false) {
    choices.replaceChildren();
    form.hidden = !allowQuestion;
    for (const [label, action] of items) {
      const button = document.createElement('button');
      button.textContent = label;
      button.dir = 'auto';
      button.onclick = () => { say(label,'u'); action(); };
      choices.append(button);
    }
  }

  function chooseGrade() {
    grade = current = null;
    messages.replaceChildren();
    say('أهلًا، أنا عزّام 🦅 في أيّ صف تدرس؟');
    options(Object.entries(grades).map(([key,label]) => [label, () => {
      grade = Number(key); newQuestion();
    }]));
  }

  function topics(list) {
    return list.map(row => [row[2], () => explain(row)]);
  }

  function newQuestion() {
    current = null;
    say('ما سؤالك من Top Goal ' + (grade-3) + '؟ اكتب كلمة أو رقم صفحة، أو اختر درسًا.');
    options([...topics(lessons.filter(r=>r[0]===grade)), ['تغيير الصف',chooseGrade]],true);
  }

  function explain(row, repeat=false) {
    current = row;
    say(repeat ? row[6] : row[4]);
    say(row[5],'b','en');
    const item = say('');
    const link = document.createElement('a');
    link.href = byId('book-'+grade).href;
    link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'كتاب الطالب · Top Goal '+(grade-3)+' · ص '+row[1];
    item.append(link);
    say('هل تجرّب سؤالًا على هذه الفكرة؟');
    options([['جرّبني',quiz],['أعد الشرح',()=>explain(row,true)],['سؤال جديد',newQuestion]]);
  }

  function quiz() {
    const row = current;
    say(row[7],'b',/[\u0600-\u06ff]/.test(row[7])?'ar':'en');
    options(row[8].map((label,index)=>[label,()=>{
      say((index===row[9]?'أحسنت! ':'الإجابة المناسبة هي '+row[8][row[9]]+'. ')+row[10]);
      say('هل تريد الشرح بطريقة أخرى أم لديك سؤال جديد؟');
      options([['أعد الشرح',()=>explain(row,true)],['سؤال جديد',newQuestion]]);
    }]));
  }

  function norm(t) {
    return t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ًٌٍَُِّْـ]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }

  form.onsubmit = event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query || form.hidden) return;
    input.value = ''; say(query,'u');
    const t = ' '+norm(query)+' ';
    const page = t.match(/\b(\d{1,3})\b/);
    const pool = lessons.filter(r=>r[0]===grade && (!page || r[1]===Number(page[1])));
    const exactWords = vocabulary.filter(([g,w])=>g===grade && (!page || Number(page[1])===52) && t.includes(' '+w+' '));
    if (exactWords.length===1) return explain(wordLesson(exactWords[0]));
    if (exactWords.length>1) {
      say('بأيّ كلمة نبدأ؟');
      return options(topics(exactWords.map(wordLesson)),true);
    }
    const matched = pool.filter(row=>[row[2],...row[3].split('|')].some(word=>t.includes(' '+norm(word)+' ')));
    const found = matched.length ? matched : page ? pool : [];
    if (found.length===1) return explain(found[0]);
    say(found.length?'أي فكرة تقصد؟':'لم أجد شرحًا مطابقًا لسؤالك في الدروس المجهزة. يمكنك فتح كتاب صفّك أو اختيار درس آخر.');
    if (!found.length) {
      const link = document.createElement('a'); link.href=byId('book-'+grade).href; link.textContent='فتح كتاب الصف '+grades[grade]; link.target='_blank'; link.rel='noopener'; say('').append(link);
    }
    options([...topics(found.length?found:lessons.filter(r=>r[0]===grade)),['تغيير الصف',chooseGrade]],true);
  };

  const panel=byId('bot'), launcher=byId('fab');
  function openPanel(open) {
    panel.classList.toggle('on',open);
    launcher.setAttribute('aria-expanded',String(open));
    (open ? byId('x') : launcher).focus();
  }
  launcher.onclick=()=>openPanel(!panel.classList.contains('on'));
  byId('x').onclick=()=>openPanel(false);
  panel.onkeydown=e=>{if(e.key==='Escape')openPanel(false);};
  chooseGrade();
})();
