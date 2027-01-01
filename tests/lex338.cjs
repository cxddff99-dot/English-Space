const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const src=fs.readFileSync(__dirname+'/../scripts/lex.js','utf8')
function target(){
 const handlers={},names=new Set()
 return {addEventListener(k,f){(handlers[k]??=[]).push(f)},fire(k,e){for(const f of handlers[k]||[])f(e)},
   classList:{contains:k=>names.has(k),add:k=>names.add(k),remove:(...a)=>a.forEach(k=>names.delete(k)),toggle(){}},
   style:{setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}},setAttribute(){}}
}
function check(platform){
 const win=Object.assign(target(),{scrollX:0,scrollY:0,scrollTo({left,top}){this.scrollX=left;this.scrollY=top}})
 const vv=Object.assign(target(),{scale:1,width:1376,height:1032,offsetTop:0})
 const input=target(),panel=target(),app=target(),course=target(),main=target()
 course.classList.add('active');app.contains=x=>x===course
 const doc=Object.assign(target(),{activeElement:input,documentElement:{clientWidth:1376,clientHeight:1032},body:target(),querySelector:()=>main})
 const timers=new Map(),frames=[]
 const env={window:win,document:doc,vv,app,panel,input,course,navigator:{platform,userAgent:platform,maxTouchPoints:5},
   mobile:()=>false,full:false,closing:false,q:()=>({}),setTimeout:f=>{timers.set(f,f);return f},clearTimeout:id=>timers.delete(id),
   requestAnimationFrame:f=>frames.push(f)}
 vm.runInNewContext(src.slice(src.indexOf('let dockSize337'),src.indexOf('function maximize('))+
   src.slice(src.indexOf('const tablet338'),src.indexOf('trigger.disabled=true;ready.then')),env)
 input.fire('focus')
 if(platform==='Linux'){assert(!app.classList.contains('lexPinned338'));return}
 frames.splice(0).forEach(f=>f())
 assert(!input.style.opacity)
 assert(app.classList.contains('lexPinned338'))
 for(const [h,y] of [[980,52],[876,136],[630,130],[1032,0]]){
   vv.height=h;vv.offsetTop=y;win.scrollY=120;win.fire('scroll');vv.fire('resize');vv.fire('scroll')
   assert.equal(win.scrollY,0)
   assert.equal(parseInt(panel.style.top)-y,0)
   assert.equal(parseInt(app.style['--lexPan338'])-y,0)
   assert.equal(panel.style.height,h<912?h+'px':'1032px')
 }
 input.fire('blur');for(const fn of timers.values())fn()
 assert(!app.classList.contains('lexPinned338'));assert(!app.style['--lexPan338'])
 input.fire('focus');doc.fire('focusin',{target:course})
 assert(!app.classList.contains('lexPinned338'))
 input.fire('focus');vv.scale=1.5;vv.fire('resize');assert(!app.classList.contains('lexPinned338'))
}
for(const p of ['MacIntel','iPad','Linux'])check(p)
console.log('PASS iPad dock focus, viewport pan, root scroll, keyboard, blur, refocus, zoom and desktop')
