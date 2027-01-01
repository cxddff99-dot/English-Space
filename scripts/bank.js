// The indexes of the original questions remain stable for legacy attempts.
function extras31(u){
 return bank31[u.n-1].map(([pre,correct,wrong,post,ru,type],i)=>{
  const q=unitQuestion(u,{pre,correct,wrong,post,ru,why:'Здесь нужна форма «'+correct+'». '+u.rule},u.items.length+i)
  q.type=type
  if(type==='multi'){
   const at=pre.length,end=at+correct.length
   const other=[...q.sentence.matchAll(/[A-Za-z]+(?:'[a-z]+)?/g)].filter(m=>m.index>=end||m.index+m[0].length<=at).sort((a,b)=>b[0].length-a[0].length)[0]
   const pair=[[at,correct],[other.index,other[0]]].sort((a,b)=>a[0]-b[0])
   const [[a,s],[b,t]]=pair
   q.targets=[s,t];q.segments=[q.sentence.slice(0,a),q.sentence.slice(a+s.length,b),q.sentence.slice(b+t.length)]
   q.note='Используй оба фрагмента — '+shuffleArray(q.targets).join(' / ')
  }
  if(type==='rewrite')q.note='Перепиши всё предложение, исправив выделенную форму.'
  return q
 })
}
const original31=u=>legacyQuestions31(u).slice(0,u.items.length+(u.n===1?1:0))
function choose31(ns,count){
 const cycles=data.cycles34??={}
 const groups=shuffleArray([...new Set(ns)]).slice(0,count).map(n=>{
  const pool=questionsForUnit(allUnits[n-1]), state=cycles[n]??={used:[],bad:[]}
  const poolIds=new Set(pool.map(q=>q.id))
  state.used=[...new Set((state.used||[]).filter(id=>poolIds.has(id)))];state.bad=(state.bad||[]).filter(id=>poolIds.has(id))
  const selected=new Set(),families=new Map(),types=new Map(),targets=new Map()
  return ()=>{
   if(state.used.length>=pool.length)state.used=[]
   const fresh=pool.filter(q=>!state.used.includes(q.id)&&!selected.has(q.id))
   const available=fresh.length?fresh:pool.filter(q=>!selected.has(q.id))
   if(!available.length)return
   // First prioritize diversity across the grammar, then distinct template families and prior errors.
   const score=q=>{
    const fam=q.family||q.id, target=q.type==='multi'?q.targets.join('|'):q.target
    return (q.source==='original34'?4:0)+(state.bad.includes(q.id)?3:0)
      -(families.get(fam)||0)*10-(types.get(q.type)||0)*5-(targets.get(target)||0)*2+Math.random()*1.5
   }
   const q=available.map(q=>[q,score(q)]).sort((a,b)=>b[1]-a[1])[0][0]
   selected.add(q.id);families.set(q.family||q.id,(families.get(q.family||q.id)||0)+1)
   types.set(q.type,(types.get(q.type)||0)+1);const target=q.type==='multi'?q.targets.join('|'):q.target
   targets.set(target,(targets.get(target)||0)+1)
   if(!state.used.includes(q.id))state.used.push(q.id)
   return q
  }
 })
 const out=[]
 while(out.length<count&&groups.length){
  for(const next of groups.slice()){
   const q=next()
   if(q)out.push(q);else groups.splice(groups.indexOf(next),1)
   if(out.length>=count)break
  }
 }
 persist()
 return shuffleArray(out)
}
function size31(){return [15,16,17,18,19,20].includes(data.prefs?.count)?data.prefs.count:15+Math.floor(Math.random()*6)}
function unit31(u){
 const n=u.n, saved=data.sets31?.[n]
 if(saved)return saved.map(id=>question31(n,id)).filter(Boolean)
 if(Object.keys(data.drafts?.[n]||{}).length)return original31(u)
 return choose31([n],size31())
}
const cache31=new Map()
function question31(n,id){
 if(!cache31.has(n))cache31.set(n,new Map([...legacyQuestions31(allUnits[n-1]),...questionsForUnit(allUnits[n-1])].map(q=>[q.id,q])))
 const q=cache31.get(n)?.get(id)
 return q&&{...q,options:q.options?shuffleArray(q.options):undefined,words:q.words?shuffleArray(q.words):undefined}
}
function record31(s,prefix){
 const rows=s.questions.map((q,i)=>{
  const {ok,answered}=evaluateQuestion(q,i,prefix)
  const inputs=[...$(prefix+i+'-question').querySelectorAll('input')]
  const answer=q.type==='choice'?q.options[inputs.findIndex(el=>el.checked)]:inputs.map(el=>el.value).join(' / ')
  const state=(q.revision===34?data.cycles34:data.cycles31)?.[q.unit]
  if(state&&answered)state.bad=[...state.bad.filter(x=>x!==q.id),...(ok?[]:[q.id])]
  return {n:q.unit,id:q.id,state:ok?1:answered?0:-1,answer:answer||'',type:q.type,...(q.type==='order'?{words:q.words}:{})}
 })
 if(typeof vocabulary32!=='undefined')vocabulary32.observeQuestions(rows,s.questions)
 if(prefix==='uq'){
  const n=rows[0].n
  s.stamp??=Date.now()
  data.course31=[{date:s.stamp,rows,ns:[n],name:'Unit '+n+' · '+shortTitle[n-1],key:'course',right:s.right,pct:Math.floor(100*s.right/rows.length)},...(data.course31||[]).filter(a=>a.date!==s.stamp)]
 }
}
