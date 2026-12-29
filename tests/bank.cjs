const fs=require('fs'),vm=require('vm'),assert=require('node:assert')
process.chdir(__dirname+'/..')
let pre=['data/lessons/units.js','data/bank.js','scripts/bank.js','scripts/assessment.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
vm.runInNewContext(pre.slice(0,pre.indexOf('function evaluateSet'))+`
const data={},allUnits=courseUnits,persist=()=>{},esc=s=>s
let answer,el
function $(k){return el[k]}
const document={querySelector(){return {value:answer}}}
let counts={},bad=0,all=0
for(const u of courseUnits){
 const qs=questionsForUnit(u)
 assert.equal(qs.length,75)
 assert.equal(new Set(qs.map(q=>q.id)).size,75)
 assert.equal(new Set(qs.map(q=>q.sentence)).size,75);for(const [k,v] of Object.entries({fill:15,choice:10,fix:10,translate:15,multi:5,rewrite:10,order:10}))assert.equal(qs.filter(q=>q.type===k).length,v)
 for(const q of qs){
  all++
  counts[q.type]=(counts[q.type]||0)+1
  assert(q.why&&q.sentence)
  assert(!/[$@#%][A-Z]/.test(q.sentence+q.ru))
  el={'t0':{value:q.type==='fill'?q.target:q.sentence}}
  if(q.type==='multi'){assert.equal(q.segments.map((x,i)=>x+(q.targets[i]||'')).join(''),q.sentence);q.targets.forEach((v,i)=>el['t0-'+i]={value:v})}
  answer=q.options?.indexOf(q.sentence)
  assert(evaluateQuestion(q,0,'t').ok,q.id)
  if(q.type!=='multi'){
   el.t0.value=q.incorrect;answer=1-answer
   if(evaluateQuestion(q,0,'t').ok){bad++;console.log('wrong accepted',q.id,q.incorrect,q.sentence)}
  }
 }
 const ids=Array.from({length:5},()=>choose31([u.n],15).map(q=>q.id)).flat()
 assert.equal(new Set(ids).size,75)
}
assert.equal(bad,0);assert.equal(all,8625);console.log(all,counts,bad)
`,{console,assert})
