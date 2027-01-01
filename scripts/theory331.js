/* English Space 3.3.1 — theory presentation only. No persistent state. */
function theory331Text(s){
  const [main,...sub]=String(s).split('::');
  const mark=x=>x.split('~').map((part,i)=>i%2?'<strong class="theory331-key">'+esc(part)+'</strong>':esc(part)).join('');
  return mark(main)+(sub.length?'<span class="theory331-sub">'+mark(sub.join('::'))+'</span>':'');
}
function theory331Section(title,body){return '<section class="theory-block"><h3>'+esc(title)+'</h3>'+body+'</section>'}
function theory331Table(t){
 return theory331Section(t.title,'<div class="theory-table theory331-table" role="region" aria-label="'+esc(t.title)+'" tabindex="0"><table aria-label="'+esc(t.title)+'"><thead><tr>'+t.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+theory331Text(v)+'</th>':'<td data-label="'+esc(t.headers[i])+'">'+theory331Text(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>')
}
function theory331Timeline(n){
 const data={
  8:{title:'Обычно или сейчас?',rows:[
    ['Present Simple','She works every day. — Она работает каждый день.','habit',[12,32,52,72,92]],
    ['Present Continuous','She is working now. — Она сейчас работает.','range',[36,64]]
  ]},
  14:{title:'Два действия в одном прошлом моменте',rows:[
    ['I was reading','Длительный процесс в прошлом.','range',[8,64]],
    ['The phone rang','Событие внутри этого процесса.','point',[40]]
  ],past:true},
  19:{title:'Точка отсчёта и период',rows:[
    ['since Monday','Начальная точка: с понедельника.','start',[16,100]],
    ['for five days','Длительность: в течение пяти дней.','range',[16,100]],
    ['five days ago','От текущего момента назад: пять дней назад.','point',[16]]
  ]},
  20:{title:'Прошлое и связь с настоящим',rows:[
    ['Past Simple','I lost my wallet yesterday. — Законченное время в прошлом.','point',[22]],
    ['Present Perfect','I have lost my wallet. — Сейчас кошелька нет.','link',[22,100]]
  ]},
  36:{title:'Раньше и сейчас',rows:[
    ['used to','I used to wear glasses. — Раньше я носил очки.','habit',[8,18,28,38,48]],
    ['now','I don’t wear glasses now. — Сейчас не ношу.','point',[100]]
  ]},
  104:{title:'Как читать период времени',rows:[
    ['from 9 to 5','Два предела: с девяти до пяти.','range',[15,82]],
    ['until 5','Конец: до пяти.','end',[15,82]],
    ['for two hours','Длина периода: два часа.','range',[35,65]]
  ],clock:true}
 }[n];
 if(n===103)return theory331Section('От точного времени к большому периоду','<div class="theory331-scale">'+[['at','7:30','точное время'],['on','Monday','день / дата'],['in','April','месяц / год']].map(([a,b,c])=>'<div><strong class="theory331-key">'+a+'</strong><b>'+b+'</b><span>'+c+'</span></div>').join('')+'</div>');
 if(!data)return '';
 const bar=(a,b)=>'<i class="theory331-range" style="--at:'+a+'%;--width:'+(b-a)+'%"></i>';
 const dot=a=>'<i class="theory331-dot" style="--at:'+a+'%"></i>';
 return theory331Section(data.title,'<div class="theory331-timeline">'+data.rows.map(([label,desc,kind,pts])=>{
  let marks=kind==='habit'?pts.map(dot).join(''):kind==='point'?dot(pts[0]):bar(...pts)+(kind==='start'?dot(pts[0]):kind==='end'?dot(pts[1]):kind==='link'?dot(pts[0])+dot(pts[1]):'');
  // Tracks are illustrative relative positions, not a quantitative scale.
  return '<div class="theory331-timerow"><b>'+esc(label)+'</b><div class="theory331-track" aria-hidden="true">'+(!data.past&&!data.clock?'<i class="theory331-now" style="--at:'+(n===8?50:100)+'%"></i>':'')+marks+'</div><span class="theory331-caption">'+esc(desc)+'</span></div>';
 }).join('')+(n===8?'<div class="theory331-axis three"><span>Раньше</span><span>Сейчас</span><span>Позже</span></div>':'<div class="theory331-axis"><span>'+(data.clock?'Начало':'Раньше')+'</span><span>'+(data.past?'Один прошлый период':data.clock?'Конец':'Сейчас')+'</span></div>')+'</div>');
}
function theory331Mini(u,item,tip){
 if(!item||item.correct===item.wrong)return '';
 const correctIndex=u.n%2, options=correctIndex?[item.wrong,item.correct]:[item.correct,item.wrong];
 return theory331Section('Проверь себя','<div class="theory331-mini" data-correct="'+correctIndex+'"><p>'+esc(item.ru)+'</p><p class="theory331-prompt">'+esc(item.pre)+'<strong class="theory331-key">___</strong>'+esc(item.post)+'</p><div class="theory331-options" role="group" aria-label="Выбери правильный вариант">'+options.map((a,i)=>'<button type="button" class="theory331-answer" data-theory331-choice="'+i+'" aria-pressed="false">'+esc(a)+'</button>').join('')+'</div><div class="theory331-feedback" role="status" aria-live="polite" hidden></div><template class="theory331-solution"><p><b>'+esc(sentenceFor(item))+'</b></p><p>'+esc(tip)+'</p></template></div>');
}
// The expanded explanations are the main lesson. Keep the summaries for
// self-check feedback and other screens, not as a second introduction.
function lessonSections337(u){
 const sections=u.details.map(pair=>pair.slice());
 switch(u.n){
 case 1:return [
   ['Когда нужен be','В английском описанию нужен глагол, даже если на русском его не слышно. «Я дома» — I am at home. «Мне 25 лет» — I am 25 years old. «Я дизайнер» — I am a designer. Перед названием профессии в единственном числе обычно нужен a или an.'],
   ['Как выбрать форму','Замени имя или группу местоимением. My brother соответствует he, а my brother and I — we. В I am hungry слово hungry описывает состояние. В I eat действие уже выражено глаголом eat, поэтому am перед ним не ставят.'],
   ['Варианты отрицания',"Можно сократить глагол или соединить его с not. She’s not и she isn’t означают одно и то же, как they’re not и they aren’t. Для I am not обычное сокращение — I’m not."],
   sections[3]
 ];
 case 2:return [
   ['Как построить вопрос','Перенеси am, is или are перед всей группой, которая называет человека или предмет. Your new shoes are here. → Are your new shoes here? Добавлять do или does не нужно.'],
   sections[1],
   ['Как ответить','На вопрос с you отвечай от своего лица с I или we. В утвердительном ответе оставь полную форму глагола — Yes, I am. В отрицательном можно сократить — No, I’m not.'],
   sections[3]
 ];
 case 3:sections[1][1]='Поставь am, is или are перед глаголом с -ing. В отрицании добавь not сразу после формы be. Конечное немое e обычно исчезает (make → making). После короткой ударной гласной конечная согласная часто удваивается (run → running). В lie → lying буквы ie заменяются на y, а в play → playing буква y сохраняется.';break;
 case 5:sections[0][1]='Present Simple описывает привычки, предпочтения и факты. '+sections[0][1];break;
 case 111:sections[1][1]=sections[1][1].replace('on holiday и on the phone','on holiday, on TV и on the phone');break;
 case 37:return [
   ['Как сообщить, что что-то есть','«В комнате стол» по-английски начинается с there is. Сначала сообщи о наличии предмета, затем назови его и укажи место. There is a table in the room.'],
   ['Как выбрать форму','С одним предметом или неисчисляемым существительным используй is, с несколькими предметами — are. В вопросе перенеси is или are перед there. Для отрицания добавь not к глаголу.'],
   ['Когда предмет уже знаком','Если собеседник уже знает о столе и спрашивает, где он, начни с самого предмета. The table is by the window. — Стол у окна. Здесь можно заменить The table на It.']
 ];
 case 109:return [
   ['Как описать расположение','Назови предмет, добавь форму be и укажи его положение относительно ориентира. The chair is next to the window. — Стул прямо рядом с окном. Слово near допускает некоторое расстояние, а next to и beside означают непосредственную близость.'],
   ['Напротив или между','Если два здания стоят по разные стороны дороги, удобно сказать opposite. Если магазин расположен между двумя зданиями, соедини названия ориентиров словом and — between the bank and the café.'],
   ['Как соединять слова','В in front of и next to нужны все части. После behind и under сразу ставь ориентир, без of. Если ориентир — человек, используй объектную форму местоимения, например behind me или in front of us.']
 ];
 }
 return sections;
}
// Extra distinctions that are easy to miss in a form table.
const lessonNotes337={
 1:'Вопросы с be разбираются в Unit 2, а выбор a или an — в Unit 65.',
 5:'Сравни I work here («Я здесь работаю») и I’m working here this week («На этой неделе я работаю здесь»).',
 7:'Если в утверждении уже есть форма be, перенеси её в начало вопроса. She is tired. → Is she tired?',
 9:'В I’ve got a bike слово got не обозначает прошлое. Для действия «завтракать» используй have breakfast без got.',
 10:'Вопрос о состоянии начинается с was или were. Вопрос о действии в прошлом с did разбирается в Unit 12.',
 11:'Утверждение She went home превращается в вопрос Did she go home? Изменение формы после did разбирается в Unit 12.',
 15:'Сравни формы одного глагола в разных временах. I saw him yesterday. — Я видел его вчера. I’ve seen him before. — Я его раньше видел.',
 17:'Когда собеседник уточняет конкретное время поездки, переходи к Past Simple. When did you go there?',
 23:'В Do you do yoga? первое do помогает задать вопрос, второе входит в выражение «заниматься йогой».',
 27:'В британском английском с I и we встречается shall. Вопросы Shall I…? и Shall we…? разбираются в Unit 28.',
 33:'You don’t have to come. — Можешь не приходить. You mustn’t come. — Тебе нельзя приходить.',
 41:'Для I am есть особый вариант вопроса с подтверждением. I’m late, aren’t I? — Я опоздал, да?',
 44:'Если спрашиваешь, кто сам совершил действие, возможен вопрос без did. Who called? — Кто звонил? Подробнее в Unit 45.',
 47:'Когда выбор понятен из ситуации, можно услышать и What colour…?, и Which colour…? Второй вопрос сильнее подчёркивает выбор из предложенных вариантов.',
 48:'It takes me an hour to get there. — На дорогу у меня уходит час. I spend an hour on the bus. — Я провожу час в автобусе.',
 50:'Сравни две формы пересказа фразы «I do yoga». She said she did yoga. She told me she did yoga. В обоих случаях do изменилось на did.',
 55:'Go swimming и go for a swim можно перевести одинаково — «сходить поплавать».',
 61:'Для its обычно нет самостоятельного притяжательного варианта. Если речь о предмете, повтори существительное или переформулируй фразу.',
 63:'В повседневных действиях вроде умывания возвратное местоимение часто опускают. I washed and got dressed. — Я умылся и оделся.',
 66:'Окончание -f меняется не у всех слов. Сравни shelf → shelves и roof → roofs.',
 70:'Определённый артикль возможен и перед неисчисляемым словом. The water in this bottle is cold. — Вода в этой бутылке холодная.',
 72:'Названия языков после speak обычно употребляются без артикля. She speaks English. — Она говорит по-английски.',
 74:'Расстояние бывает и смысловым. В That was fun! слово that отсылает к событию, которое только что закончилось.',
 75:'С прилагательным можно сказать a red one или an old one. После these и those слово ones часто опускают. I like those. — Мне нравятся вон те.',
 83:'Если спрашиваешь о числе предметов, назови их сразу после how many. How many seats are there? — Сколько мест?',
 98:'Сравни прямой вопрос When will you call? и обещание I’ll call when I arrive. В первом случае when означает «когда?», во втором оно связывает два события.',
 106:'Русское «на» переводится по-разному. На стене — on the wall, на остановке — at the bus stop, на фотографии — in the photo.',
 111:'The card was made by hand. — Открытку сделали вручную. The card was made by Anna. — Открытку сделала Анна. В первом случае by указывает на способ, во втором — на исполнителя.',
 8:'Сравни I know the answer now и I’m writing the answer now. Состояние know остаётся в Simple, как обычно бывает и с like.',
 21:'С I в настоящем времени используется am. I am paid every Friday. — Мне платят каждую пятницу.',
 23:'В прошлом be принимает форму was или were, have меняется на had, а do — на did.',
 40:'В ответе о будущем можно оставить только will. Will you come? — Yes, I will.',
 56:'Как и в get home, перед here и there предлог не нужен. How did you get here? — Как ты сюда добрался?',
 64:'С неодушевлёнными предметами часто используют of. Сравни the roof of the house (крыша дома) и my brother’s house (дом моего брата).',
 71:'В сочетании go to the doctor артикль сохраняется. I need to go to the doctor. — Мне нужно сходить к врачу.',
 73:'В названиях со словом Republic часто встречается the, например the Czech Republic.',
 85:'После taste и smell признак можно выразить прилагательным. The soup tastes good. — Суп вкусный.',
 112:'Сравни angry with a friend («сердиться на друга») и sorry for the delay («сожалеть о задержке»).',
 113:'Ask for означает «попросить что-то». She asked for a glass of water. — Она попросила стакан воды.',
 114:'Время выражает сам глагол. I get up early. → Yesterday I got up late.'
};
function renderTheory331(u,revised){
 const lesson=theory331[u.n-1];
 const mistakes=theoryMistakes(u);
 let theory=lessonSections337(u).map(([title,body])=>theory331Section(title,'<p>'+esc(body)+'</p>')).join('');
 theory+=theory331Timeline(u.n);
 theory+=lesson.tables.map(theory331Table).join('');
 const forms=lesson.tables.flatMap(t=>t.rows.flat()).join(' ');
 const glossary=[
  [/\bV\b(?![-\w])/,'V — начальная форма (work, go)'],
  [/\bV2\b/,'V2 — прошедшая форма (worked, went)'],
  [/\bV3\b/,'V3 — третья форма (worked, gone)'],
  [/\bV-ing\b/,'V-ing — форма с -ing (working, going)'],
  [/\bV-s\b/,'V-s — глагол с -s / -es (works, goes)']
 ].filter(([rx])=>rx.test(forms)).map(([,label])=>label);
 if(glossary.length)theory+='<p class="muted theory331-notation">'+esc(glossary.join(' · '))+'</p>';
 if(u.n===7)theory+=theory331Section('Порядок слов','<div class="theory331-formula">'+['Where','does','she','live?'].map(x=>'<span>'+esc(x)+'</span>').join('<span class="theory331-plus" aria-hidden="true">+</span>')+'</div><p class="muted">Где она живёт?</p>');
 if(lessonNotes337[u.n])theory+=theory331Section('Важно запомнить','<p class="theory331-tip">'+esc(lessonNotes337[u.n])+'</p>');
 const examples=new Map();
 function addExample(en,ru,html,why){
   const entry=examples.get(en)||{html:html||esc(en),ru:'',notes:new Set()};
   if(ru&&!entry.ru)entry.ru=ru;
   if(why)entry.notes.add(why);
   examples.set(en,entry);
 }
 for(const x of revised.examples.slice(1))addExample(sentenceFor(x),x.ru,esc(x.pre)+'<strong class="theory331-key">'+esc(x.correct)+'</strong>'+esc(x.post));
 for(const [en,ru] of theoryExamples(u))addExample(en,ru);
 for(const [ru,en,why] of u.context25||[]){
   if(!ru&&mistakes.some(([,good,note])=>good===en&&note===why))continue;
   addExample(en,ru,null,why);
 }
 let cards='';
 for(const [en,{html,ru,notes}] of examples){
   if(!ru&&!notes.size&&mistakes.some(([,good])=>good===en))continue;
   cards+='<div class="example">'+html+(ru?'<br><span class="muted">'+esc(ru)+'</span>':'')+
     [...notes].map(note=>'<p class="note">'+esc(note)+'</p>').join('')+'</div>';
 }
 theory+=theory331Section('Примеры',cards);
 theory+=theory331Section('Типичные ошибки',mistakes.map(([bad,good,why])=>'<div class="mistake"><p><span class="error-text">'+esc(bad)+'</span></p><p><b>'+esc(good)+'</b></p><p class="note">'+esc(why)+'</p></div>').join(''));
 theory+=theory331Mini(u,revised.examples[0],revised.focus);
 return {theory,examples:''};
}
function theory331Choice(button){
 const mini=button.closest('.theory331-mini');
 if(!mini)return;
 const correct=mini.dataset.correct===button.dataset.theory331Choice;
 for(const b of mini.querySelectorAll('[data-theory331-choice]')){
  b.setAttribute('aria-pressed',String(b===button));b.classList.toggle('is-right',b===button&&correct);b.classList.toggle('is-wrong',b===button&&!correct);
 }
 const feedback=mini.querySelector('.theory331-feedback');
 feedback.textContent='';
 const status=document.createElement('b');status.textContent=correct?'Правильно!':'Пока неверно. Правильный вариант:';
 feedback.append(status,mini.querySelector('.theory331-solution').content.cloneNode(true));
 feedback.classList.toggle('is-right',correct);feedback.classList.toggle('is-wrong',!correct);feedback.hidden=false;
}
if(typeof document!=='undefined')document.getElementById('unitTheory')?.addEventListener('click',e=>{
 const button=e.target.closest('[data-theory331-choice]');
 if(button)theory331Choice(button);
});
