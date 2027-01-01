(()=>{
'use strict';
const root=document.createElement('div');
root.id='lex';
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const cat=lexArt('face','lexHead');
root.innerHTML=`
<div class="shade" hidden></div>
<div class="panel" id="lexPanel" role="dialog" aria-label="Лекс" hidden>
<div class="head">${cat}<div class="title"><b>Лекс</b><small></small><div class="topic"></div></div>
<button class="history" aria-label="История диалогов" title="История диалогов">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2')}</button>
<button class="new" aria-label="Новый диалог" title="Новый диалог">${icon('M5 12h14M12 5v14')}</button>
<button class="zoom" aria-label="Развернуть"></button>
<button class="hide" aria-label="Закрыть">${icon('M6 6l12 12M6 18 18 6')}</button></div>
<div class="thread" role="log" tabindex="0" aria-label="Переписка"></div>
<div class="verify" hidden></div><div class="lexActions"></div>
<form><input maxlength="420" autocomplete="off" placeholder="Задать вопрос…" aria-label="Вопрос Лексу"><button class="send" aria-label="Отправить">${icon('M12 20V4m-7 7 7-7 7 7')}</button></form>
</div>`;
const nav=document.getElementById('navigation');
const trigger=document.createElement('button');
trigger.id='lexNav';
trigger.setAttribute('aria-controls','lexPanel');
trigger.setAttribute('aria-expanded','false');
trigger.setAttribute('aria-label','Лекс');
trigger.title='Лекс · удерживай для полного экрана';
trigger.innerHTML=icon('M3 14Q3 10 5 4L10 8H14L19 4Q22 12 21 15C21 23 3 23 3 14Z M9 13v1m6-1v1')+'<span class="nav-label">Лекс</span>';
nav.querySelector('[data-page=progress]').before(trigger);
document.body.append(root);
const q=s=>root.querySelector(s),panel=q('.panel'),thread=q('.thread'),input=q('input'),zoom=q('.zoom');
const lesson=document.getElementById('unitLesson'),course=document.getElementById('page-course');
const read=k=>{try{return JSON.parse(localStorage.getItem('lex29.'+k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lex29.'+k,JSON.stringify(v))}catch{q('small').textContent='В памяти вкладки'}};
const byId=id=>document.getElementById(id);
let taskBusy=false,taskSupport=false,stories313=false,signal31;
let full=false,u=null,busy=false,sitekey='',current=read('active293')||'general',historyOpen=false;
const chats=new Map(),drafts=new Map(),errors=new Map();
const uuid=()=>crypto.randomUUID();
const titleOf=n=>n?'Unit '+n+' · '+(courseUnits[n-1]?.topic||'Курс'):'Общий чат';
const messages=()=>chats.get(current)||[];
function append(m){
 if(!chats.has(m.dialog))chats.set(m.dialog,[]);
 chats.get(m.dialog).push(m);
}
const oldKeys=['general',...courseUnits.map(x=>'unit'+x.n)];
for(const key of oldKeys){
 const n=key==='general'?0:+key.slice(4),old=read(n);
 if(Array.isArray(old?.messages))old.messages.forEach((m,i)=>append({...m,dialog:key,key:'old-'+n+'-'+i,topic:titleOf(n)}));
}
if(!read('active293')&&!chats.has('general')&&chats.size)current=chats.keys().next().value;
const db=new Promise((resolve,reject)=>{
 const r=indexedDB.open('EnglishSpaceLex293',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('messages',{keyPath:'key'});
 r.onerror=()=>reject(r.error);r.onsuccess=()=>resolve(r.result);
});
async function storeRows(rows){
 const conn=await db;
 return new Promise((ok,fail)=>{
  const tx=conn.transaction('messages','readwrite');
  tx.oncomplete=ok;tx.onabort=fail;
  for(const row of rows)tx.objectStore('messages').put(row);
 });
}
const validMessage=m=>m&&['key','dialog','topic','user','text'].every(k=>typeof m[k]==='string')&&(!m.rows||Array.isArray(m.rows)&&m.rows.every(x=>Array.isArray(x)&&x.every(v=>typeof v==='string'||v==null)));
function allRows(){return [...chats.values()].flat()}
function merge(rows){
 const keys=new Set(allRows().map(r=>r.key));
 for(const m of rows)if(!keys.has(m.key)){append(m);keys.add(m.key)}
 for(const group of chats.values())group.sort((a,b)=>(a.time||0)-(b.time||0));
}
let warning='';
const ready=db.then(conn=>new Promise((resolve,reject)=>{
 const r=conn.transaction('messages').objectStore('messages').getAll();
 r.onsuccess=()=>{merge(r.result);resolve()};r.onerror=reject;
})).catch(()=>{warning='История доступна только в этой вкладке. Сохрани копию в профиле.'});
byId('lexExport').onclick=async()=>{
 await ready;
 if(busy){byId('lexResult').textContent='Дождись ответа Лекса и сохрани копию ещё раз.';return}
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'Lex293',rows:allRows()})],{type:'application/json'}));
 a.download='English-Space-Lex.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
byId('lexImport').onclick=()=>byId('lexFile').click();
byId('lexFile').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 if(busy){byId('lexResult').textContent='Дождись ответа Лекса.';e.target.value='';return}
 try{
  await ready;
  const {format,rows}=JSON.parse(await file.text());
  if(format!=='Lex293'||!Array.isArray(rows)||!rows.every(validMessage))throw Error();
  const ids=new Set(allRows().map(m=>m.key)),fresh=rows.filter(m=>!ids.has(m.key));
  await storeRows(fresh);merge(fresh);render();byId('lexResult').textContent='Добавлено записей: '+fresh.length;
 }catch{byId('lexResult').textContent='Не удалось загрузить копию диалогов Лекса.'}
 e.target.value='';
};
const endpoint='https://english-space-lex.cxddff99.workers.dev/lex';
try{sessionStorage.removeItem('lex29.connection')}catch{}
async function request(body,receive){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),body.check?12000:110000);
 try{
  if(body.task)signal31?.addEventListener('abort',()=>ctrl.abort(),{once:true});
  const res=await fetch(endpoint,{method:'POST',redirect:'error',referrerPolicy:'no-referrer',credentials:'omit',signal:ctrl.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(res.ok&&res.body&&res.headers.get('content-type')?.includes('ndjson')){
   const reader=res.body.getReader(),decoder=new TextDecoder();let rest='';
   while(true){
    const part=await reader.read();if(part.done)break;
    const lines=(rest+decoder.decode(part.value,{stream:true})).split('\n');rest=lines.pop();
    for(const line of lines){
     if(!line.trim())continue;
     const event=JSON.parse(line);
     if(event.error)return {error:event.error};
     if(event.delta)receive(event.delta);
     if(event.done)return {done:true};
    }
   }
   return {error:'Ответ прервался.'};
  }
  const result=await res.json();
  if(!res.ok)return {error:'Лекс временно недоступен. Попробуй позже ('+res.status+').'};
  if(!body.check&&result.text)receive(result.text);
  return result;
 }catch{return {error:'Связь прервалась. Проверь интернет.'}}
 finally{clearTimeout(timer)}
}
function loadTurnstile(){
 if(window.turnstile)return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const js=document.createElement('script');
  const fail=()=>{clearTimeout(t);js.remove();reject(Error())};
  const t=setTimeout(fail,15000);
  js.onload=()=>{clearTimeout(t);window.turnstile?resolve():fail()};
  js.onerror=fail;
  js.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  document.head.append(js);
 });
}
async function verify(){
 await loadTurnstile();
 const box=q('.verify');
 box.hidden=false;
 let widget,timeout;
 try{
  return await new Promise((resolve,reject)=>{
   timeout=setTimeout(reject,45000);
   widget=window.turnstile.render(box,{
    sitekey,action:'lex_chat',theme:document.body.classList.contains('dark')?'dark':'light',
    retry:'never',callback:resolve,
    'error-callback':()=>{reject();return true},'expired-callback':()=>reject(),'timeout-callback':()=>reject()
   });
  });
 }finally{
  clearTimeout(timeout);
  if(widget!=null)window.turnstile.remove(widget);
  box.replaceChildren();box.hidden=true;
 }
}
async function ask(body,receive){
 if(!sitekey){
  const init=await request({check:true});
  if(!init.sitekey)return {error:init.error||'Подключение Лекса обновляется. Попробуй позже.'};
  sitekey=init.sitekey;taskSupport=init.tasks31;stories313=init.stories313;
 }
 try{
  if(body.task==='generate'&&!stories313){sitekey='';return {error:'Для новых рассказов обнови Lex Worker до версии 3.2.0.'}}
  if(body.task&&!taskSupport)return {error:'Для перевода и проверки обнови Lex Worker до версии 3.2.0.'}
  const token=await verify();
  if(body.task&&signal31?.aborted)return {error:'Отменено'};
  const result=await request({...body,token},receive);
  if(result.error)sitekey='';
  return result;
 }catch{
  sitekey='';
  return {error:'Не удалось проверить подключение. Проверь блокировщики в Safari.'};
 }
}
let selected=null,frame=0,lastActions='';
const shown=e=>!!e&&!!e.getClientRects().length;
const text=e=>e?.innerText?.trim()||'';
function relevant(box){
 if(!shown(box))return null;
 const r=box.getBoundingClientRect();
 const clip=lesson.contains(box)?lesson.getBoundingClientRect():null;
 return r.top<Math.min(innerHeight-(mobile()?80:0),clip?.bottom??Infinity)&&r.bottom>Math.max(0,clip?.top??0);
}
function screen(){
 const page=document.querySelector('.section.active')?.id;
 const progress='Пройденные юниты: '+(data.units.join(', ')||'пока нет')+'. Верно '+data.quiz.right+' из '+data.quiz.total+'.';
 let topic='Главная',detail=progress+' Следующая тема: '+text(byId('resumeTitle')),actions=['Что изучать сегодня?','Что повторить?','Давай поговорим'];
 u=null;
 if(page==='page-course'||page==='page-practice'){
  const study=page==='page-course',area=byId(study?'unitExercises':'bulkPractice');
  topic=study?'Курс':'Практика';
  if(study&&shown(lesson))u=courseUnits[Number(lesson.dataset.unit)-1];
  if(u){
   topic=titleOf(u.n);detail=u.title+' '+u.rule;actions=['Объясни проще','Приведи примеры','Проверь мои знания'];
  }
  if(u&&shown(byId('unitTheory'))){
   const parts=[...lesson.querySelectorAll('.theory-block>p,.theory-block>h3,.theory-table tr,.mistake,.example,.guide p')].filter(relevant);
   const visible=parts.map(text).join('\n').slice(0,1900);
   detail='Видимый фрагмент теории: '+visible+'\nТема: '+detail;
  }
  if(!study){
   actions=['Что повторить?','Дай задание','Составь план'];
   if(shown(byId('trAnswer'))){
    topic='Практика · Перевод текстов'
    detail='Оригинал: '+text(byId('src31')).slice(0,1250)+'\nПеревод ученика: '+(byId('trAnswer').value||text(byId('trAnswer'))).slice(0,1250)+'\nРазбор: '+text(byId('answer31')).slice(0,450)
    actions=['Объясни фразу','Подскажи правило','Дай похожий пример']
   }else if(shown(byId('report'))){
    topic='Результаты практики';detail=text(byId('report')).slice(0,2000);
    actions=['Разбери ошибки','Что повторить?','Дай похожее задание'];
   }else if(shown(byId('studio'))){
    const story=document.querySelector('#studio .story');
    topic='Практика · '+(text(document.querySelector('#studio h2'))||'Текст');
    detail=text(story).slice(0,1500)+'\n'+text(document.querySelector('#work h3'))+' '+text(byId('answers')).slice(0,450)+'\nМой ответ: '+(byId('composition')?.value||byId('answers')?.dataset.choice||'пока нет').slice(0,1000);
    actions=['Объясни текст','Разбери грамматику','Проверь мой ответ'];
   }else if(shown(byId('picker'))){
    detail+=' Выбранные темы: '+[...document.querySelectorAll('#picker input:checked')].map(e=>text(e.closest('label'))).join(', ').slice(0,650);
   }
  }
  if(shown(area)){
   const activeExam=!study&&byId('session26').dataset.exam==='true';
   const task=selected&&area.contains(selected)&&relevant(selected)?selected:[...area.querySelectorAll('.assessment-question')].filter(relevant).sort((a,b)=>Math.abs(a.getBoundingClientRect().top-innerHeight*.28)-Math.abs(b.getBoundingClientRect().top-innerHeight*.28))[0];
   if(activeExam){
    topic='Экзамен';detail='Идёт экзамен. Не подсказывай ответы до завершения.';actions=['Как распределить время?','Как проверить себя?'];
   }else if(task){
    const n=Number(task.dataset.sourceUnit)||u?.n;
    const num=Number(task.id.match(/\d+/)?.[0])+1;
    topic=(study?'':'Практика · ')+'№ '+num+' · '+(n?titleOf(n):topic);
    const answers=[...task.querySelectorAll('input')].map(e=>e.type==='radio'?(e.checked?text(e.parentElement):''):(e.value||'[пусто]')).filter(Boolean);
    detail='Сначала помоги с правилом, без готового ответа, если его прямо не попросили. '+(study?'':text(byId('trainingHead')?.querySelector('h2')))+' Задание: '+text(task).slice(0,1450)+'\nОтвет ученика: '+(answers.join(' / ')||'пока нет')+'\nПравило: '+(courseUnits[n-1]?.rule||'');
    actions=['Дай подсказку','Объясни ошибку','Напомни правило'];
   }
  }
 }else if(page==='page-vocab'){
  const word=text(document.querySelector('.voc32 .detail32 .target32, .vopen .vrow b, .vflip b'));
  topic=word?'Словарь · '+word:'Словарь';
  detail=word?'Текущее слово: '+word+' — '+(data.words.find(w=>w.en===word)?.ru||''):'Слово не выбрано. Для повторения: '+data.words.slice(-6).map(w=>w.en).join(', ');
  actions=word?['Примеры употребления','Синонимы','Как запомнить?']:['Проверь слова','Как запоминать?','Дай новые слова'];
 }else if(page==='page-progress'){topic='Профиль';actions=['Мой прогресс','Что повторить?','План на неделю']}
 return {topic,detail,actions};
}
function el(p,tag,cls,s){const e=document.createElement(tag);e.className=cls;e.textContent=s;p.append(e);return e}
function context(){
 const {topic,actions}=snapshot||screen();
 q('.topic').textContent=topic;q('.topic').title=topic;
 const key=actions.join('|');
 if(key!==lastActions){
  lastActions=key;const row=q('.lexActions');row.replaceChildren();
  for(const a of actions)el(row,'button','',a).onclick=()=>send(a);
 }
 q('.lexActions').hidden=busy||historyOpen||welcome||full;
 q('form').hidden=historyOpen;
 q('.new').disabled=busy;q('.history').disabled=busy;
 layout();
}
function update(){
 if(panel.hidden||full||mobile()||frame)return;
 frame=requestAnimationFrame(()=>{frame=0;if(!panel.hidden&&!full&&!mobile()){snapshot=screen();context()}});
}
function focusTask(e){
 if(root.contains(e.target)||trigger.contains(e.target))return;
 const task=e.target.closest?.('.assessment-question');
 if(task)selected=task;
 else if(e.target.closest?.('#jumps button'))selected=byId('bq'+e.target.closest('button').dataset.jump+'-question');
 else if(e.target.closest?.('#navigation,#showTheory,#showExercises,[data-route-unit]'))selected=null;
 if(!panel.hidden&&e.target.closest?.('#navigation,.identity,[data-goto]'))closePanel();
 else update();
}
for(const type of ['focusin','pointerdown','input','change','click'])document.addEventListener(type,focusTask,true);
document.addEventListener('scroll',e=>{if(!root.contains(e.target))update()},true);
function choose(key){
 welcome=false;
 drafts.set(current,input.value);current=key;save('active293',key);
 input.value=drafts.get(current)||'';historyOpen=false;render();
}
q('.new').onclick=()=>{welcome=full;historyOpen=false;if(!full)choose(uuid());else render()};
q('.history').onclick=()=>{historyOpen=!historyOpen;render()};
function render(){
 context();thread.replaceChildren();
 panel.classList.toggle('start',welcome&&!historyOpen);
 q('.history').setAttribute('aria-pressed',String(historyOpen));
 if(historyOpen){
  el(thread,'h3','','История диалогов');
  const groups=[...chats].sort((a,b)=>(b[1].at(-1).time||0)-(a[1].at(-1).time||0));
  if(!groups.length)el(thread,'p','','Здесь появятся твои беседы.');
  for(const [key,rows] of groups){
   const b=el(thread,'button','lexEntry','');
   const name=key==='general'?'Общий чат':/^unit\d+$/.test(key)?titleOf(+key.slice(4)):rows[0].user;
   el(b,'b','',name);el(b,'span','',rows.at(-1).user);
   if(key===current)b.setAttribute('aria-current','true');
   b.onclick=()=>choose(key);
  }
  thread.scrollTop=0;return;
 }
 if(warning)el(thread,'p','',warning);
 if(welcome){
  const box=el(thread,'div','lexWelcome','');
  box.innerHTML=lexArt('pen','esArt');
  el(box,'h2','','Hello, I’m Lex! Your personal teacher!');
  el(box,'p','','What shall we work on today?');
  if(errors.has(current))el(box,'div','lexError',errors.get(current));
  thread.scrollTop=0;return;
 }
 if(!messages().length)el(thread,'div','reply','Привет! Я Лекс. Что разберём вместе?');
 let topic='';
 for(const m of messages()){
  if(topic!==m.topic)el(thread,'div','lexDivider',topic=m.topic);
  el(thread,'div','mine',m.user);
  if(m.text)el(thread,'div','reply',m.text);
  if(m.rows){
   const sample=el(thread,'div','sample','');
   for(const [a,b,c,d] of m.rows){
    const line=el(sample,'b','',a);el(line,'strong','',b);line.append(c);sample.append(d||'');
   }
  }
  if(m.tail)el(thread,'div','reply',m.tail);
 }
 if(errors.has(current))el(thread,'div','lexError',errors.get(current));
 thread.scrollTop=thread.scrollHeight;
}
function typing(place=thread){
 const wait=el(place,'div','lexThink','');
 wait.setAttribute('aria-label','Лекс думает');
 wait.innerHTML=`<svg class="lexFace" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path class="lexSilhouette" fill="#06070a" d="M47 95Q-8 95 11 43Q24 -1 30 9L46 37Q64 -3 68 9Q73 17 84 54Q94 95 47 95"/>
<g class="lexEyes" fill="white"><ellipse cx="29" cy="61" rx="11" ry="12"/><ellipse cx="64" cy="61" rx="11" ry="12"/></g><g fill="white"><path d="M43 75Q46 73 50 75L47 79Z"/></g>
<g class="lexPupils"><circle cx="34" cy="56" r="6"/><circle cx="69" cy="56" r="6"/>
</g><path class="lexFrames" stroke="#1556ff" stroke-width="4" fill="none" d="M14 46h29v24h-4v5H18v-5h-4zM51 46h29v24h-4v5H55v-5h-4zM43 55h8M8 53h6m66 0h6"/>
<path stroke="#1556ff" stroke-width="3.3" stroke-linecap="round" fill="none" d="M82 11l-6 5 6 5m7-13-5 16m8-13 6 5-6 5"/>
</svg>
<i></i><i></i><i></i>`;
 return wait;
}
async function send(raw){
 const s=raw.trim();if(taskBusy){errors.set(current,'Дождись завершения проверки.');render();return}if(busy||!s)return;
 if(!navigator.onLine){errors.set(current,'Для ответа Лекса нужен интернет.');render();return}
 const limit=Number(data.prefs?.limit)||0;
 const day=localDay();
 if(limit&&(data.lexUsage?.[day]||0)>=limit){errors.set(current,'Достигнут дневной лимит. Изменить его можно в настройках профиля.');render();return}
 if(welcome){
  const y=q('form').getBoundingClientRect().top;choose(uuid());
  if(!data.prefs?.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches)q('form').animate([{transform:'translateY('+(y-q('form').getBoundingClientRect().top)+'px)'},{transform:'translateY(0)'}],{duration:320,easing:'ease-out'})
 }
 busy=true;errors.delete(current);const {topic,detail}=snapshot||screen();
 const history=messages().slice(-4).map(m=>({topic:m.topic,question:m.user,answer:[m.text,...(m.rows||[]).map(row=>row.join('')),m.tail].filter(Boolean).join(' ').slice(0,1100)}));
 const m={key:uuid(),time:Date.now(),dialog:current,user:s,text:'',topic,ai:true};
 append(m);input.value='';input.disabled=q('.send').disabled=true;render();
 const wait=typing(),output=el(thread,'div','reply lexAnswer','');
 thread.scrollTop=thread.scrollHeight;
 let displayed=0,raf=0,complete=false;
 const reduced=data.prefs?.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function flush(){
  raf=0;
  if(!output.isConnected)return;
  const follow=thread.scrollHeight-thread.scrollTop-thread.clientHeight<70;
  const step=Math.max(2,Math.ceil((m.text.length-displayed)/15));
  let end=reduced||panel.hidden?m.text.length:Math.min(m.text.length,displayed+step);
  if(end<m.text.length&&/[\uD800-\uDBFF]/.test(m.text[end-1]))end++;
  if(end>displayed){
   wait.remove();el(output,'span','lexChunk',m.text.slice(displayed,end));displayed=end;
   if(follow)thread.scrollTop=thread.scrollHeight;
  }
  if(displayed<m.text.length)raf=requestAnimationFrame(flush);
  else if(complete)output.textContent=m.text;
 }
 const result=await ask({question:s,lesson:(['Стиль: '+(data.prefs?.tone||'Дружеский'),'Объяснения: '+(data.prefs?.detail||'Краткие'),topic].filter(Boolean).join(' · ')+'\n'+detail).slice(0,3400),history,stream:true},part=>{
  m.text+=part;if(!raf)raf=requestAnimationFrame(flush);
 });
 complete=true;
 if(!m.text){
  messages().pop();if(!messages().length)chats.delete(current);
  input.value=s;errors.set(current,result.error||'Не удалось получить ответ.');
 }else{
  const usage=data.lexUsage??={};usage[day]=(usage[day]||0)+1;persist();
  if(result.error)m.text+='\n\n[Ответ прервался]';
  if(!raf)flush();
  try{await storeRows([m])}catch{warning='Не удалось сохранить ответ. Сохрани диалоги через профиль.';el(thread,'div','lexError',warning)}
 }
 busy=false;input.disabled=q('.send').disabled=false;
 if(!m.text)render();else context();
}
q('form').onsubmit=e=>{e.preventDefault();send(input.value)};
const vv=window.visualViewport;
const mobile=()=>document.documentElement.classList.contains('phone');
const app=document.querySelector('.app');
let snapshot=null,welcome=false,pressTimer,longPress=false,dragStart;
let dockSize337=null;
function layout(){
 if(panel.hidden||closing)return;
 const phone=mobile(),modal=phone||full;
 // In split view the lesson owns its keyboard. Only the chat composer
 // should resize the dock to the visual viewport above the keyboard.
 const doc=document.documentElement;
 const active=document.activeElement;
 const editingLesson=active!==input&&active?.matches?.('input,textarea,[contenteditable="true"]');
 const baseWidth=doc.clientWidth||innerWidth,baseHeight=doc.clientHeight||innerHeight;
 if(modal)dockSize337=null;
 else if(!dockSize337||dockSize337.width!==baseWidth||(!editingLesson&&active!==input)||baseHeight>dockSize337.height)
   dockSize337={width:baseWidth,height:baseHeight};
 const docked=!modal&&(active!==input||!vv||dockSize337.height-vv.height<120);
 // The keyboard accessory bar can pan the visual viewport without opening
 // a full keyboard. Keep the panel header aligned with the lesson.
 const pan=!modal&&active===input&&docked&&vv?.scale===1?(vv.offsetTop||0):0;
 const viewport=docked?null:vv;
 const w=viewport?.width||baseWidth;
 const h=docked?dockSize337.height:(viewport?.height||baseHeight);
 const rail=full&&!phone?document.querySelector('main').getBoundingClientRect().left:0;
 const width=modal?w-rail:Math.round(Math.min(w*.46,Math.max(334,w*.36)));
 const height=phone&&!full&&h>520?Math.round(h*.67):h;
 document.body.classList.toggle('lexDock',!modal);
 document.body.classList.toggle('lexModal',modal);
 document.body.style.setProperty('--lexWidth',width+'px');
 app.inert=phone;
 document.querySelector('main').inert=full&&!phone;
 document.body.classList.toggle('lexPage',full&&!phone);
 input.placeholder=full?'Написать Лексу…':'Задать вопрос…';
 panel.setAttribute('aria-modal',String(phone));
 q('.shade').hidden=!phone||full;
 Object.assign(panel.style,{width:width+'px',height:height+'px',top:((viewport?.offsetTop||pan)+h-height)+'px',left:((viewport?.offsetLeft||0)+w-width)+'px'});
}
function maximize(on){
 if(on)endAnchor338();
 full=on;panel.classList.toggle('expanded',full);
 zoom.setAttribute('aria-label',on?'Вернуться к панели':'Развернуть');
 zoom.innerHTML=icon(on?'M13 4v7h7m-9 9v-7H4m9-2 7-7M4 20l7-7':'M13 4h7v7M4 13v7h7M20 4l-7 7m-2 2-7 7');
 if(!on&&welcome){welcome=false;render()}
 layout();
}
let closing=null;
function closePanel(){
 if(panel.hidden||closing)return;
 input.blur();endAnchor338();q('.shade').hidden=true;
 if(document.body.classList.contains('lexDock')&&!data.prefs?.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&panel.animate){
  const from=getComputedStyle(panel).transform;
  panel.classList.remove('appear');
  panel.classList.add('leaving');
  const exit=closing=panel.animate([{transform:from},{transform:'translateX(100%)'}],{duration:340,easing:'cubic-bezier(.44,0,.2,1)',fill:'forwards'});
  exit.onfinish=()=>{
   if(closing!==exit)return;
   panel.hidden=true;panel.classList.remove('leaving');closing=null;exit.cancel();
  };
 }else panel.hidden=true;
 document.body.classList.remove('lexDock','lexModal');
 app.inert=false;document.querySelector('main').inert=false;document.body.classList.remove('lexPage');trigger.setAttribute('aria-expanded','false');
 snapshot=null;if(!full)trigger.focus({preventScroll:true});
}
function openPanel(landing){
 if(closing){
  closing.cancel();closing=null;panel.hidden=true;panel.classList.remove('leaving');
 }
 if(!panel.hidden&&!landing){closePanel();return}
 snapshot=screen();
 historyOpen=false;welcome=landing&&!busy;
 panel.hidden=false;trigger.setAttribute('aria-expanded','true');
 maximize(landing);
 if(!busy)render();else context();
 panel.classList.add('appear');
 (landing?q('.history'):q('.hide')).focus({preventScroll:true});
}
q('.history').insertAdjacentHTML('beforeend','<span>История</span>');
 window.lexUI={
 typing,
 async task(task,params,signal){
  if(taskBusy||busy)throw Error('Лекс ещё отвечает. Подожди немного.')
  const day=localDay(),limit=+data.prefs?.limit
  if(limit&&(data.lexUsage?.[day]||0)>=limit)throw Error('Достигнут дневной лимит Лекса.')
  if(!navigator.onLine)throw Error('Для связи с Лексом нужен интернет.')
  taskBusy=true;signal31=signal
  try{
   let raw=''
   const r=await ask({task,question:'Практика английского',lesson:JSON.stringify(params),stream:true},s=>raw+=s)
   if(r.error)throw Error(r.error)
   if(raw){const usage=data.lexUsage??={};usage[day]=(usage[day]||0)+1;persist()}
   let parsed
   try{parsed=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1))}catch{throw Error('Неполный ответ Лекса. Попробуй снова.')}
   if(parsed.error)throw Error(String(parsed.error))
   return parsed
  }finally{taskBusy=false;signal31=null}
 },
 open(){openPanel(true)},
 history(){openPanel(true);if(!busy){historyOpen=true;render()}},
 errors(text){if(busy)return;openPanel(true);input.value=text;input.focus({preventScroll:true})},
 async backup(){await ready;if(busy)throw Error('Дождись ответа Лекса.');return allRows()},
 async restore(rows){await ready;if(busy||!Array.isArray(rows)||!rows.every(validMessage))throw Error('Проверь файл диалогов.');const ids=new Set(allRows().map(r=>r.key));const fresh=rows.filter(m=>!ids.has(m.key));if(fresh.length){await storeRows(fresh);merge(fresh)}}
 };
 document.querySelector('.sidebar').addEventListener('click',e=>{if(full&&!panel.hidden&&e.target.closest('[data-page],[data-goto]'))closePanel()},true);
 new ResizeObserver(()=>{if(full&&!panel.hidden)layout()}).observe(document.querySelector('main'));
 trigger.oncontextmenu=e=>e.preventDefault();
