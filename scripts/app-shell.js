let activePage = 'home';
let practiceMode = 'units';
const avatarOptions = ['◉', '✦', '☀', '🌿', '🦊', '🐈'];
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
  const unit = allUnits.find(u => u.n === data.lastUnit) || allUnits[0];
  const name = data.userName || 'Сергей';
  $('greeting').textContent = 'Привет, ' + name;
  $('sideName').textContent = name;
  $('sideAvatar').textContent = avatarOptions.includes(data.avatar) ? data.avatar : avatarOptions[0];
  $('resumeTitle').textContent = 'Unit ' + unit.n + ' · ' + unit.title;
  $('resumeStatus').textContent = data.units.includes(unit.n) ? 'Юнит пройден · можно повторить' : 'Теория и упражнения';
  $('homeProgress').textContent = data.units.length + ' / ' + allUnits.length;
  $('homeBar').style.width = Math.min(100,data.units.length / allUnits.length * 100) + '%';
  $('errorCount').textContent = Object.keys(data.mistakes || {}).length + ' заданий';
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
  $('unitExamples').hidden = !theory;
  $('unitExercises').hidden = theory;
  $('showTheory').classList.toggle('active',theory);
  $('showExercises').classList.toggle('active',!theory);
  $('showTheory').setAttribute('aria-pressed',String(theory));
  $('showExercises').setAttribute('aria-pressed',String(!theory));
}
$('showTheory').onclick = () => lessonTab('theory');
$('showExercises').onclick = () => lessonTab('exercises');
function recordPracticeResult(question,result) {
  data.mistakes ||= {};
  if (result.ok) delete data.mistakes[question.id];
  else if (result.answered) data.mistakes[question.id] = true;
}
function buildPractice() {
  let pool = allUnits.flatMap(questionsForUnit);
  if (practiceMode === 'errors') pool = pool.filter(q => data.mistakes?.[q.id]);
  else if ($('practiceUnit').value) pool = pool.filter(q=>q.unit===Number($('practiceUnit').value));
  bulkSession = {questions:shuffleArray(pool).slice(0,24), counted:0, right:0};
  $('bulkPractice').innerHTML = bulkSession.questions.map((q,i)=>renderQuestion(q,i,'bq')).join('') || '<p class="empty">Сохранённых ошибок пока нет. Они появятся после проверки заданий.</p>';
  $('setCount').textContent = bulkSession.questions.length + ' заданий';
  $('bulkPracticeResult').hidden = true;
  $('checkBulkPractice').hidden = !bulkSession.questions.length;
  $('practiceTitle').textContent = practiceMode === 'errors' ? 'Мои ошибки' : 'Практика по юнитам';
  $('practiceErrors').classList.toggle('active',practiceMode==='errors');
  $('practiceUnits').classList.toggle('active',practiceMode==='units');
  $('practiceUnit').hidden = practiceMode === 'errors';
}
$('practiceUnit').innerHTML = '<option value="">Все юниты</option>' + allUnits.map(u=>'<option value="'+u.n+'">'+u.n+' · '+esc(u.title)+'</option>').join('');
$('practiceUnit').onchange = buildPractice;
$('practiceErrors').onclick = () => {practiceMode='errors';buildPractice()};
$('practiceUnits').onclick = () => {practiceMode='units';buildPractice()};
$('newPracticeSet').addEventListener('click',buildPractice);
$('reviewErrors').onclick = () => {practiceMode='errors';buildPractice();goto('practice')};
$('reviewWords').onclick = () => {goto('vocab');$('review').open=true};
$('profileName').value = data.userName || 'Сергей';
$('profileForm').onsubmit = e => {
  e.preventDefault();
  data.userName = $('profileName').value.trim() || 'Сергей';
  persist();renderHome();
};
function renderAvatars() {
  $('avatars').innerHTML = avatarOptions.map(a=>'<button class="pill '+((data.avatar||avatarOptions[0])===a?'active':'')+'" aria-label="Аватар '+a+'" aria-pressed="'+((data.avatar||avatarOptions[0])===a)+'">'+a+'</button>').join('');
}
$('avatars').onclick = e => {
  if(e.target.tagName !== 'BUTTON') return;
  data.avatar=e.target.textContent;persist();renderAvatars();renderHome();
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
    if(input.type==='radio') input.checked=values[input.name]===input.value;
    else input.value=values[input.id] || '';
  });
}
$('unitExercises').addEventListener('input',e=>{
  if(e.target.tagName!=='INPUT')return;
  data.drafts ||= {};
  const draft=data.drafts[data.lastUnit] ||= {};
  draft[e.target.name||e.target.id]=e.target.value;
  persist();
});
restoreDraft(data.lastUnit);
