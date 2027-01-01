const KEY='english_space_v1', $=id=>document.getElementById(id), today=()=>new Date().toISOString().slice(0,10);
const knownUnits=[1,2,3,4,5,6,7,8,9,30,35,37,59,60,61,62,63,64,65,66,67,68,69,85];
const starterWords=[
['about','о; около'],['afraid','испуганный'],['again','снова'],['always','всегда'],['answer','ответ; отвечать'],['beautiful','красивый'],['because','потому что'],['before','до; перед'],['begin','начинать'],['between','между'],['breakfast','завтрак'],['busy','занятый'],['careful','осторожный'],['change','менять; изменение'],['choose','выбирать'],['city','город'],['clean','чистый; убирать'],['clothes','одежда'],['different','разный'],['early','рано'],['enough','достаточно'],['everywhere','повсюду'],['expensive','дорогой'],['family','семья'],['friendly','дружелюбный'],['important','важный'],['learn','учить; узнавать'],['leave','уходить; оставлять'],['usually','обычно'],['sometimes','иногда'],['never','никогда'],['often','часто'],['quiet','тихий'],['remember','помнить'],['improve','улучшать'],['journey','путешествие'],['although','хотя'],['through','через'],['thought','мысль; думал'],['together','вместе'],['weather','погода'],['enjoy','наслаждаться'],['perhaps','возможно'],['already','уже'],['still','всё ещё'],['almost','почти'],['borrow','брать взаймы'],['lend','одалживать'],['decide','решать']
];
const allUnits=courseUnits;
let data,readFailed31=false;
function restoreData(source){
  if(!source || typeof source!=='object')source={};
  if(!Array.isArray(source.units))source.units=[];
  if(!Array.isArray(source.words))source.words=starterWords.map(([en,ru],i)=>({id:i+1,en,ru,custom:false,due:0,interval:0,seen:0}));
  if(!source.quiz || typeof source.quiz!=='object')source.quiz={right:0,total:0};
  source.quiz.total=Math.max(0,Number(source.quiz.total)||0);
  source.quiz.right=Math.min(source.quiz.total,Math.max(0,Number(source.quiz.right)||0));
  if(!source.daily || typeof source.daily!=='object')source.daily={};
  if(!source.theme)source.theme='light';
  return source;
}
const previousKey=KEY+'_before_251'
try{
 const original=localStorage.getItem(KEY)
 data=JSON.parse(original)
 if(original&&(!data||typeof data!=='object'||Array.isArray(data)))throw Error('Формат данных')
 if(original&&Array.isArray(data?.units)&&!localStorage.getItem(previousKey)){
   try{localStorage.setItem(previousKey,original)}catch{console.warn('Недостаточно места для копии')}
 }
 for(const snapshot of [previousKey,KEY+'_before_24'])if(localStorage.getItem(snapshot)){
   const backup=document.createElement('button')
   backup.className='secondary'
   backup.textContent='Скачать копию до обновления '+(snapshot===previousKey?'2.5.1':'2.4')
   backup.onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([localStorage.getItem(snapshot)],{type:'application/json'}))
    a.download='English_Space_before_'+(snapshot===previousKey?'2.5.1':'2.4')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   }
   $('export').after(backup)
 }
}catch{readFailed31=true;alert('Не удалось прочитать старый прогресс. Запись отключена, чтобы сохранить прежние данные. Проверь доступ к памяти браузера или восстанови копию.')}
data=restoreData(data);
if(!data.awards301 && achievementRules(data).some(a=>a.current>=a.target))persist();

function persist(){if(readFailed31)return false;updateAwards(data);try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){alert('Не удалось сохранить данные. Возможно, хранилище браузера заполнено. Экспортируй резервную копию.')}}function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function goto(p){document.querySelectorAll('.section').forEach(x=>x.classList.toggle('active',x.id==='page-'+p));document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===p));window.scrollTo({top:0,behavior:'instant'});if(typeof updateShell==='function')updateShell(p);if(p==='vocab')window.openVocabulary?.()}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.page)));document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
let filter='all';

function renderUnits(){let list=allUnits.filter(u=>filter==='all'||(filter==='done'?data.units.includes(u.n):!data.units.includes(u.n)));$('unitGrid').innerHTML=list.map(u=>`<div class="unit-tile ${data.units.includes(u.n)?'done':''}"><button class="unit-open" data-open-unit="${u.n}" title="${esc(u.title)}" aria-label="Unit ${u.n}: ${esc(u.title)}"><b>${u.n}</b><br><span class="topic">${esc(u.title)}</span></button><small>${data.units.includes(u.n)?'✓ Пройден':''}</small></div>`).join('');$('unitCount').textContent=data.units.length+' / 115';$('courseProgress').textContent=data.units.length+' из '+allUnits.length;$('pUnits').textContent=data.units.length}

