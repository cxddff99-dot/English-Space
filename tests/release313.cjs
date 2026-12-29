const assert=require('node:assert/strict'),fs=require('fs')
const read=file=>fs.readFileSync(__dirname+'/../'+file,'utf8')
function part(name,from,to){
 const js=read('scripts/'+name+'.js'),i=js.indexOf(from),j=js.indexOf(to,i)
 assert(i>=0&&j>i)
 return js.slice(i,j)
}
let saved
const localStorage={setItem(key,value){assert.equal(key,'english_space_v1');saved=value}}
const KEY='english_space_v1',readFailed31=false
class El {
 constructor(){this.children=[]}
 append(...nodes){this.children.push(...nodes)}
 after(other){this.next=other}
 setAttribute(name,value){this[name]=value}
}
const src=new El(),document={createElement:()=>new El()},$=()=>src,window={},renderStats=()=>{},renderHome=()=>{}
let data={units:[1,2,60,65,3,4,5,6],quiz:{right:88,total:99},words:[],trans31:[{title:'Старый текст',answer:'Ответ'}],unitReviews:{1:{completed:123,step:2}},lessonResults:{1:{pct:90}},activity:{}}
const original=JSON.stringify(data)
const code=[
 read('data/lessons/units.js'),'const allUnits=courseUnits;',read('scripts/awards.js'),
 part('app','function restoreData','const previousKey'),part('app','function persist','function esc'),
 part('route','function manual313',"$('mark313').onclick"),
 part('new','const directions=','function store(t)'),
 `
assert(!manual313(1));assert(!manual313(116));assert(manual313(66))
data=restoreData(JSON.parse(saved))
assert.equal(data.units.length,9);assert(data.manual313[66]);assert(data.unitReviews[66].completed)
assert(profile311(knowledge()).grammar.some(([n])=>n===66))
assert.deepEqual(data.quiz,JSON.parse(original).quiz)
assert.deepEqual(data.lessonResults,JSON.parse(original).lessonResults)
assert(manual313(66));assert.deepEqual(data.units,JSON.parse(original).units)
assert(!data.unitReviews[66]);assert.equal(data.unitReviews[1].step,2)
const t={title:'Репетиция',en:'My sister is a singer. She is singing now. I am listening. She is nervous. Her voice is quiet. I am smiling. She is smiling now. Her voice is strong. She is ready.',ru:'Моя сестра — певица. Она сейчас поёт. Я слушаю. Она волнуется. Её голос звучит тихо. Я улыбаюсь. Теперь и она улыбается. Её голос звучит уверенно. Она готова.',units:[1,3,60,65],newWords:[{en:'singer',ru:'певица'},{en:'nervous',ru:'взволнованная'},{en:'voice',ru:'голос'}]}
const k={units:data.units,words:new Set(tokens(t.en))}
for(const w of t.newWords)k.words.delete(w.en)
assert.deepEqual(checkStory(t,k,0),t.newWords)
assert.throws(()=>checkStory({...t,newWords:[]},k,0))
assert.throws(()=>checkStory({...t,units:[1,9]},k,0))
assert.throws(()=>checkStory(t,k,1))
assert.throws(()=>checkStory(t,{...k,units:[1,2,60,65]},0))
k.words.delete('strong');assert.throws(()=>checkStory(t,k,0))
showWords313(t);const box=src.next
assert.equal(box.children.length,4)
data.trans31.unshift(t)
for(const row of box.children.slice(1)){const add=row.children[2];add.onclick();add.onclick();assert(add.disabled)}
assert.equal(data.words.length,3);data=restoreData(JSON.parse(saved));assert.equal(data.words.length,3)
assert.deepEqual(data.trans31[1],JSON.parse(original).trans31[0]);showWords313(data.trans31[0])
assert(src.next.children.slice(1).every(row=>row.children[2].disabled))
assert(!knowledge().words.has('nervous'))
console.log('PASS manual completion, undo, old data, course scope, grammar, glossary, duplicates, length and persistence')
`].join('\n')
eval(code)
assert(!/starter311|pair311|На семейном фото/.test(read('scripts/new.js')))
assert(read('scripts/stats.js').includes('passed.has(id)?4'))
assert(read('index.html').includes('id="mark313"'))
