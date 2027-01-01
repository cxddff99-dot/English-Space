const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const script=read('scripts/route.js'),start=script.indexOf('function renderRoute('),end=script.indexOf('function routePracticeNumbers(',start);
assert(start>=0&&end>start);
const elements={},root={children:[],innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null};
const $=id=>id==='routePanel'?root:(elements[id]??={style:{},scrollTop:0});
const data={units:[1,2,60,65,66,74,85,64,5,6,7,93,94],lastUnit:103,lessonResults:{1:{right:14,total:15}},drafts:{103:{uq0:'on'}},words:[{id:1,en:'cat',ru:'мой перевод',known:true}],quiz:{right:9,total:10},attempts26:[{name:'Старая тренировка'}],trans31:[{title:'Сохранённый текст Лекса'}]};
const ctx=vm.createContext({assert,data,$,root,document:{documentElement:{classList:{contains:()=>false}}},selectedUnit:()=>103,esc:s=>String(s),shortTitle:Array.from({length:115},(_,i)=>'Тема '+(i+1)),persist:()=>{throw Error('Rendering must never write storage')}});
vm.runInContext(read('data/route.js')+'\n'+script.slice(start,end)+String.raw`
const before=JSON.stringify(data)
renderRoute()
const dots=()=>[...root.innerHTML.matchAll(/<span class="block333-dot (complete|partial|empty)" style="--block-progress:([^%]+)%" role="img" aria-label="([^"]+)"[^>]*><\/span><span class="block332-name">([^<]+)<\/span>/g)].map(m=>({state:m[1],percent:Number(m[2]),label:m[3],title:m[4]}))
let d=dots();assert.equal(d.length,blocks24.length)
assert.equal(d.filter(x=>x.state==='complete').length,4)
assert.equal(d.filter(x=>x.state==='empty').length,blocks24.length-5)
assert.equal(d[4].state,'partial');assert.equal(d[4].percent,50);assert(d[4].label.includes('2 из 4'))
assert(d.slice(0,4).every(x=>x.percent===100&&x.label.startsWith('Блок пройден')))
assert(d.slice(5).every(x=>x.percent===0&&x.label.startsWith('Блок не начат')))
assert(!root.innerHTML.includes('✓'));assert(!root.innerHTML.includes('block332-check'))
assert(root.innerHTML.includes('data-route-unit="103" aria-current="true"'))
assert.equal(JSON.stringify(data),before,'rendering preserves all old state')
data.units.push(103);renderRoute();assert.equal(dots()[4].percent,75)
data.units.push(9);renderRoute();assert.equal(dots()[4].state,'complete');assert.equal(dots()[4].percent,100)
data.units=[];renderRoute();assert(dots().every(x=>x.state==='empty'&&x.percent===0))
data.units=Array.from(routeUnits);renderRoute();assert(dots().every(x=>x.state==='complete'&&x.percent===100))
`,ctx);
const css=read('styles/update332.css');assert(css.includes('.block333-dot{flex:0 0 18px;width:18px;height:18px'));assert(css.includes('.lessonRow i{width:12px;height:12px'));assert(css.includes('conic-gradient(var(--green) 0 var(--block-progress)'));assert(!css.includes('block332-check'));
assert(read('scripts/app.js').includes("const KEY='english_space_v1'"));assert(read('scripts/lex.js').includes("indexedDB.open('EnglishSpaceLex293',1)"));assert(read('service-worker.js').includes("english-space-v333"));assert(read('service-worker.js').includes('styles/update332.css'));
console.log('PASS all block states, 50/75/100% transitions, no checks, 18/12px contract, unchanged progress and Lex storage identifiers');
