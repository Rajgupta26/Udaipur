'use strict';
const progress=document.querySelector('.progress'),timeline=document.querySelector('.timeline'),timelineFill=document.querySelector('.timeline-line > span');
const clamp=value=>Math.max(0,Math.min(1,value));let ticking=false;
function paintScroll(){
 const maxScroll=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform=`scaleX(${maxScroll>0?clamp(scrollY/maxScroll):0})`;
 const rect=timeline.getBoundingClientRect();timelineFill.style.transform=`scaleY(${clamp((innerHeight*.7-rect.top)/rect.height)})`;ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(paintScroll);}},{passive:true});addEventListener('resize',paintScroll);paintScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const weddingDate=new Date('2027-02-24T00:00:00+05:30').getTime();
function updateCountdown(){const total=Math.max(0,Math.floor((weddingDate-Date.now())/1000)),values={days:Math.floor(total/86400),hours:Math.floor(total/3600)%24,minutes:Math.floor(total/60)%60,seconds:total%60};Object.entries(values).forEach(([id,value])=>{document.getElementById(id).textContent=String(value).padStart(2,'0');});}
updateCountdown();setInterval(updateCountdown,1000);
(()=>{
 const card=document.getElementById('date-scratch-card');
 if(!card)return;
 const canvas=card.querySelector('.scratch-canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(!ctx)return;
 let revealed=false,scratching=false,lastPoint=null,lastCheck=0,width=0,height=0;
 function paintFoil(){
  if(revealed)return;
  const rect=card.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  width=Math.round(rect.width);height=Math.round(rect.height);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.globalCompositeOperation='source-over';
  const grad=ctx.createLinearGradient(0,0,width,height*.35);
  grad.addColorStop(0,'#c69f48');
  grad.addColorStop(.26,'#dcb761');
  grad.addColorStop(.48,'#f8e49c');
  grad.addColorStop(.64,'#dbb45c');
  grad.addColorStop(1,'#be953e');
  ctx.fillStyle=grad;ctx.fillRect(0,0,width,height);
  // Subtle diagonal metallic sheen & fine gold foil shimmer
  ctx.save();
  for(let i=0;i<160;i++){
   const x=(i*73)%width,y=(i*41)%height,r=(i%3)*.55+.35;
   ctx.fillStyle=i%2?'rgba(255,250,232,.18)':'rgba(138,98,36,.1)';
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  ctx.strokeStyle='rgba(128,88,30,.28)';ctx.lineWidth=1;ctx.strokeRect(.5,.5,width-1,height-1);
  ctx.fillStyle='#784d22';
  ctx.textAlign='center';ctx.textBaseline='middle';
  const fontSize=Math.max(13,Math.min(18,Math.round(width*.046)));
  ctx.font=`500 ${fontSize}px 'Cormorant Garamond', Georgia, serif`;
  ctx.fillText('SCRATCH TO REVEAL THE DATE',width/2,height/2+1);
  ctx.restore();
 }
 function revealAll(){
  if(revealed)return;
  revealed=true;scratching=false;
  card.classList.add('is-revealed');
  card.closest('.countdown-section')?.classList.add('dates-revealed');
  card.setAttribute('aria-label','Wedding dates revealed: 24 and 25 February 2027, Udaipur, Rajasthan');
 }
 function checkCoverage(){
  const now=performance.now();
  if(revealed||now-lastCheck<90)return;
  lastCheck=now;
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let cleared=0,total=0;
  for(let i=3;i<data.length;i+=64){total++;if(data[i]<64)cleared++;}
  if(total>0&&cleared/total>=.42)revealAll();
 }
 function getPos(e){
  const rect=card.getBoundingClientRect();
  return {x:e.clientX-rect.left,y:e.clientY-rect.top};
 }
 function scratchTo(pt){
  ctx.globalCompositeOperation='destination-out';
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.lineWidth=Math.max(28,Math.min(40,height*.34));
  ctx.beginPath();
  if(lastPoint){ctx.moveTo(lastPoint.x,lastPoint.y);ctx.lineTo(pt.x,pt.y);ctx.stroke();}
  else{ctx.arc(pt.x,pt.y,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();}
  lastPoint=pt;
  checkCoverage();
 }
 canvas.addEventListener('pointerdown',e=>{
  if(revealed)return;
  e.preventDefault();
  canvas.setPointerCapture?.(e.pointerId);
  scratching=true;lastPoint=null;
  scratchTo(getPos(e));
 });
 canvas.addEventListener('pointermove',e=>{
  if(!scratching||revealed)return;
  e.preventDefault();
  scratchTo(getPos(e));
 });
 const endScratch=()=>{scratching=false;lastPoint=null;checkCoverage();};
 canvas.addEventListener('pointerup',endScratch);
 canvas.addEventListener('pointercancel',endScratch);
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();revealAll();}});
 paintFoil();
 if(document.fonts?.ready)document.fonts.ready.then(()=>{if(!revealed)paintFoil();});
 addEventListener('resize',()=>{if(!revealed)paintFoil();});
})();
(()=>{
 const button=document.querySelector('.sound-button');
 const audio=document.getElementById('wedding-audio');

 function showMusicControl(){
  button.hidden=false;
 }
 if(audio.readyState>=1)showMusicControl();
 audio.addEventListener('loadedmetadata',showMusicControl);
 audio.addEventListener('error',()=>{button.hidden=true;});

 function setPlaying(playing){
  button.setAttribute('aria-pressed',String(playing));
  button.setAttribute('aria-label',playing?'Pause wedding music':'Play wedding music');
 }
 function stopAutoplayRetry(){
  document.removeEventListener('click',retryAutoplay,true);
  document.removeEventListener('keydown',retryAutoplay,true);
 }

 function retryAutoplay(event){
  if(button.contains(event.target))return;
  audio.play().catch(()=>{});
 }

 document.addEventListener('click',retryAutoplay,true);
 document.addEventListener('keydown',retryAutoplay,true);
 audio.addEventListener('playing',stopAutoplayRetry,{once:true});
 audio.addEventListener('play',()=>setPlaying(true));
 audio.addEventListener('pause',()=>setPlaying(false));
 audio.addEventListener('ended',()=>setPlaying(false));

 button.addEventListener('click',()=>{
  stopAutoplayRetry();
  if(!audio.paused){
   audio.pause();
   return;
  }
  if(audio.ended)audio.currentTime=0;
  audio.play().catch(()=>setPlaying(false));
 });

 setPlaying(!audio.paused);
 if(audio.paused)audio.play().catch(()=>{});
 else if(audio.readyState>=3)stopAutoplayRetry();
})();
(()=>{
 const links=[...document.querySelectorAll('.bottom-nav-link')];
 if(!links.length)return;
 const targets=links.map(link=>({
  link,
  section:document.getElementById(link.dataset.nav)
 })).filter(({section})=>section);
 if(!targets.length)return;

 let frame=0;
 function updateActive(){
  frame=0;
  const readingLine=window.innerHeight*.45;
  let current=targets[0].link;
  for(const {link,section} of targets){
   if(section.getBoundingClientRect().top<=readingLine)current=link;
  }
  setActive(current);
 }
 function setActive(current){
  for(const link of links){
   const active=link===current;
   link.classList.toggle('is-active',active);
   if(active)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  }
 }
 function scheduleUpdate(){
  if(!frame)frame=requestAnimationFrame(updateActive);
 }
 for(const {link,section} of targets){
  link.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(location.hash!==link.hash)history.pushState(null,'',link.hash);
   section.scrollIntoView({behavior:'instant',block:'start'});
   setActive(link);
   scheduleUpdate();
  });
 }
 window.addEventListener('scroll',scheduleUpdate,{passive:true});
 window.addEventListener('resize',scheduleUpdate);
 window.addEventListener('load',scheduleUpdate,{once:true});
 updateActive();
})();
(()=>{
 const cardPages=['fiesta.html','sangeet.html','wellness.html','wedding.html'];
 const cardArt=[
  'assets/fiesta-top.webp?v=20261129-11',
  'assets/fiesta-people-outfits.jpg',
  'assets/attire-sangeet-couples.webp?v=20261129-11',
  'assets/attire-wellness-couples.webp?v=20261129-11',
  matchMedia('(max-aspect-ratio: 3/5)').matches?'assets/wedding-art-tall-couple-fixed-optimized.jpg':'assets/wedding-art-couples-optimized.jpg',
  matchMedia('(max-aspect-ratio: 3/5)').matches?'assets/sangeet-bg.webp?v=20261129-11':'assets/sangeet-bg-wide.webp?v=20261129-11',
  matchMedia('(max-aspect-ratio: 3/5)').matches?'assets/wellness-bg.webp?v=20261129-11':'assets/wellness-bg-wide.webp?v=20261129-11'
 ];
 let warmed=false;
 function warmCardAssets(){
  if(warmed)return;
  warmed=true;
  cardArt.forEach(src=>{
   const img=new Image();
   img.decoding='async';
   img.src=src;
  });
  cardPages.forEach(href=>{
   const link=document.createElement('link');
   link.rel='prefetch';
   link.href=href;
   document.head.appendChild(link);
  });
 }
 if('requestIdleCallback' in window){
  requestIdleCallback(()=>setTimeout(warmCardAssets,1200));
 }else{
  setTimeout(warmCardAssets,2500);
 }
 const targetSection=document.getElementById('dress-code')||document.getElementById('celebrations');
 if(targetSection&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
    warmCardAssets();
    io.disconnect();
   }
  },{rootMargin:'350px 0px'});
  io.observe(targetSection);
 }
 document.querySelectorAll('.dress-card').forEach(card=>{
  card.addEventListener('pointerenter',warmCardAssets,{once:true,passive:true});
  card.addEventListener('touchstart',warmCardAssets,{once:true,passive:true});
 });
})();

