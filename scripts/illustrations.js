// Transparent UI components. Every badge shares the same baseline and safe area.
const lexArt=(()=>{
 const ink='var(--draw)',blue='var(--cobalt)',paper='var(--page)',fur='var(--fur)'
 const path=(d,fill='none',stroke=ink,w=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const line=d=>path(d,'none',blue)
 const dot=(x,y,r,f=blue,s='none',w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
 const box=(x,y,w,h,r=5,f=paper)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink}" stroke-width="3"/>`
 const g=(x,y,s,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">${body}</g>`
 const spark=(x,y,s=1)=>g(x,y,s,path('M0 -12L3 -3 12 0 3 3 0 12 -3 3 -12 0 -3 -3Z',blue,blue,1))
 const star=path('M0 -22L7 -7 23 -6 11 5 14 21 0 13 -14 21 -11 5 -23 -6 -7 -7Z',blue,blue)
 function head(mood=0,glasses=true){
  const ears=path('M0 29C-32 29 -41 16 -34 -8Q-29 -26 -21 -35Q-18 -38 -14 -31L0 -11 14 -31Q19 -40 23 -33Q32 -20 36 0C40 22 21 29 0 29Z',fur,'var(--rim)',2)
  const eye=(x,shut)=>shut?g(x,7,1,path(mood===3?'M-7 -1Q0 7 7 -1':'M-7 2Q0 -6 7 2','none','white',2.8)):dot(x,7,9,'white')+dot(x+(mood===2?-3:3),mood===4?10:4,5.6,'#090d18')
  return ears+eye(-15,mood===1||mood===3)+eye(15,[1,3,5].includes(mood))+
    (glasses?line('M-34 -1L-28 3M-3 6Q0 3 3 6M28 3L34 -1')+[-15,15].map(x=>dot(x,6,12.5,'none',blue,3.8)).join(''):'')+
    path('M-2 14L0 16 2 14','white','white',1.8)
 }
 const body=path('M-15 17Q-36 37 -24 56C-53 57 -36 32 -51 34C-64 37 -53 72 -17 65L21 65Q36 41 13 16Z',fur,'var(--rim)',2)+path('M-8 43L-6 62M9 43L7 62','none','#788296',2)
 const cat=(m=0,tilt=0)=>body+g(0,0,1,head(m),tilt)
 const book=path('M0 7Q-19 -5 -46 1L-49 37Q-24 32 0 44Q24 32 49 37L46 1Q19 -5 0 7Z',paper)+path('M0 7V42')+line('M-39 11Q-21 8 -8 16M8 16Q21 8 39 11M-39 20Q-21 17 -8 25M8 25Q21 17 39 20')
 const stack=box(-43,0,80,15,7)+box(-37,15,84,15,7)+path('M-21 1V19L-15 14 -9 19V1Z',blue,blue,1)+path('M17 7H36M-35 22H14','none',ink,2)
 const sheet=box(-23,-30,46,60)+line('M-13 -17H12M-13 -7H4M-13 3H13M-13 13H1')
 const pencil=path('M-4 -28H4V19L0 29 -4 19Z',blue)+path('M-4 18H4L0 29Z',paper)+path('M-4 -21H4','none','white',2)
 const calendar=box(-28,-26,56,52,7)+path('M-28 -11H28M-14 -32V-20M0 -32V-20M14 -32V-20')
 const trophy=path('M-18 -23H-31Q-30 2 -12 0M18 -23H31Q30 2 12 0M0 6V25M-15 26H15')+path('M-21 -29H21Q21 8 0 8Q-21 8 -21 -29Z',paper)+g(0,-12,.48,star)
 const clock=dot(0,0,26,paper,ink)+path('M0 -18V0L13 7')+line('M-9 -32H9')
 const rocket=path('M-9 5Q-25 10 -21 27L-8 20M9 5Q25 10 21 27L8 20',blue)+path('M-10 20Q-20 -17 0 -32Q20 -17 10 20Z',paper)+dot(0,-6,7)+line('M-6 27V33M0 27V39M6 27V33')
 const cap=path('M-23 0V13Q0 21 23 13V0',blue)+path('M-36 0L0 -13 36 0 0 12Z',paper)+line('M29 4V21')
 const heart=path('M0 24C-53 -9 -17 -41 0 -18C17 -41 53 -9 0 24Z',blue,blue)
 const plane=path('M-30 -7L31 -28 13 26 -2 9 -15 19 -14 3Z',paper)+line('M-14 3L25 -23 -2 9')
 const paw=x=>dot(x,0,7,fur,'var(--rim)',1.5)
 const reading=g(0,0,1,head(4))+g(0,20,.96,book)+g(0,41,1,paw(-44)+paw(44))
 const cup=path('M15 -8Q38 -10 23 6L14 8')+path('M-17 -12H17Q18 14 9 15H-9Q-18 14 -17 -12Z',paper)+line('M-7 -20Q-12 -26 -7 -32M4 -20Q-1 -26 4 -32')
 const badgeProps=[
  path('M-31 28V12H-11V-5H9V-22H30V28')+line('M-26 -5L-9 -22M-19 -22H-9V-12'),
  calendar+line('M-19 6L-13 12 -4 1M3 6L9 12 19 1'),
  book,calendar+g(0,6,.56,star),stack,
  g(-5,-6,1,box(-24,-21,48,42),-14)+box(-21,-18,48,44)+g(3,3,.54,heart),
  trophy,clock+line('M-32 -13H-40M-34 -2H-44M-32 9H-40'),cap,
  g(0,0,1,star)+spark(26,-23,.65)+spark(-24,17,.6),
  plane, path('M-33 25L0 -15 31 25Z',paper)+path('M0 -15V-35L23 -28 0 -21Z',blue,blue,2)+line('M-11 -1L-4 3 2 -1 9 3'),
  heart+path('M-24 0H-10L-5 -9 2 9 8 0H24','none','white',2.6),
  clock, g(0,-2,.94,rocket,29),
  dot(0,0,27,paper,ink)+dot(0,0,18,paper,blue)+dot(0,0,8)+path('M0 0L29 -30M25 -26V-34M25 -26H33'),
  box(-28,-21,56,42,12)+path('M-15 20L-18 30 -1 21',paper)+line('M-10 0H10M0 -10V10'),
  stack+g(0,-8,.65,book),
  dot(0,0,23,paper,ink)+line('M-11 0L-3 9 13 -9M-25 -23L-26 -9 -36 -15M-26 -9A29 29 0 0 1 27 -12'),
  g(0,0,.92,rocket,-12),
  path('M-22 0H22M-22 -13V13M22 -13V13','none',ink,7)+box(-28,-20,12,40,4,blue)+box(16,-20,12,40,4,blue),
  box(-26,0,25,25)+box(1,0,25,25)+box(-12,-27,25,25,3,blue)+path('M-5 -15L0 -10 8 -20','none','white',2),
  g(0,0,.63,book)+spark(-11,-17)+spark(13,-27,.68),
  sheet+g(15,0,1,pencil,32),sheet+dot(15,14,14,blue)+path('M8 14L13 19 22 8','none','white',3)
 ]
 function badge(i){
  if(i===2)return g(90,51,1.08,reading)+spark(22,69)+spark(155,52,.76)
  if(i===4)return g(90,86,1.13,stack)+g(90,61,.96,head(3),-9)+line('M132 45h10l-10 10h10M146 29h10l-10 10h10')
  if(i===8)return g(90,67,.85,cat(1))+g(90,22,1.06,cap)+spark(34,54)+spark(143,77)
  const mirror=[3,7,10,14,17,20,23].includes(i)
  const cx=mirror?114:66,px=mirror?49:131
  const pose=mirror?'<g transform="scale(-1 1)">'+cat([0,1,2,5][i%4],i%3*8-7)+'</g>':cat([0,1,2,5][i%4],i%3*8-7)
  return g(cx,59,.93,pose)+g(px,84,1,badgeProps[i])+
   (i%2?spark(px-4,25,.75)+spark(px+13,34,.38):g(px,31,1,line('M-11 3L-16 -5M0 0V-10M11 3L16 -5')))
 }
 function scene(name){
  if(name.startsWith('badge'))return badge(+name.slice(5))
  if(name==='reading')return g(90,50,1.14,reading)
  if(name==='proud')return g(90,45,.78,cat(3,-7))+g(90,95,1.06,stack)+spark(143,30,1.23)+spark(159,47,.54)+line('M39 54L28 50M38 61H25')
  if(name==='pen')return g(90,46,1.04,head(4))+box(18,70,139,14,5)+path('M157 70L173 77 157 84Z',blue,blue,2)+line('M38 83V90H63M144 72V82')+g(90,72,1,paw(-34)+paw(34))+path('M33 40L23 35M32 49H19M147 40L157 35M148 49H161')
  if(name==='writing')return g(89,49,1.05,cat(4,8))+path('M41 83H160L144 119H21Z',paper)+line('M56 96H91M49 105H106')+g(52,68,1.25,pencil,-32)+g(87,79,1.2,paw(-33)+paw(36))
  if(name==='morning'||name==='evening'){
   const light=name==='morning'?dot(223,35,16,paper,ink)+path('M223 9V3M223 61V67M197 35H191M249 35H255M204 16L199 11M242 16L247 11M204 54L199 59M242 54L247 59')+g(44,94,1.25,cup):
   path('M62 112L36 42 74 26M20 115Q39 92 59 115Z',blue)+dot(36,42,5,blue,ink)+g(80,35,1,path('M-21 8Q-16 -25 0 -20Q17 -22 21 8Z',blue)+path('M-12 15L-15 21M0 15V24M12 15L15 21'),-28)+g(229,99,1,cup)
   return light+g(140,49,1.03,reading)+path('M9 115H271')
  }
  return head()
 }
 function svg(name,cls=''){
  const avatar=name.startsWith('cat-'),face=avatar||name==='face'
  const view=face?'-46 -46 92 92':name==='pen'?'0 0 180 100':['morning','evening'].includes(name)?'0 0 280 128':'0 0 180 134'
  const idx=avatar?Number(name.slice(-1))-1:5
  const body=face?g(0,3,1.13,head([0,1,2,3,5,0][idx],idx===5)):scene(name)
  return `<svg class="lexDrawing ${cls}" viewBox="${view}" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
 }
 return svg
})()
