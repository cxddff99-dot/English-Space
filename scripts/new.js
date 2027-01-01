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
 root.innerHTML='<nav class="practice332-nav"><button type="button" class="esLink">'+(h?'← К тренировкам':'История')+'</button></nav><section class="hub31">'+content+'</section>'
 root.querySelector('.practice332-nav button').onclick=h?home:history
 if(activePage==='practice')window.scrollTo(0,0)
}
let mode332=0,grammar332='recommended',count332=null,textKind332=0,dir332=0,topic332=1,size332=1,exam332='stage:2',topicTest332=0,block332=0,studioTopic332=-1,chosen332=new Set(),find332=''
const field332=(id,label,options,value)=>'<label class="setupField332"><span>'+label+'</span><select class="field" id="'+id+'">'+options.map(([k,t])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'
const weak332=()=>routeUnits.filter(n=>{const a=data.skills24?.[n]||[];return a.at(-1)===0||a.length>=3&&a.filter(x=>!x).length>=2&&a.filter(Boolean).length/a.length<.8})
const blocks332=()=>learningStages.flatMap((s,si)=>s.blocks.map((b,i)=>({key:'block:'+si+':'+i,name:b[0],ns:b[1]})))
function home(){
 const due=dueReviewUnits(),weak=weak332(),recommended=due[0]||weak[0]||selectedUnit()
 const count=count332??(count332=size31()),blocks=blocks332()
 const d=records().find(r=>r.pending)
 let content='<div class="practice332-tabs" role="group" aria-label="Вид практики">'+['Грамматика','Тексты','Экзамены'].map((t,i)=>'<button type="button" data-mode332="'+i+'" aria-pressed="'+(mode332===i)+'">'+t+'</button>').join('')+'</div>'
 if(d)content+='<button type="button" id="resume332" class="resume332"><span><small>Продолжить</small><b>'+esc(d.title)+'</b></span><span>'+esc(d.result)+' ›</span></button>'
 let settings='',ns=[],key='units',name='',run
 if(mode332===0){
  settings=field332('grammar332','Темы',[['recommended','Рекомендовано · '+shortTitle[recommended-1]],['done','Все пройденные юниты'],['units','Выбрать юниты'],['block','По блокам'],['review','Темы, которые пора повторить'],['weak','Слабые темы']],grammar332)
  key=grammar332==='recommended'?'units':grammar332
  if(grammar332==='recommended'){ns=[recommended];name=unitName(recommended);settings+='<div class="practice332-note"><b>'+esc(shortTitle[recommended-1])+'</b><small>Unit '+recommended+' · '+(due.includes(recommended)?'Пора повторить':weak.includes(recommended)?'Стоит закрепить':'Рекомендовано по маршруту')+'</small></div>'}
  if(grammar332==='done'){ns=routeUnits.filter(n=>data.units.includes(n));name='Все пройденные юниты'}
  if(grammar332==='review'){ns=due;name='Повторение'}
  if(grammar332==='weak'){ns=weak;name='Слабые темы'}
  if(grammar332==='block'){const b=blocks[block332]||blocks[0];key=b.key;name=b.name;ns=b.ns;settings+=field332('block332','Блок',blocks.map((x,i)=>[i,x.name]),block332)}
  if(grammar332==='units'){ns=routeUnits.filter(n=>chosen332.has(n));name='Тренировка по юнитам';settings+='<div class="unitPick332"><input class="field" type="search" id="find332" placeholder="Найти юнит" aria-label="Найти юнит" value="'+esc(find332)+'"><div id="unitPick332"></div><small id="picked332"></small></div>'}
  settings+=field332('count332','Количество заданий',[15,16,17,18,19,20].map(n=>[n,n+' заданий']),count)
  if(grammar332!=='units'&&grammar332!=='recommended')settings+='<p class="muted">'+(ns.length?'Выбрано юнитов: '+ns.length:'Пока нет подходящих юнитов')+'</p>'
  run=()=>api.launch(key,name,grammar332==='units'?routeUnits.filter(n=>chosen332.has(n)):ns,[],count)
 }else if(mode332===1){
  settings=field332('textKind332','Вид тренировки',[[0,'Перевод текста'],[1,'Чтение с вопросами'],[2,'Письмо с Лексом']],textKind332)
  if(textKind332===0)settings+=field332('dir332','Направление перевода',directions.map((t,i)=>[i,t]),dir332)+'<div class="setupPair332">'+field332('topic332','Тема',topics.map((t,i)=>[i,t]),topic332)+field332('size332','Длина текста',sizes.map((t,i)=>[i,t]),size332)+'</div><p class="muted">Лекс учитывает пройденную грамматику и знакомые слова.</p>'
  else settings+=field332('studioTopic332','Тема',[[-1,'Рекомендовано по прогрессу'],...(window.studioOptions332?.()||[])],studioTopic332)+'<p class="muted">'+(textKind332===1?'Текст и вопросы по твоему уровню.':'Письменное задание с проверкой Лексом.')+'</p>'
  run=()=>textKind332===0?translation(undefined,{dir:dir332,topic:topic332,size:size332},true):openStudio(textKind332===1?1:3,studioTopic332)
 }else{
  settings=field332('exam332','Экзамен или тест',[['stage:2','Экзамен A1'],['stage:5','Экзамен A2'],['theme','Тематический тест']],exam332)
  if(exam332==='theme'){const b=practiceBlocks[topicTest332]||practiceBlocks[0];key='theme:'+topicTest332;name=b.title;ns=b.units;settings+=field332('topicTest332','Тема',practiceBlocks.map((x,i)=>[i,x.title]),topicTest332)}
  else{key=exam332;name=key==='stage:2'?'Экзамен A1':'Экзамен A2';ns=routePracticeNumbers(key)}
  settings+='<div class="practice332-note"><b>'+esc(name)+'</b><small>'+(exam332==='theme'?count+' заданий':ns.length+' заданий · для зачёта 85%')+'</small>'+(data.tests24?.[key]!=null?'<small>Лучший результат · '+data.tests24[key]+'%</small>':'')+'</div>'
  run=()=>api.launch(key,name,ns,[],count)
 }
 content+='<div class="setup332">'+settings+'<button type="button" class="primary start332" id="start332" '+(mode332!==1&&!ns.length?'disabled':'')+'>'+(mode332===1?'Начать с Лексом →':mode332===2?'Начать тест →':'Начать тренировку →')+'</button>'+(mode332===0?'<small class="estimate332">'+count+' заданий · около '+Math.round(count*.7)+' мин</small>':'')+'</div>'
 show(content)
 root.querySelectorAll('[data-mode332]').forEach(b=>b.onclick=()=>{mode332=+b.dataset.mode332;home()})
 if(d)$('resume332').onclick=d.open
 for(const [id,set] of Object.entries({grammar332:v=>grammar332=v,count332:v=>count332=+v,block332:v=>block332=+v,textKind332:v=>textKind332=+v,dir332:v=>dir332=+v,topic332:v=>topic332=+v,size332:v=>size332=+v,exam332:v=>exam332=v,topicTest332:v=>topicTest332=+v,studioTopic332:v=>studioTopic332=+v}))if($(id))$(id).onchange=e=>{set(e.target.value);home()}
 if($('find332')){
  const draw=()=>{const term=find332.trim().toLowerCase();$('unitPick332').innerHTML=routeUnits.filter(n=>!term||(/^\d+$/.test(term)?String(n).startsWith(term):(unitName(n)+' '+allUnits[n-1].title).toLowerCase().includes(term))).map(n=>'<label class="pickRow332"><input type="checkbox" value="'+n+'" '+(chosen332.has(n)?'checked':'')+'><span>'+esc(unitName(n))+(data.units.includes(n)?' <span class="blue31">✓</span>':'')+'</span></label>').join('')||'<p class="muted">Совпадений нет.</p>';update()}
  const update=()=>{$('picked332').textContent='Выбрано: '+chosen332.size;$('start332').disabled=!chosen332.size}
  $('find332').oninput=e=>{find332=e.target.value;draw()}
  $('unitPick332').onchange=e=>{if(e.target.type==='checkbox'){chosen332[e.target.checked?'add':'delete'](+e.target.value);update()}}
  draw()
 }
 $('start332').onclick=run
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
// Keep the 3.2.0 Worker contract. Rank the entire eligible pool before sampling.
const storyThemes321=[
 ['Семья','birthday dinner breakfast home house room kitchen garden photo love friend happy together visit help cook gift present party dog cat weekend school'],
 ['Дом Еда Одежда','morning evening night day week weekend breakfast lunch dinner shower bed walk read wash shop cook clean coffee tea buy sleep wake bus school park'],
 ['Путешествия','city street country beach river mountain park museum suitcase money price sea island camp beach town bridge market restaurant room summer winter walk'],
 ['Работа','computer laptop email phone desk meeting report message call write plan design customer order shop printer school hospital busy late morning lunch finish start'],
 ['Архитектура','architect designer room house home door window light garden drawing draw sketch art picture paint color colour furniture chair table sofa kitchen bedroom balcony park street']
].map(([categories,extra])=>({categories:categories.split(' '),extra:new Set(extra.split(' '))}))
function storySupport321(k,topic,recent){
 const personal=vocabulary32.makeMap()
 const available=k.support.map(en=>vocabulary32.dict.get(en)).filter(Boolean)
 const used=new Set(tokens(recent.join(' ')).map(vocabulary32.lemma))
 const likely=w=>!!personal.get(w.en)?.likely32
 function rank(theme){
  return available.filter(w=>theme.categories.includes(w.topic)||theme.extra.has(w.en))
   .map(w=>({en:w.en,score:(likely(w)?100:0)+(used.has(w.en)?0:35)+
     (theme.categories.includes(w.topic)?15:0)+(w.level==='A1'?6:w.level==='A2'?4:0)+Math.random()*12}))
   .sort((a,b)=>b.score-a.score)
 }
 if(storyThemes321[topic])return rank(storyThemes321[topic]).slice(0,36).map(w=>w.en)
 // A free topic may use several clusters. Alternate them to avoid frequency bias.
 const groups=shuffleArray(storyThemes321.map(rank)),out=new Set()
 for(let i=0;i<36&&out.size<36;i++)for(const g of groups)if(g[i]&&out.size<36)out.add(g[i].en)
 return [...out].sort((a,b)=>Number(personal.get(b)?.likely32===true)-Number(personal.get(a)?.likely32===true))
}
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
 const support=[]
 if(typeof vocabulary32!=='undefined'){
  const personal=vocabulary32.makeMap()
  for(const w of vocabulary32.list){
   const personalWord=personal.get(w.en)
   if(!words.has(w.en)&&personalWord?.known!==false&&(personalWord?.likely32||w.level==='A1'))support.push(w.en)
  }
 }
 return {units,words,support}
}
// This allowance belongs only to translation practice. Never merge it into data.units.
const helper323='a an the and but or because so in on at with for then also first finally'.split(' ')
const helperIds323=new Set([65,66,69,97,106,111])
const helperScope323='Вспомогательная грамматика разрешена с первого урока: артикли a, an, the; простые связки and, but, or, because, so (поэтому); предлоги in, on, at, with, for; слова then, also, first, finally; простое множественное число существительных. Это не разрешает другие времена, модальные глаголы, условные конструкции или сложные обороты.'
function profile311(k){
 const ids=k.units
 const guard=ids.every(n=>[1,2,60,65,66,74,85,64].includes(n))
 const allowed=ids.map(n=>[n,allUnits[n-1].title])
 const scope=helperScope323+' '+(guard?'Основной глагол только be в настоящем времени. Можно соединять описания и состояния. Притяжательные формы только с 60.':'Основные конструкции только из пройденных юнитов. Не усложняй верный перевод.')
 return {grammar:allowed,scope,guard}
}
const grammar323=plan=>({completed:plan.grammar,auxiliary:helper323.concat('simple noun plurals')})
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
 const denied=rules311.filter(([n,re])=>!helperIds323.has(n)&&!k.units.includes(n)&&re.test(t)).map(([n])=>n)
 if(!k.units.includes(2)&&/(?:^|[.!?] )(?:where |who |how |what )?(?:am|is|are) [^.!?]*\?/.test(t))denied.push(2)
 if(!k.units.includes(5)&&/\b(?:i|you|we|they|she|he) (?:stand|stands|like|likes|work|works|live|lives|know|knows|want|wants)\b/.test(t))denied.push(5)
 return denied
}
function reviewed311(t,r,k){
 const edits=normalizeEdits(t,r)
 if(t.dir||!edits.length)return edits
 let answer=t.answer
 for(const e of [...edits].reverse())answer=answer.slice(0,e.pos)+e.to+answer.slice(e.pos+e.from.length)
 if(profile311(k).guard&&(t.scene||t.newWords)){
  const familiar=new Set([...helper323,...k.words,...tokens(expand311(t.en+' '+t.answer))])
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
 if(profile311(k).guard){
  const basic=/\b(?:am|is|are)\b/
  if(!t.units.map(Number).includes(1)||lines.some(l=>!basic.test(l))||/\b(?:like|likes|works|live|go|goes|have|has|do|does|did|get|want|wants|need|play|love|read|eat|drink|there)\b/.test(en))throw Error('Для этой темы подходят только описания и состояния с am/is/are. Объединяй их простыми связками.')
  if(!k.units.includes(2)&&(/[?]/.test(t.en+t.ru)||lines.some(l=>/^(?:who |what |where |how )?(am|is|are) /.test(l))))throw Error('Вопросы ещё не пройдены.')
 }
}
const ranges313=[[30,50],[70,100],[120,150]]
const restricted322=[
 [60,'my your his her our their its'],[65,'a an'],[69,'the'],[74,'this that these those'],
 [97,'and but or because so'],[98,'when'],[99,'if'],[105,'before after during while'],
 [109,'near behind under opposite beside'],[111,'with'],[76,'some any'],[42,'too either'],
 [61,'mine yours hers ours theirs'],[10,'was were'],[27,'will shall'],[30,'can could'],
 [29,'might'],[31,'must'],[32,'should'],[34,'would'],[12,'did'],[11,'went saw bought came took found made']
]
function storyPlan322(k,plan,min,max){
 const has=n=>k.units.includes(n)
 const forbidden=new Set(restricted322.filter(([n])=>!helperIds323.has(n)&&!has(n)).flatMap(([,s])=>s.split(' ')))
 const avoid=[]
 if(!has(37))avoid.push('there is/are')
 if(!has(9))avoid.push('have/has для обладания')
 if(!has(26))avoid.push('going to')
 const scope=[plan.scope,'Цель — '+Math.round((min+max)/2)+' английских слов. Сначала молча придумай одну жизненную ситуацию: чего хочет герой, что неожиданно меняется, как герой реагирует и чем всё заканчивается. Концовка должна отвечать на начало. Затем вырази этот сюжет доступной грамматикой. Выбирай только детали, влияющие на происходящее. Не описывай каждое движение, не вводи случайные предметы в финале. Чередуй длину предложений и их начало, соединяй связанные мысли, не повторяй подряд Я / I. Вместо цепочки «я беру… я открываю… я ем…» покажи мотив или реакцию. Перечитай обе версии отдельно. Отредактируй русский как естественный рассказ без кальки, оставь одинаковый смысл и возможность перевода изученными средствами.',
 has(60)?'Для уже названных предметов можно использовать my, his, her, our.':'',
 has(3)?'Для действий сейчас подходит am/is/are + глагол с -ing.':'',
 has(5)?'Для привычек подходит Present Simple.':'',
 forbidden.size?'Не используй даже как связки: '+[...forbidden].join(', ')+'.':'',
 avoid.length?'Исключи: '+avoid.join('; ')+'.':'',
 'В units только номера из grammar.completed, не включай вспомогательную грамматику. Формы множественного числа знакомых существительных допустимы. В newWords дай перевод каждой формы вне words.'].filter(Boolean).join(' ')
 return {scope,allow:s=>!forbidden.has(s)&&!outside311(s,k).length}
}
// Regular noun plurals and verb forms for completed tenses.
function inflections322(k){
 const forms=new Map()
 if(typeof vocabulary32==='undefined')return forms
 const continuous=k.units.includes(3),simple=k.units.includes(5)
 for(const w of vocabulary32.list){
  const v=w.en
  if(w.tags.includes('n')&&/^[a-z]{2,}$/.test(v)&&!/(?:man|child|person|foot|tooth|mouse|sheep|fish|goose|deer|fe|lf|sis|ium|news|rice|water|milk|bread|advice|furniture|information|money|equipment|homework|music|traffic)$/.test(v)){
   const plural=/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+(/(s|x|z|ch|sh)$/.test(v)?'es':'s')
   if(!forms.has(plural))forms.set(plural,v)
  }
  if(!w.tags.includes('v')||/^(be|can|must|may|shall|will|should|would|could|might|ought)$/.test(v))continue
  if(simple)forms.set(v==='have'?'has':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+(/(s|x|z|ch|sh|go|do)$/.test(v)?'es':'s'),v)
  if(continuous){
   const stem=/ie$/.test(v)?v.slice(0,-2)+'y':/[^eoy]e$/.test(v)?v.slice(0,-1):/^[^aeiou]*[aeiou][bdgklmnprst]$/.test(v)||/^(begin|forget|prefer|admit)$/.test(v)?v+v.slice(-1):v
   forms.set(stem+'ing',v)
  }
 }
 return forms
}
function storyIssue322(reason){
 if(/недостаточно изученных/i.test(reason))return 'Лекс не смог подобрать сюжет в рамках изученных тем. Нажми «Создать текст» для другого сюжета.'
 if(/Убери конструкции/.test(reason))return 'Лекс использовал непройденную грамматику из юнитов '+reason.split('юнитов ')[1].split('.')[0]+'.'
 if(/newWords/.test(reason))return 'Не удалось получить перевод новых слов. '+reason.split('для ').at(-1)
 if(/Лимит новых форм/.test(reason))return 'В рассказе слишком много новых слов. '+reason.split('Сократи')[0]
 return 'Лекс не смог подготовить рассказ. '+reason
}
function checkStory(t,k,size){
 if(!t||!['title','en','ru'].every(p=>typeof t[p]==='string'&&t[p].trim()&&t[p].length<=2400)||!/[а-яё]/i.test(t.ru)||/[а-яё]/i.test(t.en))throw Error('Нужны русская и английская версии рассказа.')
 const count=tokens(t.en).length,[min,max]=ranges313[size]
 if(count<min||count>max)throw Error('В английском тексте '+count+' слов. Нужно от '+min+' до '+max+'.')
 if(/[?]/.test(t.en+t.ru)||/(^|\n)\s*[-–—]/.test(t.ru+'\n'+t.en))throw Error('Убери вопросы и диалоги. Нужен рассказ.')
 if(!Array.isArray(t.units)||!t.units.length)throw Error('Укажи применённые юниты.')
 if(!t.units.some(n=>k.units.includes(Number(n))))throw Error('В рассказе должна быть хотя бы одна пройденная основная тема.')
 const blocked=[...new Set([...t.units.map(Number).filter(n=>!k.units.includes(n)&&!helperIds323.has(n)),...outside311(t.en,k)])]
 if(blocked.length)throw Error('Убери конструкции из юнитов '+blocked.join(', ')+'.')
 audit312(t,k)
 const forms=inflections322(k)
 const excluded=new Set(data.words.filter(w=>w.known===false).map(w=>w.en.toLowerCase()))
 const unknown=[...new Set(tokens(expand311(t.en)).filter(w=>!helper323.includes(w)&&!k.words.has(w)&&(excluded.has(w)||!k.words.has(forms.get(w)))))]
 if(unknown.length>[5,8,12][size])throw Error('Лимит новых форм — '+[5,8,12][size]+'. Сократи список '+unknown.slice(0,20).join(', ')+'. Остальные замени знакомыми.')
 const glossary=Array.isArray(t.newWords)?t.newWords:[]
 return unknown.map(en=>{
  const entry=glossary.find(x=>typeof x?.en==='string'&&x.en.trim().toLowerCase().replace(/’/g,"'")===en)
  const local=typeof vocabulary32!=='undefined'&&(vocabulary32.dict.get(en)||vocabulary32.dict.get(forms.get(en)))
  const fallback=local?.ru||(typeof lex28!=='undefined'&&Object.hasOwn(lex28,en)?lex28[en][0]:'')
  const ru=(typeof entry?.ru==='string'?entry.ru.trim():'')||String(fallback||'').split(';').slice(0,2).map(s=>s.trim()).join('; ').slice(0,100)
  if(!/[а-яё]/i.test(ru)||ru.length>100||/[<>]/.test(ru))throw Error('В newWords нужны переводы для '+unknown.join(', ')+'.')
  return {en,ru}
 })
}
function showWords313(t){
 if(!Array.isArray(t?.newWords)||!t.newWords.length)return
 const box=document.createElement('details')
 box.className='words313'
 const title=document.createElement('summary')
 title.textContent='Новые слова · '+t.newWords.length
 box.append(title)
 for(const {en,ru} of t.newWords){
  const row=document.createElement('div'),word=document.createElement('b'),meaning=document.createElement('span'),add=document.createElement('button')
  word.textContent=en;meaning.textContent=ru;add.type='button'
  function sync(){
   const exists=typeof vocabulary32!=='undefined'&&typeof vocabulary32.hasStoryWord==='function'?vocabulary32.hasStoryWord(en):data.words.some(w=>w.en.toLowerCase().trim()===en)
   add.disabled=exists;add.textContent=exists?'✓':'+'
   add.title=exists?'В словаре':'Добавить в словарь'
   add.setAttribute('aria-label',add.title+' — '+en)
   return exists
  }
  sync()
  add.onclick=()=>{
   if(sync())return
   if(typeof vocabulary32!=='undefined'&&typeof vocabulary32.importStory==='function')vocabulary32.importStory({newWords:[{en,ru}]},true)
   else{
    let id=Date.now();while(data.words.some(w=>w.id===id))id++
    data.words.push({id,en,ru,custom:true,added31:Date.now(),seen:0,due:0,interval:0})
   }
   persist();sync();renderStats();renderHome();window.refreshVocabulary?.()
  }
  row.append(word,meaning,add);box.append(row)
 }
 $('src31').after(box)
}
function autoStory332(t){return typeof vocabulary32!=='undefined'&&typeof vocabulary32.importStory==='function'?vocabulary32.importStory(t):0}
function store(t){(data.trans31??=[]).unshift(t);const added=autoStory332(t);persist();if(added){renderStats();renderHome()}translation(t)}
function repeat(t){store({...t,date:Date.now(),edits:null,answer:'',summary:'',fav:false})}
function formatKey332(s){
 return String(s??'').normalize('NFC').replace(/\.(?=\s*\p{L})/gu,' ').replace(/[\s\u00a0\u202f]+/g,' ').replace(/\s*([.,!?;:])\s*/g,'$1').trim().replace(/\.+$/,'').trim()
}
function cosmetic332(e){
 return typeof e?.from==='string'&&typeof e?.to==='string'&&formatKey332(e.from)===formatKey332(e.to)
}
function realEdits332(edits){return (edits||[]).filter(e=>!cosmetic332(e))}
function summary332(t,edits=realEdits332(t.edits)){
 return !edits.length&&t.edits?.length?'Перевод принят. Незначительное оформление не влияет на результат.':t.summary||'Отлично!'
}
function normalizeEdits(t,r){
 if(!Array.isArray(r.edits))throw Error('Не удалось получить разбор.')
 let end=0
 return realEdits332(r.edits).map(e=>{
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
 }).filter(e=>!cosmetic332(e)).sort((a,b)=>a.pos-b.pos).map(e=>{
  if(e.pos<end)throw Error('Получены пересекающиеся исправления. Черновик сохранён.')
  end=e.pos+e.from.length;return e
 })
}
function score(t){
 const parts=t.answer.match(/[^.!?]+[.!?]*\s*/g)||[t.answer];let i=0,right=0
 for(const part of parts){if(!realEdits332(t.edits).some(e=>e.pos<i+part.length&&e.pos+e.from.length>i))right++;i+=part.length}
 return right+' из '+parts.length+' без исправлений'
}
function translation(t,initial={},autostart=false){
 const checked=!!t?.edits
 show('<header class="row31">'+btn('trBack','←')+'<h2>Перевод текстов</h2>'+(checked?'<label><input id="toggleEdits" type="checkbox" checked> Показать правки</label>':'')+btn('generate31','↻ Новый текст')+'</header><section class="filters31">'+select('dir31',directions,t?.dir??initial.dir)+select('topic31',topics,t?.topic??initial.topic)+select('length31',sizes,t?.size??initial.size)+'</section><section class="texts31"><article><small>Оригинал</small><h2 id="story31"></h2><p id="src31"></p></article><article><small>Мой перевод</small><h2> </h2>'+(checked?'<div id="trAnswer"></div>':'<textarea id="trAnswer" maxlength="3000" spellcheck="false" placeholder="Напиши свой перевод…"></textarea>')+'</article></section><section class="banner31" id="answer31" role="status"></section><footer class="row31"><small id="save31"></small>'+btn('send31',checked?'Готово':t?'Проверить перевод →':'Создать текст →','primary')+'</footer>')
 const a=$('trAnswer'),status=$('answer31'),send=$('send31'),save=$('save31')
 const shownUnits=t?.scope311||knowledge().units
 const help311=document.createElement('details')
 help311.className='scope311'
 help311.innerHTML='<summary>'+ (t&&!t.scope311?'Ранее созданный текст · текущие юниты': 'Пройденные юниты')+' · '+(shownUnits.length?shownUnits.slice(0,8).join(', ')+(shownUnits.length>8?'…':''):'пока нет')+'</summary><ul>'+shownUnits.map(n=>'<li>'+esc(unitName(n))+'</li>').join('')+'</ul>'
 root.querySelector('.filters31').after(help311)
 $('trBack').onclick=home
 $('story31').textContent=t?.title||'Текст с Лексом'
 $('src31').textContent=t?source(t):'Выбери направление, тему и длину. Лекс использует пройденную грамматику. Под рассказом появится перевод новых слов.'
 showWords313(t)
 const note=msg=>{status.innerHTML=lexArt('pen','cat31')+'<section>'+esc(msg)+'</section>'}
 note(t?'Черновик сохраняется автоматически.':'Лекс составит связный текст по пройденным темам.')
 if(!t){
 const k=knowledge()
 const help=document.createElement('details')
 help.innerHTML='<summary>Словарь Лекса · '+k.words.size+' слов и форм</summary><p>Артикли, простые связки, базовые предлоги и множественное число доступны с первого урока. Это не меняет прогресс курса. Лекс использует слова из верных ответов, знакомые формы из пройденных юнитов и отметки «Знаю» в словаре. Лекс может добавить до 5, 8 или 12 новых слов с переводом в зависимости от длины текста. Среди них могут быть слова A1 и слова со статусом «Вероятно знаю».</p><p>'+esc([...k.words].sort().join(', '))+'</p>'+btn('toWords31','Открыть словарь →')
 $('src31').after(help);$('toWords31').onclick=()=>goto('vocab')
 a.disabled=true;$('generate31').hidden=true;save.textContent='Доступно тем — '+data.units.length}
 if(t&&!checked){a.value=t.answer;send.disabled=!a.value.trim();a.oninput=()=>{t.answer=a.value;send.disabled=!a.value.trim();persist();save.textContent='✓ Черновик сохранён'}}
 if(checked){
  const edits=realEdits332(t.edits)
  save.textContent='✓ Сохранено в истории'
  const explain=i=>{
   status.innerHTML='<div id="face31"></div><section><strong>'+score(t)+'</strong><p>'+esc(edits[i]?.why||summary332(t,edits))+'</p></section>'+(edits.length>1?btn('next31',(i+1)+' / '+edits.length+' →'):'')
   $('face31').replaceChildren(lexUI.typing($('face31')).querySelector('svg'))
   if($('next31'))$('next31').onclick=()=>explain((i+1)%edits.length)
   a.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('focus31',j===i))
  }
  function mark(){
   const visible=$('toggleEdits').checked
   let end=0;a.replaceChildren()
   edits.forEach((e,i)=>{
    a.append(t.answer.slice(end,e.pos))
    if(visible){let b=document.createElement('button');b.innerHTML='<del>'+esc(e.from)+'</del> <ins>'+esc(e.to)+'</ins>';b.onclick=()=>explain(i);a.append(b);if(!data.prefs.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{opacity:0},{opacity:1}],{duration:280,delay:Math.min(i*130,800),fill:'backwards'})}
    else a.append(e.to)
    end=e.pos+e.from.length
   });a.append(t.answer.slice(end));explain(0)
  }
  $('toggleEdits').onchange=mark;mark()
 }
 let pending=false
 async function run(generate){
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
    if(!k.units.length||k.words.size<4)throw Error('Пока мало материала. Заверши юнит и повтори слова в словаре.')
    const plan=profile311(k),[min,max]=ranges313[size]
    const style=storyPlan322(k,plan,min,max)
    const request={newLimit:[5,8,12][size],topic:topics[topic],size:min+'–'+max+' английских слов',grammar:grammar323(plan),scope:style.scope,words:[...new Set([...helper323,...[...k.words].filter(style.allow).sort((a,b)=>a.length-b.length).slice(0,850)])],recent:(data.trans31||[]).filter(o=>o.topic===topic).slice(0,4).map(o=>String(o.en).slice(0,160))}
    // The existing Worker counts exact forms. Include licensed inflections explicitly.
    const extraForms=[...inflections322(k)].filter(([s,v])=>k.words.has(v)&&!k.words.has(s)&&style.allow(s)).map(([s])=>s)
    const excluded=new Set(data.words.filter(w=>w.known===false).map(w=>w.en.toLowerCase()))
    request.words.push(...extraForms.filter(s=>!excluded.has(s)&&Object.hasOwn(lex28,s)).slice(0,200))
    request.support=storySupport321(k,topic,request.recent).filter(s=>style.allow(s)&&!request.words.includes(s))
    while(request.words.length&&JSON.stringify(request).length>13000)request.words.splice(-50)
    let story,reason=''
    for(let i=0;i<2;i++){
     if(controller.signal.aborted)return
     if(i){
      request.rewrite='Сохрани тему и объём. Исправь обе версии. '+reason
      if(!request.draft)request.rewrite='Выбери более простую сцену на ту же тему. Свяжи причину и результат, используя простые союзы. Сохрани объём.'
      else request.rewrite+=' По возможности меняй только проблемные предложения.'
      while(request.words.length&&JSON.stringify(request).length>14800)request.words.splice(-40)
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
      const newWords=checkStory(candidate,k,size)
      if(request.recent.includes(candidate.en)||data.trans31?.some(o=>o.en===candidate.en))throw Error('Такой текст уже был.')
      story={...candidate,newWords}
      break
     }catch(e){
      reason=e.message
      const problems=outside311(String(candidate?.en||''),k)
      const avoid=restricted322.filter(([n])=>problems.includes(n)).map(([,s])=>s).join(', ')
      if(avoid)reason+=' Исключи '+avoid+'.'
      request.draft=String(candidate?.en||'').slice(0,650)
     }
    }
    if(controller.signal.aborted)return
    if(!story)throw Error(/достигнут дневной лимит/i.test(reason)?reason:storyIssue322(reason))
    const next={date:Date.now(),dir,topic,size,scope311:k.units,newWords:story.newWords,ru:story.ru,en:story.en,title:story.title,answer:''}
    if(status.isConnected)store(next);else{(data.trans31??=[]).unshift(next);const added=autoStory332(next);persist();if(added){renderStats();renderHome()}}
   }else{
    const k=knowledge()
    if(t.scope311)k.units=k.units.filter(n=>t.scope311.includes(n))
    const plan=profile311(k)
    const r=await lexUI.task('correct',{grammar:grammar323(plan),scope:plan.scope+' Оцени только грамматику, лексику и смысл. Не исправляй несколько пробелов, пробелы вокруг знаков и отсутствующую точку в конце предложения. Не меняй корректные варианты ради стиля.',direction:directions[t.dir],original:source(t),reference:t.dir?t.ru:t.en,answer:t.answer},controller.signal)
    if(controller.signal.aborted)return
    if(t.answer!==a.value)throw Error('Текст изменился. Проверь обновлённый перевод.')
    t.edits=reviewed311(t,r,k);t.summary=!t.edits.length&&r.edits?.length?'Перевод принят. Незначительное оформление не влияет на результат.':String(r.summary||'');t.date=Date.now()
    if(!t.dir&&!t.edits.length&&typeof vocabulary32!=='undefined'){
     const idx=vocabulary32.makeMap()
     for(const en of new Set(tokens(expand311(t.answer)))){
      const w=idx.get(en)
      if(!w?.likely32)continue
      const examples=w.evidence32??=[]
      if(!examples.includes(t.en))examples.push(t.en)
      if(examples.length>=2){vocabulary32.put(w,'','yes',idx);delete w.evidence32}
     }
    }
    persist()
    if(status.isConnected)translation(t)
   }
  }catch(e){if(!controller.signal.aborted&&status.isConnected)note(e.message)}
  finally{pending=false;if(status.isConnected)lock(false)}
 }
 $('generate31').onclick=()=>run(true)
 send.onclick=()=>checked?home():run(!t)
 if(autostart&&!t)run(true)
}
window.practiceIntro=home;window.history31=history
$('practiceReturn').onclick=home
home()
})()
