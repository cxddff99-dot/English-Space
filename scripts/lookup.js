(()=>{
const pop=document.createElement('div')
pop.id='popup28';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Перевод слова')
document.body.append(pop)
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").trim()
const entry=k=>Object.hasOwn(lex28,k)?lex28[k]:null
const lookup=k=>data.words.find(w=>norm(w.en)===k)
let mark
function close(){
 if(pop.hidden)return
 pop.hidden=true
 CSS.highlights?.delete('esword')
 if(mark){const p=mark.parentNode;mark.replaceWith(mark.textContent);p?.normalize();mark=null}
}
function hit(x,y){
 let node,offset
 const c=document.caretPositionFromPoint?.(x,y)
 if(c){node=c.offsetNode;offset=c.offset}
 else{const r=document.caretRangeFromPoint?.(x,y);node=r?.startContainer;offset=r?.startOffset}
 if(node?.nodeType!==3)return
 for(const m of node.data.matchAll(/[A-Za-zé]+(?:['’‘][A-Za-zé]+)*/g)){
  if(offset<m.index||offset>m.index+m[0].length)continue
  const range=new Range();range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length)
  const rect=Array.from(range.getClientRects()).find(b=>x>=b.left-1&&x<=b.right+1&&y>=b.top-2&&y<=b.bottom+2)
  if(rect)return {range,rect,word:m[0],sentence:node.data.slice(0,offset).split(/[.!?]\s+/).pop()+node.data.slice(offset).split(/(?<=[.!?])\s+/)[0]}
 }
}
function place(r){
 const w=pop.offsetWidth,h=pop.offsetHeight,c=r.left+r.width/2
 const x=Math.max(9,Math.min(innerWidth-w-9,c-w/2)),below=r.top<h+20
 pop.classList.toggle('below',below)
 pop.style.left=x+'px';pop.style.top=Math.max(6,Math.min(innerHeight-h-8,below?r.bottom+11:r.top-h-11))+'px'
 pop.style.setProperty('--tip',Math.min(w-18,Math.max(18,c-x))+'px')
}
document.addEventListener('click',e=>{
 if(data.prefs?.translate===false)return
 const t=e.target
 if(pop.contains(t))return
 close()
 if(!e.detail||t.closest('button,input,textarea,select,summary,a,[contenteditable=true]')||!t.closest('#unitTheory,#unitExamples,#unitExercises,#bulkPractice,#work .story,#work details p,#analysis26,.guide'))return
 if(t.closest('#session26')&&$('examLookup')&&!$('examLookup').checked)return
 if(!window.getSelection().isCollapsed)return
 const found=hit(e.clientX,e.clientY)
 if(!found)return
 e.preventDefault();e.stopPropagation()
 const {word,range,rect,sentence}=found,k=norm(word)
 const info=entry(k),base=info?.[2]||k,stored=lookup(base)||lookup(k)
 const ru=info?.[0]||stored?.ru,ph=info?.[1]||stored?.ipa
 const unit=t.closest('#unitLesson')?+$('unitLesson').dataset.unit:+t.closest('[data-source-unit]')?.dataset.sourceUnit||null
 let context=sentence.trim(),pair=t.closest('.example')?.querySelector('.muted')?.textContent
 const story=t.closest('.story[lang=en]')
 if(story){
  const split=s=>s.split(/(?<=[.!?])\s+/)
  const en=split(story.textContent),ru=split(story.nextElementSibling?.querySelector('p')?.textContent||'')
  if(en.length===ru.length)pair=ru[en.indexOf(context)]
 }
 const q=t.closest('.question-prompt')
 if(q&&q.textContent.includes('___'))context=q.textContent
 if(CSS.highlights&&window.Highlight)CSS.highlights.set('esword',new Highlight(range))
 else{mark=document.createElement('span');mark.className='mark28';range.surroundContents(mark)}
 pop.innerHTML='<div><b>'+esc(word)+'</b> '+(ph?'<small>/'+esc(ph)+'/</small>':'')+'<div>'+(ru?esc(ru):'<input class="field" placeholder="Введи перевод" maxlength="160" aria-label="Свой перевод">')+'</div>'+(base!==k?'<small>→ '+esc(base)+'</small>':'')+'</div><button type="button" aria-label="Добавить в словарь"><span>+</span></button>'
 const add=pop.querySelector('button')
 function checked(){add.disabled=true;add.setAttribute('aria-label','В словаре');add.firstChild.textContent='✓'}
 if(stored&&!stored.likely32)checked()
 add.onclick=()=>{
  const translation=ru||pop.querySelector('input').value.trim()
  if(!translation){pop.querySelector('input').focus();return}
  if(stored?.likely32){vocabulary32.put(stored,"","study");if(persist())checked();return}
  if(!lookup(base)&&!lookup(k)){
   const item={id:Date.now(),en:base==='i'?'I':base,ru:entry(base)?.[0]||translation,ipa:entry(base)?.[1]||'',custom:true,added31:Date.now(),due:0,interval:0,seen:0,sourceUnit:unit,added:Date.now(),example:context,exampleRu:pair||''}
   data.words.push(item)
   updateAwards(data);try{if(readFailed31)throw Error();localStorage.setItem(KEY,JSON.stringify(data))}catch(err){data.words.pop();alert('Не удалось сохранить слово. Проверь свободное место.');return}
   renderStats();renderHome()
   document.querySelectorAll('#gloss button').forEach(b=>b.sync28?.())
  }
  checked()
 }
 pop.hidden=false;place(rect)
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
document.addEventListener('scroll',e=>{if(!pop.contains(e.target))close()},true)
window.addEventListener('resize',close)
})()
