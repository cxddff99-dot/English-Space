(()=>{
'use strict';
const root=document.createElement('div');
root.id='lex';
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const cat='<img alt="" draggable="false" src="./avatars/lex.svg">';
root.innerHTML=`
<button class="fab" aria-label="Спросить Лекса" aria-controls="lexPanel" aria-expanded="false">${cat}</button>
<div class="panel" id="lexPanel" role="dialog" aria-label="Лекс" hidden>
<div class="head">${cat}<div class="title"><b>Лекс</b><small>Офлайн</small><div class="topic"></div></div>
<button class="zoom" aria-label="Развернуть"></button>
<button class="hide" aria-label="Свернуть">${icon('M5 12h14')}</button></div>
<div class="thread" role="log" tabindex="0" aria-label="Переписка"></div>
<div class="verify" hidden></div><div class="lexActions"></div>
<div class="lexModes"><span class="privacy">Вопрос, тема и до 4 пар реплик передаются через Cloudflare в PlusVibe.</span><button class="toggleAI"></button></div><form><input maxlength="420" autocomplete="off" placeholder="Задать вопрос…" aria-label="Вопрос Лексу"><button class="send" aria-label="Отправить">${icon('M12 20V4m-7 7 7-7 7 7')}</button></form>
<div class="grip" title="Изменить размер">${icon('M6 17 17 6m-5 12 6-6')}</div></div>`;
document.body.append(root);
const q=s=>root.querySelector(s),fab=q('.fab'),panel=q('.panel'),thread=q('.thread'),input=q('input'),zoom=q('.zoom');
const lesson=document.getElementById('unitLesson'),course=document.getElementById('page-course');
const read=k=>{try{return JSON.parse(localStorage.getItem('lex29.'+k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lex29.'+k,JSON.stringify(v))}catch{q('small').textContent='В памяти вкладки'}};
const cache=new Map();
let id=-1,u,chat,full=false;
const endpoint='https://english-space-lex.cxddff99.workers.dev/lex';
try{sessionStorage.removeItem('lex29.connection')}catch{}
let link=navigator.onLine, busy=false, manualOffline=false,sitekey='';
function mode(){
 link=navigator.onLine&&!manualOffline;
 q('small').textContent=link?'ИИ · PlusVibe':'Офлайн';
 q('.toggleAI').textContent=link?'Офлайн':'Включить ИИ';
 q('.toggleAI').disabled=busy||!navigator.onLine;
 q('.privacy').hidden=!link;
}
q('.toggleAI').onclick=()=>{
 manualOffline=!manualOffline;delete chat.error;mode();render()
};
for(const name of ['online','offline'])window.addEventListener(name,()=>{mode();render()});
mode();
async function request(body){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),body.check?12000:75000);
 try{
  const res=await fetch(endpoint,{method:'POST',redirect:'error',referrerPolicy:'no-referrer',credentials:'omit',signal:ctrl.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await res.json();
  if(!res.ok||!result.text)return {error:result.text||'Чат временно недоступен.'};
  return result;
 }catch{return {error:'Нет ответа от сервера. Проверь интернет или выбери «Офлайн».'}}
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
    size:'flexible',retry:'never',callback:resolve,
    'error-callback':()=>{reject();return true},'expired-callback':()=>reject(),'timeout-callback':()=>reject()
   });
  });
 }finally{
  clearTimeout(timeout);
  if(widget!=null)window.turnstile.remove(widget);
  box.replaceChildren();box.hidden=true;
 }
}
async function ask(body){
 if(!sitekey){
  const init=await request({check:true});
  if(!init.sitekey)return {error:init.error||'Подключение Лекса обновляется. Попробуй позже.'};
  sitekey=init.sitekey;
 }
 try{
  const token=await verify();
  const result=await request({...body,token});
  if(result.error)sitekey='';
  return result;
 }catch{
  sitekey='';
  return {error:'Cloudflare не смог проверить подключение. Проверь блокировщики в Safari или выбери офлайн-режим.'};
 }
}
async function onlineSend(s){
 if(busy)return;
 const target=chat,key=id;
 const history=target.messages.filter(m=>m.ai).slice(-4).map(m=>({question:m.user,answer:m.text.slice(0,1100)}));
 const lesson=u?('Unit '+u.n+' · '+u.topic+' '+u.title+'\n'+u.rule).slice(0,2000):'Общий вопрос';
 busy=true;input.value='';delete target.draft;target.waiting=s;render();
 const result=await ask({question:s,lesson,history});
 busy=false;delete target.waiting;
 if(result.error){target.error=result.error;target.draft=s;if(chat===target)input.value=s}
 else{
  target.messages.push({user:s,text:result.text,ai:true});target.messages=target.messages.slice(-12);
  save(key,{messages:target.messages,index:target.index,pending:target.pending});
 }
 render();
}

function context(){
 const active=course.classList.contains('active')&&!lesson.hidden;
 const next=active?Number(lesson.dataset.unit)||0:0;
 if(next!==id){
  if(chat&&!chat.waiting)chat.draft=input.value;
  id=next;u=courseUnits.find(x=>x.n===id);
  if(!cache.has(id))cache.set(id,read(id)||{messages:[],index:0});
  chat=cache.get(id);input.value=chat.draft||'';
  q('.topic').textContent=u?'Unit '+id+' · '+u.topic:'English Space';
  render();
 }
 layout();
}
function el(parent,tag,cls,text){
 const node=document.createElement(tag);node.className=cls;node.textContent=text;parent.append(node);return node;
}
function render(){
 mode();
 thread.replaceChildren();
 if(link&&!chat.messages.length&&!chat.waiting)el(thread,'div','reply','Привет! Я Лекс. Задай вопрос по английскому или попроси меня разобрать пример из урока.');
 if(!link&&!chat.messages.length)el(thread,'div','reply',u?
 'Привет! Я Лекс. Могу напомнить правило, показать пример или дать задание по этому юниту. Пока отвечаю по материалам курса без ИИ.':
 'Привет! Я Лекс. Открой юнит в разделе «Курс», и мы разберём его вместе. В офлайн-режиме я использую материалы урока.');
 for(const m of chat.messages){
  if(m.user)el(thread,'div','mine',m.user);
  if(m.text)el(thread,'div','reply',m.text);
  if(m.rows){
   const block=el(thread,'div','sample','');
   for(const [pre,key,post,ru] of m.rows){
    const line=el(block,'b','',pre);el(line,'strong','',key);line.append(post);block.append(ru||'');
   }
  }
  if(m.tail)el(thread,'div','reply',m.tail);
 }
 if(chat.waiting){el(thread,'div','mine',chat.waiting);el(thread,'div','reply','Лекс думает…')}
 if(chat.error)el(thread,'div','reply',chat.error);
 input.disabled=q('.send').disabled=busy;
 const tools=q('.lexActions');tools.replaceChildren();
 const actions=busy?[]:link?(u?['Ещё пример','Объясни проще','Задание']:[]):!u?['Открыть курс']:chat.pending?['Показать ответ','Ещё пример','Правило']:['Ещё пример','Объясни проще','Задание'];
 for(const label of actions)el(tools,'button','',label).onclick=()=>label==='Открыть курс'?(close(),document.querySelector('[data-page="course"]').click()):send(label);
 thread.scrollTop=thread.scrollHeight;
}
const row=a=>[a.pre,a.correct,a.post,a.ru];
const norm=s=>s.trim().toLowerCase().replace(/’/g,"'").replace(/[.!?]+$/,'');
function answer(s){
 if(!u)return {text:'Выбери юнит в разделе «Курс». Тогда я смогу показать его правило и примеры.'};
 const t=norm(s),items=u.items;
 if(t==='показать ответ'&&chat.pending){
  const a=chat.pending;delete chat.pending;return {text:a.why,rows:[row(a)]};
 }
 if(/пример|example/.test(t)){
  const a=items[chat.index++%items.length];delete chat.pending;
  return {text:a.why,rows:[row(a)]};
 }
 if(/задани|упражнен|провер[ьи]|тест/.test(t)){
  const a=chat.pending=items[chat.index++%items.length];
  return {text:'Заполни пропуск. Напиши только пропущенную часть.',rows:[[a.pre,'___',a.post,a.ru]]};
 }
 if(id===1&&(/\bare\b.*\bis\b|\bis\b.*\bare\b|neighbours/.test(t)||t==='объясни проще')){
  chat.pending={pre:'My friends ',correct:'are',post:' here.',ru:'Мои друзья здесь.',why:'Friends — несколько друзей, поэтому используем are.'};
  return {text:'Один сосед — my neighbour, поэтому is. Несколько соседей — my neighbours, поэтому are.',rows:[['My neighbour ','is',' friendly.','Мой сосед дружелюбный.'],['My neighbours ','are',' friendly.','Мои соседи дружелюбные.']],tail:'Попробуй сам: My friends ___ here.'};
 }
 if(chat.pending&&!/правил|почему|объясни|проще/.test(t)){
  const a=chat.pending;delete chat.pending;
  const ok=[a.correct,a.pre+a.correct+a.post].some(v=>norm(v)===t);
  return {text:ok?'Правильно!':'Вариант из урока. '+a.why,rows:[row(a)]};
 }
 if(/проще|правил|почему|объясни|теори|не понимаю|как |разбер/.test(t)){
  const a=items[chat.index%items.length];
  return t.includes('проще')?{text:a.why||u.rule,rows:[row(a)]}:{text:u.rule,rows:[row(a)]};
 }
 return {text:'Пока я отвечаю по готовым материалам. Выбери подсказку ниже или напиши «Правило».'};
}
function send(s){
 s=s.trim();if(!s)return;
 if(busy)return;
 delete chat.error;
 if(link)return onlineSend(s);
 chat.messages.push({user:s,...answer(s)});chat.messages=chat.messages.slice(-12);
 input.value='';delete chat.draft;save(id,chat);render();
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
 const bottom=h-(document.body.classList.contains('phone')?102:30);
 const size=small?60:78;
 const fx=clamp(prefs.fx??anchor-size-14,10,w-size-10),fy=clamp(prefs.fy??bottom-size,10,h-size-10);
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
const observer=new MutationObserver(context);
observer.observe(course,{attributes:true,attributeFilter:['class']});
observer.observe(lesson,{attributes:true,attributeFilter:['hidden','data-unit']});
new ResizeObserver(layout).observe(document.getElementById('blockSide'));
window.addEventListener('resize',layout);vv?.addEventListener('resize',layout);vv?.addEventListener('scroll',layout);
context();
})();
