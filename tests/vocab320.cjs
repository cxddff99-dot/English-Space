const assert=require('node:assert/strict'),fs=require('fs')
const read=s=>fs.readFileSync(__dirname+'/../'+s,'utf8')
eval(['data/lessons/units.js','data/vocabulary/lexicon.js','data/vocabulary/base.js'].map(read).join('\n')+'\n'+read('scripts/assessment.js').split('function evaluateSet')[0]+
`\nconst allUnits=courseUnits,data={units:[1,2,60,65],words:[{en:'today',ru:'сегодня',favorite:true,known:true}]},persist=()=>true
`+read('scripts/word-model.js')+`
const m=vocabulary32
assert.equal(m.dict.size,5000)
for(const w of m.list)assert(w.level&&w.topic&&w.tags.every(t=>m.roles[t])&&w.ru)
assert(m.importUnits()>0);assert.equal(m.importUnits(),0)
assert(m.dict.get('work').tags.includes('v')&&m.dict.get('work').tags.includes('n'))
for(let i=0;i<10;i++){
 const t=m.test()
 assert.equal(new Set(t.qs.map(q=>q.en)).size,120)
 for(let mode=0;mode<4;mode++)assert.equal(t.qs.filter(q=>q.mode===mode).length,30)
 t.answers=t.qs.map(q=>q.mode%2?q.en:q.mode===2?m.contexts.get(q.en).translation:m.dict.get(q.en).ru.split(/[,;/]/)[0])
 const result=m.outcome(t)
 assert.deepEqual(result.checked.filter(q=>!q.ok),[])
 if(!i){t.answers.fill('',15,30);m.apply(m.outcome(t))}
}
const t=m.test(true)
assert.equal(t.qs.length,15)
t.answers=t.qs.map((q,i)=>i?'':m.dict.get(q.en).ru.split(/[,;/]/)[0])
m.apply(m.outcome(t))
assert(m.known(m.makeMap().get(t.qs[0].en)))
assert(t.qs.every(q=>!m.makeMap().get(q.en).likely32))
assert(m.makeMap().get('today').favorite)
assert.equal(m.makeMap().size,data.words.length)
console.log('PASS 5,000 words, 10 full tests, 15-word check and import')
`)
