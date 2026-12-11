(async function(){
"use strict";
const root=document.getElementById('practice-exam');
const grade=root.dataset.grade;
const stage=root.querySelector('[data-stage]');
const key='englishwithamer.practice.v1.'+grade;
const hour=3600000, day=24*hour, riyadh=3*hour;
const now=Date.now;
let bank,starTimer;
const byId=id=>document.getElementById(id);
function read(){return JSON.parse(localStorage.getItem(key)||'null')||{current:null,last:null,ends:[]}}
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
 s.ends=s.ends.filter(t=>nextDay(t)>now());
 s.current={id:crypto.randomUUID(),index:0,selected:null,score:0,questions:selectQuestions(bank)};
 s.last=null;return true;
})}
function choose(id,index,i){mutate(s=>{
 const a=s.current;if(a?.id!==id||a.index!==index||a.selected!==null)return;
 a.selected=i;if(i===a.questions[index].answer)a.score++;
 if(index===a.questions.length-1)s.ends.push(now());
 return true;
})}
function next(id,index){mutate(s=>{
 const a=s.current;if(a?.id!==id||a.index!==index||a.selected===null)return;
 if(index+1===a.questions.length){s.last={score:a.score,total:a.questions.length};s.current=null;return a.score===a.questions.length?'perfect':true}
 a.index++;a.selected=null;return true;
})}
function renderQuestion(a){
 const q=a.questions[a.index];
 stage.append(element('small','السؤال '+(a.index+1)+' من '+a.questions.length+' · الدرجة '+a.score));
 const prompt=mixed(element('h2',q.prompt,'q'));prompt.id='question';prompt.tabIndex=-1;stage.append(prompt);
 const choices=element('div',null,'choices');
 q.choices.forEach((text,i)=>{
  const marked=a.selected!==null;
  const b=mixed(action(text,()=>choose(a.id,a.index,i)));
  if(marked){b.disabled=true;if(i===q.answer)b.className='correct';else if(i===a.selected)b.className='wrong'}
  choices.append(b)
 });stage.append(choices);
 if(a.selected!==null){
  const ok=a.selected===q.answer;
  const fb=element('div',null,'feedback');fb.id='feedback';fb.tabIndex=-1;
  fb.append(element('strong',ok?'Well done! أحسنت.':'محاولة جيدة. تعلّم من الإجابة.'),mixed(element('p',q.choices[q.answer])),mixed(element('p',q.explanation)));
  if(q.source)fb.append(mixed(element('small',q.source)));
  const help=element('a','اشرح لي يا عزّام');
  help.href=root.dataset.home+'?ask=1&grade='+grade+'#ticket-'+q.help;help.target='_blank';help.rel='noopener noreferrer';fb.append(document.createElement('br'),help);
  stage.append(fb,action(a.index+1===a.questions.length?'عرض الدرجة':'السؤال التالي',()=>next(a.id,a.index),'primary'))
 }
}

function render(celebrate=false){
 clearTimeout(starTimer); stage.replaceChildren(); const s=read();
 if(s.current){renderQuestion(s.current);return}
 if(s.last){stage.append(element('h2',s.last.score===8?'Excellent! درجة كاملة':'أكملت الاختبار'),element('bdi',s.last.score+' / 8','score'));
 if(celebrate){const stars=element('div','⭐ ⭐ ⭐');stage.append(stars);starTimer=setTimeout(()=>stars.remove(),2600)}}
 const due=eligibleAt(s);
 if(due>now())stage.append(element('p','تفتح محاولتك التالية '+labelTime(due)+' بتوقيت الرياض.'));
 else stage.append(action(s.last?'ابدأ المحاولة التالية':'ابدأ الاختبار',start,'primary'));
}
try{
 const response=await fetch(root.dataset.bank);if(!response.ok)throw Error();
 bank=await response.json();render();
 addEventListener('storage',e=>{if(e.key===key)render()});addEventListener('pageshow',()=>render());
 setInterval(()=>{if(!read().current && !stage.querySelector('button') && eligibleAt(read())<=now())render()},1000);
}catch{stage.textContent='تعذّر فتح الاختبار. تحقق من الاتصال والسماح بحفظ بيانات الموقع ثم حدّث الصفحة.'}
})();