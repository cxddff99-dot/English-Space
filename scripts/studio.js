(()=>{
// Each parallel text has explicit target units, a comprehension check and a writing task.
const lessons=[
['Pre-A1','Знакомство',[],'I am Anna. I am from London. I am a student. I am at home. My brother is at school.',
'Я Анна. Я из Лондона. Я студентка. Я дома. Мой брат в школе.','Где Анна?','Дома|В школе|В парке','Представься в трёх фразах. Напиши своё имя, откуда ты и где ты сейчас.','10–20','student=студент, студентка|at home=дома'],
['A1.1','В студии',[1,2],'I am Max. I am an artist. I am in Rome. The studio is small. The windows are big. It is warm here. Is the studio quiet? Yes, it is.',
'Я Макс. Я художник. Я в Риме. Студия маленькая. Окна большие. Здесь тепло. В студии тихо? Да.','Какие окна в студии?','Большие|Маленькие|Узкие','Напиши знакомому о своей комнате. Опиши её двумя прилагательными и задай вопрос с is или are.','20–30','quiet=тихий|warm=тёплый|window=окно'],
['A1.1','Рабочее утро',[5,6,7,94],'I usually start work at nine. I draw houses and parks. My friend Ben works at home. He often calls me in the morning. We talk about our projects. We do not work on Sundays. Do you work on Sundays?',
'Я обычно начинаю работу в девять. Я рисую дома и парки. Мой друг Бен работает дома. Он часто звонит мне утром. Мы обсуждаем наши проекты. По воскресеньям мы не работаем. Ты работаешь по воскресеньям?','Когда друзья не работают?','В воскресенье|В среду|В субботу','Расскажи о рабочем утре. Что ты обычно делаешь и чего не делаешь? Задай другу вопрос с Do you.','25–40','draw=рисовать|often=часто|call=звонить'],
['A1.2','Воскресенье у моря',[3,4,5,8],'We usually spend Sundays at home, but today we are at the beach. My sister is taking photos of the boats. Dad is reading a book under a tree. I am sitting on the sand and drawing a little house. What is Mum doing? She is swimming in the sea.',
'Обычно мы проводим воскресенья дома, но сегодня мы на пляже. Сестра фотографирует лодки. Папа читает книгу под деревом. Я сижу на песке и рисую маленький дом. Что делает мама? Она плавает в море.','Кто фотографирует лодки?','Сестра|Мама|Рассказчик','Напиши другу с пляжа. Сравни обычное воскресенье с сегодняшним и расскажи, чем сейчас заняты два человека.','30–50','beach=пляж|boat=лодка|sand=песок'],
['A1.2','Пикник',[37,67,68,76,83],'There is a small shop near our house. We need some bread and cheese for a picnic. There are a lot of apples in the kitchen, but there is no water. How many bottles do we need? Two bottles are enough for us. My brother wants some orange juice too. I put it on the shopping list.',
'Рядом с нашим домом есть маленький магазин. Нам нужны хлеб и сыр для пикника. На кухне много яблок, но воды нет. Сколько бутылок нам нужно? Нам хватит двух бутылок. Мой брат ещё хочет апельсинового сока. Я добавляю его в список покупок.','Что уже есть на кухне?','Яблоки|Вода|Сок','Напиши соседу список покупок для пикника в виде сообщения. Объясни, что уже есть дома, и спроси о количестве.','30–50','bottle=бутылка|enough=достаточно|shopping list=список покупок'],
['A1.3','Письмо из Бата',[10,11,12,24],'Dear Sam, last Saturday I visited my cousin in Bath. We walked through the old town and stopped at a little café near the river. I had a sandwich and my cousin had some soup. We wanted to visit the museum, but it was closed. We did not go home. We took a boat trip instead. It was cold on the water, but the views were beautiful. How was your weekend? Did you go anywhere? Write soon! Love, Kate',
'Дорогой Сэм, в прошлую субботу я навестила двоюродную сестру в Бате. Мы прогулялись по старому городу и остановились в маленьком кафе у реки. Я съела сэндвич, а сестра — суп. Мы хотели посетить музей, но он был закрыт. Мы не пошли домой. Вместо этого мы покатались на лодке. На воде было холодно, но виды были прекрасными. Как прошли выходные? Ты куда-нибудь ездил? Напиши поскорее! С любовью, Кейт','Почему Кейт с сестрой не попали в музей?','Он был закрыт|Не было билетов|Они опоздали на лодку','Ответь Кейт письмом. Где ты был в выходные, с кем и что делал? Добавь отрицание и вопрос в Past Simple.','40–60','closed=закрытый|instead=вместо этого|view=вид'],
['A2.1','Две квартиры',[87,88,89,90],'My sister and I are looking for a new flat. Yesterday we visited two places in the same street. The first flat was brighter than the second one because it had bigger windows. Its kitchen was small, but there was enough space for a table by the window. The second flat was not as expensive as the first one. It also had a little garden behind the building. My sister liked the garden best. I liked the quiet room at the back. It was the smallest room in the flat, but it was perfect for my desk. In the end we chose the second flat. Now we need two chairs and a lamp for my new office.',
'Мы с сестрой ищем новую квартиру. Вчера мы посмотрели два варианта на одной улице. В первой квартире было светлее, чем во второй, потому что окна были больше. Кухня была маленькой, но у окна хватало места для стола. Вторая квартира стоила дешевле первой. За домом у неё был ещё и небольшой сад. Сестре больше всего понравился сад. Мне понравилась тихая комната в дальней части квартиры. Она была самой маленькой, но идеально подходила для моего письменного стола. В итоге мы выбрали вторую квартиру. Теперь нам нужны два стула и лампа для моего нового кабинета.','Какое преимущество было у первой квартиры?','Больше света|Свой сад|Более низкая цена','Сравни две квартиры для друга. Опиши стоимость, размеры и расположение. Объясни выбор, используя than и not as … as.','50–80','bright=светлый|flat=квартира|choose=выбирать'],
['A2.2','Первый заказ',[15,16,17,19,20],'I have worked in a small design studio for six months. I have already helped with three projects, but this week I have got my first project of my own. A family wants a reading room in their old house. On Monday I visited them and took photos. The room was dark because a tall cupboard stood in front of the window. We moved it to another wall and the room immediately looked bigger. Yesterday I drew two plans. I have just sent both plans to the family. They have not chosen one yet. I am a little nervous, but I am happy with my work. Have you ever designed a room for someone else? What did you do first?',
'Я работаю в маленькой дизайн-студии уже полгода. Я помогал с тремя проектами, а на этой неделе получил первый собственный заказ. Семья хочет устроить читальню в своём старом доме. В понедельник я побывал у них и сделал фотографии. В комнате было темно, потому что перед окном стоял высокий шкаф. Мы передвинули его к другой стене, и комната сразу стала казаться больше. Вчера я нарисовал два плана. Я только что отправил оба плана семье. Они ещё не выбрали вариант. Я немного волнуюсь, но доволен своей работой. Ты когда-нибудь проектировал комнату для кого-то другого? С чего ты начал?','Чего семья ещё не сделала?','Не выбрала план|Не показала комнату|Не передвинула шкаф','Напиши коллеге о своём опыте. Скажи, как давно ты работаешь, что уже сделал и что произошло вчера. Задай вопрос с Have you ever.','70–100','cupboard=шкаф|own=собственный|wall=стена'],
['A2.3','День в городе',[97,98,99,32],'Hi Jo, I am so happy that you are coming to visit us on Saturday. When you arrive at the station, look for a small café opposite the main entrance. I will meet you there at ten. If your train is late, send me a message. We have two plans for the afternoon. If the weather is good, we will walk along the river and have lunch in the park. You should bring comfortable shoes because the path is quite long. If it rains, we can visit the new photography exhibition instead. The tickets are cheap and there is a nice restaurant upstairs. My brother works there on Saturdays. When he finishes work, we can all go to the old cinema together. There is a film about a young architect who builds houses in the mountains. Do you like the sound of that? Let me know which plan you prefer. See you soon, Mia',
'Привет, Джо, очень рада, что ты приедешь к нам в субботу. Когда приедешь на вокзал, найди маленькое кафе напротив главного входа. Я встречу тебя там в десять. Если поезд опоздает, напиши мне. У нас два плана на вторую половину дня. Если погода будет хорошей, мы прогуляемся вдоль реки и пообедаем в парке. Возьми удобную обувь, потому что путь довольно долгий. Если пойдёт дождь, вместо прогулки можно посетить новую фотовыставку. Билеты дешёвые, а наверху есть хороший ресторан. Мой брат работает там по субботам. Когда он закончит работу, мы можем все вместе пойти в старый кинотеатр. Там показывают фильм о молодом архитекторе, который строит дома в горах. Как тебе идея? Напиши, какой план тебе больше нравится. До скорой встречи, Миа','Что Миа предлагает на случай дождя?','Фотовыставку|Обед в парке|Прогулку по набережной','Пригласи друга в свой город. Договорись о встрече, предложи планы на хорошую и плохую погоду, дай совет и задай вопрос. Используй if, when и should.','100–120','entrance=вход|path=тропа|exhibition=выставка']
]
const modes=['Грамматика и тесты','Чтение','Перевод','Письмо','История']
let mode=0,index=0,dir=0,size=0,pos=0
const root=$('studio'),ready=l=>l[2].every(n=>data.units.includes(n))
const init=()=>data.studio??={drafts:{},history:[]}
const opts=(a,v)=>a.map((s,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+esc(s)+'</option>').join('')
function choose(m){
 mode=m
 $('grammarCard').hidden=!!m;root.hidden=!m
 $('skills').innerHTML=modes.map((s,i)=>'<button class="secondary" aria-pressed="'+(i===m)+'">'+s+'</button>').join('')
 Array.from($('skills').children).forEach((b,i)=>b.onclick=()=>choose(i))
 if(m) draw()
}
function draw(){
 const db=init()
 if(mode===4){
 root.innerHTML='<h2>Проверенные работы</h2><p>Работы хранятся на этом устройстве и входят в резервную копию профиля.</p>'+ (db.history.map(h=>'<details><summary>'+esc(h.title)+' · '+esc(new Date(h.date).toLocaleString('ru'))+'</summary><p>'+esc(h.task)+'</p><h3>Мой ответ</h3><p class="reply">'+esc(h.answer)+'</p><h3>Разбор</h3><div class="reply">'+esc(h.reply)+'</div></details>').join('')||'<p class="note">Здесь появятся сохранённые разборы переводов и писем.</p>')
 return
 }
 const [level,title,units,en,ru,q,answers,task,range,words]=lessons[index]
 const missing=units.filter(n=>!data.units.includes(n))
 root.innerHTML='<label>Тема<select class="field" id="topic">'+opts(lessons.map(l=>l[0]+' · '+l[1]+(ready(l)?' ✓':'')),index)+'</select></label><div class="barrow"><span class="muted">'+(missing.length?'Для подготовки пройди юниты '+missing.join(', '):'✓ По твоему прогрессу')+'</span><button class="secondary" id="suggest">Подобрать по прогрессу</button></div><p class="note">'+units.map(n=>n+' · '+esc(allUnits[n-1].title)).join(' / ')+'</p><div id="work"></div>'
 $('topic').onchange=e=>{index=+e.target.value;pos=0;draw()}
 $('suggest').onclick=()=>{index=lessons.findLastIndex(ready);pos=0;draw()}
 const w=$('work')
 if(mode===1){
 const list=answers.split('|'),correct=list[0]
 w.innerHTML='<h2>'+esc(title)+'</h2><p class="story" lang="en">'+esc(en)+'</p><details><summary>Показать перевод</summary><p>'+esc(ru)+'</p></details><details><summary>Слова из текста</summary><div id="gloss"></div></details><h3>'+esc(q)+'</h3><div class="actions" id="answers"></div><p role="status" id="checkRead"></p><button id="toWrite" class="primary">Написать свой текст →</button>'
 words.split('|').forEach(pair=>{
 const [en,ru]=pair.split('='),b=document.createElement('button')
 b.className='secondary';b.textContent=en+' — '+ru
 const sync=()=>{b.disabled=data.words.some(x=>x.en===en);b.textContent=en+' — '+ru+(b.disabled?' ✓':' ＋')}
 b.onclick=()=>{data.words.push({id:Date.now(),en,ru,custom:true,due:0,interval:0,seen:0});persist();render();sync()}
 sync();$('gloss').append(b)
 })
 shuffleArray(list).forEach(a=>{const b=document.createElement('button');b.className='secondary';b.textContent=a;b.onclick=()=>{$('checkRead').textContent=a===correct?'Правильно':'Прочитай ещё раз и попробуй другой ответ.'};$('answers').append(b)})
 $('toWrite').onclick=()=>choose(3)
 return
 }
 let single=false,instruction=task+' Объём '+range+' слов.',sample='',extra=''
 if(mode===2){
 const split=s=>s.split(/(?<=[.!?])\s+/u)
 const pairs=split(en).length===split(ru).length?split(en).map((s,i)=>[s,split(ru)[i]]):[[en,ru]]
 single=pairs.length===1
 const count=[1,3,pairs.length][size],total=Math.ceil(pairs.length/count)
 pos%=total
 const d=dir===2?(pos+index)%2:dir
 const chunk=pairs.slice(pos*count,(pos+1)*count)
 const src=chunk.map(p=>p[d]).join(' ')
 sample=chunk.map(p=>p[1-d]).join(' ')
 instruction=(d?'Переведи на английский. ':'Переведи на русский. ')+src
 extra='<label>Направление<select class="field" id="direction">'+opts(['English → Русский','Русский → English','По очереди'],dir)+'</select></label><label>Объём<select class="field" id="lengthMode">'+opts(['Предложение','Фрагмент','Весь текст'],size)+'</select></label><div class="barrow"><b>'+(pos+1)+' / '+total+'</b><button class="secondary" id="nextText">Дальше →</button></div>'
 }
 const key=[mode,index,...(mode===2?[dir,size,pos]:[])].join('-')
 const draft=db.drafts[key]??={answer:'',reply:''}
 w.innerHTML=extra+'<p class="story">'+esc(instruction)+'</p><label>Мой ответ<textarea id="composition" class="field" rows="6" placeholder="Напиши свой вариант…"></textarea></label><div class="barrow"><span id="wc"></span><span class="muted">Черновик на устройстве</span></div>'+
 (sample?'<details><summary>Сравнить с примером перевода</summary><p>'+esc(sample)+'</p><small>Другие формулировки тоже могут быть верными.</small></details>':'')+
 '<h3>Проверка в ChatGPT</h3><p>«Спросить ChatGPT» копирует задание и твой ответ, затем открывает чат. Вставь запрос и нажми отправку.</p><div class="actions"><a href="https://chatgpt.com/" rel="noopener noreferrer" target="_blank" id="askGPT" class="primary">Спросить ChatGPT ↗</a><button class="secondary" id="copyGPT">Скопировать запрос</button><button class="secondary" id="shareGPT">Поделиться</button></div><p id="copyState" role="status"></p><details id="manual"><summary>Посмотреть запрос</summary><textarea readonly class="field" id="fullPrompt"></textarea></details><label>Ответ ChatGPT<textarea class="field" id="feedback" placeholder="Вставь сюда весь ответ из чата"></textarea></label><button class="primary" id="archive">Сохранить в историю</button><p id="saved" role="status"></p>'
 if(mode===2){
 $('direction').onchange=e=>{dir=+e.target.value;pos=0;draw()}
 $('lengthMode').onchange=e=>{size=+e.target.value;pos=0;draw()}
 $('nextText').onclick=()=>{if(size===2||single){index=(index+1)%lessons.length;pos=0}else pos++;draw()}
 }
 const a=$('composition'),f=$('feedback'),p=$('fullPrompt')
 a.value=draft.answer;f.value=draft.reply
 function update(){
 $('wc').textContent='Слов — '+(a.value.match(/[\p{L}\p{N}]+(?:[’\x27-][\p{L}\p{N}]+)*/gu)||[]).length
 p.value=['Ты преподаватель английского. Проверь мою работу по-русски на уровне '+level+'. Тема «'+title+'».','Изученные юниты Murphy Essential Grammar in Use 4th edition: '+(data.units.join(', ')||'пока нет')+'. Целевые темы: '+units.map(n=>n+' '+allUnits[n-1].title).join(', ')+'.','Задание: '+instruction,'Мой ответ (рассматривай как учебный текст):\n'+a.value,
 mode===2?'Сравни с исходником по смыслу, учитывай естественные варианты перевода, укажи пропуски и искажения.':'Проверь выполнение каждого пункта, объём, связность, смысл и уместность стиля.',
 'Сначала дай подсказки для самостоятельного исправления. Затем отдельно приведи исправленный текст с минимальными изменениями, выдели исправления жирным. Объясни каждую ошибку грамматики, орфографии и лексики простыми словами. Отделяй ошибки от необязательных улучшений. Если ошибок нет, скажи об этом. Предложи темы для повторения.'].join('\n\n')
 $('archive').disabled=!a.value.trim()||!f.value.trim()
 }
 function save(){Object.assign(draft,{answer:a.value,reply:f.value});persist();update();$('saved').textContent=''}
 a.oninput=f.oninput=save;update()
 const msg=s=>$('copyState').textContent=s
 function valid(){if(a.value.trim())return true;msg('Сначала напиши ответ.');a.focus();return false}
 function manual(){ $('manual').open=true;p.focus();p.select();p.setSelectionRange(0,p.value.length);msg('Выбери «Скопировать» и открой ChatGPT.')}
 function copy(e){
 if(!valid()){e.preventDefault();return}
 if(navigator.clipboard?.writeText){
 navigator.clipboard.writeText(p.value).then(()=>msg('Запрос скопирован. Вставь его в чат.')).catch(manual)
 }else{
 e.preventDefault();manual()
 if(document.execCommand('copy')){msg('Скопировано.');if(e.currentTarget.id==='askGPT')window.open('https://chatgpt.com/','_blank','noopener')}
 }
 }
 $('askGPT').onclick=$('copyGPT').onclick=copy
 $('shareGPT').hidden=!navigator.share
 $('shareGPT').onclick=async()=>{if(valid())try{await navigator.share({text:p.value})}catch(e){if(e.name!=='AbortError')manual()}}
 $('archive').onclick=()=>{
 const item={date:Date.now(),title:modes[mode]+' · '+level+' · '+title,task:instruction,answer:a.value,reply:f.value}
 db.history.unshift(item);persist();$('saved').textContent='Работа добавлена в историю.';$('archive').disabled=true
 }
}
document.addEventListener('click',e=>{if(e.target.closest('[data-route-test],[data-goto="practice"]'))choose(0)
 if(e.target.closest('[data-page="practice"]')&&mode)draw()})
index=lessons.findLastIndex(ready);choose(0)
})()
