(()=>{
'use strict';
const descriptions={
  ads: {
    heading:'Image ads',
    text:'People who need you may never have heard of you. Mo makes an ad you can run on Facebook or Instagram. Each finished image uses one of your 14 credits.',
    target:'#ads', link:'See Mo make ads'
  },
  social: {
    heading:'Social posts',
    text:'A helpful tip gives people a reason to remember you. Mo turns a common customer question into a post you can share.',
    target:'#social', link:'Browse sample memes'
  },
  pages: {
    heading:'Your website',
    text:'People who tap your ad want to find the same deal. Mo writes the offer and the next step for your website. You publish it.',
    target:'#destination', link:'See the sample page'
  },
  google: {
    heading:'Google Business Profile',
    scope:'Separate service',
    text:'Customers looking you up need current hours and contact details. This separate service updates your Google Business Profile and tracks where you appear in search.',
    target:'#google', link:'See the Google demo'
  },
  followup: {
    heading:'Customer replies',
    text:'One unanswered question can hold up a sale. Paste it into Mo for a reply you can check and send.',
    target:'#follow-up-chapter', link:'Try a sample conversation'
  },
  data: {
    heading:'Ad results',
    text:'The ad with the most calls may bring in fewer jobs. Give Mo your costs and bookings to see what you paid per job.',
    target:'#next', link:'Compare sample results'
  },
  competitors: {
    heading:'Competitor research',
    scope:'Optional $17 add-on',
    text:'When offers look alike, it’s hard to choose. Give Mo three competitors’ websites for a one-time comparison and a headline that shows why to pick you.',
    target:'#rivals', link:'Explore the comparison'
  }
};
document.addEventListener('DOMContentLoaded',()=>{
  const $=selector=>document.querySelector(selector);
  const stage=$('.team-stage'), dialog=$('#agent-preview'), link=$('#agent-link');
  const members=[...stage.querySelectorAll('[data-agent]')];
  function portraitFor(button){
    const portrait=document.createElement('span');
    portrait.className='portrait role-'+button.dataset.agent;
    portrait.append(button.querySelector('.role-art').cloneNode(true));
    // The original badge already defines any shared SVG gradients and symbols.
    portrait.querySelectorAll('defs,[id]').forEach(node=>{
      if(node.tagName==='defs')node.remove();else node.removeAttribute('id');
    });
    return portrait;
  }
  document.querySelectorAll('[data-guide]').forEach(label=>{
    const icon=document.createElement('span');
    icon.className='guide-icon';
    icon.setAttribute('aria-hidden','true');
    const role=label.dataset.guide;
    if(role==='mo')icon.append(stage.querySelector('.mo-character').cloneNode(true));
    else icon.append(portraitFor(members.find(button=>button.dataset.agent===role)));
    label.prepend(icon);
  });
  members.forEach(button=>button.addEventListener('click',()=>{
    const key=button.dataset.agent, info=descriptions[key];
    const portrait=portraitFor(button);
    $('.agent-portrait').replaceChildren(portrait);
    $('#agent-heading').textContent=info.heading;
    $('#agent-availability').textContent=info.scope||'Included in your $27 pass';
    $('#agent-detail').textContent=info.text;
    link.href=info.target;
    link.querySelector('span').textContent=info.link;
    dialog.showModal();
    dialog.scrollTop=0;
  }));
  link.addEventListener('click',()=>dialog.close());

  // Mo looks toward the next specialist just before the light reaches them.
  const core=$('.mo-character'), eyes=core.querySelector('.role-eyes');
  const links=[...stage.querySelectorAll('.team-wires path')];
  const svg=(tag,attributes)=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const k in attributes) el.setAttribute(k,attributes[k]);
    return el;
  };
  const specialists=members.map((button,i)=>{
    const path=links[i],len=path.getTotalLength();
    const point=path.getPointAtLength(len);
    const tilt=Math.atan2(point.y-440,point.x-500);
    const spark=svg('g',{'aria-hidden':true});
    const halo=svg('circle',{r:28,fill:'#497bff',opacity:0});
    spark.append(halo,svg('circle',{r:11,fill:'url(#pearl)',stroke:'white','stroke-width':2}));
    const beam=path.cloneNode();
    beam.setAttribute('stroke','#5c8bff');
    beam.setAttribute('stroke-width','5');
    beam.setAttribute('stroke-dasharray',len+' '+len);
    path.parentElement.append(beam);
    $('.team-network').append(spark);
    return {button,path,len,tilt,spark,halo,beam,x:Math.cos(tilt),y:Math.sin(tilt)};
  });
  const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)));
  const blink=(t,at)=>1-.93*(ease((t-at)/78)-ease((t-at-104)/94));
  const flight=760;
  window.moScene({
    target:stage,mount:$('.team-player'),slim:true,label:'marketing team',
    threshold:.3,duration:flight*7+780,
    render(time,reduced){
      const t=reduced?8000:time;
      let x=0,y=0;
      const envelope=ease(t/280)*(1-ease((t-5480)/560));
      core.style.setProperty('--bob',(-.68*Math.sin(t/474)*envelope)+'cqi');
      core.style.setProperty('--pulse',String((.3-.15*Math.cos(t/260))*envelope));
      eyes.style.setProperty('--blink',String(blink(t,175)*blink(t,2580)*blink(t,5490)));
      specialists.forEach((s,i)=>{
        const local=t-i*flight-245;
        const look=ease((local+140)/240)-ease((local-465)/300);
        x+=look*s.x;y+=look*s.y;
        const glow=ease(local/200)-ease((local-460)/380);
        const u=ease(local/570);
        const arrival=ease((local-310)/260)-ease((local-570)/480);
        const p=s.path.getPointAtLength(s.len*(.46+glow*(u-.46)));
        s.spark.setAttribute('transform','translate('+p.x+' '+p.y+') scale('+(1+.45*glow)+')');
        s.halo.setAttribute('opacity',.18*glow);
        s.beam.setAttribute('stroke-dashoffset',s.len*(1-u));
        s.beam.setAttribute('opacity',glow);
        s.button.style.setProperty('--lift',(-1.32*arrival)+'cqi');
        s.button.style.setProperty('--blink',blink(local,510));
      });
      eyes.style.setProperty('--look-x',(19*x)+'%');
      eyes.style.setProperty('--look-y',(26*y)+'%');
    }
  });
});
})();