(()=>{
 const dialog=document.querySelector('.dress-card-preview');
 if(typeof dialog.showModal!=='function')return;

 const cards=[...document.querySelectorAll('.dress-card')];
 const closeButton=dialog.querySelector('.dress-card-preview-close');
 const soundButton=document.querySelector('.sound-button');
 let frame;
 let selectedCard;

 function showCard(card){
  selectedCard=card;
  const preview=document.createElement('iframe');
  frame=preview;
  preview.title=card.getAttribute('aria-label');
  preview.src=card.href;
  preview.addEventListener('load',()=>{
   const page=preview.contentDocument;
   const backLink=page?.querySelector('.dc-back');
   if(backLink)backLink.style.display='none';
   page?.addEventListener('keydown',event=>{
    if(event.key==='Escape')leaveCard();
   });
  });
  dialog.append(preview,soundButton);
  dialog.showModal();
 }

 function hideCard(){
  dialog.close();
  frame.remove();
  frame=undefined;
  dialog.before(soundButton);
  selectedCard.focus({preventScroll:true});
 }

 function leaveCard(){
  if(!dialog.open)return;
  hideCard();
  history.back();
 }

 closeButton.addEventListener('click',leaveCard);
 dialog.addEventListener('cancel',event=>{
  event.preventDefault();
  leaveCard();
 });

 cards.forEach(card=>card.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  history.pushState({dressCard:card.getAttribute('href')},'');
  showCard(card);
 }));

 function syncCard(state){
  const card=cards.find(link=>link.getAttribute('href')===state?.dressCard);
  if(card&&!dialog.open)showCard(card);
  if(!card&&dialog.open)hideCard();
 }

 window.addEventListener('popstate',event=>syncCard(event.state));
 syncCard(history.state);
})();
