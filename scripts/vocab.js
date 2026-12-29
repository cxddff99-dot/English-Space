(()=>{
const body=$('vbody'), modal=$('vedit'), tabs=$('vtabs')
const names=['Все слова','Наборы','По юнитам','Повторение']
const defaults=[
 ['Путешествия','journey leave through everywhere between early'],
 ['Еда и напитки','breakfast enough enjoy'],
 ['Дом','family clean clothes quiet together busy'],
 ['Работа','improve learn answer begin important decide change choose remember thought'],
 ['Город','city expensive beautiful friendly careful different borrow lend'],
 ['Погода','weather always usually sometimes never often perhaps'],
 ['Время','again before already still almost'],
 ['Другие слова','about afraid because although']]
const paths=['M3 7H21V20H3ZM9 7V4H15V7M6 7V20M18 7V20M10 12L14 11L15 14L11 15Z','M2 7H18V13Q18 19 10 19Q2 19 2 13ZM18 9Q24 8 22 12Q21 15 18 14M2 21H20M7 4L8 2M12 4L13 2','M2 11L12 2L22 11M5 8V21H19V8M10 21V14H14V21','M4 16V4H20V16ZM4 16L1 20H23L20 16M10 18H14M11 8L9 10L11 12M14 8L16 10L14 12','M2 22V10H8V2H16V13H22V22ZM8 10V22M16 13V22M11 6H13M11 10H13M11 14H13M11 18H13M5 14V15M19 16V17','M6 20Q0 20 2 15Q3 12 6 13C6 5 17 5 17 13C24 12 24 20 18 20ZM12 8A5 5 0 0 1 21 12M16 1V3M22 4L21 5M10 3L11 4','M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 6V12L17 15','M2 5H9L12 8H22V20H2Z']
const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
const sound=svg('M2 9H6L11 5V19L6 15H2ZM15 9Q18 12 15 15M18 5Q25 12 18 19')
const btn=(a,t,c='vb')=>'<button type="button" class="'+c+'" data-v="'+a+'">'+t+'</button>'
const speak=t=>'<button type="button" class="vb vsound" aria-label="Прослушать" data-say="'+esc(t)+'">'+sound+'</button>'
const norm=t=>t.trim().toLowerCase().replace(/\s+/g,' ')
const count=n=>n+' '+(n%100>=11&&n%100<=14?'слов':n%10===1?'слово':[2,3,4].includes(n%10)?'слова':'слов')
const sets=()=>defaults.map(x=>x[0]).concat(data.vSets||[])
const groups=w=>w.vGroups??defaults.flatMap(([n,s])=>s.split(' ').includes(norm(w.en))?[n]:[])
const members=n=>data.words.filter(w=>groups(w).includes(sets()[n]))
const examples=allUnits.map(u=>u.examples.filter(([en,ru])=>en&&ru))
const ipa=Object.fromEntries(starterWords.map(([s],i)=>[s,'əˈbaʊt əˈfreɪd əˈɡen ˈɔːlweɪz ˈɑːnsə ˈbjuːtɪfəl bɪˈkɒz bɪˈfɔː bɪˈɡɪn bɪˈtwiːn ˈbrekfəst ˈbɪzi ˈkeəfəl tʃeɪndʒ tʃuːz ˈsɪti kliːn kləʊðz ˈdɪfrənt ˈɜːli ɪˈnʌf ˈevriweə ɪkˈspensɪv ˈfæməli ˈfrendli ɪmˈpɔːtənt lɜːn liːv ˈjuːʒuəli ˈsʌmtaɪmz ˈnevə ˈɒfən ˈkwaɪət rɪˈmembə ɪmˈpruːv ˈdʒɜːni ɔːlˈðəʊ θruː θɔːt təˈɡeðə ˈweðə ɪnˈdʒɔɪ pəˈhæps ɔːlˈredi stɪl ˈɔːlməʊst ˈbɒrəʊ lend dɪˈsaɪd'.split(' ')[i]]))
const phon=w=>w.ipa?'<small>/'+esc(w.ipa)+'/</small>':Object.hasOwn(ipa,norm(w.en))?'<small>/'+ipa[norm(w.en)]+'/</small>':''
const knownExamples={journey:['The journey took two hours.','Поездка заняла два часа.'],improve:['I want to improve my English.','Я хочу улучшить свой английский.']}
const example=w=>w.example?[w.example,w.exampleRu]:Object.hasOwn(knownExamples,norm(w.en))?knownExamples[norm(w.en)]:examples.flat().find(([s])=>(' '+norm(s).replace(/[.,!?]/g,'')+' ').includes(' '+norm(w.en)+' '))
let tab=0,folder=-1,query='',fav=false,expanded=-1,queue=[],pos=0,back=false,unit=1,onlyDone=false
const find=t=>data.words.findIndex(w=>norm(w.en)===norm(t))
function saved(){persist();renderStats();renderHome()}
function search(){return '<input class="field" id="vsearch" type="search" placeholder="Найти слово или перевод" value="'+esc(query)+'">'}
function list(){
 const words=(folder<0?data.words:members(folder)).filter(w=>(!fav||w.favorite)&&norm(w.en+' '+w.ru).includes(norm(query))).slice().sort((a,b)=>a.en.localeCompare(b.en,'en'))
 let letter='',rail='',out=''
 for(const w of words){
  const n=data.words.indexOf(w),l=w.en[0]?.toUpperCase()||'#',show=n===expanded
  if(letter!==l){letter=l;rail+=btn('jump:'+n,esc(l));out+='<b class="vletter" id="vl'+n+'">'+esc(l)+'</b>'}
  out+='<div class="ventry '+(show?'vopen':'')+'"><div class="vbar">'+speak(w.en)+btn('expand:'+n,'<b>'+esc(w.en)+'</b><span>'+esc(w.ru)+'</span>'+(w.favorite?'★ ':'')+(show?'⌃':'⌄'),'vrow')+'</div>'
  if(show){
   const ex=example(w)
   out+='<div class="vextra">'+phon(w)+'<small>'+(w.due>Date.now()?'Повторение '+new Date(w.due).toLocaleString('ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'Пора повторить')+'</small>'+(ex?'<p>'+esc(ex[0])+'<small>'+esc(ex[1]||'')+'</small></p>':'')+'<div class="vtools">'+btn('familiar:'+n,(w.known??(w.interval>0))?'✓ Знаю':'Знаю это слово')+btn('edit:'+n,'＋ В набор / Изменить')+btn('fav:'+n,w.favorite?'★ Убрать из избранного':'☆ В избранное')+(w.custom?btn('del:'+n,'Удалить'):'')+'</div></div>'
  }
  out+='</div>'
 }
 $('vlist').innerHTML='<div style="flex:1;min-width:0">'+(out||'<p>Здесь пока нет слов.</p>')+'</div><div class="vrail">'+rail+'</div>'
}
function listing(){
 body.innerHTML=(folder<0?'':'<div class="vbar">'+btn('folders','‹ Наборы')+'<b>'+esc(sets()[folder])+'</b>'+btn('deck','Повторить набор →')+'</div>')+'<div class="vbar">'+search()+btn('star',fav?'★ Избранное':'☆ Избранное')+'</div><div id="vlist"></div>'
 $('vsearch').oninput=e=>{query=e.target.value;list()};list()
}
function folders(){
 body.innerHTML='<div class="vbar">'+search()+btn('due','Повторить '+count(dueWords().length)+' →','primary')+'</div><div class="vbar"><h2>Мои наборы</h2>'+btn('new','＋ Новый набор')+'</div><div class="vtiles">'+sets().map((n,i)=>btn('set:'+i,svg(paths[Math.min(i,7)])+'<b>'+esc(n)+'</b><small>'+count(members(i).length)+'</small>','vtile')).join('')+'</div>'
 $('vsearch').oninput=e=>{query=e.target.value;tab=0;draw();$('vsearch').focus()}
}
function phrases(n){
 return examples[n-1].map(([en,ru],i)=>{
 const index=find(en),q=allUnits[n-1].items.find(x=>x.pre+x.correct+x.post===en)
 const text=q?esc(q.pre)+'<em>'+esc(q.correct)+'</em>'+esc(q.post):esc(en).replace(/([a-zA-Z’'-]+)([.!?]*)$/,'<em>$1</em>$2')
 return '<div class="vphrase">'+speak(en)+text+'<small>'+esc(ru)+'</small>'+btn('phrase:'+n+':'+i,index<0?'＋ В словарь':'В словаре ✓')+'</div>'
 }).join('')
}
function lessons(){
 const ids=[...new Set(routeUnits)].filter(n=>!onlyDone||data.units.includes(n))
 body.innerHTML='<div class="vbar">'+btn('done',onlyDone?'✓ Только пройденные':'Только пройденные')+btn('due','Повторить слова →')+'</div><div class="vunits">'+(ids.map(n=>'<details '+(unit===n?'open':'')+'><summary>Unit '+n+' · '+esc(shortTitle[n-1])+'<small>'+examples[n-1].length+' прим.</small></summary><div class="vgrid">'+(unit===n?phrases(n):'')+'</div></details>').join('')||'Пройденных юнитов пока нет.')+'</div>'
 body.querySelectorAll('details').forEach((el,i)=>el.ontoggle=()=>{if(el.open){unit=ids[i];if(!el.lastChild.childElementCount)el.lastChild.innerHTML=phrases(unit)}})
}
function begin(words){
 window.scrollTo(0,0)
 tab=3;queue=words.slice();pos=0;back=false;draw()
}
function cards(){
 const w=queue[pos]
 if(!w){body.innerHTML='<div class="vcard"><h2>'+(pos?'Повторение завершено':'На сейчас всё')+'</h2><p>К повторению · '+count(dueWords().length)+'</p><div class="vtools">'+(dueWords().length?btn('due','Повторить по расписанию'):'')+(data.words.length?btn('all','Повторить все слова'):'')+btn('folders','К наборам')+'</div></div>';return}
 const ex=example(w)
 body.innerHTML='<div class="vbar"><b>'+(pos+1)+' из '+queue.length+'</b><div class="progress" style="flex:1"><span style="width:'+100*(pos+1)/queue.length+'%"></span></div>'+btn('shuffle','Перемешать')+'</div><div class="vcard">'+speak(w.en)+btn('flip','<b>'+esc(w.en)+'</b>'+phon(w)+(back?'<p>'+esc(w.ru)+'</p>'+(ex?esc(ex[0])+'<small>'+esc(ex[1]||'')+'</small>':''):''),'vflip')+'</div><div class="vtools">'+(back?btn('again','Ещё раз · 10 мин','secondary')+btn('know','Знаю','primary'):btn('flip','Показать перевод','primary'))+'</div>'
}
function draw(){
 tabs.innerHTML=names.map((t,i)=>btn('tab:'+i,t,i===tab?'vb vsel':'vb')).join('')
 if(!tab||tab===1&&folder>=0)listing();else if(tab===1)folders();else if(tab===2)lessons();else cards()
}
function edit(n=-1,phrase=null,create=false){
 const w=data.words[n],g=w?groups(w):folder>=0&&tab===1?[sets()[folder]]:[]
 const input=(key,label,value,req=true)=>'<label>'+label+'<input class="field" name="'+key+'" maxlength="300" '+(req?'required':'')+' value="'+esc(value||'')+'"></label>'
 modal.innerHTML='<form><h2>'+(create?'Новый набор':w?'Изменить слово':'Добавить в словарь')+'</h2>'+(create?input('title','Название',''):input('en','Слово или фраза',w?.en||phrase?.[0])+input('ru','Перевод',w?.ru||phrase?.[1])+input('example','Пример',w?.example,false)+input('exampleRu','Перевод примера',w?.exampleRu,false)+'<b>Наборы</b><div class="vchecks">'+sets().map((s,i)=>'<label><input type="checkbox" name="group" value="'+i+'" '+(g.includes(s)?'checked':'')+'> '+esc(s)+'</label>').join('')+'</div>')+'<div class="vbar"><button type="button" class="vb" id="vcancel">Отмена</button><button class="primary">Сохранить</button></div></form>'
 $('vcancel').onclick=()=>modal.close()
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const f=new FormData(e.target),get=k=>f.get(k).trim()
  if(create){
   const t=get('title');if(!t||sets().some(x=>norm(x)===norm(t)))return alert('Введи новое название')
   ;(data.vSets??=[]).push(t)
  }else{
   const en=get('en'),ru=get('ru')
   if(!en||!ru)return alert('Укажи слово и перевод')
   if(find(en)>=0&&find(en)!==n)return alert('Такое слово уже есть в словаре')
   const item=w||{id:Date.now(),custom:true,added31:Date.now(),seen:0,due:0,interval:0}
   Object.assign(item,{en,ru,example:get('example'),exampleRu:get('exampleRu'),vGroups:f.getAll('group').map(i=>sets()[+i])})
   if(!w)data.words.push(item)
   if(tab<2){query='';fav=false;expanded=data.words.indexOf(item)}
  }
  modal.close();saved();draw()
 }
 modal.showModal()
}
function switchTab(i){
 window.scrollTo(0,0)
 tab=i;folder=-1;query='';fav=false;expanded=-1
 if(i===3)begin(dueWords());else draw()
}
$('vadd').onclick=()=>edit()
$('page-vocab').addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return
 if(button.dataset.say){
  if(!window.speechSynthesis)return alert('Озвучивание недоступно в этом браузере')
  const s=new SpeechSynthesisUtterance(button.dataset.say);s.lang='en-GB';s.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(s);return
 }
 if(!button.dataset.v)return
 const [k,x,y]=button.dataset.v.split(':'),n=+x,w=data.words[n]
 switch(k){
 case 'tab':return switchTab(n)
 case 'set':window.scrollTo(0,0);folder=n;query='';fav=false;expanded=-1;break
 case 'folders':return switchTab(1)
 case 'star':fav=!fav;break
 case 'jump':return $('vl'+n).scrollIntoView({block:'start'})
 case 'expand':expanded=expanded===n?-1:n;return list()
 case 'edit':return edit(n)
 case 'new':return edit(-1,null,true)
 case 'familiar':w.known=!(w.known??(w.interval>0));saved();return list()
 case 'fav':w.favorite=!w.favorite;saved();return list()
 case 'del':if(confirm('Удалить «'+w.en+'» из словаря?')){data.words.splice(n,1);expanded=-1;saved();list()}return
 case 'phrase':{const pair=examples[n-1][+y];unit=n;return edit(find(pair[0]),pair)}
 case 'done':onlyDone=!onlyDone;break
 case 'deck':return begin(members(folder))
 case 'due':return switchTab(3)
 case 'all':return begin(data.words)
 case 'flip':back=!back;return cards()
 case 'shuffle':queue=queue.slice(0,pos).concat(shuffleArray(queue.slice(pos)));back=false;return cards()
 case 'again':case 'know':{
  if(!back||!queue[pos])return
  const word=queue[pos++]
  ;(data.wordLog31??=[]).push([Date.now(),word.en,k!=='again'])
  word.known=k==='know';word.interval=k==='again'?0:Math.min(30,(word.interval||.5)*2)
  word.due=Date.now()+(word.interval?word.interval*86400000:600000)
  ;((data.repeats??={})[localDay()]??={})[word.en]=true;word.seen=(word.seen||0)+1;back=false;saved();return cards()
 }
 }
 draw()
})
window.openVocabulary=i=>{if(i!=null)switchTab(i);else if(tab===3&&pos>=queue.length)begin(dueWords());else draw()}
window.planWords=count=>{
 const seen=data.repeats?.[localDay()]||{}
 const words=[...dueWords(),...data.words]
 begin([...new Set(words)].filter(w=>!Object.hasOwn(seen,w.en)).slice(0,Math.max(0,count-Object.keys(seen).length)))
}
window.refreshVocabulary=()=>switchTab(0)
})()