trigger.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 longPress=false;
 pressTimer=setTimeout(()=>{longPress=true;openPanel(true)},550);
};
for(const ev of ['pointerup','pointercancel','pointerleave'])trigger.addEventListener(ev,()=>clearTimeout(pressTimer));
trigger.onclick=e=>{if(!longPress||!e.detail)openPanel(e.shiftKey||(!mobile()&&activePage==="home"&&panel.hidden));longPress=false};
panel.onanimationend=e=>{if(e.target===panel)panel.classList.remove('appear')};
zoom.onclick=()=>maximize(!full);
q('.hide').onclick=q('.shade').onclick=closePanel;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closePanel()});
const head=q('.head');
head.onpointerdown=e=>{
 if(!mobile()||e.target.closest('button'))return;
 dragStart=e.clientY;head.setPointerCapture(e.pointerId);
};
head.onpointerup=e=>{
 if(dragStart==null)return;
 const dy=e.clientY-dragStart;dragStart=null;
 if(dy>45)closePanel();else if(dy< -45)maximize(true);
};
head.onpointercancel=()=>{dragStart=null};
new MutationObserver(layout).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
const observer=new MutationObserver(update);
observer.observe(document.querySelector("main"),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","data-unit","class"]});
observer.observe(course,{attributes:true,attributeFilter:['class']});
observer.observe(lesson,{attributes:true,attributeFilter:['hidden','data-unit']});
new ResizeObserver(layout).observe(document.getElementById('blockSide'));
// iPadOS can pan the whole page to reveal a focused field in a fixed panel.
// Keep the lesson's own scroller and the chat thread independent of that pan.
const tablet338=/iPad/.test(navigator.userAgent)||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let anchor338=null,release338=0;
function endAnchor338(){
 clearTimeout(release338);
 if(!anchor338)return;
 const {x,y,pinned}=anchor338;
 anchor338=null;
 app.classList.remove('lexPinned338','lexPan338');
 app.style.removeProperty('--lexPan338');
 if(pinned&&(window.scrollY!==y||window.scrollX!==x))
   window.scrollTo({left:x,top:y,behavior:'instant'});
}
function followPan338(){
 if(!anchor338)return;
 if(full||mobile()||panel.hidden||closing||anchor338.width!==document.documentElement.clientWidth||
    Math.abs((vv?.scale||1)-1)>.01){endAnchor338();return}
 const {x,y,pinned}=anchor338;
 const offset=Math.max(0,vv?.offsetTop||0);
 if(pinned&&(window.scrollY!==y||window.scrollX!==x))
   window.scrollTo({left:x,top:y,behavior:'instant'});
 app.style.setProperty('--lexPan338',offset+'px');
}
function beginAnchor338(){
 if(!tablet338||mobile()||full||panel.hidden||closing||Math.abs((vv?.scale||1)-1)>.01)return;
 clearTimeout(release338);
 if(!anchor338){
   const x=window.scrollX,y=window.scrollY;
   const pinned=course.classList.contains('active')&&x===0&&y===0;
   anchor338={x,y,pinned,width:document.documentElement.clientWidth};
   app.classList.add('lexPan338');
   if(pinned)app.classList.add('lexPinned338');
 }
 followPan338();
}
if(tablet338){
 // Keep the native tap and selection. Suppress WebKit's automatic centering
 // for the focus frame only. The pan guard also handles keyboard navigation.
 input.addEventListener('focus',()=>{
   beginAnchor338();
   if(!anchor338)return;
   input.style.opacity='0';
   requestAnimationFrame(()=>input.style.removeProperty('opacity'));
 });
 input.addEventListener('blur',()=>{
   if(!anchor338)return;
   clearTimeout(release338);
   release338=setTimeout(endAnchor338,400);
 });
 document.addEventListener('focusin',e=>{
   if(anchor338&&app.contains(e.target))endAnchor338();
 },true);
 window.addEventListener('scroll',followPan338,{passive:true});
 window.addEventListener('resize',followPan338);
 vv?.addEventListener('resize',followPan338);
 vv?.addEventListener('scroll',followPan338);
}
input.addEventListener('focus',layout);
input.addEventListener('blur',()=>requestAnimationFrame(layout));
window.addEventListener('resize',layout);vv?.addEventListener('resize',layout);vv?.addEventListener('scroll',layout);
trigger.disabled=true;ready.then(()=>{render();trigger.disabled=false});
})();
