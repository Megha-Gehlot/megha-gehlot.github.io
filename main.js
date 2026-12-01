const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SK=['#f1c9a5','#d9a37c','#a9744f','#f4d3b8'],CL=['#1f2f55','#33415c','#2b2b33','#4a5568','#22304a'];
function person(c,m,o){const h=m==='hurry';
 const brows=h?'<path d="M21 14l7 4M39 14l-7 4"/>':'<path d="M21 13h7M32 17l7-4"/>';
 const mouth=h?'<path d="M24 30q3-3 6 0t6 0"/>':'<path d="M25 31l10-2"/>';
 const ex=h?[27,37]:[23,33];
 const feat=`<g stroke="#0b1b3a" stroke-width="2.2" stroke-linecap="round" fill="none">${brows}${mouth}</g><circle cx="${ex[0]}" cy="21" r="1.8" fill="#0b1b3a"/><circle cx="${ex[1]}" cy="21" r="1.8" fill="#0b1b3a"/>${h?'<path class="sd" d="M47 12q-3 5 0 7q3-2 0-7z" fill="#7fc4ff"/>':''}`;
 const cls=`p ${h?'hurry':'conf'}`;
 if(!o)return `<svg class="${cls}" viewBox="0 0 60 120" aria-hidden="true"><g stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><line x1="30" y1="38" x2="30" y2="76"/><line class="a1" x1="30" y1="46" x2="30" y2="68"/><line class="a2" x1="30" y1="46" x2="30" y2="68"/><line class="l1" x1="30" y1="76" x2="30" y2="108"/><line class="l2" x1="30" y1="76" x2="30" y2="108"/></g><g class="hd"><circle cx="30" cy="22" r="14" fill="${c}"/>${feat}</g></svg>`;
 const w=o.g==='w',cl=o.cl,hair='#2b2118';
 const legs=`<g stroke="${w?o.sk:'#1b2742'}" stroke-width="6" stroke-linecap="round"><line class="l1" x1="30" y1="78" x2="30" y2="108"/><line class="l2" x1="30" y1="78" x2="30" y2="108"/></g>`;
 const body=w?`<path d="M22 38h16l1 24h-18z" fill="${cl}"/><path d="M21 60h18l5 23h-28z" fill="${cl}"/><path d="M26 38l4 7 4-7z" fill="#fff"/>`:`<path d="M21 38h18l1 41h-20z" fill="${cl}"/><path d="M26 38l4 9 4-9z" fill="#fff"/><path d="M30 41l-1.8 4 1.8 13 1.8-13z" fill="#ff6a1a"/>`;
 const sbag=o.bag==='s'?'<path d="M24 39l16 25" stroke="#7a5230" stroke-width="2" fill="none"/><rect x="34" y="62" width="13" height="10" rx="2" fill="#8a5a36"/>':'';
 const lbag=o.bag==='l'?'<rect x="22" y="66" width="16" height="11" rx="2" fill="#2b2f3a" stroke="none"/><path d="M27 66v-3h6v3" stroke="#2b2f3a" stroke-width="1.6" fill="none"/>':'';
 const arms=h?`<g stroke="${cl}" stroke-width="5" stroke-linecap="round"><g class="a2"><line x1="30" y1="46" x2="30" y2="68"/></g><g class="a1"><line x1="30" y1="46" x2="30" y2="68"/>${lbag}</g></g>`:`<g stroke="${cl}" stroke-width="5" stroke-linecap="round" fill="none"><g class="a2"><line x1="30" y1="46" x2="30" y2="68"/>${lbag}</g><path d="M30 46L39 57L33 35"/></g>`;
 const hb=w?`<path d="M15 24q-1-17 15-17t15 17v14q-3 3-6 0v-16h-18v16q-3 3-6 0z" fill="${hair}"/>`:'';
 const head=`<g class="hd">${hb}<circle cx="30" cy="22" r="14" fill="${o.sk}"/><path d="M16 21q0-14 14-14t14 14q-5-6-14-6t-14 6z" fill="${hair}"/>${feat}</g>`;
 return `<svg class="${cls}" viewBox="0 0 60 120" aria-hidden="true">${legs}${body}${sbag}${arms}${head}${h?'':`<circle cx="33" cy="35" r="3.2" fill="${o.sk}"/>`}</svg>`}
const crowd=$('#crowd');
if(crowd){for(let i=0;i<10;i++){const d=document.createElement('div'),dur=5+(i%3)*.9;
 d.className='walker'+((i>>1)%2?' r2':'')+(i%2?' rl':'');
 d.style.animationDuration=dur+'s';d.style.animationDelay=-(i*dur/10)+'s';
 d.innerHTML='<div class="f">'+person('','hurry',{g:'mwmwwmwmwm'[i],cl:CL[i%5],sk:SK[i%4],bag:i%3===0?'s':'l'})+'</div>';crowd.appendChild(d)}
 $('#still').innerHTML=person('','conf',{g:'w',cl:'#ff6a1a',sk:SK[0],bag:'l'});$('#fig').insertAdjacentHTML('beforeend',person('','conf',{g:'w',cl:'#ff6a1a',sk:SK[0],bag:'l'}))}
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
