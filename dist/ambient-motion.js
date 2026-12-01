'use strict';
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0;
 function breeze(selector,kind,angle){document.querySelectorAll(selector).forEach(el=>{el.dataset.breeze=kind;el.style.setProperty('--breeze-duration',(4.8+(index%5)*.65)+'s');el.style.setProperty('--breeze-delay',(-index*.63)+'s');if(angle)el.style.setProperty('--breeze-angle',angle);index++;});}
 breeze('.procession-elephant','elephant');
 breeze('.elephant-trunk','trunk');
 breeze('.garden-garland','garland');
 breeze('.scene-footer>img','water');
 breeze('.swan-cutout,.garden-swan','bird');
 breeze('.garden-peacock','peacock');
 breeze('.pond-ripple,.garden-ripple,.lake-lines','ripple');
 breeze('.garden-mist','mist');
 breeze('.look-art','fabric');
 breeze('.breeze-ornament','ornament','8deg');
 document.querySelectorAll('.breeze-ornament').forEach(bell=>{bell.style.setProperty('--breeze-duration','5s');bell.style.setProperty('--breeze-delay','0s');});
 const panels=[...document.querySelectorAll('main>section,main>footer,.floral-divider')];
 panels.forEach(panel=>panel.classList.add('ambient-paused'));
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>entry.target.classList.toggle('ambient-paused',!entry.isIntersecting));},{rootMargin:'100px 0px',threshold:0});
 panels.forEach(panel=>observer.observe(panel));
 function visibility(){document.documentElement.classList.toggle('ambient-hidden',document.hidden);}
 document.addEventListener('visibilitychange',visibility);visibility();
 function preference(){document.documentElement.classList.toggle('ambient-reduced',reduced.matches);}
 reduced.addEventListener('change',preference);preference();
})();
