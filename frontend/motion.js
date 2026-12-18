import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Swiper from 'swiper';
import {createElement, ArrowUpRight} from 'lucide';

const $ = s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const style=document.createElement('style');
style.textContent=`
html.lenis{scroll-behavior:auto!important}
html.lenis,html.lenis body{height:auto}
.range-stock-image.swiper{display:block;position:relative;overflow:hidden;touch-action:pan-y}
.range-stock-image .swiper-wrapper{display:flex;width:100%;height:100%;position:relative;transition-property:transform}
.range-stock-image .swiper-slide{flex-shrink:0;width:100%;height:100%;position:relative;display:grid;place-items:center}
@media (hover:hover) and (prefers-reduced-motion:no-preference){
@supports (background-clip:text){
.hero-range-link:hover,.hero-range-link:focus-visible{
background:linear-gradient(110deg,#23483f 38%,#97702e 50%,#23483f 62%) 100% 0/250% 100%;
background-clip:text;color:transparent;animation:dom5-shine .85s ease-out forwards}
.hero-range-link svg{color:#23483f}
@keyframes dom5-shine{to{background-position:0 0}}
}}
@media(forced-colors:active){.hero-range-link:hover,.hero-range-link:focus-visible{color:LinkText;background:none}}
`;
document.head.append(style);
// ShinyText interaction adapted from React Bits for native links.
for(const icon of document.querySelectorAll('.hero-range-link svg')){
  const svg=createElement(ArrowUpRight);
  for(const key of ['width','height'])svg.setAttribute(key,'17');
  svg.setAttribute('aria-hidden','true');
  icon.replaceWith(svg);
}
const box=$('.range-stock-image'), buttons=[...document.querySelectorAll('[data-catalog-view]')];
if(box && buttons.length===3){
 const first=box.querySelector('img');
 const wrap=document.createElement('div');wrap.className='swiper-wrapper';
 const slides=['front','right','side'].map((view,i)=>{
   const slide=document.createElement('div');slide.className='swiper-slide';
   const image=first.cloneNode(false);image.removeAttribute('id');
   image.src=first.src.replace('-front.webp','-'+view+'.webp');
   image.alt=['ДОМ 5 спереди под углом','ДОМ 5 со стороны разъёмов','ДОМ 5 сбоку'][i];
   slide.append(image);wrap.append(slide);return slide;
 });
 box.classList.add('swiper');box.replaceChildren(wrap);
 const update=i=>buttons.forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));slides[k].setAttribute('aria-hidden',String(i!==k))});
 const slider=new Swiper(box,{speed:reduced.matches?0:320,watchOverflow:true,on:{slideChange:s=>update(s.activeIndex)}});
 update(0);
 buttons.forEach((b,i)=>b.addEventListener('click',e=>{e.stopImmediatePropagation();slider.slideTo(i)},true));
 reduced.addEventListener('change',()=>slider.params.speed=reduced.matches?0:320);
}
gsap.registerPlugin(ScrollTrigger);
const mm=gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.from('.showroom-specs>div',{y:8,duration:.48,stagger:.07,clearProps:'transform'});
 gsap.from('.fact-grid .fact',{y:14,stagger:.08,duration:.5,clearProps:'transform',scrollTrigger:{trigger:'.fact-grid',start:'top 94%',once:true}});
});
mm.add('(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',()=>{
 const lenis=new Lenis({lerp:.16,prevent:el=>!!el.closest('dialog,textarea,select,[data-lenis-prevent]')});
 const tick=t=>lenis.raf(t*1000);
 lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
 return ()=>{gsap.ticker.remove(tick);lenis.destroy()};
});