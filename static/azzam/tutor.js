(() => {
  'use strict';
  // Original explanations and practice items, keyed to the printed student-book page.
  const lessons = [
    [4,12,'كم مرة؟','how often|frequency|always|sometimes|التكرار','نسأل بـ How often لنعرف كم مرة يتكرر الفعل. نستخدم always لما يحدث دائمًا وsometimes لما يحدث أحيانًا.','How often do you walk to school? I sometimes walk to school.','تخيّل عادة تفعلها كل يوم. يمكنك وصفها بكلمة always.','I do this every single time. I ___ do it.',['sometimes','always'],1,'في كل مرة تعني always.'],
    [4,72,'الواجب والنصيحة','must|have to|should|الواجب|النصيحة|الالزام','نستخدم must وhave to لما يلزم فعله، ونستخدم should لنقدّم نصيحة. بعد هذه الكلمات نضع الفعل بصيغته الأساسية.','You must stop at a red light. You should take a break.','فكّر في الفرق بين قاعدة عليك اتباعها ونصيحة يقدمها لك صديق.','Which word makes this a rule? You ___ stop at a red light.',['must','might'],0,'الوقوف هنا واجب، فاختر must.'],
    [4,96,'توقّع الطقس','going to|توقع|توقع الطقس','للتوقّع نستخدم am أو is أو are، ثم going to وأصل الفعل.','Look at those clouds! It is going to rain.','انظر إلى الغيوم وتوقّع شيئًا سيحدث بعد قليل. بعد going to استخدم rain.','It is going to ___ soon.',['raining','rain'],1,'بعد going to نستخدم أصل الفعل.'],
    [5,17,'أفعال الحالة والحركة','state verbs|action verbs|افعال الحالة|افعال الحركة','فعل الحالة مثل like يصف شعورًا أو رأيًا. أما فعل الحركة مثل run فيمكن وصف حدوثه الآن باستخدام صيغة ing.','I like sports. I am running now.','هل تصف شعورك أم تخبر عمّا تفعله الآن؟ like يخبر عن شعورك.','Which word describes a feeling?',['run','like'],1,'يدل like على شعور، ويدل run على حركة.'],
    [5,72,'حدث مستمر وحدث قصير','past progressive|past continuous|while|الماضي المستمر','نستخدم was أو were مع فعل ينتهي بـ ing لنصف ما كان يحدث. ويمكن أن يأتي حدث قصير في الماضي أثناءه.','I was reading when the phone rang.','تخيّل القراءة مستمرة، ثم تسمع رنينًا قصيرًا. القراءة هي الحدث الأطول.','We ___ walking when it started to rain.',['were','was'],0,'مع We نستخدم were.'],
    [5,96,'السؤال بالمضارع التام','present perfect|المضارع التام','ابدأ السؤال بـ Have أو Has، ثم الفاعل، ثم التصريف الثالث للفعل. مع she أو he اختر Has.','Has she finished her drawing? Yes, she has.','عند السؤال عن شخص واحد بـ she نبدأ بـ Has ثم نستعمل finished.','___ he finished the project?',['Has','Have'],0,'مع he يبدأ السؤال بـ Has.'],
    [6,12,'المبني للمجهول','passive|passive voice|active and passive|المبني للمجهول|مبني للمجهول','عندما نركّز على الشيء الذي يقع عليه الفعل في المضارع، نضعه أولًا ثم is أو are والتصريف الثالث للفعل.','The plants are watered every morning.','ابدأ بالنباتات. لأنها جمع نضع are، ثم watered لنوضّح ما يحدث لها.','The doors ___ closed every evening.',['is','are'],1,'doors جمع، لذلك نختار are.'],
    [6,77,'التعبير عن الاحتمال','might|may|could|احتمال|الاحتمال','إذا كان حدوث الشيء ممكنًا، استخدم may أو might أو could ثم أصل الفعل.','It might rain this evening.','أنت تتوقع المطر دون جزم. بعد might ضع rain كما هي.','The sky is dark. It might ___.',['rains','rain'],1,'بعد might نستخدم أصل الفعل.'],
    [6,96,'أحداث قريبة بالمضارع التام','present perfect|already|yet|just|ever|المضارع التام','نستخدم have أو has والتصريف الثالث. تعني just أن الفعل حدث للتو، ونستخدم yet في السؤال أو النفي عن شيء ننتظره.','I have just finished my drawing. Have you finished yours yet?','انتهيت قبل لحظات؟ ضع just بين have وfinished.','I have ___ finished. I put my pencil down a second ago.',['just','yet'],0,'قبل لحظات تعني just.'],
    [4,48,'السؤال بـ Did','did|didnt|السؤال في الماضي|النفي في الماضي','في السؤال عن الماضي نبدأ بـ Did ثم الفاعل ثم أصل الفعل. بعد didn’t نستخدم الأصل أيضًا.','Did Sara go? — She didn’t go.','تحمل Did علامة الماضي، لذلك نعود من went إلى go.','Did Ali ___ home?',['went','go'],1,'بعد Did نختار أصل الفعل go.'],
    [4,48,'أفعال الماضي','past|went|played|الماضي البسيط|ماضي','في جملة الإثبات في الماضي البسيط، نضيف غالبًا -ed للفعل المنتظم، مثل play الذي يصبح played. أمّا الفعل غير المنتظم فله صيغة ماضٍ نتعلّمها، مثل go الذي يصبح went.','I played on Monday. I went home early.','تخيّل أن الرحلة انتهت أمس. عند الإخبار عنها نقول went.','Yesterday, we ___ to the park.',['went','go'],0,'الجملة تخبر عن رحلة حدثت أمس، وماضي go هو went.'],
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
  function wordLesson([grade, word, meaning, other, example], page=52) {
    const answers = word.length % 2 ? [meaning,other] : [other,meaning];
    return [grade,page,word,word,'معنى '+word+' في هذا الدرس: '+meaning+'.',example,
      'اربط الكلمة بمعناها ثم اقرأ المثال بصوتك: '+word+' — '+meaning+'.',
      'ما معنى '+word+' في المثال؟',answers,answers.indexOf(meaning),'معنى '+word+' هنا هو '+meaning+'.'];
  }

  const indexBase = new URL(".", document.currentScript.src);
  const bookWords = [["cousin", "ابن العم أو الخال أو ابنتهما", "جار", "My cousin is visiting us."],
    ["aunt", "عمّة أو خالة", "جدّة", "My aunt lives near our house."],
    ["chores", "أعمال منزلية", "ألعاب", "We share the chores at home."],
    ["cave", "كهف", "تل", "The cave is dark inside."],
    ["waterfall", "شلّال", "بحيرة", "Water falls over the rocks in a waterfall."],
    ["toothache", "ألم في الأسنان", "ألم في الأذن", "I have a toothache."],
    ["kangaroo", "كنغر", "ببغاء", "A kangaroo can jump high."],
    ["rainbow", "قوس قزح", "غيمة", "We saw a rainbow after the rain."],
    ["weather", "الطقس", "الفصل الدراسي", "The weather is sunny today."],
    ["pilot", "طيّار", "مهندس", "The pilot flies the plane."],
    ["airport", "مطار", "ميناء", "We go to the airport to catch a plane."],
    ["architect", "مهندس معماري", "مصوّر", "An architect designs buildings."],
    ["passport", "جواز سفر", "حقيبة سفر", "I put my passport in my bag before the flight."],
    ["suitcase", "حقيبة سفر", "تذكرة", "My suitcase is full of clothes."],
    ["bracelet", "سوار", "قلادة", "She wears a bracelet on her wrist."],
    ["camping", "التخييم", "التسوق", "We go camping in a tent."],
    ["hiking", "المشي في الطبيعة", "السباحة", "We go hiking in the hills."],
    ["butterfly", "فراشة", "خنفساء", "The butterfly has colorful wings."],
    ["beetle", "خنفساء", "فراشة", "A beetle has six legs."],
    ["helmet", "خوذة", "قفّاز", "Wear a helmet when you ride your bike."],
    ["satellite", "قمر صناعي", "صاروخ", "The satellite moves around Earth."],
    ["whistle", "صفّارة", "مضرب", "The referee blows a whistle."],
    ["stream", "جدول ماء", "محيط", "A small stream runs under the bridge."],
    ["semester", "فصل دراسي", "اختبار", "Our new semester starts soon."],
    ["journalist", "صحفي", "طيار", "A journalist writes news stories."],
    ["violin", "كمان", "طبلة", "She plays the violin."],
    ["photographer", "مصوّر", "مغنٍّ", "The photographer takes pictures."],
    ["bridge", "جسر", "قلعة", "We crossed the river on a bridge."],
    ["ingredients", "مكوّنات", "أدوات", "Flour and eggs are ingredients in this cake."],
    ["panda", "باندا", "نمر", "A panda eats bamboo."],
    ["island", "جزيرة", "غابة", "Water surrounds the island."],
    ["forest", "غابة", "صحراء", "Many trees grow in the forest."],
    ["headache", "صداع", "سعال", "I have a headache."],
    ["cough", "سعال", "زكام", "I have a cough."],
    ["windy", "عاصف", "مشمس", "It is windy. Hold your hat!"]];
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
      button.onclick = () => { turn++; say(label,'u'); action(); };
      choices.append(button);
    }
  }

  function chooseGrade() {
    turn++;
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

  function lessonSuggestions() {
    const available = lessons.filter(row => row[0] === grade);
    const unitFour = available.filter(row => row[1] >= 46 && row[1] <= 57);
    return [...topics(unitFour.slice(0, 2)), ['كل موضوعات صفّي', () => {
      say('اختر موضوعًا أو اكتب الكلمة التي تريد فهمها.');
      options([...topics(available), ...bookActions()], true);
    }]];
  }

  function videoActions(page) {
    if (!page || typeof libraryResources === 'undefined') return [];
    const match = libraryResources.find(resource => {
      if (resource.kind !== 'clip' || resource.grade !== grade-3) return false;
      const range = resource.title.match(/^صفحة (\d+)(?:\s*[–-]\s*(\d+))?$/);
      return range && page >= Number(range[1]) && page <= Number(range[2] || range[1]);
    });
    return match ? [['شاهد مقطع ص ' + page, () => { location.href = match.url; }]] : [];
  }

  function newQuestion() {
    turn++;
    current = null;
    say('ما الذي لفت انتباهك في Top Goal ' + (grade-3) + '؟ اكتب كلمة بالعربية أو الإنجليزية، أو اختر فكرة لتبدأ.');
    options([...lessonSuggestions(), ['تصفّح كتابي',()=>openBook()], ['تغيير الصف',chooseGrade]],true);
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
    const related = lessons.find(other => other[0] === grade && other[1] === row[1] && other !== row);
    const explore = related
      ? [[row[2] === 'أفعال الماضي' && related[2] === 'السؤال بـ Did'
        ? 'لماذا نقول Did you go?' : 'استكشف: '+related[2], () => explain(related)]]
      : [];
    const examples = row[0] === 4 && row[1] === 48 && row[2] === 'أفعال الماضي'
      ? [['أمثلة أكثر', () => showExtraPastExamples(row)], ['قائمة أفعال دروسي مع الصفحات', () => showPastVerbExamples(row)]] : [];
    say(examples.length ? 'هل ترغب في أمثلة أكثر، أو قائمة بالأفعال من دروسك مع أرقام الصفحات؟'
      : 'هل تجرّب سؤالًا على هذه الفكرة؟ يمكنك أيضًا كتابة سؤال متابعة.');
    options([...examples, ['جرّبني',quiz], ...explore, ...videoActions(row[1]), ['تصفّح الكتاب',()=>openBook(row[1])], ['أعد الشرح',()=>explain(row,true)], ['سؤال جديد',newQuestion]], true);
  }

  function showExtraPastExamples(row) {
    current = row;
    say('أمثلة تدريبية إضافية');
    say('منتظم');
    say('Yesterday, I cleaned my room. (clean → cleaned)','b','en');
    say('غير منتظم');
    say('Yesterday, I ate lunch at home. (eat → ate)','b','en');
    options([['قائمة أفعال دروسي مع الصفحات', () => showPastVerbExamples(row)], ['جرّبني',quiz], ...bookActions(row[1])], true);
  }

  function showPastVerbExamples(row) {
    current = row;
    say('هذه أمثلة من صفحة ٤٨ من Top Goal 1.');
    say('أفعال منتظمة');
    say('play → played · watch → watched','b','en');
    say('فعل غير منتظم');
    say('go → went','b','en');
    options([['جرّبني',quiz], ...videoActions(row[1]), ...bookActions(row[1])], true);
  }

  function quiz() {
    const row = current;
    say(row[7],'b',/[\u0600-\u06ff]/.test(row[7])?'ar':'en');
    options(row[8].map((label,index)=>[label,()=>{
      say((index===row[9]?'أحسنت! ':'الإجابة المناسبة هي '+row[8][row[9]]+'. ')+row[10]);
      say('هل تريد الشرح بطريقة أخرى أم لديك سؤال جديد؟');
      options([['أعد الشرح',()=>explain(row,true)],...videoActions(row[1]),['سؤال جديد',newQuestion]],true);
    }]));
  }

  function norm(t) {
    return t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ًٌٍَُِّْـ]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }

  const units = {
    4: ['Family Events','Chores','Stories','After-School Fun','Outdoor Fun','House Accidents','Wildlife','Weather'],
    5: ['Personal Interests','House Designs','Job Paths','Glorious Food','Storylines','Outdoor Activities','Trips','Outfits'],
    6: ['Living Things','Lifestyles','Interests','Professions','World Sports','Environments','Styles','Recent Events']
  };
  const skills = {grammar:'القواعد',vocabulary:'المفردات',reading:'القراءة',story:'القصة',listening:'الاستماع',speaking:'المحادثة',writing:'الكتابة',project:'المشروع','word work':'دراسة الكلمات',skills:'المهارات'};
  const ignore = new Set('what is are does do did the a an mean means in of for my how to me explain meaning please page book about word translate كيف ما هو هي في من عن لي اشرح اشرحلي معني معنى كلمه كلمة الكلمات شرح صفحه صفحة الصفحه الصفحة درس الدرس ماذا يعني تعني اين اجد كتاب الكتاب اريد ممكن سؤال'.split(' ').map(norm));
  const bookCache = new Map();
  let turn = 0;
  function getBook(g) {
    if (!bookCache.has(g)) {
      const request = fetch(new URL('book-'+g+'.json',indexBase)).then(response => {
        if (!response.ok) throw new Error('book index unavailable');
        return response.json();
      }).catch(error => { bookCache.delete(g); throw error; });
      bookCache.set(g,request);
    }
    return bookCache.get(g);
  }

  function openBook(page) {
    const link = byId('book-'+grade), dialog = byId('reader');
    if (!dialog || typeof dialog.showModal !== 'function') { window.open(link.href,'_blank','noopener'); return; }
    byId('reader-title').textContent = 'Top Goal '+(grade-3)+' · كتاب الصف '+grades[grade];
    byId('reader-page').textContent = page ? 'ص '+page+' في الكتاب تقابل الصفحة '+(page+4)+' في عدّاد ملف PDF.' : '';
    byId('reader-external').href = link.href;
    const frame = document.createElement('iframe');
    frame.title = 'معاينة كتاب الصف '+grades[grade];
    frame.src = link.href.replace(/\/view(?:[?#].*)?$/, '/preview');
    byId('reader-frame').replaceChildren(frame);
    dialog.showModal();
  }
  if (byId('reader')) {
    byId('reader-close').onclick = () => byId('reader').close();
    byId('reader').onclose = () => byId('reader-frame').replaceChildren();
  }
  function bookActions(page) {
    return [[page ? 'تصفّح الكتاب · ص '+page : 'تصفّح كتابي',()=>openBook(page)],['سؤال جديد',newQuestion],['تغيير الصف',chooseGrade]];
  }
  function section(p) {
    if (p < 10) return 'Welcome!';
    if (p < 106) return units[grade][Math.floor((p-10)/12)];
    if (p < 112) return 'Goodbye!';
    if (p < 114) return 'Vocabulary';
    if (p < 117) return 'Audio Scripts';
    return 'Workbook';
  }
  function contains(text, word) {
    return (' '+norm(text)+' ').includes(' '+norm(word)+' ');
  }
  function label(page) {
    return 'ص '+page.p+' · '+(skills[page.s] || section(page.p));
  }
  function showPage(page, words=[]) {
    say('من كتاب الصف '+grades[grade]+' · ص '+page.p+(skills[page.s]?' · '+skills[page.s]:''));
    say(section(page.p),'b','en');
    const terms = page.v.filter(w => /^[a-z][a-z '-]*$/.test(w));
    const relevant = [...new Set([...words.filter(w => contains(page.w,w) || terms.includes(w)), ...terms])].slice(0,5);
    if (relevant.length) {
      say('ابحث في الصفحة عن هذه الكلمات:');
      say(relevant.join(' · '),'b','en');
    }
    const wordChoices = bookWords.filter(([w]) => relevant.includes(w)).slice(0,2)
      .map(entry => ['معنى '+entry[0],()=>explain(wordLesson([grade,...entry],page.p))]);
    const lessonChoices = topics(lessons.filter(row=>row[0]===grade && row[1]===page.p));
    const practice = relevant.find(w=>/^[a-z]{3,}$/.test(w) && /[aeiou]/.test(w));
    const check = practice ? [['جرّب تهجئة كلمة',()=>spelling(page,practice)]] : [];
    options([...lessonChoices,...wordChoices,...check,...videoActions(page.p), ...bookActions(page.p)],true);
  }
  function spelling(page,word) {
    const pos = word.search(/[aeiou]/), missing = word[pos], other = missing==='a'?'o':'a';
    const letters = pos%2 ? [missing,other] : [other,missing];
    say('أي حرف يُكمل هذه الكلمة من الصفحة؟');
    say(word.slice(0,pos)+'_'+word.slice(pos+1),'b','en');
    options(letters.map(letter=>[letter,()=>{
      say(letter===missing?'أحسنت! الكلمة كاملة:':'تأمّل الحرف الناقص في الكلمة الكاملة:');
      say(word,'b','en');
      options([['مراجعة الصفحة',()=>showPage(page)],...bookActions(page.p)]);
    }]));
  }
  const pastVerbTerms = 'الأفعال المنتظمة|الأفعال غير المنتظمة|الفعل المنتظم|الفعل غير المنتظم|غير المنتظمة|الأفعال الشاذة|regular verbs|irregular verbs|regular and irregular verbs'.split('|').map(norm);

  function searchTerms(text) {
    const english = text.split(' ').filter(w=>/^[a-z]+$/.test(w) && !ignore.has(w));
    return [...new Set(english)];
  }
  async function searchBook(text, pageNumber, ticket) {
    const g = grade;
    let pages;
    try { pages = await getBook(g); }
    catch {
      if (turn!==ticket || grade!==g) return;
      say('تعذّر تحميل فهرس الكتاب. يمكنك فتح الكتاب أو إعادة إرسال سؤالك.');
      options(bookActions(),true); return;
    }
    if (turn!==ticket || grade!==g) return;
    const terms = searchTerms(text);
    const definitions = bookWords.filter(([w,ar]) => contains(text,w) || norm(ar).length>2 && (contains(text,ar)||contains(text,'ال'+ar)));
    const query = [...new Set([...terms,...definitions.map(d=>d[0])])];
    const skill = Object.keys(skills).find(key=>contains(text,key)||contains(text,skills[key]));
    const scope = pageNumber===null ? pages : pages.filter(page=>page.p===pageNumber);
    if (pageNumber!==null && !scope.length) {
      say('لم أجد هذا الرقم بين الصفحات المطبوعة المفهرسة لصفّك. تأكّد من الرقم أسفل صفحة الكتاب.');
      options(bookActions(),true); return;
    }
    const scored = scope.map(page=>{
      const source = new Set(page.w.split(' '));
      const score = query.reduce((sum,w) => sum+(page.v.includes(w)?8:0)+(source.has(w)?3:0)+(contains(section(page.p),w)?1:0),0)+(skill && page.s===skill ? 4:0);
      return {page,score};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.page.p-b.page.p);
    const word = definitions.length===1 && definitions[0];
    if (word) {
      const hit = scored.find(({page})=>page.v.includes(word[0]) || contains(page.w,word[0]));
      if (hit) return explain(wordLesson([grade,...word],hit.page.p));
    }
    if (pageNumber!==null) return showPage(scope[0],query);
    if (scored.length) {
      const choices = scored.slice(0,4);
      if (choices.length===1) return showPage(choices[0].page,query);
      say('وجدت هذه الصفحات في كتابك. أيّ صفحة تدرس؟');
      options([...choices.map(({page})=>[label(page),()=>showPage(page,query)]),...bookActions()],true);
    } else {
      say('لم أتمكّن من تحديد الدرس من هذه الصياغة. اكتب كلمة من المثال أو رقم الصفحة. ويمكنك بدء الاستكشاف بإحدى أفكار صفّك أدناه.');
      options([...lessonSuggestions(), ...bookActions()],true);
    }
  }

  form.onsubmit = event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query || form.hidden) return;
    input.value = ''; say(query,'u');
    const ticket = ++turn;
    if (current && /^(ليش|لماذا|ليه|كيف)( (ذلك|كذا|هذا))?$/.test(norm(query))) {
      return explain(current, true);
    }
    const cleaned = norm(query).replace(/top goal [123]\b/g,'').trim();
    const t = ' '+cleaned+' ';
    const page = cleaned.match(/(?:صفحة|صفحه|الصفحة|الصفحه|ص|page|\bp)\s*(\d{1,3})\b/) || cleaned.match(/^(\d{1,3})$/);
    const pageNumber = page ? Number(page[1]) : null;
    const pool = lessons.filter(r=>r[0]===grade && (!page || r[1]===Number(page[1])));
    const requestsExamples = /(?:^| )(?:قائمة|قايمه|قائمه|امثلة|امثله|جدول|list|examples)(?: |$)/.test(cleaned);
    const verbQuery = t.replace(/ (?:و|ب|وب)(الافعال|الفعل|غير) /g, ' $1 ');
    const asksAboutVerbTypes = pastVerbTerms.some(term => verbQuery.includes(' '+term+' '));
    if (asksAboutVerbTypes || requestsExamples && current?.[2] === 'أفعال الماضي') {
      const lesson = pool.find(row => row[2] === 'أفعال الماضي');
      if (lesson) return requestsExamples ? showPastVerbExamples(lesson) : explain(lesson);
    }
    const exactWords = vocabulary.filter(([g,w,meaning])=>g===grade && (!page || pageNumber===52) && (contains(cleaned,w) || contains(cleaned,meaning)));
    if (exactWords.length===1) return explain(wordLesson(exactWords[0]));
    if (exactWords.length>1) {
      say('بأيّ كلمة نبدأ؟');
      return options(topics(exactWords.map(word => wordLesson(word))),true);
    }
    const ranked = pool.map(row => {
      const matches = [row[2], ...row[3].split('|')].map(norm).filter(term => t.includes(' '+term+' '));
      return {row, score: Math.max(0, ...matches.map(term => term.split(' ').length))};
    }).filter(match => match.score).sort((a,b) => b.score-a.score);
    const matched = ranked.filter(match => match.score === ranked[0].score).map(match => match.row);
    if (matched.length===1) return explain(matched[0]);
    if (matched.length) {
      say('أي فكرة تقصد؟');
      return options([...topics(matched.slice(0, 2)),...bookActions(pageNumber)],true);
    }
    const justPage = /^(?:(?:اشرح|افتح|اعرض)\s*(?:لي\s*)?)?(?:(?:ال)?صفح[ةه]|ص|page|p)?\s*\d{1,3}$/.test(cleaned);
    if (justPage && pool.length===1) return explain(pool[0]);
    if (justPage && pool.length>1) {
      say('بأي فكرة من هذه الصفحة نبدأ؟');
      return options([...topics(pool),...bookActions(pageNumber)],true);
    }
    return searchBook(cleaned,pageNumber,ticket);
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
  const entry = new URLSearchParams(location.search);
  const resourceGrade = Number(entry.get('grade'));
  if (entry.get('ask') === '1' && Object.hasOwn(grades, resourceGrade)) {
    grade = resourceGrade;
    messages.replaceChildren();
    say('أهلًا بك في كتاب الصف ' + grades[grade] + '.');
    newQuestion();
    openPanel(true);
    const page = entry.get('p');
    if (/^\d{1,3}$/.test(page || '')) {
      input.value = 'صفحة ' + page;
      form.requestSubmit();
    }
  }
})();
