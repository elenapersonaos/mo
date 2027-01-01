// All timelines use the shared viewport-aware clock. The ads stay local to this demo.
window.moAdStudio = function (root) {
  'use strict';
  const one = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const formats = all('[data-format]');
  const deck = one('.poster-deck');
  const length = 6000, spotLength = 4000;
  const video = one('#summer-spots');
  const styles = all('[data-spot]');
  const reelLength = styles.length*spotLength;
  // Follow the visible tabs so autoplay includes every available format.
  const tour = formats.map(button=>button.dataset.format);
  const durations = {video:reelLength,spot:spotLength};
  const durationFor = key=>durations[key]??length;
  const tourLength = tour.reduce((total,key)=>total+durationFor(key),0);
  const curves = 'cubic-bezier(.22,1,.36,1)';
  const settle = 'cubic-bezier(.4,0,.2,1)';
  let mode='tour', active='', clip=-1, selectedClip=0, running=false;
  const tracks = [];

  // These animations are sampled, never independently played. Pause, replay,
  // switching examples and reduced motion therefore all use the same end frames.
  function track(node, delay, duration, frames, easing=curves) {
    const animation = node.animate(frames, {delay, duration, fill:'both', easing});
    animation.pause();
    tracks.push(animation);
  }
  function enter(node, at, from='translateY(10px)', duration=500) {
    track(node,at,duration,[{opacity:0,transform:from},{opacity:1,transform:'none'}]);
  }
  function draw(node, at) {
    node.setAttribute('pathLength','1');
    track(node, at, 500, {strokeDasharray:['1','1'],strokeDashoffset:['1','0']});
  }
  function createPoster() {
    const poster=one('.poster-main');
    const part=selector=>poster.querySelector(selector);
    const title=part('.summer-title');
    if(!part('.studio-outline')){
      const frame=document.createElement('span');
      frame.className='studio-outline';
      title.append(frame);
    }
    track(part('.summer-photo'),0,750,[
      {clipPath:'inset(0 0 92% 0)',opacity:.55},
      {clipPath:'inset(0 0 0% 0)',opacity:1}
    ],settle);
    enter(part('.summer-logo'),600,'translateY(5px)');
    // The agent frames the headline, draws its underline, then places the offer.
    track(one('.studio-cursor'),0,4000,[
      [0,63,58,0],[.17,63,58,0],[.27,9,20,1],[.44,39,45,1],
      [.57,44,49,1],[.7,23,69,1],[.82,33,87,1],[.9,45,95,0],[1,45,95,0]
    ].map(([offset,x,y,opacity])=>({offset,opacity,transform:`translate(${x}%,${y}%)`,easing:settle})), 'linear');
    track(part('.studio-outline'),950,1450,[
      {opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none',offset:.2},
      {opacity:1,transform:'none',offset:.84},{opacity:0,transform:'none'}
    ],'linear');
    [...title.querySelectorAll('b,em')].forEach((line,i)=>{
      track(line,1150+i*350,500,[
        {clipPath:'inset(-20% 102% -20% -15%)',transform:'translateY(8%)'},
        {clipPath:'inset(-20% -16% -20% -15%)',transform:'none'}
      ]);
    });
    draw(part('.summer-title path'),1900);
    enter(part('.summer-seal'),2500,'rotate(12deg) scale(.6)');
    enter(part('.summer-book'),3000);
    for(const [i,card] of [one('.poster-left'),one('.poster-right')].entries()){
      enter(card,3500+i*100,`translateX(${i?'-':''}42%) rotate(${i?'-':''}9deg)`,750);
    }
  }
  function videoSpot(){
    enter(one('.spot-copy b'),100,'translateY(6px)');
    enter(one('.spot-copy span'),1100,'translateY(6px)');
    track(one('.spot-progress'),0,spotLength,{transform:['scaleX(0)','scaleX(1)']},'linear');
  }
  function slideshow(){
    const slides=all('.summer-slides>div');
    const dots=all('.slide-dots i');
    slides.forEach((slide,i)=>{
      const at=i*1850;
      if(i)track(slide,at-250,550,{clipPath:['inset(0 0 0 100%)','inset(0 0 0 0%)']},settle);
      enter(slide.querySelector('.summer-title'),at+100,'translateX(8%)');
      enter(slide.querySelector('.summer-seal'),at+450,'scale(.8)');
      track(dots[i],0,length,[0,1,2].flatMap(n=>[n*1850,n*1850+1500].map(t=>({
        offset:t/length,opacity:n===i?1:.2,transform:n===i?'scale(1.3)':'none'
      }))),'linear');
    });
  }
  function search(){
    const query=one('.sample-query span');
    track(query,250,1400,{clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)']},
      'steps('+query.textContent.length+',end)');
    enter(one('.sample-search'),1750);
    enter(one('.sample-search strong'),2100);
    enter(one('.sample-search p'),2350);
  }
  function launch(){
    all('.launch-stack>div').forEach((card,i)=>enter(card,100+i*150,'translateY(12%) scale(.92)'));
    all('.ad-launch dl div').forEach((row,i)=>{
      enter(row,650+750*i,'translateX(12px)');
      draw(row.querySelector('path'),1050+750*i);
    });
    all('[data-ad-panel="launch"] .plan-icon').forEach((logo,i)=>enter(logo,3000+100*i,'scale(.65)'));
    enter(one('.live-stamp'),3450,'translateY(8px) scale(.9)');
    enter(one('[data-ad-panel="launch"] .ad-advice'),3800);
  }
  function optimize(){
    all('.ad-performance tbody tr').forEach((row,i)=>{
      enter(row,150*i);
      track(row.querySelector('.booking-meter i'),550+i*150,1250,{transform:['scaleX(0)','scaleX(1)']},settle);
      enter(row.querySelector('td:last-child'),1800+i*150,'translateY(6px)');
    });
    track(one('.ad-winner'),2550,600,[
      {backgroundColor:'#fff',color:'#17181a'},{backgroundColor:'#dcf9e9',color:'#076339'}
    ]);
    track(one('.ad-winner .booking-meter i'),2550,600,{backgroundColor:['#5a9bff','#09aa6b']});
    track(one('.ad-performance tbody tr:last-child th>span'),3000,500,{opacity:[1,.68]});
    enter(one('[data-ad-panel="optimize"] .ad-advice'),3250);
  }
  const scenes={image:createPoster,video:videoSpot,slideshow,search,launch,optimize};
  // Only Create cycles. A manual choice stays selected until the visitor
  // chooses another format or returns to Create.
  function compose(key){
    for(const track of tracks)track.cancel();
    tracks.length=0;
    video.pause();
    clip=-1;
    active=key;
    const option=formats.find(button=>button.dataset.format===key);
    if(option){
      for(const button of formats)button.setAttribute('aria-pressed',String(button===option));
      for(const panel of all('[data-format-panel]'))panel.hidden=panel.dataset.formatPanel!==key;
      one('.format-name').textContent=option.textContent;
    }
    scenes[key]();
  }
  // The source is a single, silent reel. Seek only at cuts, on replay or
  // after buffering. If inline autoplay is blocked, sample frames instead.
  function startVideo(){
    video.muted=true;
    video.play().catch(()=>{ /* The clock can still step through the local clip. */ });
  }
  function showClip(time,reduced){
    const i=Math.min(styles.length-1,Math.floor(time/spotLength));
    const elapsed=time-i*spotLength;
    const second=(i*spotLength+Math.min(elapsed,spotLength-60))/1000;
    if(i!==clip){
      clip=i;
      styles.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      one('.spot-copy b').textContent=['Feeling the heat?','Hot house?','Need a cool-down?'][i];
      video.poster=styles[i].querySelector('img').src;
      video.currentTime=second;
      if(running&&!reduced&&video.paused)startVideo();
    }else if(mode==='spot'&&elapsed>=spotLength-60){
      // Keep a single-style preview on its own last frame at the cut.
      video.pause();
      if(!video.seeking&&Math.abs(video.currentTime-second)>.01)video.currentTime=second;
    }else if(!video.seeking&&Math.abs(video.currentTime-second)>(video.paused ? .06 : .22)){
      video.currentTime=second;
    }
    return elapsed;
  }
  const clock=window.moScene({
    target:root, mount:one('.studio-control'), label:'sample ad', slim:true,
    duration:tourLength, loop:true, threshold:.5,
    change(on){
      running=on;
      if(on&&active==='video')startVideo();
      else video.pause();
    },
    render(time,reduced){
      let key=mode, local=time;
      if(mode==='tour'){
        for(const format of tour){
          key=format;
          const duration=durationFor(key);
          if(local<duration)break;
          local-=duration;
        }
      }
      if(key==='spot'){key='video';local+=selectedClip*spotLength}
      if(key!==active)compose(key);
      if(key==='video'){
        const end=mode==='spot'?(selectedClip+1)*spotLength:reelLength;
        local=showClip(reduced?selectedClip*spotLength+3350:Math.min(local,end-1),reduced);
      }
      for(const track of tracks)track.currentTime=reduced?length:local;
    }
  });
  function restart(key){
    active='';
    mode=key;
    clock.reset({duration:key==='tour'?tourLength:durationFor(key),loop:key==='tour'});
  }
  for(const button of formats)button.addEventListener('click',()=>{
    selectedClip=0;
    restart(button.dataset.format);
  });
  styles.forEach((button,i)=>button.addEventListener('click',()=>{
    selectedClip=i;
    restart('spot');
  }));
  function turn(direction){
    // Move the existing master artwork, keeping all controls and their focus in place.
    const cards=[...deck.children];
    const artwork=cards.map(card=>card.firstElementChild);
    cards.forEach((card,i)=>card.append(artwork[(i+direction+cards.length)%cards.length]));
    restart('image');
  }
  one('.poster-prev').addEventListener('click',()=>turn(-1));
  one('.poster-next').addEventListener('click',()=>turn(1));
  return selected=>restart(selected==='create'?'tour':selected);
};
