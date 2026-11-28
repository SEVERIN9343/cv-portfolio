'use strict';
const header=document.querySelector('[data-header]');
const burger=document.querySelector('[data-burger]');
const mobileNav=document.querySelector('[data-mobile-nav]');
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
function updateHeader(){header?.classList.toggle('is-scrolled',window.scrollY>24);}
updateHeader();window.addEventListener('scroll',updateHeader,{passive:true});
function setMenu(open){if(!burger||!mobileNav)return;burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');mobileNav.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open);mobileNav.inert=!open;}
setMenu(false);burger?.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));window.addEventListener('resize',()=>{if(innerWidth>=980)setMenu(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&burger?.getAttribute('aria-expanded')==='true'){setMenu(false);burger.focus();}});
const reveals=[...document.querySelectorAll('.reveal')];const counters=[...document.querySelectorAll('[data-counter]')];
if('IntersectionObserver' in window&&!motion.matches){
 document.querySelectorAll('.project-showcase__media,.workflow-shot,.automation-card__visual').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-x',`${i%2?26:-26}px`);el.style.setProperty('--reveal-y','0px');if(!reveals.includes(el))reveals.push(el);});
 const observer=new IntersectionObserver((entries,o)=>{for(const e of entries){if(!e.isIntersecting)continue;e.target.style.transitionDelay=`${Math.min(320,Math.max(0,Number(e.target.dataset.delay)||0))}ms`;e.target.classList.add('is-visible');o.unobserve(e.target);}},{threshold:0.01});
 reveals.forEach(el=>observer.observe(el));document.documentElement.classList.add('js-ready');
 document.addEventListener('focusin',e=>e.target.closest('.reveal')?.classList.add('is-visible'));
 const co=new IntersectionObserver((entries,o)=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target,target=Number(el.dataset.counter);o.unobserve(el);if(!Number.isFinite(target))continue;let start;function tick(t){start??=t;const p=motion.matches?1:Math.min((t-start)/1100,1);el.textContent=String(Math.round(target*(1-(1-p)**3)));if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);}},{threshold:.5});counters.forEach(el=>co.observe(el));
 motion.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();co.disconnect();reveals.forEach(el=>el.classList.add('is-visible'));counters.forEach(el=>{if(Number.isFinite(Number(el.dataset.counter)))el.textContent=el.dataset.counter;});}});
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

/* Agrandissement accessible des captures NEXORA */
const workflowDialog = document.querySelector('.nexora-lightbox');
if (workflowDialog && typeof workflowDialog.showModal === 'function') {
  let previousLink;
  document.querySelectorAll('[data-workflow-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      previousLink = link;
      const source = link.querySelector('img');
      const image = workflowDialog.querySelector('img');
      image.src = link.href;
      image.alt = source.alt;
      workflowDialog.querySelector('p').textContent = source.alt;
      workflowDialog.showModal();
    });
  });
  workflowDialog.querySelector('button').addEventListener('click', () => workflowDialog.close());
  workflowDialog.addEventListener('click', event => {
    if (event.target === workflowDialog) {
      const r = workflowDialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) workflowDialog.close();
    }
  });
  workflowDialog.addEventListener('close', () => previousLink?.focus());
}
