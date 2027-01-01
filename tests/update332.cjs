const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const newjs=read('scripts/new.js'),model=read('scripts/word-model.js');
const slice=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const data={units:[1,5,93,94],quiz:{right:31,total:38},words:[
 {id:1,en:'quietly',ru:'тихо (мой перевод)',known:true,favorite:true,due:123,custom:true},
 {id:2,en:'borrow',ru:'брать взаймы',likely32:true},
 {id:3,en:'remember',ru:'помнить',known:false,seen:2,due:456}
],removed32:['leave'],trans31:[{title:'Проверенный рассказ',en:'I quietly open the window. I borrow a book.',newWords:[{en:'quietly',ru:'тихо'},{en:'leave',ru:'уходить'},{en:'window',ru:'окно'},{en:'borrow',ru:'брать взаймы'}],answer:'Ответ',edits:[]}],attempts26:[{name:'Старая тренировка',rows:[{n:93,id:'34-93-0'}]}],pending31:[{uid:7,ids:[[93,'34-93-0']],values:[['my answer']]}],prefs:{count:17}}
const prior=JSON.parse(JSON.stringify(data))
const c=vm.createContext({assert,console,data,prior,persist:()=>true});
vm.runInContext(['data/lessons/units.js','data/vocabulary/lexicon.js','data/vocabulary/base.js'].map(read).join('\n')+'\nconst allUnits=courseUnits;\n'+model+'\n'+slice(newjs,'function formatKey332','function translation(t,')+String.raw`
const m=vocabulary32
assert.equal(m.category332(data.words[0]),'known')
assert.equal(m.category332(data.words[1]),'new')
assert.equal(m.category332(data.words[2]),'study')
assert.equal(m.importStories(),1)
assert.equal(m.importStories(),0)
assert.equal(m.makeMap().get('window').source32,'Текст Лекса')
assert.equal(m.category332(m.makeMap().get('window')),'new')
assert.equal(m.makeMap().get('leave'),undefined)
assert.equal(m.importStory({newWords:[{en:'window',ru:'другой перевод'}]}),0)
assert.equal(m.makeMap().get('window').ru,'окно')
assert.equal(m.importStory({source332:'Чтение',newWords:[{en:'garden',ru:'сад'}]}),1)
assert.equal(m.makeMap().get('garden').source32,'Чтение')
assert.equal(m.importStory({newWords:[{en:'leave',ru:'уходить'}]},true),1)
assert(!data.removed32.includes('leave'))
const q={id:'34-93-19',unit:93,sentence:'I opened the door quietly.',type:'translate'}
assert(m.observeQuestions([{state:1}], [q])>0)
const count=data.words.length
assert.equal(m.observeQuestions([{state:1}], [q]),0)
assert.equal(data.words.length,count)
assert(!m.known(m.makeMap().get('door')))
assert.equal(m.makeMap().get('door').exposure332.length,1)
assert.equal(m.observeQuestions([{state:0}], [{id:'wrong',unit:93,sentence:'I bought a bicycle.'}]),0)
assert.equal(m.makeMap().get('quietly').ru,prior.words[0].ru)
assert.equal(m.makeMap().get('quietly').favorite,true)
assert.equal(m.makeMap().get('quietly').due,123)
assert(!m.known(m.makeMap().get('borrow')))
assert.equal(m.makeMap().get('remember').due,456)
assert.equal(m.importStory({newWords:[{en:'<script>',ru:'слово'},{en:'xyz',ru:'<img> я'}]}),0)
assert.equal(m.makeMap().size,data.words.length)
for(const name of ['units','quiz','pending31','attempts26','trans31','prefs'])assert.equal(JSON.stringify(data[name]),JSON.stringify(prior[name]),name)
const edit=(from,to)=>({from,to,why:'Исправление'})
for(const [a,b] of [['He opened the door','He opened the door.'],['He  opened the door.','He opened the door.'],['He opened the door .','He opened the door.'],['He opened the door She went home','He opened the door. She went home.'],['Hello,world.','Hello, world.'],['  ',' '],['.','']]){
 assert(cosmetic332(edit(a,b)),a+' -> '+b)
 assert.equal(normalizeEdits({answer:a},{edits:[edit(a,b)]}).length,0)
}
for(const [a,b] of [['He open the door','He opened the door.'],['I like cats','I like dogs'],['not good','good'],['3.5','35'],['Lets go','Let\'s go'],['nowhere','now here'],['Are you sure?','Are you sure.']]){
 assert(!cosmetic332(edit(a,b)),a+' -> '+b)
 assert.equal(normalizeEdits({answer:a},{edits:[edit(a,b)]}).length,1)
}
const mixed={answer:'He  open the door',edits:[]}
mixed.edits=normalizeEdits(mixed,{edits:[edit('He  open the door','He opened the door.')]})
assert.equal(mixed.edits.length,1)
assert.equal(score(mixed),'0 из 1 без исправлений')
const history={answer:'He opened the door',edits:[{...edit('door','door.'),pos:14}],summary:'Нет точки'}
assert.equal(score(history),'1 из 1 без исправлений')
assert(summary332(history).includes('принят'))
assert.equal(history.edits.length,1,'history unchanged')
console.log('PASS automatic import, duplicate/deletion protection, old data, confirmed mastery, punctuation-only filtering')
`,c);
// Exercise the unified practice composer via a DOM-like object that tracks new IDs and callbacks.
const calls=[],els={},root={querySelectorAll:s=>s==='[data-mode332]'?[0,1,2].map(n=>({dataset:{mode332:n}})):[]}
const ctx=vm.createContext({assert,console,data:{units:[1,5,93],skills24:{93:[1,0,0]},tests24:{},prefs:{count:17}},root,window:{studioOptions332:()=>[[0,'A1 · Дом']]},routeUnits:[1,5,93,94],allUnits:Array.from({length:115},(_,i)=>({title:'Unit '+(i+1)})),shortTitle:Array.from({length:115},(_,i)=>'Тема '+(i+1)),learningStages:[{blocks:[['Present Simple',[5]],['Порядок слов',[93,94]]]}],practiceBlocks:[{title:'Глагол',units:[1,5]}],routePracticeNumbers:()=>[1,5,93],dueReviewUnits:()=>[93],selectedUnit:()=>5,size31:()=>17,records:()=>[],unitName:n=>'Unit '+n,directions:['RU → EN','EN → RU'],topics:['Дом','Работа'],sizes:['Короткий','Средний'],esc:s=>String(s),$:id=>els[id],show:html=>{for(const k of Object.keys(els))delete els[k];for(const m of html.matchAll(/id="([^"]+)"/g))els[m[1]]={innerHTML:'',disabled:false,onclick:null,onchange:null};ctx.html=html},api:{launch:(...a)=>calls.push(a)},translation:(...x)=>calls.push(['translation',...x]),openStudio:(...x)=>calls.push(['studio',...x]),calls});
vm.runInContext(slice(newjs,'let mode332=','function records()')+String.raw`
home()
assert(html.includes('Грамматика')&&html.includes('Тексты')&&html.includes('Экзамены'))
assert(html.includes('value="17" selected'))
$('start332').onclick();assert.equal(calls.at(-1)[0],'units');assert.equal(calls.at(-1)[2][0],93)
$('grammar332').onchange({target:{value:'done'}});$('start332').onclick();assert.equal(calls.at(-1)[2].length,3)
$('grammar332').onchange({target:{value:'units'}});assert($('start332').disabled)
$('unitPick332').onchange({target:{type:'checkbox',checked:true,value:'5'}});assert(!$('start332').disabled)
$('start332').onclick();assert.equal(calls.at(-1)[2][0],5)
$('grammar332').onchange({target:{value:'block'}});$('start332').onclick();assert.equal(calls.at(-1)[0],'block:0:0')
mode332=1;home();$('dir332').onchange({target:{value:'1'}});$('start332').onclick();assert.equal(calls.at(-1)[0],'translation');assert.equal(calls.at(-1)[2].dir,1)
$('textKind332').onchange({target:{value:'1'}});$('start332').onclick();assert.equal(calls.at(-1)[0],'studio');assert.equal(calls.at(-1)[1],1)
$('textKind332').onchange({target:{value:'2'}});$('start332').onclick();assert.equal(calls.at(-1)[1],3)
mode332=2;home();$('start332').onclick();assert.equal(calls.at(-1)[0],'stage:2')
$('exam332').onchange({target:{value:'theme'}});$('start332').onclick();assert.equal(calls.at(-1)[0],'theme:0')
console.log('PASS unified practice: recommended, all, custom, blocks, translation, reading, writing, tests, exams')
`,ctx)
assert(read('scripts/route.js').includes('ids.length>0&&ids.every(id=>data.units.includes(id))'))
assert(read('styles/update332.css').includes('outline-color:var(--green)'))
assert(read('scripts/assessment.js').includes('<summary>Подсказка</summary>'))
assert(read('scripts/app.js').includes("const KEY='english_space_v1'"))
assert(read('scripts/lex.js').includes('EnglishSpaceLex293'))
for(const f of ['index.html','service-worker.js'])assert(read(f).includes('styles/update332.css'))
console.log('PASS block-completion, blue focus, link hint, original storage identifiers, offline wiring')
// Initial and interactive dictionary render using a minimal DOM-like adapter.
const vd={};
class VEl{
 constructor(){this._html='';this.hidden=false;this.onclick=null;this.oninput=null}
 set innerHTML(html){this._html=html;for(const m of html.matchAll(/\bid="([^"]+)"/g))vd[m[1]]=new VEl()}
 get innerHTML(){return this._html}
 addEventListener(name,fn){this[name]=fn}
}
for(const id of ['vbody','vedit','vtabs','vadd','page-vocab'])vd[id]=new VEl()
c.$=id=>vd[id];c.window={scrollTo(){}};
c.starterWords=[];c.renderHome=()=>{};c.renderStats=()=>{};c.lexArt=()=>'';c.esc=s=>String(s??'').replace(/[<>&"']/g,'');c.localDay=()=> '2027-01-01';c.shuffleArray=a=>a.slice();c.dueWords=()=>data.words.filter(w=>!w.likely32&&(!w.due||w.due<=Date.now()));
vm.runInContext(read('scripts/vocab.js'),c)
assert(vd.vtabs.innerHTML.includes('Новые')&&vd.vtabs.innerHTML.includes('Изучаю')&&vd.vtabs.innerHTML.includes('Знаю'))
assert(vd.vbody.innerHTML.includes('searchV332'))
assert(vd.vList332.innerHTML.includes('автоматически'))
const click=(v)=>vd['page-vocab'].click({target:{closest:()=>({dataset:{v}})}})
click('ustatus:known');assert(vd.vList332.innerHTML.includes('quietly'))
vd.searchV332.oninput({target:{value:'remember'}});assert(vd.vList332.innerHTML.includes('remember'),'global personal search across categories')
vd.searchV332.oninput({target:{value:'elephant'}});assert(vd.vList332.innerHTML.includes('elephant'))
const match=vd.vList332.innerHTML.match(/data-v="base332:(\d+)"/);if(match){click('base332:'+match[1]);assert(vd.vbody.innerHTML.includes('wordTitle332'));click('unified332')}
click('ustatus:new');click('review332');assert(vd.vbody.innerHTML.includes('Показать перевод'));click('flip');assert(vd.vbody.innerHTML.includes('Знаю'))
click('easy');assert(vd.vbody.innerHTML.includes('reviewCard332'));click('unified332')
assert(vd.vbody.innerHTML.includes('searchV332'))
vd.searchV332.oninput({target:{value:'suitcase'}});assert(vd.vList332.innerHTML.includes('suitcase'));assert(vd.vList332.innerHTML.includes('local332:suitcase'))
click('local332:suitcase');assert(vd.vbody.innerHTML.includes('wordTitle332'));click('unified332')
console.log('PASS unified dictionary: initial render, status tabs, global search, base addition, card review and return')
