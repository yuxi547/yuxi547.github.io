// A native horizontal scroller, progressively enhanced with gentle automatic motion.
// Touch, wheel and keyboard interaction pause it; the control explicitly resumes it.
(() => {
 const section=document.querySelector('.home-partners');
 if(!section)return;
 const viewport=section.querySelector('.partners-viewport');
 const list=section.querySelector('.partners-list');
 const toggle=section.querySelector('.partners-toggle');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const en=document.documentElement.lang==='en';
 const clone=list.cloneNode(true);
 clone.setAttribute('aria-hidden','true');clone.setAttribute('inert','');
 section.querySelector('.partners-track').append(clone);
 toggle.hidden=false;
 let paused=false,visible=false,hovered=false,frame=0,last=0,position=viewport.scrollLeft,cycle=0;
 const measure=()=>{cycle=clone.offsetLeft-list.offsetLeft;position=viewport.scrollLeft;};
 new ResizeObserver(measure).observe(list);measure();
 function label(){toggle.setAttribute('aria-pressed',String(paused));toggle.querySelector('span').textContent=paused?(en?'Resume':'继续滚动'):(en?'Pause':'暂停滚动');}
 function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
 function allowed(){return visible&&!document.hidden&&!paused&&!hovered&&!reduced.matches;}
 function step(now){
  frame=0;if(!allowed())return;
  if(last&&cycle>0){position+=(Math.min(now-last,50)/1000)*24;if(position>=cycle)position-=cycle;viewport.scrollLeft=position;}
  last=now;frame=requestAnimationFrame(step);
 }
 function sync(){stop();position=viewport.scrollLeft;if(allowed())frame=requestAnimationFrame(step);}
 function pause(){paused=true;label();sync();}
 toggle.addEventListener('click',()=>{paused=!paused;label();sync();});
 viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;sync();}});
 viewport.addEventListener('pointerleave',()=>{hovered=false;sync();});
 viewport.addEventListener('pointerdown',pause,{passive:true});
 viewport.addEventListener('wheel',pause,{passive:true});
 viewport.addEventListener('keydown',pause);
 viewport.addEventListener('focus',pause);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',()=>{if(reduced.matches)viewport.scrollLeft=0;sync();});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;document.body.classList.toggle('partners-in-view',visible);sync();},{threshold:0}).observe(section);
 label();
})();
