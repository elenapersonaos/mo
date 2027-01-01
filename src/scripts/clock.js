// Each scene owns its clock. No animation consumes time under a dialog or off-screen.
(()=>{
'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)'), states=new Set();
const icons={
 Pause:'<path d="M9 7v10m6-10v10" stroke-width="3"/>',
 Play:'<path d="M9 6.5v11l8.3-5.5z" fill="currentColor" stroke="none"/>',
 Replay:'<path d="M5.2 9.4a7.4 7.4 0 1 1 .8 7.3M5 4.7v5.2h5.3" stroke-width="2.1"/>'
};
const hidden=()=>document.hidden||document.querySelector('dialog[open]');
const syncAll=()=>states.forEach(s=>s.sync());
document.addEventListener('visibilitychange',syncAll);
const dialogs=new MutationObserver(syncAll);
document.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
window.moScene=({target,mount,label,duration,render,change=()=>{},threshold=.42,slim=false,loop=false})=>{
 let button,progress;
 if(mount){
  button=document.createElement('button');
  button.type='button';button.className='mo-play'+(slim?' mo-compact':'');
  button.innerHTML='<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle opacity=".22" cx="15" cy="15" r="13" stroke-width="1.5"/><circle class="mo-progress" cx="15" cy="15" r="13" pathLength="1" stroke-width="1.8" stroke-dasharray="1" transform="rotate(-90 15 15)"/><g transform="translate(3 3)"></g></svg><span></span>';
  mount.append(button);
  progress=button.querySelector('.mo-progress');
 }
 let reduced=reduce.matches,visible=false,paused=reduced,manual=false,completed=false,started=false,t=0,frame=0,last=0,playing=false,word='';
 const draw=()=>{render(t,reduced&&!manual);if(progress)progress.style.strokeDashoffset=String(1-t/duration)};
 const update=()=>{
  if(!button)return;
  const name=completed?'Replay':paused||!started?'Play':'Pause';
  if(name===word)return;
  word=name;button.querySelector('g').innerHTML=icons[name];button.querySelector('span').textContent=name;
  button.setAttribute('aria-label',name+' '+label+' animation');button.title=button.getAttribute('aria-label');
  button.dataset.state=name.toLowerCase();
 };
 const run=now=>{
  frame=0;if(!playing)return;
  if(last){
    const next=t+Math.min(85,now-last);
    t=loop ? next%duration : Math.min(duration,next);
  }
  last=now;draw();
  if(t>=duration){completed=true;sync()}else frame=requestAnimationFrame(run);
 };
 function sync(){
  const on=visible&&!paused&&!completed&&!hidden();
  if(playing!==on){
    playing=on;if(on)started=true;
    cancelAnimationFrame(frame);frame=last=0;
    if(on)frame=requestAnimationFrame(run);
    change(on,t);
  }
  update();
 }
 const api={
  sync,button,
  reset(options={}){
    duration=options.duration??duration;
    loop=options.loop??loop;
    paused=reduced;started=playing&&!paused;manual=completed=false;t=last=0;draw();sync();
  },
  seek(ms){
    manual=started=paused=true;
    t=Math.max(0,Math.min(duration,ms));last=0;completed=t===duration;
    draw();sync();
  },
  finish(){if(completed)return;manual=true;completed=true;t=duration;draw();sync()},
  cancel(){manual=true;completed=true;t=duration;if(progress)progress.style.strokeDashoffset='0';sync()},
  replay(){manual=true;paused=false;completed=false;t=last=0;draw();sync()},
  get time(){return t},
  get playing(){return playing}
 };
 states.add(api);
 button?.addEventListener('click',()=>{
  if(completed||!started){api.replay()}
  else{manual=true;paused=!paused;sync()}
  if(!visible&&!paused)target.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
 });
 reduce.addEventListener('change',event=>{
  reduced=event.matches;
  api.reset();
 });
 draw();update();
 if('IntersectionObserver'in window){
  let onscreen=false;
  new IntersectionObserver(([e])=>{
    const ratio=e.intersectionRatio;
    const above=ratio>=threshold || e.intersectionRect.height>=(e.rootBounds?.height||innerHeight)*.64;
    if(!e.isIntersecting||ratio<.1){
      visible=false;
      if(!e.isIntersecting&&onscreen){
       onscreen=false;
       if(completed&&!manual&&!reduce.matches){completed=false;started=false;t=0;draw()}
      }
    }else if(above){visible=onscreen=true}
    sync();
  },{threshold:[0,.1,.2,.3,.4,threshold,.5,.6,.7,.8,.9,1],rootMargin:'-60px 0px -4% 0px'}).observe(target);
 }else{visible=true;paused=true;render(duration,true);sync()}
 return api;
};
})();
