(()=>{
 const groups=[
 ['Грамматика',['units','По юнитам'],['blocks','По блокам'],['done','По пройденному']],
 ['Проверка знаний',['themes','Тематические тесты'],['stage:2','Экзамен A1'],['stage:5','Экзамен A2']],
 ['Закрепление',['review','Повторение'],['weak','Слабые темы']],
 ['Другие навыки',['s1','Чтение'],['s2','Перевод'],['s3','Письмо']],
 ['История',['log','История попыток'],['s4','Письменные работы']]]
 const labels=Object.fromEntries(groups.flatMap(g=>g.slice(1)))
 const picker=$('picker'),root=$('report'),menu=$('directions'),page=$('page-practice')
 const log=()=>data.attempts26||[]
 const phone=()=>document.documentElement.classList.contains('phone')
 const plural=(n,a,b,c)=>n%100>=11&&n%100<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c
 const units=n=>n+' '+plural(n,'юнит','юнита','юнитов')
 const errors=n=>n+' '+plural(n,'ошибка','ошибки','ошибок')
 const link=(text,id)=>'<button type="button" class="plink" id="'+id+'">'+text+'</button>'
 const title=n=>'Unit '+n+' · '+esc(shortTitle[n-1])
 const tab=(v)=>{page.classList.remove("intro");$("practiceReturn").hidden=v!=="pHome";for(const id of ['pHome','session26','report'])$(id).hidden=v!==id;window.scrollTo(0,0)}
 let current='units',selected=new Set(),session=null,lastReport=null,activeKey='',timer=0
 const blockKeys=learningStages.flatMap((s,si)=>s.blocks.map((b,i)=>['block:'+si+':'+i,b[0],b[1]]))
 const plans=[...blockKeys,...practiceBlocks.map((b,i)=>['theme:'+i,b.title,b.units]),...learningStages.map((s,i)=>['stage:'+i,labels['stage:'+i]||'Тест · '+s.name.split(' · ')[1],routePracticeNumbers('stage:'+i)])]
 function mark(key){
  activeKey=key;menu.querySelectorAll('button[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===key)))
 }
 function studio(m){
  tab('pHome');$('practiceReturn').hidden=false;$('pHome').classList.add('picked');picker.hidden=true;mark('s'+m)
  $('studio').scrollTop=0

 }
 function home(){
  tab('pHome');$('pHome').classList.remove('picked');$('studio').hidden=true;picker.hidden=false
  if(activeKey.startsWith('s')||current==='log')select('units',false)
  else select(current,false)
 }
 function route(key){
  if(key==='review')return select(key)
  const plan=plans.find(x=>x[0]===key)
  launch(key,plan?.[1]||'Повторение пройденного',routePracticeNumbers(key))
 }
 window.practice26={route,studio,select,home,launch,report,
 fix(rows){
  const pool=shuffleArray([...new Map(rows.map(r=>[r.id,r])).values()].map(question).filter(Boolean))
  const ns=[...new Set(pool.map(q=>q.unit))]
  const count=size31()
  const qs=pool.slice(0,count)
  if(qs.length<count){
   const used=new Set(qs.map(q=>q.id))
   const others=shuffleArray(ns.flatMap(n=>questionsForUnit(allUnits[n-1])).filter(q=>!used.has(q.id)))
   qs.push(...others.slice(0,count-qs.length))
  }
  start('retry','Работа над ошибками',[...new Set(qs.map(q=>q.unit))],shuffleArray(qs))
 },
 resume(d){
  const qs=d.ids.map(([n,id],i)=>{const q=question31(n,id);if(d.words?.[i])q.words=d.words[i];return q})
  start(d.key,d.name,d.ns,qs);session.uid=d.uid
  qs.forEach((q,i)=>fields(i).forEach((el,j)=>{
   if(el.type==='radio')el.checked=q.options[j]===d.values[i][0]
   else el.value=d.values[i][j]||''
  }));progress();saveDraft()
 },quick(minutes,units){
  launch('quick','Занятие с Лексом · '+minutes+' мин',units,[],minutes)
 }}
 menu.innerHTML='<h2>Направления</h2>'+groups.map(([h,...rows])=>'<section><h3>'+h+'</h3>'+rows.map(([k,v])=>'<button data-kind="'+k+'">'+v+'</button>').join('')+'</section>').join('')
 menu.onclick=e=>{const b=e.target.closest('[data-kind]');if(!b)return;const k=b.dataset.kind;if(/^s\d/.test(k))openStudio(+k[1]);else select(k)}
 function select(key,picked=true){
  current=key;tab('pHome');mark(key);$('studio').hidden=true;picker.hidden=false
  $('pHome').classList.toggle('picked',picked)
  picker.innerHTML=link('‹ Направления','dirBack')+'<h2>'+(key==='units'?'Практика по юнитам':labels[key])+'</h2><div id="pList"></div><div id="pBottom"></div>'
  $('dirBack').onclick=()=>window.practiceIntro()
  const list=$('pList'),bottom=$('pBottom')
  if(key==='log'){
   list.innerHTML=log().map((h,i)=>'<button class="pRow" data-log="'+i+'"><span>'+esc(h.name)+'<small>'+esc(new Date(h.date).toLocaleString('ru-RU'))+'</small></span><b>'+h.right+' / '+h.rows.length+' · '+h.pct+'% ›</b></button>').join('')||'<p>Здесь появятся проверки, выполненные в версии 2.6.</p>'
   list.onclick=e=>{const b=e.target.closest('[data-log]');if(b)report(log()[+b.dataset.log],false)}
   return
  }
  if(key==='blocks'||key==='themes'){
   const prefix=key==='blocks'?'block:':'theme:'
   list.innerHTML=plans.filter(x=>x[0].startsWith(prefix)).map(([k,t,ns])=>'<button class="pRow" data-plan="'+k+'"><span>'+esc(t)+'<small>'+units(ns.length)+'</small></span>›</button>').join('')
   list.onclick=e=>{const b=e.target.closest('[data-plan]');if(b){const plan=plans.find(x=>x[0]===b.dataset.plan);launch(...plan)}}
   return
  }
  if(key.startsWith('stage:')){
   const ns=routePracticeNumbers(key)
   list.innerHTML='<p>'+ns.length+' заданий · по одному на каждый юнит</p><p>Для зачёта нужно '+Math.ceil(ns.length*.85)+' верных ответов из '+ns.length+' (85%).</p>'+(data.tests24?.[key]!=null?'<p>Лучший результат · '+data.tests24[key]+'%</p>':'')+'<h3>Темы экзамена</h3>'+blocks24.filter(b=>ns.includes(b[1][0])).map(b=>'<div class="pRow">'+esc(b[0])+'<span>'+b[1].length+'</span></div>').join('')
   bottom.innerHTML='<button class="primary" id="begin26">Начать экзамен →</button>';$('begin26').onclick=()=>route(key);return
  }
  let ns=routeUnits.slice(),choice=selected
  const scores=n=>data.skills24?.[n]||[]
  const weak=n=>{const a=scores(n);return a.length>=3&&a.filter(x=>!x).length>=2&&a.filter(Boolean).length/a.length<.8}
  if(key==='weak'){
   ns=ns.filter(n=>weak(n)||scores(n).at(-1)===0).sort((a,b)=>Number(weak(b))-Number(weak(a)))
  }
  if(key==='done')ns=ns.filter(n=>data.units.includes(n))
  if(key==='review')ns=dueReviewUnits()
  if(key!=='units')choice=new Set(ns)
  const desc={units:'Выбери одну или несколько тем.',done:'Отмечены все пройденные юниты.',review:'Для следующего повторения нужно 85% по каждому юниту.',weak:'Сначала темы с повторяющимися ошибками. Единичный промах — повод проверить тему.'}
  list.innerHTML='<p class="muted">'+desc[key]+'</p>'+(ns.length?'<input id="find26" class="field" placeholder="Найти юнит" aria-label="Найти юнит"><div id="unitPick"></div>':'<p>'+(key==='review'?'На сегодня повторений нет.':'Пока нет подходящих юнитов.')+'</p>')
  if(!ns.length)return
  bottom.innerHTML='<span id="pickNum"></span>'+link('Сбросить','clear26')+'<button class="primary" id="begin26">Начать тренировку →</button>'
  function count(){$('pickNum').textContent='Выбрано '+units(choice.size);$('begin26').disabled=!choice.size}
  function filter(){
   const term=$('find26').value.trim().toLowerCase()
   $('unitPick').innerHTML=ns.filter(n=>(/^\d+$/.test(term)?String(n).startsWith(term):(title(n)+' '+allUnits[n-1].title).toLowerCase().includes(term))).map(n=>'<label class="pRow"><input type="checkbox" value="'+n+'" '+(choice.has(n)?'checked':'')+'><span>'+title(n)+(key==='weak'?'<small>'+(weak(n)?'Повторяющиеся ошибки':'Стоит проверить')+'</small>':'')+'</span></label>').join('')||'<p>Совпадений нет.</p>'
   count()
  }
  $('find26').oninput=filter;filter()
  $('unitPick').onchange=e=>{choice[e.target.checked?'add':'delete'](+e.target.value);count()}
  $('clear26').onclick=()=>{choice.clear();filter()}
  $('begin26').onclick=()=>launch(key,key==='units'?'Тренировка по юнитам':labels[key],ns.filter(n=>choice.has(n)))
 }
 function launch(key,name,ns,avoid=[],minutes=0){
  if(!ns.length){window.practiceIntro?.();return}
  const exam=key==='stage:2'||key==='stage:5'
  ns=[...new Set(ns)]
  const count=exam?ns.length:minutes>=15&&minutes<=20?minutes:size31()
  const fresh31=choose31(ns,count)
  return start(key,name,[...new Set(fresh31.map(q=>q.unit))],fresh31)

 }
 function start(key,name,ns,qs){
  session={key,name,ns,questions:qs,counted:0,right:0}
  document.getElementById("session26").dataset.exam=String(key==='stage:2'||key==='stage:5')
  tab('session26')
  $('trainingHead').innerHTML='<div class="pFlex">'+link('‹ К выбору тем','back26')+'<span id="num26"></span></div><div class="progress"><span id="answered26"></span></div><h2>'+esc(name)+'</h2><p class="muted">'+(ns.length<=3?ns.map(title).join(' / '):units(ns.length)+' · '+qs.length+' заданий')+'</p><div id="jumps">'+qs.map((_,i)=>'<button data-jump="'+i+'">'+(i+1)+'</button>').join('')+'</div>'
  $('back26').onclick=()=>window.practiceIntro()
  $('bulkPractice').innerHTML=qs.map((q,i)=>renderQuestion(q,i,'bq')).join('')
  $('bulkPracticeResult').hidden=true
  $('jumps').onclick=e=>{if(e.target.dataset.jump!=null)jump(+e.target.dataset.jump)}
  qs.forEach((q,i)=>$('bq'+i+'-question').dataset.sourceUnit=q.unit)
  if($('session26').dataset.exam==='true'){
   const label=document.createElement('label')
   label.innerHTML='<input type="checkbox" id="examLookup" checked> Перевод по нажатию'
   $('trainingHead').append(label)
  }
  progress()
 }
 function jump(i){$('bq'+i+'-question').scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'})}
 function fields(i){return [...$('bq'+i+'-question').querySelectorAll('input')]}
 function filled(i){const a=fields(i);return a[0].type==='radio'?a.some(x=>x.checked):a.every(x=>x.value.trim())}
 function progress(){
  let count=0
  session.questions.forEach((q,i)=>{const done=filled(i);if(done)count++;$('jumps').children[i].classList.toggle('filled',done)})
  $('num26').textContent='Ответов '+count+' из '+session.questions.length
  $('answered26').style.width=count/session.questions.length*100+'%'
  $('nextBlank').textContent=count===session.questions.length?'К началу ↑':'К пропуску ↑'
 }
 function saveDraft(){
  if(!session||session.checked)return
  const {key,name,questions,ns}=session
  session.uid??=Date.now()
  const d={uid:session.uid,key,name,ns,date:Date.now(),ids:questions.map(q=>[q.unit,q.id]),words:questions.map(q=>q.type==='order'||q.type==='translate'?q.words:null),values:questions.map((q,i)=>q.type==='choice'?[supplied(q,i)]:fields(i).map(f=>f.value)),done:questions.filter((_,i)=>filled(i)).length}
  data.pending31=[d,...(data.pending31||[]).filter(x=>x.uid!==d.uid)]
  persist()
 }
 $('bulkPractice').oninput=()=>{progress();saveDraft()}
 $('nextBlank').onclick=()=>jump(Math.max(0,session.questions.findIndex((q,i)=>!filled(i))))
 function supplied(q,i){
  const inputs=fields(i)
  if(q.type==='choice')return q.options[inputs.findIndex(x=>x.checked)]||''
  if(q.type==='multi')return q.segments.map((s,j)=>s+(inputs[j]?.value||'')).join('')
  const v=inputs[0].value.trim()
  return v
 }
 $('checkBulkPractice').onclick=()=>{
  if(!session||session.checked)return
  const missing=session.questions.filter((q,i)=>!filled(i)).length
  if(missing&&!confirm('Без ответа осталось '+missing+'. Завершить проверку с пропусками?'))return
  session.checked=true;data.pending31=(data.pending31||[]).filter(x=>x.uid!==session.uid)
  const {key,name,questions,ns}=session
  const rows=questions.map((q,i)=>{
   const r=evaluateQuestion(q,i,'bq')
   return {id:q.id,type:q.type,n:q.unit,...(q.type==='order'?{words:q.words}:{}),state:r.ok?1:r.answered?0:-1,answer:(r.answered||r.partial)?supplied(q,i):''}
  })
  evaluateSet(session,'bq','bulkPracticeResult')
  const raw=100*session.right/rows.length
  const pct=Math.min(raw<80?79:raw<85?84:raw<100?99:100,Math.round(raw))
  if(key==='review'){
   for(const [n,marks] of Object.entries(session.scores))if(dueReviewUnits().includes(+n)&&marks.filter(Boolean).length/marks.length>=.85)data.unitReviews[n].step++
  }else if(/^(stage|block):/.test(key)){
   data.tests24??={};data.tests24[key]=Math.max(data.tests24[key]||0,pct)
  }
  const attempt={tracked30:true,key,name,date:Date.now(),rows,right:session.right,pct,ns}
  data.attempts26=[attempt,...log()]
  persist();renderRoute();report(attempt,true)
 }
 const reduced=()=>data.prefs?.still||matchMedia('(prefers-reduced-motion: reduce)').matches
 function celebrate(el){
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,r=32+Math.random()*23
   const spark=document.createElement('i')
   spark.className='spark'
   spark.style.background=['#2865ff','#ffad17','#00b994','#9a69ff'][i%4]
   el.append(spark)
   spark.animate([{opacity:1,transform:'translate(0,0)'},{opacity:1,offset:.55},{opacity:0,transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+14)+'px) rotate(180deg)'}],{duration:720,delay:i%3*40,fill:'both'}).onfinish=()=>spark.remove()
  }
 }
 function animateScore(pct,play){
  cancelAnimationFrame(timer)
  const el=$('score26'),bar=$('scoreBar')
  const set=n=>{el.textContent=n+'%';bar.style.width=n+'%'}
  if(!play||reduced()){set(pct);return}
  set(0)
  let start
  function frame(t){
   start??=t
   const fraction=Math.min(1,(t-start)/1150)
   set(Math.floor(pct*(1-(1-fraction)**3)))
   if(fraction<1)timer=requestAnimationFrame(frame)
   else if(pct===100&&!root.hidden&&activePage==='practice')celebrate(el)
  }
  timer=requestAnimationFrame(frame)
 }
 function question(r){
  const q=question31(r.n,r.id)
  if(q&&r.words)q.words=r.words
  return q
 }
 function review(q,r,num){
  const prompt={rewrite:q.transform?q.incorrect+' · '+q.instruction:q.incorrect,fix:q.incorrect,translate:q.ru,choice:q.options?.join(' / '),order:r.words?.join(' / ')||'Порядок слов не сохранён',fill:q.pre+'___'+q.post,multi:q.revision===34?q.parts.map((p,i)=>String.fromCharCode(65+i)+'. '+p.pre+'___'+p.post).join(' · '):q.segments?.join('___')}[q.type]
  const accepted=r.state===0&&q.type==='fix'&&shortCorrection(q,r.answer)
  const cell=(label,v)=>'<div><small>'+label+'</small>'+v+'</div>'
  return '<article class="reviewItem"><b><span>№ '+num+'</span>'+esc(exerciseTypes[q.type])+'</b><div class="compare261">'+cell('Задание',esc(prompt))+cell('Твой ответ',r.state===-1?(r.answer?esc(r.answer)+' (не все поля)':'Пропущено'):accepted?'<ins>'+esc(r.answer)+'</ins>':'<del>'+esc(r.answer)+'</del>')+cell('Правильный ответ','<ins>'+esc(q.sentence)+'</ins>')+'</div><small>'+(accepted?'Теперь такой короткий ответ засчитывается. Результат прошлой попытки сохранён. ': '')+esc(q.why)+'</small></article>'
 }
 function report(h,play){
  lastReport=h;tab('report')
  const {name,rows,pct,right,key,ns}=h
  const misses=rows.filter(r=>r.state!==1),skip=rows.filter(r=>r.state===-1).length
  const repeat=[...new Set(misses.map(r=>r.n))]
  const target=Math.ceil(rows.length*.85)-right
  const test=/^(stage|block|theme):/.test(key)
  root.innerHTML='<div class="pFlex">'+link('‹ Практика','exit26')+link('История попыток','history26')+'</div><div class="pFlex scoreLine"><h2>'+esc(name)+'</h2><b id="score26"></b></div><p class="muted">'+right+' из '+rows.length+' верно · '+errors(misses.length-skip)+(skip?' · Пропущено '+skip:'')+(test?(target>0?' · До зачёта ещё '+target+' '+plural(target,'верный ответ','верных ответа','верных ответов'):' · Зачёт ✓'):'')+'</p><div class="progress"><span id="scoreBar"></span></div><div class="pFlex heading26"><h3 id="focusTitle"></h3>'+link('','toggle26')+'</div><div id="analysis26"></div><div class="pActions">'+(repeat.length?'<button class="primary" id="fix26">Повторить '+(skip===misses.length?'пропущенные':skip?'ошибки и пропуски':'ошибки')+' →</button>':'')+link('Пройти заново','again26')+'</div>'
  $('exit26').onclick=()=>{home();window.practiceIntro()};$('history26').onclick=()=>window.history31()
  const retry=items=>window.practice26.fix(items)
  $('again26').onclick=()=>key==='retry'?retry(rows):launch(key,name,ns,[],key==='quick'?rows.length:0)
  if(repeat.length)$('fix26').onclick=()=>retry(misses)
  let showAll=!misses.length
  function build(){
   $('focusTitle').textContent=showAll?'Все результаты':'Разбор ошибок'
   $('toggle26').textContent=showAll?'К ошибкам':'Все '+units(ns.length)
   $('toggle26').hidden=!misses.length||ns.length===1
   const topics=blocks24.map(([label,ids])=>{
    const a=rows.filter(r=>ids.includes(r.n))
    return {label,a,bad:a.filter(r=>r.state!==1)}
   }).filter(t=>t.a.length&&(showAll||t.bad.length))
   if(!showAll)topics.sort((a,b)=>b.bad.length-a.bad.length)
   const area=$('analysis26')
   area.replaceChildren()
   topics.forEach(({label,a,bad},index)=>{
    const part=showAll?a:bad,ids=[...new Set(part.map(r=>r.n))]
    const d=document.createElement('details')
    const omissions=bad.filter(r=>r.state===-1).length
    const stat=showAll?(a.length-bad.length)+' / '+a.length+' верно':omissions?'Ошибок '+(bad.length-omissions)+' · Пропусков '+omissions:errors(bad.length)
    d.innerHTML='<summary><b>'+esc(label)+'</b><small>'+ids.join(', ')+'</small><span>'+stat+'</span></summary><div class="unitTabs"></div><div class="reviewContent"></div>'
    const tabs=d.querySelector('.unitTabs'),box=d.lastElementChild
    function open(n){
     Array.from(tabs.children).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===n)))
     const matches=part.filter(r=>r.n===n)
     box.innerHTML='<h4>'+title(n)+'</h4>'+matches.map(r=>{
      const q=question(r)
      if(!q)return '<p>'+esc(r.answer)+'</p>'
      if(r.state===1)return '<p>№ '+(rows.indexOf(r)+1)+' ✓ '+esc(r.answer)+'</p>'
      return review(q,r,rows.indexOf(r)+1)
     }).join('')+link('К теории ↗','theory26-'+index)
     box.lastElementChild.onclick=()=>{
      goto('course');openUnit(n);lessonTab('theory');$('unitLesson').scrollTop=0
      $('return26')?.remove()
      const back=document.createElement('button');back.id='return26';back.textContent='‹ К результатам';back.className='plink'
      back.onclick=()=>{back.remove();goto('practice')}
      $('unitLesson').prepend(back)
     }
    }
    ids.forEach(n=>{
     const b=document.createElement('button');b.dataset.n=n;b.textContent='Unit '+n;b.onclick=()=>open(n);tabs.append(b)
    })
    d.ontoggle=()=>{if(d.open&&!box.childElementCount)open(ids[0])}
    d.open=index===0&&!showAll
    if(ns.length===1){
     d.className='single261';d.open=true;open(ids[0])
    }
    area.append(d)
   })
  }
  $('toggle26').onclick=()=>{showAll=!showAll;build()}
  build()
  if(play&&!reduced())root.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:300})
  animateScore(pct,play)
 }
 document.querySelector('[data-page="practice"]').addEventListener('click',()=>{
  if(!page.classList.contains('intro')&&!$('pHome').hidden&&['weak','done','review'].includes(current))select(current,$('pHome').classList.contains('picked'))
 })
 home()
})()
