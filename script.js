const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view")}})},{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

function animateCount(el){const target=parseInt(el.getAttribute("data-count"),10);const duration=1400;const start=performance.now();function step(now){const p=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-p,3);const value=Math.floor(eased*target);el.textContent=target>=1000?value.toLocaleString():value;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
document.querySelectorAll(".stat__value").forEach(el=>{const io=new IntersectionObserver((entries)=>{entries.forEach(x=>{if(x.isIntersecting){animateCount(el);io.disconnect()}})},{threshold:.5});io.observe(el)});

document.querySelectorAll('a[href^="#"]').forEach(link=>{link.addEventListener("click",e=>{const id=link.getAttribute("href").substring(1);const target=document.getElementById(id);if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth"})}})});

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion){
  const header=document.querySelector('.header');
  const heroImg=document.querySelector('.hero__image');
  let lastY=0;
  window.addEventListener('scroll',()=>{
    const y=window.scrollY||document.documentElement.scrollTop;
    if(header){header.classList.toggle('scrolled', y>8)}
    if(header){
      const doc=document.documentElement;
      const h=doc.scrollHeight-doc.clientHeight;
      const p=h>0?Math.min(1,y/h):0;
      header.style.setProperty('--progress', p);
    }
    if(heroImg){
      const delta=Math.min(20, Math.max(-20, (y-lastY)*0.06));
      heroImg.style.transform=`translateY(${delta}px)`;
    }
    lastY=y;
  },{passive:true});
}

document.querySelectorAll('img[data-fallback]').forEach(img=>{
  const fallback=img.getAttribute('data-fallback');
  img.addEventListener('error',()=>{if(fallback && img.src!==fallback){img.src=fallback}else{img.style.display='none'}});
});

document.querySelectorAll('.brand__logo').forEach(img=>{
  img.addEventListener('error',()=>{img.style.display='none'});
});

Array.from(document.images).forEach(img=>{
  if(img.complete){img.classList.add('loaded')}else{img.addEventListener('load',()=>img.classList.add('loaded'))}
});
Array.from(document.images).forEach(img=>{
  img.addEventListener('error',()=>{img.style.display='none'});
});
