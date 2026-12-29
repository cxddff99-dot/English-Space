(()=>{
const body=$('vbody'), modal=$('vedit'), tabs=$('vtabs')
const names=['Обзор','Мои слова','База слов','Повторение']
const defaults=[
 ['Путешествия','journey leave through everywhere between early'],
 ['Еда и напитки','breakfast enough enjoy'],
 ['Дом','family clean clothes quiet together busy'],
 ['Работа','improve learn answer begin important decide change choose remember thought'],
 ['Город','city expensive beautiful friendly careful different borrow lend'],
 ['Погода','weather always usually sometimes never often perhaps'],
 ['Время','again before already still almost'],
 ['Другие слова','about afraid because although']]
const paths=['M3 7H21V20H3ZM9 7V4H15V7M6 7V20M18 7V20M10 12L14 11L15 14L11 15Z','M2 7H18V13Q18 19 10 19Q2 19 2 13ZM18 9Q24 8 22 12Q21 15 18 14M2 21H20M7 4L8 2M12 4L13 2','M2 11L12 2L22 11M5 8V21H19V8M10 21V14H14V21','M4 16V4H20V16ZM4 16L1 20H23L20 16M10 18H14M11 8L9 10L11 12M14 8L16 10L14 12','M2 22V10H8V2H16V13H22V22ZM8 10V22M16 13V22M11 6H13M11 10H13M11 14H13M11 18H13M5 14V15M19 16V17','M6 20Q0 20 2 15Q3 12 6 13C6 5 17 5 17 13C24 12 24 20 18 20ZM12 8A5 5 0 0 1 21 12M16 1V3M22 4L21 5M10 3L11 4','M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6V12L17 15','M2 5H9L12 8H22V20H2Z']
const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const sound=svg('M2 9H6L11 5V19L6 15H2ZM15 9Q18 12 15 15M18 5Q25 12 18 19')
const btn=(a,t,c='vb')=>'<button type="button" class="'+c+'" data-v="'+a+'">'+t+'</button>'
const speak=t=>'<button type="button" class="vb vsound" aria-label="Прослушать" data-say="'+esc(t)+'">'+sound+'</button>'
const norm=t=>t.trim().toLowerCase().replace(/\s+/g,' ')
const count=n=>n+' '+(n%100>=11&&n%100<=14?'слов':n%10===1?'слово':[2,3,4].includes(n%10)?'слова':'слов')
const sets=()=>defaults.map(x=>x[0]).concat(data.vSets||[])
const groups=w=>w.vGroups??defaults.flatMap(([n,s])=>s.split(' ').includes(norm(w.en))?[n]:[])
const members=n=>data.words.filter(w=>groups(w).includes(sets()[n]))
const examples=allUnits.map(u=>u.examples.filter(([en,ru])=>en&&ru))
const ipa=Object.fromEntries(starterWords.map(([s],i)=>[s,'əˈbaʊt əˈfreɪd əˈɡen ˈɔːlweɪz ˈɑːnsə ˈbjuːtɪfəl bɪˈkɒz bɪˈfɔː bɪˈɡɪn bɪˈtwiːn ˈbrekfəst ˈbɪzi ˈkeəfəl tʃeɪndʒ tʃuːz ˈsɪti kliːn kləʊðz ˈdɪfrənt ˈɜːli ɪˈnʌf ˈevriweə ɪkˈspensɪv ˈfæməli ˈfrendli ɪmˈpɔːtənt lɜːn liːv ˈjuːʒuəli ˈsʌmtaɪmz ˈnevə ˈɒfən ˈkwaɪət rɪˈmembə ɪmˈpruːv ˈdʒɜːni ɔːlˈðəʊ θruː θɔːt təˈɡeðə ˈweðə ɪnˈdʒɔɪ pəˈhæps ɔːlˈredi stɪl ˈɔːlməʊst ˈbɒrəʊ lend dɪˈsaɪd'.split(' ')[i]]))
const phon=w=>w.ipa?'<small>/'+esc(w.ipa)+'/</small>':Object.hasOwn(ipa,norm(w.en))?'<small>/'+ipa[norm(w.en)]+'/</small>':''
const knownExamples={journey:['The journey took two hours.','Поездка заняла два часа.'],improve:['I want to improve my English.','Я хочу улучшить свой английский.']}
const example=w=>w.example?[w.example,w.exampleRu]:Object.hasOwn(knownExamples,norm(w.en))?knownExamples[norm(w.en)]:examples.flat().find(([s])=>(' '+norm(s).replace(/[.,!?]/g,'')+' ').includes(' '+norm(w.en)+' '))
function edit(n=-1,phrase=null,create=false){
 const w=data.words[n],g=w?groups(w):folder>=0&&tab===1?[sets()[folder]]:[]
 const input=(key,label,value,req=true)=>'<label>'+label+'<input class="field" name="'+key+'" maxlength="300" '+(req?'required':'')+' value="'+esc(value||'')+'"></label>'
 modal.innerHTML='<form><h2>'+(create?'Новый набор':w?'Изменить слово':'Добавить в словарь')+'</h2>'+(create?input('title','Название',''):input('en','Слово или фраза',w?.en||phrase?.[0])+input('ru','Перевод',w?.ru||phrase?.[1])+input('example','Пример',w?.example,false)+input('exampleRu','Перевод примера',w?.exampleRu,false)+'<b>Наборы</b><div class="vchecks">'+sets().map((s,i)=>'<label><input type="checkbox" name="group" value="'+i+'" '+(g.includes(s)?'checked':'')+'> '+esc(s)+'</label>').join('')+'</div>')+'<div class="vbar"><button type="button" class="vb" id="vcancel">Отмена</button><button class="primary">Сохранить</button></div></form>'
 $('vcancel').onclick=()=>modal.close()
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const f=new FormData(e.target),get=k=>f.get(k).trim()
  if(create){
   const t=get('title');if(!t||sets().some(x=>norm(x)===norm(t)))return alert('Введи новое название')
   ;(data.vSets??=[]).push(t)
  }else{
   const en=get('en'),ru=get('ru')
   if(!en||!ru)return alert('Укажи слово и перевод')
   if(find(en)>=0&&find(en)!==n)return alert('Такое слово уже есть в словаре')
   const item=w||{id:Date.now(),custom:true,added31:Date.now(),seen:0,due:0,interval:0}
   Object.assign(item,{en,ru,example:get('example'),exampleRu:get('exampleRu'),vGroups:f.getAll('group').map(i=>sets()[+i])})
   if(!w)data.words.push(item)
   tab=1;screen='';folder=-1;query='';fav=false;filter='Все';chosen=norm(en);delete item.likely32;item.custom=true
  }
  modal.close();saved();draw()
 }
 modal.showModal()
}
const M=vocabulary32,{key,known,status,dict}=M
let tab=0,folder=-1,query='',fav=false,filter='Все',chosen='',screen='',group=0,category='A1',picked=new Set(),review=0,queue=[],pos=0,back=false,record,sub='',maxRows=60
const find=t=>data.words.findIndex(w=>norm(w.en)===norm(t))
function saved(){persist();renderStats();renderHome()}
const stories=[
 ['Sunday morning','It’s Sunday morning. My family is having breakfast. Mum is making coffee. My sister is eating toast. Our cat is sleeping by the window.','Воскресное утро. Моя семья завтракает. Мама готовит кофе. Сестра ест тост. Наш кот спит у окна.','breakfast coffee toast window','table'],
 ['A quiet evening','It’s a quiet evening. My brother is reading a book. I am drawing a picture. Our cat is watching my pencil.','Тихий вечер. Мой брат читает книгу. Я рисую картину. Наш кот следит за моим карандашом.','evening book picture pencil','evening'],
 ['A new school','Today is my first day at a new school. My teacher is very friendly. We read a story together.','Сегодня мой первый день в новой школе. Мой учитель очень доброжелательный. Мы вместе читаем рассказ.','school teacher story together','reading'],
 ['A rainy day','It is raining. I am at home. I have a cup of tea and a good book. The rain is very loud.','Идёт дождь. Я дома. У меня чашка чая и хорошая книга. Дождь очень громкий.','home cup tea rain','evening'],
 ['Our garden','Our garden is small. There is a tree near the house. My cat is asleep under the tree.','Наш сад небольшой. Возле дома растёт дерево. Под деревом спит мой кот.','garden tree house cat','morning'],
 ['A surprise','My sister loves art. Today is her birthday. I am making a card for her. I draw a big yellow sun.','Моя сестра любит искусство. Сегодня её день рождения. Я делаю для неё открытку. Я рисую большое жёлтое солнце.','sister birthday card sun','writing'],
 ['The missing key','I can’t find my key. I look in my bag. It’s empty. Then I see the key on my desk.','Я не могу найти ключ. Заглядываю в сумку. Она пуста. Затем замечаю ключ на своём столе.','key bag empty desk','pen']]
const day=()=>Math.floor(Date.parse(localDay()+'T00:00:00Z')/864e5)%stories.length
const art=n=>n==='table'?'<div class="table32" role="img" aria-label="Лекс за завтраком"></div>':lexArt(n,'cat32')
const raw=s=>s==='evening'?{en:s,ru:'вечер'}:dict.get(s)||{en:s,ru:lex28[s]?.[0]||s}
const search=()=>'<input class="field" id="vsearch" placeholder="Найти слово или перевод" type="search" value="'+esc(query)+'">'
const matches=w=>!query||M.normalize(w.en+' '+w.ru).includes(M.normalize(query))
const pill=(cmd,s,yes)=>btn(cmd,s,yes?'pill32 selected32':'pill32')
const row=(a,b)=>'<div class="row32">'+a+b+'</div>'
const meter=(v,total)=>'<div class="progress"><span style="width:'+Math.min(100,total?v*100/total:0)+'%"></span></div>'
const stat=(a,b)=>row('<span>'+a+'</span>','<b>'+b+'</b>')
const subtitle=(a,b)=>row('<h2>'+a+'</h2>',b)
const todayText=d=>new Date(d).toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'})
const types=['Перевод на русский','Перевод на английский','Слово в контексте','Ввод слова']
const summary=()=>data.tests32?.find(r=>!r.short)
let storyId
function overview(){
 const idx=M.makeMap(),n=storyId??day(),[title,en,ru,ws,icon]=stories[n],words=ws.split(' '),left=words.filter(s=>!idx.has(s)||idx.get(s).likely32)
 const text=esc(en).replace(/[a-z]+/gi,s=>words.includes(norm(s))?'<mark>'+s+'</mark>':s)
 const k=data.words.filter(known).length
 body.innerHTML='<div class="split32"><section>'+art(icon)+'<div class="hint32">'+(n===day()?'Рассказ дня':'Рассказ')+' · A1</div><h2>'+title+' '+speak(en)+'</h2><p>'+text+'</p><details><summary>Показать перевод</summary><p>'+ru+'</p></details></section><aside class="soft32 story32"><h2>Слова из рассказа</h2>'+words.map(s=>row(speak(s)+'<div class="grow32"><b>'+s+'</b><small>'+esc(raw(s).ru)+'</small></div>',left.includes(s)?btn('from:'+s,'＋'):'<b>✓</b>')).join('')+btn(left.length?'bulk':'mine',left.length?'Добавить '+count(left.length):'Открыть мои слова →','primary')+'</aside></div>'+
 row('<section><b>Знаю '+k+' из '+data.words.length+'</b>'+meter(k,data.words.length)+'</section>'+btn('start',data.test32?'Продолжить тест →':'Проверить словарный запас →','primary'),btn('tab:3','Повторить '+count(dueWords().length)+' →'))+
 row(btn('hist','История тестов'),summary()?'<span>Оценка · ≈ '+summary().estimate+' слов</span>':'')
}
function addStory(s){
 const item=M.put(raw(s),'Рассказ дня'),i=storyId??day()
 if(item.likely32)M.put(item,'','study')
 item.story32=i
}
function personal(){
 body.innerHTML=row(search(),btn('fav',fav?'★ Избранное':'☆ Избранное')+btn('folders','Наборы'))+'<div class="pills32">'+['Все','Новые','Изучаю','Повторение','Знаю','Вероятно знаю'].map(s=>pill('filter:'+s,s,filter===s)).join('')+'</div><div id="mine32"></div>'
 $('vsearch').oninput=e=>{query=e.target.value;maxRows=60;mine()}
 mine()
}
function mine(){
 const words=(folder<0?data.words:members(folder)).filter(w=>matches(w)&&(!fav||w.favorite)&&(filter==='Все'||status(w)===(filter==='Новые'?'Новое':filter))).sort((a,b)=>a.en.localeCompare(b.en,'en'))
 const w=words.find(w=>key(w)===chosen)||words[0]
 if(!w){$('mine32').innerHTML='Нет слов по этим условиям. '+btn('mine','Сбросить фильтры');return}
 chosen=key(w)
 const n=data.words.indexOf(w),ex=w.story32!=null?[stories[w.story32][1],stories[w.story32][2]]:example(w),meta=dict.get(chosen),k=known(w),source=w.source32||(w.sourceUnit?'Unit '+w.sourceUnit:'Мой словарь')
 const info='<aside class="detail32">'+(w.story32!=null?art(stories[w.story32][4]):art('reading'))+row('<span class="hint32">'+esc(source)+'</span>',btn('star:'+n,w.favorite?'★':'☆'))+'<h2 class="target32">'+esc(w.en)+' '+speak(w.en)+'</h2>'+phon({...w,ipa:w.ipa||lex28[chosen]?.[1]})+'<p>'+esc(w.ru)+'</p>'+(meta?'<small>'+esc(meta.topic)+' · '+meta.level+'</small>':'')+(ex?'<p>'+esc(ex[0])+'<small>'+esc(ex[1]||'')+'</small></p>':'')+
 (w.likely32?'<small>По оценке теста. Это слово ещё не проверено.</small>':'')+row(btn('study:'+n,'Учить','primary'),btn('familiar:'+n,k?'Убрать из «Знаю»':'Уже знаю'))+(w.story32!=null?btn('story:'+w.story32,'Открыть рассказ →'):'')+row(btn('edit:'+n,'Изменить'),btn('del:'+n,'Удалить'))+'</aside>'
 const scroll=$('mineList32')?.scrollTop||0
 $('mine32').innerHTML=row('<small>'+esc(folder>=0?sets()[folder]+' · ':'')+count(words.length)+'</small>',filter==='Вероятно знаю'?btn('quick','Уточнить запас →'):folder>=0?btn('deck','Повторить набор →'):'')+'<div class="split32"><div id="mineList32" class="scroll32">'+words.slice(0,maxRows).map(a=>'<div class="word32 '+(a===w?'selected32':'')+'">'+speak(a.en)+btn('pick:'+data.words.indexOf(a),'<b>'+esc(a.en)+'</b><span>'+esc(a.ru)+'</span><small>'+status(a)+'</small>','vb choose32')+'</div>').join('')+(words.length>maxRows?btn('more','Показать ещё'):'')+'</div>'+info+'</div>'
 $('mineList32').scrollTop=scroll
}
function folders(){
 body.innerHTML=subtitle('Мои наборы',btn('new','+ Создать набор'))+sets().map((s,i)=>row(btn('folder:'+i,esc(s)),count(members(i).length))).join('')+btn('mine','← Мои слова')
}
function bank(){
 const modes=['По уровням','По темам','По частям речи']
 body.innerHTML=row('<div class="pills32">'+modes.map((s,i)=>pill('group:'+i,s,i===group)).join('')+'</div>',search())+'<div id="browse32"></div>'
 $('vsearch').oninput=e=>{query=e.target.value;category='*';maxRows=60;browse()}
 browse()
}
function browse(){
 const idx=M.makeMap()
 const labels=group===0?[...new Set(M.list.map(w=>w.level))].sort():group===1?[...new Set(M.list.map(w=>w.topic))].sort((a,b)=>a.localeCompare(b,'ru')):Object.keys(M.roles)
 const title=l=>group===2?M.roles[l]:l
 const includes=(w,x)=>group===0?w.level===x:group===1?w.topic===x:w.tags.includes(x)
 const arr=M.list.filter(matches)
 if(category!=='*'&&!labels.includes(category))category=labels[0]
 const filtered=arr.filter(w=>category==='*'||includes(w,category))
 const countKnown=filtered.filter(w=>known(idx.get(w.en))).length
 const entries=['*',...labels]
 const side='<aside class="soft32 scroll32" id="cats32">'+art('pen')+entries.map((l,i)=>btn('cat:'+i,'<span>'+esc(i?title(l):'Все слова')+'</span><span>'+(i?arr.filter(w=>includes(w,l)).length:arr.length)+'</span>','branch32 '+(l===category?'selected32':''))).join('')+'</aside>'
 const before=$('cats32')?.scrollTop||0,scroll=$('items32')?.scrollTop||0
 $('browse32').innerHTML='<div class="browse32">'+side+'<section>'+subtitle(category==='*'?'Все слова':title(category),'<small>Знаю '+countKnown+' из '+filtered.length+'</small>')+meter(countKnown,filtered.length)+row('<small>'+['Уровни ориентировочные','Слова по темам','Слово может иметь несколько ролей'][group]+'</small>',btn('batch','Выбрать видимые'))+'<div class="scroll32" id="items32">'+filtered.slice(0,maxRows).map(w=>{
 const it=idx.get(w.en)
 return '<div class="word32">'+btn('choose:'+w.en,'<span>'+(picked.has(w.en)?'◉':'○')+'</span><b>'+esc(w.en)+'</b><span>'+esc(w.ru)+'<small>'+w.tags.map(z=>M.roles[z]).join(' · ')+(it?' · '+status(it):'')+'</small></span>','vb entry32')+speak(w.en)+'</div>'
 }).join('')+(!filtered.length?'Ничего не найдено':filtered.length>maxRows?btn('more','Показать ещё'):'')+'</div>'+row(btn('add','Добавить '+count(picked.size),'primary')+btn('mark','Уже знаю'),btn('clear','Снять выбор'))+'</section></div>'
 $('cats32').scrollTop=before;$('items32').scrollTop=scroll
 $('browse32').onclick=e=>{
 const b=e.target.closest('[data-v]');if(!b)return
 const [k,v]=b.dataset.v.split(':')
 if(k==='cat'){category=entries[+v];maxRows=60;$('items32').scrollTop=0}
 else if(k==='choose'){if(picked.has(v))picked.delete(v);else picked.add(v)}
 else if(k==='batch')filtered.slice(0,maxRows).forEach(w=>picked.add(w.en))
 else if(k==='clear')picked.clear()
 else if(k==='more')maxRows+=60
 else if(k==='add'||k==='mark'){
  if(!picked.size)return
  for(const s of picked)M.put(dict.get(s),'База слов',k==='mark'?'yes':idx.get(s)?.likely32?'study':'',idx)
  picked.clear();saved()
 }else return
 e.stopPropagation();browse()
 }
}
const heading=(label,back='tab:0')=>row(btn(back,'←')+'<h2 class="grow32">'+label+'</h2>',btn('hist','История тестов'))
function intro(){
 const t=data.test32,maybe=data.words.filter(w=>w.likely32).length
 body.innerHTML=heading('Проверка словарного запаса')+'<div class="split32"><section><h2 class="target32">Сколько слов ты знаешь?</h2><p>120 вопросов · 4 типа письменных заданий</p><p>Пиши перевод или вставляй пропущенное слово. Если сомневаешься, нажми «Не знаю». Можно сделать перерыв и продолжить позже.</p></section>'+art('morning')+'</div><section class="soft32"><h2>Слова сохранятся автоматически</h2><p>Правильные ответы попадут в «Знаю». Остальные слова, знакомство с которыми тест только предполагает, получат отметку «Вероятно знаю». Они не засчитываются как изученные.</p><small>Оценка относится к базе из 5 000 слов. Для неё используются 60 случайных заданий на перевод. Примеры из курса проверяются отдельно.</small></section>'+
 row(t?btn('resume','Продолжить · '+t.answers.length+' из '+t.qs.length+' →','primary'):btn('full','Начать тест →','primary'),t?btn('restart','Начать заново'):maybe?btn('quick','Уточнить запас · '+Math.min(15,maybe)+' слов'):'')
}
function question(){
 const t=data.test32,i=t.answers.length,{mode,en}=t.qs[i],w=dict.get(en),ctx=M.contexts.get(en)
 const prompt=['Напиши перевод на русском','Напиши слово по-английски','Переведи выделенное слово','Вставь пропущенное слово'][mode]
 const term=mode===0?en:mode===1?w.ru.split(/[,;]/)[0]:ctx.text
 const content=mode<2?esc(term):esc(term).replace(new RegExp('\\b'+en+'\\b','i'),s=>'<mark>'+(mode===2?s:'______')+'</mark>')
 body.innerHTML=row(btn('start','← Пауза')+'<b>'+types[mode]+'</b>',(i+1)+' из '+t.qs.length)+meter(i+1,t.qs.length)+
 '<form class="question32" id="q32"><h2>'+prompt+'</h2><div class="'+(mode<2?'target32':'ctx32')+'">'+content+'</div><small>'+(mode===3?'Подсказка · '+esc(ctx.translation):esc(w.tags.map(k=>rolesSingle[k]).filter(Boolean).join(' / ')))+'</small><input type="text" id="typed32" class="field" placeholder="'+(mode%2?'На английском':'На русском')+'" value="'+esc(t.draft)+'" maxlength="100" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="'+(mode%2?'en':'ru')+'">'+row(btn('skip','Не знаю'),'<button class="primary" type="submit">'+(i===t.qs.length-1?'К результатам':'Дальше')+' →</button>')+'</form><small>Прогресс сохраняется на этом устройстве.</small>'
 const input=$('typed32')
 input.oninput=()=>{t.draft=input.value;persist()}
 $('q32').onsubmit=e=>{e.preventDefault();if(input.value.trim())answer(input.value.trim());else input.focus()}
 input.focus({preventScroll:true})
}
const rolesSingle={n:'существительное',a:'прилагательное',v:'глагол',r:'наречие'}
function answer(s){
 const t=data.test32
 t.answers.push(s);t.draft=''
 if(t.answers.length<t.qs.length){persist();question();return}
 const snapshot=JSON.stringify(data)
 record=M.outcome(t);M.apply(record)
 if(!persist()){data=JSON.parse(snapshot);data.test32.answers.pop();question();return}
 renderStats();renderHome();screen='result';draw()
}
function results(){
 const r=record,correct=r.checked.filter(q=>q.ok).length,k=data.words.filter(w=>w.likely32).length
 body.innerHTML=heading('Результат теста')+'<section class="soft32 result32">'+row('<div><span class="hint32">'+(r.short?'Уточнение запаса':'Примерный словарный запас')+'</span><h2 class="target32">'+(r.short?correct+' из '+r.checked.length:'≈ '+count(r.estimate))+'</h2><small>'+todayText(r.date)+' · '+(r.short?'проверка предполагаемых слов':'оценка по выборке из базы в 5 000 слов')+'</small></div>',art('proud'))+'</section><div class="split32"><section><h2>Результаты по заданиям</h2>'+
 types.map((s,i)=>{const a=r.checked.filter(q=>q.mode===i),n=a.filter(q=>q.ok).length;return a.length?stat(s,n+' из '+a.length)+meter(n,a.length):''}).join('')+'</section><aside class="detail32"><h2>Мои слова</h2>'+stat('Верных ответов',correct+' из '+r.checked.length)+stat('Уже знал',correct-r.plus.length)+stat('Добавлено в «Знаю»',btn('resultList:yes',r.plus.length+' →'))+stat('Стоит повторить',btn('resultList:no',r.wrong.length+' →'))+(r.short?'':stat('Предположительно знакомы',btn('maybe',r.projected+' →')))+'</aside></div>'+row(btn('resultList:all','Разбор ответов'),k?btn('quick','Уточнить запас →','primary'):btn('mine','Мои слова →','primary'))
}
function reviewResults(){
 const rows=record.checked.filter(q=>sub==='all'||(sub==='yes'?record.plus:record.wrong).includes(q.en))
 body.innerHTML=heading(({all:'Разбор ответов',yes:'Добавлено в «Знаю»',no:'Стоит повторить'})[sub],'result')+'<div class="scroll32">'+rows.map(q=>row(speak(q.en)+'<div class="grow32"><b>'+q.en+'</b> · '+esc(dict.get(q.en).ru)+'<small>Твой ответ · '+esc(q.answer||'Не знаю')+'</small></div>',q.ok?'✓':btn('correct:'+q.en,'Засчитать'))).join('')+(rows.length?'':'Список пуст')+'</div>'+row(btn('result','К результатам'),sub==='no'&&rows.length?btn('wrong','Повторить слова →','primary'):btn('mine','Мои слова →','primary'))
}
function history(){
 const a=data.tests32||[],last=a.filter(r=>!r.short).slice(0,7).reverse()
 body.innerHTML=row(btn('tab:0','←')+'<h2>История тестов</h2>',btn('start','К тесту →'))+(last.length?'<div class="graph32">'+last.map(r=>'<div><b>'+r.estimate+'</b><i style="height:'+Math.max(3,150*r.estimate/Math.max(1,...last.map(z=>z.estimate)))+'px"></i><small>'+new Date(r.date).toLocaleDateString('ru',{day:'numeric',month:'short'})+'</small></div>').join('')+'</div>':'')+(a.length?a.map((r,i)=>row('<span>'+todayText(r.date)+'</span><span>'+(r.short?'Уточнение':'120 вопросов')+'</span>',btn('record:'+i,(r.short?r.plus.length+' подтверждено':'≈ '+count(r.estimate))+' →'))).join(''):'Здесь появятся твои результаты.')
}
function begin(a){
 tab=3;screen='';queue=a.slice();pos=0;back=false;draw()
}
let options=[]
function cards(){
 const word=queue[pos]
 const top='<div class="pills32">'+['Карточки','Выбор перевода','Ввод слова'].map((s,i)=>pill('review:'+i,s,i===review)).join('')+'</div>'
 if(!word){body.innerHTML=top+art('proud')+subtitle(pos?'Повторение завершено':'На сейчас всё',btn('againAll','Повторить мои слова →'));return}
 const ex=example(word)||[M.contexts.get(key(word))?.text,M.contexts.get(key(word))?.ru],base=dict.get(key(word))
 const left=art(word.story32!=null?stories[word.story32][4]:word.en==='breakfast'?'table':review===2?'writing':'reading')
 const info='<div class="hint32">'+(base?esc(base.topic)+' · '+base.level:'Мои слова')+'</div><h2 class="target32">'+esc(review===2&&!back?word.ru:word.en)+' '+(review===2&&!back?'':speak(word.en))+'</h2>'
 if(review===1&&!back){
  const pool=shuffleArray(M.list.filter(w=>w.ru!==word.ru&&(!base||w.tags.includes(base.tags[0]))))
  const same=pool.filter(w=>w.topic===base?.topic)
  options=shuffleArray([word.ru,...[...new Set([...same,...pool].map(w=>w.ru))].slice(0,3)])
 }
 const task=back?'<h2>'+esc(word.ru)+'</h2>'+(ex?.[0]?'<p>'+esc(ex[0])+'<small>'+esc(ex[1]||'')+'</small></p>':''):review===0?btn('flip','Показать перевод','primary'):review===1?options.map((s,i)=>btn('pickRu:'+i,esc(s),'option32')).join(''):'<form id="typeReview"><input class="field" required id="revInput" placeholder="Напиши слово" autocomplete="off" spellcheck="false"><button class="primary">Проверить</button></form>'
 body.innerHTML=top+row('<b>На сегодня</b>',(pos+1)+' из '+queue.length)+meter(pos+1,queue.length)+'<div class="detail32 split32">'+left+'<section>'+info+task+'</section></div>'+(back?(review?row('<b>'+(back==='yes'?'Правильно':'Стоит повторить')+'</b>',btn(back==='yes'?'easy':'again','Дальше →','primary')):'<div class="pills32">'+btn('again','Ещё раз · 10 минут','pill32')+btn('hard','Сложно · завтра','pill32')+btn('easy','Легко · 3 дня','primary')+'</div>'):'')
 if($('typeReview'))$('typeReview').onsubmit=e=>{e.preventDefault();back=M.accept(word,$('revInput').value,1)?'yes':'no';cards()}
}
function grade(k){
 const w=queue[pos++];if(!w)return
 const success=k==='easy'
 delete w.likely32;w.known=success;w.seen=(w.seen||0)+1;w.interval=success?Math.min(90,Math.max(3,Math.ceil(w.interval*2.4)||3)):k==='hard'?1:0;w.due=Date.now()+(w.interval?86400000*w.interval:600000)
 ;(data.wordLog31??=[]).push([Date.now(),w.en,success]);((data.repeats??={})[localDay()]??={})[w.en]=true
 back=false;saved();cards()
}
function draw(){
 tabs.innerHTML=names.map((s,i)=>btn('tab:'+i,s,i===tab?'vb vsel':'vb')).join('')
 $('vadd').hidden=screen==='question'
 body.className='voc32'
 const pages={folders,start:intro,question,hist:history,result:results,list:reviewResults}
 ;(pages[screen]||[overview,personal,bank,cards][tab])()
}
function switchTab(n){
 screen='';tab=n;folder=-1;query='';filter='Все';fav=false;maxRows=60;storyId=undefined;picked.clear();window.scrollTo(0,0)
 if(n===3)return begin(dueWords())
 draw()
}
$('vadd').onclick=()=>edit()
$('page-vocab').addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.say){
  if(!window.speechSynthesis)return alert('Озвучивание недоступно')
  const s=new SpeechSynthesisUtterance(b.dataset.say);s.lang='en-GB';s.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(s);return
 }
 if(!b.dataset.v)return
 const [k,v]=b.dataset.v.split(':'),n=+v,w=data.words[n]
 switch(k){
 case 'tab':return switchTab(n)
 case 'mine':return switchTab(1)
 case 'story':storyId=n;tab=0;screen='';break
 case 'from':addStory(v);saved();break
 case 'bulk':stories[storyId??day()][3].split(' ').forEach(addStory);saved();break
 case 'filter':filter=v;chosen='';maxRows=60;break
 case 'pick':chosen=key(w);mine();if(innerWidth<800)$('mine32').querySelector('aside').scrollIntoView();return
 case 'fav':fav=!fav;break
 case 'star':w.favorite=!w.favorite;saved();mine();return
 case 'more':maxRows+=60;mine();return
 case 'study':M.put(w,'','study');saved();return begin([w])
 case 'familiar':M.put(w,'',known(w)?'study':'yes');saved();break
 case 'del':if(confirm('Удалить «'+w.en+'» из словаря?')){(data.removed32??=[]).push(key(w));data.words.splice(n,1);saved()}break
 case 'edit':return edit(n)
 case 'folders':screen='folders';break
 case 'new':return edit(-1,null,true)
 case 'folder':folder=n;screen='';query='';filter='Все';fav=false;break
 case 'deck':return begin(members(folder))
 case 'group':group=n;category='';query='';picked.clear();maxRows=60;break
 case 'start':case 'hist':case 'result':tab=0;screen=k;break
 case 'record':record=data.tests32[n];screen='result';break
 case 'resultList':sub=v;screen='list';break
 case 'wrong':return begin(record.wrong.map(s=>M.makeMap().get(s)).filter(Boolean))
 case 'maybe':filter='Вероятно знаю';folder=-1;fav=false;query='';tab=1;screen='';break
 case 'correct':{
  if(!confirm('Подтвердить знание слова «'+v+'»?'))return
  const q=record.checked.find(r=>r.en===v)
  if(q&&!q.ok){q.ok=true;if(!record.short)record.estimate=M.estimate(record);record.wrong=record.wrong.filter(x=>x!==v);if(!known(M.makeMap().get(v)))record.plus.push(v);M.put(dict.get(v),'Тест','yes');saved()}break
 }
 case 'restart':if(!confirm('Заменить незаконченный тест?'))return
 case 'full':case 'quick':
  if(k!=='restart'&&data.test32){screen='start';tab=0;break}
  data.test32=M.test(k==='quick');persist()
 case 'resume':tab=0;screen='question';break
 case 'skip':return answer('')
 case 'review':review=n;back=false;break
 case 'againAll':return begin(shuffleArray(data.words.filter(w=>!w.likely32)).slice(0,30))
 case 'flip':back=true;break
 case 'pickRu':back=options[n]===queue[pos].ru?'yes':'no';break
 case 'again':case 'easy':case 'hard':return grade(k)
 default:return
 }
 draw()
})
window.openVocabulary=i=>{M.importUnits();if(i!=null)switchTab(i);else if(tab===3&&pos>=queue.length)begin(dueWords());else draw()}
window.planWords=n=>{const seen=data.repeats?.[localDay()]||{};begin([...new Set([...dueWords(),...data.words.filter(w=>!w.likely32)])].filter(w=>!Object.hasOwn(seen,w.en)).slice(0,Math.max(0,n-Object.keys(seen).length)))}
window.refreshVocabulary=()=>switchTab(0)
window.openLikely32=()=>{switchTab(1);filter='Вероятно знаю';draw()}
window.importWords32=M.importUnits
M.importUnits()
switchTab(0)
})()
