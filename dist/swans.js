'use strict';
(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.max(0,Math.min(1,n));
 const ponds=[...document.querySelectorAll('.hero-garden,.scene-footer')].map(pond=>{
  const layer=document.createElement('div');layer.className='swan-layer';layer.setAttribute('aria-hidden','true');
  for(const side of ['left','right']){
   const swan=document.createElement('div');swan.className=`pond-swan swan-${side}`;
   const image=document.createElement('img');image.src='assets/swimming-swan.png';image.alt='';image.className='swan-cutout';image.decoding='async';
   swan.append(image);const wake=document.createElement('span');wake.className='swan-wake';swan.append(wake);layer.append(swan);
  }
  pond.append(layer);
  return {pond,left:layer.children[0],right:layer.children[1],opening:pond.classList.contains('hero-garden')};
 });
 let queued=false;
 function paint(){
  queued=false;
  for(const entry of ponds){
   const rect=entry.pond.getBoundingClientRect();
   if(rect.bottom<0||rect.top>innerHeight)continue;
   let progress;
   if(media.matches)progress=1;
   else if(entry.opening){
    const opening=document.querySelector('.opening'),stage=document.querySelector('.opening-stage');
    const amount=clamp(-opening.getBoundingClientRect().top/Math.max(1,opening.offsetHeight-stage.offsetHeight));
    progress=clamp((amount-.32)/.63);
   }else progress=clamp((innerHeight*.97-rect.top)/Math.max(1,Math.min(rect.height*.85,innerHeight*.24)));
   const ease=progress*progress*(3-2*progress);
   const width=entry.pond.clientWidth,bird=entry.left.offsetWidth,overlap=bird*.09;
   const leftStart=width*.12,rightStart=width*.88-bird;
   const leftEnd=width/2-bird+overlap,rightEnd=width/2-overlap;
   const bob=media.matches?0:Math.sin(progress*Math.PI*2)*1.1;
   entry.left.style.transform=`translate3d(${leftStart+(leftEnd-leftStart)*ease}px,${bob}px,0)`;
   entry.right.style.transform=`translate3d(${rightStart+(rightEnd-rightStart)*ease}px,${-bob*.7}px,0)`;
   entry.pond.style.setProperty('--swan-meeting',ease.toFixed(4));
   entry.pond.classList.toggle('swans-together',progress>.99);
  }
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(paint);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);media.addEventListener('change',schedule);
 document.querySelectorAll('.swan-cutout').forEach(image=>image.addEventListener('load',schedule));paint();
})();
