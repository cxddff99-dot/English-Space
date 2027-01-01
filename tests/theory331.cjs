const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=s=>fs.readFileSync(__dirname+'/../'+s,'utf8')
const app=read('scripts/app.js'), helpers=app.slice(app.indexOf('function sentenceFor'),app.indexOf('function openUnit'))
const ctx=vm.createContext({assert})
vm.runInContext(['data/lessons/units.js','data/lessons/revision34.js','data/lessons/theory331.js','scripts/theory331.js'].map(read).join('\n')+'\n'+helpers+String.raw`
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
assert.equal(theory331.length,115)
let tables=0,questions=0,rows=0
for(const u of courseUnits){
 const n=u.n, r=revision34[n-1], t=theory331[n-1],view=renderTheory331(u,r)
 assert(t.tip&&t.tables.length,n)
 const combined=view.theory+view.examples
 assert(combined.includes(esc(u.rule)),n+' original rule')
 for(const [h,b] of u.details||[])assert(combined.includes(esc(b)),n+' original detail')
 for(const [en,ru] of theoryExamples(u)) assert(combined.includes(esc(en))||r.examples.slice(1).some(x=>sentenceFor(x)===en),n+' original example')
 for(const [bad,good,why] of theoryMistakes(u))assert(combined.includes(esc(why)),n+' original mistake')
 assert(!/<(?:img|svg|canvas)\b/i.test(combined),n+' no pictures')
 assert(!combined.includes('::')&&!combined.includes('undefined'),n+' markup')
 for(const table of t.tables){
  tables++;assert(table.title&&table.headers.length>=2&&table.rows.length>1)
  for(const row of table.rows){rows++;assert.equal(row.length,table.headers.length);for(const cell of row){assert(cell);assert.equal((cell.match(/~/g)||[]).length%2,0)}}
 }
 assert.equal((view.theory.match(/<table /g)||[]).length,t.tables.length)
 let mini=r.examples[0];assert(mini.correct!==mini.wrong)
 assert(view.theory.includes('data-correct="'+n%2+'"'))
 assert.equal((view.theory.match(/data-theory331-choice="/g)||[]).length,2)
 assert(view.theory.includes('data-theory331-choice="'+n%2+'" aria-pressed="false">'+esc(mini.correct)))
 assert(view.theory.includes('data-theory331-choice="'+(1-n%2)+'" aria-pressed="false">'+esc(mini.wrong)))
 questions++;
 // Simulate each button click against a DOM-like object to test both feedback branches.
 const state=()=>({values:{},toggle(k,v){this.values[k]=v}})
 const feedback={hidden:true,children:[],classList:state(),append(...children){this.children=children}}
 const buttons=[0,1].map(i=>({dataset:{theory331Choice:String(i)},classList:state(),setAttribute(k,v){this[k]=v},closest(){return root}}))
 const root={dataset:{correct:String(n%2)},querySelectorAll(){return buttons},querySelector(s){return s==='.theory331-feedback'?feedback:{content:{cloneNode:()=>({solution:sentenceFor(mini)})}}}}
 globalThis.document={createElement:()=>({})}
 for(const i of [1-n%2,n%2]){
  theory331Choice(buttons[i])
  assert.equal(feedback.hidden,false)
  assert.equal(feedback.classList.values['is-right'],i===n%2)
  assert.equal(feedback.classList.values['is-wrong'],i!==n%2)
  assert.equal(buttons[i]['aria-pressed'],'true')
  assert.equal(buttons[1-i]['aria-pressed'],'false')
  assert.equal(feedback.children[1].solution,sentenceFor(mini))
 }
 delete globalThis.document
}
console.log('PASS '+courseUnits.length+' units, '+tables+' tables, '+rows+' table rows, '+questions+' mini-checks (both answers tested)')
`,vm.createContext({console,assert}))
assert(app.includes("const KEY='english_space_v1'"))
assert(read('scripts/lex.js').includes('EnglishSpaceLex293'))
assert(read('styles/course.css').includes('#unitTheory,#unitExamples{font-size:16px;line-height:1.55}'))
assert(read('styles/course.css').includes('#unitTheory h3{font-size:21px;'))
assert(read('styles/course.css').includes('#page-course #unitLesson .muted{font-size:15px}'))
assert(read('styles/main.css').includes('.theory-table table{border-collapse:collapse;width:100%;font-size:14px}'))
assert.equal((read('styles/theory331.css').match(/font-size:[^;}]+/g)||[]).join(';'),'font-size:14px')
for(const p of ['data/lessons/theory331.js','scripts/theory331.js','styles/theory331.css']){
 assert(read('index.html').includes('./'+p))
 assert(read('service-worker.js').includes('./'+p))
}
console.log('PASS font-size contract, storage identifiers, script and offline cache wiring')
