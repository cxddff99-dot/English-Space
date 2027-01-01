const assert=require('node:assert/strict'),fs=require('fs')
const src=fs.readFileSync(__dirname+'/../scripts/lex.js','utf8')
const doc={clientWidth:1536,clientHeight:1152},vv={width:1536,height:1152,offsetTop:0,offsetLeft:0}
const panel={style:{},setAttribute(){}},app={},input={},closing=false,q=()=>({}),main={getBoundingClientRect:()=>({left:80})}
const document={documentElement:doc,activeElement:null,body:{classList:{toggle(){}},style:{setProperty(){}}},querySelector:()=>main}
let full=false,phone=false
const mobile=()=>phone
eval(src.slice(src.indexOf('let dockSize337'),src.indexOf('function maximize('))+`
layout()
const start={...panel.style}
document.activeElement={matches:()=>true}
for(const h of [1110,760,710,1152]){
 vv.height=h;vv.offsetTop=1152-h;doc.clientHeight=h
 layout();assert.deepEqual(panel.style,start)
}
vv.height=760;vv.offsetTop=0;layout();assert.deepEqual(panel.style,start)
document.activeElement=input;layout();assert.equal(panel.style.height,'760px')
vv.height=1100;layout();assert.deepEqual(panel.style,start)
document.activeElement={matches:()=>true};doc.clientWidth=1152;doc.clientHeight=1536;layout()
assert.equal(panel.style.height,'1536px')
full=true;layout();assert.equal(panel.style.height,'1100px')
full=false;phone=true;vv.height=480;layout();assert.equal(panel.style.height,'480px')
console.log('PASS dock, keyboard, composer, rotation, full and phone')
`)
