const fs=require('fs'),assert=require('node:assert/strict')
const src=['data/lessons/units.js','data/bank.js','data/bank34.js','scripts/bank.js','scripts/assessment.js'].map(x=>fs.readFileSync(__dirname+'/../'+x,'utf8')).join('\n')
eval(src.slice(0,src.indexOf('function evaluateSet'))+` 
const esc=String,qs=courseUnits.flatMap(questionsForUnit)
for(const [re,given,ok] of [
 [/any seats left/i,'are there any left seats',false],
 [/a bank nearby/i,'is there a nearby bank',true],
 [/seats are there in the theatre/i,'How much are there seats in the theatre?',false],
 [/boxes are there in Oslo/i,'how much boxes are there in Oslo',false],
 [/some boxes in the kitchen/i,'there are',true],
 [/some boxes in the kitchen/i,'there is',false]
]){
 const q=qs.find(q=>q.unit===37&&re.test(q.sentence)&&q.type!=='multi')
 console.log(q.id,given,review335(q,given))
 assert.equal(accepts335(q,given),ok)
 if(given.includes('much'))assert.match(review335(q,given),/many.*исчисляем/)
}
let bad=0,all=0
for(const row of qs){
 if(row.type==='choice')continue
 for(const q of row.parts?row.parts.map(p=>gap335(p,row.unit)):[row]){
 const {words,start,end}=span335(q)
 const short=words.slice(start,end).join(' ')
 if(q.transform)assert(short!==normalizeAnswer(q.sentence),q.sentence)
 if(!accepts335(q,short)){if(bad++<10)console.log(q.id,short,q.sentence,q.wrong)}
 if(!accepts335(q,words.slice(Math.max(start-1,0),end).join(' ')))bad++
 all++
 }
}
console.log(all,bad)
assert.equal(bad,0)
`)
eval(src.slice(0,src.indexOf('for(const [id,prefix,result]'))+`
const esc=String,els={},$=id=>els[id]??={},data={quiz:{total:0,right:0}},localDay=()=>1,persist=()=>{},renderStats=()=>{}
record31=()=>{}
const qs=questionsForUnit(courseUnits[36])
for(const prefix of ['uq','bq']){
 const session={questions:[19,17,1,37,51].map(i=>qs[i])}
 ;['are there any left seats','is there a nearby bank','How much are there seats in the theatre?','how much boxes are there in Oslo','there are'].forEach((x,i)=>$(prefix+i).value=x)
 evaluateSet(session,prefix,'summary')
 assert.equal(session.right,2)
 assert.match($(prefix+'0-feedback').innerHTML,/<u>seats<\\/u> <u>left/)
 assert.match($(prefix+'3-feedback').innerHTML,/<u>many/)
 assert(!$(prefix+'3-feedback').innerHTML.includes('«is»'))
 assert.equal($(prefix+'4-feedback').innerHTML,'<b>Правильно</b>')
}
`)
