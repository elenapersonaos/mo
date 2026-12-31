// Prerecorded example scripts. No chat requests or account credentials are used.
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const list = (s, root = document) => Array.from(root.querySelectorAll(s));
  const compactNames = {mo:'Mo',ads:'Ads',social:'Social',pages:'Pages',google:'Google',followup:'Replies',data:'Data',competitors:'Rivals'};
  const jobs = {mo:'Team lead',ads:'Image ads',social:'Social posts',pages:'Page copy',google:'Google search',followup:'Follow-up',data:'Ad results',competitors:'Competitors'};
  const offers = {
    air: {
      need:'I have two tune-up slots open Thursday. Make me a Facebook ad.',
      ask:'What’s the price? Do customers need a plan?',
      facts:'$79 for one AC or heater. No plan needed.',
      pitch:'Here’s the ad and caption. You can review them before you post.',
      caption:'Two spots this Thursday. Get one system checked for $79. No membership needed. Message Canyon Air for a time.',
      joke:'When Dad hears a window open with the AC on.',
      goal:'Request a $79 tune-up. No membership required.',
      compare:'People assume they have to buy a service plan.'
    },
    tidy: {
      need:'Two cleaning slots just opened. Can you make an ad?',
      ask:'What’s in the first clean, and how much is it?',
      facts:'One kitchen and two bathrooms for $99.',
      pitch:'I’d show them the Saturday they get back. Here’s your ad.',
      caption:'Spend Saturday your way. Get one kitchen and two bathrooms cleaned for $99 on your first visit.',
      joke:'Our customers’ dogs start shedding the second we leave.',
      goal:'Request a quote for the $99 clean.',
      compare:'Nobody knows how many rooms they get.'
    },
    lawn: {
      need:'I need more lawns on my route. Make me an ad.',
      ask:'How much is the first mow? What’s included?',
      facts:'$49. We edge and clean up the clippings, too.',
      pitch:'I’d show the finished yard and the price of the first mow.',
      caption:'Your first mow is $49, including edging and cleanup. Send your ZIP code to check our route.',
      joke:'Dad mows one stripe and thinks he owns a golf course.',
      goal:'Get a quote for the $49 first mow.',
      compare:'Homeowners wonder who handles the clippings.'
    },
    coffee: {
      need:'Make an Instagram ad for our House Blend.',
      ask:'How much is a bag, and what does it taste like?',
      facts:'$18 for 12 oz. Cocoa and caramel notes.',
      pitch:'Here’s a morning coffee ad with a caption about the flavor.',
      caption:'A hint of cocoa and caramel in your morning cup. Try 12 oz of whole bean House Blend for $18.',
      joke:'“Just one coffee” turns into three before 7:30.',
      goal:'Order a 12 oz bag of House Blend for $18.',
      compare:'Shoppers want to know the bag size.'
    },
    software: {
      need:'Can you make an ad for our client portal?',
      ask:'Who is it for, and how can they try it?',
      facts:'Freelancers chasing client approvals. 14 days free.',
      pitch:'I’d show them how easy approvals can be. Here’s your ad.',
      caption:'Send one link. Get client feedback and approvals in one place. Try Briefly free for 14 days.',
      joke:'The client needed it yesterday. Now we wait for feedback.',
      goal:'Start a free 14-day trial.',
      compare:'People ask how long the free trial lasts.'
    }
  };

  // Mo's brief follows the owner into each assigned conversation.
  const plans = {
    air: {
      request:'I’ve got two openings Thursday. How do I fill them?',
      ask:'Who do you want to reach, and what can you offer them?',
      details:'Temecula homeowners. $79 for an AC or heater tune-up. No plan required.',
      advice:'Let’s lead with $79 and no membership. Here’s how I’ll split up the work.',
      title:'Fill two spots this Thursday',
      pageAction:'Request a Thursday visit',
      steps:['Lead with the $79 tune-up.','Invite people to request Thursday.','Ask for a ZIP code and a time.'],
      adQuestion:'I’ll put $79 on the image. What should the caption say about Thursday?',
      adChoice:'Mention both openings and ask them to message us.',
      pageDetail:'Make it clear there’s no membership.',
    },
    tidy: {
      request:'We have two openings this week. How do we book them?',
      ask:'Who’s the clean for, and what’s included?',
      details:'Busy families. $99 for a first clean of one kitchen and two bathrooms.',
      advice:'Let’s sell the free Saturday, then spell out what $99 covers. I’ll divide up the drafts.',
      title:'Book two first cleans this week',
      steps:['Show a Saturday free of cleaning.','List the rooms covered for $99.','Check the rooms they need cleaned.'],
      adQuestion:'Should we lead with $99 or the time families get back?',
      adChoice:'Show them a free Saturday. Keep the price visible.',
      pageDetail:'Name the rooms we’ll clean for $99.'
    },
    lawn: {
      request:'How do I add more homes to my mowing route?',
      ask:'What can you offer neighbors on the route?',
      details:'A $49 first mow with edging and cleanup.',
      advice:'Let’s reach neighbors along your route and check each ZIP code before you quote. Here’s the plan.',
      title:'Add homes to the mowing route',
      steps:['Show a freshly cut lawn.','List what the $49 mow includes.','Check if they’re on the route.'],
      adQuestion:'Would you rather show your equipment or a finished yard?',
      adChoice:'The finished yard. Include the $49 price.',
      pageDetail:'Make edging and cleanup clear.',
    },
    coffee: {
      request:'Help me sell more House Blend online.',
      ask:'Who would love it, and what do they get?',
      details:'Home brewers. $18 for 12 oz of whole beans with cocoa and caramel notes.',
      advice:'Let’s lead with the flavor and make the bag size easy to find. I’ll split up the work.',
      title:'Sell more bags of House Blend',
      steps:['Show a morning cup at home.','Feature the flavor and bag size.','Answer questions about the grind.'],
      adQuestion:'Should we show a morning at home or the roastery?',
      adChoice:'A morning at home. Talk about the flavor.',
      pageDetail:'Include the tasting notes and bag size.'
    },
    software: {
      request:'How do we get more people to try Briefly?',
      ask:'Who is it for, and what gets easier for them?',
      details:'Freelancers get client approvals in one place. The first 14 days are free.',
      advice:'Let’s show a client approval, then invite freelancers to try it on one project. Here’s the plan.',
      title:'Get freelancers to try Briefly',
      steps:['Show how to stop chasing clients.','Explain the free 14-day trial.','Help them start a first project.'],
      adQuestion:'Would you show a feature list or a quick client approval?',
      adChoice:'An approval. Make the free trial easy to spot.',
      pageDetail:'Explain how they can use one link.'
    }
  };
  const assigned = ['ads','pages','followup'];
  const taskNames = ['Ads','Pages','Follow-up'];

  function planner(plan) {
    const tasks=assigned.map((key,i)=>
      `<button type="button" data-plan-agent="${key}">
        <span class="guide-icon" aria-hidden="true"></span>
        <span class="task-copy"><b>${taskNames[i]}</b><span>${plan.steps[i]}</span></span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
      </button>`).join('');
    return {
      lines:[plan.request,plan.ask,plan.details,plan.advice],
      result:`<div class="chat-plan"><div class="plan-title"><small>Mo’s plan</small><strong>${plan.title}</strong></div>
        <div class="plan-tasks" role="group" aria-label="Choose an assignment to watch the agent work">${tasks}</div></div>`
    };
  }
  function handoff(key, brand, plan) {
    // The owner already gave Mo the brief. Ask for a decision, not the same details again.
    switch(key){
      case 'ads':
        return ['Let’s start with the ad.',plan.adQuestion,plan.adChoice,offers[brand.key].pitch];
      case 'pages':
        return ['What should people see after they tap the ad?',
          'I’ll match the page to the ad. What should I make extra clear?',plan.pageDetail,
          'Here’s the page copy and one clear next step.'];
      case 'followup': {
        const question=brand.reply[0];
        return ['Someone replied to the ad. Can you help me answer?',
          'What did they ask?', '“'+question+'”', 'Here’s a draft you can review and send.'];
      }
    }
  }

  // Every chat renders from sample data without depending on other page sections.
  function example(key, brand, briefed) {
    const d = offers[brand.key];
    const plan=plans[brand.key];
    const chat = (request, question, details, answer, result) =>
      ({lines:[request,question,details,answer], result});
    switch(key) {
      case 'mo':
        return planner(plan);
      case 'ads':
        return chat(d.need, d.ask, d.facts, d.pitch,
          `<figure class="chat-ad"><img src="${brand.ad}" width="384" height="480" alt="${brand.name} · ${brand.title}"><figcaption>${d.caption}</figcaption></figure>`);
      case 'social':
        return chat('Can you make a meme my customers would share?',
          'What’s an inside joke your customers would get?', d.joke,
          'Here’s one they can send to a friend. I put '+brand.name+' on it.',
          '<div class="chat-meme">'+window.moMeme(brand)+'</div>');
      case 'pages':
        return chat('Someone taps my ad. What should the page say?',
          'What’s the one thing you want them to do?', d.goal,
          'I’d repeat the offer and give them one clear button. Here’s the copy.',
          `<div class="chat-page" style="--color:${brand.color};--paper:${brand.bg}">
            ${brand.photos[0]?'<img src="'+brand.photos[0]+'" alt="">':''}
            <div><small>${brand.name}</small><strong>${brand.title}</strong><p>${brand.detail}</p><b>${briefed && plan.pageAction || brand.cta} ↗</b></div></div>`);
      case 'google':
        return chat('What should my page say for Google?',
          'What would a customer type into search?', '“'+brand.search.query+'”',
          'Use this title and description on your site. Here’s how they could look in search.',
          `<div class="chat-search"><span><i style="background:${brand.color}">${brand.name[0]}</i>${brand.name}</span><strong>${brand.search.title}</strong><p>${brand.search.offer}</p></div>`);
      case 'followup': {
        const [question,reply] = brand.reply;
        return chat('A customer just texted. Help me reply.',
          'Sure. What did they ask?', '“'+question+'”',
          'Here’s a reply you can check and send.',
          `<div class="chat-sms"><small>Draft reply</small><p>${reply}</p></div>`);
      }
      case 'data': {
        const results = brand.adResults;
        const units = results.plural || 'bookings';
        const amounts = results.counts;
        const best = amounts.indexOf(Math.max(...amounts));
        const comparison = amounts.map((n,i)=>
          `<div class="chat-stat${i===best?' best':''}">${window.moArt(brand,results.ids[i])}<span>Ad ${i+1}<strong>$${results.spend/n}</strong></span></div>`).join('');
        return chat('Which of my three ads should I keep?',
          'What did each cost, and how many '+units+' did each bring in?',
          `$${results.spend} each. I got ${amounts[0]} ${units} from Ad 1, ${amounts[1]} from Ad 2 and ${amounts[2]} from Ad 3.`,
          `Keep Ad ${best+1}. You paid just $${results.spend/amounts[best]} per ${results.unit||'job'}. I’d test a new headline against it.`,
          `<div class="chat-stats"><small>Cost per ${results.unit||'job'} · Sample results</small><div>${comparison}</div></div>`);
      }
      case 'competitors': {
        const sites=brand.comparison.sites.map(([name,offer])=>'<li><b>'+name+'</b>'+offer+'</li>').join('');
        return chat('Here are three competitors’ sites. How can I stand out?',
          'What do customers ask about before they buy?', d.compare,
          brand.comparison.note,
          `<div class="chat-compare"><ul>${sites}</ul><small>Try this headline</small><strong>${brand.comparison.headline}</strong></div>`);
      }
    }
  }

  window.moConversation = (members, portraitFor) => {
    const dialog = $('#agent-preview');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const log = $('.demo-log', dialog);
    const messages = $('.demo-messages', dialog);
    const live = $('.demo-sr', dialog);
    const input = $('.demo-input',dialog);
    const draft = $('.demo-entry',input);
    const meter = $('.demo-timeline i', dialog);
    const result = $('#demo-result');
    const nodes = ['#demo-question','#demo-clarify','#demo-details','#demo-answer'].map(s=>$(s));
    const actions = Object.fromEntries(list('[data-demo-action]',dialog).map(b=>[b.dataset.demoAction,b]));
    const picker=$('#demo-business');
    for(const brand of window.moSamples){
      picker.add(new Option(brand.tab+' · '+brand.name,brand.key));
    }
    picker.value='air';
    picker.addEventListener('change',()=>open(current));
    list('.speaker .mo-face',dialog).forEach(el=>{
      el.innerHTML='<img src="assets/optimized/mo.webp" alt=""><span class="pupils"></span>';
    });
    const back = $('[data-back-plan]',dialog);
    const memberByKey = new Map(members.map(button=>[button.dataset.agent,button]));
    // The chat tabs follow the plan first. The original wire order stays on the circle.
    const keys = [...new Set(['mo',...assigned,...memberByKey.keys()])];
    const reviewed = new Set();
    let planReady=false;
    const keysEnd = keys.length-1;
    let current = 0, paused = false, complete = false, follow = true;
    let frame = 0, last = 0, elapsed = 0, duration = 0, beats = [];
    const curve = 'cubic-bezier(.22,1,.36,1)';
    const animate = (node, y, ms) => {
      if(!reduced.matches) node.animate([{opacity:0,transform:'translateY('+y+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:ms,easing:curve});
    };
    const scrollEnd = smooth => {
      if(follow) log.scrollTo({top:log.scrollHeight,behavior:smooth&&!reduced.matches?'smooth':'instant'});
    };
    // Let the viewer scroll back without the next streamed word stealing their place.
    const manual = () => {follow=false};
    log.addEventListener('wheel',manual,{passive:true});
    log.addEventListener('touchmove',manual,{passive:true});
    log.addEventListener('keydown',e=>{if(['ArrowUp','PageUp','Home'].includes(e.key))manual()});
    log.addEventListener('scroll',()=>{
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
      actions.replay.hidden=!complete;
      actions.finish.hidden=complete;
      $('#demo-count').hidden=!complete;
      $('#demo-count').textContent=(current+1)+' of '+keys.length;
      actions.pause.classList.toggle('is-paused',paused);
      $('span',actions.pause).textContent=paused?'Play':'Pause';
      actions.pause.setAttribute('aria-label',(paused?'Resume':'Pause')+' conversation');
      actions.next.firstChild.nodeValue=current===keysEnd?'First agent ':'Next agent ';
      actions.finish.textContent=keys[current]==='mo'?'Show plan':'Show result';
      if(dialog.open && !document.hidden && !paused && !complete) frame=requestAnimationFrame(play);
    }
    function render(fast=false) {
      let changed=false;
      for(const beat of beats) {
        if(elapsed<beat.start) break;
        const {node,words,time,start,agent}=beat;
        const row=node.parentElement;
        if(beat.draft && !beat.sent){
          const typing = elapsed-start;
          if(typing < time+450) {
            // A customer watches the owner's reply being composed, then sent.
            const chars = Math.min(beat.line.length,1+Math.floor(typing*beat.line.length/time));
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
          row.hidden=false;
          if(!fast)animate(row,agent?10:18,300);
          changed=true;
        }
        const t=elapsed-start-(agent?460:0);
        const n=!agent?words.length:t<0?0:Math.min(words.length,1+Math.floor(t*words.length/time));
        if(n===beat.seen)continue;
        beat.seen=n;
        node.classList.toggle('waiting',n===0);
        node.classList.toggle('streaming',n>0 && n<words.length);
        node.textContent=words.slice(0,n).join(' ');
        if(n===words.length)live.textContent=(agent?'Mo. ':'You. ')+node.textContent;
        changed=true;
      }
      if(changed)scrollEnd(false);
      if(elapsed>=duration && !complete){
        complete=true;
        if(keys[current]==='mo')planReady=true;
        if(planReady && assigned.includes(keys[current]))reviewed.add(keys[current]);
        input.hidden=true;
        result.hidden=false;
        if(!fast){
          animate(result,16,400);
          if(!reduced.matches)list('[data-plan-agent]',result).forEach((row,i)=>{
            row.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],
              {duration:300,delay:100+i*100,fill:'backwards',easing:curve});
          });
        }
        live.textContent=$('#demo-answer').textContent+' '+result.innerText;
        scrollEnd(!fast);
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
      if(complete) sync();
      else frame=requestAnimationFrame(play);
    }
    function start(index, instant=false) {
      cancel();
      current=index;
      complete=paused=false;
      follow=true;
      const key=keys[index], brand=window.moSamples[picker.selectedIndex];
      const briefed=planReady && assigned.includes(key);
      const sample=example(key,brand,briefed);
      if(briefed)sample.lines=handoff(key,brand,plans[brand.key]);
      back.hidden=!briefed;
      picker.disabled=briefed;
      dialog.dataset.agentKey=key;
      list('[data-chat-agent]',dialog).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      $('#demo-label').textContent='Sample chat · '+brand.name;
      $('#demo-scope').textContent=key==='competitors'?'$17 add-on':key==='google'?'Management separate':'Included in $27';
      list('.demo-job',dialog).forEach(el=>el.textContent=jobs[key]);
      live.textContent=jobs[key]+' sample chat';
      result.hidden=true;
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
        const node=nodes[i], words=line.split(' '), agent=i%2===1;
        node.parentElement.hidden=true;
        node.textContent='';
        const time=agent?Math.max(850,words.length*134):i===2?Math.min(3050,Math.max(1350,line.length*39)):800;
        const start=at;
        at+=time+(agent?460:0)+(i===3?300:i===2?930:i===1?860:230);
        return {node,words,line,time,start,agent,draft:i===2,seen:-1};
      });
      duration=at;
      elapsed=(instant || reduced.matches)?duration:0;
      log.scrollTop=0;
      render(instant || reduced.matches);
      animate(messages,8,300);
      sync();
    }
    function open(index) {
      planReady=false;
      reviewed.clear();
      if(!dialog.open)dialog.showModal();
      start(index);
    }
    function finish(){
      paused=false;
      elapsed=duration;
      render(true);
      sync();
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
    result.addEventListener('click',event=>{
      const task=event.target.closest('[data-plan-agent]');
      if(!task)return;
      start(keys.indexOf(task.dataset.planAgent));
      back.focus({preventScroll:true});
    });
    back.addEventListener('click',()=>{
      const previous=keys[current];
      start(0,true);
      $('[data-plan-agent="'+previous+'"]',result).focus({preventScroll:true});
    });
    list('[data-platform]',dialog).forEach(b=>b.addEventListener('click',()=>{
      if(dialog.dataset.app===b.dataset.platform)return;
      dialog.dataset.app=b.dataset.platform;
      list('[data-platform]',dialog).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      animate(messages,5,200);
      scrollEnd(false);
    }));
    actions.pause.addEventListener('click',()=>{paused=!paused;sync()});
    actions.replay.addEventListener('click',()=>start(current));
    actions.finish.addEventListener('click',finish);
    actions.next.addEventListener('click',()=>start((current+1)%keys.length));
    $('[data-buy]',dialog).addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{if(!dialog.open)cancel()});
    document.addEventListener('visibilitychange',()=>{if(dialog.open)sync()});
    reduced.addEventListener('change',()=>{if(dialog.open && reduced.matches)finish()});
  };
})();
