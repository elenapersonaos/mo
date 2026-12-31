(()=>{
'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('#feeds');
 if(!root)return;
 const paths={
  home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6',
  like:'M7 10v11H3V10h4l4-7q4-1 2 7h6q3 0 2 3l-2 7H7',
  heart:'M12 21S2 15 2 8.5C2 3 9 1 12 7c3-6 10-4 10 1.5C22 15 12 21 12 21Z',
  bubble:'M3 20l1-5a9 9 0 1 1 5 5Z',
  send:'M2 3l8 10 4 9L22 3ZM10 13 22 3',
  plus:'M3 3h18v18H3ZM7 12h10M12 7v10',
  save:'M5 3h14v18l-7-5-7 5Z',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3a8 6 0 0 1 16 0v3Z',
  film:'M3 4h18v16H3ZM3 9h18M7 4l3 5m4-5 3 5M10 12l4 2.5-4 2.5Z'
 };
 const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
 const feeds=[
  [['Bloom Studio','First tulips of the season.','assets/optimized/tulips.webp'],['Valley Golf Club','A perfect morning for nine.','assets/optimized/golf.webp']],
  [['backyard.bbq','Dinner is almost ready.','assets/optimized/grill.webp'],['sunday.studio','A sunny spot to read.','assets/optimized/living-room.webp'],['the.workshop','A project for the weekend.','assets/optimized/tools.webp']]
 ];
 // Each pair shows the same offer through two different customer needs.
 const versions={
  air:{
   request:"“Mo, help me fill Thursday’s openings with $79 tune-ups.”",
   answers:["$79 for one system", "Written findings", "A warmer home", "Temecula Valley", "No plan required", "AC or heater"],
   sale:'bring in jobs',
   pairs:[
    [[0,'How much will it cost?'],[4,'Do I have to join a plan?']],
    [[1,'What’s included?'],[3,'Do they serve my area?']],
    [[2,'I want a warmer home.'],[5,'Can they check my AC instead?']]
   ]
  },
  tidy:{
   request:"“Mo, help me book two $99 first cleans this week.”",
   answers:["Free up Saturday", "$99 first clean", "Help with pet hair", "Kitchen + two baths", "Guest-ready rooms", "We’ll mop for you"],
   sale:'bring in bookings',
   pairs:[
    [[0,'I want my Saturday back.'],[1,'How much is the first visit?']],
    [[3,'Which rooms do they clean?'],[4,'Can I get ready for guests?']],
    [[2,'Pet hair again?'],[5,'Can I skip the mopping?']]
   ]
  },
  lawn:{
   request:"“Mo, help me fill Thursday’s route with $49 first mows.”",
   answers:["Tackle tall grass", "$49 first mow", "Cleanup included", "Check our route", "Get weekends back", "Edging included"],
   sale:'bring in jobs',
   pairs:[
    [[1,'How much for a first mow?'],[2,'Will they clean up too?']],
    [[3,'Are they on my street?'],[4,'I want my weekend back.']],
    [[0,'My grass is getting tall.'],[5,'Will they edge the walk?']]
   ]
  },
  coffee:{
   request:"“Mo, help me sell our $18 House Blend.”",
   answers:["Fresh morning brew", "House Blend", "Cocoa and caramel", "Whole beans", "$18 a bag", "Brew your way"],
   sale:'sell coffee',
   pairs:[
    [[4,'How much per bag?'],[2,'What does it taste like?']],
    [[3,'Can I grind it myself?'],[0,'I need a better morning brew.']],
    [[1,'What’s worth waking up for?'],[5,'Can I use a French press?']]
   ]
  },
  software:{
   request:"“Mo, help me get signups for our free 14-day trial.”",
   answers:["Less chasing", "One current file", "Client approvals", "One shared link", "14 days free", "Feedback in one place"],
   sale:'bring in customers',
   pairs:[
    [[1,'Which file is the latest?'],[2,'Can clients approve it?']],
    [[3,'Can I send just one link?'],[4,'Can I try it for free?']],
    [[0,'I’m tired of chasing clients.'],[5,'Where’s all the feedback?']]
   ]
  }
 };
 const lanes=Array.from(root.querySelectorAll('.ff-lane'));
 const tracks=lanes.map((lane,i)=>{
  const phone=lane.querySelector('.ff-device');
  const row=(name,pic,sub)=>'<div class="ff-account"><span class="ff-avatar">'+(pic?'<img alt="" src="'+pic+'">':'')+'</span><strong>'+name+'<small>'+sub+'</small></strong><b>•••</b></div>';
  const actions=i?'<div class="ff-actions">'+icon('heart')+icon('bubble')+icon('send')+icon('save')+'</div>':'<div class="ff-actions">'+icon('like')+'Like '+icon('bubble')+'Comment '+icon('send')+'Share</div>';
  const photo=([name,caption,pic])=>'<div class="ff-post">'+row(name,pic,i?'Following':'2h · Friends')+(!i?'<div class="ff-caption">'+caption+'</div>':'')+'<img class="ff-photo" src="'+pic+'" alt="" loading="lazy">'+actions+(i?'<div class="ff-caption"><b>'+name+'</b> '+caption+'</div>':'')+'</div>';
  const sponsor=row('',null,'Sponsored');
  const ad='<div class="ff-final">'+sponsor+'<div class="ff-art"></div><div class="ff-click"></div>'+actions+'</div>';
  const stories=i?'<div class="ff-stories">'+feeds[i].concat(feeds[0].slice(-1)).map(f=>'<span><img loading="lazy" decoding="async" src="'+f[2]+'" alt=""></span>').join('')+'</div>':'<div class="ff-menu">'+['home','film','person','bubble'].map(icon).join('')+'</div>';
  phone.innerHTML='<div class="ff-glass"><div class="ff-status">9:41<i></i><svg viewBox="0 0 42 12" fill="currentColor"><path d="M0 10V7h2v3zm3 0V5h2v5zm3 0V3h2v7zm3 0V1h2v9zM14 4q6-6 12 0l-6 7Z"/><rect x="29" y="2" width="11" height="8" rx="2"/><path d="M41 4h1v4h-1z"/></svg></div>'+
   '<div class="ff-bar"><strong>'+(i?'Instagram':'facebook')+'</strong>'+icon(i?'heart':'search')+icon(i?'send':'bubble')+'</div>'+stories+
   '<div class="ff-window"><div class="ff-roll">'+photo(feeds[i][0])+ad+'</div></div>'+
   '<div class="ff-foot">'+['home','search','plus','film','person'].map(icon).join('')+'</div><div class="ff-base"></div></div>';
  return phone.querySelector('.ff-roll');
 });
 const duo=root.querySelector('.ff-duo'),more=root.querySelector('.ff-more');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const glide=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(10+x*(-15+6*x))};
 const stay=5000,slide=1900,stagger=320;
 let player,brand,pairs,phase=-1;
 // Use a short, finite sequence. At rest both ads and the reason for each stay visible.
 const renderPair=(row,example)=>{
  const avatar=row.querySelector('.ff-avatar');
  const handle=row.closest('.ff-lane')===lanes[0]?brand.name:brand.name.replaceAll(' ','').toLowerCase();
  avatar.textContent=brand.name[0];
  const name=row.querySelector('.ff-account strong');
  name.replaceChildren(document.createTextNode(handle),name.querySelector('small'));
  row.querySelector('.ff-art').innerHTML=window.moArt(brand,example[0]);
  row.querySelector('.ff-click').innerHTML=brand.cta+' <b>›</b>';
 };
 const answers=lanes.map(l=>l.querySelector('.ff-answer'));
 const questions=lanes.map(l=>l.querySelector('.ff-note'));
 const slots=tracks.map(track=>track.querySelector('.ff-final'));
 function setPair(idx){
  if(phase===idx)return;
  phase=idx;
  const sample=window.moExamples[brand.key].feed;
  root.querySelector('.ff-payoff strong').textContent=idx?sample.keep:sample.why[0];
  root.querySelector('.ff-payoff p span').textContent=(idx?sample.extra:sample.why.slice(1)).join(' ');

  slots.forEach((slot,i)=>renderPair(slot,pairs[idx][i]));
  const lines=pairs[idx].map(([ad,thought])=>thought+' '+versions[brand.key].answers[ad]+'. '+brand.lines[ad].replace('|',' '));
  duo.setAttribute('aria-label',brand.name+' sample ads. '+lines.join(' '));
 }
 function draw(idx,elapsed){
  setPair(idx);
  lanes.forEach((_,i)=>{
   const p=glide((elapsed-stagger*i)/slide);
   const thought='“'+pairs[idx][i][1]+'”';
   if(questions[i].textContent!==thought)questions[i].textContent=thought;
   const answer=versions[brand.key].answers[pairs[idx][i][0]];
   if(answers[i].textContent!==answer)answers[i].textContent=answer;
   const opacity=p;
   answers[i].style.opacity=questions[i].style.opacity=opacity;
   questions[i].style.transform='translateY('+(7*(1-opacity))+'px)';
   tracks[i].style.transform='translate3d(0,'+(-50*p)+'%,0)';
  });
 }
 function choose(b){
  const cfg=versions[b.key];if(!cfg)return;
  brand=b;pairs=cfg.pairs;phase=-1;
  root.dataset.example=b.key;
  duo.style.setProperty('--ff-paper',b.bg);
  duo.style.setProperty('--ff-ink',b.color);
  const copy=window.moExamples[b.key].feed;
  root.querySelector('.deck').textContent=copy.desc.join(' ');
  root.querySelector('#ff-title').textContent=copy.title.join(' ');
  if(player){player.replay();if(reduced.matches)player.finish()}
 }
 choose(window.moBrand);
 window.addEventListener('mo:brand',e=>choose(e.detail));
 // Animate the entrance once. Readers choose when to change the pair.
 player=window.moScene({target:duo,mount:root.querySelector('.ff-controls'),label:'two sample feeds',// Animate the feed entrance once. Let the reader choose when to change the pair.
  duration:4000,threshold:.48,slim:true,
  render(ms,rest){draw(0,rest?stay:ms-650)}
 });
 more.addEventListener('click',()=>{
  player.cancel();
  draw((phase+1)%pairs.length,stay);
  if(!reduced.matches)lanes.forEach((lane,i)=>{
   const item=lane.querySelector('.ff-window');
   item.animate([{opacity:.45,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*55,easing:'cubic-bezier(.22,1,.36,1)'});
  });
 });
});
})();
