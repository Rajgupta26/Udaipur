'use strict';
// Palace Doorway: locks scroll while closed, opens on tap, and closes again when scrolling back to top.
(()=>{
 const section=document.querySelector('.opening'),stage=section.querySelector('.opening-stage'),copy=stage.querySelector('.opening-reveal');

 const doorway=document.createElement('div');doorway.className='palace-doorway';
 doorway.innerHTML=`
  <div class="door-leaf door-left" aria-hidden="true"></div>
  <div class="door-leaf door-right" aria-hidden="true"></div>
  <svg class="door-stonework" viewBox="0 0 1152 2048" preserveAspectRatio="none" aria-hidden="true">
   <defs>
    <mask id="door-aperture">
     <rect width="1152" height="2048" fill="white"/>
     <path d="M108 1985V675Q105 610 165 547Q126 489 218 435Q190 365 328 324Q319 257 436 254Q440 212 576 167Q712 212 716 254Q833 257 824 324Q962 365 934 435Q1026 489 987 547Q1047 610 1044 675V1985Z" fill="black"/>
    </mask>
   </defs>
   <image href="assets/palace-door.jpg" width="1152" height="2048" preserveAspectRatio="none" mask="url(#door-aperture)"/>
  </svg>
  <button class="door-tap-trigger" type="button" aria-label="Tap to open the palace doors and view Kenish and Palak's wedding invitation">
   <span class="door-tap-pill"><i>✧</i><span>TAP TO OPEN</span><i>✧</i></span>
  </button>
 `;

 const garden=document.createElement('div');garden.className='royal-garden';garden.setAttribute('aria-hidden','true');
 garden.innerHTML='<img class="garden-art" src="assets/royal-garden-background.jpg" alt="" fetchpriority="high" decoding="async"><div class="garden-mist mist-one"></div><div class="garden-mist mist-two"></div><img class="garden-peacock" src="assets/garden-peacock.png" alt="" decoding="async"><div class="garden-pond"><span class="garden-ripple ripple-one"></span><span class="garden-ripple ripple-two"></span><img class="garden-swan garden-swan-left" src="assets/swimming-swan.png" alt="" decoding="async"><img class="garden-swan garden-swan-right" src="assets/swimming-swan.png" alt="" decoding="async"></div>';
 const garlands=document.createElement('div');garlands.className='garden-garlands';
 const positions=[[5.5,18,9],[21,9,12],[37,3,8],[50,1.5,7],[63,3,8],[79,9,12],[94.5,18,9]];
 positions.forEach(([x,y,height])=>{const img=document.createElement('img');img.className='garden-garland';img.src='assets/garden-garland.png';img.alt='';img.decoding='async';img.style.left=x+'%';img.style.top=y+'%';img.style.height=height+'%';garlands.append(img);});
 garden.append(garlands);

 stage.append(garden,doorway);

 const crest=copy.querySelector('.hero-crest');
 if(!crest.querySelector('.hero-logo-img')){
  const petals=Array.from({length:24},(_,i)=>'<ellipse cx="60" cy="21" rx="5" ry="13" transform="rotate('+i*15+' 60 60)"/>').join('');
  crest.insertAdjacentHTML('afterbegin','<svg class="garden-medallion" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".6">'+petals+'<circle cx="60" cy="60" r="36"/><circle cx="60" cy="60" r="32"/><circle cx="60" cy="60" r="48" stroke-dasharray="1 3"/></g></svg>');
 }

 const items=[...copy.children],peacock=garden.querySelector('.garden-peacock'),left=garden.querySelector('.garden-swan-left'),right=garden.querySelector('.garden-swan-right');
 const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n);};
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let opened=false,animating=false,hasLeftTop=false,ignoreTopUntil=0,current=0,raf=0;

 function setScrollLock(locked){
  document.documentElement.classList.toggle('door-locked',locked);
  document.body.classList.toggle('door-locked',locked);
 }

 function paint(p){
  current=p;
  const open=ease((p-.02)/.44),reveal=ease((p-.28)/.36);
  doorway.style.setProperty('--door-angle',open*105+'deg');
  doorway.style.opacity=String(1-ease((p-.42)/.16));
  doorway.style.visibility=p>=.58?'hidden':'visible';
  doorway.style.pointerEvents=p>=.1?'none':'auto';
  garden.style.setProperty('--garden-progress',reveal);
  garden.querySelector('.garden-art').style.transform='scale('+(1.035-.035*reveal)+')';
  peacock.style.transform='translate3d('+((1-reveal)*20)+'px,'+((1-reveal)*12)+'px,0) rotate('+(Math.sin(p*Math.PI)*-1.3)+'deg)';
  const swim=ease((p-.32)/.64),w=garden.clientWidth,bird=left.offsetWidth,meet=w/2;
  left.style.transform='translate3d('+(w*.08+(meet-bird-w*.08+bird*.08)*swim)+'px,'+(Math.sin(swim*Math.PI*2)*1.2)+'px,0)';
  right.style.transform='translate3d('+(w*.92-bird+(meet-bird*.08-(w*.92-bird))*swim)+'px,'+(-Math.sin(swim*Math.PI*2))+'px,0) scaleX(-1)';
  copy.style.opacity='1';copy.style.transform='none';
  const starts=[.36,.43,.48,.58,.66,.70,.75,.79];
  items.forEach((el,i)=>{
   const amount=ease((p-(starts[i]??.78))/.18);
   el.style.opacity=String(amount);
   el.style.transform='translateY('+((1-amount)*15)+'px)'+(el===crest?' scale('+(.88+.12*amount)+')':'');
  });
  garden.querySelector('.mist-one').style.transform='translateX('+(-20+p*35)+'%)';
  garden.querySelector('.mist-two').style.transform='translateX('+(15-p*30)+'%)';
  section.dataset.revealPhase=p<.42?'opening-gate':p<.60?'garden':p<.79?'crest-and-names':'invitation';
 }

 function animateTo(target,duration,onDone){
  if(raf)cancelAnimationFrame(raf);
  const from=current,start=performance.now();
  animating=true;
  function frame(now){
   const t=clamp((now-start)/duration);
   const p=from+(target-from)*t;
   paint(p);
   if(target===1&&p>=.48&&!section.classList.contains('envelope-revealed')){
    section.classList.add('envelope-revealed');
    document.body.classList.add('nav-ready');
    doorway.setAttribute('aria-hidden','true');
    setScrollLock(false);
   }
   if(t<1)raf=requestAnimationFrame(frame);
   else{raf=0;animating=false;onDone?.();}
  }
  raf=requestAnimationFrame(frame);
 }

 function openDoor(){
  if(opened||animating)return;
  opened=true;
  hasLeftTop=false;
  section.classList.add('door-opening');
  try{document.dispatchEvent(new CustomEvent('doorOpen'));}catch(e){}
  if(media.matches){
   section.classList.add('envelope-revealed');
   document.body.classList.add('nav-ready');
   doorway.setAttribute('aria-hidden','true');
   setScrollLock(false);
   paint(1);
   return;
  }
  animateTo(1,1650,()=>{setScrollLock(false);});
 }

 function closeDoor(){
  if(!opened||animating)return;
  opened=false;
  hasLeftTop=false;
  scrollTo({top:0,behavior:'instant'});
  setScrollLock(true);
  section.classList.remove('envelope-revealed');
  document.body.classList.remove('nav-ready');
  doorway.removeAttribute('aria-hidden');
  if(media.matches){
   section.classList.remove('door-opening');
   paint(0);
   return;
  }
  animateTo(0,1050,()=>{
   section.classList.remove('door-opening');
  });
 }

 const trigger=doorway.querySelector('.door-tap-trigger');
 trigger.addEventListener('click',e=>{e.stopPropagation();openDoor();});
 doorway.addEventListener('click',()=>openDoor());

 // Remember when guest taps a Dress Code card so browser Back or <- Back returns straight to #dress-code
 document.querySelectorAll('.dress-card').forEach(card=>{
  card.addEventListener('click',()=>{
   try{sessionStorage.setItem('returnToSection','dress-code');}catch{}
  });
 });

 // Prevent any wheel, touchmove, or keyboard scrolling while the door is closed
 function blockScroll(e){
  if(!opened||animating){
   e.preventDefault();
  }
 }
 addEventListener('wheel',blockScroll,{passive:false});
 addEventListener('touchmove',blockScroll,{passive:false});
 addEventListener('keydown',e=>{
  if((!opened||animating)&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)){
   if(e.target===trigger&&(e.key===' '||e.key==='Enter'))return;
   e.preventDefault();
  }
 });

 // Watch scroll position: once guest has scrolled down and comes back up to the top, close the gate!
 addEventListener('scroll',()=>{
  if(!opened||animating||performance.now()<ignoreTopUntil)return;
  if(scrollY>130){
   hasLeftTop=true;
  }else if(hasLeftTop&&scrollY<=6){
   closeDoor();
  }
 },{passive:true});

 function jumpToTarget(targetEl){
  if(!targetEl)return;
  ignoreTopUntil=performance.now()+650;
  hasLeftTop=false;
  const go=()=>{
   const top=scrollY+targetEl.getBoundingClientRect().top;
   scrollTo({top,behavior:'instant'});
   if(scrollY>130)hasLeftTop=true;
  };
  go();
  requestAnimationFrame(go);
  setTimeout(go,80);
 }

 function sync(){
  let savedSection=null;
  try{
   savedSection=sessionStorage.getItem('returnToSection');
   if(savedSection)sessionStorage.removeItem('returnToSection');
  }catch{}
  const hashId=location.hash&&location.hash!=='#home'?location.hash.slice(1):savedSection;
  const targetEl=hashId?document.getElementById(hashId):null;

  if(media.matches||targetEl){
   opened=true;
   section.classList.add('door-opening','envelope-revealed');
   document.body.classList.add('nav-ready');
   doorway.setAttribute('aria-hidden','true');
   setScrollLock(false);
   paint(1);
   if(targetEl)jumpToTarget(targetEl);
  }else if(!opened){
   scrollTo({top:0,behavior:'instant'});
   setScrollLock(true);
   section.classList.remove('door-opening','envelope-revealed');
   document.body.classList.remove('nav-ready');
   doorway.removeAttribute('aria-hidden');
   paint(0);
  }else{
   paint(current);
  }
 }

 addEventListener('pageshow',e=>{
  if(e.persisted)sync();
 });
 addEventListener('resize',()=>paint(current));
 media.addEventListener('change',sync);
 garden.querySelectorAll('img').forEach(img=>img.addEventListener('load',()=>paint(current)));
 sync();
})();
