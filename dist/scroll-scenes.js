'use strict';
// Additional section effects are scrubbed by scroll and reverse with the gesture.
(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const sections=[...document.querySelectorAll('main > section:not(.opening), main > footer')];
 const clamp=n=>Math.max(0,Math.min(1,n));
 const actors=[];
 function actor(selector,options){document.querySelectorAll(selector).forEach((el,i)=>{el.dataset.scroll='';actors.push({el,i,...options});});}
 actor('.welcome .signature',{x:0,y:20});
 actor('.countdown > div',{x:0,y:32,stagger:5});
 actor('.welcome-side',{x:20,y:0,alternate:true});
 actor('.our-story .script',{x:0,y:22});
 actor('footer .footer-names',{x:0,y:22});
 actor('.scene-footer > img',{x:0,y:18});
 actor('.event-content',{x:0,y:24});
 let pending=false;
 function paint(){
  pending=false;
  const reduced=preference.matches;
  for(const section of sections){const r=section.getBoundingClientRect();if(r.bottom< -100||r.top>innerHeight+100)continue;
   const p=clamp((innerHeight-r.top)/(innerHeight+Math.min(r.height,innerHeight)));
   section.style.setProperty('--frame-draw',String(reduced?1:clamp((innerHeight*.92-r.top)/Math.min(r.height*.4,innerHeight*.65))));
   section.style.setProperty('--orbit-turn',`${reduced?0:(p-.5)*100}deg`);
   section.style.setProperty('--lake-scale',String(reduced?1:.85+p*.25));
  }
  for(const a of actors){const r=a.el.getBoundingClientRect();if(r.bottom< -100||r.top>innerHeight+100)continue;
   const t=reduced?0:1-clamp((innerHeight*.93-r.top)/(innerHeight*.45));
   const side=a.alternate&&a.i%2?-1:1;
   a.el.style.transform=`translate3d(${(a.x||0)*t*side}px,${((a.y||0)+(a.stagger||0)*(a.i%4))*t}px,0) rotate(${(a.turn||0)*t}deg) scale(${1+(a.scale||0)*t})`;
  }
  document.querySelectorAll('.floral-divider').forEach(el=>{const r=el.getBoundingClientRect();el.style.setProperty('--divider-turn',`${reduced?0:(r.top/innerHeight-.5)*45}deg`);});
 }
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(paint);}};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);preference.addEventListener('change',schedule);document.documentElement.classList.add('motion-ready');paint();
})();
