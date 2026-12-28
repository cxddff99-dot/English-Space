// Run from any directory with Node.js. Uses isolated fixtures only.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const {updateAwards,achievementRules}=vm.runInNewContext(fs.readFileSync(__dirname+'/../scripts/awards.js','utf8')+';({updateAwards,achievementRules})')
const blank=()=>({units:[],words:[],quiz:{total:0,right:0}})
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const units=n=>({units:seq(n,i=>i+1)})
const days=n=>({activity:Object.fromEntries(seq(n,i=>[new Date(Date.UTC(2026,11,26+i)).toISOString().slice(0,10),60]))})
const right=n=>({quiz:{total:n,right:n}})
const texts=n=>({readTexts:Object.fromEntries(seq(n,i=>[i,true]))})
const words=n=>({words:seq(n,i=>({en:'word'+i,custom:true,interval:0}))})
const practice=n=>({attempts26:seq(n,()=>({rows:[{state:1},{state:0}]})).concat([{rows:[{state:-1}]}])})
const fixtures={
 first:[1,units],pair:[2,days],century:[100,right],week:[7,days],reader:[10,texts],
 collector:[100,n=>({words:seq(100,i=>({interval:i<n?8:4}))})],
 perfect:[100,n=>({lessonResults:{1:{pct:n}}})],marathon:[1000,n=>({quiz:{total:n,right:7}})],
 graduate:[115,units],five:[5,units],fifteen:[15,units],fifty:[50,units],fortnight:[14,days],
 hour:[3600,n=>({activity:{'2026-03-01':n}})],tenHours:[36000,n=>({activity:{'2026-03-01':18000,'2026-03-02':n-18000}})],
 ace:[500,right],word:[1,words],tenWords:[10,words],
 revision:[15,n=>({repeats:{'2026-08-06':{old:true},'2026-08-07':Object.fromEntries(seq(n,i=>['word'+i,true]))}})],
 practice:[1,practice],habit:[10,practice],block:[85,n=>({tests24:{'block:0:1':n}})],story:[1,texts],
 writer:[1,n=>({studio:{history:seq(n,()=>({title:'Письмо'}))}})],exam:[85,n=>({tests24:{'stage:2':n}})]
}
assert.equal(achievementRules(blank()).length,25)
assert.equal(updateAwards(blank()).filter(a=>a.ok).length,0)
const all=blank()
for(const [id,[goal,build]] of Object.entries(fixtures)){
 const state=blank(),read=x=>updateAwards(x).find(a=>a.id===id)
 assert.equal(read(Object.assign(state,build(goal-1))).ok,false,id+' early')
 const earned=read(Object.assign(state,build(goal)))
 assert.equal(earned.ok,true,id+' missed')
 const saved=JSON.parse(JSON.stringify(state))
 assert.equal(read(Object.assign(saved,build(goal-1))).earnedAt,earned.earnedAt,id+' lost')
 Object.assign(all,build(goal));updateAwards(all)
}
assert.equal(updateAwards(all).filter(a=>a.ok).length,25)
assert.equal(updateAwards({...blank(),activity:{'2026-03-01':60,'2026-03-02':0,'2026-03-03':60}}).some(a=>a.ok),false)
assert.equal(updateAwards({...blank(),units:[1,1,1,1,1]}).find(a=>a.id==='five').ok,false)
assert.equal(updateAwards({...blank(),perfect:{60:true}}).find(a=>a.id==='perfect').ok,true)
console.log('PASS: 25 thresholds, 25 retained awards, empty and full collections, gaps and duplicates')
