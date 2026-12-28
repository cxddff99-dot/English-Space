'use strict';
// Stable IDs keep earned badges independent of sorting, theme and later retries.
function achievementRules(d){
 let best=0,run=0,next='',time=0
 for(const day of Object.keys(d.activity||{}).sort()){
  const seconds=Number(d.activity[day])
  if(!(seconds>0)||!/^\d{4}-\d\d-\d\d$/.test(day))continue
  time+=seconds
  run=next===day?run+1:1
  best=Math.max(best,run)
  const tomorrow=new Date(day+'T12:00:00Z')
  if(!Number.isFinite(tomorrow.getTime()))continue
  tomorrow.setUTCDate(tomorrow.getUTCDate()+1)
  next=tomorrow.toISOString().slice(0,10)
 }
 const units=new Set(d.units.filter(n=>Number.isInteger(n)&&n>=1&&n<=115)).size
 const words=d.words.filter(w=>w.custom).length
 const texts=Object.values(d.readTexts||{}).filter(Boolean).length
 const practices=(d.attempts26||[]).filter(a=>a.rows?.length&&a.rows.every(r=>r.state===0||r.state===1)).length
 const passed=type=>Object.entries(d.tests24||{}).some(([k,p])=>k.startsWith(type+':')&&Number(p)>=85)
 const daily=Math.max(0,...Object.values(d.repeats||{}).map(r=>Object.values(r||{}).filter(Boolean).length))
 const perfect=Object.values(d.perfect||{}).some(Boolean)||Object.values(d.lessonResults||{}).some(r=>r?.pct===100)
 return [
  ['first','Первый шаг','Пройти первый юнит',units,1],
  ['pair','Два дня подряд','Заниматься два дня подряд',best,2],
  ['century','100 верных ответов','Ответить верно 100 раз',d.quiz.right,100],
  ['week','Стабильность','Заниматься 7 дней подряд',best,7],
  ['reader','Книжный кот','Верно ответить на вопросы к 10 разным текстам',texts,10],
  ['collector','Коллекционер','Довести интервал повторения 100 слов до недели',d.words.filter(w=>w.interval>=7).length,100],
  ['perfect','Отличник','Пройти юнит без ошибок',+perfect,1],
  ['marathon','Марафонец','Выполнить 1 000 заданий',d.quiz.total,1000],
  ['graduate','Знаток грамматики','Пройти все 115 юнитов',units,115],
  ['five','Пятёрка','Пройти 5 юнитов',units,5],
  ['fifteen','Новый горизонт','Пройти 15 юнитов',units,15],
  ['fifty','На высоте','Пройти 50 юнитов',units,50],
  ['fortnight','В ритме','Заниматься 14 дней подряд',best,14],
  ['hour','Первый час','Набрать час активных занятий',Math.floor(time/60),60],
  ['tenHours','Полёт нормальный','Набрать 10 часов занятий',Math.floor(time/60),600],
  ['ace','В яблочко','Ответить верно 500 раз',d.quiz.right,500],
  ['word','Моё слово','Добавить слово в словарь',words,1],
  ['tenWords','Личный словарь','Добавить 10 своих слов',words,10],
  ['revision','Хорошая память','Повторить 15 разных слов за день',daily,15],
  ['practice','Разминка','Завершить тренировку без пропусков',practices,1],
  ['habit','В хорошей форме','Завершить 10 тренировок без пропусков',practices,10],
  ['block','Блок освоен','Набрать от 85% в тесте по блоку',+passed('block'),1],
  ['story','Первая история','Верно ответить на вопрос к тексту',texts,1],
  ['writer','Автор','Сохранить первую работу в практике письма или перевода',d.studio?.history?.length||0,1],
  ['exam','Экзамен сдан','Сдать экзамен A1 или A2 на 85% или выше',+passed('stage'),1]
 ].map(([id,label,hint,current,target],i)=>({id,label,hint,current,target,i}))
}
function updateAwards(d){
 const list=achievementRules(d)
 const dates=d.awards301??={}
 for(const a of list){
  if(a.current>=a.target&&!dates[a.id])dates[a.id]=Date.now()
  a.earnedAt=Number(dates[a.id])||0
  a.ok=a.earnedAt>0
 }
 return list
}
