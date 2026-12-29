// All vocabulary estimates refer to the 5,000 headwords in base32.
const vocabulary32=(()=>{
const normalize=s=>String(s||'').trim().toLowerCase().replace(/ё/g,'е').replace(/[’‘]/g,"'").replace(/[.!?;,:]+$/,'').replace(/\s+/g,' ')
const roles={n:'Существительные',v:'Глаголы',a:'Прилагательные',r:'Наречия',pron:'Местоимения',num:'Числительные',prep:'Предлоги',conj:'Союзы',art:'Артикли',part:'Частицы',int:'Междометия'}
const levels=['','A1','A2','B1','B2','C1','C2']
const list=base32.map(([en,ru,tags,topic,lv],id)=>({id,en,ru,tags:tags.split(','),topic,level:levels[lv],band:Math.floor(id/1000)}))
const dict=new Map(list.map(w=>[w.en,w]))
const known=w=>!!w&&!w.likely32&&(w.known??(w.interval>0))
const status=w=>w.likely32?'Вероятно знаю':known(w)?'Знаю':w.seen?'Повторение':w.known===false?'Изучаю':'Новое'
const key=w=>normalize(w.en)
const russian=s=>normalize(s).split(/[,;/]/).map(g=>g.replace(/\s*\(.*?\)/g,'').trim()).filter(Boolean)
const gloss=w=>[...new Set([...russian(w.ru),...russian(lex28[key(w)]?.[0])])]
const english=s=>normalize(s).replace(/^to /,'').replace(/^(a|an|the) /,'')
const lemma=s=>lex28[s]?.[2]||s
const root=s=>normalize(ruForms32[normalize(s)]||s)
const rx=/[a-z]+/g
const wordIndex=new Map()
for(const w of list)for(const g of russian(w.ru)){
 if(!wordIndex.has(g))wordIndex.set(g,[])
 wordIndex.get(g).push(w.en)
}
function typo(s,t){
 if(Math.min(s.length,t.length)<5||Math.abs(s.length-t.length)>1)return false
 if(dict.has(s)||wordIndex.has(s))return false
 let i=0;while(i<s.length&&s[i]===t[i])i++
 if(s.length!==t.length)return s.slice(i+(s.length>t.length?1:0))===t.slice(i+(s.length<t.length?1:0))
 return s.slice(i+1)===t.slice(i+1)||(s[i]===t[i+1]&&s[i+1]===t[i]&&s.slice(i+2)===t.slice(i+2))
}
function accept(w,input,mode){
 const ru=mode===0||mode===2,s=ru?normalize(input):english(input)
 if(!s)return false
 const valid=ru?gloss(w):[w.en,...(wordIndex.get(russian(w.ru)[0])||[])]
 return valid.some(t=>s===t||typo(s,t)||(ru?root(s)===root(t):lemma(s)===t))
}
const contexts=new Map(),lessonWords=new Map()
for(const unit of allUnits){
 const ws=new Set()
 for(const [text,ru] of [...unit.examples,...unit.items.map(i=>[i.pre+i.correct+i.post,i.ru])]){
  if(!text||!ru)continue
  const tokens=text.toLowerCase().match(rx)||[],trans=normalize(ru).match(/[а-я]+/g)||[]
  for(const s of tokens){
   const w=dict.get(lemma(s))
   if(!w||!['n','v','a','r'].includes(w.tags[0])||w.en.length<3)continue
   if(!['the','are','can','would','should','will','have','must','may','could','might','has','was','did','not','very','here','there','now','then','too'].includes(w.en))ws.add(w.en)
   if(s!==w.en||tokens.length<4||tokens.filter(x=>x===s).length>1||contexts.has(s)||text.length>105||/[_.]{2,}/.test(text))continue
   const translation=russian(w.ru).find(g=>g.length>2&&trans.some(t=>root(t)===root(g)))
   if(translation)contexts.set(s,{text,ru,translation})
  }
 }
 lessonWords.set(unit.n,[...ws])
}
const makeMap=()=>new Map(data.words.map(w=>[key(w),w]))
let lastId=Date.now()
function put(word,source,state='',index=makeMap()){
 const en=key(word);let w=index.get(en)
 if(!w){
  const added=Date.now()
  lastId=Math.max(lastId+1,added)
  w={id:lastId,en:en==='i'?'I':en,ru:word.ru,added31:added,source32:source,seen:0,due:0,interval:0,custom:false}
  data.words.push(w);index.set(en,w)
 }
 if(state==='yes'){
  if(!known(w))w.due=Date.now()+7*864e5
  w.known=true;delete w.likely32
 }else if(state==='maybe'&&!known(w)&&!w.seen&&w.known!==false){w.likely32=true}
 else if(state==='study'){w.known=false;delete w.likely32;w.due=0;w.interval=0}
 return w
}
function importUnits(){
 const missing=data.units.filter(n=>lessonWords.has(n)&&!data.imported32?.includes(n))
 if(!missing.length)return 0
 const idx=makeMap(),before=data.words.length,old=data.imported32||[]
 for(const n of missing)for(const s of lessonWords.get(n)){
  if(idx.has(s)||data.removed32?.includes(s))continue
  put(dict.get(s),'Unit '+n,'',idx).sourceUnit=n
 }
 data.imported32=old.concat(missing)
 if(!persist()){data.words.length=before;data.imported32=old;return 0}
 return data.words.length-before
}
const eligible=w=>w.en.length>=3&&['n','a','v','r'].includes(w.tags[0])&&/^[а-яё -]{3,30}$/i.test(russian(w.ru)[0])
function test(short=false){
 const qs=[],used=new Set(),seen=new Set(),add=(w,mode)=>{used.add(w.en);qs.push({en:w.en,mode})}
 if(short){
  for(const w of shuffleArray(data.words.filter(w=>w.likely32&&dict.has(key(w)))).slice(0,15))add(dict.get(key(w)),0)
 }else{
  for(let mode=2;mode<=3;mode++){
   for(const w of shuffleArray(list.filter(w=>contexts.has(w.en)&&eligible(w)))){
    const ctx=contexts.get(w.en)
    if(used.has(w.en)||seen.has(ctx.text))continue
    seen.add(ctx.text);add(w,mode)
    if(qs.length===(mode-1)*30)break
   }
  }
  for(let band=0;band<5;band++)shuffleArray(list.filter(w=>w.band===band&&!used.has(w.en)&&eligible(w))).slice(0,12).forEach((w,i)=>add(w,i%2))
 }
 if(!short&&qs.length!==120)throw Error('Не удалось собрать тест')
 return {qs:qs.sort((a,b)=>a.mode-b.mode),short,answers:[],draft:''}
}
function outcome(q){
 const checked=q.qs.map(({en,mode},i)=>({en,mode,answer:q.answers[i],ok:accept(dict.get(en),q.answers[i],mode)}))
 return {date:Date.now(),short:q.short,checked}
}
function estimate(result){
 return Math.round(result.checked.filter(q=>q.mode<2&&q.ok).length*5000/60)
}
function apply(result){
 const idx=makeMap(),exclude=new Set(result.checked.map(r=>r.en))
 const plus=[],wrong=[]
 for(const r of result.checked){
  const old=idx.get(r.en)
  if(r.ok){
   if(!known(old))plus.push(r.en)
   put(dict.get(r.en),'Тест','yes',idx)
  }else{
   wrong.push(r.en)
   if(!old||old.likely32)put(dict.get(r.en),'Тест','study',idx)
  }
 }
 result.plus=plus;result.wrong=wrong
 if(!result.short){
  // Only random translation probes enter the stratified extrapolation.
  const profile=Array.from({length:5},(_,band)=>{
   const probes=result.checked.filter(q=>q.mode<2&&dict.get(q.en).band===band)
   return probes.filter(q=>q.ok).length/probes.length
  })
  const hits=new Map()
  result.checked.filter(q=>q.ok).forEach(q=>{const k=dict.get(q.en).topic;hits.set(k,(hits.get(k)||0)+1)})
  const targets=new Set()
  for(let b=0;b<5;b++){
   const pool=list.slice(b*1000,b*1000+1000)
   const want=Math.max(0,Math.round(1000*profile[b])-pool.filter(w=>known(idx.get(w.en))).length)
   const score=w=>w.id-20*(hits.get(w.topic)||0)-Math.min(150,lessonWordsBoost(w.en))-20*(idx.get(w.en)?.likely32?1:0)
   const available=pool.filter(w=>!exclude.has(w.en)&&!data.removed32?.includes(w.en)&&(!idx.has(w.en)||idx.get(w.en).likely32))
   available.sort((a,b)=>score(a)-score(b)).slice(0,want).forEach(w=>targets.add(w.en))
  }
  data.words=data.words.filter(w=>!w.likely32||targets.has(key(w))||w.favorite||w.vGroups?.length||w.custom)
  for(const en of targets)put(dict.get(en),'Оценка запаса','maybe',idx)
  result.estimate=estimate(result)
  result.projected=targets.size
 }
 ;(data.tests32??=[]).unshift(result);delete data.test32
}
function lessonWordsBoost(en){return data.units.some(n=>lessonWords.get(n)?.includes(en))?120:0}
return {estimate,roles,levels,list,dict,key,known,status,contexts,lemma,normalize,put,makeMap,test,outcome,apply,accept,importUnits,lessonWords}
})()
