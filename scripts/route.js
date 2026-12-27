const reviewIntervals=[1,3,7,14,30];
function dueReviewUnits(){
 const now=Date.now();
 return routeUnits.filter(n=>{const r=data.unitReviews?.[n];return data.units.includes(n)&&r&&r.step<reviewIntervals.length&&now>=r.completed+reviewIntervals[r.step]*86400000});
}
function renderRoute(){
 let number=0
 const done=n=>data.units.includes(n),next=routeUnits.find(n=>!done(n))
 const intro=data.intro24||[], step=intro24.findIndex((_,i)=>!intro.includes(i))
 const starting=step>=0&&!data.units.length&&!data.skipIntro
 const status=k=>data.tests24?.[k]==null?'':(data.tests24[k]>=85?' ✓ ':' · ')+Number(data.tests24[k])+'%'
 const action=(key,label)=>'<button class="secondary route-test" data-route-test="'+key+'">'+label+status(key)+'</button>'
 $('routePanel').innerHTML='<div class="barrow"><b>Пройдено '+routeUnits.filter(done).length+' / 115</b>'+(starting?'<button class="secondary" data-intro-next>Начать · 0.'+(step+1)+'</button>':next?'<button class="secondary" data-route-unit="'+next+'">Далее · Unit '+next+'</button>':'Все юниты пройдены')+'</div><p class="note">Оценка юнита учитывает последние 24 проверенных ответа. Для зачёта теста нужно 85%. Указан лучший результат.</p>'+
 '<section class="route-stage"><div class="barrow"><h3>Pre-A1 · Знакомство с английским</h3><span>'+intro.length+' / 8</span></div>'+
 intro24.map(([title,text,q,a,b],i)=>'<details class="route-block" '+(starting&&step===i?'open':'')+'><summary>0.'+(i+1)+' · '+title+(intro.includes(i)?' ✓':'')+'</summary><p>'+text+'</p><b>'+q+'</b><div class="tools">'+shuffleArray([a,b]).map(x=>'<button class="secondary" data-intro="'+i+'">'+x+'</button>').join('')+'</div><p role="status"></p></details>').join('')+(starting?'<button class="secondary" data-skip>Перейти к A1</button>':'')+'</section>'+
 learningStages.map((stage,si)=>{
 const nums=stage.blocks.flatMap(b=>b[1])
 return '<section class="route-stage"><div class="barrow"><h3>'+stage.name+'</h3><span class="muted">'+nums.filter(done).length+' / '+nums.length+'</span></div>'+stage.blocks.map(([title,ids],bi)=>{
 const j=number++
 const prior=routeUnits.slice(0,routeUnits.indexOf(ids[0])).some(done)
 return '<details class="route-block" '+(ids.includes(next)&&!starting?'open':'')+'><summary><b>'+number+'. '+title+'</b><span>'+ids.filter(done).length+' / '+ids.length+status('block:'+si+':'+bi)+'</span></summary><div class="route-unit-list">'+ids.map(n=>{
 const scores=data.skills24?.[n]||[],pct=Math.floor(100*scores.filter(Boolean).length/scores.length)
 return '<button class="route-unit" data-route-unit="'+n+'"><span>'+(done(n)?'✓ ':n===next?'→ ':'○ ')+'Unit '+n+' · '+esc(allUnits[n-1].title)+'<br><small>'+(scores.length?pct+'% · '+masteryLabel(pct):'Нет оценки')+'</small></span><span>›</span></button>'
 }).join('')+'</div><div class="tools">'+action('block:'+si+':'+bi,'Тест по блоку')+['Чтение','Перевод','Письмо'].map((t,m)=>'<button class="secondary" data-story="'+j+'" data-mode="'+(m+1)+'">'+t+'</button>').join('')+(prior?action('prior:'+j,'Повторить пройденное'):'')+'</div></details>'
 }).join('')+action('stage:'+si,stageTest(si))+'</section>'
 }).join('')
}
$('routePanel').addEventListener('click',e=>{
 const b=e.target
 if(b.hasAttribute('data-intro-next')){document.querySelector('#routePanel details[open]')?.scrollIntoView();return}
 if(b.hasAttribute('data-skip')){data.skipIntro=true;persist();renderRoute();openUnit(1);return}
 if(!b.hasAttribute('data-intro'))return
 const i=+b.dataset.intro
 if(b.textContent!==intro24[i][3]){b.closest('details').querySelector('p:last-child').textContent='Попробуй ещё раз. '+intro24[i][1];return}
 data.intro24??=[];if(!data.intro24.includes(i))data.intro24.push(i)
 persist();renderRoute();renderHome()
 const d=document.querySelectorAll('#routePanel details')[i];d.open=true;d.querySelector('p:last-child').textContent='Правильно ✓'
})
function routePracticeNumbers(){
 const value=$('routeTestSelect').value;
 if(value==='review')return dueReviewUnits();
 const [type,a,b]=value.split(':');
 if(type==='prior')return routeUnits.slice(0,routeUnits.indexOf(blocks24[a][1][0])).filter(n=>data.units.includes(n));
 if(type==='block')return learningStages[+a].blocks[+b][1];
 if(type==='stage')return learningStages.slice(0,+a+1).flatMap(s=>s.blocks.flatMap(x=>x[1]));
 return [];
}
function updateRoutePracticeDescription(){
 const review=$('routeTestSelect').value==='review';
 $('routeTestDescription').textContent=review?'К повторению: '+dueReviewUnits().length+' юнитов. Для каждого юнита нужно набрать 85%.':'Тест использует существующие задания приложения. 85% и выше — можно двигаться дальше; при меньшем результате рекомендуется повторить темы.';
}
function startRoutePractice(value){
 if(value.startsWith('prior:')&&!Array.from($('routeTestSelect').options).some(o=>o.value===value))$('routeTestSelect').add(new Option('Повторение перед блоком '+(Number(value.split(':')[1])+1),value));
 practiceMode='route';$('routeTestSelect').value=value;goto('practice');buildPractice();
}
$('routeTestSelect').innerHTML='<option value="review">Повторение на сегодня</option>'+learningStages.map((s,si)=>'<optgroup label="'+esc(s.name)+'">'+s.blocks.map((b,bi)=>'<option value="block:'+si+':'+bi+'">'+esc(b[0])+'</option>').join('')+'<option value="stage:'+si+'">'+stageTest(si)+'</option></optgroup>').join('');
$('routePanel').addEventListener('click',e=>{
 const unit=e.target.closest('[data-route-unit]');if(unit){openUnit(Number(unit.dataset.routeUnit));return}
 const test=e.target.closest('[data-route-test]');if(test)startRoutePractice(test.dataset.routeTest);
});
$('routeView').onclick=()=>{ $('routePanel').hidden=false;$('catalogPanel').hidden=true;$('routeView').classList.add('active');$('catalogView').classList.remove('active');renderRoute() };
$('catalogView').onclick=()=>{ $('routePanel').hidden=true;$('catalogPanel').hidden=false;$('catalogView').classList.add('active');$('routeView').classList.remove('active') };
$('practiceRoute').onclick=()=>startRoutePractice('review');
$('routeTestSelect').onchange=buildPractice;
$('checkBulkPractice').addEventListener('click',()=>{
 if(practiceMode!=='route'||!bulkSession.questions.length)return;
 const key=$('routeTestSelect').value,pct=Math.floor(100*bulkSession.right/bulkSession.questions.length)
 $('bulkPracticeResult').textContent+=' · '+pct+'% · '+masteryLabel(pct)
 if(key==='review'){
 for(const [n,list] of Object.entries(bulkSession.scores)){
 if(!bulkSession.advanced)bulkSession.advanced=new Set()
 if(!bulkSession.advanced.has(n)&&list.filter(Boolean).length/list.length>=.85){data.unitReviews[n].step++;bulkSession.advanced.add(n)}
 }
 updateRoutePracticeDescription()
 }else if(!key.startsWith('prior:')){
 data.tests24??={};data.tests24[key]=Math.max(data.tests24[key]||0,pct)
 }
 persist();renderRoute()
});
document.querySelector('[data-goto="course"]').addEventListener('click',()=>{if(!data.units.length&&!data.skipIntro&&(data.intro24||[]).length<8){fold(false);$('routeView').click()}else resumeCourse()});
renderRoute();
