(()=>{
'use strict';
const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const plan=window.moPlan,days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const progress=(t,start,len)=>Math.min(1,Math.max(0,(t-start)/len));
const ease=p=>1-(1-p)**3;
const txt=(s,v)=>{const el=typeof s==='string'?q(s):s;if(el.textContent!==v)el.textContent=v};
const show=(el,p,dist=12)=>{el.style.opacity=p;el.style.transform='translateY('+(1-p)*dist+'px)'};
function reveal(el){if(!reduced.matches)el.animate([{opacity:.1,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'})}
const scene=(target,mount,label,duration,render,threshold=.38)=>window.moScene({target:q(target),mount:q(mount),label,duration,threshold,slim:true,render(t,rest){render(rest?duration:t,rest)}});
const press=(s,i)=>all(s).forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)));
const color=b=>'--brand:'+b.color+';--paper:'+b.bg;
const thumb=b=>b.photos[0]?'<img src="'+b.photos[0]+'" alt="">':'<span class="small-b">B</span>';
const miniLogo=['✳','✤','△','☼','◩'];
const software='<span class="mini-ui"><i></i><b>Client review</b><span>Brand guide <em>Approved</em></span><span>Logo files <em>Shared</em></span><span>Home page <em>Approved</em></span></span>';
function art(b,i=0,headline=b.lines[i]){
 if(b.artwork?.[i])return '<span class="creative print-ad" style="'+color(b)+'"><img src="'+b.artwork[i]+'" alt="'+b.name+' · '+b.lines[i].replace('|',' ')+'" draggable="false"></span>';
 const pic=b.photos[i];
 const file=pic?'<img src="'+pic+'" alt="" draggable="false">':software;
 const [a,z]=headline.split('|');
 const price=b.key==='software'?'Free for 14 days':b.price+' '+b.label.toLowerCase();
 const brand='<span class="art-brand">'+miniLogo[plan.indexOf(b)]+' '+b.name+'</span>';
 let body='';
 if(i===0){
  if(b.key==='tidy') body=brand+'<span class="tidy-type">'+a+'<br><em>'+z+'</em></span>'+file+'<span class="tidy-price">First clean · $99 ↗</span>';
  if(b.key==='lawn')body=file+brand+'<span class="yard-line">'+a+'<br>'+z+'</span><span class="yard-price">$49 first mow ↗</span>';
  if(b.key==='air')body=brand+'<span class="air-price"><b>$79</b><span>One system.<br>One price.</span></span>'+file+'<span class="air-band">Get your tune-up. ↗</span>';
  if(b.key==='coffee')body=file+'<span class="bean-words">A better <em>morning.</em></span><span class="bean-foot">House Blend <b>$18 ↗</b></span>';
  if(b.key==='software')body=brand+'<span class="soft-type">Less chasing.<br>More doing.</span>'+file+'<span class="soft-deal">Try it free for 14 days →</span>';
 }else body=brand+file+'<span class="alt-line">'+a+'<br><em>'+z+'</em></span><span class="alt-foot">'+price+' ↗</span>';
 return '<span class="creative '+b.key+' design-'+i+'" style="'+color(b)+'">'+body+'</span>';
}
window.moArt=art;
function controls(){
 const info={chatgpt:'Check whether your ChatGPT workspace lets you add a custom MCP app and run its actions. A login alone doesn’t confirm access.',claude:'Check whether your Claude account lets you add a custom web connector and authorize its actions. Your team administrator may need to enable it.'};
 const fit=k=>{txt('#fittext',info[k]);press('[data-fit]',k==='claude'?1:0)};
 fit('chatgpt');
 all('dialog:not(#moCart)').forEach(d=>d.addEventListener('click',e=>{
  if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 }));
 const copyTimers=new WeakMap();
 async function copy(btn){
  const source=q('#'+btn.dataset.copy),old=copyTimers.get(btn),original=old?.html||btn.innerHTML;clearTimeout(old?.timer);
  let ok=false;
  try{await navigator.clipboard.writeText(source.innerText);ok=true}catch{
   const sel=getSelection(),r=document.createRange();r.selectNodeContents(source);sel.removeAllRanges();sel.addRange(r);
   try{ok=document.execCommand('copy')}catch{}if(ok)sel.removeAllRanges();
  }
  btn.textContent=ok?'Copied ✓':'Select and copy';
  copyTimers.set(btn,{html:original,timer:setTimeout(()=>btn.innerHTML=original,1800)});
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('button,a,[role="button"]');if(!el)return;const d=el.dataset;
  if(d.open||d.change!==undefined){e.preventDefault();const dialog=q('#'+(d.open||'change'));if(dialog?.showModal){dialog.showModal();dialog.scrollTop=0}}
  if(d.close!==undefined)el.closest('dialog').close();
  if(d.fit)fit(d.fit);
  if(d.copy)copy(el);
 });
}
document.addEventListener('DOMContentLoaded',()=>{
 controls();
 let index=plan.indexOf(window.moBrand),day=0,question=0;
 const order=[2,0,1,3,4];
 const b=()=>plan[index];
 q('.change-list').innerHTML=order.map(i=>'<button data-brand="'+i+'">'+thumb(plan[i])+'<span><strong>'+plan[i].tab+'</strong><small>'+(plan[i].fullName||plan[i].name)+'</small></span></button>').join('');
 const logo='<img src="assets/optimized/mo.webp" alt=""><span class="pupils"></span>';
 all('.mo-face').forEach(el=>el.innerHTML=logo);
 const briefPlayer=scene('.brief-stage','.cue-control','campaign brief',5300,t=>{
  q('.journey').style.setProperty('--progress',ease(progress(t,1770,2930)));
  all('.journey li').forEach((n,i)=>n.style.setProperty('--at',ease(progress(t,1630+840*i,480))));
 });
 
 const adPlayer=scene('.single-demo','.ad-control','ad example',4700,t=>{
  show(q('.single-art'),ease(progress(t,1600,780)),12);
 });
 function setAds(brand){
  const ad=window.moExamples[brand.key].ad;
  txt('#ads-title',ad.title.join(' '));txt('.ad-pitch .lead',ad.desc.join(' '));
  txt('.ad-inquiry p','“'+ad.inquiry+'”');
  txt('.single-ask',ad.ask);txt('.single-reply p',ad.why.join(' '));
  const im=q('.single-art'); im.src=ad.asset;im.alt=brand.name+' · '+ad.ask+' '+ad.why.join(' ');
 }
 q('.daystrip').innerHTML=days.map((d,i)=>'<button data-day="'+i+'">'+d+'</button>').join('');
 const dayTypes=['Monday’s tip','Tuesday’s meme','Wednesday’s question','Thursday’s video caption','Friday’s offer','Saturday’s post','Sunday’s post'];
 function selectDay(i,animate=true){
  day=i;const brand=b(),[hook,caption]=i===3?brand.clip:window.moWeeks[brand.key][i],
   photo=brand.key==='air'&&i===0?'assets/campaign/thumbs/filter-384.webp':brand.photos[[1,2,0,1,0,1,0][i]];
  press('.daystrip button',i);txt('#post-day',dayTypes[i]);txt('#post-head',hook);txt('#post-text',caption);
  const pic=q('.post-preview');pic.setAttribute('style',color(brand));
  pic.innerHTML=i===4?art(brand):'<div class="week-art post-'+i+'">'+(photo?'<img src="'+photo+'" alt="">':software)+'<b>'+hook+'</b><span>'+brand.name+'</span></div>';
  if(i===3)pic.querySelector('.week-art>b').insertAdjacentHTML('beforebegin','<span class="clip-tag">Your footage</span>');
  if(animate)reveal(q('.week-content'));
 }
 const weekPlayer=scene('.week-content','.week-control','week of posts',70000,(t,rest)=>{
  const i=rest?0:Math.min(6,Math.floor(t/10000));if(day!==i)selectDay(i);
 });
 q('[data-copy="post-text"]').addEventListener('click',()=>weekPlayer.cancel());
 window.addEventListener('cycleDay',e=>{weekPlayer.cancel();selectDay((day+7+e.detail)%7)});q('.daystrip').onclick=e=>{const el=e.target.closest('button');if(el){weekPlayer.cancel();selectDay(+el.dataset.day)}};
 const screen=q('.lpt-screen');
 function page(){
  const brand=b();q('.matched-ad').innerHTML=art(brand);
  q('#pages-chapter').style.setProperty('--lpt-brand',brand.color);
  txt('.lpt-name',brand.name);txt('.lpt-offer-title',brand.title);txt('.lpt-offer-description',brand.detail);txt('.lpt-cta',brand.cta);
  const prev=q('.lpt-site-photo'),pic=document.createElement(brand.photos[0]?'img':'div');pic.className=prev.className;
  if(brand.photos[0]){pic.loading="lazy";pic.src=brand.photos[0];pic.alt=''}else pic.innerHTML=software;
  prev.replaceWith(pic);
 }
 // Illustrate a detour through a generic homepage, then show the matched offer.
 const formLabel=document.createElement('span');
 formLabel.className='lpt-field';q('.lpt-form').prepend(formLabel);
 const comparisonRows=all('.dest-comparison tbody tr');
 let pageMode=-1;
 function destination(step,animate){
  if(step===pageMode)return;
  const reset=pageMode<0;
  pageMode=step;
  const brand=b(),store=brand.key==='coffee',app=brand.key==='software';
  const before=['Welcome to '+brand.name,'Learn about our story, our team and everything we do.','Learn more'];
  const after=[brand.title,brand.detail,brand.cta];
  const parts=['.lpt-offer-title','.lpt-offer-description','.lpt-cta'];
  const current=step?after:before;
  comparisonRows.forEach((row,i)=>{
   if(reset){
    txt(row.cells[1],before[i]);
    txt(row.cells[2],after[i]);
   }
   row.classList.toggle('ready',step>i);
   txt(parts[i],current[i]);
   if(animate && step===i+1){
    reveal(row.cells[2]);

   }
  });
  if(animate && step===1)parts.forEach(part=>reveal(q(part)));
  txt('.dest-stage',step?'On the phone · Mo’s page':'On the phone · Original page');
  q('.phone-stage').classList.toggle('is-generic',step===0);
  txt(formLabel,store?'Quantity     1 bag':app?'Your email':'Your ZIP code');
  formLabel.hidden=step===0;
  screen.setAttribute('role','img');
  screen.setAttribute('aria-label',current.join(' '));
 }
 const pagePlayer=scene('.dest-comparison','.dest-control','before and after',26000,(t,rest)=>{
   const v=ease(progress(t,80,750));
   q('.link-path').style.clipPath='inset(0 '+100*(1-v)+'% 0 0)';
   const dot=q('.link-path circle');dot.setAttribute('cx',String(5+84*ease((t%2500)/2500)));dot.style.opacity=t>7500?0:1;
   destination(t<6000?0:t<11000?1:t<17500?2:3,!rest);
 },.65);
 function reply(i){
  question=i;const brand=b(),questions=brand.replies;
  if(!q('.reply-switch button'))q('.reply-switch').innerHTML=questions.map((_,j)=>'<button data-question="'+j+'"></button>').join('');
  all('.reply-switch button').forEach((el,j)=>txt(el,questions[j][0]));press('.reply-switch button',i);
  txt('#sender','Jamie M.');txt('.avatar','JM');txt('.incoming',questions[i][1]);txt('#answer',questions[i][2]);
 }
 q('.reply-switch').onclick=e=>{const el=e.target.closest('button');if(el)reply(+el.dataset.question)};
 function apply(i,animate){
  index=i;const brand=b();window.moBrand=brand;
  txt('#faq-ad','Make a Facebook ad for '+brand.topic+'.');
  press('.change-list button',order.indexOf(i));
  const local=!['coffee','software'].includes(brand.key);
  const example=window.moExamples[brand.key];
  txt('#story-brow',example.brow);
  txt('#story-title',example.title.join(' '));txt('#story-example',example.desc.join(' '));
  q('.story-id').innerHTML=thumb(brand)+'<div><b></b><small></small></div>';
  txt('.story-id b',example.name);txt('.story-id small',example.sub);
  txt('#follow-up-chapter h2',local?'A customer texts mid-job. What do you say?':'What’s holding them back?');
  txt('#reply-caption','A quick answer can help someone decide. Paste their question into Mo, then check and send the reply.');
  txt('#week-ask','Mo, how can I promote '+brand.topic+' without posting the same thing every day?');
  txt('#week-reply',window.moWeekAdvice[brand.key]+' Here’s the full week for '+brand.name+'.');
  txt('.journey p',example.label);
  q('.journey ol').innerHTML=example.steps.map((step,n)=>'<li><span>'+('0'+(n+1))+'</span>'+step.join('<br>')+'</li>').join('');
  q('.closing-fan').innerHTML=[1,0,2].map(n=>'<div>'+art(brand,n)+'</div>').join('');
  q('.pass-recap').innerHTML=[3,1,0,4,5].map((n,k)=>'<div style="--i:'+(k-2)+';z-index:'+(4-Math.abs(k-2))+'">'+art(brand,n)+'</div>').join('');
  txt('#brief',example.ask.join(' '));txt('#insight',example.reply.join(' '));
  all('[data-name]').forEach(el=>txt(el,brand.name));
  all('.brand-toggle').forEach(el=>{el.innerHTML=thumb(brand)+brand.tab+'<span aria-hidden="true"></span>';el.setAttribute('aria-label','Change sample business. Current example is '+brand.tab)});
  setAds(brand,animate);selectDay(0,false);page();pageMode=-1;destination(reduced.matches?3:0,false);reply(brand.key==='air'?2:0);
  window.dispatchEvent(new CustomEvent('mo:brand',{detail:brand}));
  if(animate){
   for(const p of [briefPlayer,adPlayer,weekPlayer,pagePlayer]){
    p.replay();if(reduced.matches)p.finish();
   }
  }
 }
 apply(index,false);
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-brand]');if(!el)return;
  if(el.closest('dialog'))q('#change').close();
  apply(+el.dataset.brand,true);
 });
 const benefits=all('.benefit video');let active=false;
 window.moScene({target:q('.entitlements'),mount:q('.feature-tools'),label:'pass features',duration:6200,slim:true,
 change(on,t){active=on;if(!on)benefits.forEach(v=>v.pause())},
 render(t,rest){benefits.forEach((v,i)=>{
  if(rest||t<i*140){if(!v.paused)v.pause();if(v.currentTime)v.currentTime=0;return}
  if(t<300&&v.currentTime>1)v.currentTime=0;if(t<5250+i*140&&active&&v.paused&&!v.ended)v.play().catch(()=>{});
  if(t>=5250+i*140&&!v.paused)v.pause();
 })}});
 const credits=q('.credit-dots');credits.innerHTML='<i></i>'.repeat(14);
 scene('.credit-wrap','.credit-control','image credits',6800,t=>{
  let used=0;all('i',credits).forEach((v,i)=>{const done=i<10&&t>(i<6?490+i*240:3270+(i-6)*265);v.classList.toggle('spent',done);v.classList.toggle('variation',done&&i>=6);if(done)used++});
  txt('#remaining',(14-used)+' credits left');
 });
 const goalOptions=['Quote requests','Book visits','Sell online','Get signups'];let goal=1;
 q('.goals').innerHTML=goalOptions.map((v,i)=>'<button data-goal="'+i+'">'+v+'</button>').join('');
 const prompt=()=>{
  const val=s=>q(s).value.trim()||q(s).placeholder.replace(/^./,c=>c.toLowerCase());
  press('.goals button',goal);
  const intent=['get more quote requests','book appointments','make more online sales','get more signups'][goal];
  txt('#prompt-text','Mo, help me '+intent+'. I’m offering '+val('#svc')+' to '+val('#place')+'. Ask me for any missing details first. Then make one Facebook ad with an image, a short caption and a clear next step.');
 };
 prompt();
 all('.starter input').forEach(n=>n.addEventListener('input',prompt));
 q('.goals').onclick=e=>{const btn=e.target.closest('button');if(btn){goal=+btn.dataset.goal;prompt()}};
 function setClose(brand){
  const [title,ask,loc,choices,services,defaultGoal]=brand.close;
  txt('#close-line','What should your first ad say?');txt('#close-ask',ask);
  q('.offer-options').innerHTML=choices.map((v,i)=>'<button data-preset="'+i+'">'+v+'</button>').join('')+'<button data-preset="3">My own</button>';
  q('#svc').placeholder=services[0];q('#place').placeholder=loc;
  if(q('#svc').dataset.auto==='true')q('#svc').value='';
  if(!q('#svc').value&&!q('#place').value)goal=defaultGoal;
  press('.offer-options button',q('#svc').value?3:0);
  prompt();
 }
 setClose(b());window.addEventListener('mo:brand',e=>setClose(e.detail));
 q('#svc').addEventListener('input',()=>{q('#svc').dataset.auto='false';press('.offer-options button',3)});
 q('.offer-options').addEventListener('click',e=>{
  const el=e.target.closest('[data-preset]');if(!el)return;
  const i=+el.dataset.preset,field=q('#svc');
  press('.offer-options button',i);
  field.value=b().close[4][i]||'';field.placeholder=i===3?'[your offer]':b().close[4][0];field.dataset.auto='true';
  goal=b().key==='software'&&i===2?2:b().close[5];
  prompt();if(i===3)field.focus();
 });
 if(!reduced.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting || entry.intersectionRatio<.38)continue;
    observer.unobserve(entry.target);
    entry.target.classList.remove('is-stacked');
   }
  },{threshold:.38,rootMargin:'-60px 0px -4% 0px'});
  for(const target of [q('.pass-recap'),q('.setup-steps')]){
   target.classList.add('is-stacked');
   observer.observe(target);
  }
 }
 scene('.closing-fan','.close-control','campaign recap',3300,t=>{
  const p=ease(progress(t,120,1040));q('.closing-fan').style.setProperty('--spread',p);
 });
});
})();
