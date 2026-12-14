(async function(){
"use strict";
const root=document.getElementById('practice-exam');
const grade=root.dataset.grade;
const stage=root.querySelector('[data-stage]');
const key='englishwithamer.practice.v1.'+grade;
const hour=3600000, day=24*hour, riyadh=3*hour;
const now=Date.now;
let bank,starTimer;

// References and feedback may be corrected without changing the assessed item.
// Reading text is part of the item: a saved choice must not survive its revision.
function questionSignature(q){
 return JSON.stringify([q.help,q.prompt,q.choices,q.answer,
   q.reading?[q.reading.title||'',q.reading.text]:null]);
}
function validChoice(q,choice){return Number.isInteger(choice)&&choice>=0&&choice<q.choices.length}
function read(){
 const s=JSON.parse(localStorage.getItem(key)||'null')||{current:null,last:null,ends:[]};
 let a=s.current;
 if(a && !a.answers){
   // Older attempts retained the running score but only the most recent choice.
   a.answers=a.questions.map((_,index)=>index<a.index?'recorded':index===a.index?a.selected:null);
   if(a.answers.every(answer=>answer!==null)){
     s.last={score:a.score,total:a.questions.length,review:a};s.current=null;
     a=null;
   }
 }
 // Always use current text and source metadata, even when help IDs are unchanged.
 // Match the full assessed content so reordering cannot move an answer to another item.
 if(a){
   const saved=new Map(a.questions.map((q,i)=>[questionSignature(q),a.answers[i]]));
   a.questions=bank;
   a.answers=bank.map(q=>{
     const choice=saved.get(questionSignature(q));
     return validChoice(q,choice)?choice:null;
   });
   a.fullPaper=true;
 }
 return s;
}
function nextDay(t){return (Math.floor((t+riyadh)/day)+1)*day-riyadh}
function eligibleAt(s){
 const ends=s.ends.filter(t=>nextDay(t)>now());
 if(!ends.length)return 0;
 const last=ends.at(-1);
 return ends.length>=3?nextDay(last):Math.min(nextDay(last),last+(ends.length===1?600000:hour));
}
function labelTime(t){return new Intl.DateTimeFormat('ar-SA',{timeZone:'Asia/Riyadh',weekday:'long',hour:'numeric',minute:'2-digit'}).format(t)}
function element(tag,message,klass){const node=document.createElement(tag);if(message!=null)node.textContent=message;if(klass)node.className=klass;return node}
function mixed(node){node.dir='auto';return node}
function action(label,run,cls){const b=element('button',label,cls);b.onclick=run;return b}

function mutate(update){
 function run(){
  const before=localStorage.getItem(key);
  const s=read();const changed=update(s);
  const serialized=JSON.stringify(s);
  if(changed || (before && before!==serialized))localStorage.setItem(key,serialized);
  render(changed==='perfect');
 }
 const op=navigator.locks?navigator.locks.request(key,run):Promise.resolve().then(run);
 return op.catch(()=>{stage.textContent='تعذّر حفظ المحاولة. اسمح بحفظ بيانات الموقع ثم أعد فتح الصفحة.'});
}
function start(){return mutate(s=>{
 if(s.current||eligibleAt(s)>now())return;
 const questions=bank;
 s.ends=s.ends.filter(t=>nextDay(t)>now());
 s.current={id:crypto.randomUUID(),fullPaper:true,questions,answers:questions.map(()=>null)};
 s.last=null;return true;
})}
// Persist the intent before waiting for the cross-tab lock, including during a reload.
function choose(id,index,choice){
 if(!bank[index] || !validChoice(bank[index],choice))return;
 const pending=JSON.stringify({id,index,choice,help:bank[index].help,signature:questionSignature(bank[index])});
 sessionStorage.setItem(key+'.pending',pending);
 return mutate(s=>{
 const a=s.current;
 if(sessionStorage.getItem(key+'.pending')===pending)sessionStorage.removeItem(key+'.pending');
 if(a?.id!==id || a.answers[index]===choice)return;
 a.answers[index]=choice;
 return true;
})}
function submit(id){mutate(s=>{
 const a=s.current;
 if(a?.id!==id || a.answers.some(answer=>answer===null))return;
 a.score=a.answers.reduce((total,choice,i)=>total+Number(choice===a.questions[i].answer),0);
 s.ends.push(now());
 s.last={score:a.score,total:a.questions.length,review:a};
 s.current=null;return a.score===a.questions.length?'perfect':true;
})}
function questionCard(a,index,graded){
 const q=a.questions[index], picked=a.answers[index];
 const card=element('section',null,'practice-question');
 card.append(element('small','السؤال '+(index+1)+' من '+a.questions.length));
 if(q.reading){
  const reading=element('div',null,'reading-passage');reading.dir='ltr';reading.lang='en';
  reading.setAttribute('role','group');reading.setAttribute('aria-label','Reading passage');
  reading.append(element('p','Read the text, then choose.','reading-instruction'));
  if(q.reading.title)reading.append(element('p',q.reading.title,'reading-title'));
  reading.append(element('p',q.reading.text,'reading-text'));
  if(q.reading.source)reading.append(mixed(element('small',q.reading.source,'practice-source')));
  card.append(reading);
 }
 if(q.source && q.source!==q.reading?.source)card.append(mixed(element('small',q.source,'practice-source')));
 card.append(mixed(element('h2',q.prompt)));
 const choices=element('div',null,'choices');
 q.choices.forEach((text,i)=>{
  const button=mixed(action(text,()=>choose(a.id,index,i)));
  button.setAttribute('aria-pressed',String(i===picked));
  if(graded){
   button.disabled=true;
   if(i===q.answer)button.className='correct';
   else if(i===picked)button.className='wrong';
  }
  choices.append(button);
 });
 card.append(choices);
 if(graded){
  const fb=element('div',null,'feedback');fb.tabIndex=-1;
  fb.append(element('strong',picked==='recorded'?'أجبت عن هذا السؤال سابقًا.':picked===q.answer?'Well done! أحسنت.':'محاولة جيدة. راجع التوضيح.'),mixed(element('p',q.choices[q.answer])),mixed(element('p',q.explanation)));
  const help=element('a','اشرح لي يا عزّام');
  help.href=root.dataset.home+'?ask=1&grade='+grade+'#ticket-'+q.help;
  help.target='_blank';help.rel='noopener noreferrer';fb.append(document.createElement('br'),help);card.append(fb);
 }
 return card;
}
const questionList=element('div'), summary=element('div');
summary.setAttribute('aria-live','polite');
stage.replaceChildren(questionList,summary);
let shownId=null,previousAnswers=[],waiting=false;
function render(celebrate=false){
 const s=read(), a=s.current||s.last?.review;
 if(a){
  const viewId=a.id+(s.current?'draft':'review');
  if(shownId!==viewId){
   questionList.replaceChildren(...a.questions.map((_,i)=>questionCard(a,i,!s.current)));
   shownId=viewId;
  }else{
   a.answers.forEach((value,i)=>{
    if(value===previousAnswers[i])return;
    const old=questionList.children[i], focused=old.contains(document.activeElement);
    const card=questionCard(a,i,!s.current);old.replaceWith(card);
    if(focused)card.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
   });
  }
  previousAnswers=[...a.answers];
 }
 summary.replaceChildren();waiting=false;
 if(s.current){
  const remaining=a.answers.filter(answer=>answer===null).length;
  summary.append(element('p',remaining?'عدد الأسئلة المتبقية '+remaining:'أجبت عن جميع الأسئلة. يمكنك مراجعة اختياراتك قبل التصحيح.'));
  const finish=action('إنهاء الاختبار وتصحيحه',()=>submit(a.id),'primary');
  finish.disabled=remaining>0;summary.append(finish);return;
 }
 if(s.last){
  summary.append(element('h2',s.last.score===s.last.total?'Excellent! درجة كاملة':'أكملت الاختبار'),element('bdi',s.last.score+' / '+s.last.total,'score'));
  if(a && (a.questions.length!==bank.length || a.questions.some((q,i)=>questionSignature(q)!==questionSignature(bank[i])))){
   summary.append(element('p','هذه مراجعة لمحاولتك السابقة. الأسئلة المحدثة ستظهر عند بدء محاولة جديدة.'));
  }
  if(celebrate){const stars=element('div','⭐ ⭐ ⭐');summary.append(stars);clearTimeout(starTimer);starTimer=setTimeout(()=>stars.remove(),2600)}
 }
 const due=eligibleAt(s);
 if(due>now()){waiting=true;summary.append(element('p','يمكنك إعادة الاختبار كاملًا '+labelTime(due)+' بتوقيت الرياض.'))}
 else summary.append(action(s.last?'أعد الاختبار كاملًا':'ابدأ الاختبار',start,'primary'));
}
try{
 const response=await fetch(root.dataset.bank);if(!response.ok)throw Error();
 bank=await response.json();
 const pending=JSON.parse(sessionStorage.getItem(key+'.pending')||'null');
 if(pending){
   const stored=JSON.parse(localStorage.getItem(key)||'null')?.current;
   const oldQuestion=pending.help?stored?.questions.find(q=>q.help===pending.help):stored?.questions[pending.index];
   const signature=pending.signature || (oldQuestion && questionSignature(oldQuestion));
   const index=bank.findIndex(q=>questionSignature(q)===signature);
   sessionStorage.removeItem(key+'.pending');
   if(index>=0 && stored?.id===pending.id)await choose(pending.id,index,pending.choice);
 }
 const initial=read();
 if(!initial.current && !initial.last && eligibleAt(initial)<=now())await start();
 else await mutate(()=>false); // Persist an in-progress bank migration under the same lock.
 addEventListener('storage',e=>{if(e.key===key)render()});addEventListener('pageshow',()=>render());
 setInterval(()=>{if(waiting && eligibleAt(read())<=now())render()},1000);
}catch{stage.textContent='تعذّر فتح الاختبار. تحقق من الاتصال والسماح بحفظ بيانات الموقع ثم حدّث الصفحة.'}
})();
