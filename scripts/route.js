const reviewIntervals=[1,3,7,14,30];
function dueReviewUnits(){
 const now=Date.now();
 return routeUnits.filter(n=>{const r=data.unitReviews?.[n];return data.units.includes(n)&&r&&r.step<reviewIntervals.length&&now>=r.completed+reviewIntervals[r.step]*86400000});
}
function renderRoute(){
 let blockNumber=0;
 $('routePanel').innerHTML='<p class="note">Рекомендуемый порядок · уровень этапов указан ориентировочно. Можно открыть любой юнит.</p>'+learningStages.map((stage,si)=>{
  const stageNums=stage.blocks.flatMap(b=>b[1]);
  const done=stageNums.filter(n=>data.units.includes(n)).length;
  return '<section class="route-stage"><div class="barrow"><h3>'+esc(stage.name)+'</h3><span class="muted">'+done+' / '+stageNums.length+'</span></div>'+stage.blocks.map((block,bi)=>{
   blockNumber++;const completed=block[1].filter(n=>data.units.includes(n)).length;
   return '<details class="route-block" '+(block[1].includes(routeUnits.find(n=>!data.units.includes(n)))?'open':'')+'><summary><b>'+blockNumber+'. '+esc(block[0])+'</b><span>'+completed+' / '+block[1].length+'</span></summary><div class="route-unit-list">'+block[1].map(n=>{const u=allUnits[n-1];return '<button class="route-unit" data-route-unit="'+n+'"><span>'+(data.units.includes(n)?'✓':'○')+' &nbsp; Unit '+n+' · '+esc(u.title)+'</span><span>›</span></button>'}).join('')+'</div><button class="secondary route-test" data-route-test="block:'+si+':'+bi+'">Тест по блоку</button></details>';
  }).join('')+'<button class="secondary route-test" data-route-test="stage:'+si+'">Накопительный тест этапа</button></section>';
 }).join('')+'<p class="note">Повторение: через 1, 3, 7, 14 и 30 дней после завершения юнита. Для ранее пройденных юнитов дата не известна: их можно повторять в разделе «Практика».</p>';
}
function routePracticeNumbers(){
 const value=$('routeTestSelect').value;
 if(value==='review')return dueReviewUnits();
 const [type,a,b]=value.split(':');
 if(type==='block')return learningStages[+a].blocks[+b][1];
 if(type==='stage')return learningStages.slice(0,+a+1).flatMap(s=>s.blocks.flatMap(x=>x[1]));
 return [];
}
function updateRoutePracticeDescription(){
 const review=$('routeTestSelect').value==='review';
 $('routeTestDescription').textContent=review?'К повторению: '+dueReviewUnits().length+' юнитов. После результата от 85% они перейдут к следующему повторению.':'Тест использует существующие задания приложения. 85% и выше — можно двигаться дальше; при меньшем результате рекомендуется повторить темы.';
}
function startRoutePractice(value){
 practiceMode='route';$('routeTestSelect').value=value;goto('practice');buildPractice();
}
$('routeTestSelect').innerHTML='<option value="review">Повторение на сегодня</option>'+learningStages.map((s,si)=>'<optgroup label="'+esc(s.name)+'">'+s.blocks.map((b,bi)=>'<option value="block:'+si+':'+bi+'">'+esc(b[0])+'</option>').join('')+'<option value="stage:'+si+'">Накопительный тест этапа</option></optgroup>').join('');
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
 const pct=Math.round(bulkSession.right/bulkSession.questions.length*100);
 $('bulkPracticeResult').textContent+=' · '+pct+'% · '+(pct>=95?'Отлично':pct>=85?'Можно переходить дальше':pct>=70?'Нужно дополнительное закрепление':'Рекомендуется повторить темы');
 if($('routeTestSelect').value==='review'&&pct>=85&&!bulkSession.reviewRecorded){
  for(const n of dueReviewUnits())data.unitReviews[n].step++;
  bulkSession.reviewRecorded=true;persist();updateRoutePracticeDescription();
 }
});
document.querySelector('[data-goto="course"]').addEventListener('click',()=>{resumeCourse()});
renderRoute();
