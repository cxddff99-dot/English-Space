const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const script=read('scripts/route.js'),start=script.indexOf('function renderRoute('),end=script.indexOf('function routePracticeNumbers(',start);
assert(start>=0&&end>start);
const elements={},root={children:[],innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null};
const $=id=>id==='routePanel'?root:(elements[id]??={style:{},scrollTop:0});
const data={units:[1,2,60,65,66,74,85,64,5,6,7,93,94,3,4],lastUnit:103,lessonResults:{1:{right:14,total:15}},drafts:{103:{uq0:'on'}},words:[{id:1,en:'cat',ru:'мой перевод',known:true}],quiz:{right:9,total:10},attempts26:[{name:'Старая тренировка'}],trans31:[{title:'Сохранённый текст Лекса'}]};
const ctx=vm.createContext({assert,data,$,root,document:{documentElement:{classList:{contains:()=>false}}},selectedUnit:()=>103,esc:s=>String(s),shortTitle:Array.from({length:115},(_,i)=>'Тема '+(i+1)),persist:()=>{throw Error('Rendering must never write storage')}});
vm.runInContext(read('data/route.js')+'\n'+script.slice(start,end)+String.raw`
const before=JSON.stringify(data)
renderRoute()
const tracks=()=>[...root.innerHTML.matchAll(/<span class="route334-track" data-route-state="(complete|partial|empty)" style="--block-progress:([^%]+)%" role="img" aria-label="([^"]+)"[^>]*><\/span><span class="block332-name">([^<]+)<\/span>/g)].map(m=>({state:m[1],percent:Number(m[2]),label:m[3],title:m[4]}))
let d=tracks();assert.equal(d.length,blocks24.length)
assert.equal(d.filter(x=>x.state==='complete').length,4)
assert.equal(d.filter(x=>x.state==='empty').length,blocks24.length-6)
assert.equal(d[4].state,'partial');assert.equal(d[4].percent,50);assert(d[4].label.includes('2 из 4'))
assert(d.slice(0,4).every(x=>x.percent===100&&x.label.startsWith('Блок пройден')))
const present=d.find(x=>x.title==='Present Continuous');assert.equal(present.state,'partial');assert(Math.abs(present.percent-200/3)<0.00001)
assert(d.slice(5).filter(x=>x.title!=='Present Continuous').every(x=>x.percent===0&&x.label.startsWith('Блок не начат')))
assert(!root.innerHTML.includes('✓'));assert(!root.innerHTML.includes('block332-check'));assert(!root.innerHTML.includes('block333-dot'))
assert(![...root.innerHTML.matchAll(/class="([^"]*)"/g)].some(m=>m[1].split(/\s+/).some(c=>['empty','partial','complete'].includes(c))), 'generic status classes must not inherit unrelated styles')
assert.equal((root.innerHTML.match(/class="route334-units"/g)||[]).length,blocks24.length)
assert.equal((root.innerHTML.match(/class="route334-unit-mark"/g)||[]).length,115)
assert.equal((root.innerHTML.match(/class="lessonRow done"/g)||[]).length,15)
assert(!root.innerHTML.includes('<i aria-hidden="true"></i>'))
assert(root.innerHTML.includes('data-route-unit="103" aria-current="true"'))
assert.equal(JSON.stringify(data),before,'rendering preserves all old state')
data.units.push(103);renderRoute();assert.equal(tracks()[4].percent,75)
data.units.push(9);renderRoute();assert.equal(tracks()[4].state,'complete');assert.equal(tracks()[4].percent,100)
data.units=[];renderRoute();assert(tracks().every(x=>x.state==='empty'&&x.percent===0))
data.units=Array.from(routeUnits);renderRoute();assert(tracks().every(x=>x.state==='complete'&&x.percent===100))
`,ctx);
const css=read('styles/update332.css');
assert(css.includes('route334-track'));assert(css.includes('width:4px;min-width:4px;max-width:4px;height:24px;min-height:24px;max-height:24px'));
assert(css.includes('width:10px;min-width:10px;max-width:10px;height:3px;min-height:3px;max-height:3px'));
assert(css.includes('padding:0;margin:0;border:0;border-radius:4px'));
assert(css.includes('linear-gradient(to top,var(--green) 0%,var(--green) var(--block-progress)'));
assert(css.includes('.route334-units::before'));assert(css.includes('[data-route-state="empty"]{background:var(--line)}'));
assert(!css.includes('block332-check'));assert(!css.includes('block333-dot'));assert(!css.includes('block332-complete>summary'));
assert(/\.empty\s*\{[^}]*padding:22px/.test(read('styles/main.css')), 'original collision regression is covered');
assert(read('scripts/app.js').includes("const KEY='english_space_v1'"));assert(read('scripts/lex.js').includes("indexedDB.open('EnglishSpaceLex293',1)"));assert(read('service-worker.js').includes("english-space-v338"));assert(read('service-worker.js').includes('styles/update332.css'));
console.log('PASS all block states, 50/75/100% transitions, isolated track/dash sizing, no circles or checks, unchanged progress and Lex storage identifiers');
