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
const art=(name,cls='')=>lexArt(name,'esArt '+cls)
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
const root=$('profileBody'),tabs=['Обзор','Статистика','Достижения','Настройки']
let tab=0,period=0,filterBadges=0
function streak(){
 let count=0,i=seconds(new Date())?0:-1
 while(seconds(dayAt(i--))>0)count++
 return count
}
function awards(){return updateAwards(data)}
function badge(a,mini=false){
 const hint=mini?'':'<small>'+a.hint+'</small>'
 const status=mini?'':'<i aria-label="'+(a.ok?'Получено':'Пока закрыто')+'">'+(a.ok?'✓':icon('lock'))+'</i>'
 return '<div class="esBadge '+(a.ok?'earned':'locked')+'" data-award="'+a.id+'">'+art('badge'+a.i)+'<b>'+a.label+'</b>'+hint+status+'</div>'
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
 const earned=awards().filter(a=>a.ok).sort((a,b)=>a.earnedAt-b.earnedAt)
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
function sizeAllowed31(){return prefs.count>=15&&prefs.count<=20?prefs.count:'Случайно'}
function stats(){window.stats31(root)}
function achievements(){
 const list=awards(),count=list.filter(a=>a.ok).length
 root.innerHTML='<div class="esRow ranges"><div><h2>Мои достижения　'+count+' из '+list.length+'</h2><progress max="'+list.length+'" value="'+count+'"></progress></div>'+pills(['Все','Получены','Впереди'],filterBadges)+'</div><div class="esBadges">'+(list.filter(a=>!filterBadges||a.ok===(filterBadges===1)).map(a=>badge(a)).join('')||'Здесь пока пусто')+'</div>'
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
 choice('Заданий в тренировке','count',['Случайно',15,16,17,18,19,20],sizeAllowed31())+
 toggle('Перевод по нажатию','translate',prefs.translate!==false)+toggle('Напоминания','remind',prefs.remind)+
 '<small>В открытом приложении напомним о дневной цели в 19:00. Сегодня — '+fmt(seconds(new Date()))+' из '+(Number(prefs.goal)||60)+' мин.</small></section><section><h2>Данные</h2>'+
 link('fullExport','Создать резервную копию')+link('fullImport','Восстановить из копии')+'<input id="restore30" type="file" accept=".json" hidden>'+link('vocExport','Экспортировать словарь')+
 '<small>В общую копию входят прогресс, настройки, словарь и переписка. Храни её в надёжном месте.</small><details id="extras"><summary>Диалоги и конфиденциальность</summary></details><small>English Space 3.1.0</small></section></div>'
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
 tab=i;root.onclick=null
 if($('extras'))$('legacy').append($('lexSettings'),$('export').closest('.card'))
 $('profileTabs').innerHTML=tabs.map((s,j)=>'<button aria-pressed="'+(i===j)+'">'+s+'</button>').join('')
 $('profileTabs').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>profile(j))
 ;[overview,stats,achievements,settings][i]()
}
window.pageChanged=page=>{

 if(page==='progress')profile(tab)
 if(page==='practice'&&$('page-practice').classList.contains('intro')&&!$('trAnswer'))window.practiceIntro()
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
