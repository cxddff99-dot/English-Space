let activePage = 'home';
let practiceMode = 'units';
const catAvatars = ['cat-01', 'cat-02', 'cat-03', 'cat-04', 'cat-05', 'cat-06'];
const avatarNames = ['Обычный', 'Радостный', 'Любопытный', 'Сонный', 'Подмигивающий', 'В очках'];
function selectedAvatar() { return catAvatars.includes(data.avatar) ? data.avatar : catAvatars[0]; }
function avatarContent(value) {
  return lexArt(value,'esAvatar');
}
function localDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}
function moveDot() {
  const button = document.querySelector('#navigation button.active');
  if (button) $('navDot').style.transform = 'translateY(' + (button.offsetTop + (button.offsetHeight - $('navDot').offsetHeight)/2) + 'px)';
}
function updateShell(page = activePage) {
  activePage = page;
  document.querySelectorAll('#navigation button').forEach(button => {
    if (button.dataset.page === page) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  window.pageChanged?.(page);
  moveDot();
  renderHome();
}
function renderHome() {
  const unit = allUnits.find(u => u.n === data.lastUnit && !data.units.includes(u.n)) || allUnits.find(u => u.n === routeUnits.find(n => !data.units.includes(n))) || allUnits[0];
  const name = data.userName || 'Сергей';
  window.drawDashboard?.(unit,name);
  $('greeting').textContent = 'Привет, ' + name;
  $('sideName').textContent = name;
  $('sideAvatar').innerHTML = avatarContent(selectedAvatar());
  $('resumeTitle').textContent = 'Unit ' + unit.n + ' · ' + unit.title;
  $('resumeStatus').textContent = data.units.includes(unit.n) ? 'Юнит пройден · можно повторить' : 'Теория и упражнения';
  $('homeProgress').textContent = data.units.length + ' / ' + allUnits.length;
  $('homeBar').style.width = Math.min(100,data.units.length / allUnits.length * 100) + '%';
  $('dueCount').textContent = dueWords().length + ' слов';
  const days = Array.from({length:7},(_,i) => {
    const date = new Date(); date.setDate(date.getDate()-6+i);
    return {label:date.toLocaleDateString('ru-RU',{weekday:'short'}), seconds:Number(data.activity?.[localDay(date)]) || 0};
  });
  const maximum = Math.max(60,...days.map(d=>d.seconds));
  $('weekTotal').textContent = Math.floor(days.reduce((n,d)=>n+d.seconds,0)/60) + ' минут';
  $('weekChart').innerHTML = days.map(d => '<div class="day"><small>'+Math.floor(d.seconds/60)+' м</small><i style="height:'+Math.round(d.seconds/maximum*105)+'px"></i><small>'+d.label+'</small></div>').join('');
}
function lessonTab(tab) {
  const theory = tab === 'theory';
  if(!theory&&unitSession?.waiting)startLesson31(unitSession.waiting)
  else if(!theory&&$('unitExercises').hidden&&data.finished31?.[data.lastUnit])startLesson31(data.lastUnit)
  $('unitTheory').hidden = !theory;
  $('unitExamples').hidden = !theory; $('toExercises').hidden=!theory; $('unitFeedback').parentElement.hidden=theory;
  $('unitExercises').hidden = theory;
  $('showTheory').classList.toggle('active',theory);
  $('showExercises').classList.toggle('active',!theory);
  $('showTheory').setAttribute('aria-pressed',String(theory));
  $('showExercises').setAttribute('aria-pressed',String(!theory));
}
$('showTheory').onclick = () => lessonTab('theory');
$('showExercises').onclick = () => lessonTab('exercises');

$('reviewWords').onclick = () => {goto('vocab');window.openVocabulary(3)};
$('profileName').value = data.userName || 'Сергей';
$('profileForm').onsubmit = e => {
  e.preventDefault();
  data.userName = $('profileName').value.trim() || 'Сергей';
  persist();renderHome();
};
function renderAvatars() {
  const selected = selectedAvatar();
  $('avatars').innerHTML = catAvatars.map((a, i) => {
    const label = 'Котик: ' + avatarNames[i];
    return '<button type="button" class="pill ' + (selected === a ? 'active' : '') + (catAvatars.includes(a) ? ' cat-avatar' : '') + '" data-avatar="' + a + '" aria-label="' + label + '" aria-pressed="' + (selected === a) + '">' + avatarContent(a) + '</button>';
  }).join('');
}
$('avatars').onclick = e => {
  const button = e.target.closest('button[data-avatar]');
  if (!button || !$('avatars').contains(button)) return;
  data.avatar = button.dataset.avatar; persist(); renderAvatars(); renderHome();
};
let lastInteraction = Date.now(), lastTick = Date.now();
['pointerdown','keydown','scroll'].forEach(event => document.addEventListener(event,()=>{lastInteraction=Date.now()}, {passive:true}));
function trackTime() {
  const now=Date.now(), elapsed=Math.min(15,Math.max(0,(now-lastTick)/1000));
  if(!document.hidden && now-lastInteraction<120000 && (['course','practice','vocab'].includes(activePage)||document.querySelector('#lexPanel:not([hidden])'))) {
    data.activity ||= {};
    const day=localDay();
    if(!data.time31) data.time31={};const area=document.querySelector('#lexPanel:not([hidden])')?'Лекс':activePage==='course'?($('unitExercises').hidden?'Теория':'Упражнения'):activePage==='vocab'?'Словарь':document.querySelector('#trAnswer')?.getClientRects().length?'Перевод':$('composition')?.getClientRects().length?'Письмо':document.querySelector('#studio .story')?.getClientRects().length?'Чтение':'Упражнения'
    const rec=(data.time31??={})[day]??={sections:{},hours:{}},hour=new Date().getHours()
    const ids=activePage==='course'&&data.lastUnit?[data.lastUnit]:activePage==='practice'&&!$('session26').hidden?[...new Set([...document.querySelectorAll('#bulkPractice [data-source-unit]')].filter(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}).map(el=>el.dataset.sourceUnit))]:[]
    if(area!=='Лекс')for(const id of ids){const u=rec.unit??={};u[id]=(u[id]||0)+elapsed/ids.length}
    rec.sections[area]=(rec.sections[area]||0)+elapsed;rec.hours[hour]=(rec.hours[hour]||0)+elapsed
    data.activity[day]=(Number(data.activity[day])||0)+elapsed;
    persist();window.goalCheck?.();
  }
  lastTick=now;
}
setInterval(trackTime,15000);
document.addEventListener('visibilitychange',()=>{lastTick=Date.now()});
function clock() {
  $('clock').textContent = new Date().toLocaleString('ru-RU',{weekday:'short',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
}
window.addEventListener('resize',moveDot);
new ResizeObserver(moveDot).observe($('navigation'));
document.fonts.ready.then(moveDot);
renderAvatars();clock();setInterval(()=>{if(activePage==='home')renderHome()},60000);
lessonTab('theory');goto('home');

function restoreDraft(n) {
  const values = data.drafts?.[n] || {};
  document.querySelectorAll('#unitExercises input').forEach(input=>{
    if(input.type==='radio'){
      const chosen=data.choiceTexts?.[n]?.[input.name]
      input.checked=chosen!==undefined?chosen===input.nextElementSibling.textContent.trim():values[input.name]===input.value
    }
    else input.value=values[input.id] || '';
  });
}
$('unitExercises').addEventListener('input',e=>{
  if(e.target.tagName!=="INPUT")return;
  if(data.finished31)delete data.finished31[data.lastUnit];
  ;(data.sets31??={})[data.lastUnit]=unitSession.questions.map(q=>q.id);data.drafts ||= {};
  const draft=data.drafts[data.lastUnit] ||= {};
  draft[e.target.name||e.target.id]=e.target.value;
  if(e.target.type==='radio'){
   data.choiceTexts??={};(data.choiceTexts[data.lastUnit]??={})[e.target.name]=e.target.nextElementSibling.textContent.trim()
  }
  persist();
});
restoreDraft(data.lastUnit);