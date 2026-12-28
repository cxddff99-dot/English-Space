(()=>{
'use strict'
const prefs=data.prefs??={}
const phone=()=>document.documentElement.classList.contains('phone')
const sidebar=document.querySelector('.sidebar')
const media=matchMedia('(any-hover:hover) and (any-pointer:fine)')
let pointerSeen=false
const dark=matchMedia('(prefers-color-scheme:dark)')
function apply(){
 const body=document.body
 body.classList.toggle('dark',data.theme==='dark'||data.theme==='system'&&dark.matches)
 body.classList.toggle('still',!!prefs.still)
 body.classList.toggle('autoMenu',!!prefs.hover&&(media.matches||pointerSeen))
 body.classList.toggle('largeText',prefs.size==='Крупный')
 body.classList.toggle('smallText',prefs.size==='Мелкий')
}
if(navigator.maxTouchPoints)document.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&!pointerSeen){pointerSeen=true;apply()}},{passive:true})
apply();media.addEventListener('change',apply);dark.addEventListener('change',apply)
let hoverTimer
function expand(on){
 clearTimeout(hoverTimer)
 if(on)sidebar.classList.add('peek')
 else hoverTimer=setTimeout(()=>sidebar.classList.remove('peek'),135)
}
sidebar.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')expand(true)})
sidebar.addEventListener('pointerleave',()=>expand(false))
sidebar.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))expand(true)})
sidebar.addEventListener('focusout',e=>{if(!sidebar.contains(e.relatedTarget))expand(false)})
const art=(name,cls='')=>'<img alt="" class="esArt '+cls+'" src="./art/'+name+'.webp">'
const paths={
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 pencil:'M3 3l5 1 13 13-4 4L4 8Z M4 8l4-4M14 18l4-4M6 6l10 10',
 chat:'M20 11a9 8 0 1 0-15 6l-2 5 7-3a9 8 0 0 0 10-8 M8 11h.1m3 0h.1m3 0h.1',
 units:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
 folder:'M2 5h7l3 3h10v12H2z',test:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
 cards:'M6 6V2h15v15h-4M2 6h15v15H2z',
 more:'M3 6h18M3 12h18M3 18h18'
}
const icon=k=>'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const dayAt=(offset,date=new Date())=>new Date(date.getFullYear(),date.getMonth(),date.getDate()+offset,12)
const seconds=d=>Number(data.activity?.[localDay(d)])||0
const week=()=>Array.from({length:7},(_,i)=>dayAt(i-6)).sort((a,b)=>(a.getDay()+6)%7-(b.getDay()+6)%7)
const days='Вс Пн Вт Ср Чт Пт Сб'.split(' ')
const fmt=s=>{let m=Math.floor(s/60);return (m>=60?Math.floor(m/60)+' ч ':'')+m%60+' мин'}
const total=a=>a.reduce((s,n)=>s+n,0)
function chart(bars){
 const max=Math.max(60,...bars.map(b=>b.value))
 return '<div class="esChart">'+bars.map(b=>'<div title="'+esc(b.title||b.label)+' · '+fmt(b.value)+'"><small>'+ (b.value>=3600?fmt(b.value):Math.floor(b.value/60)+' м')+'</small><i class="'+(b.now?'today':'')+'" style="height:'+Math.max(1,Math.round(95*b.value/max))+'px"></i><small>'+b.label+'</small></div>').join('')+'</div>'
}
const weekChart=()=>chart(week().map(d=>({label:days[d.getDay()],value:seconds(d),now:localDay(d)===localDay(),title:d.toLocaleDateString('ru')})))
function lesson(n){goto('course');$('routeView').click();openUnit(n)}
function reviewWords(){goto('vocab');window.openVocabulary(3)}
function quick(units,minutes){
 goto('practice');window.practice26.quick(minutes,units)
}
window.drawDashboard=(unit,name)=>{
 const day=localDay(),hour=new Date().getHours()
 const image=hour<6||hour>=18?'evening':hour<12?'morning':'writing'
 const done=data.units,review=dueReviewUnits()[0]||done.at(-1),n=unit.n
 if(data.plan30?.day!==day){
  data.plan30={day,n,review,words:Math.min(15,data.words.length)}
  if(data.lastUnit)persist()
 }
 const plan=data.plan30
 const tasks=[]
 if(plan.review)tasks.push(['Повторить Unit '+plan.review, data.attempts26?.some(a=>localDay(new Date(a.date))===day&&a.ns.includes(plan.review)&&a.pct>=85),()=>quick([plan.review],5)])
 tasks.push(['Продолжить Unit '+plan.n,done.includes(plan.n),()=>lesson(plan.n)])
 if(plan.words)tasks.push(['Повторить '+plan.words+' слов',Object.keys(data.repeats?.[day]||{}).length>=plan.words,reviewWords])
 const root=$('dashboard')
 if(plan.words)tasks.at(-1)[2]=()=>{goto('vocab');window.planWords(plan.words)}
 root.innerHTML='<header><h1>Hello, '+esc(name)+'!</h1>'+art(image,'dayCat')+'</header>'+
 '<div class="esStrip"><div><strong>Unit '+n+'</strong><h2>'+esc(shortTitle[n-1])+'</h2><span>'+(n===60?'Притяжательные местоимения':esc(unit.title))+'</span></div><button class="primary" id="esContinue">Продолжить →</button></div>'+
 '<div class="esSplit"><div><div class="esRow"><h2>План на сегодня</h2><span>'+tasks.filter(t=>t[1]).length+' из '+tasks.length+'</span></div>'+
 tasks.map(([label,ok],i)=>'<button data-task="'+i+'" class="planLine"><i class="'+(ok?'checked':'')+'">'+(ok?'✓':'')+'</i>'+label+'</button>').join('')+
 '</div><div><div class="esRow"><h2>За 7 дней</h2><span>'+fmt(total(week().map(seconds)))+'</span></div>'+weekChart()+'</div></div>'+
 '<div class="esShort"><button>'+icon('book')+'Словарь</button><button>'+icon('pencil')+'Практика</button><button>'+icon('chat')+'Диалог с Лексом</button></div>'
 $('esContinue').onclick=()=>lesson(n)
 root.querySelectorAll('[data-task]').forEach((b,i)=>b.onclick=tasks[i][2])
 root.querySelectorAll('.esShort button').forEach((b,i)=>b.onclick=[()=>goto('vocab'),()=>goto('practice'),()=>window.lexUI.open()][i])
}
const modal=document.createElement('dialog')
modal.id='esDialog';document.body.append(modal)
function showDialog(title,content){
 modal.innerHTML='<div class="esRow"><h2>'+title+'</h2><button class="esLink" aria-label="Закрыть">✕</button></div><div class="modalBody">'+content+'</div>'
 modal.querySelector('button').onclick=()=>modal.close()
 modal.showModal()
}
$('mapView').onclick=()=>{
 const current=selectedUnit()
 showDialog('Маршрут', '<div id="mapTrail">'+routeUnits.map((n,i)=>{
 const done=data.units.includes(n),here=n===current
 return '<button data-stop="'+n+'" '+(here?'aria-current="step"':'')+' class="'+(done?'passed':'')+'">'+(i===routeUnits.length-1?'':'<svg class="curve" viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="none" stroke="#799aff" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke" d="M0 0 C0 74 100 26 100 100"/></svg>')+'<i>'+(done?'✓':'')+'</i><span>Unit '+n+' · '+esc(shortTitle[n-1])+(here?'<b>Продолжить →</b>':'')+'</span>'+(here?art('reading'):'')+'</button>'
 }).join('')+'</div>')
 const trail=$('mapTrail')
 trail.onclick=e=>{const b=e.target.closest('button');if(b){modal.close();lesson(+b.dataset.stop)}}
 trail.querySelector('[aria-current]')?.scrollIntoView({block:'center'})
}
let duration=15
window.practiceIntro=()=>{
 $('page-practice').classList.add('intro')
 $('practiceReturn').hidden=true
 const root=$('practiceIntro')
 const choices=[['units','По юнитам','units'],['done','Все пройденные юниты','folder'],['themes','Тесты по темам','test'],['words','Повторение слов','cards'],['more','Все направления','more']]
 root.innerHTML='<div><h2>Выбери тренировку</h2>'+choices.map(([k,label,path])=>'<button class="esChoice" data-kind30="'+k+'">'+icon(path)+label+'<span>›</span></button>').join('')+'</div><div>'+art('writing')+'<h2>Сколько есть времени?</h2><div class="esPills">'+[5,15,30].map(m=>'<button aria-pressed="'+(duration===m)+'" data-min="'+m+'">'+m+' мин</button>').join('')+'</div><p class="muted">Лекс подберёт задания на '+duration+' минут.</p><button class="primary" id="pick30">Подобрать занятие →</button></div>'
 root.querySelectorAll('[data-kind30]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.kind30
  if(key==='words')reviewWords()
  else if(key==='more')window.practice26.home()
  else window.practice26.select(key)
 })
 root.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{duration=+b.dataset.min;window.practiceIntro()})
 $('pick30').onclick=()=>{
  const weak=data.units.filter(n=>data.skills24?.[n]?.includes(0))
  const pool=[...new Set([...dueReviewUnits(),...weak,selectedUnit(),...data.units.slice().reverse()])]
  quick(pool.slice(0,Math.ceil(duration/5)),duration)
 }
}
$('practiceReturn').onclick=window.practiceIntro
window.practiceIntro()
const root=$('profileBody'),tabs=['Обзор','Статистика','Достижения','Настройки']
let tab=0,period=0,filterBadges=0
function streak(){
 let count=0,i=seconds(new Date())?0:-1
 while(seconds(dayAt(i--))>0)count++
 return count
}
function awards(){
 let best=0,run=0,prev
 for(const d of Object.keys(data.activity||{}).sort()){
  if(!data.activity[d])continue
  run=prev===d?run+1:1;best=Math.max(best,run);prev=localDay(dayAt(1,new Date(d+'T12:00:00')))
 }
 return [
 ['Первый шаг','Пройти первый юнит',data.units.length>=1],
 ['Два дня подряд','Заниматься два дня подряд',best>=2],
 ['100 верных ответов','Ответить верно 100 раз',data.quiz.right>=100],
 ['Стабильность','Заниматься 7 дней подряд',best>=7],
 ['Книжный кот','Прочитать 10 текстов',Object.keys(data.readTexts||{}).length>=10],
 ['Коллекционер','Выучить 100 слов',data.words.filter(w=>w.interval>=7).length>=100],
 ['Отличник','Пройти юнит без ошибок',Object.keys(data.perfect||{}).length>0||Object.values(data.lessonResults||{}).some(r=>r.pct===100)],
 ['Марафонец','Выполнить 1 000 заданий',data.quiz.total>=1000],
 ['Знаток грамматики','Пройти 115 юнитов',data.units.length>=115]
 ].map(([label,hint,ok],i)=>({label,hint,ok,i}))
}
function badge(a,mini=false){
 return '<div class="esBadge '+(a.ok?'earned':'locked')+'">'+art('badge'+a.i)+'<b>'+a.label+'</b>'+(mini?'':'<small>'+a.hint+'</small><i aria-label="'+(a.ok?'Получено':'Пока закрыто')+'">'+(a.ok?'✓':icon('lock'))+'</i>')+'</div>'
}
function metrics(rows){return '<div class="esMetrics">'+rows.map(([n,s])=>'<div><b>'+n+'</b>'+s+'</div>').join('')+'</div>'}
const pct=q=>q.total?Math.round(q.right*100/q.total)+'%':'—'
function calendar(){
 const date=new Date(),first=new Date(date.getFullYear(),date.getMonth(),1),last=new Date(date.getFullYear(),date.getMonth()+1,0).getDate()
 return '<h2>Активность за '+date.toLocaleDateString('ru',{month:'long'})+'</h2><div class="esCalendar">'+[1,2,3,4,5,6,0].map(i=>'<small>'+days[i]+'</small>').join('')+'<i></i>'.repeat((first.getDay()+6)%7)+Array.from({length:last},(_,i)=>{
 const s=seconds(dayAt(i,first));return '<span title="'+fmt(s)+'" class="'+(s?'studied':'')+'">'+(i+1)+'</span>'
 }).join('')+'</div>'
}
function overview(){
 const earned=awards().filter(a=>a.ok)
 root.innerHTML='<div class="esPerson"><div>'+avatarContent(selectedAvatar())+'</div><div><h2>'+esc(data.userName||'Сергей')+'</h2><p>Грамматика · с нуля до A2</p><button id="editUser" class="secondary">Редактировать</button></div>'+art('proud')+'</div>'+
 metrics([[data.units.length+' из 115','Юнитов'],[pct(data.quiz),'Точность'],[fmt(total(Object.values(data.activity||{}).map(Number))),'Время занятий'],[streak(),'Дней подряд']])+
 '<div class="esSplit"><div>'+calendar()+'</div><div><h2>Достижения</h2><div class="esBadges mini">'+(earned.length?earned.slice(-3):awards().slice(0,3)).map(a=>badge(a,true)).join('')+'</div><button id="allAwards" class="esLink">Все достижения →</button></div></div>'
 $('allAwards').onclick=()=>profile(2)
 $('editUser').onclick=()=>{
  showDialog('Мой профиль','<div id="userFields"></div>')
  const card=$('profileForm').parentNode
  $('userFields').append(card)
  modal.onclose=()=>{$('legacy').prepend(card);modal.onclose=null;overview()}
  $('profileForm').addEventListener('submit',()=>modal.close(),{once:true})
 }
}
function pills(labels,selected){return '<div class="esPills">'+labels.map((l,i)=>'<button aria-pressed="'+(i===selected)+'">'+l+'</button>').join('')+'</div>'}
function stats(){
 const ranges=['Последние 7 дней','Последние 30 дней','Последние 12 месяцев','За всё время']
 const now=new Date(),start=period===2?new Date(now.getFullYear(),now.getMonth()-11,1):dayAt(period? -29:-6)
 const from=period===3?'':localDay(start)
 const activity=Object.entries(data.activity||{}).filter(([d])=>d>=from)
 const series=new Map()
 if(period===1)for(let i=0;i<5;i++)series.set(i,0)
 if(period===2)for(let i=0;i<12;i++)series.set(localDay(new Date(start.getFullYear(),start.getMonth()+i,1)).slice(0,7),0)
 for(const [d,s] of activity){
  const k=period===3?d.slice(0,4):period===2?d.slice(0,7):Math.floor((Date.parse(d)-Date.parse(from))/518400000)
  series.set(k,(series.get(k)||0)+Number(s))
 }
 const bars=[...series].sort(([a],[b])=>String(a).localeCompare(String(b))).map(([k,value])=>({label:period===1?dayAt(k*6,start).toLocaleDateString('ru',{day:'numeric',month:'numeric'}):period===2?k.slice(5):k,value}))
 const q=period===3?data.quiz:{total:0,right:0}
 if(period!==3){
  for(const [key,r] of Object.entries(data.scoresByDate||{}))if(key>=from){q.total+=r.total;q.right+=r.right}
  for(const a of data.attempts26||[])if(!a.tracked30&&localDay(new Date(a.date))>=from){q.total+=a.rows.filter(r=>r.state!==-1).length;q.right+=a.right}
 }
 const topics=routeUnits.filter(n=>data.units.includes(n)||data.lessonResults?.[n]||n===selectedUnit())
 root.innerHTML='<div class="esRow ranges"><h2>'+ranges[period]+'</h2>'+pills(['Неделя','Месяц','Год','Всё время'],period)+'</div>'+
 metrics([[fmt(total(activity.map(a=>Number(a[1])))),'Время занятий'],[q.total,'Ответов'],[pct(q),'Точность'],[streak(),'Дней подряд сейчас']])+
 '<div class="esSplit"><div><h2>Время занятий</h2>'+(period?chart(bars)+(period===1?'<small>По 6 дней с указанной даты</small>':''):weekChart())+'</div><div><h2>Результаты</h2><div class="esRow"><div class="esDonut" style="--pct:'+ (q.total?pct(q):'0%')+'"><b>'+pct(q)+'</b></div><div>Верно　'+q.right+'<br>С ошибками　'+(q.total-q.right)+'</div></div></div></div>'+
 (period!==3&&!data.scoresStarted?'<p class="muted">Старые проверки без даты учтены в разделе «Всё время».</p>':'')+
 '<h2>Знание тем</h2>'+topics.map(n=>'<button class="esChoice" data-lesson="'+n+'">Unit '+n+' · '+esc(shortTitle[n-1])+'<span>'+(data.units.includes(n)?'Пройден':'В процессе')+' ›</span></button>').join('')+
 '<button class="esLink" id="esMistakes">Разобрать ошибки с Лексом →</button>'
 root.querySelectorAll('.esPills button').forEach((b,i)=>b.onclick=()=>{period=i;stats()})
 root.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>lesson(+b.dataset.lesson))
 $('esMistakes').onclick=()=>{
  const mistakes=data.attempts26?.flatMap(a=>a.rows.filter(r=>r.state===0)).slice(0,3)||[]
  const details=mistakes.map(r=>{const task=questionsForUnit(allUnits[r.n-1]).find(q=>q.id===r.id);return 'Unit '+r.n+', мой ответ: '+r.answer+(task?', верно: '+task.sentence:'')}).join('; ')
  const weak=topics.filter(n=>data.lessonResults?.[n]?.pct<100||data.skills24?.[n]?.includes(0))
  window.lexUI.errors(('Помоги разобрать ошибки. '+(details||'Повторим темы: '+(weak.join(', ')||shortTitle[selectedUnit()-1]))).slice(0,420))
 }
}
function achievements(){
 const list=awards(),count=list.filter(a=>a.ok).length
 root.innerHTML='<div class="esRow ranges"><div><h2>Мои достижения　'+count+' из 9</h2><progress max="9" value="'+count+'"></progress></div>'+pills(['Все','Получены','Впереди'],filterBadges)+'</div><div class="esBadges">'+(list.filter(a=>!filterBadges||a.ok===(filterBadges===1)).map(a=>badge(a)).join('')||'Здесь пока пусто')+'</div>'
 root.querySelectorAll('.esPills button').forEach((b,i)=>b.onclick=()=>{filterBadges=i;achievements()})
}
function choice(label,key,options,value){
 return '<label class="opt">'+label+'<select data-pref="'+key+'">'+options.map(v=>'<option '+(value===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
}
const toggle=(label,key,on)=>'<label class="opt">'+label+'<input type="checkbox" role="switch" data-pref="'+key+'" '+(on?'checked':'')+'></label>'
const link=(id,label)=>'<button id="'+id+'" class="opt">'+label+'<span>›</span></button>'
function settings(){
 root.innerHTML='<div class="esSettings"><section><h2>Внешний вид</h2>'+pills(['Светлая','Тёмная','Системная'],['light','dark','system'].indexOf(data.theme))+
 choice('Размер текста','size',['Мелкий','Обычный','Крупный'],prefs.size||'Обычный')+
 toggle('Анимации','still',!prefs.still)+toggle('Сворачивать меню','hover',prefs.hover)+
 '<small>С мышью или трекпадом меню раскроется при наведении. На сенсорном экране останется обычным.</small></section><section><h2>Лекс</h2>'+
 choice('Стиль общения','tone',['Дружеский','Нейтральный','Строгий'],prefs.tone||'Дружеский')+
 choice('Объяснения','detail',['Краткие','Подробные'],prefs.detail||'Краткие')+
 choice('Дневной лимит','limit',['Без лимита',5,10,20,30,50,100],prefs.limit||'Без лимита')+
 '<small>Личный лимит на этом устройстве. Ответов сегодня — '+Number(data.lexUsage?.[localDay()]||0)+'.</small>'+link('esHistory','История диалогов')+'</section><section><h2>Обучение</h2>'+
 choice('Цель на день, мин','goal',[5,10,15,20,30,45,60,90],prefs.goal||60)+
 choice('Заданий в тренировке','count',[5,10,15,20,24,30],prefs.count||24)+
 toggle('Перевод по нажатию','translate',prefs.translate!==false)+toggle('Напоминания','remind',prefs.remind)+
 '<small>В открытом приложении напомним о дневной цели в 19:00. Сегодня — '+fmt(seconds(new Date()))+' из '+(Number(prefs.goal)||60)+' мин.</small></section><section><h2>Данные</h2>'+
 link('fullExport','Создать резервную копию')+link('fullImport','Восстановить из копии')+'<input id="restore30" type="file" accept=".json" hidden>'+link('vocExport','Экспортировать словарь')+
 '<small>В общую копию входят прогресс, настройки, словарь и переписка. Храни её в надёжном месте.</small><details id="extras"><summary>Диалоги и конфиденциальность</summary></details><small>English Space 3.0.0</small></section></div>'
 $('extras').append($('lexSettings'),$('export').closest('.card'))
 root.querySelectorAll('.esPills button').forEach((b,i)=>b.onclick=()=>{data.theme=['light','dark','system'][i];apply();persist();profile(3)})
 root.querySelectorAll('[data-pref]').forEach(el=>el.onchange=()=>{
  const key=el.dataset.pref
  prefs[key]=el.type==='checkbox'?(key==='still'?!el.checked:el.checked):Number(el.value)||el.value
  apply();persist()
  if(key==='goal')profile(3)
 })
 $('esHistory').onclick=()=>window.lexUI.history()
 $('vocExport').onclick=()=>saveFile('EnglishSpace-Words.json',data.words)
 $('fullExport').onclick=async()=>{try{saveFile('EnglishSpace-Backup.json',{format:'Space30',progress:data,chats:await window.lexUI.backup()})}catch(e){alert(e.message)}}
 $('fullImport').onclick=()=>$('restore30').click()
 $('restore30').onchange=async e=>{
  const file=e.target.files[0];if(!file)return
  e.target.value=''
  try{
   const obj=JSON.parse(await file.text()),next=obj.format==='Space30'?obj.progress:obj
   if(!Array.isArray(next.units)||!next.units.every(n=>routeUnits.includes(n))||!Array.isArray(next.words)||!next.quiz)throw Error('Нужна резервная копия English Space.')
   if(!confirm('Заменить текущий прогресс и настройки? Диалоги будут объединены.'))return
   if(obj.format==='Space30')await window.lexUI.restore(obj.chats)
   localStorage.setItem(KEY,JSON.stringify(restoreData(next)));location.reload()
  }catch(err){alert('Не удалось восстановить копию. '+err.message)}
 }
}
function saveFile(name,obj){
 const a=document.createElement('a');a.download=name
 a.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function profile(i){
 tab=i
 if($('extras'))$('legacy').append($('lexSettings'),$('export').closest('.card'))
 $('profileTabs').innerHTML=tabs.map((s,j)=>'<button aria-pressed="'+(i===j)+'">'+s+'</button>').join('')
 $('profileTabs').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>profile(j))
 ;[overview,stats,achievements,settings][i]()
}
window.pageChanged=page=>{

 if(page==='progress')profile(tab)
 if(page==='practice'&&!$('pHome').hidden&&!$('pHome').classList.contains('picked'))window.practiceIntro()
}
function reminder(){
 if(!prefs.remind||document.hidden||new Date().getHours()<19||data.reminded===localDay()||seconds(new Date())>=(Number(prefs.goal)||60)*60)return
 data.reminded=localDay();persist()
 const toast=document.createElement('button');toast.className='goalToast';toast.textContent='Время для английского · Продолжить урок →'
 toast.onclick=()=>{toast.remove();resumeCourse();goto('course')};document.body.append(toast);setTimeout(()=>toast.remove(),12000)
}
setInterval(reminder,60000)
renderHome();moveDot()
})()
