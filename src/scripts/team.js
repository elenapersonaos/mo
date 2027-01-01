(()=>{
'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const $=selector=>document.querySelector(selector);
  // The full hero includes the call details and team credits.
  const dock=$('.setup-dock');
  const hero=$('.proposal-hero');
  new IntersectionObserver(entries=>{
    const latest=entries[entries.length-1];
    dock.hidden=latest.boundingClientRect.bottom>0;
  },{threshold:[0,0.001]}).observe(hero);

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
  window.moConversation(members,portraitFor);
  for (const icon of document.querySelectorAll('[data-portrait]')) {
    const member = members.find(button => button.dataset.agent === icon.dataset.portrait);
    icon.append(portraitFor(member));
  }

  // Each group switches only its own local example.
  function bindChoices(group, choiceKey, panelKey, onSelect) {
    const choices = group.querySelectorAll('button');
    const target = document.getElementById(choices[0].getAttribute('aria-controls'));
    const panels = [...target.querySelectorAll('[data-ad-panel],[data-plan]')].filter(panel=>panelKey in panel.dataset);
    for (const choice of choices) {
      choice.addEventListener('click', () => {
        for (const button of choices) button.setAttribute('aria-pressed', String(button === choice));
        for (const panel of panels) panel.hidden = panel.dataset[panelKey] !== choice.dataset[choiceKey];
        onSelect?.(choice.dataset[choiceKey]);
      });
    }
  }
  bindChoices($('#agent-mo .story-choices'), 'goal', 'plan');
  bindChoices($('#agent-ads .story-choices'), 'ad', 'adPanel', window.moAdStudio($('#ad-preview')));

  // A soft highlight passes between Mo and each specialist in turn.
  // Only the artwork moves. The labels and demo buttons keep their positions.
  const core=$('.mo-core'), route=$('.job-route');
  const workers=members.filter(b=>b.classList.contains('specialist')).map(button=>{
    const spoke=stage.querySelector('[data-spoke="'+button.dataset.agent+'"]');
    const end=spoke.getPointAtLength(spoke.getTotalLength());
    const angle=Math.atan2(end.y-431,end.x-500);
    return {button,spoke,x:Math.cos(angle),y:Math.sin(angle)};
  });
  const period=3200, duration=period*workers.length;
  const blink=t=>1-.94*Math.max(0,1-Math.abs(t-110)/90);
  const set=(el,key,n,unit='')=>el.style.setProperty(key,n.toFixed(3)+unit);
  let previous;
  window.moScene({
    target:stage,threshold:.3,duration,loop:true,
    render(time,reduced){
      const t=reduced?0:time;
      const worker=workers[Math.floor(t/period)%workers.length];
      const phase=(t%period)/period;
      const light=Math.sin(Math.PI*phase)**2;
      if(previous!==worker){
        route.setAttribute('d',worker.spoke.getAttribute('d'));
        previous=worker;
      }
      route.setAttribute('opacity',.56*light);
      route.setAttribute('stroke-dashoffset',1-light);
      const wave=2*Math.PI*t/duration;
      workers.forEach(({button,x,y},i)=>{
        const active=button===worker?light:0;
        const tilt=wave*(5+i%2)+i*1.84;
        set(button,'--lift',reduced?0:.45*Math.sin(tilt)-.72*active,'cqi');
        set(button,'--lean',reduced?0:1.45*Math.sin(tilt+.8),'deg');
        set(button,'--grow',.94+.04*active);
        set(button,'--answer',.52*active);
        set(button,'--blink',reduced?1:blink((t+i*1130+950)%(duration/4)));
        set(button,'--look-x',-22*x*active,'%');
        set(button,'--look-y',-24*y*active,'%');
      });
      set(core,'--bob',-.55*Math.sin(wave*5),'cqi');
      set(core,'--pulse',.32*light);
      set(core,'--blink',reduced?1:blink((t+2300)%(duration/4)));
      set(core,'--look-x',26*worker.x*light,'%');
      set(core,'--look-y',30*worker.y*light,'%');
    }
  });
});
})();
