const reviewIntervals=[1,3,7,14,30];
function dueReviewUnits(){
 const now=Date.now();
 return routeUnits.filter(n=>{const r=data.unitReviews?.[n];return data.units.includes(n)&&r&&r.step<reviewIntervals.length&&now>=r.completed+reviewIntervals[r.step]*86400000});
}
const timeGuide='<div class="guide"><h3>Как выбрать предлог</h3>'+[
 ['at','точное время','The lesson starts at nine.','Урок начинается в девять.'],
 ['on','дни и даты','We meet on Friday.','Мы встречаемся в пятницу.'],
 ['in','месяцы, годы и времена года','My birthday is in April.','Мой день рождения в апреле.']
].map(([w,t,e,r])=>'<p><strong>'+w+'</strong> — '+t+'<br><b>'+e+'</b><br><span class="muted">'+r+'</span></p>').join('')+'<p class="tip"><strong>Без предлога</strong> · today, next week, last year.</p><button class="primary" id="guidePractice">К практике →</button></div>'
const shortTitle=('Глагол to be|Вопросы с be|Действие сейчас|Вопросы о процессе|Привычки и факты|Отрицание с do|Вопросы с do|Обычно или сейчас|Have / have got|Was и were|События в прошлом|Вопросы и отрицание|Процесс в прошлом|Фон и событие|Результат к настоящему|Just, already, yet|Опыт и ever|Как давно?|For, since, ago|Perfect или Past Simple|Простой пассив|Процесс и результат в пассиве|Be, have, do|Формы глагола|Договорённости|Going to|Прогнозы с will|Предложения и обещания|Возможность с might|Can и could|Обязанность и запрет|Советы с should|Необходимость с have to|Вежливые просьбы|Просьбы и инструкции|Прежние привычки|There is / there are|There в разных временах|Безличное it|Краткие ответы|Вопросы-переспросы|Согласие с собеседником|Отрицания|Порядок слов в вопросе|Кто и кого|Предлоги в вопросах|What, which, how|Сколько времени нужно?|Косвенные вопросы|Косвенная речь|Форма после глагола|Инфинитив и герундий|Want, ask, tell|Цель действия|Выражения с go|Значения get|Do и make|Выражения с have|Личные местоимения|My, your, his|Mine, yours, hers|I, me, my, mine|Возвратные местоимения|Притяжательный падеж|Артикли a и an|Множественное число|Что можно посчитать|Предмет и вещество|A, an или the|Определённый артикль|Места и занятия|Общие понятия|Географические названия|This, that, these, those|One и ones|Some и any|No и none|Nobody и nothing|Someone и somewhere|Every и all|Most и most of|Both, either, neither|Much, many, a lot|A little и a few|Прилагательные|Наречия|Сравнительная степень|Сравнение с than|Сравнение с as|Превосходная степень|Достаточно — enough|Слишком — too|Порядок слов|Наречия частоты|Still, yet, already|Предмет и получатель|Как связать мысли|Время с when|Условия с if|Воображаемые ситуации|Who, which, that|Когда можно опустить that|Предлоги времени|Период и длительность|Before, after, during, while|Предлоги места|Места и транспорт|Куда и где|Положение предметов|Направление движения|By, with, about|Прилагательные с предлогами|Глаголы с предлогами|Действие и направление|Глаголы с дополнением').split('|')
let listY=0
function selectedUnit(){
 return +$('unitLesson').dataset.unit||data.lastUnit||routeUnits.find(n=>!data.units.includes(n))||1
}
function showBlocks(){
 $('page-course').classList.remove('reading')
 if(document.documentElement.classList.contains('phone'))window.scrollTo(0,listY)
}
function showLesson(n){
 const c=$('page-course')
 if(!c.classList.contains('reading'))listY=window.scrollY
 c.classList.add('reading')
 data.lastUnit=n;persist()
 $('lessonName').textContent=shortTitle[n-1]
 $('unitLesson').scrollTop=0
 renderRoute(true)
 if(document.documentElement.classList.contains('phone'))window.scrollTo(0,0)
}
function manual313(n){
 if(!Number.isInteger(n)||n<1||n>115)return false
 const done=data.units.includes(n)
 if(done&&!data.manual313?.[n])return false
 const before={units:data.units,manual313:data.manual313,unitReviews:data.unitReviews,awards301:data.awards301}
 data.manual313={...data.manual313};data.unitReviews={...data.unitReviews}
 if(done){
  data.units=data.units.filter(id=>id!==n)
  delete data.manual313[n];delete data.unitReviews[n]
 }else{
  data.units=[...data.units,n]
  data.manual313[n]=true;data.unitReviews[n]={completed:Date.now(),step:0}
 }
 if(!persist()){Object.assign(data,before);return false}
 return true
}
$('mark313').onclick=()=>{
 const n=+$('unitLesson').dataset.unit
 if(!n)return
 const message=data.manual313?.[n]?'Отменить ручную отметку Unit '+n+'? Ответы и черновики сохранятся.':'Засчитать Unit '+n+' как изученный? Он войдёт в статистику, повторение и темы Лекса.'
 if(!confirm(message)||!manual313(n))return
 window.importWords32?.();renderUnits();renderRoute();renderHome();renderStats()
}
function renderRoute(focus=false){
 const n=selectedUnit(),root=$('routePanel'),scroll=$('blockSide').scrollTop
 const opened=new Set(Array.from(root.querySelectorAll('details[open]'),d=>d.dataset.key))
 const first=!root.children.length
 const pct=Math.round(100*data.units.length/115)
 $('courseFill').style.width=pct+'%';$('coursePct').textContent=pct+'%'
 const status=id=>{
  const r=data.lessonResults?.[id]
  return data.units.includes(id)?'Пройден':r?(r.missing?'В процессе':'Нужно закрепить')+' · '+r.right+' / '+r.total:data.drafts?.[id]||id===data.lastUnit?'В процессе':''
 }
 $('passedTag').textContent=status(n)
 $('mark313').hidden=data.units.includes(n)&&!data.manual313?.[n]
 $('mark313').textContent=data.manual313?.[n]?'Отменить отметку':'Отметить пройденным'
 const action=(key,title)=>'<button data-route-test="'+key+'">'+title+(data.tests24?.[key]!=null?' · '+Number(data.tests24[key])+'%':'')+'</button>'
 let j=0
 root.innerHTML=learningStages.map((s,si)=>{
 const level=si===0?'A1':si===3?'A2':si===6?'A2+':''
 return (level?'<h3>'+level+'</h3>':'')+s.blocks.map(([title,ids],bi)=>{
 const k=j++,open=opened.has(String(k))||((focus||first)&&ids.includes(n))
 const doneCount=ids.filter(id=>data.units.includes(id)).length
 const complete=ids.length>0&&doneCount===ids.length
 const state=complete?'complete':doneCount?'partial':'empty'
 const progress=ids.length?100*doneCount/ids.length:0
 const label=(complete?'Блок пройден':doneCount?'Блок в процессе':'Блок не начат')+' · '+doneCount+' из '+ids.length+' юнитов'
 return '<details data-key="'+k+'" '+(open?'open':'')+'><summary><span class="route334-track" data-route-state="'+state+'" style="--block-progress:'+progress+'%" role="img" aria-label="'+esc(label)+'" title="'+esc(label)+'"></span><span class="block332-name">'+esc(title)+'</span></summary><div class="route334-units">'+ids.map(id=>{
 const done=data.units.includes(id)
 const current=id===n
 return '<button class="lessonRow '+(done?'done':'')+'" data-route-unit="'+id+'" '+(current?'aria-current="true"':'')+'><span class="route334-unit-mark" aria-hidden="true"></span><span class="route334-unit-title">Unit '+id+' · '+shortTitle[id-1]+(status(id)&&!done?'<small>'+status(id)+'</small>':'')+'</span>'+(done?'<span class="doneLabel262">Пройден</span>':'')+'</button>'
 }).join('')+'</div></details>'
 }).join('')+([2,5].includes(si)?'<div class="exam">'+action('stage:'+si,stageTest(si))+'</div>':'')
 }).join('')
 const group=blocks24.find(b=>b[1].includes(n)),index=blocks24.indexOf(group),si=learningStages.findIndex(s=>s.blocks.includes(group)),bi=learningStages[si].blocks.indexOf(group)
 $('blockExtras').innerHTML='<h3>'+group[0]+'</h3><div class="pills">'+action('block:'+si+':'+bi,'Тест по блоку')+['Чтение','Перевод','Письмо'].map((t,m)=>'<button data-story="'+index+'" data-mode="'+(m+1)+'">'+t+'</button>').join('')+(routeUnits.slice(0,routeUnits.indexOf(group[1][0])).some(x=>data.units.includes(x))?action('prior:'+index,'Повторить пройденное'):'')+action('stage:'+si,stageTest(si))+'</div>'
 $('blockSide').scrollTop=scroll
 if(focus&&!document.documentElement.classList.contains('phone')){
 const row=root.querySelector('[aria-current]'),side=$('blockSide')
 if(row&&(row.getBoundingClientRect().bottom>side.getBoundingClientRect().bottom||row.getBoundingClientRect().top<side.getBoundingClientRect().top))side.scrollTop+=row.getBoundingClientRect().top-side.getBoundingClientRect().top-side.clientHeight/2
 }
}
function routePracticeNumbers(value){
 if(value==='review')return dueReviewUnits();
 const [type,a,b]=value.split(':');
 if(type==='prior')return routeUnits.slice(0,routeUnits.indexOf(blocks24[a][1][0])).filter(n=>data.units.includes(n));
 if(type==='block')return learningStages[+a].blocks[+b][1];
 if(type==='stage')return learningStages.slice(0,+a+1).flatMap(s=>s.blocks.flatMap(x=>x[1]));
 return [];
}
function startRoutePractice(key){goto('practice');window.practice26.route(key)}
$('routePanel').addEventListener('click',e=>{
 const unit=e.target.closest('[data-route-unit]');if(unit){openUnit(Number(unit.dataset.routeUnit));return}
 const test=e.target.closest('[data-route-test]');if(test)startRoutePractice(test.dataset.routeTest);
});
$('routeView').onclick=()=>{ $('routePanel').hidden=false;$('catalogPanel').hidden=true;$('routeView').classList.add('active');$('catalogView').classList.remove('active');renderRoute() };
$('catalogView').onclick=()=>{ $('routePanel').hidden=true;$('catalogPanel').hidden=false;$('catalogView').classList.add('active');$('routeView').classList.remove('active') };
$('blockExtras').onclick=e=>{const b=e.target.closest('[data-route-test]');if(b)startRoutePractice(b.dataset.routeTest)}
$('backBlocks').onclick=showBlocks
$('toExercises').onclick=()=>{$('showExercises').click();$('showExercises').scrollIntoView({block:'start'})}
document.querySelector('[data-goto="course"]').addEventListener('click',resumeCourse)
document.querySelector('[data-page="course"]').addEventListener('click',()=>{
 if(!document.documentElement.classList.contains('phone')){
 if(!unitSession)openUnit(selectedUnit())
 else renderRoute(true)
 }else showBlocks()
})
let startTouch
$('unitLesson').addEventListener('touchstart',e=>{
 const t=e.touches[0];startTouch=e.touches.length===1&&t.clientX<95&&!e.target.closest('input,.theory-table')?t:null
},{passive:true})
$('unitLesson').addEventListener('touchend',e=>{
 const t=e.changedTouches[0]
 if(startTouch&&t.clientX-startTouch.clientX>80&&Math.abs(t.clientY-startTouch.clientY)<50)showBlocks()
 startTouch=null
})
renderRoute()

$('unitTheory').addEventListener('click',e=>{if(e.target.id==='guidePractice')$('toExercises').click()})
new MutationObserver(()=>{
 if(!document.documentElement.classList.contains('phone')&&$('page-course').classList.contains('active')&&!unitSession)openUnit(selectedUnit())
}).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
