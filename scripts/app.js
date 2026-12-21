const KEY='english_space_v1', $=id=>document.getElementById(id), today=()=>new Date().toISOString().slice(0,10);
const knownUnits=[1,2,3,4,5,6,7,8,9,30,35,37,59,60,61,62,63,64,65,66,67,68,69,85];
const starterWords=[
['about','о; около'],['afraid','испуганный'],['again','снова'],['always','всегда'],['answer','ответ; отвечать'],['beautiful','красивый'],['because','потому что'],['before','до; перед'],['begin','начинать'],['between','между'],['breakfast','завтрак'],['busy','занятый'],['careful','осторожный'],['change','менять; изменение'],['choose','выбирать'],['city','город'],['clean','чистый; убирать'],['clothes','одежда'],['different','разный'],['early','рано'],['enough','достаточно'],['everywhere','повсюду'],['expensive','дорогой'],['family','семья'],['friendly','дружелюбный'],['important','важный'],['learn','учить; узнавать'],['leave','уходить; оставлять'],['usually','обычно'],['sometimes','иногда'],['never','никогда'],['often','часто'],['quiet','тихий'],['remember','помнить'],['improve','улучшать'],['journey','путешествие'],['although','хотя'],['through','через'],['thought','мысль; думал'],['together','вместе'],['weather','погода'],['enjoy','наслаждаться'],['perhaps','возможно'],['already','уже'],['still','всё ещё'],['almost','почти'],['borrow','брать взаймы'],['lend','одалживать'],['decide','решать']
];
const allUnits=courseUnits;
let data;
function restoreData(source){
  if(!source || typeof source!=='object')source={};
  if(!Array.isArray(source.units))source.units=knownUnits.slice();
  if(!Array.isArray(source.words))source.words=starterWords.map(([en,ru],i)=>({id:i+1,en,ru,custom:false,due:0,interval:0,seen:0}));
  if(!source.quiz || typeof source.quiz!=='object')source.quiz={right:0,total:0};
  source.quiz.total=Math.max(0,Number(source.quiz.total)||0);
  source.quiz.right=Math.min(source.quiz.total,Math.max(0,Number(source.quiz.right)||0));
  if(!source.daily || typeof source.daily!=='object')source.daily={};
  if(!source.theme)source.theme='light';
  return source;
}
try{data=JSON.parse(localStorage.getItem(KEY))}catch{}
data=restoreData(data);

function persist(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){alert('Не удалось сохранить данные. Возможно, хранилище браузера заполнено. Экспортируй резервную копию.')}}function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('date').textContent=new Intl.DateTimeFormat('ru-RU',{weekday:'short',day:'numeric',month:'short'}).format(new Date());
function goto(p){$('planBar').hidden=true;if(p==='practice'&&bulkSession?.questions.length===3)makeBulkSet();document.querySelectorAll('.section').forEach(x=>x.classList.toggle('active',x.id==='page-'+p));document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===p));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.page)));document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
let filter='all';

function renderUnits(){let list=allUnits.filter(u=>filter==='all'||(filter==='done'?data.units.includes(u.n):!data.units.includes(u.n)));$('unitGrid').innerHTML=list.map(u=>`<div class="unit-tile ${data.units.includes(u.n)?'done':''}"><button class="unit-open" data-open-unit="${u.n}" title="${esc(u.title)}" aria-label="Unit ${u.n}: ${esc(u.title)}"><b>${u.n}</b><br><span class="topic">${esc(u.title)}</span></button><button class="unit-mark" data-mark-unit="${u.n}" title="Отметить как пройденный">${data.units.includes(u.n)?'✓ Пройден':'○ Отметить'}</button></div>`).join('');$('unitCount').textContent=data.units.length+' / 115';let pct=Math.round(data.units.length/115*100),next=allUnits.find(u=>!data.units.includes(u.n));$('coursePct').textContent=pct+'%';$('courseBar').style.width=pct+'%';$('nextUnit').textContent=next?`Следующий непройденный юнит: Unit ${next.n} — ${next.title}.`:'Все юниты отмечены!';$('sUnits').textContent=data.units.length;$('pUnits').textContent=data.units.length}

