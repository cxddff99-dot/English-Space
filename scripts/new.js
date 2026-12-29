(()=>{
const page=$('page-practice'), root=$('practiceIntro'), api=window.practice26
const links=['Грамматика','Перевод текстов','Чтение','Письмо','Тестирование','Повторение']
const subtitles=['По юнитам и блокам','С Лексом','Понимание текста','Проверка с Лексом','Тесты и экзамены','Сложные темы']
const paths=[
'M5 14Q20 9 35 17Q50 9 65 14V54Q50 49 35 57Q20 49 5 54Z M35 17V57 M12 24Q21 21 28 25M12 32Q21 29 28 33M42 25Q51 21 59 24M42 33Q51 29 59 32',
'M31 49Q17 52 6 59L10 47C-9 22 22 1 43 20L47 26 M40 56C19 42 39 19 58 26C73 30 72 46 64 51L66 62L54 56Z',
'M17 8H58V54H17Q6 54 9 44V16Q9 8 17 8 M9 49Q9 42 17 42H58 M18 48H49',
'M12 45L47 10Q50 7 54 10L60 16Q63 20 60 23L25 58L8 62Z M12 45L25 58M42 15L55 28M18 50L48 21',
'M24 14H12V61H57V14H45M24 9H30Q33 1 39 9H45V19H24Z M34 30H49 M34 41H49M34 52H49',
'M11 31C14 3 48 2 58 26L64 17M58 26L47 21M60 39C57 66 23 68 12 44L6 54M12 44L23 49']
const marks=['M9 59Q22 55 35 62Q48 55 62 59','M16 36L22 20L28 36M18 31H26M54 46V34H49Q41 38 49 41H54M49 41L45 46','M31 9V30L38 24L45 30V9Z','M34 58Q42 51 49 56T65 57','M19 29L22 32L28 26M19 40L22 43L28 37M19 51L22 54L28 48','M64 17L58 26L47 21M6 54L12 44L23 49']
const art=i=>'<svg width="70" height="66" viewBox="0 0 70 66" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/><path stroke="var(--green)" d="'+marks[i]+'"/></svg>'
const btn=(id,t,cl='esLink')=>'<button class="'+cl+'" id="'+id+'">'+t+'</button>'
const select=(id,ls,v=0)=>'<select class="field" id="'+id+'">'+ls.map((x,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+x+'</option>').join('')+'</select>'
const unitName=n=>'Unit '+n+' · '+shortTitle[n-1]
const date=t=>new Date(t).toLocaleDateString('ru',{day:'numeric',month:'long'})
function show(content,h=false){
 page.classList.add('intro');$('pHome').hidden=false;$('session26').hidden=$('report').hidden=true
 root.innerHTML='<nav class="esTabs"><button aria-pressed="'+!h+'">Практика</button><button aria-pressed="'+h+'">История</button></nav><section class="hub31">'+content+'</section>'
 root.querySelectorAll('nav button').forEach((b,i)=>b.onclick=i?()=>history():home)
 if(activePage==='practice')window.scrollTo(0,0)
}
const modes={0:[['units','Выбрать юниты'],['blocks','По блокам'],['done','Все пройденные юниты']],4:[['themes','Тематические тесты'],['stage:2','Экзамен A1'],['stage:5','Экзамен A2']],5:[['review','Пора повторить'],['weak','Слабые темы'],['v','Повторить слова']]}
function direction(i){
 if(i===1)return translation()
 if(i===2||i===3)return openStudio(i===2?1:3)
 show(btn('ph31','← К тренировкам')+'<h2>'+links[i]+'</h2>'+modes[i].map(([k,t])=>'<button class="esChoice" data-kind="'+k+'">'+t+'<span>›</span></button>').join(''))
 $('ph31').onclick=home
 root.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>b.dataset.kind==='v'?(goto('vocab'),openVocabulary(3)):api.select(b.dataset.kind))
}
function home(){
 const n=dueReviewUnits()[0]||[...data.units].filter(k=>data.skills24?.[k]?.includes(0)).sort((a,b)=>data.skills24[b].filter(x=>!x).length-data.skills24[a].filter(x=>!x).length)[0]||selectedUnit()
 const d=records().find(r=>r.pending),count=size31()
 show('<article class="banner31">'+lexArt('pen','cat31')+'<section><b class="blue31">Лекс рекомендует</b><h2>'+esc(shortTitle[n-1])+'</h2><span class="muted">Unit '+n+' · '+count+' заданий · около '+Math.round(count*.7)+' мин</span></section>'+btn('start31','Начать →','primary')+'</article><h2>Виды практики</h2><section class="grid31">'+links.map((l,i)=>'<button data-hub="'+i+'">'+art(i)+'<strong>'+l+'</strong><span class="muted">'+subtitles[i]+'</span></button>').join('')+'</section>'+(d?'<h2>Продолжить</h2>'+btn('resume31',esc(d.title)+'<span>'+esc(d.result)+'　›</span>','resume31'):''))
 $('start31').onclick=()=>api.launch('units',unitName(n),[n],[],count)
 root.querySelectorAll('[data-hub]').forEach((b,i)=>b.onclick=()=>direction(i))
 if(d)$('resume31').onclick=d.open
}
function records(){
 const out=[]
 for(const a of [...(data.attempts26||[]),...(data.course31||[])]){
 const i=/^(theme|stage|block):/.test(a.key)?4:['weak','review','retry'].includes(a.key)?5:0
 out.push({date:a.date,i,title:a.ns.length===1?unitName(a.ns[0]):a.name,result:a.right+' из '+a.rows.length,body:a.name+' · '+a.pct+'%',open:()=>api.report(a,false)})
 }
 for(const d of data.pending31||[])out.push({date:d.date,i:0,pending:true,title:d.ns.length===1?unitName(d.ns[0]):d.name,result:d.done+' из '+d.ids.length,body:'Тренировка в процессе',open:()=>api.resume(d)})
 for(const tr of data.trans31||[])out.push({date:tr.date,i:1,pending:!tr.edits,title:tr.title,result:tr.edits?score(tr).replace(' без исправлений',''):'Черновик',body:tr.answer||source(tr),open:()=>translation(tr),tr})
 for(const a of data.studio?.history||[])out.push({date:a.date,i:a.title.startsWith('Перевод')?1:3,title:a.title,result:'Сохранено',body:[a.task,a.answer,a.reply].join('\n\n')})
 for(const a of data.read31||[])out.push({date:a.date,i:2,title:a.title,result:a.answer===a.correct?'Верно':'Повторить',body:[a.q,a.answer,'Верно — '+a.correct].join('\n')})
 return out.sort((a,b)=>b.date-a.date)
}
function history(){
 const list=records()
 show('<header class="filters31"><input class="field" placeholder="Найти тренировку" id="search31">'+select('kind31',['Все виды',...links,'Избранное','В процессе','Завершённые'])+select('range31',['Всё время','За 7 дней','За месяц'])+'</header><section class="history31"><section id="rows31"></section><section id="detail31"></section></section>',true)
 function draw(){
  const kind=+$('kind31').value,period=+$('range31').value,search=$('search31').value.toLowerCase()
  const rows=list.filter(a=>(!kind||kind<=6&&kind===a.i+1||kind===7&&a.tr?.fav||kind===8&&a.pending||kind===9&&!a.pending)&&(!period||a.date>Date.now()-(period===1?7:30)*864e5)&&a.title.toLowerCase().includes(search))
  let day=''
  $('rows31').innerHTML=rows.map((r,j)=>{
   const header=day===date(r.date)?'':'<h3>'+(localDay(new Date(r.date))===localDay()?'Сегодня':new Date(r.date).toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'}))+'</h3>'
   day=date(r.date)
   return header+'<button data-index="'+j+'">'+art(r.i)+'<section><b>'+esc(r.title)+'</b><small>'+links[r.i]+(r.pending?' · В процессе':'')+'</small></section><b>'+esc(r.result)+'</b></button>'
  }).join('')||'Пока нет тренировок'
  const bs=$('rows31').querySelectorAll('button'),detail=$('detail31')
  detail.hidden=!rows.length
  bs.forEach((b,i)=>b.onclick=()=>{
   bs.forEach(el=>el.classList.toggle('sel31',el===b))
   const a=rows[i]
   detail.innerHTML=lexArt('pen','cat31')+'<h2>'+esc(a.title)+'</h2><p>'+esc(a.tr?directions[a.tr.dir]:links[a.i])+'</p><article>'+esc(a.body)+'</article><h3>'+esc(a.tr?.edits?score(a.tr):a.result)+'</h3>'+(a.open?btn('detailGo',a.pending?'Продолжить →':'Открыть разбор →','primary'):'')+(a.tr?btn('fav31',a.tr.fav?'★ В избранном':'☆ В избранное')+(a.pending?'':btn('again31','Перевести заново')):'')
   if(a.open)$('detailGo').onclick=a.open
   if(a.tr){
    $('fav31').onclick=()=>{a.tr.fav=!a.tr.fav;persist();if(kind===7)draw();else b.click()}
    if(!a.pending)$('again31').onclick=()=>repeat(a.tr)
   }
  })
  bs[0]?.click()
 }
 $('search31').oninput=$('kind31').onchange=$('range31').onchange=draw;draw()
}
const directions=['Русский → Английский','Английский → Русский'],topics=['Семья','Повседневная жизнь','Путешествия','Работа','Архитектура и дизайн','Свободная тема'],sizes=['Короткий · 30–50 слов','Средний · 70–100 слов','Длинный · 120–150 слов']
const source=t=>t.dir?t.en:t.ru
const tokens=s=>s.toLowerCase().replace(/’/g,"'").match(/[a-z]+(?:'[a-z]+)*/g)||[]
function knowledge(){
 const units=[...new Set(data.units.filter(n=>Number.isInteger(n)&&n>=1&&n<=115))]
 const words=new Set(data.words.filter(w=>w.known??(w.interval>0)).flatMap(w=>tokens(w.en)))
 for(const a of [...(data.attempts26||[]),...(data.course31||[])])for(const r of a.rows)if(r.state===1&&units.includes(r.n)){
  const q=question31(r.n,r.id)
  if(q)tokens(q.sentence).forEach(w=>words.add(w))
 }
 for(const n of units){
  const u=allUnits[n-1]
  if(Object.keys(data.drafts?.[n]||{}).length)unit31(u).forEach((q,i)=>{
   const key='uq'+i
   const v=q.type==='choice'?data.choiceTexts?.[n]?.[key]:data.drafts[n][key]
   if(typeof v!=='string'||!v.trim())return
   if(matchesAnswer(v,q.sentence,q.alts)||(q.type==='fix'&&shortCorrection(q,v))||(q.type==='fill'&&matchesAnswer(q.pre+v+q.post,q.sentence,q.alts)))tokens(q.sentence).forEach(w=>words.add(w))
  })
  for(const item of u.items)tokens(item.correct).forEach(w=>words.add(w))
 }
 if(units.includes(1))tokens('I am is are you he she it we they not').forEach(w=>words.add(w))
 if(units.includes(2))tokens('yes no who where what how').forEach(w=>words.add(w))
 if(units.includes(60))tokens('my your our their his her its').forEach(w=>words.add(w))
 if(units.includes(65))tokens('a an').forEach(w=>words.add(w))
 for(const w of data.words)if(w.known===false)tokens(w.en).forEach(s=>words.delete(s))
 return {units,words}
}
// The completed unit IDs are the only source of grammar permissions.
function profile311(k){
 const ids=k.units
 const guard=ids.every(n=>[1,2,60,65,66,74,85,64].includes(n))
 const allowed=ids.map(n=>[n,allUnits[n-1].title])
 const scope=guard?'Только короткие самостоятельные предложения с am, is, are для профессии, описания и состояния. Вопросы только при наличии 2. Притяжательные формы только с 60. A/an только с 65. Другие глаголы, союзы и предлоги исключены.':'Используй только указанные пройденные конструкции. Не усложняй верный перевод.'
 return {grammar:allowed,scope,guard}
}
function expand311(s){
 return s.toLowerCase().replace(/[’‘]/g,"'").replace(/\bi'm\b/g,'i am').replace(/\b(we|you|they)'re\b/g,'$1 are').replace(/\b(he|she|it|who|where|how|what|here|that|there)'s\b/g,'$1 is').replace(/\b(are|is|was|were|do|does|did|have|has)n't\b/g,'$1 not').replace(/\s+/g,' ').trim()
}
const rules311=[
 [6,/\b(?:do|does) not\b/],[7,/(?:^|[.!?] )(?:what |where |when |why |how )?(?:do|does) \w+/],
 [13,/\b(?:was|were) (?:not )?\w+ing\b/],[26,/\bgoing to\b/],[34,/\bwould\b|'d like/],
 [42,/\b(?:too|either)\b/],[61,/\b(?:mine|yours|hers|ours|theirs)\b/],[63,/\b\w+sel(?:f|ves)\b/],
 [76,/\b(?:some|any)\b/],[97,/\bso\b/],[98,/\bwhen\b/],[105,/\b(?:before|after|during|while)\b/],
 [3,/\b(?:am|is|are) (?:not )?(?:now |still |currently )?[a-z]+ing\b/],
 [4,/\b(?:am|is|are) (?:i|he|she|it|they|you|we) (?:not )?\w+ing\b/],
 [9,/\b(?:have|has)(?: got)? (?:an?|some|any|no|my|our|two)\b|\b(?:i|you|we|they)'ve got\b/],
 [10,/\b(?:was|were)\b/],[11,/\b(?:went|saw|bought|came|took|found|made)\b/],
 [12,/\bdid\b/],[15,/\b(?:has|have|'ve) (?:been|done|seen|gone|just|already|never|lost|written|\w+ed)\b/],
 [27,/\b(?:will|shall|won't)\b|'ll\b/],[29,/\bmight\b/],[30,/\b(?:can|can't|could|couldn't)\b/],[31,/\bmust\b/],[32,/\bshould\b/],
 [37,/\bthere (?:is|are)\b/],[42,/\b(?:so|neither) (?:am|is|are|do|does|can|did|have|was|were)\b|\b(?:me too|me neither|i too)\b/],
 [60,/\b(?:my|his|her|your|our|their|its)\b/],[65,/\b(?:an|a)\b/],
 [69,/\bthe\b/],[74,/\b(?:this|that|these|those)\b/],[97,/\b(?:and|but|or|because)\b/],
 [99,/\bif\b/],[106,/\b(?:in|at|on) (?:the|my|our|your|an?)\b/],[109,/\b(?:near|behind|under|opposite|beside)\b/],[111,/\bwith\b/]
]
function outside311(s,k){
 const t=expand311(s)
 const denied=rules311.filter(([n,re])=>!k.units.includes(n)&&re.test(t)).map(([n])=>n)
 if(!k.units.includes(2)&&/(?:^|[.!?] )(?:where |who |how |what )?(?:am|is|are) [^.!?]*\?/.test(t))denied.push(2)
 if(!k.units.includes(5)&&/\b(?:i|you|we|they|she|he) (?:stand|stands|like|likes|work|works|live|lives|know|knows|want|wants)\b/.test(t))denied.push(5)
 return denied
}
// Pairs are kept together so the English reference and Russian prompt describe one scene.
function starter311(k,topic){
 const scenes=[],has=n=>k.units.includes(n)
 if(!has(1))return []
 function add(tags,title,en,ru){
  if(topic!==5&&!tags.includes(String(topic)))return
  const lines=en.split('|'),translations=ru.split('|')
  if(lines.length!==translations.length||lines.length<2)throw Error('Неверная пара предложений')
  const s=lines.join(' ')
  if((!has(66)&&/\b(sisters|twins|colleagues|parents)\b/i.test(s))||(!has(42)&&/\btoo\b/i.test(s)))return
  if(outside311(s,k).length||!tokens(s).every(w=>k.words.has(w)))return
  scenes.push({title,en:s,ru:translations.join(' '),units:k.units})
 }
 add('01','Сборы','I am ready.|You are ready.|We are ready!','Я готов.|Ты готов.|Мы готовы!')
 add('13','Конец рабочего дня','I am tired.|I am home now.|I am happy.','Я устал.|Теперь я дома.|Я счастлив.')
 add('2','Перед поездкой','We are early.|We are ready.','Мы пришли рано.|Мы готовы.')
 add('4','Новый проект','It is new.|It is small.|It is bright.','Он новый.|Он небольшой.|Он светлый.')
 add('12','Перед выходом','Are you ready?|No, I am not.|Are we late?|No, we are early.','Ты готов?|Нет, пока нет.|Мы опаздываем?|Нет, мы пришли рано.')
 add('12','Мы опоздали?','Are we late?|No, we are not.|We are early.','Мы опоздали?|Нет.|Мы пришли рано.')
 add('12','Можно отправляться?','Are you ready?|Yes, I am.|Is he ready?|Yes, he is.|We are ready!','Ты готов?|Да.|Он готов?|Да.|Мы готовы!')
 add('13','Удобное время','Are you busy?|No, I am not.|I am free now.','Ты занят?|Нет.|Сейчас я свободен.')
 add('13','Перерыв','Are you tired?|No, I am not.|I am hungry.','Ты устал?|Нет.|Я голоден.')
 add('1','Кофе','Is my coffee ready?|Yes, it is.|Is it hot?|No, it is warm.','Мой кофе готов?|Да.|Он горячий?|Нет, он тёплый.')
 add('12','Перед поездкой','My bag is ready.|My ticket is here.|I am ready.','Моя сумка собрана.|Мой билет здесь.|Я готов.')
 add('2','Наш поезд','Is our train here?|No, it is not.|Are we early?|No, our train is late.','Наш поезд здесь?|Нет.|Мы пришли рано?|Нет, наш поезд опаздывает.')
 add('2','Где мой билет?','Where is my ticket?|Is it here?|Yes, it is.|I am ready now.','Где мой билет?|Он здесь?|Да.|Теперь я готов.')
 add('2','Ранний рейс','Our plane is here.|Are you ready?|Yes, I am.','Наш самолёт здесь.|Ты готов?|Да.')
 add('03','Семейное дело','My mother is a doctor.|My father is a doctor.|I am a medical student.','Моя мама — врач.|Мой папа — врач.|Я студент-медик.')
 add('034','В семье архитекторов','My father is an architect.|My mother is an architect.|I am a student.|My dream is architecture.','Мой отец — архитектор.|Моя мама — архитектор.|Я студент.|Моя мечта — архитектура.')
 add('03','Наш учитель','Who is your teacher?|My mother is my teacher.|Is she strict?|Yes, she is.','Кто твой учитель?|Моя мама — моя учительница.|Она строгая?|Да.')
 add('0','Кто на фото?','Is she your mother?|No, she is my sister.|Is he your father?|No, he is my brother.','Она твоя мама?|Нет, это моя сестра.|Он твой папа?|Нет, это мой брат.')
 add('0','Сёстры','Are you sisters?|Yes, we are.|Are you twins?|No, we are not.','Вы сёстры?|Да.|Вы близнецы?|Нет.')
 add('0','Семейный ужин','Is dinner ready?|No, it is not.|Are you hungry?|Yes, I am.|My sister is hungry too.','Ужин готов?|Нет.|Ты голоден?|Да.|Моя сестра тоже голодна.')
 add('0','Пора ужинать','Is dinner ready?|Yes, it is.|Where is my sister?|She is here.|We are ready!','Ужин готов?|Да.|Где моя сестра?|Она здесь.|Мы готовы!')
 add('03','Знакомство','Is your sister a doctor?|No, she is a teacher.|Is your mother a doctor?|Yes, she is.','Твоя сестра врач?|Нет, она учительница.|Твоя мама врач?|Да.')
 add('0','Кто здесь?','Is my sister here?|No, she is not.|Is my mother here?|Yes, she is.','Моя сестра здесь?|Нет.|Моя мама здесь?|Да.')
 add('03','Семья врачей','My mother is a doctor.|My father is a doctor.|Is my sister a doctor?|No, she is a teacher.','Моя мама — врач.|Мой папа — врач.|Моя сестра тоже врач?|Нет, она учительница.')
 add('03','Выбор профессии','My father is an architect.|My mother is a designer.|I am a student.|My dream is architecture.','Мой папа — архитектор.|Моя мама — дизайнер.|Я студент.|Моя мечта — архитектура.')
 add('0','Кто она?','Who is she?|She is my sister.','Кто она?|Она моя сестра.')
 add('0','Узнаёшь?','Is she your mother?|No, she is my sister.','Она твоя мама?|Нет, это моя сестра.')
 add('12','Опоздание','Are we late?|No, we are early.|Is our train here?|No, it is not.|Is our train late?|Yes, it is.','Мы опоздали?|Нет, мы пришли рано.|Наш поезд здесь?|Нет.|Наш поезд опаздывает?|Да.')
 add('0','Семейная фотография','Who is she?|She is my sister.|Who is he?|He is my brother.','Кто она?|Она моя сестра.|Кто он?|Он мой брат.')
 add('0','Наши родители','Are your parents here?|My mother is here.|Where is your father?|He is late.','Твои родители здесь?|Моя мама здесь.|Где твой папа?|Он опаздывает.')
 add('013','Время для семьи','Is your mother busy today?|Yes, she is.|Is your father busy?|No, he is free today.','Твоя мама сегодня занята?|Да.|А твой папа занят?|Нет, он сегодня свободен.')
 for(const [who,ru,p,r] of [['sister','сестра','She','Она'],['mother','мама','She','Она'],['brother','брат','He','Он'],['father','папа','He','Он']]){
  const fem=p==='She',person=(fem?'Моя ':'Мой ')+ru,other=(fem?'Твоя ':'Твой ')+ru,subject=p.toLowerCase(),ready=fem?'готова':'готов',late=fem?'опоздала':'опоздал',tired=fem?'устала':'устал',busy=fem?'занята':'занят',free=fem?'свободна':'свободен'
  add('02','Все готовы?',`Is your ${who} ready?|No, ${subject} is not.|Are you ready?|Yes, I am.`,`${other} ${ready}?|Нет.|А ты готов?|Да.`)
  add('01','Ждём дома',`Where is my ${who}?|Is ${subject} here?|No, ${subject} is not.|${p} is late.`,`Где ${person.toLowerCase()}?|${r} здесь?|Нет.|${r} опаздывает.`)
  add('01','Знакомство',`Who is ${subject}?|${p} is my ${who}.|Is ${subject} a student?|Yes, ${subject} is.`,`Кто ${subject==='she'?'она':'он'}?|${r} ${person.toLowerCase()}.|${r} ${fem?'студентка':'студент'}?|Да.`)
  for(const [job,prof] of [['doctor','врач'],['teacher',fem?'учительница':'учитель'],['architect','архитектор'],['engineer','инженер'],['designer','дизайнер'],['driver','водитель'],['pilot','пилот']]){
   const j=(/^[aeiou]/.test(job)?'an ':'a ')+job,tags=['architect','engineer','designer'].includes(job)?'034':'03'
   add(tags,'Знакомство',`Who is ${subject}?|${p} is my ${who}.|Is ${subject} ${j}?|Yes, ${subject} is.`,`Кто ${fem?'она':'он'}?|${r} ${person.toLowerCase()}.|${r} ${prof}?|Да.`)
   add(tags,'Рабочий день',`My ${who} is ${j}.|${p} is busy today.|Is ${subject} free now?|No, ${subject} is not.`,`${person} — ${prof}.|${r} сегодня ${busy}.|${r} сейчас ${free}?|Нет.`)
   add(tags,'Рабочий день',`My ${who} is ${j}.|${p} is busy today.|${p} is tired now.`,`${person} — ${prof}.|${r} сегодня ${busy}.|Сейчас ${r.toLowerCase()} ${tired}.`)
   add(tags,'Кем работает '+person.toLowerCase()+'?',`Is your ${who} ${j}?|Yes, ${subject} is.|Are you ${j}?|No, I am a student.`,`${other} — ${prof}?|Да.|Ты ${prof}?|Нет, я студент.`)
   add(tags,'Знакомство',`Who is ${subject}?|${p} is my ${who}.|${p} is ${j}.`,`Кто ${fem?'она':'он'}?|${r} ${person.toLowerCase()}.|${r} ${prof}.`)
   add(tags,'Семейная профессия',`My ${who} is ${j}.|I am ${j}.|We are colleagues.`,`${person} — ${prof}.|Я ${job==='teacher'?'учитель':prof}.|Мы коллеги.`)
   if(job!=='teacher')add(tags,'На семейном фото',`Is ${subject} your teacher?|No, ${subject} is my ${who}.|Is ${subject} a teacher?|No, ${subject} is ${j}.`,`${r} твой учитель?|Нет, это ${person.toLowerCase()}.|${r} учитель?|Нет, ${r.toLowerCase()} ${prof}.`)

  }
 }
 for(const [en,ru] of [['room','комната'],['flat','квартира'],['house','дом'],['office','офис'],['school','школа']]){
  const f=ru.endsWith('а'),tr=(f?'Наша ':'Наш ')+ru,it=f?'Она':'Он'
  const tags=en==='office'?'134':'014'
  add(tags,tr,`Is your ${en} big?|No, it is small.|Is it dark?|No, it is bright.`,`Ваша ${ru} большая?|Нет, она маленькая.|${it} ${f?'тёмная':'тёмный'}?|Нет, ${it.toLowerCase()} ${f?'светлая':'светлый'}.`.replace('Ваша','Ваш'+(f?'а':'')).replace('большая',f?'большая':'большой').replace('она маленькая',f?'она маленькая':'он маленький'))
  add(tags,tr,`Our ${en} is small.|It is warm.|It is bright.`,`${tr} ${f?'маленькая':'маленький'}.|${it} ${f?'тёплая':'тёплый'}.|${it} ${f?'светлая':'светлый'}.`)
  add(tags,tr,`Our ${en} is new.|It is small.|It is bright.`,`${tr} ${f?'новая':'новый'}.|${it} ${f?'маленькая':'маленький'}.|${it} ${f?'светлая':'светлый'}.`)
 }
 return scenes
}
function pair311(story,k,size,topic,pool){
 const min=[30,70,120][size]
 const previous=(data.trans31||[]).filter(t=>t.topic===topic).map(t=>t.en)
 const unused=pool.filter(o=>!previous.includes(o.en))
 const choices=unused.length?unused:pool.filter(o=>pool.length===1||o.en!==previous[0])
 const hint=new Set(tokens(story.en||''))
 const rank=o=>(o.en===story.en?1000:0)+new Set(tokens(o.en).filter(w=>hint.has(w))).size+Math.min(min,tokens(o.en).length)/5
 const match=shuffleArray(choices).sort((a,b)=>rank(b)-rank(a))[0]
 return {...match,adapted:tokens(match.en).length<min,scene:true}
}
function reviewed311(t,r,k){
 const edits=normalizeEdits(t,r)
 if(t.dir||!edits.length)return edits
 let answer=t.answer
 for(const e of [...edits].reverse())answer=answer.slice(0,e.pos)+e.to+answer.slice(e.pos+e.from.length)
 if(profile311(k).guard&&t.scene){
  const familiar=new Set([...k.words,...tokens(expand311(t.en+' '+t.answer))])
  if(tokens(expand311(answer)).some(w=>!familiar.has(w))||outside311(answer,k).length)throw Error('Предложенная правка выходит за рамки задания. Черновик сохранён без оценки. Вариант по заданию — '+t.en)
 }
 const original=new Set(outside311(t.answer,k))
 const extra=outside311(answer,k).filter(n=>!original.has(n))
 if(extra.length||edits.some(e=>outside311(e.to,k).some(n=>!outside311(e.from,k).includes(n)))){
  throw Error('В подсказке Лекса встретилась непройденная тема. Ответ сохранён без оценки. Вариант по заданию — '+t.en)
 }
 return edits
}

function audit312(t,k){
 const en=expand311(t.en),lines=en.split(/[.!?]+/).map(x=>x.trim()).filter(Boolean)
 if(lines.length<2||new Set(lines).size!==lines.length||t.ru.split(/[.!?]+/).filter(x=>x.trim()).length<2)throw Error('Нужны разные связанные предложения в обеих версиях.')
 if(!k.units.includes(66)&&/\b(?:parents|brothers|sisters|friends|cats|dogs|books|teachers|doctors|students|rooms|houses|children|twins|colleagues)\b/.test(en))throw Error('Упрости множественное число.')
 if(profile311(k).guard){
  const basic=/^(?:(?:yes|no)[, ]+)?(?:(?:who |what |where |how )?(?:am|is|are) .+|.+ (?:am|is|are)(?: .*)?)$/
  if(!t.units.map(Number).includes(1)||lines.some(l=>!basic.test(l)||l.split(/\s+/).length>9||(l.match(/\b(?:am|is|are)\b/g)||[]).length!==1)||/\b(?:in|at|on|to|of|for|by|from|into|about|as|very much|like|likes|works|live|go|goes|have|has|do|does|did|get|want|want[s]|need|play|love|read|eat|drink|there|\w+ing)\b/.test(en))throw Error('Только простые фразы с am/is/are, по одной конструкции в каждом предложении.')
  if(!k.units.includes(2)&&(/[?]/.test(t.en+t.ru)||lines.some(l=>/^(?:who |what |where |how )?(am|is|are) /.test(l))))throw Error('Вопросы ещё не пройдены.')
 }
}
function checkStory(t,k){
 if(!t||!['title','en','ru'].every(p=>typeof t[p]==='string'&&t[p].trim()&&t[p].length<=2400)||!/[а-я]/i.test(t.ru)||!tokens(t.en).length||/[а-я]/i.test(t.en))throw Error('Лекс не вернул оба текста. Попробуй другую тему.')
 const unknown=tokens(expand311(t.en)).filter(w=>!k.words.has(w))
 if(unknown.length)throw Error('Замени незнакомые слова — '+[...new Set(unknown)].slice(0,12).join(', '))
 audit312(t,k)
 if(!Array.isArray(t.units)||!t.units.length)throw Error('Укажи применённые юниты.')
 const blocked=[...new Set([...t.units.map(Number).filter(n=>!k.units.includes(n)),...outside311(t.en,k)])]
 if(blocked.length)throw Error('Убери конструкции из юнитов '+blocked.join(', ')+'.')
}
function store(t){(data.trans31??=[]).unshift(t);persist();translation(t)}
function repeat(t){store({...t,date:Date.now(),edits:null,answer:'',summary:'',fav:false})}
function normalizeEdits(t,r){
 if(!Array.isArray(r.edits))throw Error('Не удалось получить разбор.')
 let end=0
 return r.edits.map(e=>{
  if(typeof e.from!=='string'||!e.from||typeof e.to!=='string'||typeof e.why!=='string'||!t.answer.includes(e.from)||t.answer.indexOf(e.from)!==t.answer.lastIndexOf(e.from))throw Error('Не удалось точно сопоставить правки. Черновик сохранён.')
  const pos=t.answer.indexOf(e.from)
  let {from,to}=e
  while(from.includes(' ')&&to.includes(' ')&&from.split(' ').at(-1)===to.split(' ').at(-1)){
   from=from.slice(0,from.lastIndexOf(' '));to=to.slice(0,to.lastIndexOf(' '))
  }
  let skip=0
  while(from.includes(' ')&&to.includes(' ')&&from.split(' ')[0]===to.split(' ')[0]){
   const len=from.indexOf(' ')+1;skip+=len;from=from.slice(len);to=to.slice(len)
  }
  return {why:e.why,from,to,pos:pos+skip}
 }).sort((a,b)=>a.pos-b.pos).map(e=>{
  if(e.pos<end)throw Error('Получены пересекающиеся исправления. Черновик сохранён.')
  end=e.pos+e.from.length;return e
 })
}
function score(t){
 const parts=t.answer.match(/[^.!?]+[.!?]*\s*/g)||[t.answer];let i=0,right=0
 for(const part of parts){if(!t.edits.some(e=>e.pos<i+part.length&&e.pos+e.from.length>i))right++;i+=part.length}
 return right+' из '+parts.length+' без исправлений'
}
function translation(t){
 const checked=!!t?.edits
 show('<header class="row31">'+btn('trBack','←')+'<h2>Перевод текстов</h2>'+(checked?'<label><input id="toggleEdits" type="checkbox" checked> Показать правки</label>':'')+btn('generate31','↻ Новый текст')+'</header><section class="filters31">'+select('dir31',directions,t?.dir)+select('topic31',topics,t?.topic)+select('length31',sizes,t?.size)+'</section><section class="texts31"><article><small>Оригинал</small><h2 id="story31"></h2><p id="src31"></p></article><article><small>Мой перевод</small><h2> </h2>'+(checked?'<div id="trAnswer"></div>':'<textarea id="trAnswer" maxlength="3000" spellcheck="false" placeholder="Напиши свой перевод…"></textarea>')+'</article></section><section class="banner31" id="answer31" role="status"></section><footer class="row31"><small id="save31"></small>'+btn('send31',checked?'Готово':t?'Проверить перевод →':'Создать текст →','primary')+'</footer>')
 const a=$('trAnswer'),status=$('answer31'),send=$('send31'),save=$('save31')
 const shownUnits=t?.scope311||knowledge().units
 const help311=document.createElement('details')
 help311.className='scope311'
 help311.innerHTML='<summary>'+ (t&&!t.scope311?'Ранее созданный текст · текущие юниты': 'Пройденные юниты')+' · '+(shownUnits.length?shownUnits.slice(0,8).join(', ')+(shownUnits.length>8?'…':''):'пока нет')+'</summary><ul>'+shownUnits.map(n=>'<li>'+esc(unitName(n))+'</li>').join('')+'</ul>'
 root.querySelector('.filters31').after(help311)
 $('trBack').onclick=home
 $('story31').textContent=t?.title||'Текст с Лексом'
 $('src31').textContent=t?source(t):'Выбери направление, тему и длину. Лекс использует пройденную грамматику и знакомые слова.'
 const note=msg=>{status.innerHTML=lexArt('pen','cat31')+'<section>'+esc(msg)+'</section>'}
 note(t?'Черновик сохраняется автоматически.':'Лекс составит связный текст по пройденным темам.')
 if(!t){
 const k=knowledge()
 const help=document.createElement('details')
 help.innerHTML='<summary>Словарь Лекса · '+k.words.size+' слов и форм</summary><p>Лекс использует слова из верных ответов, знакомые формы из пройденных юнитов и отметки «Знаю» в словаре. Чтобы исключить слово, сними отметку в словаре.</p><p>'+esc([...k.words].sort().join(', '))+'</p>'+btn('toWords31','Открыть словарь →')
 $('src31').after(help);$('toWords31').onclick=()=>goto('vocab')
 a.disabled=true;$('generate31').hidden=true;save.textContent='Доступно тем — '+data.units.length}
 if(t&&!checked){a.value=t.answer;send.disabled=!a.value.trim();a.oninput=()=>{t.answer=a.value;send.disabled=!a.value.trim();persist();save.textContent='✓ Черновик сохранён'}}
 if(checked){
  save.textContent='✓ Сохранено в истории'
  const explain=i=>{
   status.innerHTML='<div id="face31"></div><section><strong>'+score(t)+'</strong><p>'+esc(t.edits[i]?.why||t.summary||'Отлично!')+'</p></section>'+(t.edits.length>1?btn('next31',(i+1)+' / '+t.edits.length+' →'):'')
   $('face31').replaceChildren(lexUI.typing($('face31')).querySelector('svg'))
   if($('next31'))$('next31').onclick=()=>explain((i+1)%t.edits.length)
   a.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('focus31',j===i))
  }
  function mark(){
   const visible=$('toggleEdits').checked
   let end=0;a.replaceChildren()
   t.edits.forEach((e,i)=>{
    a.append(t.answer.slice(end,e.pos))
    if(visible){let b=document.createElement('button');b.innerHTML='<del>'+esc(e.from)+'</del> <ins>'+esc(e.to)+'</ins>';b.onclick=()=>explain(i);a.append(b);if(!data.prefs.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{opacity:0},{opacity:1}],{duration:280,delay:Math.min(i*130,800),fill:'backwards'})}
    else a.append(e.to)
    end=e.pos+e.from.length
   });a.append(t.answer.slice(end));explain(0)
  }
  $('toggleEdits').onchange=mark;mark()
 }
 let pending=false
 async function run(generate,confirmed=[]){
  if(pending)return
  const dir=+$('dir31').value,topic=+$('topic31').value,size=+$('length31').value
  if(!generate&&t&&(dir!==t.dir||topic!==t.topic||size!==t.size)){note('Параметры изменены. Нажми «Новый текст» или верни исходные настройки.');return}
  pending=true
  const controller=new AbortController()
  const lock=on=>{root.querySelectorAll('select,#generate31,#send31').forEach(b=>b.disabled=on);a.readOnly=on;if(!on&&t&&!checked)send.disabled=!a.value.trim()}
  lock(true)
  status.innerHTML='<div id="wait31"></div><strong>Лекс '+(generate?'составляет текст':'проверяет перевод')+'…</strong>'+btn('cancel31','Отменить')
  lexUI.typing($('wait31'))
  $('cancel31').onclick=()=>{controller.abort();note('Отменено.');lock(false);pending=false}
  try{
   if(generate){
    const k=knowledge()
    confirmed.forEach(w=>k.words.add(w))
    if(!k.units.length||k.words.size<4)throw Error('Пока мало материала. Заверши юнит и повтори слова в словаре.')
    const plan=profile311(k),pool=starter311(k,topic).filter(o=>{
     try{checkStory(o,k);return true}catch{return false}
    })
    const base312=new Set(tokens(expand311("I am is are he she you it we they not my your his her its our their yes no what who where how here there that a an I'm they're he's aren't isn't what's where's here's that's there's nina")))
    if(plan.guard&&!pool.length&&k.units.includes(1)&&!confirmed.length&&![...k.words].some(w=>!tokens(expand311(w)).every(x=>base312.has(x)))){
     const glossary={sister:'сестра',mother:'мама',brother:'брат',father:'папа',ready:'готов',late:'опоздавший',early:'рано',busy:'занят',free:'свободен',today:'сегодня',now:'сейчас',doctor:'врач',teacher:'учитель',student:'студент',architect:'архитектор',room:'комната',new:'новый',small:'маленький',bright:'светлый',here:'здесь',tired:'уставший',hungry:'голодный',train:'поезд',ticket:'билет',bag:'сумка'}
     const possible=new Set([...k.words,...Object.keys(glossary)])
     for(const w of data.words)if(w.known===false)tokens(w.en).forEach(x=>possible.delete(x))
     const missing=starter311({...k,words:possible},topic).map(o=>[...new Set(tokens(o.en).filter(w=>!k.words.has(w)))]).sort((a,b)=>a.length-b.length)[0]
     if(missing?.length){
      if(!k.units.includes(2))for(const word of ['ready','tired','now'])if(possible.has(word)&&!k.words.has(word)&&!missing.includes(word))missing.push(word)
      note('Для короткого текста пригодятся слова '+missing.map(w=>w+' — '+glossary[w]).join(', ')+'. Разрешить их только для этого задания?')
      status.querySelector('section').insertAdjacentHTML('beforeend','<br>'+btn('allow311','Знаю, создать текст'))
      $('allow311').onclick=()=>run(true,+$('topic31').value===topic?missing:[])
      return
     }
     throw Error('Отметь знакомые слова в словаре или выбери свободную тему.')
    }
    const scenes=['разговор об одном родственнике или семейном деле','одна бытовая ситуация','один этап поездки','один рабочий эпизод','один проект или комната','одна простая ситуация']
    const request={topic:topics[topic]+' — '+scenes[topic]+'. Один герой или два собеседника. Завязка, развитие и завершение. Каждая реплика продолжает предыдущую. Допустим короткий диалог. Без перечня фактов, смены темы и фраз ради длины. Заголовок точно отражает содержание.',size:sizes[size],grammar:plan.grammar,scope:plan.scope,words:shuffleArray([...k.words]).slice(0,500)}
    request.topic+=' Придумай новую связную сцену. Используй минимум два разных предложения. Сначала проверь смысл, эквивалентность обеих версий и все слова. Не смешивай профессии, квартиру и еду. Не повторяй прошлые сюжеты.'
    request.recent=(data.trans31||[]).filter(o=>o.topic===topic).slice(0,4).map(o=>String(o.en).slice(0,160))
    request.size+=' — ориентир. При нехватке слов достаточно 2–4 связанных коротких фраз.'
    if(plan.guard)request.scope+=k.units.includes(2)?' Короткий диалог или рассказ.':' Только утверждения или отрицания. Без вопросов даже в русском тексте.'
    let story,reason=''
    for(let i=0;i<2;i++){
     if(controller.signal.aborted)return
     if(i){
      request.rewrite='Перепиши обе версии с учётом замечания. '+reason
     }
     let candidate
     try{candidate=await lexUI.task('generate',request,controller.signal)}
     catch(e){
      if(controller.signal.aborted)return
      if(!/недостаточно изученных|неполный ответ|достигнут дневной лимит/i.test(e.message))throw e
      reason=e.message
      if(/лимит/i.test(reason))break
      continue
     }
     try{
      checkStory(candidate,k)
      if(request.recent.includes(candidate.en)||data.trans31?.some(o=>o.en===candidate.en))throw Error('Такой текст уже был.')
      story={...candidate,scene:plan.guard,adapted:tokens(candidate.en).length<[30,70,120][size]}
      break
     }catch(e){
      reason=e.message
      request.draft=String(candidate?.en||'').slice(0,650)
     }
    }
    if(controller.signal.aborted)return
    if(!story){
     if(!pool.length)throw Error(/лимит/i.test(reason)?reason:'Не получилось составить текст по изученному материалу. Попробуй свободную тему или отметь знакомые слова в словаре.')
     story=pair311({en:''},k,size,topic,pool)
     checkStory(story,k)
     story.reserve=true
    }
    const next={date:Date.now(),dir,topic,size,reserve:!!story.reserve,scene:!!story.scene,scope311:k.units,adapted:story.adapted,ru:story.ru,en:story.en,title:story.title,answer:''}
    if(status.isConnected)store(next);else{(data.trans31??=[]).unshift(next);persist()}
   }else{
    const k=knowledge()
    if(t.scope311)k.units=k.units.filter(n=>t.scope311.includes(n))
    const plan=profile311(k)
    const r=await lexUI.task('correct',{grammar:plan.grammar,scope:plan.scope,direction:directions[t.dir],original:source(t),reference:t.dir?t.ru:t.en,answer:t.answer},controller.signal)
    if(controller.signal.aborted)return
    if(t.answer!==a.value)throw Error('Текст изменился. Проверь обновлённый перевод.')
    t.edits=reviewed311(t,r,k);t.summary=String(r.summary||'');t.date=Date.now();persist()
    if(status.isConnected)translation(t)
   }
  }catch(e){if(!controller.signal.aborted&&status.isConnected)note(e.message)}
  finally{pending=false;if(status.isConnected)lock(false)}
 }
 $('generate31').onclick=()=>run(true)
 send.onclick=()=>checked?home():run(!t)
}
window.practiceIntro=home;window.history31=history
$('practiceReturn').onclick=home
home()
})()
