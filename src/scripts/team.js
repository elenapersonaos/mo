(()=>{
'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const $=selector=>document.querySelector(selector);
  const stage=$('.team-stage');
  const members=[...stage.querySelectorAll('[data-agent]')];
  function portraitFor(button){
    if(button.dataset.agent==='mo')return stage.querySelector('.mo-character').cloneNode(true);
    const portrait=document.createElement('span');
    portrait.className='portrait role-'+button.dataset.agent;
    portrait.append(button.querySelector('.role-art').cloneNode(true));
    // The original badge already defines any shared SVG gradients and symbols.
    portrait.querySelectorAll('defs,[id]').forEach(node=>{
      if(node.tagName==='defs')node.remove();else node.removeAttribute('id');
    });
    return portrait;
  }
  for (const icon of document.querySelectorAll('[data-portrait]')) {
    const member = members.find(button => button.dataset.agent === icon.dataset.portrait);
    icon.append(portraitFor(member));
  }
  window.moConversation(members,portraitFor);

  // Goal choices only switch the local four-week example.
  const choices = [...document.querySelectorAll('.goal-choices button')];
  const plans = document.querySelectorAll('#monthly-plan [data-plan]');
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      if (choice.getAttribute('aria-pressed') === 'true') return;
      for (const button of choices) button.setAttribute('aria-pressed', String(button === choice));
      for (const plan of plans) plan.hidden = plan.dataset.plan !== choice.dataset.goal;
    });
  }

  const core=$('.mo-core'), route=$('.job-route'), task=$('.team-task');
  const brief=$('.work-brief'), busy=$('.work-busy'), result=$('.work-result');
  const samples=$('.work-samples');
  const workers=members.filter(b=>b.classList.contains('specialist')).map(button=>{
    const key=button.dataset.agent;
    const path=stage.querySelector('[data-link="'+key+'"]');
    const spoke=stage.querySelector('[data-spoke="'+key+'"]').getAttribute('d');
    const length=path.getTotalLength(), end=path.getPointAtLength(length);
    const angle=Math.atan2(end.y-431,end.x-500);
    return {button,key,path,spoke,length,x:Math.cos(angle),y:Math.sin(angle)};
  });

  // A short pause between clauses makes Mo's two-line messages conversational.
  // Use the same clock as the flight, so a chat or a hidden tab pauses both.
  function message(text){
    const lines=text.split('|');
    const keys=[];
    let at=80;
    for(const line of lines){
      for(const char of line){
        keys.push(at);
        at+=char===' '?55:/[.?!]/.test(char)?115:40;
      }
      at+=85;
    }
    return {lines,keys,duration:keys[keys.length-1]+100};
  }
  function job(key,sample,question,answer,workMs,palette=''){
    const worker=workers.find(w=>w.key===key);
    const request=message(question), receipt=message(answer);
    const lead=request.duration;
    const ms=lead+970+workMs+1000+receipt.duration+1480;
    return {worker,sample,request,receipt,workMs,palette,lead,ms};
  }
  // Follow the same campaign order as the sample chat.
  const plan=job('ads','image-ad','Eight openings.|Let’s run ads.','First ad’s ready.',850,'blue');
  const results=[
    job('data','results','Which ad booked|the most jobs?','Ad 2 got 3 jobs.',970),
    job('ads','image-ad','Let’s try a twist|on the winner.','Ready to test.',795,'violet')
  ];
  const leads=[
    job('followup','reply','A Thursday lead|needs a reply.','Reply drafted.',820),
    job('pages','page','Can they book|after hours?','Page built.',870),
    job('google','search','How will locals|find that page?','“AC tune-ups”',955)
  ];
  const research=[
    job('competitors','prices','What do others|charge nearby?','$69 to $89.',1040),
    job('ads','image-ad','Let’s show what|you include.','Ad copy ready.',830,'teal')
  ];
  const social=job('social','post','An AC joke|for Friday?','Meme ready.',750);
  function schedule(){
    const queue=[plan,leads[1],leads[2],leads[0],social,...research,...results];
    let end=0;
    for(const item of queue){item.start=end;end+=item.ms}
    return queue;
  }
  let queue=schedule(), current, previous=0;
  const duration=queue.reduce((total,item)=>total+item.ms,0);
  const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)));
  const blink=(t,at)=>1-.94*(ease((t-at)/72)-ease((t-at-101)/106));
  const set=(el,key,n,unit='')=>el.style.setProperty(key,n.toFixed(3)+unit);
  const mix=(a,b,f)=>a+(b-a)*f;
  function position(el,x,y,scale,angle,opacity){
    el.style.opacity=opacity;
    if(opacity)el.style.transform='translate3d('+x/10+'cqi,'+y/10+'cqi,0) translate(-50%,-50%) rotate('+angle+'deg) scale('+scale+')';
  }
  // The progress bubble sits beside the working agent, away from its badge.
  const bubble={ads:[678,58],social:[902,136],pages:[911,454],google:[832,714],
    followup:[156,723],data:[82,451],competitors:[115,132]};

  // Reserve every line's final width before the first keystroke. This keeps
  // the bubble still and prevents a half-typed word from jumping to a new line.
  const copy=task.querySelector('.mo-speech');
  let shown, rows, lastCount;
  function typeMessage(msg,elapsed,remaining,reduced){
    if(shown!==msg){
      shown=msg;
      lastCount=undefined;
      copy.replaceChildren();
      rows=msg.lines.map((line,i)=>{
        if(i)copy.append(' ');
        const row=document.createElement('span');
        row.className='task-line';
        row.dataset.line=line;
        const ink=document.createElement('b');
        row.append(ink);
        copy.append(row);
        return ink;
      });
    }
    const count=elapsed>=msg.keys[msg.keys.length-1]?msg.keys.length:msg.keys.findIndex(at=>at>elapsed);
    if(count!==lastCount){
      lastCount=count;
      let left=count;
      rows.forEach((ink,i)=>{
        const line=msg.lines[i];
        const text=line.slice(0,Math.max(0,left));
        if(ink.textContent!==text)ink.textContent=text;
        ink.classList.toggle('writing',left>=0&&left<line.length);
        left-=line.length;
      });
    }
    const show=reduced?1:ease(elapsed/135)*ease(remaining/115);
    set(task,'--show',show);
    set(task,'--ack',reduced?1:ease((elapsed-msg.duration+85)/155));
  }

  function begin(item){
    const {worker,sample}=item;
    stage.dataset.job=worker.key;
    result.dataset.palette=item.palette;
    route.setAttribute('d',worker.spoke);
    if(result.firstElementChild)samples.append(result.firstElementChild);
    result.append(samples.querySelector('[data-sample="'+sample+'"]'));
    current=item;
  }

  // One clock controls the characters, the assignment and the result. Pausing
  // for a chat freezes the entire exchange on that frame.
  window.moScene({
    target:stage,threshold:.3,duration,loop:true,
    render(time,reduced){
      const t=reduced?plan.ms-940:time;
      if(t<previous)queue=schedule();
      previous=t;
      const item=queue.find(j=>t<j.start+j.ms) || queue[queue.length-1];
      const {worker,request,receipt,workMs,lead,ms}=item;
      const elapsed=t-item.start, local=elapsed-lead;
      const sent=970, returning=sent+workMs, delivered=returning+1000;
      const phase=local<sent?'send':local<returning?'work':local<delivered?'return':'done';
      if(item!==current || stage.dataset.phase!==phase){
        if(item!==current)begin(item);
        stage.dataset.phase=phase;
        route.setAttribute('stroke',phase==='return'||phase==='done'?'#11b790':'#1168ff');
      }

      if(phase==='done')typeMessage(receipt,local-delivered,ms-elapsed,reduced);
      else typeMessage(request,elapsed,delivered-local,reduced);

      const send=ease((local-115)/855);
      const back=ease((local-returning)/1000);
      const dock=ease((local-returning-400)/600);
      const clear=ease((elapsed-ms+365)/365);
      const side=worker.x>0?1:-1;
      const arc=f=>worker.path.getPointAtLength(worker.length*f);
      const light=ease((local-110)/280)-ease((local-delivered+230)/430);
      route.setAttribute('stroke-dashoffset',phase==='send'?1-send:phase==='return'?back-1:0);
      route.setAttribute('opacity',light*(phase==='work' ? .52 : .76));

      if(phase==='send'){
        const p=arc(send), q=arc(Math.min(1,send+.04));
        const rotation=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
        const show=ease((local-75)/165)-ease((local-805)/165);
        position(brief,p.x,p.y,.52+.56*show,rotation,show);
      }else brief.style.opacity=0;

      const thinking=ease((local-sent+60)/175)-ease((local-returning+120)/165);
      position(busy,...bubble[worker.key],.65+.35*thinking,0,thinking);
      if(thinking)Array.from(busy.children).forEach((dot,i)=>{
        const bounce=Math.sin((local-sent-i*105)/93);
        dot.style.transform='translateY('+(-.84*bounce)+'cqi)';
        dot.style.opacity=.68+.32*bounce;
      });

      if(phase==='return'||phase==='done'){
        const p=arc(1-back);
        const show=ease((local-returning)/220);
        const x=mix(p.x,500+side*145,dock);
        const y=mix(p.y,478,dock);
        // Hold the full result beside Mo, then tuck it into his plan.
        position(result,mix(x,500,clear),mix(y,420,clear),
          (.22+.20*show+.15*back+.43*dock)*(1-.8*clear),side*(10*(1-back)-7*clear),show*(1-clear));
      }else result.style.opacity=0;

      // Faces turn to follow the work. Buttons and their labels stay fixed.
      const wave=2*Math.PI*t/duration;
      const watching=ease(local/290)*(1-clear);
      const ready=ease((local-665)/140)-ease((local-805)/190);
      const hop=ease((local-805)/235)-ease((local-1040)/385);
      const reply=ease((local-returning+175)/175)-ease((local-returning)/330);
      workers.forEach((s,i)=>{
        const active=s===worker, b=s.button, dir=i%2?-1:1;
        const tilt=wave*(i%3+12)+i*1.84;
        const gaze=active?light:0;
        const lift=active?hop+.58*reply:0;
        const crouch=active?ready:0;
        set(b,'--lift',.5*Math.sin(tilt)-.17+.5*crouch-1.85*lift,'cqi');
        set(b,'--lean',1.7*Math.sin(tilt+.8)+dir*(-2*crouch+5.6*lift),'deg');
        set(b,'--grow',1-.024*crouch+.062*lift);
        set(b,'--answer',gaze);
        set(b,'--blink',blink((t+i*1130)%(duration/6),760)*(active?blink(local,812):1));
        set(b,'--look-x',-22*s.x*gaze,'%');
        set(b,'--look-y',-24*s.y*gaze,'%');
      });
      const nod=ease((local-delivered+90)/200)-ease((local-delivered-110)/265);
      set(core,'--receive',-side*4.45*dock*(1-clear),'cqi');
      set(core,'--bob',-.52-.62*Math.sin(wave*14)+.84*nod,'cqi');
      set(core,'--pulse',.34-.17*Math.cos(wave*14)+.36*nod);
      set(core,'--blink',blink(local,70)*blink(local,delivered+140));
      set(core,'--look-x',26*mix(worker.x,side,dock)*watching,'%');
      const reading=ease(elapsed/220)*(1-ease((local+220)/220));
      set(core,'--look-y',21*reading+31*mix(worker.y,.33,dock)*watching,'%');
    }
  });
});
})();