let unitSession=null,bulkSession=null;
function sentenceFor(item){return item.pre+item.correct+item.post;}
function theoryExamples(u){return u.examples || u.items.filter(x=>x.ru).map(x=>[sentenceFor(x),x.ru]);}
function theoryMistakes(u){
  return u.mistakes || u.items.slice(2,5).map(x=>[x.pre+x.wrong+x.post,sentenceFor(x),x.why]);
}
function fold(closed){
 const b=$('switcher'),u=allUnits[+$('unitLesson').dataset.unit-1];
 b.hidden=!u;$('catalog').hidden=closed;
 if(u){b.textContent='Unit '+u.n+' · '+u.title+(closed?'  ▾':'  ▴');b.setAttribute('aria-expanded',String(!closed));b.scrollIntoView({block:'start'});}
}
$('switcher').addEventListener('click',()=>fold(!$('catalog').hidden));
function openUnit(n){
 if(!$('unitLesson').hidden&&+$('unitLesson').dataset.unit===n){fold(true);return}
  const u=allUnits[n-1];if(!u)return;
  $('unitLesson').hidden=false;
  $('unitLabel').textContent='UNIT '+u.n+' · '+u.topic;
  $('unitTitle').textContent=u.title;
  let theory='<div class="theory-block"><h3>Главное правило</h3><p>'+esc(u.rule)+'</p></div>';
  if(u.n===1){
    theory+='<div class="theory-block"><h3>Формы глагола be</h3><div class="theory-table"><table><thead><tr><th>Подлежащее</th><th>Утверждение</th><th>Отрицание</th></tr></thead><tbody><tr><td>I</td><td>am / I’m</td><td>am not / I’m not</td></tr><tr><td>he / she / it</td><td>is / ’s</td><td>is not / isn’t</td></tr><tr><td>you / we / they</td><td>are / ’re</td><td>are not / aren’t</td></tr></tbody></table></div></div>';
  }
  for(const [heading,body] of u.details||[]){
    theory+='<div class="theory-block"><h3>'+esc(heading)+'</h3><p>'+esc(body)+'</p></div>';
  }
  theory+='<div class="theory-block"><h3>Типичные ошибки</h3>'+theoryMistakes(u).map(([bad,good,why])=>'<div class="mistake"><p><span class="error-text">'+esc(bad)+'</span></p><p><b>'+esc(good)+'</b></p><p class="note">'+esc(why)+'</p></div>').join('')+'</div>';
  $('unitTheory').innerHTML=theory;
  $('unitExamples').innerHTML='<h3>Примеры с переводом</h3>'+theoryExamples(u).map(([en,ru])=>'<div class="example"><b>'+esc(en)+'</b><br><span class="muted">'+esc(ru)+'</span></div>').join('');
  unitSession={questions:questionsForUnit(u),counted:0,right:0};
  $('unitExercises').innerHTML='<h3>Практика по теме юнита</h3><p class="muted">'+unitSession.questions.length+' заданий · ответь и проверь всё вместе.</p>'+
    unitSession.questions.map((q,i)=>renderQuestion(q,i,'uq')).join('')+
    '<button class="primary" id="submitUnitExercises">Проверить все задания</button><div class="lesson" id="unitAssessment" hidden aria-live="polite"></div>';
  $('unitLesson').dataset.unit=n;$('unitFeedback').textContent='';
  $('completeUnit').textContent=data.units.includes(n)?'✓ Юнит пройден':'Отметить юнит пройденным';
  fold(true);
}
$('unitGrid').addEventListener('click',e=>{
  let open=e.target.closest('[data-open-unit]'),mark=e.target.closest('[data-mark-unit]');
  if(open){openUnit(+open.dataset.openUnit);return}
  if(mark){let n=+mark.dataset.markUnit;data.units.includes(n)?data.units=data.units.filter(x=>x!==n):data.units.push(n);persist();renderUnits();renderStats();if(+$('unitLesson').dataset.unit===n)$('completeUnit').textContent=data.units.includes(n)?'✓ Юнит пройден':'Отметить юнит пройденным';}
});
$('closeUnit').addEventListener('click',()=>{$('unitLesson').hidden=true;$('catalog').hidden=false;$('switcher').hidden=true;$('unitGrid').scrollIntoView()});
$('unitExercises').addEventListener('click',e=>{if(e.target.id==='submitUnitExercises'&&unitSession)evaluateSet(unitSession,'uq','unitAssessment')});
$('completeUnit').addEventListener('click',()=>{
  let n=+$('unitLesson').dataset.unit;
  if(!data.units.includes(n))data.units.push(n);
  persist();renderUnits();renderStats();$('unitFeedback').textContent='Юнит отмечен как пройденный.';$('completeUnit').textContent='✓ Юнит пройден';
});

