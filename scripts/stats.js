(()=>{
let tab=0,period=0,offset=0,chosen=0,ix=0,focus=0,year=new Date().getFullYear()
const sum=arr=>arr.reduce((a,b)=>a+b,0),values=o=>Object.values(o||{}),fmt=s=>s>0&&s<60?'< 1 мин':(s>=3600?Math.floor(s/3600)+' ч ':'')+Math.floor(s%3600/60)+' мин'
const date=(d,n=0)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12)
const label=d=>d.toLocaleDateString('ru',{day:'numeric',month:'short'})
const percent=(x,n)=>n?Math.round(x*100/n)+'%':'—'
const ratio=rows=>percent(rows.filter(r=>r.state===1).length,rows.length)
const name=n=>'Unit '+n+' · '+esc(shortTitle[n-1])
const metric=items=>'<section class="esMetrics m31" style="--nc:'+items.length+'">'+items.map(([t,v,d])=>'<div>'+t+'<b>'+v+'</b><small>'+d+'</small></div>').join('')+'</section>'
const pair=(a,b)=>'<section class="cols31"><article>'+a+'</article><article>'+b+'</article></section>'
const row=(a,b,id='')=>'<button class="sr31" '+(id?'data-op="'+id+'"':'disabled')+'><span>'+a+'</span><b>'+b+'</b></button>'
const btn=(a,id,c='esLink')=>'<button class="'+c+'" data-op="'+id+'">'+a+'</button>'
const donut=(t,v,s)=>'<div class="donut31" style="--pc:'+v+'%"><div><strong>'+t+'</strong><small>'+s+'</small></div></div>'
function lineChart(labels,vals){
 if(vals.length<2)return plot(labels,vals,'Слова без даты включены в начальное значение',' слов')
 const min=Math.min(...vals),max=Math.max(...vals),w=Math.max(350,vals.length*54)
 const pts=vals.map((v,i)=>[26+i*(w-52)/(vals.length-1),140-95*(v-min)/Math.max(1,max-min)])
 return '<div class="heatScroll"><svg width="100%" viewBox="0 0 '+w+' 194" style="min-width:'+Math.min(52*vals.length,w)+'px;color:var(--ink)"><polygon points="26,160 '+pts.join(' ')+' '+(w-26)+',160" fill="var(--green2)"/><polyline points="'+pts.join(' ')+'" fill="none" stroke="var(--green)" stroke-width="2"/>'+pts.map(([x,y],i)=>'<g data-op="day:'+i+'" style="cursor:pointer" text-anchor="middle" fill="currentColor" font-size="12"><rect x="'+(x-24)+'" width="48" height="194" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="var(--green)"/><text x="'+x+'" y="'+(y-12)+'">'+vals[i]+'</text><text x="'+x+'" y="185">'+labels[i]+'</text></g>').join('')+'</svg></div><small>Слова без даты включены в начальное значение</small>'
}
function breakdown(parts,total){
 const colors=['#1549fc','#5485fa','#89a9ff','#aabfff','#c8d6ff','#7295d7','#8796af']
 let sum=0
 const stops=Object.entries(parts).map(([k,s],i)=>{const a=sum;sum+=100*s/total;return colors[i%colors.length]+' '+a+'% '+sum+'%'})
 return '<section class="row31"><div class="donut31" style="background:'+(total?'conic-gradient('+stops.join(',')+')':'var(--soft)')+'"><div><strong>'+Math.round(total/60)+'</strong><small>минут</small></div></div><section>'+Object.entries(parts).map(([k,s],i)=>row('<span style="color:'+colors[i%colors.length]+'">●</span> '+k,fmt(s))).join('')+'</section></section>'
}
const title=s=>'<h2>'+s+'</h2>'
const list=(s,a)=>title(s)+(a.join('')||'<p class="muted">Пока нет данных за этот период</p>')
function plot(arr,vals,t,units=' мин'){
 const max=Math.max(1,...vals)
 return '<div class="plot31">'+arr.map((l,i)=>'<button data-op="day:'+i+'" title="'+esc(l+' · '+vals[i]+units)+'"><b>'+vals[i]+'</b><i style="height:'+Math.max(2,118*vals[i]/max)+'px"></i><small>'+l+'</small></button>').join('')+'</div><small>'+t+'</small>'
}
function history(courseOnly=false){
 const h=[...(courseOnly?[]:data.attempts26||[]),...(data.course31||[])].sort((a,b)=>b.date-a.date)
 return h.flatMap(a=>a.rows.map(r=>({...r,day:localDay(new Date(a.date)),date:a.date}))).filter(r=>r.state!==-1)
}
function render(root){
 const now=new Date(),len=[7,30,365,0][period],end=date(now,-offset*len),start=date(end,1-len),from=len?localDay(start):'',to=localDay(end)
 const inRange=d=>d>=from&&d<=to
 const all=history(tab===1),rows=all.filter(r=>inRange(r.day)),daily=data.activity||{},scores=data.scoresByDate||{}
 const secs=(a,b)=>sum(Object.entries(daily).filter(([k])=>k>=a&&k<=b).map(x=>Number(x[1])))
 const times=Object.keys(daily).filter(k=>inRange(k)&&daily[k]>0),total=secs(from,to)
 function calc(a,b){
  const q={right:0,total:0}
  const inc=s=>{q.right+=s.right;q.total+=s.total}
  for(const [k,v] of Object.entries(scores))if(k>=a&&k<=b)inc(v)
  for(const h of data.attempts26||[])if(!h.tracked30&&localDay(new Date(h.date))>=a&&localDay(new Date(h.date))<=b)inc({right:h.right,total:h.rows.filter(r=>r.state!==-1).length})
  return q
 }
 const q=len?calc(from,to):data.quiz,prevA=localDay(date(start,-len)),prevB=localDay(date(start,-1)),old=calc(prevA,prevB)
 const units=Array.from({length:115},(_,i)=>i+1),by=(n,ls=rows)=>ls.filter(r=>r.n===n)
 const mistakes=rows.filter(r=>r.state===0),topics=units.filter(n=>by(n,mistakes).length).sort((a,b)=>by(b,mistakes).length-by(a,mistakes).length)
 const n=chosen||(tab===1?(data.units.at(-1)||1):topics[0]||data.lastUnit||1),weak=topics[0]||dueReviewUnits()[0]||selectedUnit()
 const days=len?Array.from({length:len},(_,i)=>date(start,i)):Array.from(new Set([...Object.keys(daily),...Object.keys(scores)])).sort().map(k=>new Date(k+'T12:00'))
 const buckets=[]
 for(let i=0;i<days.length;i++){
  const d=days[i],k=localDay(d),key=len===7?d.toLocaleDateString('ru',{weekday:'short'}):len===30?Math.floor(i/5):k.slice(0,7)
  if(buckets.at(-1)?.key!==key)buckets.push({key,d,k,last:k})
  buckets.at(-1).last=k
 }
 const labels=buckets.map(g=>len===7?g.key:len===30?label(g.d):g.d.toLocaleDateString('ru',{month:'short',year:'2-digit'}))
 const delta=(x,u='')=>len?(x>0?'+':'')+x+u:''
 const nav=['Общая','Грамматика','Словарь','Ошибки','Активность']
 const options=['7 дней','30 дней','365 дней','Всё время']
 let out='<header class="statsHead31"><div>'+nav.map((v,i)=>btn(v,'tab:'+i,i===tab?'sel31':'')).join('')+'</div><section class="date31">'+(tab===4?btn('‹','prev')+year+btn('›','next'): (len?btn('‹','prev')+label(start)+' – '+label(end)+btn('›','next'):'')+'<select id="period31">'+options.map((v,i)=>'<option '+(period===i?'selected':'')+'>'+v+'</option>').join('')+'</select>')+'</section></header>'
 const tip=(msg,action='')=>'<section class="banner31">'+lexArt('pen','cat31')+'<section>'+msg+'</section>'+action+'</section>'
 let selectedDay=[]
 if(tab===0){
  const change=old.total&&q.total?delta(Math.round(100*q.right/q.total-100*old.right/old.total),' п. п.'):''
  const passed=len?data.units.filter(n=>data.unitReviews?.[n]?.completed&&inRange(localDay(new Date(data.unitReviews[n].completed)))).length:data.units.length
  out+=metric([['Время занятий',fmt(total),delta(Math.round((total-secs(prevA,prevB))/60),' мин')],['Ответы',q.total,delta(q.total-old.total)],['Точность',percent(q.right,q.total),change],['Пройдено юнитов',passed,'Всего '+data.units.length+' из 115'],['Дней занятий',times.length,len?'из '+len:'']])
  out+=pair(title('Время занятий')+plot(labels,buckets.map(g=>Math.round(secs(g.k,g.last)/60)),'В минутах · выбери столбец'),title('Результаты')+'<section class="row31">'+donut(percent(q.right,q.total),q.total?100*q.right/q.total:0,'точность')+'<section>'+row('Верно',q.right)+row('С ошибками',q.total-q.right,'tab:3')+row('Всего',q.total)+'</section></section>')
  out+='<div id="day31"></div>'+row('Добавлено слов',data.words.filter(w=>!w.likely32&&w.added31&&inRange(localDay(new Date(w.added31)))).length,'tab:2')
  if(topics.length)out+=row('Больше всего ошибок',name(weak)+' →','tab:3')
  const msg=q.total?'Верно '+q.right+' из '+q.total+'. '+(change?'Изменение точности за период — '+change+'. ':'')+(topics.length?'Стоит повторить '+name(weak)+'.':'Можно закрепить пройденное.'):'Начни с короткой тренировки. Результаты появятся после проверки.'
  out+=tip('<strong>Лекс · итоги периода</strong><p>'+msg+'</p>'+btn('Обсудить с Лексом →','chat'),btn('Повторить Unit '+weak,'train:'+weak,'primary'))
 }else if(tab===1){
  const passed=new Set(data.units)
  const color=id=>passed.has(id)?4:data.lessonResults?.[id]||Object.values(data.drafts?.[id]||{}).some(v=>String(v??'').trim())||by(id,all).length?1:0
  const states={0:'Не начат',1:'В работе',4:'Пройден'}
  out+=row('<strong>Карта знаний</strong>',passed.size+' из 115 юнитов пройдено')+'<section class="matrix31">'+units.map(id=>btn(id,'unit:'+id,'level'+color(id)+(id===n?' picked31':''))).join('')+'</section><div class="legend31">'+[0,1,4].map(i=>'<span><i class="level'+i+'"></i>'+states[i]+'</span>').join('')+'</div><small>Карта за всё время. Практика и экзамены учитываются отдельно в истории.</small>'
  const attempts=(data.course31||[]).filter(a=>a.rows.some(r=>r.n===n)&&inRange(localDay(new Date(a.date)))).sort((a,b)=>b.date-a.date)
  const scores31=attempts.map(a=>a.pct+'%')
  const review=data.unitReviews?.[n]
  const next=review&&review.step<reviewIntervals.length?label(new Date(review.completed+reviewIntervals[review.step]*864e5)):'—'
  out+=pair(list('Курс за выбранный период',units.filter(k=>by(k).length).map(k=>row(name(k),by(k).filter(r=>r.state===1).length+' / '+by(k).length+'　'+ratio(by(k)),'unit:'+k))),title(name(n))+row('Статус в курсе',states[color(n)]+(passed.has(n)&&data.manual313?.[n]?' · вручную':''))+row('Последний результат за всё время',data.lessonResults?.[n]?.pct!=null?data.lessonResults[n].pct+'%':'—')+row('Первый результат за период',scores31.at(-1)||'—')+row('Последний за период',scores31[0]||'—')+row('Время занятий',fmt(sum(times.map(day=>data.time31?.[day]?.unit?.[n]||0))))+row('Следующее повторение',next)+btn('Потренироваться →','train:'+n,'primary'))
 }else if(tab===2){
  const words=data.words.filter(w=>!w.likely32),known=words.filter(w=>w.known??(w.interval>0)).length,log=(data.wordLog31||[]).filter(a=>inRange(localDay(new Date(a[0])))),right=log.filter(a=>a[2]).length
  out+=row('Вероятно знаю · вне зачёта',data.words.filter(w=>w.likely32).length+' →','likely32')
  const hard=[...new Set(log.filter(a=>!a[2]).map(a=>a[1]))].map(w=>[w,log.filter(a=>a[1]===w&&!a[2]).length]).sort((a,b)=>b[1]-a[1])
  out+=metric([['Слов сейчас',words.length,'+'+words.filter(w=>w.added31&&inRange(localDay(new Date(w.added31)))).length+' за период'],['Вспомнил',known,percent(known,words.length)+' словаря'],['В процессе',words.length-known,'Повторить '+dueWords().length],['Запоминание',percent(right,log.length),right+' из '+log.length]])
  const week=Array.from({length:7},(_,i)=>date(now,i))
  out+=pair(title('Рост словаря')+lineChart(labels,buckets.map(g=>words.filter(w=>!w.added31||localDay(new Date(w.added31))<=g.last).length),'Слова без даты включены в начальное значение',' слов'),title('План повторений')+plot(week.map(d=>d.getDate()),week.map((d,i)=>words.filter(w=>i?localDay(new Date(w.due||0))===localDay(d):!w.due||w.due<date(now,1).setHours(0,0,0,0)).length),'Ближайшие 7 дней',' слов').replaceAll('day:','words:'))
  out+='<div id="day31"></div>'+pair(list('Чаще всего забываю',hard.slice(0,7).map(([w,k])=>row(esc(w),k+' из '+log.filter(a=>a[1]===w).length))),tip('<strong>К повторению · '+dueWords().length+'</strong>',btn('Повторить слова','vocab','primary')))
 }else if(tab===3){
  const types=Object.keys(exerciseTypes).map(t=>[t,rows.filter(r=>(r.type||question31(r.n,r.id)?.type)===t)]).filter(a=>a[1].length).sort((a,b)=>parseInt(ratio(a[1]))-parseInt(ratio(b[1])))
  const filtered=focus?by(focus,mistakes):mistakes
  ix=Math.max(0,Math.min(ix,filtered.length-1))
  out+=metric([['Ошибки',q.total-q.right,'из '+q.total+' ответов'],['Точность',percent(q.right,q.total),''],['Разобрано ошибок',mistakes.length,'С историей попыток'],['Сложная тема',topics.length?'Unit '+weak:'—','']])
  out+=pair(list('Точность по типу задания',types.map(([t,a])=>row(exerciseTypes[t],a.filter(r=>r.state===1).length+' / '+a.length+'　'+ratio(a)))),list('Ошибки по темам',topics.map(k=>row(name(k),by(k,mistakes).length,'filter:'+k)))+(focus?btn('Все ошибки','filter:0'):''))
  const r=filtered[ix],task=r&&question31(r.n,r.id)
  if(task)out+=tip('<b>'+name(r.n)+'</b><p><del>'+esc(r.answer)+'</del> → <ins>'+esc(task.sentence)+'</ins></p><p>'+esc(review335(task,r.answer))+'</p>'+btn('‹','less')+' '+(ix+1)+' из '+filtered.length+' '+btn('›','more')+'　'+btn('Разобрать с Лексом','chat:'+r.n),btn('Отработать ошибки','retry','primary'))
  if(mistakes.length<q.total-q.right)out+='<small>У части ранних ответов сохранён только итог.</small>'
 }else{
  const jan=new Date(year,0,1,12),ds=Array.from({length:366},(_,i)=>date(jan,i)).filter(d=>d.getFullYear()===year),pad=(jan.getDay()+6)%7
  selectedDay=ds
  out+=row('<strong>Календарь занятий</strong>','Активных дней · '+ds.filter(d=>daily[localDay(d)]>0).length)+'<div class="heatScroll"><div class="months31">'+['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'].map(m=>'<span>'+m+'</span>').join('')+'</div><section class="heat31">'+('<i></i>'.repeat(pad))+ds.map((d,i)=>{const s=daily[localDay(d)]||0;return '<button '+(localDay(d)>localDay()?'disabled':'')+' title="'+label(d)+' · '+fmt(s)+'" data-op="day:'+i+'" class="level'+(!s?0:s<=900?1:s<=1800?2:s<=3600?3:4)+'"></button>'}).join('')+'</section></div><div class="legend31">'+['Нет занятий','1–15 мин','16–30 мин','31–60 мин','Более часа'].map((l,i)=>'<span><i class="level'+i+'"></i>'+l+'</span>').join('')+'</div><section id="day31"></section>'
  const first=year===now.getFullYear()?localDay(date(now,-6)):localDay(jan),last=year===now.getFullYear()?localDay():localDay(ds.at(-1))
  const active=Object.keys(daily).filter(k=>k>=first&&k<=last&&daily[k]>0).sort((a,b)=>daily[b]-daily[a])
  const s=secs(first,last),sections={},hours={}
  for(const k of active)for(const [field,obj] of [['sections',sections],['hours',hours]])for(const [key,v] of Object.entries(data.time31?.[k]?.[field]||{}))obj[key]=(obj[key]||0)+v
  if(s>sum(values(sections))+1)sections['Без разбивки']=s-sum(values(sections))
  const peak=Object.keys(hours).sort((a,b)=>hours[b]-hours[a])[0]
  out+=row(year===now.getFullYear()?'Последние 7 дней':'Итоги года',fmt(s))+pair(breakdown(sections,s),row('Среднее за активный день',fmt(s/(active.length||1)))+row('Самое долгое занятие за день',active.length?label(new Date(active[0]+'T12:00'))+' · '+fmt(daily[active[0]]):'—')+row('Чаще занимаюсь',peak==null?'—':peak+':00 – '+(+peak+1)+':00')+row('Цель · '+(data.prefs.goal||60)+' мин',active.filter(k=>daily[k]>=(data.prefs.goal||60)*60).length+' дн.'))
 }
 root.innerHTML='<section class="stats31">'+out+'</section>'
 if($('period31'))$('period31').onchange=e=>{period=e.target.selectedIndex;offset=focus=ix=0;render(root)}
 root.onclick=e=>{
  const op=e.target.closest('[data-op]')?.dataset.op;if(!op)return
  const [cmd,arg]=op.split(':'),v=+arg
  if(cmd==='tab'){tab=v;focus=ix=0}
  if(cmd==='unit')chosen=v
  if(cmd==='filter'){focus=v;ix=0}
  if(cmd==='more')ix++
  if(cmd==='less')ix--
  if(cmd==='prev')tab===4?year--:offset++
  if(cmd==='next')tab===4?year=Math.min(now.getFullYear(),year+1):offset=Math.max(0,offset-1)
  if(cmd==='train'){goto('practice');return practice26.launch('units',name(v),[v])}
  if(cmd==='retry'){goto('practice');return practice26.fix((focus?by(focus,mistakes):mistakes))}
  if(cmd==='likely32'){goto('vocab');return window.openLikely32()}
  if(cmd==='vocab'){goto('vocab');return openVocabulary(3)}
  if(cmd==='chat'){
   const r=(focus?by(focus,mistakes):mistakes)[ix]
   return lexUI.errors((arg&&r?'Объясни ошибку в Unit '+v+'. Мой ответ '+r.answer+'. Правильно '+question31(v,r.id)?.sentence:'Мой результат '+q.right+' из '+q.total+'. Предложи план повторения по темам '+(topics.slice(0,5).map(name).join(', ')||name(weak))).slice(0,420))
  }
  if(cmd==='words'){
   const day=localDay(date(now,v))
   $('day31').textContent=label(date(now,v))+' · '+(data.words.filter(w=>!w.likely32).filter(w=>v?localDay(new Date(w.due||0))===day:!w.due||localDay(new Date(w.due))<=day).map(w=>w.en).join(', ')||'Нет повторений');return
  }
  if(cmd==='day'){
   const k=tab===4?localDay(selectedDay[v]):buckets[v].k,last=tab===4?k:buckets[v].last
   const c=calc(k,last),us=[...new Set(all.filter(r=>r.day>=k&&r.day<=last).map(r=>r.n))]
   $('day31').textContent=label(new Date(k+'T12:00'))+(last===k?'':' – '+label(new Date(last+'T12:00')))+' · '+fmt(secs(k,last))+' · Верно '+c.right+' из '+c.total+(us.length?' · Юниты '+us.join(', '):'')+(tab===2?' · Добавлено слов '+data.words.filter(w=>!w.likely32&&w.added31&&localDay(new Date(w.added31))>=k&&localDay(new Date(w.added31))<=last).length:'')+(tab===4?' '+Object.entries(data.time31?.[k]?.sections||{}).map(([s,t])=>s+' '+fmt(t)).join(' · '):'');return
  }
  render(root)
 }
}
window.stats31=render
})()
