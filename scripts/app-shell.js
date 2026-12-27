let activePage = 'home';
let practiceMode = 'units';
const catAvatars = ['cat-01', 'cat-02', 'cat-03', 'cat-04', 'cat-05', 'cat-06'];
const avatarNames = ['Обычный', 'Радостный', 'Любопытный', 'Сонный', 'Подмигивающий', 'В очках'];
function selectedAvatar() { return catAvatars.includes(data.avatar) ? data.avatar : catAvatars[0]; }
function avatarContent(value) {
  return '<img src="./avatars/' + value + '.png" alt="">';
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
  moveDot();
  renderHome();
}
function renderHome() {
  const unit = allUnits.find(u => u.n === data.lastUnit && !data.units.includes(u.n)) || allUnits.find(u => u.n === routeUnits.find(n => !data.units.includes(n))) || allUnits[0];
  const name = data.userName || 'Сергей';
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

const selectedPracticeUnits = new Set([data.lastUnit || 1]);
function practiceUnitNumbers() {
  if(practiceMode==='route') return routePracticeNumbers();
  if(practiceMode==='blocks') return practiceBlocks[Number($('blockSelect').value)||0].units;
  if($('practiceScope').value==='completed') return allUnits.filter(u=>data.units.includes(u.n)).map(u=>u.n);
  if($('practiceScope').value==='multiple') return [...selectedPracticeUnits].sort((a,b)=>a-b);
  return [Number($('practiceUnit').value)];
}
function buildPractice() {
  const numbers = practiceUnitNumbers();
  const buckets = numbers.map(n=>shuffleArray(questionsForUnit(allUnits[n-1])));
  // One question per unit in each round keeps every selected topic represented.
  const questions = [];
  const limit = Math.max(24,numbers.length);
  for(let round=0;questions.length<limit;round++){
    let added=false;
    for(const bucket of buckets){
      if(bucket[round] && questions.length<limit){questions.push(bucket[round]);added=true}
    }
    if(!added)break;
  }
  bulkSession={questions,counted:0,right:0};
  $('bulkPractice').innerHTML=questions.map((q,i)=>renderQuestion(q,i,'bq')).join('') ||
    '<p class="empty">'+(practiceMode==='route'?'На сегодня повторений пока нет.':$('practiceScope').value==='completed'?'Пройденных юнитов пока нет. Можно выбрать один или несколько юнитов.':'Выбери хотя бы один юнит.')+'</p>';
  $('setCount').textContent=questions.length+' заданий';
  $('practiceCoverage').textContent=numbers.length?'Юниты: '+numbers.join(', '):'';
  $('selectedCount').textContent='Выбрано юнитов: '+selectedPracticeUnits.size;
  $('bulkPracticeResult').hidden=true;
  $('checkBulkPractice').hidden=!questions.length;
  $('practiceTitle').textContent=practiceMode==='route'?'Маршрут и повторение':practiceMode==='blocks'?'Тематический тест':'Практика по юнитам';
  $('practiceRoute').classList.toggle('active',practiceMode==='route');
  $('routePracticeControls').hidden=practiceMode!=='route';
  if(practiceMode==='route' && typeof updateRoutePracticeDescription==='function')updateRoutePracticeDescription();
  $('practiceUnits').classList.toggle('active',practiceMode==='units');
  $('practiceBlocks').classList.toggle('active',practiceMode==='blocks');
  $('unitPracticeControls').hidden=practiceMode!=='units';
  $('blockControls').hidden=practiceMode!=='blocks';
  $('practiceUnit').hidden=$('practiceScope').value!=='single';
  $('multiPicker').hidden=$('practiceScope').value!=='multiple';
  const block=practiceBlocks[Number($('blockSelect').value)||0];
  const passed=block.units.filter(n=>data.units.includes(n)).length;
  $('blockDescription').textContent='Additional exercises '+block.exercises+' · юниты '+block.ranges+
    '. Пройдено '+passed+' из '+block.units.length+'. Структура блока сверена с PDF. Задания взяты из упражнений приложения.';
}
$('practiceUnit').innerHTML=allUnits.map(u=>'<option value="'+u.n+'">'+u.n+' · '+esc(u.title)+'</option>').join('');
$('practiceUnit').value=String(data.lastUnit||1);
$('practiceChoices').innerHTML=allUnits.map(u=>'<label><input type="checkbox" value="'+u.n+'" '+(selectedPracticeUnits.has(u.n)?'checked':'')+'> '+u.n+' · '+esc(u.title)+'</label>').join('');
$('blockSelect').innerHTML=practiceBlocks.map((b,i)=>'<option value="'+i+'">'+b.exercises+' · '+esc(b.title)+' · юниты '+b.ranges+'</option>').join('');
$('practiceChoices').onchange=e=>{
  const n=Number(e.target.value);
  if(e.target.checked)selectedPracticeUnits.add(n);else selectedPracticeUnits.delete(n);
  buildPractice();
};
$('practiceScope').onchange=buildPractice;
$('practiceUnit').onchange=buildPractice;
$('blockSelect').onchange=buildPractice;
$('practiceBlocks').onclick=()=>{practiceMode='blocks';buildPractice()};
$('practiceUnits').onclick=()=>{practiceMode='units';buildPractice()};
$('newPracticeSet').addEventListener('click',buildPractice);
$('reviewWords').onclick = () => {goto('vocab');$('review').open=true};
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
  if(!document.hidden && now-lastInteraction<120000 && ['course','practice','vocab'].includes(activePage)) {
    data.activity ||= {};
    const day=localDay();
    data.activity[day]=(Number(data.activity[day])||0)+elapsed;
    persist();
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
renderAvatars();clock();setInterval(clock,30000);
lessonTab('theory');buildPractice();goto('home');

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
  if(e.target.tagName!=='INPUT')return;
  data.drafts ||= {};
  const draft=data.drafts[data.lastUnit] ||= {};
  draft[e.target.name||e.target.id]=e.target.value;
  if(e.target.type==='radio'){
   data.choiceTexts??={};(data.choiceTexts[data.lastUnit]??={})[e.target.name]=e.target.nextElementSibling.textContent.trim()
  }
  persist();
});
restoreDraft(data.lastUnit);