$('unitFilters').addEventListener('click',e=>{if(!e.target.dataset.filter)return;filter=e.target.dataset.filter;document.querySelectorAll('#unitFilters .pill').forEach(x=>x.classList.toggle('active',x===e.target));renderUnits()});
let wi=0,flipped=false;
function dueWords(){let now=Date.now();return data.words.filter(w=>!w.due||w.due<=now)}
function currentWord(){let due=dueWords();if(!due.length)return null;wi=Math.max(0,Math.min(wi,due.length-1));return due[wi]}
function renderCard(){let w=currentWord();if(!w){$('wordFront').textContent='Отличная работа!';$('wordBack').hidden=true;$('wordHint').textContent=data.words.length?'На сегодня все слова повторены.':'Добавь первое слово ниже.';$('cardInfo').textContent=`${data.words.length} слов · нет повторений`;return}$('wordFront').textContent=w.en;$('wordBack').textContent=w.ru;$('wordBack').hidden=!flipped;$('wordHint').textContent=flipped?'Перевод':'Нажми, чтобы увидеть перевод';$('cardInfo').textContent=`К повторению: ${dueWords().length} из ${data.words.length}`}
function flip(){if(!currentWord())return;flipped=!flipped;renderCard()}$('flash').addEventListener('click',flip);$('flip').addEventListener('click',flip);
function rateWord(known){let w=currentWord();if(!w)return;if(known){w.interval=w.interval?Math.min(30,w.interval*2):1;w.due=Date.now()+w.interval*86400000}else{w.interval=0;w.due=Date.now()+10*60*1000}w.seen=(w.seen||0)+1;wi=0;flipped=false;persist();renderCard();renderStats()}
$('known').addEventListener('click',()=>rateWord(true));$('again').addEventListener('click',()=>rateWord(false));$('shuffle').addEventListener('click',()=>{data.words.sort(()=>Math.random()-.5);wi=0;flipped=false;renderCard()});
$('wordForm').addEventListener('submit',e=>{e.preventDefault();let en=$('en').value.trim(),ru=$('ru').value.trim();if(en&&ru){data.words.push({id:Date.now(),en,ru,custom:true,due:0,interval:0,seen:0});$('en').value='';$('ru').value='';persist();render()}});$('customWords').addEventListener('click',e=>{let b=e.target.closest('[data-delword]');if(b){data.words.splice(+b.dataset.delword,1);persist();render()}});
function renderWordsList(){$('customWords').innerHTML=data.words.map((w,i)=>w.custom?`<div class="task"><span style="flex:1"><b>${esc(w.en)}</b> — ${esc(w.ru)}</span><button class="secondary" data-delword="${i}">Удалить</button></div>`:'').join('')||'<div class="empty">Добавленные тобой слова появятся здесь.</div>'}

