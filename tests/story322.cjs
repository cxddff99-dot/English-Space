const assert=require('node:assert/strict'),fs=require('fs')
const read=s=>fs.readFileSync(__dirname+'/../'+s,'utf8')
const js=read('scripts/new.js')
eval(['data/lessons/units.js','data/vocabulary/lexicon.js','data/vocabulary/base.js'].map(read).join('\n')+
'\nconst allUnits=courseUnits,data={units:[1,2,60,65,3,4,5,6],words:[]}\n'+read('scripts/word-model.js')+'\n'+js.slice(js.indexOf('const directions='),js.indexOf('function store(t)'))+`
const units=data.units,words=new Set('my sister is ten today i am make a she love art draw cat watch me now smile the and with'.split(' '))
for(const w of vocabulary32.list)if(words.size<263&&!/^(card|watching|drawing|making|smiling|loves)$/.test(w.en))words.add(w.en)
const k={words,units},style=storyPlan322(k,profile311(k),30,50)
assert.equal(words.size,263)
for(const s of ['the','and','with'])assert(!style.allow(s))
const t={title:'Подарок',en:'My sister is ten today. I am making a card. My sister loves art. I am drawing a cat. My cat is watching me. Now my sister is smiling. She loves my card.',ru:'Моей сестре сегодня десять лет. Я делаю открытку. Моя сестра любит искусство. Я рисую кота. Мой кот наблюдает за мной. Теперь моя сестра улыбается. Ей нравится моя открытка.',units:[1,3,5,60,65],newWords:[]}
const result=checkStory(t,k,0)
console.log(result)
assert(result.some(w=>w.en==='card'&&w.ru.includes('открытка')))
assert(!result.some(w=>['making','watching','drawing','loves'].includes(w.en)))
assert.throws(()=>checkStory({...t,en:t.en.replace('a cat','the cat')},k,0),/69/)
assert.throws(()=>checkStory(t,k,2),/120/)
console.log('PASS 8 units, 263 words, grammar, glossary and length')
`)
