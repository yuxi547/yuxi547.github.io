// A native horizontal scroller, progressively enhanced with gentle automatic motion.
// Hover and focus pause motion; manual scrolling resumes after a short delay.
(() => {
 const section=document.querySelector('.home-partners');
 if(!section)return;
 const viewport=section.querySelector('.partners-viewport');
 const list=section.querySelector('.partners-list');

 const reduced=matchMedia('(prefers-reduced-motion: reduce)');

 const clone=list.cloneNode(true);
 clone.setAttribute('aria-hidden','true');clone.setAttribute('inert','');
 section.querySelector('.partners-track').append(clone);

 let paused=false,visible=false,hovered=false,frame=0,last=0,position=viewport.scrollLeft,cycle=0;
 const measure=()=>{cycle=clone.offsetLeft-list.offsetLeft;position=viewport.scrollLeft;};
 new ResizeObserver(measure).observe(list);measure();
 function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
 function allowed(){return visible&&!document.hidden&&!paused&&!hovered&&!reduced.matches;}
 function step(now){
  frame=0;if(!allowed())return;
  if(last&&cycle>0){position+=(Math.min(now-last,50)/1000)*24;if(position>=cycle)position-=cycle;viewport.scrollLeft=position;}
  last=now;frame=requestAnimationFrame(step);
 }
 function sync(){stop();position=viewport.scrollLeft;if(allowed())frame=requestAnimationFrame(step);}
 let resumeTimer=0; function pause(){paused=true;sync();clearTimeout(resumeTimer);resumeTimer=setTimeout(()=>{paused=false;sync();},2500);}
 viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;sync();}});
 viewport.addEventListener('pointerleave',()=>{hovered=false;sync();});
 viewport.addEventListener('pointerdown',pause,{passive:true});
 viewport.addEventListener('wheel',pause,{passive:true});
 viewport.addEventListener('keydown',pause);
 viewport.addEventListener('focus',()=>{paused=true;sync();});
 viewport.addEventListener('blur',()=>{paused=false;sync();});
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',()=>{if(reduced.matches)viewport.scrollLeft=0;sync();});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;document.body.classList.toggle('partners-in-view',visible);sync();},{threshold:0}).observe(section);

})();
