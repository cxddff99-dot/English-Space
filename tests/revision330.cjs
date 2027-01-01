const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const read=s=>fs.readFileSync(__dirname+'/../'+s,'utf8')
const source=['data/lessons/units.js','data/lessons/revision34.js','data/bank.js','data/bank34.js','scripts/bank.js','scripts/assessment.js'].map(read).join('\n')
vm.runInNewContext(source.slice(0,source.indexOf('function evaluateSet'))+`
const allUnits=courseUnits,data={units:[1,5,60],quiz:{right:9,total:10},words:[{en:'cat',ru:'кот'}],cycles31:{1:{used:['1-0'],bad:['1-1']}},lessonResults:{1:{pct:90}},attempts26:[{rows:[{n:1,id:'1-0'}]}]},persist=()=>true,esc=s=>String(s)
let el={},radio
function $(k){return el[k]}
const document={querySelector(){return radio===undefined?null:{value:radio}}}
const prior=JSON.stringify(data)
let counts={},total=0
for(const u of courseUnits){
 const n=u.n,qs=questionsForUnit(u),old=legacyQuestions31(u)
 assert.equal(qs.length,75)
 assert.equal(old.length,75)
 assert.equal(new Set(qs.map(q=>q.id)).size,75)
 assert.equal(new Set(qs.map(q=>q.sentence)).size,75)
 assert(qs.every(q=>q.id.startsWith('34-'+n+'-')))
 assert.equal(revision34[n-1].examples.length,4)
 assert(revision34[n-1].focus)
 assert.equal(qs.filter(q=>q.type==='rewrite'&&q.transform).length,1)
 for(const q of qs){
  counts[q.type]=(counts[q.type]||0)+1;total++
  assert(q.sentence&&q.why,q.id)
  assert.equal(question31(n,q.id).sentence,q.sentence)
  assert(!old.some(o=>o.id===q.id))
  radio=q.options?.indexOf(q.sentence)
  el={'t0':{value:q.type==='fill'?q.target:q.sentence}}
  if(q.type==='multi'){
   assert.equal(q.parts.length,2)
   assert.equal(q.parts.map(p=>p.pre+p.target+p.post).join(' · '),q.sentence)
   assert(q.targets.every((t,i)=>t!==q.parts[i].wrong))
   q.targets.forEach((v,i)=>el['t0-'+i]={value:v})
  }
  assert(evaluateQuestion(q,0,'t').ok,'correct rejected '+q.id+' '+q.sentence)
  if(q.type==='multi'){
   el['t0-1'].value=q.parts[1].wrong
   assert(!evaluateQuestion(q,0,'t').ok,'wrong gap '+q.id)
   el['t0-1'].value=''
   assert(evaluateQuestion(q,0,'t').partial,'partial '+q.id)
   el['t0-1'].value=q.targets[1];el['t0-0'].value=q.parts[0].wrong
   assert(!evaluateQuestion(q,0,'t').ok,'wrong first '+q.id)
   assert(renderQuestion(q,0,'t').includes('t0-1'))
  }else if(q.type==='choice'){
   assert(q.options.length>=2)
   assert(q.options.every(o=>o))
   q.options.forEach((o,j)=>{if(o!==q.sentence){radio=j;assert(!evaluateQuestion(q,0,'t').ok,q.id)}})
  }else{
   el.t0.value=q.incorrect;assert(!evaluateQuestion(q,0,'t').ok,'wrong accepted '+q.id+' '+q.incorrect+' -> '+q.sentence)
   if(q.type==='fix'){el.t0.value=q.target;assert(evaluateQuestion(q,0,'t').ok,'short rejected '+q.id)}
   if(q.type==='fill'){el.t0.value=q.sentence;assert(evaluateQuestion(q,0,'t').ok,'full rejected '+q.id)}
  }
  if(q.type==='translate'){assert(q.ru);assert(renderQuestion(q,0,'t').includes('<summary>Подсказка</summary>'))}
 }
 for(const q of old){assert.equal(question31(n,q.id).sentence,q.sentence,'historical ID '+q.id)}
 const cycle=Array.from({length:5},()=>choose31([n],15)).flat()
 assert.equal(new Set(cycle.map(q=>q.id)).size,75,'cycle '+n)
}
assert.equal(total,8625)
assert.equal(counts.multi,1610)
assert(matches34("My favorite shop is open.", "My favourite shop is open.",[],{type:'translate'}))
assert(matches34("Yesterday we went home.","We went home yesterday.",[],{type:'translate',unit:11}))
assert(!matches34("He go home yesterday","He went home yesterday",[],{type:'translate',unit:11}))
const orig=JSON.parse(prior)
for(const k of Object.keys(orig))assert.equal(JSON.stringify(data[k]),JSON.stringify(orig[k]),'old data changed '+k)
data.sets31={1:['1-0','1-multi']};assert.deepEqual(unit31(courseUnits[0]).map(q=>q.id),['1-0','1-multi'])
data.sets31={1:['34-1-0','34-1-74']};assert.deepEqual(unit31(courseUnits[0]).map(q=>q.id),['34-1-0','34-1-74'])
console.log('PASS',total,counts,'all original IDs, draft IDs and saved progress verified')
`,{console,assert})
