// A single campaign supplies every chapter. Only onscreen scenes advance.
(()=>{
 'use strict';
 document.addEventListener('DOMContentLoaded',()=>{
  const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const active=(sel,i)=>all(sel).forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  const rise=(node,distance=10)=>{if(!reduced.matches)node.animate([
   {transform:'translateY('+distance+'px)',opacity:.3},{transform:'none',opacity:1}],{duration:440,easing:'cubic-bezier(.22,1,.36,1)'})};
  const make=(sel,mount,label,duration,render)=>window.moScene({target:q(sel),mount:q(mount),slim:true,label,duration,render(t,rest){render(rest?duration:t)}});
  const examples={
   air:{
    ask:'Mo, help Canyon Air fill two Thursday openings. It’s $79 for one heater or AC. No plan needed.',
    ad:'Canyon Air has two spots Thursday. One heater or AC checked for $79. No plan required.',
    reply:'I can check Thursday for your $79 visit. Would morning or afternoon work better?',
    formAsk:'Mo, what should my form ask someone who wants a tune-up?',
    form:'What’s your ZIP code? Which system needs a check, your AC or heater? What day works for you?',
    setup:'Mo, make a Facebook ad for Canyon Air’s $79 tune-up. Show that no plan is required.'
   },
   tidy:{
    ask:'Mo, help me book two $99 first cleans. Each covers a kitchen and two bathrooms.',
    ad:'Take back Saturday. We’ll clean one kitchen and two bathrooms for $99 on your first visit.',
    reply:'The $99 covers one kitchen and two bathrooms. Which other rooms would you like us to quote?',
    formAsk:'Mo, what should I ask before quoting a first clean?',
    form:'Your $99 visit covers one kitchen and two bathrooms. Which other rooms should we quote?',
    setup:'Mo, make ads for our $99 first clean. Try showing a spotless kitchen and a family enjoying Saturday off.'
   },
   lawn:{
    ask:'Mo, help me add homes to my route. Our first mow is $49 with edging and cleanup.',
    ad:'Spend Saturday off the mower. Your first $49 cut includes edging and cleanup.',
    reply:'Yes, we clean up the clippings as part of your $49 mow. What’s your ZIP code?',
    formAsk:'Mo, help me find out if a new lawn is on my route.',
    form:'What’s your ZIP code and nearest cross street? We’ll check our mowing route.',
    setup:'Mo, make ads for our $49 first mow. Try the price, the clean edges and the time people get back.'
   },
   coffee:{
    ask:'Mo, introduce our $18 House Blend to people who brew whole bean coffee at home.',
    ad:'Cocoa and caramel in your morning cup. Try a 12 oz bag of House Blend for $18.',
    reply:'House Blend comes as whole beans in a 12 oz bag for $18. How do you brew at home?',
    formAsk:'Mo, invite shoppers to ask about House Blend before they order.',
    form:'Not sure whether whole beans suit your setup? Tell us how you make coffee at home.',
    setup:'Mo, make ads for our $18 House Blend. Try the morning ritual and the cocoa and caramel flavors.'
   },
   software:{
    ask:'Mo, show freelancers how to try Briefly on one client project free for 14 days.',
    ad:'Which file did they approve? Share one link and find out. Try Briefly free for 14 days.',
    reply:'You have 14 days to try Briefly free. What’s the first project you want to share?',
    formAsk:'Mo, how can I invite questions about the free trial?',
    form:'What do you want to try with your first client? Ask us about the 14-day trial.',
    setup:'Mo, make ads for our 14-day free trial. Show how freelancers can find files and get approvals faster.'
   }
  };
  const outputs=b=>{
   const sample=examples[b.key];
   return [[b.title,b.detail],['A social ad for '+b.name,sample.ad],['Mo’s reply to Jamie',sample.reply]];
  };
  let eraText=outputs(window.moBrand);
  let era=-1;
  function setEra(i){
   if(era===i)return;
   era=i;active('[data-era]',i);
   q('#era-copy strong').textContent=eraText[i][0];
   q('#era-copy span').textContent=eraText[i][1];
   rise(q('#era-copy'),5);
  }
  const eraPlayer=make('.era-track','.era-control','marketing timeline',27000,t=>setEra(t<9000?0:t<18000?1:2));
  all('[data-era]').forEach((el,i)=>el.onclick=()=>{eraPlayer.cancel();setEra(i)});
  // Reuse the agent illustrations, including their individual eye placements.
  all('[data-specialist]').forEach(img=>{
   const role=img.dataset.specialist;
   if(!role)return;
   const figure=document.createElement('span');
   figure.className='role-'+role;
   figure.append(q('[data-agent="'+role+'"] .body-shape').cloneNode(true));
   img.replaceWith(figure);
  });
  function campaign(b){
   const sample=examples[b.key];
   q('#flow-ask').textContent=sample.formAsk;
   q('#flow-draft p').textContent=sample.form;
   all('.era-pic').forEach(el=>{
    el.style.backgroundColor=b.bg;el.style.backgroundImage=b.photos[0]?'url("'+b.photos[0]+'")':'none';
    el.textContent=b.photos[0]?'':'Briefly';
   });
   q('.era-browser small').textContent=b.cta;
   q('.era-phone small').textContent=b.price;
   q('#era-ask').textContent=sample.ask;
   eraText=outputs(b);
   const previous=era;
   era=-1;
   setEra(previous<0?0:previous);
   q('#setup-brief').textContent=sample.setup;
   q('.setup-art').innerHTML=[2,0,1].map(i=>'<div>'+window.moArt(b,i)+'</div>').join('');
  }
  campaign(window.moBrand);
  window.addEventListener('mo:brand',e=>{
   campaign(e.detail);
   if(!reduced.matches){eraPlayer.replay()}
  });
 });
})();
