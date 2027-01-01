// Common assessment for course and mixed practice. No server or AI is required.
const exerciseTypes={rewrite:'Преобразуй предложение',fill:'Вставь пропущенную форму',choice:'Выбери правильный вариант',fix:'Исправь предложение',order:'Составь предложение из слов',translate:'Переведи на английский',multi:'Заполни все пропуски'};
const apostrophes=s=>String(s??'').replace(/[’‘`]/g,"'");
function normalizeAnswer(s){
  return apostrophes(s).toLowerCase().replace(/[.,!?;:—–"“”]/g,' ').replace(/\s+/g,' ').trim();
}
function answerVariants(value){
  const basic=normalizeAnswer(value);
  let variants=[basic];
  const expansions=[
    [/\b(i)'m\b/g,'$1 am'],[/\b(you|we|they)'re\b/g,'$1 are'],
    [/\b(he|she|it|that|there|here|what|where|who|how)'s\b/g,'$1 is'],
    [/\b(he|she|it|that|there|here|what|where|who|how)'s\b/g,'$1 has'],
    [/\b(i|you|we|they)'ve\b/g,'$1 have'],[/\b(i|you|he|she|it|we|they)'ll\b/g,'$1 will'],
    [/\b(i|you|he|she|it|we|they)'d\b/g,'$1 would'],[/\b(i|you|he|she|it|we|they)'d\b/g,'$1 had'],
    [/\bcan't\b/g,'can not'],[/\bcannot\b/g,'can not'],[/\bwon't\b/g,'will not'],[/\bshan't\b/g,'shall not'],
    [/\b(is|are|was|were|do|does|did|have|has|had|could|would|should|must|might|need)n't\b/g,'$1 not']
  ];
  for(const [pattern,replacement] of expansions){
    variants=[...new Set(variants.flatMap(v=>[v,v.replace(pattern,replacement)]))];
  }
  return variants;
}
function matchesAnswer(given,expected,extra=[]){
  const g=normalizeAnswer(given),e=normalizeAnswer(expected);
  if(!g)return false;
  // A positive short answer requires the full auxiliary, not a trailing contraction.
  if(/\byes\b/.test(e)&&/\b(am|is|are|have|has|will|would)$/.test(e)&&/\b\w+'(m|s|re|ve|ll|d)$/.test(g))return false;
  // The expected contraction has a specific meaning in the model sentence.
  const canonical=x=>apostrophes(x).replace(/\b(he|she|it|that|there|here|what|where|who|how)'s\b/gi,(m,pronoun,offset,full)=>{
    const rest=full.slice(offset+m.length);
    return pronoun+(/^(?:\s+(?:just|already|never))?\s+(?:got|been|done|finished|arrived|left|lost|broken|forgotten|seen|taken|eaten|met|paid|sent)\b/i.test(rest)?' has':' is');
  }).replace(/\b(i|you|he|she|it|we|they)'d\b/gi,'$1 would');
  const accepted=new Set([expected,...extra].flatMap(x=>answerVariants(canonical(x))));
  return answerVariants(given).some(x=>accepted.has(x));
}
function shuffleArray(items){
  const out=items.slice();
  for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
function unitQuestion(u,item,i){
  const sentence=item.pre+item.correct+item.post,incorrect=item.pre+item.wrong+item.post;
  let type=['fill','translate','choice','choice','fix','order'][i%6];
  if(type==='translate'&&!item.ru)type='fill';
  // Dialogue word order would be unnecessarily ambiguous.
  if(type==='order'&&/[—–]/.test(sentence))type='fix';
  const options=shuffleArray([sentence,incorrect]);
  const words=shuffleArray(sentence.replace(/[.,!?;:—–]/g,'').split(/\s+/).filter(Boolean));
  if(words.join(' ')===sentence.replace(/[.,!?;:—–]/g,''))words.reverse();
  const why=item.why;
  return {id:u.n+'-'+i,unit:u.n,type,pre:item.pre,post:item.post,target:item.correct,wrong:item.wrong,sentence,incorrect,note:item.note,ru:item.ru,options,words,why,alts:item.alts||[]};
}
function legacyQuestions31(u){
  const questions=u.items.map((item,i)=>unitQuestion(u,item,i));
  if(u.n===1)questions.push({id:'1-multi',unit:1,type:'multi',segments:['I ',' not hungry, but my friends ',' hungry.'],targets:['am','are'],sentence:'I am not hungry, but my friends are hungry.',why:'I требует am; my friends = they (множественное число), поэтому are.'});
  return questions.concat(extras31(u));
}
// New question revisions have their own IDs; old IDs still resolve through legacyQuestions31.
const bank34Cache=new Map();
function questionFrom34(row){
  const q={...row,revision:34,alts:row.alts||[]};
  if(q.type==='multi'){
    q.targets=q.parts.map(p=>p.target);
    q.segments=[q.parts[0].pre,q.parts[0].post+' · '+q.parts[1].pre,q.parts[1].post];
    q.sentence=q.segments.map((x,i)=>x+(q.targets[i]||'')).join('');
    q.incorrect=q.parts.map(p=>p.pre+p.wrong+p.post).join(' · ');
    return q;
  }
  q.target=q.correct;
  q.sentence=q.pre+q.target+q.post;
  q.incorrect=q.pre+q.wrong+q.post;
  q.options=shuffleArray((q.type==='choice'?choices34(q.target,q.wrong,q.unit):[q.target,q.wrong]).map(t=>q.pre+t+q.post));
  q.words=shuffleArray(q.sentence.replace(/[.,!?;:—–]/g,'').split(/\s+/).filter(Boolean));
  if(q.words.join(' ')===q.sentence.replace(/[.,!?;:—–]/g,''))q.words.reverse();
  return q;
}
function questionsForUnit(u){
  if(typeof bank34==='undefined')return legacyQuestions31(u);
  if(!bank34Cache.has(u.n))bank34Cache.set(u.n,bank34[u.n-1].map(questionFrom34));
  return bank34Cache.get(u.n).map(q=>({...q,options:q.options?shuffleArray(q.options):undefined,words:q.words?shuffleArray(q.words):undefined}));
}
const formGroups34=[
 ['am','is','are'],['was','were'],['am not','is not','are not'],['do','does','did'],['don\'t','doesn\'t','didn\'t'],['have','has','had'],['isn\'t','aren\'t'],['wasn\'t','weren\'t'],['for','since','ago'],['a','an','the'],
 ['this','that','these','those'],['my','your','his','her','its','our','their'],['mine','yours','his','hers','ours','theirs'],['me','you','him','her','us','them'],['in','at','on'],['on','at','to'],['some','any','no'],['much','many','a lot of'],['few','little'],['who','which','that'],['when','while','during'],['often','always','never'],['will','would','shall']
];
function choices34(target,wrong,unit){
  // Add a third competitor only when the grammar guarantees the distinction.
  const a=normalizeAnswer(target),b=normalizeAnswer(wrong);
  const group=formGroups34.find(g=>g.includes(a)&&g.includes(b)&&g.length===3);
  if(!group||!['am','am not','for'].includes(group[0]))return [target,wrong];
  if(group[0]==='for'&&unit!==19)return [target,wrong];
  const extra=group.find(x=>x!==a&&x!==b);
  return extra?[target,wrong,/^[A-Z]/.test(target)?extra[0].toUpperCase()+extra.slice(1):extra]:[target,wrong];
}
function context34(ru){return ru?'<p class="note question-context34">'+esc(ru)+'</p>':''}
function cue34(part,unit){
  if(part.ru)return '';
  // In an open gap without a Russian source a closed form cue prevents arbitrary lexical guesses.
  return '<p class="note">Формы: '+shuffleArray(choices34(part.target,part.wrong,unit)).map(esc).join(' / ')+'</p>';
}
function matches34(given,expected,extra=[],q={}){
  if(matchesAnswer(given,expected,extra))return true;
  // Accept common spelling equivalents without changing the assessed grammar.
  const spelling=s=>normalizeAnswer(s).replace(/\b(colour|colours|favourite|favourites|centre|centres|travelling|travelled|programme|programmes|theatre|theatres|neighbour|neighbours|organise|organised|organising|realise|realised|realising|learnt)\b/g,w=>({colour:'color',colours:'colors',favourite:'favorite',favourites:'favorites',centre:'center',centres:'centers',travelling:'traveling',travelled:'traveled',programme:'program',programmes:'programs',theatre:'theater',theatres:'theaters',neighbour:'neighbor',neighbours:'neighbors',organise:'organize',organised:'organized',organising:'organizing',realise:'realize',realised:'realized',realising:'realizing',learnt:'learned'}[w]||w));
  if([expected,...extra].some(x=>matchesAnswer(spelling(given),spelling(x))))return true;
  if(q.type==='translate'){
    // A small explicit vocabulary equivalence list; the grammar must still match.
    const lex=s=>spelling(s).replace(/\b(?:dad|father)\b/g,'father').replace(/\b(?:mom|mum|mother)\b/g,'mother')
      .replace(/\b(?:flat|apartment)\b/g,'apartment').replace(/\b(?:lift|elevator)\b/g,'elevator')
      .replace(/\b(?:at the moment|right now)\b/g,'right now').replace(/\b(?:film|movie)\b/g,'film')
      .replace(/\b(?:holiday|vacation)\b/g,'holiday').replace(/\b(?:shop|store)\b/g,'shop');
    if([expected,...extra].some(x=>matchesAnswer(lex(given),lex(x))))return true;
  }
  // Common sentence-final time adverbials can also introduce a sentence, except when word order is the lesson.
  if(['translate','order','fix'].includes(q.type)&&![93,94,95].includes(q.unit)){
    for(const x of [expected,...extra]){
      const m=x.match(/^(.*?)\s+(yesterday|tomorrow|today|last (?:night|week|month|year)|this (?:morning|evening)|next (?:week|month|year))([.!]?)$/i);
      if(m&&!/[?—:;]|[.!]\s+/.test(m[1])&&matchesAnswer(given,m[2]+' '+m[1]+m[3]))return true;
    }
  }
  return false;
}
function fieldHtml(id,label){
  return '<input class="field" maxlength="300" id="'+id+'" aria-label="'+esc(label)+'" placeholder="Твой ответ" autocomplete="off" autocapitalize="off" spellcheck="false">';
}
function renderQuestion(q,i,prefix){
  const key=prefix+i,kind=exerciseTypes[q.type];let prompt='',control='';
  if(q.revision===34&&q.type==='multi'){
    control='<p class="note">Заполни обе грамматические формы независимо друг от друга.</p>'+q.parts.map((part,j)=>'<div class="grammar-gap34"><p class="question-prompt"><b>'+String.fromCharCode(65+j)+'.</b> '+esc(part.pre)+'<b>___</b>'+esc(part.post)+'</p>'+context34(part.ru)+cue34(part,q.unit)+fieldHtml(key+'-'+j,'Пропуск '+(j+1))+'</div>').join('');
  }else if(q.type==='multi'){
    prompt=q.segments.map((seg,j)=>esc(seg)+(j<q.targets.length?' <b>___</b> ':'')).join('');
    control=q.targets.map((_,j)=>'<label class="gap-input"><span>Пропуск '+(j+1)+'</span>'+fieldHtml(key+'-'+j,'Пропуск '+(j+1))+'</label>').join('');
  }else if(q.type==='fill'){
    prompt=esc(q.pre)+'<b>___</b>'+esc(q.post);
    const variants=shuffleArray([q.target,q.wrong]);
    control=(q.revision===34?context34(q.ru)+cue34(q,q.unit)+'<p class="note">Введи форму или всё предложение.</p>':'<p class="note">Используй одну из форм: '+variants.map(esc).join(' / ')+'</p>')+fieldHtml(key,kind);
  }else if(q.type==='choice'){
    control=(q.revision===34?context34(q.ru):'')+'<div class="choice-options">'+q.options.map((o,j)=>'<label class="choice-option"><input type="radio" name="'+key+'" value="'+j+'"> <span>'+esc(o)+'</span></label>').join('')+'</div>';
  }else if(q.type==='fix'){
    prompt=esc(q.incorrect);control=(q.revision===34?context34(q.ru):'')+'<p class="note">Можно написать исправленное слово, фразу или предложение целиком.</p>'+fieldHtml(key,kind);
  }else if(q.type==='rewrite'){prompt=q.transform?esc(q.incorrect):esc(q.pre)+'<u>'+esc(q.wrong)+'</u>'+esc(q.post);control=(q.transform?'<p class="note">'+esc(q.instruction)+' Напиши всё предложение.</p>':'')+fieldHtml(key,kind);
  }else if(q.type==='translate'){
    prompt=esc(q.ru);control=q.revision===34?'<p class="note">Переведи всё предложение, сохранив изученную конструкцию. Если твой вариант не распознаётся, воспользуйся подсказкой.</p><details class="word-help34"><summary>Подсказка: слова</summary><p class="note">'+q.words.map(esc).join(' / ')+'</p></details>'+fieldHtml(key,kind):q.alts.length?fieldHtml(key,kind):'<p class="note">Составь перевод из данных слов (можно использовать сокращения): '+q.words.map(esc).join(' / ')+'</p>'+fieldHtml(key,kind);
  }else{
    prompt=q.words.map(esc).join(' / ');control=(q.revision===34?context34(q.ru)+'<p class="note">Используй все слова и составь фразу целиком.</p>':'')+fieldHtml(key,kind);
  }
  const note=q.note?'<p class="note">'+esc(q.note)+'</p>':'';
  return '<div class="exercise-set assessment-question" id="'+key+'-question"><b>'+ (i+1)+'. '+kind+'</b>'+(prompt?'<p class="question-prompt">'+prompt+'</p>':'')+note+control+'<div class="item-feedback" id="'+key+'-feedback" hidden aria-live="polite"></div></div>';
}
function targetedCorrection(q){
  return esc(q.pre)+'<u>'+esc(q.target)+'</u>'+esc(q.post);
}
// Mark words missing or changed in full-sentence answers, not the entire sentence.
function sentenceCorrection(expected,given,q){
  const a=expected.split(/\s+/),b=String(given).trim().split(/\s+/);
  const an=a.map(normalizeAnswer),bn=b.map(normalizeAnswer);
  const dp=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)dp[i][j]=an[i]===bn[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  const keep=new Set();let i=0,j=0;
  while(i<a.length&&j<b.length){if(an[i]===bn[j]){keep.add(i);i++;j++;}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++;}
  // If only extra words were supplied, highlight the grammar target and show the correct model.
  if(!keep.size||keep.size===a.length)return targetedCorrection(q);
  return a.map((w,k)=>keep.has(k)?esc(w):'<u>'+esc(w)+'</u>').join(' ');
}
function shortCorrection(q,given){
  const value=normalizeAnswer(given);
  if(!value||value===normalizeAnswer(q.wrong))return false;
  const valid=s=>q.revision===34?matches34(s,q.sentence,q.alts,q):matchesAnswer(s,q.sentence,q.alts);
  if(valid(q.pre+given+q.post))return true;
  // Compare only the changed span, restoring shared context before grading.
  const a=normalizeAnswer(q.target).split(' '), b=normalizeAnswer(q.wrong).split(' ');
  let l=0,r=0;
  while(l<a.length&&a[l]===b[l])l++;
  while(r<Math.min(a.length,b.length)-l&&a[a.length-1-r]===b[b.length-1-r])r++;
  if(!l&&!r||l+r===a.length)return false;
  return valid(q.pre+[...a.slice(0,l),given,...a.slice(a.length-r)].join(' ')+q.post);
}
function evaluateQuestion(q,i,prefix){
  const key=prefix+i;
  if(q.type==='multi'){
    const vals=q.targets.map((_,j)=>$(key+'-'+j).value.trim());
    if(vals.every(x=>!x)||(!q.revision&&vals.some(x=>!x)))return {answered:false,ok:false};
    const checks=q.targets.map((target,j)=>q.revision===34?(matches34(vals[j],target,[],q)||matches34(q.parts[j].pre+vals[j]+q.parts[j].post,q.parts[j].pre+target+q.parts[j].post,[],q)):matchesAnswer(vals[j],target));
    if(q.revision===34){
      const correction=q.parts.map((p,j)=>'<div><b>'+String.fromCharCode(65+j)+'. '+(checks[j]?'Правильно':vals[j]?'Неправильно':'Пропуск не заполнен')+'</b><br>'+esc(p.pre)+(checks[j]?esc(p.target):'<u>'+esc(p.target)+'</u>')+esc(p.post)+'</div>').join('');
      return {answered:vals.every(Boolean),partial:vals.some(Boolean)&&!vals.every(Boolean),ok:checks.every(Boolean),correction,why:q.parts.filter((_,j)=>!checks[j]).map((p)=>p.why).join(' ')};
    }
    return {answered:true,ok:checks.every(Boolean),correction:q.segments.map((s,j)=>esc(s)+(j<q.targets.length?(checks[j]?esc(q.targets[j]):'<u>'+esc(q.targets[j])+'</u>'):'')).join('')};
  }
  let given;
  if(q.type==='choice'){
    const radio=document.querySelector('input[name="'+key+'"]:checked');
    given=radio?q.options[+radio.value]:'';
  }else given=$(key).value.trim();
  if(!given)return {answered:false,ok:false};
  const match=(v,e,a)=>q.revision===34?matches34(v,e,a,q):matchesAnswer(v,e,a);
  const ok=q.type==='choice'?given===q.sentence:(match(given,q.sentence,q.alts)||(['fix','rewrite'].includes(q.type)&&!q.transform&&shortCorrection(q,given))||(q.type==='fill'&&match(q.pre+given+q.post,q.sentence,q.alts)));
  return {answered:true,ok,correction:q.type==='fill'||q.type==='choice'?targetedCorrection(q):sentenceCorrection(q.sentence,given,q)};
}
function evaluateSet(session,prefix,summaryId){
  let right=0,answered=0;session.scores={};
  session.questions.forEach((q,i)=>{
    const result=evaluateQuestion(q,i,prefix),feedback=$(prefix+i+'-feedback');
    (session.scores[q.unit]??=[]).push(result.ok?1:0);if(result.answered)answered++;if(result.ok)right++;
    feedback.hidden=false;
    feedback.className='item-feedback '+(result.ok?'is-correct':result.answered?'is-wrong':'is-empty');
    feedback.innerHTML=result.ok?'<b>Правильно</b>':!result.answered&&!result.partial?'<b>Не отвечено</b>':'<b>'+(result.partial?'Заполни оба пропуска':'Неправильно')+'</b><div class="correction">'+result.correction+'</div><p class="note">'+esc(result.why||q.why)+'</p>';
  });
  const result=$(summaryId);
  result.hidden=false;
  result.textContent='Результат: '+right+' из '+session.questions.length+(answered<session.questions.length?' · Не отвечено: '+(session.questions.length-answered):'');
  // Updating the same attempt must not keep adding duplicate results.
  const day=localDay()
  const history=data.scoresByDate??={}
  if(session.day&&history[session.day]){
    history[session.day].total-=session.counted||0
    history[session.day].right-=session.right||0
  }
  session.day=day
  const score=history[day]??={right:0,total:0}
  score.total+=answered;score.right+=right
  data.quiz.total=Math.max(0,data.quiz.total+answered-(session.counted||0));
  data.quiz.right=Math.max(0,data.quiz.right+right-(session.right||0));
  data.skills24??={}
  session.before24??={}
  for(const [n,marks] of Object.entries(session.scores)){
    if(!session.before24[n])session.before24[n]=data.skills24[n]||[]
    if(session.after24?.[n] && session.after24[n]!==data.skills24[n])continue
    session.after24??={}
    session.after24[n]=data.skills24[n]=session.before24[n].concat(marks).slice(-24)
  }
  if(typeof renderRoute==='function')renderRoute()
  session.counted=answered;session.right=right;record31(session,prefix);persist();renderStats();
}

for(const [id,prefix,result] of [['unitExercises','uq','unitAssessment'],['bulkPractice','bq','bulkPracticeResult']]){
 document.getElementById(id).addEventListener('input',e=>{
 const key=e.target.name||e.target.id||'';
 if(key.startsWith(prefix)){const f=$(key.split('-')[0]+'-feedback');if(f)f.hidden=true;$(result).hidden=true}
 });
}
