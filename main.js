const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function person(c,m){const h=m==='hurry';
 const brows=h?'<path d="M21 14l7 4M39 14l-7 4"/>':'<path d="M21 13h7M32 17l7-4"/>';
 const mouth=h?'<path d="M24 30q3-3 6 0t6 0"/>':'<path d="M25 31l10-2"/>';
 const ex=h?[27,37]:[23,33];
 return `<svg class="p ${h?'hurry':'conf'}" viewBox="0 0 60 120" aria-hidden="true"><g stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><line x1="30" y1="38" x2="30" y2="76"/><line class="a1" x1="30" y1="46" x2="30" y2="68"/><line class="a2" x1="30" y1="46" x2="30" y2="68"/><line class="l1" x1="30" y1="76" x2="30" y2="108"/><line class="l2" x1="30" y1="76" x2="30" y2="108"/></g><g class="hd"><circle cx="30" cy="22" r="14" fill="${c}"/><g stroke="#0b1b3a" stroke-width="2.2" stroke-linecap="round" fill="none">${brows}${mouth}</g><circle cx="${ex[0]}" cy="21" r="1.8" fill="#0b1b3a"/><circle cx="${ex[1]}" cy="21" r="1.8" fill="#0b1b3a"/>${h?'<path class="sd" d="M47 12q-3 5 0 7q3-2 0-7z" fill="#7fc4ff"/>':''}</g></svg>`}
const crowd=$('#crowd');
if(crowd){for(let i=0;i<9;i++){const d=document.createElement('div'),dur=5+(i%3)*.9;d.className='walker'+(i%2?' r2':'');d.style.animationDuration=dur+'s';d.style.animationDelay=-(i*dur/9)+'s';d.innerHTML=person('#d6def0','hurry');crowd.appendChild(d)}
 $('#still').innerHTML=person('#ff6a1a','conf');$('#fig').insertAdjacentHTML('beforeend',person('#ff6a1a','conf'))}
const loader=$('#loader');
if(loader){if(reduce){loader.remove()}else{document.body.classList.add('lock');
 const t0=performance.now(),bar=$('#bar');let ok=document.readyState==='complete';addEventListener('load',()=>ok=true);
 (function tick(){const p=Math.min((performance.now()-t0)/4000,1);bar.style.width=p*100+'%';
  if(p<1||!ok)requestAnimationFrame(tick);else{loader.classList.add('done');document.body.classList.remove('lock');setTimeout(()=>loader.remove(),900)}})()}}
const hero=$('.hero'),tl=$('.tl');
function upd(){if(hero)hero.style.setProperty('--p',reduce?1:Math.min(Math.max(scrollY/(innerHeight*.8),0),1));
 if(tl){const r=tl.getBoundingClientRect();tl.style.setProperty('--tp',Math.min(Math.max((innerHeight*.7-r.top)/r.height,0),1))}}
addEventListener('scroll',upd,{passive:true});upd();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
 c.addEventListener('mouseleave',()=>c.style.transform='')});
