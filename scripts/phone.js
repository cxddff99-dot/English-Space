(()=>{
 const paths=[
 'M3 10 12 2l9 8v11H3Z',
 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 'M3 3l5 1 13 13-4 4L4 8Z M4 8l4-4M14 18l4-4M6 6l10 10',
 'M20 3H6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h15V3ZM3 19q0 2 2 2h15v-4',
 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 21a9 8 0 0 1 18 0Z'
 ]
 const nav=document.querySelector('#navigation')
 nav.querySelectorAll('button').forEach((b,i)=>{
 b.setAttribute('aria-label',b.querySelector('.nav-label').textContent)
 b.insertAdjacentHTML('beforeend','<svg class="phone-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>')
 })
 document.querySelector('.identity').setAttribute('aria-label','Открыть профиль')
 const bar=document.querySelector('#homeBar'),track=bar.parentElement
 function progress(){track.dataset.percent=Math.round(parseFloat(bar.style.width)||0)+'%'}
 new MutationObserver(progress).observe(bar,{attributes:true,attributeFilter:['style']});progress()
 const phone=matchMedia('(max-width: 640px), (max-height: 500px) and (max-width: 960px) and (pointer:coarse)')
 function layout(){
 const tablet=/iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 document.documentElement.classList.toggle('phone',phone.matches&&!tablet)
 }
 layout();phone.addEventListener('change',layout)
})()
