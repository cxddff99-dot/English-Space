(()=>{
'use strict';
const root=document.createElement('div');
root.id='lex';
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const cat='<img alt="" draggable="false" src="./avatars/lex.svg">';
root.innerHTML=`
<button class="fab" aria-label="Спросить Лекса" aria-controls="lexPanel" aria-expanded="false">${cat}</button>
<div class="panel" id="lexPanel" role="dialog" aria-label="Лекс" hidden>
<div class="head">${cat}<div class="title"><b>Лекс</b><small></small><div class="topic"></div></div>
<button class="history" aria-label="История диалогов" title="История диалогов">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2')}</button>
<button class="new" aria-label="Новый диалог" title="Новый диалог">${icon('M5 12h14M12 5v14')}</button>
<button class="zoom" aria-label="Развернуть"></button>
<button class="hide" aria-label="Свернуть">${icon('M5 12h14')}</button></div>
<div class="thread" role="log" tabindex="0" aria-label="Переписка"></div>
<div class="verify" hidden></div><div class="lexActions"></div>
<form><input maxlength="420" autocomplete="off" placeholder="Задать вопрос…" aria-label="Вопрос Лексу"><button class="send" aria-label="Отправить">${icon('M12 20V4m-7 7 7-7 7 7')}</button></form>
<div class="grip" title="Изменить размер">${icon('M6 17 17 6m-5 12 6-6')}</div></div>`;
document.body.append(root);
const q=s=>root.querySelector(s),fab=q('.fab'),panel=q('.panel'),thread=q('.thread'),input=q('input'),zoom=q('.zoom');
const lesson=document.getElementById('unitLesson'),course=document.getElementById('page-course');
const read=k=>{try{return JSON.parse(localStorage.getItem('lex29.'+k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lex29.'+k,JSON.stringify(v))}catch{q('small').textContent='В памяти вкладки'}};
const byId=id=>document.getElementById(id);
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
  if(format!=='Lex293'||!Array.isArray(rows)||!rows.every(m=>m&&['key','dialog','topic','user','text'].every(k=>typeof m[k]==='string')&&(!m.rows||Array.isArray(m.rows)&&m.rows.every(x=>Array.isArray(x)&&x.every(v=>typeof v==='string'||v==null)))))throw Error();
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
  sitekey=init.sitekey;
 }
 try{
  const token=await verify();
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
 return r.top<innerHeight&&r.bottom>0;
}
function screen(){
 const page=document.querySelector('.section.active')?.id;
 const progress='Пройденные юниты: '+(data.units.join(', ')||'пока нет')+'. Верно '+data.quiz.right+' из '+data.quiz.total+'.';
 let topic='Главная',detail=progress+' Следующая тема: '+text(byId('resumeTitle')),actions=['Что изучать сегодня?','Что повторить?','Давай поговорим'];
 u=null;
 if(page==='page-course'||page==='page-practice'){
  const study=page==='page-course',area=byId(study?'unitExercises':'bulkPractice');
  topic=study?'Курс':'Практика';
  if(study&&!lesson.hidden)u=courseUnits[Number(lesson.dataset.unit)-1];
  if(u){
   topic=titleOf(u.n);detail=u.title+' '+u.rule;actions=['Объясни проще','Приведи примеры','Проверь мои знания'];
  }
  if(!study){
   actions=['Что повторить?','Дай задание','Составь план'];
   if(shown(byId('report'))){
    topic='Результаты практики';detail=text(byId('report')).slice(0,2000);
    actions=['Разбери ошибки','Что повторить?','Дай похожее задание'];
   }else if(shown(byId('studio'))){
    const story=document.querySelector('#studio .story');
    topic='Практика · '+(text(document.querySelector('#studio h2'))||'Текст');
    detail=text(story).slice(0,1800)+'\nМой ответ: '+(byId('composition')?.value||'').slice(0,900);
    actions=['Объясни текст','Разбери грамматику','Проверь мой ответ'];
   }else if(shown(byId('picker'))){
    detail+=' Выбранные темы: '+[...document.querySelectorAll('#picker input:checked')].map(e=>text(e.closest('label'))).join(', ').slice(0,650);
   }
  }
  if(shown(area)){
   const activeExam=!study&&byId('session26').dataset.exam==='true';
   const task=selected&&area.contains(selected)&&shown(selected)?selected:[...area.querySelectorAll('.assessment-question')].find(relevant);
   if(activeExam){
    topic='Экзамен';detail='Идёт экзамен. Не подсказывай ответы до завершения.';actions=['Как распределить время?','Как проверить себя?'];
   }else if(task){
    const n=Number(task.dataset.sourceUnit)||u?.n;
    const num=Number(task.id.match(/\d+/)?.[0])+1;
    topic='№ '+num+' · '+(n?titleOf(n):topic);
    const answers=[...task.querySelectorAll('input')].map(e=>e.type==='radio'?(e.checked?text(e.parentElement):''):e.value).filter(Boolean);
    detail='Задание: '+text(task).slice(0,1450)+'\nОтвет ученика: '+(answers.join(' / ')||'пока нет')+'\nПравило: '+(courseUnits[n-1]?.rule||'');
    actions=['Дай подсказку','Объясни ошибку','Напомни правило'];
   }
  }
 }else if(page==='page-vocab'){
  const word=text(document.querySelector('.vopen .vrow b, .vflip b'));
  topic=word?'Словарь · '+word:'Словарь';
  detail=word?'Текущее слово: '+word:'Слово не выбрано. Для повторения: '+data.words.slice(-6).map(w=>w.en).join(', ');
  actions=word?['Примеры употребления','Синонимы','Как запомнить?']:['Проверь слова','Как запоминать?','Дай новые слова'];
 }else if(page==='page-progress'){topic='Профиль';actions=['Мой прогресс','Что повторить?','План на неделю']}
 return {topic,detail,actions};
}
function el(p,tag,cls,s){const e=document.createElement(tag);e.className=cls;e.textContent=s;p.append(e);return e}
function context(){
 const {topic,actions}=screen();
 q('.topic').textContent=topic;q('.topic').title=topic;
 const key=actions.join('|');
 if(key!==lastActions){
  lastActions=key;const row=q('.lexActions');row.replaceChildren();
  for(const a of actions)el(row,'button','',a).onclick=()=>send(a);
 }
 q('.lexActions').hidden=busy||historyOpen;
 q('form').hidden=historyOpen;
 q('.new').disabled=busy;q('.history').disabled=busy;
 layout();
}
function update(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;context()})}
function focusTask(e){
 const task=e.target.closest?.('.assessment-question');
 if(task)selected=task;
 else if(e.target.closest?.('#jumps button'))selected=byId('bq'+e.target.closest('button').dataset.jump+'-question');
 else if(e.target.closest?.('#navigation,#showTheory,#showExercises,[data-open-unit]'))selected=null;
 update();
}
for(const type of ['focusin','pointerdown','change','click'])document.addEventListener(type,focusTask,true);
document.addEventListener('scroll',e=>{
 if(e.target!==thread&&!selected&&!panel.hidden)update();
},true);
function choose(key){
 drafts.set(current,input.value);current=key;save('active293',key);
 input.value=drafts.get(current)||'';historyOpen=false;render();
}
q('.new').onclick=()=>choose(uuid());
q('.history').onclick=()=>{historyOpen=!historyOpen;render()};
function render(){
 context();thread.replaceChildren();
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
function typing(){
 const wait=el(thread,'div','lexThink','');
 wait.setAttribute('aria-label','Лекс думает');
 wait.innerHTML=`<svg class="lexFace" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path fill="#06070a" d="M47 95Q-8 95 11 43Q24 -1 30 9L46 37Q64 -3 68 9Q73 17 84 54Q94 95 47 95"/>
<g class="lexEyes" fill="white"><ellipse cx="29" cy="61" rx="11" ry="12"/><ellipse cx="64" cy="61" rx="11" ry="12"/></g><g fill="white"><path d="M43 75Q46 73 50 75L47 79Z"/></g>
<g class="lexPupils"><circle cx="34" cy="56" r="6"/><circle cx="69" cy="56" r="6"/>
</g><path class="lexFrames" stroke="#1556ff" stroke-width="4" fill="none" d="M14 46h29v24h-4v5H18v-5h-4zM51 46h29v24h-4v5H55v-5h-4zM43 55h8M8 53h6m66 0h6"/>
<path stroke="#1556ff" stroke-width="3.3" stroke-linecap="round" fill="none" d="M82 11l-6 5 6 5m7-13-5 16m8-13 6 5-6 5"/>
</svg>
<i></i><i></i><i></i>`;
 return wait;
}
async function send(raw){
 const s=raw.trim();if(busy||!s)return;
 if(!navigator.onLine){errors.set(current,'Для ответа Лекса нужен интернет.');render();return}
 busy=true;errors.delete(current);const {topic,detail}=screen();
 const history=messages().slice(-4).map(m=>({topic:m.topic,question:m.user,answer:[m.text,...(m.rows||[]).map(row=>row.join('')),m.tail].filter(Boolean).join(' ').slice(0,1100)}));
 const m={key:uuid(),time:Date.now(),dialog:current,user:s,text:'',topic,ai:true};
 append(m);input.value='';input.disabled=q('.send').disabled=true;render();
 const wait=typing(),output=el(thread,'div','reply lexAnswer','');
 thread.scrollTop=thread.scrollHeight;
 let displayed=0,raf=0,complete=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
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
 const result=await ask({question:s,lesson:(topic+'\n'+detail).slice(0,3400),history,stream:true},part=>{
  m.text+=part;if(!raf)raf=requestAnimationFrame(flush);
 });
 complete=true;
 if(!m.text){
  messages().pop();if(!messages().length)chats.delete(current);
  input.value=s;errors.set(current,result.error||'Не удалось получить ответ.');
 }else{
  if(result.error)m.text+='\n\n[Ответ прервался]';
  if(!raf)flush();
  try{await storeRows([m])}catch{warning='Не удалось сохранить ответ. Сохрани диалоги через профиль.';el(thread,'div','lexError',warning)}
 }
 busy=false;input.disabled=q('.send').disabled=false;
 if(!m.text)render();else context();
}
q('form').onsubmit=e=>{e.preventDefault();send(input.value)};
const vv=window.visualViewport;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
let prefs=read('layout')||{},drag=null,moved=false;
function view(){return {x:vv?.offsetLeft||0,y:vv?.offsetTop||0,w:vv?.width||innerWidth,h:vv?.height||innerHeight}}
function layout(){
 const {x,y,w,h}=view(),small=w<=600;
 const side=document.getElementById('blockSide').getBoundingClientRect();
 const anchor=u&&side.width>250&&side.right<w-280?side.right:w-12;
 const nav=byId('navigation').getBoundingClientRect();const bottom=(nav.width>nav.height&&nav.top>h*0.5)?Math.min(h-15,nav.top-y-15):h-30;
 const size=small?60:78;
 const fx=clamp(prefs.fx??anchor-size-14,10,w-size-10),fy=clamp(prefs.fy??bottom-size,10,bottom-size);
 Object.assign(fab.style,{left:x+fx+'px',top:y+fy+'px'});
 const W=full||small?w-16:Math.min(w-16,prefs.w||440),H=full?h-16:Math.min(h-24,prefs.h||610);
 const left=full?8:clamp(prefs.x??fx+size+14-W,8,w-W-8);
 const top=full?8:clamp(prefs.y??fy+size-H,8,h-H-8);
 Object.assign(panel.style,{left:x+left+'px',top:y+top+'px',width:W+'px',height:H+'px'});
 q('.grip').hidden=full;
}
function maximize(on){
 full=on;zoom.setAttribute('aria-label',on?'Восстановить размер':'Развернуть');
 zoom.innerHTML=icon(on?'M13 4v7h7m-9 9v-7H4m9-2 7-7M4 20l7-7':'M13 4h7v7M4 13v7h7M20 4l-7 7m-2 2-7 7');layout();
}
function close(){
 input.blur();panel.hidden=true;fab.hidden=false;fab.setAttribute('aria-expanded','false');layout();fab.focus({preventScroll:true});
}
fab.onclick=e=>{
 if(moved&&e.detail)return;
 context();fab.hidden=true;panel.hidden=false;fab.setAttribute('aria-expanded','true');
 maximize(false);panel.classList.add('appear');thread.scrollTop=thread.scrollHeight;
 q('.hide').focus({preventScroll:true});
};
panel.onanimationend=()=>panel.classList.remove('appear');
zoom.onclick=()=>maximize(!full);q('.hide').onclick=close;
root.onkeydown=e=>{if(e.key==='Escape'&&!panel.hidden)close()};
for(const handle of [fab,q('.head'),q('.grip')]){
 handle.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||(handle!==fab&&(full||e.target.closest('button'))))return;
  moved=false;const target=handle===fab?fab:panel;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,l:target.offsetLeft,t:target.offsetTop,w:target.offsetWidth,h:target.offsetHeight};
  handle.setPointerCapture(e.pointerId);
 };
 handle.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!moved&&Math.hypot(dx,dy)<5)return;
  moved=true;const {x,y,w,h}=view(),l=drag.l-x,t=drag.t-y;
  if(handle===fab){
   prefs.fx=clamp(l+dx,10,w-drag.w-10);prefs.fy=clamp(t+dy,10,h-drag.h-10);
   delete prefs.x;delete prefs.y;
  }else if(handle===q('.head')){
   prefs.x=clamp(l+dx,8,w-drag.w-8);prefs.y=clamp(t+dy,8,h-drag.h-8);
  }else{
   prefs.w=clamp(drag.w+dx,325,w-16);prefs.h=clamp(drag.h+dy,330,h-24);
   prefs.x=Math.min(l,w-prefs.w-8);prefs.y=Math.min(t,h-prefs.h-8);
  }
  layout();
 };
 handle.onlostpointercapture=()=>{if(drag&&moved)save('layout',prefs);drag=null};
}
const observer=new MutationObserver(update);
observer.observe(document.querySelector("main"),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","data-unit","class"]});
observer.observe(course,{attributes:true,attributeFilter:['class']});
observer.observe(lesson,{attributes:true,attributeFilter:['hidden','data-unit']});
new ResizeObserver(layout).observe(document.getElementById('blockSide'));
window.addEventListener('resize',layout);vv?.addEventListener('resize',layout);vv?.addEventListener('scroll',layout);
fab.disabled=true;ready.then(()=>{render();fab.disabled=false});
})();