let unitSession=null,bulkSession=null;
function sentenceFor(item){return item.pre+item.correct+item.post;}
function theoryExamples(u){return u.examples || u.items.filter(x=>x.ru).map(x=>[sentenceFor(x),x.ru]);}
function theoryMistakes(u){
  return u.mistakes || u.items.slice(2,5).map(x=>[x.pre+x.wrong+x.post,sentenceFor(x),x.why]);
}
function openUnit(n){
 if(!$('unitLesson').hidden&&+$('unitLesson').dataset.unit===n){showLesson(n);return}
  const u=allUnits[n-1];if(!u)return;
  $('unitLesson').hidden=false;
  $('unitLabel').textContent='Unit '+n;
  $('unitTitle').textContent=u.title;
  const revised=typeof revision34!=="undefined"?revision34[n-1]:{focus:u.rule,examples:u.items.filter(x=>x.ru).slice(0,4)};
  if(typeof renderTheory331==='function'&&typeof theory331!=='undefined'&&theory331[n-1]){
    const content=renderTheory331(u,revised);
    $('unitTheory').classList.add('theory331');
    $('unitTheory').innerHTML=content.theory;
    $('unitExamples').innerHTML=content.examples;
  }else{
    $('unitTheory').classList.remove('theory331');
  let theory='<div class="theory-block"><h3>Главное правило</h3><p>'+esc(revised.focus)+'</p></div>'+
    '<div class="theory-block"><h3>Как это работает</h3><p>'+esc(u.rule)+'</p></div>';
  if(u.n===1){
    theory+='<div class="theory-block"><h3>Формы глагола be</h3><div class="theory-table"><table><thead><tr><th>Подлежащее</th><th>Утверждение</th><th>Отрицание</th></tr></thead><tbody><tr><td>I</td><td>am / I’m</td><td>am not / I’m not</td></tr><tr><td>he / she / it</td><td>is / ’s</td><td>is not / isn’t</td></tr><tr><td>you / we / they</td><td>are / ’re</td><td>are not / aren’t</td></tr></tbody></table></div></div>';
  }
  for(const [heading,body] of u.details||[]){
    theory+='<div class="theory-block"><h3>'+esc(heading)+'</h3><p>'+esc(body)+'</p></div>';
  }
  if(u.context25){
    theory+='<div class="theory-block"><h3>Правило в контексте</h3>'+u.context25.map(([ru,en,why])=>'<div class="mistake"><p>'+esc(ru)+'</p><p><b>'+esc(en)+'</b></p><p class="note">'+esc(why)+'</p></div>').join('')+'</div>';
  }
  theory+='<div class="theory-block"><h3>Типичные ошибки</h3>'+theoryMistakes(u).map(([bad,good,why])=>'<div class="mistake"><p><span class="error-text">'+esc(bad)+'</span></p><p><b>'+esc(good)+'</b></p><p class="note">'+esc(why)+'</p></div>').join('')+'</div>';
  const example=revised.examples[0];
  if(example)theory+='<div class="theory-block"><h3>Проверь себя</h3><p>'+esc(example.ru)+'</p><p>'+esc(example.pre)+'<b>___</b>'+esc(example.post)+'</p><details class="word-help34"><summary>Посмотреть ответ и объяснение</summary><p><b>'+esc(sentenceFor(example))+'</b></p><p class="note">'+esc(revised.focus)+'</p></details></div>';
  $('unitTheory').innerHTML=(n===103?timeGuide:'')+theory;
  const fresh=revised.examples.slice(1).map(x=>[sentenceFor(x),x.ru]);
  const examples=[...new Map([...fresh,...theoryExamples(u)].map(x=>[x[0],x])).values()];
  $('unitExamples').innerHTML='<h3>Примеры с переводом</h3>'+examples.map(([en,ru])=>'<div class="example"><b>'+esc(en)+'</b><br><span class="muted">'+esc(ru)+'</span></div>').join('');
  }
  unitSession={waiting:n};
  $('unitExercises').replaceChildren()
  $('unitLesson').dataset.unit=n;$('unitFeedback').textContent='';
  $('completeUnit').textContent=data.units.includes(n)?'✓ Юнит пройден':'Отметить юнит пройденным';
  $('completeUnit').hidden=true;lessonTab('theory');showLesson(n);
}
function startLesson31(n){
  const u=allUnits[n-1]
  if(data.finished31?.[n]){
   delete data.drafts?.[n];delete data.choiceTexts?.[n];delete data.sets31?.[n];delete data.finished31[n]
  }
  unitSession={questions:unit31(u),counted:0,right:0};
  $('unitExercises').innerHTML='<button class="esLink" id="another31">Новый набор ↻</button><h3>Практика по теме юнита</h3><p class="muted">'+unitSession.questions.length+' заданий · Для зачёта ответь на все вопросы и набери минимум 80%.</p>'+
    unitSession.questions.map((q,i)=>renderQuestion(q,i,'uq')).join('')+
    '<button class="primary" id="submitUnitExercises">Проверить все задания</button><div class="lesson" id="unitAssessment" hidden aria-live="polite"></div>';
  restoreDraft(n);$('completeUnit').hidden=true;$('unitFeedback').textContent=''
}
$('unitGrid').addEventListener('click',e=>{
  const tile=e.target.closest('[data-open-unit]');
  if(tile)openUnit(Number(tile.dataset.openUnit));
});
$('unitExercises').addEventListener('input',()=>{
 $('completeUnit').hidden=true;$('unitAssessment').hidden=true;$('unitFeedback').textContent='Проверь ответы после изменений.'
});
$('unitExercises').addEventListener('click',e=>{
 if(e.target.id==='another31'){
  const n=+$('unitLesson').dataset.unit
  if(!unitSession.day&&Object.keys(data.drafts?.[n]||{}).length&&!confirm('Начать заново? Ответы в текущем черновике будут заменены.'))return
  delete data.drafts?.[n];delete data.choiceTexts?.[n];delete data.sets31?.[n];$('unitLesson').hidden=true;openUnit(n);lessonTab('exercises');return
 }
 if(e.target.id!=='submitUnitExercises')return
 evaluateSet(unitSession,'uq','unitAssessment')
 const n=Number($('unitLesson').dataset.unit),total=unitSession.questions.length
 const right=unitSession.right,pct=Math.floor(100*right/total)
 const missing=total-unitSession.counted
 const pass=!missing&&right*5>=total*4
 data.lessonResults??={}
 ;(data.finished31??={})[n]=!missing;data.lessonResults[n]={right,total,pct,missing};if(right===total)(data.perfect??={})[n]=true
 if(pass&&data.manual313?.[n])delete data.manual313[n]
 if(pass&&!data.units.includes(n)){
  data.units.push(n);data.unitReviews??={};data.unitReviews[n]={completed:Date.now(),step:0}
 }
 if(pass)window.importWords32?.();persist();renderUnits();renderRoute();renderHome()
 $('unitFeedback').textContent=pct+'% · '+(pass?'✓ Юнит пройден. Прогресс сохранён.':missing?'Осталось без ответа '+missing+'. Заполни все поля и проверь снова.':'Нужно закрепить. Для зачёта верных ответов должно быть не меньше '+Math.ceil(.8*total)+' из '+total+'.')+(!pass&&data.units.includes(n)?' Предыдущий зачёт сохранён.':'')
 $('completeUnit').textContent='Завершить юнит →'
 $('completeUnit').hidden=!pass
 $('unitFeedback').scrollIntoView({block:'center'})
})
$('completeUnit').onclick=()=>{
 const next=routeUnits.find(n=>!data.units.includes(n))
 if(next)openUnit(next);else showBlocks()
}
$('unitFilters').addEventListener('click',e=>{if(!e.target.dataset.filter)return;filter=e.target.dataset.filter;document.querySelectorAll('#unitFilters .pill').forEach(x=>x.classList.toggle('active',x===e.target));renderUnits()});

