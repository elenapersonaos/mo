(()=>{
'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const q=sel=>document.querySelector(sel),all=sel=>Array.from(document.querySelectorAll(sel));
 // Load the demonstration posters before their sections become visible.
 const posters=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.querySelectorAll('video[data-poster]').forEach(video=>{video.poster=video.dataset.poster;delete video.dataset.poster});
  posters.unobserve(target);
 }),{rootMargin:'850px'});
 posters.observe(q('.entitlements'));
 const mobile=matchMedia('(max-width:700px)');
 const dock=q('.mobile-buy'),hero=q('.actions .primary'),middle=all('#shift [data-buy],.purchasing [data-buy]'),end=q('#order');
 let scheduled=false;
 const position=()=>{
  scheduled=false;
  let visible=false;
  if(mobile.matches&&innerHeight>410&&!document.querySelector('dialog[open],.starter:focus-within')){
   const inView=middle.some(link=>{const r=link.getBoundingClientRect();return r.top<innerHeight-12&&r.bottom>0});
   visible=hero.getBoundingClientRect().bottom<0&&!inView&&end.getBoundingClientRect().top>innerHeight*.55;
  }
  if(dock.inert===visible){
   dock.inert=!visible;dock.classList.toggle('visible',visible);
  }
 };
 const refresh=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(position)}};
 ['resize','scroll','pageshow'].forEach(event=>window.addEventListener(event,refresh,{passive:true}));
 ['focusin','focusout','toggle','close'].forEach(event=>document.addEventListener(event,refresh,true));
 const modals=new MutationObserver(refresh);all('dialog').forEach(d=>modals.observe(d,{attributes:true,attributeFilter:['open']}));
 position();
 function swipe(el,callback){
  let start=null;
  el.addEventListener('touchstart',e=>{
   const finger=e.touches[0];start=e.touches.length===1?[finger.clientX,finger.clientY]:null;
  },{passive:true});
  el.addEventListener('touchend',e=>{
   if(!start||e.touches.length)return;
   const x=e.changedTouches[0].clientX-start[0],y=e.changedTouches[0].clientY-start[1];start=null;
   if(Math.abs(x)>34&&Math.abs(x)>1.45*Math.abs(y)){
    if(e.cancelable)e.preventDefault();callback(x<0?1:-1);
   }
  },{passive:false});
  el.addEventListener('touchcancel',()=>start=null,{passive:true});
 }
 swipe(q('.week-content'),n=>window.dispatchEvent(new CustomEvent('cycleDay',{detail:n})));
});
})();
