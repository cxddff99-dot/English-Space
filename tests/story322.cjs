const assert=require('node:assert/strict'),fs=require('fs')
const read=s=>fs.readFileSync(__dirname+'/../'+s,'utf8')
const js=read('scripts/new.js')
eval(['data/lessons/units.js','data/vocabulary/lexicon.js','data/vocabulary/base.js'].map(read).join('\n')+
'\nconst allUnits=courseUnits,data={units:[1,2,60,65,3,4,5,6],words:[]}\n'+read('scripts/word-model.js')+'\n'+js.slice(js.indexOf('const directions='),js.indexOf('function store(t)'))+`
const units=data.units,words=new Set('my sister is ten today i am make a she love art draw cat watch me now smile the and with'.split(' '))
for(const w of vocabulary32.list)if(words.size<263&&!/^(card|watching|drawing|making|smiling|loves)$/.test(w.en))words.add(w.en)
const k={words,units},style=storyPlan322(k,profile311(k),30,50)
assert.equal(words.size,263)
for(const s of ['the','and','with'])assert(style.allow(s))
const t={title:'Подарок',en:'My sister is ten today. I am making a card. My sister loves art. I am drawing a cat. My cat is watching me. Now my sister is smiling. She loves my card.',ru:'Моей сестре сегодня десять лет. Я делаю открытку. Моя сестра любит искусство. Я рисую кота. Мой кот наблюдает за мной. Теперь моя сестра улыбается. Ей нравится моя открытка.',units:[1,3,5,60,65],newWords:[]}
const result=checkStory(t,k,0)
console.log(result)
assert(result.some(w=>w.en==='card'&&w.ru.includes('открытка')))
assert(!result.some(w=>['making','watching','drawing','loves'].includes(w.en)))
assert.doesNotThrow(()=>checkStory({...t,en:t.en.replace('a cat','the cat')},k,0))
for(const item of ['I went home','She will come','I can help','If I go home','I was late'])assert.throws(()=>checkStory({...t,en:t.en.replace('I am making a card',item)},k,0),/юнитов/)
const scene={title:'Воскресный завтрак',units:[1,3,5,60],en:'On Sunday morning my sister usually makes breakfast for us, but today she is still in bed. I am in the kitchen with my little brother because we want a surprise for her. First we make tea. Then I draw a big heart on a card and my brother puts two cups on the table. Now our sister is at the door. She is smiling because the little heart on her card is also on her toast.',ru:'По воскресеньям завтрак нам обычно готовит сестра, но сегодня она ещё в постели. Мы с младшим братом на кухне, потому что хотим устроить ей сюрприз. Сначала завариваем чай. Потом я рисую на открытке большое сердце, а брат ставит на стол две чашки. Вот и сестра в дверях. Она улыбается, потому что на тосте такое же сердечко, как на открытке.'}
const base=new Set(tokens(scene.en).filter(w=>!helper323.includes(w)&&w!=='cups'));base.add('cup')
assert.deepEqual(checkStory(scene,{words:base,units},1),[])
assert.deepEqual(data.units,[1,2,60,65,3,4,5,6])
const first={title:'Дом',units:[1],en:'It is cold in the house, but it is warm in the kitchen. A cat is on a chair and two dogs are on the floor. Finally everyone is warm.',ru:'В доме холодно, но на кухне тепло. Кот на стуле, а две собаки на полу. Наконец всем тепло.'}
assert.deepEqual(checkStory(first,{words:new Set(tokens(first.en)),units:[1]},0),[])
assert.throws(()=>checkStory({...first,en:first.en.replace('is on a chair','is sitting on a chair')},{words:new Set(tokens(first.en)),units:[1]},0),/юнитов/)
assert.throws(()=>checkStory(t,k,2),/120/)
console.log('PASS 8 units, 263 words, grammar, glossary and length')
`)
