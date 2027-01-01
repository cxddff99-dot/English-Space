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
    control=(q.revision===34?context34(q.ru)+cue34(q,q.unit)+'<p class="note">Можно ввести слово, фразу с ним или всё предложение.</p>':'<p class="note">Используй одну из форм: '+variants.map(esc).join(' / ')+'</p>')+fieldHtml(key,kind);
  }else if(q.type==='choice'){
    control=(q.revision===34?context34(q.ru):'')+'<div class="choice-options">'+q.options.map((o,j)=>'<label class="choice-option"><input type="radio" name="'+key+'" value="'+j+'"> <span>'+esc(o)+'</span></label>').join('')+'</div>';
  }else if(q.type==='fix'){
    prompt=esc(q.incorrect);control=(q.revision===34?context34(q.ru):'')+'<p class="note">Можно написать исправленное слово, фразу или предложение целиком.</p>'+fieldHtml(key,kind);
  }else if(q.type==='rewrite'){prompt=q.transform?esc(q.incorrect):esc(q.pre)+'<u>'+esc(q.wrong)+'</u>'+esc(q.post);control=(q.transform?'<p class="note">'+esc(q.instruction)+'</p>':'')+fieldHtml(key,kind);
  }else if(q.type==='translate'){
    prompt=esc(q.ru);control=q.revision===34?'<p class="note">Можно ввести перевод или только часть из «Короткого ответа».</p><details class="word-help34"><summary>Подсказка</summary><p class="note">'+q.words.map(esc).join(' / ')+'</p></details>'+fieldHtml(key,kind):q.alts.length?fieldHtml(key,kind):'<p class="note">Составь перевод из данных слов (можно использовать сокращения): '+q.words.map(esc).join(' / ')+'</p>'+fieldHtml(key,kind);
  }else{
    prompt=q.words.map(esc).join(' / ');control=(q.revision===34?context34(q.ru)+'<p class="note">Собери фразу или открой «Короткий ответ».</p>':'')+fieldHtml(key,kind);
  }
  if(['translate','order','rewrite'].includes(q.type))control=hint335(q)+control;
  const note=q.note&&q.type!=='rewrite'?'<p class="note">'+esc(q.note)+'</p>':'';
  return '<div class="exercise-set assessment-question" id="'+key+'-question"><b>'+ (i+1)+'. '+kind+'</b>'+(prompt?'<p class="question-prompt">'+prompt+'</p>':'')+note+control+'<div class="item-feedback" id="'+key+'-feedback" hidden aria-live="polite"></div></div>';
}
function targetedCorrection(q){
  return esc(q.pre)+'<u>'+esc(q.target)+'</u>'+esc(q.post);
}
function tokens335(s){return normalizeAnswer(s).split(' ').filter(Boolean)}
function gap335(p,unit){
  return {...p,type:'fill',unit,revision:34,sentence:p.pre+p.target+p.post,incorrect:p.pre+p.wrong+p.post}
}
// A fragment must cover the assessed span. Include an anchor for deletions.
function span335(q){
  const words=tokens335(q.sentence),a=tokens335(q.target),b=tokens335(q.wrong)
  let start=tokens335(q.pre).length,end=start+a.length
  if(['fix','rewrite'].includes(q.type)){
    let l=0,r=0
    while(l<Math.min(a.length,b.length)&&a[l]===b[l])l++
    while(r<Math.min(a.length,b.length)-l&&a.at(-1-r)===b.at(-1-r))r++
    if(l+r<a.length){start+=l;end-=r}
    else if(q.transform){start=Math.max(0,l-1);end=Math.min(words.length,l+1)}
  }
  if(q.transform&&q.revision===34&&end-start===words.length){
    const focus={22:'is being repaired',39:'it was',42:'so do',46:'who is she',47:'which shirt do you',49:'where the bathroom is',53:'asked tom to open',63:'myself',64:"the children's",69:'the book',80:'every house has',83:'how many books',85:'happy children',89:"isn't as warm as",98:'when i finish'}
    const part=focus[q.unit]
    if(part){
      const size=tokens335(part).length
      const pos=words.findIndex((_,i)=>words.slice(i,i+size).join(' ')===part)
      if(pos>=0){start=pos;end=pos+size}
    }
  }
  if(q.type==='order'&&end-start===1){
    if(end<words.length)end++
    else if(start)start--
  }
  return {words,start,end}
}
function hint335(q){
  const {words,start,end}=span335(q)
  if(end-start>=words.length)return ''
  return '<details class="word-help34"><summary>Короткий ответ</summary><p class="note">Введи только часть на месте пропуска.</p><p>'+esc([...words.slice(0,start),'___',...words.slice(end)].join(' '))+'</p></details>'
}
function shortCorrection(q,given){
  const g=normalizeAnswer(given)
  if(!g||g===normalizeAnswer(q.incorrect)||g===normalizeAnswer(q.wrong))return false
  const {words,start,end}=span335(q)
  const n=tokens335(g).length
  if(!n||end<=start)return false
  for(let size=Math.max(end-start,n-2);size<=Math.min(words.length,n+3);size++){
    for(let i=Math.max(0,end-size);i<=Math.min(start,words.length-size);i++){
      const expected=words.slice(i,i+size).join(' ')
      if(g===expected)return true
      if((size===n||/['’]|\bcannot\b/.test(g+expected))&&matches34(g,expected,[],q))return true
    }
  }
  return false
}
function accepts335(q,given){
  if(!normalizeAnswer(given))return false
  if(q.type==='choice')return given===q.sentence
  if(matches34(given,q.sentence,q.alts||[],q))return true
  const s=normalizeAnswer(q.sentence)
  if(/\b(?:a|the) [a-z]+ nearby$/.test(s)){
    const alt=s.replace(/(\w+) nearby$/,'nearby $1')
    if(normalizeAnswer(given)===alt||q.type==='order'&&alt.endsWith(' '+normalizeAnswer(given))&&tokens335(given).length>=3)return true
  }
  return shortCorrection(q,given)
}
// Minimum edits, retaining the positions of both moved and replaced words.
function changes335(a,b){
  const d=Array.from({length:a.length+1},()=>Array(b.length+1))
  for(let i=a.length;i>=0;i--)for(let j=b.length;j>=0;j--)
    d[i][j]=i===a.length?b.length-j:j===b.length?a.length-i:a[i]===b[j]?d[i+1][j+1]:1+Math.min(d[i+1][j+1],d[i+1][j],d[i][j+1])
  let i=0,j=0,edits=[]
  while(i<a.length||j<b.length){
    if(i<a.length&&j<b.length&&a[i]===b[j]){i++;j++;continue}
    const at=i,cost=d[i][j]-1
    if(i<a.length&&j<b.length&&a[i]===b[j+1]&&b[j]===a[i+1]&&d[i+2][j+2]+2===d[i][j]){
      edits.push({at,to:a.slice(i,i+2).join(' '),from:b.slice(j,j+2).join(' '),swap:true});i+=2;j+=2
    }else if(i<a.length&&j<b.length&&d[i+1][j+1]===cost)edits.push({at,to:a[i++],from:b[j++]})
    else if(i<a.length&&d[i+1][j]===cost)edits.push({at,to:a[i++]})
    else edits.push({at,from:b[j++]})
  }
  return edits
}
function reason335(e,a){
  const {at:i,from:f,to:t}=e,prev=a[i-1],next=a[i+1]
  if(e.swap){
    if(t.endsWith(' left'))return 'Здесь left означает «оставшиеся» и ставится после существительного. Пиши «'+t+'».'
    return 'Поменяй слова местами. Правильный порядок — «'+t+'».'
  }
  if(!f)return 'Добавь «'+t+'»'+(prev?' после «'+prev+'»':next?' перед «'+next+'»':'')+'.'
  if(!t)return 'В образце нет слова «'+f+'»'+(prev?' после «'+prev+'»':'')+'.'
  if(t==='many'&&f==='much')return 'Здесь нужно '+(prev==='how'?'how ':'')+'many. '+(next?'«'+next+'» — ':'Это ')+'исчисляемое существительное во множественном числе. Much используют с неисчисляемыми.'
  if(t==='much'&&f==='many')return 'Здесь речь о количестве, которое не считают поштучно. Используй much с неисчисляемым существительным.'
  if(['a','an'].includes(t)&&['a','an'].includes(f)&&next)return 'Перед «'+next+'» нужен артикль '+t+', потому что первый звук '+(t==='an'?'гласный':'согласный')+'.'
  if(['is','are','was','were'].includes(t)&&(prev==='there'||next==='there')&&['is','are','was','were','am'].includes(f)){
    const plural=['are','were'].includes(t)
    const noun=prev==='there'?a.slice(i+1).find(w=>!['some','any','a','an','two','three','no','not','many','four'].includes(w)):a[i-2]==='many'?prev:null
    return 'В конструкции с there '+(noun?'«'+noun+'» ':'')+(plural?'требует формы множественного числа':'требует формы единственного числа')+' — '+t+'.'
  }
  if(['i','you','he','she','it','we','they'].includes(prev)&&['am','is','are','has','have','do','does','was','were'].includes(t))
    return 'С местоимением «'+prev+'» здесь нужна форма «'+t+'». Получается «'+prev+' '+t+'».'
  if(['did','does','can','must','should','will'].includes(prev)&&[t+'s',t+'ed',t+'es',t+'ing'].includes(f))
    return 'После '+prev+' глагол стоит в начальной форме — «'+t+'».'
  if(['in','on','at','to','for','from','of','by','with','about'].includes(t)&&next)
    return 'В этом выражении нужен предлог '+t+'. Запомни сочетание «'+a.slice(Math.max(0,i-1),i+3).join(' ')+'».'
  return 'Вместо «'+f+'» в образце стоит «'+t+'»'+(prev||next?' в сочетании «'+a.slice(Math.max(0,i-1),i+2).join(' ')+'»':'')+'.'
}
function feedback335(q,given){
  if(!normalizeAnswer(given))return {why:'Пропуск не заполнен.',correction:targetedCorrection(q)}
  const {words:a,start,end}=span335(q)
  let b=tokens335(given)
  // Rebuild context omitted in short attempts before identifying mistakes.
  if(b.length<a.length&&q.type!=='choice'){
    let l=0,r=0
    for(let n=Math.min(start,b.length-1);n>0;n--)if(b.slice(0,n).join(' ')===a.slice(start-n,start).join(' ')){l=n;break}
    for(let n=Math.min(a.length-end,b.length-l-1);n>0;n--)if(b.slice(-n).join(' ')===a.slice(end,end+n).join(' ')){r=n;break}
    if(b.length-l-r<=end-start||l+r>0&&b.length-l-r<=end-start+1)
      b=[...a.slice(0,start-l),...b,...a.slice(end+r)]
  }
  const edits=changes335(a,b),marked=new Set(),notes=[]
  for(const e of edits){
    if(e.to)marked.add(e.at)
    if(e.swap)marked.add(e.at+1)
    if(!e.from){
      const other=edits.find(x=>!x.to&&x.from===e.to&&!x.used)
      if(other){
        other.used=true
        notes.push('Переставь «'+e.to+'» '+(a[e.at+1]?'перед «'+a[e.at+1]+'»':'в конец фразы')+'.')
      }
    }
  }
  for(const e of edits){
    if(e.used||(!e.from&&edits.some(x=>x.used&&x.from===e.to)))continue
    notes.push(reason335(e,a))
  }
  const raw=q.sentence.split(/(\s+)/)
  let k=0
  const correction=raw.map(w=>{
    const n=tokens335(w).length,hit=Array.from({length:n},(_,i)=>marked.has(k+i)).some(Boolean)
    k+=n
    return hit?'<u>'+esc(w)+'</u>':esc(w)
  }).join('')
  const exact=normalizeAnswer(given)===normalizeAnswer(q.incorrect)||normalizeAnswer(given)===normalizeAnswer(q.wrong)
  const why=exact&&q.why&&!q.why.startsWith('В этом контексте')&&q.type!=='order'?q.why:
    [...new Set(notes)].slice(0,3).join(' ')||'Сравни свой вариант с образцом.'
  return {correction,why}
}
function review335(q,answer){
  if(!answer)return 'Нет ответа.'
  if(q.parts){
    const vals=answer.split(/\s*\/\s*|\s*·\s*/)
    return q.parts.map((p,j)=>{
      const part=gap335(p,q.unit),v=vals[j]||''
      return accepts335(part,v)?'':String.fromCharCode(65+j)+'. '+feedback335(part,v).why
    }).filter(Boolean).join(' ')||'Оба ответа подходят.'
  }
  if(q.type==='multi')return q.why
  return accepts335(q,answer)?'Этот вариант засчитывается. Результат прошлой попытки сохранён.':feedback335(q,answer).why
}
function evaluateQuestion(q,i,prefix){
  const key=prefix+i;
  if(q.type==='multi'){
    const vals=q.targets.map((_,j)=>$(key+'-'+j).value.trim());
    if(vals.every(x=>!x)||(!q.revision&&vals.some(x=>!x)))return {answered:false,ok:false};
    const checks=q.targets.map((target,j)=>q.revision===34?accepts335(gap335(q.parts[j],q.unit),vals[j]):matchesAnswer(vals[j],target));
    if(q.revision===34){
      const details=q.parts.map((p,j)=>checks[j]?null:feedback335(gap335(p,q.unit),vals[j]));
      const correction=q.parts.map((p,j)=>'<div><b>'+String.fromCharCode(65+j)+'. '+(checks[j]?'Правильно':vals[j]?'Неправильно':'Пропуск не заполнен')+'</b><br>'+(checks[j]?esc(p.pre+p.target+p.post):details[j].correction)+'</div>').join('');
      return {answered:vals.every(Boolean),partial:vals.some(Boolean)&&!vals.every(Boolean),ok:checks.every(Boolean),correction,why:details.map((d,j)=>d?String.fromCharCode(65+j)+'. '+d.why:'').filter(Boolean).join(' ')};
    }
    return {answered:true,ok:checks.every(Boolean),correction:q.segments.map((s,j)=>esc(s)+(j<q.targets.length?(checks[j]?esc(q.targets[j]):'<u>'+esc(q.targets[j])+'</u>'):'')).join('')};
  }
  let given;
  if(q.type==='choice'){
    const radio=document.querySelector('input[name="'+key+'"]:checked');
    given=radio?q.options[+radio.value]:'';
  }else given=$(key).value.trim();
  if(!given)return {answered:false,ok:false};
  const ok=accepts335(q,given);
  return {answered:true,ok,...(ok?{}:feedback335(q,given))};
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
