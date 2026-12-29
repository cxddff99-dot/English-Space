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
 const units=[...new Set(data.units)]
 const words=new Set(data.words.filter(w=>w.known??(w.interval>0)).flatMap(w=>tokens(w.en)))
 for(const a of [...(data.attempts26||[]),...(data.course31||[])])for(const r of a.rows)if(r.state===1&&units.includes(r.n)){
  const q=question31(r.n,r.id)
  if(q)tokens(q.sentence).forEach(w=>words.add(w))
 }
 for(const n of units){
  const u=allUnits[n-1]
  for(const item of u.items)tokens(item.correct).forEach(w=>words.add(w))
 }
 if(units.includes(1))tokens('I am is are you he she it we they not').forEach(w=>words.add(w))
 if(units.includes(60))tokens('my your our their his her its').forEach(w=>words.add(w))
 if(units.includes(65))tokens('a an').forEach(w=>words.add(w))
 for(const w of data.words)if(w.known===false)tokens(w.en).forEach(s=>words.delete(s))
 return {units,words}
}
function checkStory(t,k){
 if(!t||!['title','en','ru'].every(p=>typeof t[p]==='string'&&t[p].trim()&&t[p].length<=2400)||!/[а-я]/i.test(t.ru)||!tokens(t.en).length||/[а-я]/i.test(t.en))throw Error('Лекс не вернул оба текста. Попробуй другую тему.')
 const unknown=tokens(t.en).filter(w=>!k.words.has(w)),bad=[[3,/\b(am|is|are) \w+ing\b/i],[10,/\b(was|were)\b/i],[27,/\b(will|shall)\b/i],[30,/\b(can|could)\b/i],[65,/\b(an|a)\b/i],[60,/\b(my|his|her|your|our|their)\b/i],[15,/\b(has|have) (been|done|seen|gone|just|already)\b/i],[11,/\b(went|saw|bought|came|did)\b/i]]
 if(unknown.length||!Array.isArray(t.units)||!t.units.length||t.units.some(n=>!k.units.includes(+n))||bad.some(([n,re])=>!k.units.includes(n)&&re.test(t.en)))throw Error('Текст вышел за пределы изученного. Попробуй более короткий текст или свободную тему.')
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
 $('trBack').onclick=home
 $('story31').textContent=t?.title||'Текст с Лексом'
 $('src31').textContent=t?source(t):'Выбери направление, тему и длину. Лекс использует пройденную грамматику и знакомые слова.'
 const note=msg=>{status.innerHTML=lexArt('pen','cat31')+'<section>'+esc(msg)+'</section>'}
 note(t?'Черновик сохраняется автоматически. Проверка — 1 запрос к Лексу.':'Создание текста — 1 запрос к Лексу. Если слов пока мало, начни с короткого текста.')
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
    if(!k.units.length||k.words.size<8)throw Error('Пока мало материала. Заверши юнит и повтори слова в словаре.')
    const story=await lexUI.task('generate',{topic:topics[topic],size:sizes[size],grammar:k.units.map(n=>[n,allUnits[n-1].title]),words:shuffleArray([...k.words]).slice(0,600)},controller.signal)
    if(controller.signal.aborted)return
    checkStory(story,k)
    const next={date:Date.now(),dir,topic,size,ru:story.ru,en:story.en,title:story.title,answer:''}
    if(status.isConnected)store(next);else{(data.trans31??=[]).unshift(next);persist()}
   }else{
    const r=await lexUI.task('correct',{direction:directions[t.dir],original:source(t),reference:t.dir?t.ru:t.en,answer:t.answer},controller.signal)
    if(controller.signal.aborted)return
    if(t.answer!==a.value)throw Error('Текст изменился. Проверь обновлённый перевод.')
    t.edits=normalizeEdits(t,r);t.summary=String(r.summary||'');t.date=Date.now();persist()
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
