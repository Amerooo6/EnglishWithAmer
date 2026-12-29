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
  ].filter(row=>row[1]>=10 && row[1]<=57);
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
    const pair = word+' ('+meaning+')';
    return [grade,page,word,word,'كلمة الدرس هي '+pair+'.',example,
      'اقرأ '+pair+'، ثم اقرأ الجملة الإنجليزية بصوتك.',
      'ما معنى '+word+' في المثال؟',answers,answers.indexOf(meaning),'المقصود في هذه الجملة هو '+pair+'.'];
  }

  const skillsVersion = document.currentScript.dataset.skillsVersion;
  const indexBase = new URL(".", document.currentScript.src);
  const practiceUrl = document.currentScript.dataset.practiceUrl;
  let practiceData;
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
  // One likely mix-up, its diagnostic cue, a new practice example and terms to check in the index.
  const lessonGuides = {
    'كم مرة؟': ['هل أسأل عن الوقت أم التكرار؟', 'إذا كان جوابك «كل يوم» أو «أحيانًا» فالسؤال هو How often. أمّا الساعة فتجيب عن What time.', 'How often do you swim? I usually swim on Fridays.', 'always|sometimes|rarely|never'],
    'الواجب والنصيحة': ['هل هي قاعدة أم نصيحة؟', 'اقرأ الموقف أولًا. في الحافلة ربط الحزام قاعدة، وشرب الماء قبل الرحلة نصيحة.', 'You must wear a seat belt. You should bring water.', 'helmet|medicine|toothache'],
    'توقّع الطقس': ['أقول rain أم raining؟', 'في التوقّع يأتي أصل الفعل بعد going to. انظر إلى الغيوم وقل rain.', 'It is going to rain tonight. It is going to snow tomorrow.', 'rain|sunny|cloudy'],
    'السؤال بـ Did': ['أقول go أم went بعد Did؟', 'Did تحمل علامة الماضي. قارن went في الخبر مع go بعد Did في السؤال.', 'Lina went home. Did Lina go home?', 'went|played|watched'],
    'أفعال الماضي': ['هل أضيف ed لكل فعل؟', 'جرّب الفعلين play وgo في جملة عن أمس. الأول يصبح played، والثاني له صيغة خاصة هي went.', 'Yesterday, I cleaned my room. Yesterday, I ate lunch at home.', 'played|watched|went'],
    'كيف حدث الفعل؟': ['هل أصف السرعة أم الصوت؟', 'إذا سمعت همسًا فالفكرة هي انخفاض الصوت. استخدم quietly. وإذا رأيت حركة بطيئة فاختر slowly.', 'Omar walks slowly. He speaks quietly.', 'slowly|quickly|quietly|loudly'],
    'السبب والنتيجة': ['كيف أعرف أيهما السبب؟', 'اسأل «لماذا؟». إذا كان الجواب هو المطر، فضعه بعد because. وإذا بدأت بالمطر، فضع ما حدث بسببه بعد so.', 'We stayed inside because it rained. It rained, so we stayed inside.', 'because|tired|slept'],
    'الربط بين فكرتين': ['أختار and أم but؟', 'اقرأ الفكرتين. هل تضيف الثانية شيئًا مشابهًا، أم فيها فرق يستحق الانتباه؟ استخدم but عند إبراز الفرق.', 'I can run and jump. I can run, but I can’t swim.', 'but|contrasts|connects'],
    'أفعال الحالة والحركة': ['لماذا أقول I like حتى الآن؟', 'عندما تخبرني بما تحبّ، فإنك تصف شعورك. وعندما تخبرني بما تفعله أمامي، يمكنك وصف الحركة الجارية بـ ing.', 'I like apples. I am eating an apple now.', 'love|want|believe|walk'],
    'حدث مستمر وحدث قصير': ['أيّ حدث يأخذ ing؟', 'تخيّل المشهد عند رنين الهاتف. ماذا كان الشخص يفعل في تلك اللحظة؟ ذلك هو الحدث الذي تصفه بـ was أو were ثم ing.', 'I was drawing when the phone rang.', 'sleeping|hiking|heard|saw'],
    'السؤال بالمضارع التام': ['أبدأ بـ Have أم Has؟', 'انظر إلى صاحب الفعل. مع she نبدأ بـ Has، ومع they نبدأ بـ Have. يبقى التصريف الثالث نفسه في السؤالين.', 'Has she tried it? Have they tried it?', 'tried|made|bought|worn'],
    'النصيحة والتحذير': ['متى تكون النصيحة أقوى؟', 'إن كان التأخر سيؤدي إلى فوات الحافلة، استخدم had better لتلفت الانتباه إلى النتيجة. بعد better يأتي الفعل مباشرة.', 'You should take a jacket. You had better hurry or you’ll miss the bus.', 'better|warnings|advice'],
    'أفعال الطبخ': ['أصبّ أم أحرّك؟', 'راقب مكان السائل. إذا انتقل من الإبريق إلى الكوب فالفعل pour. إذا دارت الملعقة داخل الكوب فالفعل stir.', 'Pour the milk into the cup. Stir the milk with a spoon.', 'pour|stir|measure|mix'],
    'الشرط الصفري': ['هل يحدث ذلك كل مرة؟', 'جرّب إضافة «كلما». إذا بقي المعنى صحيحًا، فأنت تصف عادة أو حقيقة. استخدم المضارع البسيط في الجزأين.', 'If ice melts, it turns into water.', 'zero|conditional'],
    'المبني للمجهول': ['هل أبدأ بالفاعل أم بما وقع عليه الفعل؟', 'قارن بدايتي الجملتين. إذا بدأت بالنباتات لتخبرنا بما يحدث لها، استخدم are ثم التصريف الثالث.', 'We water the plants. The plants are watered every day.', 'eat|eaten|seen|found'],
    'التعبير عن الاحتمال': ['هل أقول might rain أم might rains؟', 'حتى مع it يبقى الفعل بعد might بصيغته الأساسية. ضع rain مباشرة بعد might.', 'It might rain. The bus may arrive soon.', 'might|possible|likely|unlikely'],
    'أحداث قريبة بالمضارع التام': ['أختار just أم yet؟', 'إذا انتهيت قبل لحظات فاختر just. وإذا كنت تسأل صاحبك هل انتهى حتى الآن، ضع yet في نهاية السؤال.', 'I have just eaten. Have you eaten yet?', 'just|yet|already|ever'],
    'الماضي المستمر': ['ما الذي كان يحدث عند وصولي؟', 'حدّد المشهد الذي كان مستمرًا لحظة وصولك. مع شخص واحد مثل Ali استخدم was، ومع الأصدقاء استخدم were، ثم فعلًا ينتهي بـ ing.', 'Ali was waiting when I arrived. His friends were waiting too.', 'waiting|watching|sleeping|started'],
    'مَن يساعد في الحريق؟': ['هل أقصد الشخص أم المركبة أم المكان؟', 'ابحث عمّن يستطيع قيادة المركبة. firefighter هو الشخص، وfire truck ما يقوده، وfire station المكان.', 'The firefighter is at the fire station. The fire truck is outside.', 'firefighter|fire truck|fire station|ambulance'],
    'متى أستخدم who وwhich؟': ['أنظر إلى أي كلمة قبل الفراغ؟', 'ابحث عن الاسم الذي تريد وصفه. في المثال الأول الاسم طفل، وفي الثاني دراجة. لهذا يتغيّر ضمير الوصل.', 'The boy who won is here. The bike which he won is blue.', 'firefighter|police officer|fire truck'],
    'الشرط الأول': ['أين أضع will؟', 'إذا توقعت نتيجة في الغد فضع will في جزء النتيجة. في هذا النمط يأتي المضارع البسيط بعد if.', 'If I finish tonight, I will call you.', 'future|condition|consequence']
  };
  const wordExamples = {
    quickly:'The bus is here. We walk quickly.', slowly:'The baby takes one step and then another. She walks slowly.',
    quietly:'The baby is asleep. Please speak quietly.', loudly:'The fans cheer loudly at the game.',
    carefully:'This cup can break. Hold it carefully.', stir:'Stir the tea with a spoon.', pour:'Pour some water into my glass.',
    measure:'Measure two cups of flour.', mix:'Mix the flour and water together.', dough:'Roll the dough before you bake it.',
    firefighter:'A firefighter helps put out fires.', 'fire truck':'The fire truck carries a long hose.',
    'fire station':'The crew returns to the fire station.', ambulance:'An ambulance takes the patient to hospital.',
    cousin:'My aunt’s son is my cousin.', aunt:'My mother’s sister is my aunt.', chores:'Washing the dishes is one of my chores.',
    cave:'We need a light inside the cave.', waterfall:'We hear the waterfall before we see it.', toothache:'My tooth hurts. I have a toothache.',
    kangaroo:'The baby kangaroo rides in a pouch.', rainbow:'Look at the colors of the rainbow.', weather:'What is the weather like today?',
    pilot:'The pilot lands the plane.', airport:'Our plane leaves from the airport.', architect:'The architect draws a plan for our school.',
    passport:'I show my passport at the airport.', suitcase:'I pack my shoes in my suitcase.', bracelet:'The bracelet fits around my wrist.',
    camping:'We take a tent when we go camping.', hiking:'Wear good shoes when you go hiking.', butterfly:'A butterfly lands on a flower.',
    beetle:'The little beetle crawls under a leaf.', helmet:'Put on your helmet before you ride.', satellite:'A satellite sends pictures of Earth.',
    whistle:'I hear the whistle at the end of the game.', stream:'The water in the stream flows past our camp.',
    semester:'We have a new class this semester.', journalist:'The journalist asks questions for a news story.',
    violin:'I use a bow to play the violin.', photographer:'The photographer uses a camera at the game.',
    bridge:'The bridge takes us across the river.', ingredients:'What ingredients do we need for soup?',
    panda:'The panda sits beside the bamboo.', island:'We sail to the island.', forest:'Birds build nests in the forest.',
    headache:'My head hurts. I have a headache.', cough:'I have a cough and need some water.', windy:'The flags are moving. It is windy today.'
  };

  const byId = id => document.getElementById(id);
  const messages = byId('msgs'), choices = byId('qs'), form = byId('f'), input = byId('q');
  const grades = {4:'الرابع',5:'الخامس',6:'السادس'};
  let grade, current, activePage;
  let awaitingQuizPage = false;

  function say(text, who='b', lang='ar') {
    const item = document.createElement('div');
    item.className = 'm ' + who;
    item.lang = lang;
    item.dir = lang === 'en' ? 'ltr' : 'auto';
    if (who==='b' && lang==='ar' && text.includes(' (')) {
      // Keep a gloss in English-first reading order even inside an Arabic sentence.
      const pairs = /([A-Za-z]+(?:['’-][A-Za-z]+)*(?: [A-Za-z]+(?:['’-][A-Za-z]+)*)*) \(([\p{Script=Arabic}][^()\n]*)\)/gu;
      let start = 0;
      for (const match of text.matchAll(pairs)) {
        const pair = document.createElement('bdi');
        pair.dir = 'ltr';
        pair.lang = 'en';
        pair.style.display = 'inline-block';
        pair.style.maxInlineSize = '100%';
        const meaning = document.createElement('bdi');
        meaning.dir = 'rtl';
        meaning.lang = 'ar';
        meaning.textContent = match[2];
        pair.append(match[1]+' (',meaning,')');
        item.append(text.slice(start,match.index),pair);
        start = match.index+match[0].length;
      }
      item.append(text.slice(start));
    } else {
      item.textContent = text;
    }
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
    grade = current = activePage = null;
    awaitingQuizPage = false;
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
    return [['كل موضوعات صفّي', () => {
      say('اختر موضوعًا أو اكتب الكلمة التي تريد فهمها.');
      options([...topics(available), ...bookActions()], true);
    }]];
  }

  function lessonVideo(page) {
    if (!page || typeof libraryResources === 'undefined') return null;
    return libraryResources.find(resource => {
      if (resource.kind !== 'clip' || resource.grade !== grade-3) return false;
      const range = resource.title.match(/^صفحة (\d+)(?:\s*[–-]\s*(\d+))?$/);
      return range && page >= Number(range[1]) && page <= Number(range[2] || range[1]);
    });
  }
  function videoActions(page) {
    const clip = lessonVideo(page);
    return clip ? [['شاهد مقطع ص ' + page, () => { location.href = clip.url; }]] : [];
  }

  function newQuestion() {
    turn++;
    awaitingQuizPage = false;
    current = activePage = null;
    say('ما الذي لفت انتباهك في Top Goal ' + (grade-3) + '؟ اكتب كلمة بالعربية أو الإنجليزية، أو اكتب رقم الصفحة.');
    options([['اختبرني في صفحة',askPracticePage], ...lessonSuggestions(), ['تصفّح كتابي',()=>openBook()], ['تغيير الصف',chooseGrade]],true);
  }

  function addSources(page) {
    const item = say('');
    const link = document.createElement('a');
    link.href = bookURL(page);
    link.textContent = 'Top Goal '+(grade-3)+' · كتاب الطالب ص '+page;
    link.onclick = event => { event.preventDefault(); openBook(page); };
    item.append(link);
    const clip = lessonVideo(page);
    if (clip) {
      item.append(document.createTextNode(' · '));
      const video = document.createElement('a');
      video.href = clip.url;
      video.textContent = 'شاهد درس الصفحة';
      item.append(video);
    }
  }

  const pastSources = {
    4:[{page:48,regular:['play:played','watch:watched'],irregular:['go:went']},
       {page:50,regular:['ask:asked'],irregular:['see:saw','come:came']}],
    5:[{page:13,regular:['play:played','watch:watched'],irregular:['go:went']},
       {page:26,regular:[],irregular:['hear:heard','see:saw']}],
    6:[{page:48,regular:['start:started','wait:waited'],irregular:['send:sent','go:went']},
       {page:50,regular:['visit:visited'],irregular:['hear:heard','tell:told']}]
  };

  function isPastList(row) {
    return row[2]==='أفعال الماضي';
  }

  function followups(row) {
    const sourceLabel = isPastList(row) ? 'قائمة أفعال دروسي مع الصفحات' : 'من كتابي مع الصفحات';
    options([['أمثلة أكثر',()=>practiceExample(row)], [sourceLabel,()=>sourceExamples(row)], ['جرّبني',quiz], ...practiceAction(row[1])],true);
  }

  function explain(row, repeat=false) {
    current = row;
    activePage = null;
    const guide = lessonGuides[row[2]];
    say(repeat && guide ? guide[1] : repeat ? row[6] : row[4]);
    say(repeat && guide ? guide[2] : row[5],'b','en');
    if (isPastList(row) && grade!==4) say('يمكنك رؤية أفعال من هذا النوع في صفحة كتابك.');
    addSources(row[1]);
    if (guide && !repeat) {
      const tip = say('');
      const detail = document.createElement('details');
      const title = document.createElement('summary');
      title.textContent = guide[0];
      const body = document.createElement('div');
      body.textContent = guide[1];
      detail.append(title,body);
      tip.append(detail);
    }
    say(isPastList(row) ? 'هل تريد أمثلة أكثر، أم قائمة بأفعال دروسك مع الصفحات؟'
      : 'هل تريد مثالًا آخر، أم نبحث عن كلمات هذا الدرس في كتابك؟');
    followups(row);
  }

  function practiceExample(row) {
    current = row;
    activePage = null;
    const guide = lessonGuides[row[2]];
    say('مثال للتدريب');
    if (isPastList(row)) {
      say('فعل منتظم'); say('Yesterday, I cleaned my room. (clean → cleaned)','b','en');
      say('فعل غير منتظم'); say('Yesterday, I ate lunch at home. (eat → ate)','b','en');
    } else {
      say(guide ? guide[2] : wordExamples[row[2]],'b','en');
    }
    options([['جرّبني',quiz],['من كتابي مع الصفحات',()=>sourceExamples(row)],['أعد الشرح',()=>explain(row,true)]],true);
  }

  function appearsOn(page,term) {
    return page.v.includes(term) || !term.includes(' ') && page.w.split(' ').includes(term);
  }

  async function sourceExamples(row) {
    current = row;
    activePage = null;
    const ticket = turn;
    let pages;
    try { pages = await getBook(grade); }
    catch {
      if (turn!==ticket) return;
      say('تعذّر تحميل فهرس كتابك. افتح صفحة الدرس هنا.'); addSources(row[1]); followups(row); return;
    }
    if (turn!==ticket || grade!==row[0]) return;
    const anchor = pages.find(page=>page.p===row[1]);
    if (!anchor) { say('أحتاج إلى رقم الصفحة المطبوعة لأتحقق من الكلمات.'); return followups(row); }
    const guide = lessonGuides[row[2]];
    const terms = (guide ? guide[3].split('|') : [row[2]]).filter(term=>appearsOn(anchor,term));
    if (isPastList(row)) {
      say('هذه صيغ وردت في كتابك. على يسار السهم أصل الفعل، وعلى يمينه الماضي.');
      for (const list of pastSources[row[0]]) {
        const page = pages.find(item=>item.p===list.page);
        if (!page) continue;
        let shown = false;
        for (const [label,pairs] of [['منتظمة',list.regular],['غير منتظمة',list.irregular]]) {
          const matches = pairs.map(pair=>pair.split(':')).filter(([,past])=>appearsOn(page,past));
          if (!matches.length) continue;
          say(label+' · ص '+page.p); say(matches.map(pair=>pair.join(' → ')).join(' · '),'b','en');
          shown = true;
        }
        if (shown) addSources(page.p);
      }
    } else if (terms.length) {
      say('كلمات وردت في صفحة درسك · ص '+anchor.p);
      say(terms.join(' · '),'b','en');
    } else {
      say('يمكنك مراجعة الفكرة في صفحة الدرس.');
    }
    if (!isPastList(row)) addSources(anchor.p);
    // Only cite another lesson for an exact indexed vocabulary entry, not a common grammar word.
    if (!guide) {
      const other = pages.find(page=>page.p!==anchor.p && page.p<112 && page.v.includes(row[2]));
      if (other) { say('تظهر الكلمة نفسها أيضًا في ص '+other.p+'.'); addSources(other.p); }
    }
    options([['أمثلة أكثر',()=>practiceExample(row)],['جرّبني',quiz],['سؤال جديد',newQuestion]],true);
  }

  function quiz() {
    const row = current;
    say(row[7],'b',/[\u0600-\u06ff]/.test(row[7])?'ar':'en');
    options(row[8].map((label,index)=>[label,()=>{
      say((index===row[9]?'أحسنت! ':'الإجابة المناسبة هي '+row[8][row[9]]+'. ')+row[10]);
      if (index!==row[9] && lessonGuides[row[2]]) say(lessonGuides[row[2]][1]);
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
        return response.json().then(pages=>pages.filter(item=>item.p>=10 && item.p<=57));
      }).catch(error => { bookCache.delete(g); throw error; });
      bookCache.set(g,request);
    }
    return bookCache.get(g);
  }

  function bookURL(page) {
    const url = new URL(byId('book-'+grade).href);
    if (page) url.searchParams.set('page',page);
    return url.href;
  }

  function openBook(page) {
    const url = bookURL(page), dialog = byId('reader');
    if (!dialog || typeof dialog.showModal !== 'function') { window.open(url,'_blank','noopener'); return; }
    byId('reader-title').textContent = 'Top Goal '+(grade-3)+' · كتاب الصف '+grades[grade];
    byId('reader-page').textContent = page ? 'ص '+page : '';
    byId('reader-external').href = url;
    const frame = document.createElement('iframe');
    frame.title = 'معاينة كتاب الصف '+grades[grade];
    frame.src = url;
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
  // A transferable reading/listening strategy is practice until the student supplies a page.
  const strategies = [
    {words:'الفكرة الرئيسية|الفكرة الرئيسة|الفكره الرئيسيه|الفكرة العامة|main idea|supporting details',skill:'reading',
     tip:'اسأل نفسك «عمَّ تتحدث الجمل كلها؟». إجابتك هي الفكرة الرئيسة. أمّا المعلومة التي تشرح جزءًا منها فهي تفصيل.',
     example:'My cat likes to play. She chases a ball. She jumps into boxes.',
     prompt:'أي الجمل تخبرنا بالفكرة التي تجمع الجمل الثلاث؟',answers:['My cat likes to play.','She chases a ball.'],right:0,
     reason:'اللعب يجمع مطاردة الكرة والقفز في الصناديق.'},
    {words:'ترتيب الاحداث|تسلسل الاحداث|وش صار اول|order of events|first then|sequence',skill:'story',
     tip:'ابحث عما حدث أولًا، ثم اتبع ما تغيّر بعده. كلمة then تنقلك إلى الحدث التالي.',
     example:'First, Huda opened the box. Then she took out a kite.',prompt:'ماذا فعلت هدى أولًا؟',
     answers:['She took out a kite.','She opened the box.'],right:1,reason:'جاء فتح الصندوق بعد كلمة First.'},
    {words:'كيف استمع|كيف افهم المسموع|كيف احل الاستماع|مهارة الاستماع',skill:'listening',
     tip:'اقرأ كلمة السؤال قبل أن تستمع. إن بدأ بـ Where فركّز على اسم مكان واحد تسمعه.',
     example:'Where is Mona? Mona is at the park.',prompt:'أيّ كلمة تنتظر سماعها للإجابة عن Where؟',
     answers:['Mona','park'],right:1,reason:'تسأل Where عن المكان، وpark اسم مكان.'},
    {words:'كيف ابدا محادثة|كيف ابدا محادثه|كيف ارد بالانجليزي|كيف اجيب بالانجليزي|مهارة المحادثة',skill:'speaking',
     tip:'استمع إلى بداية السؤال. إذا سألك صديقك What do you like? فابدأ جوابك بـ I like ثم سمِّ شيئًا تحبّه.',
     example:'What do you like? I like football.',prompt:'أيّ جواب يسمّي شيئًا تحبّه؟',
     answers:['I like drawing.','At school.'],right:0,reason:'أخبرت صاحبك بأنك تحب الرسم.'},
    {words:'كيف اكتب جملة|كيف اكون جملة|رتب الكلمات|ترتيب الكلمات|word order',skill:'writing',
     tip:'لتكتب جملة خبرية بسيطة، ابدأ بمن يفعل شيئًا، ثم ضع فعله. اقرأ الجملة مرة لتتأكد أنها تخبرنا بشيء كامل.',
     example:'The bird sings. My sister draws.',prompt:'أيّ ترتيب يخبرنا بما يفعله الطائر؟',
     answers:['Sings the bird.','The bird sings.'],right:1,reason:'بدأنا بالطائر ثم ذكرنا فعله.'}
  ];

  function offerStrategy(strategy, pageNumber, test=false) {
    if (!test) {
      current = null;
      say(strategy.tip);
      say('مثال للتدريب'); say(strategy.example,'b','en');
      if (pageNumber) addSources(pageNumber);
      options([['جرّبني',()=>offerStrategy(strategy,pageNumber,true)],['طبّق على درسي',()=>{
        say('اكتب '+(pageNumber?'كلمة السؤال أو جملته من ص '+pageNumber:'رقم صفحة الدرس أو كلمة من سؤاله')+'.');
        options([],true);
      }]],true);
    } else {
      say(strategy.prompt);
      options(strategy.answers.map((answer,i)=>[answer,()=>{
        say((i===strategy.right?'أحسنت! ':'تأمّل المثال مرة أخرى. ')+strategy.reason);
        options([['أعد الشرح',()=>offerStrategy(strategy,pageNumber)],['سؤال جديد',newQuestion]],true);
      }]));
    }
  }

  const skillHints = {
    reading:'اقرأ السؤال أولًا. إذا بدأ بـ Who فابحث عن شخص، وإذا بدأ بـ Where فابحث عن مكان. ما الكلمة أو السؤال الذي توقفت عنده؟',
    story:'حدّد الشخصية التي يتكلم عنها السطر. ما الكلمة أو الجملة التي تريد فهمها في قصتها؟',
    vocabulary:'اختر كلمة واحدة من الصورة أو من قائمة المفردات. ما الكلمة التي تريد معرفة معناها؟',
    grammar:'انسخ الجملة التي فيها الفراغ، ومعها الخياران إن وُجدا. أيّ جزء حيّرك؟',
    listening:'ما الكلمة التي استطعت سماعها؟ اكتبها أو اكتب الخيارين اللذين احتَرْت بينهما.',
    speaking:'ما الفكرة التي تريد قولها بالإنجليزية؟ اكتبها بكلماتك.',
    writing:'اكتب الجملة التي تحاول تكوينها، وسنراجع فيها موضعًا واحدًا.',
    project:'اقرأ أول خطوة في المشروع. أيّ كلمة في التعليمات تريد توضيحها؟'
  };

  function showPage(page, words=[]) {
    current = null;
    activePage = page;
    const skill = skills[page.s];
    say('ص '+page.p+' من كتاب الصف '+grades[grade]+' · '+(skill || section(page.p)));
    const found = words.filter(word=>appearsOn(page,word));
    if (found.length) { say('ورد في الصفحة'); say(found.slice(0,3).join(' · '),'b','en'); }
    say(skillHints[page.s] || 'ما الكلمة أو جملة السؤال التي تريد فهمها في هذه الصفحة؟');
    addSources(page.p);
    const wordBank = [...vocabulary.filter(entry=>entry[0]===grade).map(entry=>entry.slice(1)), ...bookWords];
    const ordered = [...new Set([...found, ...page.v])];
    const entries = ordered.map(term=>wordBank.find(([word])=>word===term)).filter(Boolean);
    const choices = topics(lessons.filter(row=>row[0]===grade && row[1]===page.p));
    for (const entry of entries) {
      if (choices.length>=2) break;
      choices.push(['معنى '+entry[0],()=>explain(wordLesson([grade,...entry],page.p))]);
    }
    if (page.s==='vocabulary' && !choices.length) {
      const word = page.v.find(term=>/^[a-z]{3,}$/.test(term) && /[aeiou]/.test(term));
      if (word) choices.push(['تدرّب على تهجئة '+word,()=>spelling(page,word)]);
    }
    options([...practiceAction(page.p),...choices.slice(0,2),['سؤال جديد',newQuestion]],true);
  }
  const isPracticePage = p => Number.isInteger(p) && p>=10 && p<=57;
  function practiceAction(page) {
    return isPracticePage(page) ? [['اختبرني',()=>startPractice(page)]] : [];
  }

  function askPracticePage() {
    awaitingQuizPage = true;
    current = activePage = null;
    say('اكتب رقم الصفحة المطبوع في كتاب الصف '+grades[grade]+'.');
    options([['تصفّح كتابي',()=>openBook()], ['سؤال جديد',newQuestion], ['تغيير الصف',chooseGrade]],true);
    input.focus();
  }

  function getPracticeData() {
    if (!practiceData) {
      practiceData = fetch(practiceUrl).then(response=>{
        if (!response.ok) throw new Error('lesson practice unavailable');
        return response.json();
      }).catch(error=>{ practiceData = null; throw error; });
    }
    return practiceData;
  }

  function questionsForPage(page,data) {
    const bank = data.grades[grade].filter(block=>block.pages.includes(page.p))
      .flatMap(block=>block.items.map(([prompt,answer,other,why])=>({prompt,answer,other,why,passage:block.passage,passageSource:block.passageSource})));
    bank.push(...data.units.filter(item=>item.grade===grade && item.page===page.p));
    for (const row of lessons.filter(row=>row[0]===grade && row[1]===page.p)) {
      bank.push({prompt:row[7],answer:row[8][row[9]],other:row[8][1-row[9]],why:row[10]});
    }
    const known = [...vocabulary.filter(row=>row[0]===grade).map(row=>row.slice(1)),...bookWords];
    const words = known.filter(([word])=>page.v.includes(word));
    for (const [word,answer,other,example] of words) {
      bank.push({prompt:'ما معنى '+word+' في هذه الجملة؟',passage:example,answer,other,why:'المقصود في هذه الجملة هو '+word+' ('+answer+').'});
    }
    return bank;
  }

  async function startPractice(first,last=first) {
    const ticket = turn;
    awaitingQuizPage = false;
    current = activePage = null;
    if (!isPracticePage(first) || !isPracticePage(last)) {
      say('تدريبات الوحدات الأربع تغطّي الصفحات من 10 إلى 57.');
      return askPracticePage();
    }
    let pages, data;
    try { [pages,data] = await Promise.all([getBook(grade),getPracticeData()]); }
    catch {
      if (turn!==ticket) return;
      say('تعذّر تحميل تدريب الصفحة. حاول فتح التدريب مرة أخرى.');
      options([['إعادة المحاولة',()=>startPractice(first,last)],['سؤال جديد',newQuestion]],true);
      return;
    }
    if (turn!==ticket) return;
    const selected = pages.filter(page=>page.p>=first && page.p<=last);
    if (!selected.length || selected.length!==last-first+1) {
      say('لم أجد رقم الصفحة في فهرس كتاب الصف '+grades[grade]+'.');
      return askPracticePage();
    }
    const bank = questionsForPage(selected[0],data);
    const prompts = new Set();
    const questions = bank.filter(q=>{
      if (prompts.has(q.prompt)) return false;
      prompts.add(q.prompt);
      return true;
    });
    const exits = [
      ...(first<last ? [['الانتقال إلى ص '+last,()=>startPractice(last)]] : []),
      ['اختر صفحة أخرى',askPracticePage],
      ['إغلاق عزّام',()=>openPanel(false)]
    ];
    if (!questions.length) {
      say('لم أُعِدّ تدريبًا لهذه الصفحة بعد. يمكنك مراجعتها في الكتاب أو اختيار صفحة أخرى.');
      options([['فتح ص '+first,()=>openBook(first)],...exits],true);
      return;
    }
    say('تدريب الصف '+grades[grade]+' · ص '+first);
    let previousPassage;
    function present(i) {
      const q = questions[i];
      say('السؤال '+(i+1)+' · ص '+first);
      if (q.passage && q.passage!==previousPassage) {
        say(q.passageSource?'اقرأ هذا المقتطف من كتابك.':'اقرأ هذا المثال التدريبي.');
        if (q.passageSource) say(q.passageSource,'b','en');
        say(q.passage,'b','en');
      }
      previousPassage = q.passage;
      say(q.prompt,'b',/[\u0600-\u06ff]/.test(q.prompt)?'ar':'en');
      const answers = Math.random()<0.5 ? [q.answer,q.other] : [q.other,q.answer];
      options(answers.map(answer=>[answer,()=>{
        const correct = answer===q.answer;
        say(correct?'أحسنت!':'الإجابة الصحيحة');
        if (!correct) say(q.answer,'b',/[\u0600-\u06ff]/.test(q.answer)?'ar':'en');
        say(!correct && q.contrast ? q.contrast+' '+q.why : q.why);
        const next = i+1;
        const actions = [];
        if (next<questions.length) {
          if (next%2===0) say('هل ترغب في سؤال آخر من ص '+first+'؟');
          actions.push([next%2===0?'أريد المزيد':'السؤال التالي',()=>present(next)]);
        } else {
          say('أكملت تدريب ص '+first+'.');
        }
        actions.push(['مراجعة ص '+first,()=>openBook(first)],...exits);
        options(actions);
      }]));
    }
    present(0);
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
  async function searchBook(text, pageNumber, ticket, mode, preferredPage) {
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
    const knownWords = [...bookWords, ...vocabulary.filter(entry=>entry[0]===grade).map(entry=>entry.slice(1))];
    const definitions = knownWords.filter(([w,ar]) => contains(text,w) || norm(ar).length>2 && (contains(text,ar)||contains(text,'ال'+ar)));
    const query = [...new Set([...terms,...definitions.map(d=>d[0])])];
    const skill = Object.keys(skills).find(key=>contains(text,key)||contains(text,skills[key]));
    const scope = pageNumber===null ? pages : pages.filter(page=>page.p===pageNumber);
    if (pageNumber!==null && !scope.length) {
      current = activePage = null;
      say('لم أجد هذا الرقم بين الصفحات المطبوعة المفهرسة لصفّك. تأكّد من الرقم أسفل صفحة الكتاب.');
      options(bookActions(),true); return;
    }
    const samePage = scope.find(page=>page.p===preferredPage && query.some(term=>appearsOn(page,term)));
    const scored = scope.map(page=>{
      const source = new Set(page.w.split(' '));
      const score = query.reduce((sum,w) => sum+(page.v.includes(w)?8:0)+(source.has(w)?3:0)+(contains(section(page.p),w)?1:0),0)+(skill && page.s===skill ? 4:0);
      return {page,score};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.page.p-b.page.p);
    const word = definitions.length===1 && definitions[0];
    if (word) {
      const hit = samePage && appearsOn(samePage,word[0]) ? samePage : scored.find(({page})=>appearsOn(page,word[0]))?.page;
      if (hit) return respondToLesson(wordLesson([grade,...word],hit.p),mode);
    }
    if (pageNumber!==null) return showPage(scope[0],query);
    if (samePage) return showPage(samePage,query);
    if (scored.length) {
      current = activePage = null;
      const choices = scored.slice(0,2);
      if (choices.length===1) return showPage(choices[0].page,query);
      say('وجدت هذه الصفحات في كتابك. أيّ صفحة تدرس؟');
      options(choices.map(({page})=>[label(page),()=>showPage(page,query)]),true);
    } else {
      current = activePage = null;
      say('ما الكلمة الإنجليزية أو رقم الصفحة في كتابك؟ يكفيني واحد منهما لأحدّد الدرس.');
      options([['تصفّح كتابي',()=>openBook()]],true);
    }
  }

  const moreRequest = /^(?:(?:ممكن|ابغي|ابغى|ابي|اعطني|اريد|هات|عطني|ابغا|لو سمحت) )?(?:امثل[ةه](?: (?:اكثر|اخري|اخرى|اضافي[ةه]|ثاني[ةه]|عليها|عليه))?|مثال(?: (?:اخر|ثاني|ثان|جديد|عليها|عليه))?|more examples|another example|examples)$/;
  const sourceRequest = /(?:^| )(?:قا[ئي]م[ةه]|جدول|من (?:الكتاب|كتابي|دروسي|درسي)|مع (?:ارقام )?الصفحات|list)(?: |$)/;
  const naturalAliases = {
    'كم مرة؟':'كم مره|كم مرة|كم يتكرر', 'الواجب والنصيحة':'لازم|واجب|نصيحه', 'توقّع الطقس':'توقعات الطقس|راح تمطر',
    'أفعال الماضي':'الماضي|الماضى|الفعل الماضي|regular verbs|irregular verbs', 'السؤال بـ Did':'did not|didn t|بعد did|اسال عن الماضي',
    'السبب والنتيجة':'السبب والنتيجه|لان|النتيجه', 'الربط بين فكرتين':'ادوات الربط|كلمات الربط',
    'أفعال الحالة والحركة':'افعال الحاله|افعال الحركه|الحاله والحركه|الحالة والحركة|فعل حالة|فعل حركة',
    'حدث مستمر وحدث قصير':'while and when|was|were|ماضي مستمر|حدثين في الماضي',
    'السؤال بالمضارع التام':'have or has|have وhas|التصريف الثالث', 'النصيحة والتحذير':'نصيحه|نصيحة قوية|تحذير|افضل ان',
    'أفعال الطبخ':'الطهي|طبخ|pour and stir|الفرق بين pour وstir', 'المبني للمجهول':'المجهول|مبني للمجهول',
    'التعبير عن الاحتمال':'يمكن ان|يمكن يصير|ممكن يحصل', 'أحداث قريبة بالمضارع التام':'تو خلصت|توني خلصت|already and yet',
    'الماضي المستمر':'past continuous|past progressive|ماضي مستمر|was or were', 'مَن يساعد في الحريق؟':'رجال الاطفاء|الاطفاء',
    'متى أستخدم who وwhich؟':'ضمائر الوصل|ضمير الوصل|للشخص او للشيء|who and which',
    'الشرط الأول':'شرط اول|الشرط الاول|مستقبل مع if', 'الشرط الصفري':'شرط صفري|حقيقه عامه|حقيقة عامة'
  };

  function respondToLesson(row,mode) {
    current = row;
    activePage = null;
    if (mode==='source') return sourceExamples(row);
    if (mode==='example') return practiceExample(row);
    return explain(row);
  }

  function clarifyLessons(rows,mode,question) {
    current = activePage = null;
    say(question);
    options(rows.map(row=>[row[2],()=>respondToLesson(row,mode)]),true);
  }

  form.onsubmit = event => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query || form.hidden) return;
    input.value = ''; say(query,'u');
    const ticket = ++turn;
    const cleaned = norm(query).replace(/top goal [123]\b/g,'').trim();
    if (cleaned === 'تغيير الصف') return chooseGrade();
    if (cleaned === 'سؤال جديد' || cleaned === 'سوال جديد') return newQuestion();
    const practiceRequest = /^(?:اختبرني|اختبار|كويز)(?: (?:في|عن))?(?: (?:هذا الدرس|الدرس))?\s*(?:(?:ال)?صفح[ةه]|ص|page)?\s*(\d{1,3})?$/.exec(cleaned);
    if (awaitingQuizPage || practiceRequest) {
      const selected = cleaned.match(/^(?:(?:ال)?صفح[ةه]|ص|page)?\s*(\d{1,3})$/)?.[1] || practiceRequest?.[1];
      if (selected) return startPractice(Number(selected));
      const knownPage = current?.[1] ?? activePage?.p;
      if (practiceRequest && knownPage) return startPractice(knownPage);
      return askPracticePage();
    }
    if (current && /^(?:ليش|لماذا|ليه|كيف|ما فهمت|مافهمت|وضح اكثر|اعد الشرح|اشرح مر[ةه] ثاني[ةه])(?: (?:ذلك|كذا|هذا))?$/.test(cleaned)) return explain(current,true);
    if (current && /^(?:جربني|سؤال تدريبي|تمرين)$/.test(cleaned)) return quiz();
    if (current && moreRequest.test(cleaned)) return practiceExample(current);
    const mode = sourceRequest.test(cleaned) ? 'source'
      : /(?:^| )(?:مثال|امثل[ةه]|examples)(?: |$)/.test(cleaned) ? 'example' : 'explain';
    const page = cleaned.match(/(?:صفحة|صفحه|الصفحة|الصفحه|ص|page|\bp)\s*(\d{1,3})\b/) || cleaned.match(/^(\d{1,3})$/);
    const pageNumber = page ? Number(page[1]) : null;
    if (pageNumber!==null && pageNumber>=58 && pageNumber<=105) {
      activePage = current = null;
      say('هذه الصفحة من الفصل الدراسي الثاني. اختر صفحة من 10 إلى 57 لمراجعة الفصل الأول.');
      return options([['سؤال جديد',newQuestion],['تغيير الصف',chooseGrade]],true);
    }
    const pool = lessons.filter(row=>row[0]===grade && (pageNumber===null || row[1]===pageNumber));
    const matchText = cleaned.replace(/(?:^| )و(?=[a-z])/g,' ').replace(/ (?:وب|ب|و)(الافعال|الفعل|غير) /g,' $1 ');
    const pastTypes = pastVerbTerms.some(term=>contains(matchText,term));
    if (pastTypes || grade===4 && current && isPastList(current) && /^(?:قائمة|قائمه|قايمه) (?:الافعال|افعال دروسي) مع الصفحات$/.test(cleaned)) {
      const base = lessons.find(row=>row[0]===4 && row[2]==='أفعال الماضي');
      const anchor = pastSources[grade][0].page;
      if (pageNumber===null || pageNumber===anchor) {
        const row = [...base];
        row[0] = grade; row[1] = anchor;
        return respondToLesson(row,mode);
      }
    }
    const strategy = strategies.find(item=>item.words.split('|').some(term=>contains(matchText,term)));
    if (strategy) {
      const reference = activePage?.s===strategy.skill ? activePage.p : null;
      if (pageNumber===null) {
        if (!reference) activePage = null;
        return offerStrategy(strategy,reference);
      }
      return getBook(grade).then(pages=>{
        if (turn!==ticket) return;
        const page = pages.find(item=>item.p===pageNumber);
        if (page) { activePage=page; return offerStrategy(strategy,page.p); }
        return searchBook(cleaned,pageNumber,ticket,mode);
      }).catch(()=>{ if (turn===ticket) offerStrategy(strategy,null); });
    }
    if (grade===6 && (pageNumber===24 || pageNumber===null)
      && /(?:^| )(?:if|الشرط|شرط|conditional|اذا)(?: |$)/.test(cleaned)
      && !/(?:^| )(?:first|zero|will|الاول|اول|صفري|الصفري|حقيقة|حقيقه|مستقبل|غدا|tomorrow|always)(?: |$)/.test(cleaned)) {
      return clarifyLessons(pool.filter(row=>row[1]===24),mode,'هل تقصد شيئًا يحدث كل مرة، أم شيئًا قد يحدث في المستقبل؟');
    }
    const exactWords = vocabulary.filter(([g,w,meaning])=>g===grade && (pageNumber===null || pageNumber===52) && (contains(matchText,w) || contains(matchText,meaning)));
    if (exactWords.length===1) {
      if (pageNumber===null && activePage && appearsOn(activePage,exactWords[0][1])) {
        return respondToLesson(wordLesson(exactWords[0],activePage.p),mode);
      }
      return respondToLesson(wordLesson(exactWords[0]),mode);
    }
    if (exactWords.length>1) {
      const group = pool.find(row=>row[1]===52);
      // These pairs are contrasted explicitly in the authored explanation.
      const pair = exactWords.map(entry=>entry[1]).sort().join('|');
      if (group && ['pour|stir','quickly|slowly','loudly|quietly','fire station|fire truck','fire truck|firefighter','fire station|firefighter'].includes(pair)) return respondToLesson(group,mode);
      return clarifyLessons(exactWords.slice(0,2).map(word=>wordLesson(word)),mode,'أيّ كلمة منهما تريد أن نبدأ بها؟');
    }
    const glue = new Set(['and','but','when','so','that','which','who','if','will','past','may','like']);
    const ranked = pool.map(row=>{
      const aliases = [row[2], ...row[3].split('|'), ...(naturalAliases[row[2]] || '').split('|').filter(Boolean)];
      const matches = aliases.map(norm).filter(term=>contains(matchText,term) && (!glue.has(term) || matchText===term || matchText.split(' ').filter(token=>/^[a-z]+$/.test(token)).every(token=>glue.has(token)) || /^(?:how to use|when to use) /.test(matchText)));
      const score = Math.max(0,...matches.map(term=>term.split(' ').length));
      return {row,score};
    }).filter(match=>match.score).sort((a,b)=>b.score-a.score);
    const matched = ranked.filter(match=>match.score===ranked[0].score).map(match=>match.row);
    if (matched.length===1) return respondToLesson(matched[0],mode);
    if (matched.length>1) return clarifyLessons(matched.slice(0,2),mode,'سؤالك يحتمل فكرتين. أيّ واحدة تقصد؟');
    const justPage = /^(?:(?:اشرح|افتح|اعرض)\s*(?:لي\s*)?)?(?:(?:ال)?صفح[ةه]|ص|page|p)?\s*\d{1,3}$/.test(cleaned);
    if (justPage && pool.length===1) return explain(pool[0]);
    const simpleSource = /^(?:(?:ممكن|ابغي|ابغى|ابي|اريد|اعطني|عطني) )?(?:من (?:الكتاب|كتابي|دروسي|درسي)|(?:قا[ئي]م[ةه]|جدول)(?: (?:الكلمات|الافعال|بالافعال|من دروسي|من الكتاب))?)(?: مع (?:ارقام )?الصفحات)?$/;
    if (current && pageNumber===null && simpleSource.test(cleaned)) return sourceExamples(current);
    const preferredPage = current?.[1] ?? activePage?.p;
    return searchBook(cleaned,pageNumber,ticket,mode,preferredPage);
  };

  async function explainTicket(key) {
    const ticket=++turn, selectedGrade=grade;
    current=activePage=null;
    awaitingQuizPage=false;
    options([],false);
    try {
      const response=await fetch(new URL('ticket-help.json',indexBase));
      if(!response.ok)throw new Error('Missing ticket help');
      const guide=await response.json();
      if(turn!==ticket || grade!==selectedGrade)return;
      const record=guide.cards[grade]?.[key];
      const skill=record && guide.skills[record[0]];
      if(!skill)throw new Error('Unknown ticket');
      const [,pages,source]=record;
      const focus={
        '2dd2de08':['معاني catch','في catch the ball نصف فعل التقاط الكرة، وفي play catch نذكر اسم لعبة يتبادل فيها اللاعبون رمي الكرة والتقاطها.'],
        '93b3cb2d':['الإصابات','فرّق بين cut (جرح) وbandage (ضماد). الأول إصابة، والثاني ما نستخدمه لتغطيتها.'],
        '12c5cf8f':['أجزاء الجسم','أشر إلى elbow (المرفق) في الذراع ثم إلى knee (الركبة) في الساق. أين ترتدي ساعتك؟'],
        'cc4843f5':['تأكيد خطط المهنة','في سؤال التأكيد نعكس الإثبات والنفي. في جملة تبدأ بـ She is going to نختار في النهاية isn’t she?']
      }[key];
      const [topic,tip]=focus || [skill.title,skill.tip];
      say('من اختبار الصف '+grades[grade]+' · '+topic);
      if(source)say(source);
      say(tip);
      for(const page of pages)addSources(page);
      const hasPlan=('4227a8e0 8f96c7ca 2ea85471 cbdca398 2dd2de08 96f44d3a 1bf003aa 14a9d645 94ea8753 cd434698 cc4843f5 c51670a5 12c5cf8f 93b3cb2d a87480e9 0ddac93c 5cac67ef 2a8a604c c38be018').split(' ').includes(key);
      function openPlan(quiz) {
        const url=new URL('../skills/',indexBase);
        if(skillsVersion)url.searchParams.set('v',skillsVersion);
        if(quiz)url.searchParams.set('quiz','1');
        url.hash=key;
        location.assign(url.href);
      }
      let shown=0;
      function menu() {
        const items=[];
        if(hasPlan)items.push(['٤ أمثلة مشروحة',()=>openPlan(false)],['اختبرني في المهارة',()=>openPlan(true)]);
        if(!hasPlan && shown<skill.examples.length)items.push([shown?'مثال آخر':'مثال على هذه المهارة',()=>{
          say(skill.examples[shown++],'b','en');
          menu();
        }]);
        items.push(['أعد الشرح',()=>{say(tip);shown=0;menu()}]);
        items.push(['العودة إلى الاختبار',()=>{
          window.close();
          say('ارجع إلى تبويب الاختبار المفتوح لتكمل من نفس السؤال.');
          menu();
        }]);
        options(items);
      }
      menu();
    } catch {
      if(turn!==ticket || grade!==selectedGrade)return;
      say('تعذّر فتح شرح هذه البطاقة. يمكنك إعادة المحاولة أو الرجوع إلى تبويب الاختبار لقراءة تفسير الإجابة.');
      options([['إعادة المحاولة',()=>explainTicket(key)],['سؤال من كتابي',newQuestion]]);
    }
  }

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
    openPanel(true);
    // Links in a single report differ only by their fragment. Handle reuse of the same tab.
    window.addEventListener('hashchange',()=>{
      const next=/^#ticket-([a-f0-9]{8})$/.exec(location.hash);
      if(!next)return;
      grade=resourceGrade;
      messages.replaceChildren();
      openPanel(true);
      explainTicket(next[1]);
    });
    const ticketKey=/^#ticket-([a-f0-9]{8})$/.exec(location.hash);
    if(ticketKey){explainTicket(ticketKey[1]);return}
    const page = entry.get('p');
    if (entry.get('mode')==='quiz') {
      const end = Number(entry.get('end'));
      if (/^\d{1,3}$/.test(page || '')) {
        const first = Number(page);
        startPractice(first, end===first+1 ? end : first);
      } else askPracticePage();
      return;
    }
    newQuestion();
    if (/^\d{1,3}$/.test(page || '')) {
      input.value = 'صفحة ' + page;
      form.requestSubmit();
    }
  }
})();
