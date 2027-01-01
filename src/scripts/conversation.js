// Prerecorded example scripts. No chat requests or account credentials are used.
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const list = (s, root = document) => Array.from(root.querySelectorAll(s));
  const compactNames = {mo:'Mo',ads:'Ads',social:'Social',pages:'Pages',google:'Google',followup:'Replies',data:'Data',competitors:'Rivals'};
  const jobs = {mo:'Chief Marketing Officer',ads:'Image ads',social:'Social posts',pages:'Landing page',google:'Google search',followup:'Follow-up',data:'Ad results',competitors:'Competitors'};
  // Each brief supplies the owner's opening, the calendar, and the decisions behind the drafts.
  const plans = {
    air: {
      request:'Mo, can you plan this month’s marketing for Canyon Air in Temecula?',
      ask:'What do you want this month? More in-person visits, leads you can call, email or text, or scheduled appointments?',
      details:'Appointments. We have two spots every Thursday. A tune-up is $79 for one AC or heater. No membership.',
      advice:'I’ll coordinate all seven agents to help fill those eight openings. Here’s what each one will do.',
      title:'Book eight Thursday tune-ups',
      steps:['Test three $79 ads in Temecula.', 'Build a landing page for Thursday tune-ups.', 'Help locals find the tune-up page.', 'Turn texts into appointment requests.', 'Share a joke about the AC.', 'Compare membership requirements.', 'Count bookings and fill the gaps.'],
      ad:['What ads will you run for Thursday?', 'Let’s test three ideas on Facebook. What do callers usually ask first?', 'They want the price before they’ll even pick a day.', 'We’ll test three angles. One ad leads with $79, one with a warm home and one with what’s included. Here’s the first.'],
      adIdeas:[
        {key:'price', note:'I’d try the $79 headline with the warm home photo next.'},
        {key:'comfort', note:'I’d run this one again. It got the most bookings on the same budget.'},
        {key:'details', note:'I’d save the checklist for the booking page and keep the ad simple.'}
      ],
      caption:'Two tune-up spots open this Thursday in Temecula. Canyon Air checks one AC or heater for $79. No membership required. Request a time below.',
      page:'Let them pick a Thursday without signing up for a service plan.',
      action:'Request a Thursday tune-up',
      google:'Can people find that page if they search for AC service instead of seeing my ad?',
      reply:'A homeowner texted us about Thursday. How will you follow up?',
      social:'We still have next Thursday to fill. What could neighbors share besides another $79 ad?',
      joke:'Dad can hear a window open from two floors away when the AC is on.',
      post:'Here’s a post for Canyon Air. We’ll add a link to Thursday’s openings in the caption.',
      compare:'Even after seeing the price, people ask if they have to join a service plan.',
      test:'Come home to a warm house. $79 tune-ups this Thursday.',
      goal:8, target:'tune-ups'
    },
  };

  const assigned = ['ads','pages','google','followup','social','competitors','data'];
  const taskNames = ['Ads','Landing page','Google','Customer replies','Social media','Competitors','Ad results'];
  const weeks = [1,1,2,2,3,3,4];
  // Use the same ad order, artwork and results as the Data agent.
  function adPanels(brand, selected) {
    const {ids, counts, spend} = brand.adResults;
    return plans[brand.key].adIdeas.map(({key,note},i)=>{
      const bookings=counts[i];
      return `<div data-ad-panel="${key}"${key===selected?'':' hidden'}>
        <div class="ad-comparison">
          ${window.moArt(brand,ids[i])}
          <div class="ad-numbers">
            <b>Ad ${i+1} · <span>${key}</span></b>
            <strong>${bookings} booking${bookings===1?'':'s'}</strong>
            <dl>
              <div><dt>Ad spend</dt><dd>$${spend}</dd></div>
              <div><dt>Per booking</dt><dd>$${spend/bookings}</dd></div>
            </dl>
          </div>
        </div>
        <p class="ad-advice"><span class="guide-icon" role="img" aria-label="Mo" data-portrait="mo"></span>“${note}”</p>
      </div>`;
    }).join('');
  }
  function taskCard(plan,key) {
    const i=assigned.indexOf(key);
    return `<button type="button" data-plan-agent="${key}">
        <span class="guide-icon" aria-hidden="true"></span>
        <span class="task-copy"><b>Week ${weeks[i]} · ${taskNames[i]}</b><span>${plan.steps[i]}</span></span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
      </button>`;
  }
  function planner(plan) {
    const tasks=assigned.map(key=>taskCard(plan,key)).join('');
    return {
      lines:[plan.request,plan.ask,plan.details,plan.advice],
      result:`<div class="chat-plan"><div class="plan-title"><small>Mo’s four-week plan · Choose where to start</small><strong>${plan.title}</strong></div>
        <div class="plan-tasks" role="group" aria-label="Choose a task to see the conversation">${tasks}</div></div>`
    };
  }

  function example(key, brand) {
    const plan=plans[brand.key];
    const chat = (request, question, details, answer, result) =>
      ({lines:[request,question,details,answer], result});
    switch(key) {
      case 'mo':
        return planner(plan);
      case 'ads':
        return chat(...plan.ad,
          `<figure class="chat-ad"><img src="${brand.ad}" width="384" height="480" alt="${brand.name} · ${brand.title}"><figcaption>${plan.caption}</figcaption></figure>`);
      case 'social':
        return chat(plan.social,
          'What’s an inside joke your customers would get?', plan.joke,
          plan.post,
          '<div class="chat-meme">'+window.moMeme(brand)+'</div>');
      case 'pages':
        return chat('Where should all three ads send people?',
          'I’ll build one page for all three. What should homeowners be able to do there?', plan.page,
          'Here’s the page we’ll link to from each ad. The price and booking button are right up top.',
          `<div class="chat-page" style="--color:${brand.color};--paper:${brand.bg}">
            ${brand.photos[0]?'<img src="'+brand.photos[0]+'" alt="">':''}
            <div><small>${brand.name}</small><strong>${brand.title}</strong><p>${brand.detail}</p><b>${plan.action} ↗</b></div></div>`);
      case 'google':
        return chat(plan.google,
          'What would they search for before they know your name?', '“'+brand.search.query+'”',
          'I’ll update the page title and description. Here’s how Canyon Air could appear in local search results.',
          `<div class="chat-search"><span><i style="background:${brand.color}">${brand.name[0]}</i>${brand.name}</span><strong>${brand.search.title}</strong><p>${brand.search.offer}</p></div>`);
      case 'followup': {
        const [question,reply] = brand.reply;
        return chat(plan.reply,
          'Sure. What did they ask?', '“'+question+'”',
          'I’ll check their service area and ask what time works before we book the visit.',
          `<div class="chat-sms"><small>Draft reply</small><p>${reply}</p></div>`);
      }
      case 'data': {
        const results = brand.adResults;
        const units = results.plural || 'bookings';
        const amounts = results.counts;
        const best = amounts.indexOf(Math.max(...amounts));
        const comparison = amounts.map((n,i)=>
          `<div class="chat-stat${i===best?' best':''}">${window.moArt(brand,results.ids[i])}<span>Ad ${i+1}<strong>$${results.spend/n}</strong></span></div>`).join('');
        const total=amounts.reduce((sum,n)=>sum+n,0);
        const gap=plan.goal-total;
        return chat('It’s week four. Which ad should we run again?',
          'How much did you spend on each ad, and how many '+units+' came from each?',
          `$${results.spend} each. Ad 1 brought in ${amounts[0]} ${units}, Ad 2 brought in ${amounts[1]} and Ad 3 brought in ${amounts[2]}.`,
          `You’re at ${total} of ${plan.goal} ${plan.target}. For the last ${gap}, let’s run Ad ${best+1} again. It brought in the most ${units} for the same spend.`,
          `<div class="chat-stats"><small>Cost per ${results.unit||'booking'} · Sample results</small><div>${comparison}</div>
          <p class="month-test"><b>Keep Ad ${best+1}. Test one new headline.</b>“${plan.test}”</p></div>`);
      }
      case 'competitors': {
        const sites=brand.comparison.sites.map(([name,offer])=>'<tr><th scope="row">'+name+'</th><td>'+offer+'</td><td><span>Unclear</span></td></tr>').join('');
        return chat('Can you compare our offer with Breeze, Summit and Peak?',
          'What do customers ask about before they buy?', plan.compare,
          brand.comparison.note,
          `<div class="chat-compare"><table><caption>How three HVAC competitors describe their offers</caption><thead><tr><th scope="col">Competitor</th><th scope="col">Offer</th><th scope="col">Membership required?</th></tr></thead><tbody>${sites}</tbody></table><small>My headline for Canyon Air</small><strong>${brand.comparison.headline}</strong></div>`);
      }
    }
  }

  window.moConversation = (members, portraitFor) => {
    const dialog = $('#agent-preview');
    $('[data-close]',dialog).addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{
      if(event.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(event.clientX<r.left || event.clientX>r.right ||
         event.clientY<r.top || event.clientY>r.bottom)dialog.close();
    });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const log = $('.demo-log', dialog);
    const messages = $('.demo-messages', dialog);
    const live = $('.demo-sr', dialog);
    const input = $('.demo-input',dialog);
    const draft = $('.demo-entry',input);
    const meter = $('.demo-timeline i', dialog);
    const result = $('#demo-result');
    const nodes = ['#demo-question','#demo-clarify','#demo-details','#demo-answer','#demo-whats-next','#demo-suggestion'].map(s=>$(s));
    const actions = Object.fromEntries(list('[data-demo-action]',dialog).map(b=>[b.dataset.demoAction,b]));
    const brand=window.moSamples.find(sample=>sample.key==='air');
    // Show the campaign's actual artwork before visitors open a conversation.
    $('#ad-preview').innerHTML=adPanels(brand,$('[data-ad][aria-pressed="true"]').dataset.ad);
    $('.story-social').innerHTML=window.moMeme(brand);
    const storageKey='mo:monthly-chat:v2';
    let progress={};
    try {
      const saved=JSON.parse(sessionStorage.getItem(storageKey));
      if(saved && typeof saved==='object' && !Array.isArray(saved))progress=saved;
    } catch {} // Keep in-memory progress when browser storage is unavailable.
    list('.speaker .mo-face',dialog).forEach(el=>{
      el.innerHTML='<img src="assets/optimized/mo.webp" alt=""><span class="pupils"></span>';
    });
    const back = $('[data-back-plan]',dialog);
    const memberByKey = new Map(members.map(button=>[button.dataset.agent,button]));
    // The chat tabs follow the plan first. The original wire order stays on the circle.
    const keys = [...new Set(['mo',...assigned,...memberByKey.keys()])];
    const reviewed = new Set();
    let active='', suggestion='', scrollPosition=0;
    function save(){
      if(!active)return;
      if(dialog.open)scrollPosition=log.scrollTop;
      progress[active]={elapsed,paused,complete,follow,scrollPosition,suggestion,viewed:!result.hidden||reviewed.has(keys[current])};
      try {sessionStorage.setItem(storageKey,JSON.stringify(progress))} catch {}
    }

    const card=$('#demo-next-card');
    let resultAt=0;
    const suggestions={
      ads:'Let’s test three ways to introduce your offer.',
      pages:'Let’s build a complete landing page where homeowners can request a Thursday tune-up.',
      google:'Let’s help people find that page when they search on Google.',
      followup:'Let’s draft a reply for the first person who gets in touch.',
      social:'Let’s make a post your customers will want to share with a friend.',
      competitors:'Let’s compare three local competitors’ sites and see what we can make clearer in your offer.',
      data:'Let’s check which ad brought in the most customers for your money.',
      mo:'That covers your month. Let’s revisit the plan and decide what to repeat.'
    };
    let current = 0, paused = false, complete = false, follow = true;
    let frame = 0, last = 0, elapsed = 0, duration = 0, beats = [];
    const curve = 'cubic-bezier(.22,1,.36,1)';
    const animate = (node, y, ms) => {
      if(!reduced.matches) node.animate([{opacity:0,transform:'translateY('+y+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:ms,easing:curve});
    };
    const scrollEnd = smooth => {
      if(follow) log.scrollTo({top:log.scrollHeight,behavior:smooth&&!reduced.matches?'smooth':'instant'});
    };
    // Keep the recommendation visible after late image loads or viewport changes.
    const resize=new ResizeObserver(()=>{
      if(dialog.open && current && complete && follow)scrollEnd(false);
    });
    resize.observe(messages);
    resize.observe(log);
    // Let the viewer scroll back without the next streamed word stealing their place.
    const manual = () => {follow=false};
    log.addEventListener('wheel',manual,{passive:true});
    log.addEventListener('touchmove',manual,{passive:true});
    log.addEventListener('keydown',e=>{if(['ArrowUp','PageUp','Home'].includes(e.key))manual()});
    log.addEventListener('scroll',()=>{
      if(dialog.open)scrollPosition=log.scrollTop;
      log.classList.toggle('has-history',log.scrollTop>6);
      if(log.scrollHeight-log.clientHeight-log.scrollTop<6) follow=true;
    });
    function cancel() {
      cancelAnimationFrame(frame);
      frame=last=0;
    }
    function sync() {
      cancel();
      dialog.classList.toggle('demo-paused',paused);
      actions.pause.hidden=complete;
      actions.finish.hidden=complete;
      $('#demo-count').hidden=!complete;
      $('#demo-count').textContent=(current+1)+' of '+keys.length;
      actions.pause.classList.toggle('is-paused',paused);
      $('span',actions.pause).textContent=paused?'Play':'Pause';
      actions.pause.setAttribute('aria-label',(paused?'Resume':'Pause')+' conversation');
      actions.next.hidden=!complete||!current||card.getBoundingClientRect().bottom<=log.getBoundingClientRect().bottom+1;
      actions.finish.textContent=keys[current]==='mo'?'Show plan':'Show result';
      if(dialog.open && !document.hidden && !paused && !complete) frame=requestAnimationFrame(play);
    }
    const typingTime=line=>Math.min(3050,Math.max(1350,line.length*39));
    const typedLength=(line,ms,time)=>Math.min(line.length,1+Math.floor(ms*line.length/time));
    function render(fast=false) {
      let changed=false;
      for(const beat of beats) {
        if(elapsed<beat.start) break;
        const {node,line,time,start,agent}=beat;
        const row=node.parentElement;
        if(beat.draft && !beat.sent){
          const typing = elapsed-start;
          if(typing < time+450) {
            // A customer watches the owner's reply being composed, then sent.
            const chars = typedLength(line,typing,time);
            if(chars!==beat.typed) {
              draft.textContent=beat.line.slice(0,chars);
              draft.classList.toggle('streaming',chars<beat.line.length);
              beat.typed=chars;
              changed=true;
            }
            break;
          }
          draft.textContent='';
          draft.classList.remove('streaming');
          beat.sent=true;
        }
        if(row.hidden){
          if(node===nodes[4] || node===nodes[5])follow=true;
          row.hidden=false;
          if(!fast)animate(row,agent?10:18,300);
          changed=true;
        }
        const n=agent?typedLength(line,elapsed-start,time):line.length;
        if(n===beat.seen)continue;
        beat.seen=n;
        node.classList.toggle('streaming',n<line.length);
        node.textContent=line.slice(0,n);
        if(n===line.length)live.textContent=(agent?'Mo. ':'You. ')+line;
        changed=true;
      }
      if(changed)scrollEnd(false);
      if(elapsed>=resultAt && result.hidden){

        if(assigned.includes(keys[current]))reviewed.add(keys[current]);
        input.hidden=!current;
        result.hidden=false;
        if(!fast){
          animate(result,16,400);
          if(!reduced.matches)list('[data-plan-agent]',result).forEach((row,i)=>{
            row.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
              {duration:300,delay:100+i*100,fill:'backwards',easing:curve});
          });
        }
        live.textContent=$('#demo-answer').textContent+' '+result.innerText;
        // Keep the first week visible when the calendar is taller than the chat.
        if(follow && keys[current]==='mo'){
          const offset=result.getBoundingClientRect().top-log.getBoundingClientRect().top;
          log.scrollTo({top:Math.min(log.scrollHeight-log.clientHeight,log.scrollTop+offset-14),behavior:fast||reduced.matches?'instant':'smooth'});
        }else if(!fast)scrollEnd(true);
      }
      if(elapsed>=duration && !complete){
        complete=true;
        input.hidden=true;
        if(current){
          card.hidden=false;
          if(fast){
            // Show the requested example before the suggested next task.
            follow=false;
            log.scrollTop+=result.getBoundingClientRect().top-log.getBoundingClientRect().top-18;
          }else{
            animate(card,12,300);
            follow=true;
            scrollEnd(true);
          }
          live.textContent=nodes[5].textContent+' '+card.innerText;
        }
      }
      const ratio=complete?1:elapsed/duration;
      meter.style.transform='scaleX('+ratio+')';
    }
    function play(now) {
      frame=0;
      if(!dialog.open||paused||document.hidden)return;
      if(last)elapsed+=Math.min(now-last,125);
      last=now;
      render();
      if(complete){sync();save()}
      else frame=requestAnimationFrame(play);
    }
    function start(index, instant=false) {
      const business=brand.key;
      const id=business+'/'+keys[index];
      if(active===id&&!instant)return;
      save();
      active=id;
      const saved=progress[id];
      reviewed.clear();
      for(const role of assigned)if(progress[business+'/'+role]?.viewed)reviewed.add(role);
      cancel();
      current=index;
      complete=paused=false;
      follow=true;
      const key=keys[index];
      const sample=example(key,brand);
      back.hidden=key==='mo';
      dialog.dataset.agentKey=key;
      list('[data-chat-agent]',dialog).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      $('#demo-scope').textContent=index?'Week '+weeks[index-1]+' of 4':'Four-week plan';
      list('.demo-job',dialog).forEach(el=>el.textContent=jobs[key]);
      live.textContent=jobs[key]+' sample chat';
      result.hidden=card.hidden=true;
      card.replaceChildren();
      nodes[4].parentElement.hidden=nodes[5].parentElement.hidden=true;
      if(index){
        const next=keys.includes(saved?.suggestion)?saved.suggestion:
          assigned.slice(index).find(role=>!reviewed.has(role)) || 'mo';
        suggestion=next;
        sample.lines.push('What’s next?',suggestions[next]);
        const item=next==='mo'
          ? '<button type="button" data-plan-agent="mo"><span class="guide-icon"></span><span class="task-copy"><b>View my monthly plan</b></span>→</button>'
          : taskCard(plans[brand.key],next);
        card.innerHTML='<div class="plan-title"><small>'+(next==='mo'?'Your four-week plan':'Mo’s next step')+'</small></div><div class="plan-tasks">'+item+'</div>';
        $('.guide-icon',card).append(portraitFor(memberByKey.get(next)));
      }
      draft.textContent='';
      draft.classList.remove('streaming');
      input.hidden=false;
      log.classList.remove('has-history');
      result.innerHTML=sample.result;
      list('[data-plan-agent]',result).forEach(task=>{
        const role=task.dataset.planAgent;
        $('.guide-icon',task).append(portraitFor(memberByKey.get(role)));
        if(reviewed.has(role)){
          const mark=document.createElement('small');
          mark.textContent='Viewed';
          $('.task-copy b',task).append(mark);
        }
      });
      list('img',result).forEach(i=>{i.loading='eager'});
      // One clock for both speakers and the output, including pause and interruption.
      let at=0;
      beats=sample.lines.map((line,i)=>{
        const node=nodes[i], agent=i%2===1;
        node.parentElement.hidden=true;
        node.textContent='';
        const time=agent||i===2?typingTime(line):800;
        if(i===4)at+=3000;
        const start=at;
        at+=time+(i===3?300:i===2?930:i===1?860:230);
        if(i===3)resultAt=at;
        return {node,line,time,start,agent,draft:i===2||i===4,seen:-1};
      });
      duration=at;
      const skip=instant || reduced.matches || saved?.complete;
      elapsed=skip?duration:Math.min(duration,Number(saved?.elapsed)||0);
      paused=!skip && !!saved?.paused;
      log.scrollTop=0;
      render(!!saved || !!skip);
      if(saved && (!instant || saved.complete) && !(current && complete)){
        follow=saved.follow!==false;
        log.scrollTo({top:saved.scrollPosition||0,behavior:'instant'});
      }else if(!saved)animate(messages,8,300);
      save();
      sync();
    }
    function open(index) {
      if(!dialog.open)dialog.showModal();
      start(index);
    }
    function finish(){
      paused=false;
      elapsed=duration;
      render(true);
      sync();
      save();
    }
    keys.forEach((key,index)=>{
      const member=memberByKey.get(key);
      member.addEventListener('click',()=>open(index));
      const tab=document.createElement('button');
      tab.type='button';
      tab.dataset.chatAgent=key;
      tab.setAttribute('aria-label','Watch '+jobs[key]);
      tab.innerHTML='<span class="guide-icon" aria-hidden="true"></span>'+compactNames[key];
      $('.guide-icon',tab).append(portraitFor(member));
      tab.addEventListener('click',()=>start(index));
      $('.demo-tabs',dialog).append(tab);
    });
    for(const button of list('[data-agent-demo]')){
      const index=keys.indexOf(button.dataset.agentDemo);
      button.addEventListener('click',()=>open(index));
    }
    messages.addEventListener('click',event=>{
      const task=event.target.closest('[data-plan-agent]');
      if(!task)return;
      const index=keys.indexOf(task.dataset.planAgent);
      start(index,index===0);
      log.focus({preventScroll:true});
    });
    back.addEventListener('click',()=>{
      const previous=keys[current];
      start(0,true);
      const task=$('[data-plan-agent="'+previous+'"]',result);
      task.focus({preventScroll:true});
      task.scrollIntoView({block:'nearest',behavior:'instant'});
    });
    list('[data-platform]',dialog).forEach(b=>b.addEventListener('click',()=>{
      if(dialog.dataset.app===b.dataset.platform)return;
      dialog.dataset.app=b.dataset.platform;
      list('[data-platform]',dialog).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      animate(messages,5,200);
      scrollEnd(false);
    }));
    actions.pause.addEventListener('click',()=>{paused=!paused;sync();save()});
    actions.finish.addEventListener('click',finish);
    actions.next.addEventListener('click',()=>{
      follow=true;
      scrollEnd(true);
      $('button',card).focus({preventScroll:true});
    });
    log.addEventListener('scroll',()=>{
      if(complete&&current)actions.next.hidden=card.getBoundingClientRect().bottom<=log.getBoundingClientRect().bottom+1;
    });
    function resetChat(){
      cancel();
      active=suggestion='';
      scrollPosition=0;
      reviewed.clear();
      progress={};
      try {sessionStorage.removeItem(storageKey)} catch {}
    }
    dialog.addEventListener('beforetoggle',e=>{if(e.newState==='closed')resetChat()});
    dialog.addEventListener('close',()=>{if(!dialog.open)resetChat()});
    window.addEventListener('pagehide',save);
    document.addEventListener('visibilitychange',()=>{if(dialog.open){save();sync()}});
    reduced.addEventListener('change',()=>{if(dialog.open && reduced.matches)finish()});
  };
})();
