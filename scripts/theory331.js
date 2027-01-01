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
function theory331Example(en,ru){return '<div class="example">'+en+'<br><span class="muted">'+esc(ru)+'</span></div>'}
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
function renderTheory331(u,revised){
 const lesson=theory331[u.n-1];
 const fresh=revised.examples.slice(1).map(x=>[sentenceFor(x),x.ru]);
 const examples=[...new Map([...fresh,...theoryExamples(u)].map(x=>[x[0],x])).values()];
 let theory=theory331Section('Главное правило','<p>'+esc(revised.focus)+'</p>');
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
 theory+=theory331Section('Важно запомнить','<p class="theory331-tip">'+esc(lesson.tip)+'</p>');
 theory+=theory331Section('Примеры с переводом',revised.examples.slice(1).map(x=>theory331Example(esc(x.pre)+'<strong class="theory331-key">'+esc(x.correct)+'</strong>'+esc(x.post),x.ru)).join(''));
 let detail=theory331Section('Как это работает','<p>'+esc(u.rule)+'</p>');
 for(const [heading,body] of u.details||[])detail+=theory331Section(heading,'<p>'+esc(body)+'</p>');
 if(u.context25)detail+=theory331Section('Правило в контексте',u.context25.map(([ru,en,why])=>'<div class="mistake"><p>'+esc(ru)+'</p><p><b>'+esc(en)+'</b></p><p class="note">'+esc(why)+'</p></div>').join(''));
 theory+='<details class="theory331-detail"><summary>Подробнее о правиле</summary>'+detail+'</details>';
 theory+=theory331Section('Типичные ошибки',theoryMistakes(u).map(([bad,good,why])=>'<div class="mistake"><p><span class="error-text">'+esc(bad)+'</span></p><p><b>'+esc(good)+'</b></p><p class="note">'+esc(why)+'</p></div>').join(''));
 theory+=theory331Mini(u,revised.examples[0],revised.focus);
 const remaining=examples.filter(([en])=>!fresh.some(([f])=>f===en));
 return {theory,examples:remaining.length?'<details class="theory331-detail"><summary>Другие примеры с переводом</summary>'+remaining.map(([en,ru])=>theory331Example('<b>'+esc(en)+'</b>',ru)).join('')+'</details>':''};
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