function dueWords(){let now=Date.now();return data.words.filter(w=>!w.likely32&&(!w.due||w.due<=now))}
function renderStats(){let pct=data.quiz.total?Math.round(data.quiz.right/data.quiz.total*100):0,due=dueWords().length;$('pWords').textContent=data.words.length;$('pAnswers').textContent=data.quiz.total;$('pAccuracy').textContent=data.quiz.total?pct+'%':'—';$('levels').innerHTML=[['A0','Старт и основы',Math.min(100,Math.round(data.units.length/10*100))],['A1','Базовое общение',Math.min(100,Math.round(data.units.length/35*100))],['A2','Повседневные ситуации',Math.min(100,Math.round(data.units.length/70*100))],['B1','Самостоятельное использование',Math.min(100,Math.round(data.units.length/115*100))]].map(([l,d,v])=>`<div style="margin:15px 0"><div class="barrow"><b>${l}</b><span class="muted">${d} · ${v}%</span></div><div class="progress"><span style="width:${v}%"></span></div></div>`).join('')}
function render(){document.body.classList.toggle('dark',data.theme==='dark'||(data.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches));renderUnits();window.refreshVocabulary?.();renderStats()}
$('theme').addEventListener('click',()=>{data.theme=data.theme==='dark'?'light':'dark';persist();render()});
$('export').addEventListener('click',()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='english-space-backup.json';a.click();URL.revokeObjectURL(u)});
$('import').addEventListener('click',()=>$('importFile').click());$('importFile').addEventListener('change',async e=>{try{let d=JSON.parse(await e.target.files[0].text());if(!Array.isArray(d.units)||!Array.isArray(d.words)||!d.quiz)throw Error();data=restoreData(d);unitSession=null;$("unitLesson").hidden=true;$('catalog').hidden=false;$('switcher').hidden=true;localStorage.setItem(KEY,JSON.stringify(data));location.reload();return}catch{alert('Не удалось прочитать файл резервной копии.')}e.target.value=''});
function resumeCourse(){
  const next=allUnits.find(u=>u.n===data.lastUnit && !data.units.includes(u.n))||allUnits.find(u=>u.n===routeUnits.find(n=>!data.units.includes(n)))||allUnits[0];
  openUnit(next.n);
}
render();
