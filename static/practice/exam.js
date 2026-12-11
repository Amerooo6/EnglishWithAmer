(async function(){
"use strict";
const root=document.getElementById('practice-exam');
const grade=root.dataset.grade;
const stage=root.querySelector('[data-stage]');
const key='englishwithamer.practice.v1.'+grade;
const hour=3600000, day=24*hour, riyadh=3*hour;
const now=Date.now;
let bank,starTimer;

function read(){
 const s=JSON.parse(localStorage.getItem(key)||'null')||{current:null,last:null,ends:[]};
 const a=s.current;
 if(a && !a.answers){
   // Older attempts retained the running score but only the most recent choice.
   a.answers=a.questions.map((_,index)=>index<a.index?'recorded':index===a.index?a.selected:null);
   if(a.answers.every(answer=>answer!==null)){
     s.last={score:a.score,total:a.questions.length,review:a};s.current=null;
   }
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

function shuffled(items){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
function selectQuestions(all){

 const pool=shuffled(all), chosen=[], sources=new Set();
 function pick(options){
  if(!options.length)return;
  const q=options.find(item=>!sources.has(item.source))||options[0];
  chosen.push(q);sources.add(q.source);pool.splice(pool.indexOf(q),1)
 }
 for(let unit=1;unit<=4;unit++){
  const items=pool.filter(q=>q.unit===unit), notebook=items.filter(q=>!q.supplement);
  pick(notebook.length?notebook:items)
 }
 if(Math.random()<0.5)pick(pool.filter(q=>q.supplement));
 while(pool.length&&chosen.length<8)pick(pool);
 return shuffled(chosen)
}

function mutate(update){
 function run(){
  const s=read();const changed=update(s);
  if(changed)localStorage.setItem(key,JSON.stringify(s));
  render(changed==='perfect');
 }
 const op=navigator.locks?navigator.locks.request(key,run):Promise.resolve().then(run);
 op.catch(()=>{stage.textContent='تعذّر حفظ المحاولة. اسمح بحفظ بيانات الموقع ثم أعد فتح الصفحة.'});
}
function start(){mutate(s=>{
 if(s.current||eligibleAt(s)>now())return;
 const questions=selectQuestions(bank);
 s.ends=s.ends.filter(t=>nextDay(t)>now());
 s.current={id:crypto.randomUUID(),score:0,questions,answers:questions.map(()=>null)};
 s.last=null;return true;
})}
function choose(id,index,choice){mutate(s=>{
 const a=s.current;
 if(a?.id!==id || a.answers[index]!==null)return;
 a.answers[index]=choice;
 if(choice===a.questions[index].answer)a.score++;
 if(a.answers.some(answer=>answer===null))return true;
 s.ends.push(now());
 s.last={score:a.score,total:a.questions.length,review:a};
 s.current=null;return a.score===a.questions.length?'perfect':true;
})}
function questionCard(a,index){
 const q=a.questions[index], picked=a.answers[index];
 const card=element('section',null,'practice-question');
 card.append(element('small','السؤال '+(index+1)+' من '+a.questions.length),mixed(element('h2',q.prompt)));
 const choices=element('div',null,'choices');
 q.choices.forEach((text,i)=>{
  const button=mixed(action(text,()=>choose(a.id,index,i)));
  if(picked!==null){
   button.disabled=true;
   if(i===q.answer)button.className='correct';
   else if(i===picked)button.className='wrong';
  }
  choices.append(button);
 });
 card.append(choices);
 if(picked!==null){
  const fb=element('div',null,'feedback');fb.tabIndex=-1;
  fb.append(element('strong',picked==='recorded'?'أجبت عن هذا السؤال سابقًا.':picked===q.answer?'Well done! أحسنت.':'محاولة جيدة. راجع التوضيح.'),mixed(element('p',q.choices[q.answer])),mixed(element('p',q.explanation)));
  if(q.source)fb.append(mixed(element('small',q.source)));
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
  if(shownId!==a.id){
   questionList.replaceChildren(...a.questions.map((_,i)=>questionCard(a,i)));
   shownId=a.id;
  }else{
   a.answers.forEach((value,i)=>{
    if(value===previousAnswers[i])return;
    const old=questionList.children[i], focused=old.contains(document.activeElement);
    const card=questionCard(a,i);old.replaceWith(card);
    if(focused)card.querySelector('.feedback')?.focus({preventScroll:true});
   });
  }
  previousAnswers=[...a.answers];
 }
 summary.replaceChildren();waiting=false;
 if(s.current)return;
 if(s.last){
  summary.append(element('h2',s.last.score===s.last.total?'Excellent! درجة كاملة':'أكملت الاختبار'),element('bdi',s.last.score+' / '+s.last.total,'score'));
  if(celebrate){const stars=element('div','⭐ ⭐ ⭐');summary.append(stars);clearTimeout(starTimer);starTimer=setTimeout(()=>stars.remove(),2600)}
 }
 const due=eligibleAt(s);
 if(due>now()){waiting=true;summary.append(element('p','يمكنك إعادة الاختبار كاملًا '+labelTime(due)+' بتوقيت الرياض.'))}
 else summary.append(action(s.last?'أعد الاختبار كاملًا':'ابدأ الاختبار',start,'primary'));
}
try{
 const response=await fetch(root.dataset.bank);if(!response.ok)throw Error();
 bank=await response.json();
 const initial=read();
 if(!initial.current && !initial.last && eligibleAt(initial)<=now())start();else render();
 addEventListener('storage',e=>{if(e.key===key)render()});addEventListener('pageshow',()=>render());
 setInterval(()=>{if(waiting && eligibleAt(read())<=now())render()},1000);
}catch{stage.textContent='تعذّر فتح الاختبار. تحقق من الاتصال والسماح بحفظ بيانات الموقع ثم حدّث الصفحة.'}
})();