// Mixed practice uses the same individual unit questions and common feedback.
function makeBulkSet(){$('setCount').textContent='24 задания';
  const pool=allUnits.flatMap(u=>questionsForUnit(u));
  bulkSession={questions:shuffleArray(pool).slice(0,24),counted:0,right:0};
  $('bulkPracticeResult').hidden=true;
  $('bulkPractice').innerHTML=bulkSession.questions.map((q,i)=>renderQuestion(q,i,'bq')).join('');
}
$('newPracticeSet').addEventListener('click',()=>{$('planBar').hidden=true;makeBulkSet()});
$('checkBulkPractice').addEventListener('click',()=>evaluateSet(bulkSession,'bq','bulkPracticeResult'));
const dailyTasks=['Повторить слова 5 минут','Изучить один юнит','Составить 3 предложения'];function renderDaily(){$('daily').innerHTML=dailyTasks.map((x,i)=>`<div class="task"><input type="checkbox" aria-label="Выполнено" data-daily="${i}" ${data.daily[today()]?.includes(i)?'checked':''}><button class="taskLink" data-start="${i}">${x} →</button></div>`).join('')}
$('daily').addEventListener('change',e=>{if(e.target.dataset.daily===undefined)return;data.daily[today()]=data.daily[today()]||[];let i=+e.target.dataset.daily;if(e.target.checked&&!data.daily[today()].includes(i))data.daily[today()].push(i);else data.daily[today()]=data.daily[today()].filter(x=>x!==i);persist()});
function renderStats(){let pct=data.quiz.total?Math.round(data.quiz.right/data.quiz.total*100):0,due=dueWords().length;$('sWords').textContent=data.words.length;$('sDue').textContent=due;$('sAccuracy').textContent=data.quiz.total?pct+'%':'—';$('pWords').textContent=data.words.length;$('pAnswers').textContent=data.quiz.total;$('pAccuracy').textContent=data.quiz.total?pct+'%':'—';$('levels').innerHTML=[['A0','Старт и основы',Math.min(100,Math.round(data.units.length/10*100))],['A1','Базовое общение',Math.min(100,Math.round(data.units.length/35*100))],['A2','Повседневные ситуации',Math.min(100,Math.round(data.units.length/70*100))],['B1','Самостоятельное использование',Math.min(100,Math.round(data.units.length/115*100))]].map(([l,d,v])=>`<div style="margin:15px 0"><div class="barrow"><b>${l}</b><span class="muted">${d} · ${v}%</span></div><div class="progress"><span style="width:${v}%"></span></div></div>`).join('')}
function greet(){ $('username').value=data.userName||'Sergey';$('hello').textContent='Hello, '+$('username').value+'!' }
$('names').addEventListener('submit',e=>{e.preventDefault();data.userName=$('username').value.trim();persist();greet();goto('home')});
function render(){greet();document.body.classList.toggle('dark',data.theme==='dark');renderUnits();renderWordsList();renderCard();renderDaily();renderStats()}
$('theme').addEventListener('click',()=>{data.theme=data.theme==='dark'?'light':'dark';persist();render()});
$('export').addEventListener('click',()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='english-space-backup.json';a.click();URL.revokeObjectURL(u)});
$('import').addEventListener('click',()=>$('importFile').click());$('importFile').addEventListener('change',async e=>{try{let d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d.units)||!Array.isArray(d.words)||!d.quiz)throw Error();data=restoreData(d);unitSession=null;$("unitLesson").hidden=true;$('catalog').hidden=false;$('switcher').hidden=true;makeBulkSet();persist();render();alert('Резервная копия восстановлена.')}catch{alert('Не удалось прочитать файл резервной копии.')}e.target.value=''});
render();makeBulkSet();

function planStep(i){
 if(i===1){goto('course');openUnit((allUnits.find(u=>!data.units.includes(u.n))||allUnits[0]).n)}
 else if(i===2){goto('practice');$('setCount').textContent='3 предложения';bulkSession={questions:shuffleArray(allUnits.flatMap(questionsForUnit).filter(q=>q.type==='order')).slice(0,3)};
 $('bulkPracticeResult').hidden=true;$('bulkPractice').innerHTML=bulkSession.questions.map((q,i)=>renderQuestion(q,i,'bq')).join('');}
 else goto('vocab');
 const bar=$('planBar');bar.hidden=false;
 $('page-'+['vocab','course','practice'][i]).insertBefore(bar,$('page-'+['vocab','course','practice'][i]).querySelector('.card:not(#planBar)'));
 bar.innerHTML='<button class="secondary">Завершить · '+['К юниту','К трём предложениям','К плану'][i]+' →</button>';
 bar.querySelector('button').onclick=()=>{const a=(data.daily[today()]??=[]);if(!a.includes(i))a.push(i);persist();renderDaily();bar.hidden=true;if(i===2){makeBulkSet();goto('home')}else planStep(i+1)};
 bar.scrollIntoView({block:'start',behavior:'instant'});
}
$('daily').addEventListener('click',e=>{if(e.target.dataset.start!==undefined)planStep(+e.target.dataset.start)});
