// Three beats in a single timeline. Seeking or pausing also freezes the scan and highlights.
(() => {
  'use strict';
  const page = document.getElementById('research-page');
  const front = document.getElementById('front-page');
  const landingTitle = document.title;
  const one = selector => page.querySelector(selector);
  const all = selector => [...page.querySelectorAll(selector)];
  const stage = one('.cr-stage');
  const scenes = all('.cr-beat');
  const captions = all('.cr-captions p');
  const buttons = all('.cr-steps button');
  const sites = all('.cr-site');
  const ticks = all('.cr-checked');
  const scanner = one('.cr-scanner');
  const marks = all('.cr-sheet mark');
  const ad = one('.cr-ad');
  const message = one('.cr-ad em');
  const starts = [0,4250,8950,13600];
  const duration = starts[3];
  const clamp = n => Math.max(0,Math.min(1,n));
  const out = t => 1 - (1 - clamp(t)) ** 3;
  const ease = t => .5 - .5 * Math.cos(Math.PI * clamp(t));
  const enter = (el,k,y,z=0) => {
    el.style.opacity = k;
    el.style.transform = 'translateY(' + (y*(1-k)) + '%) scale(' + (1-z*(1-k)) + ')';
  };
  let active = -1;
  function render(elapsed, reduced) {
    const t = reduced ? duration : elapsed;
    const current = t < starts[1] ? 0 : t < starts[2] ? 1 : 2;
    if (active !== current) {
      active = current;
      buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === current)));
    }
    stage.style.setProperty('--drift', (Math.sin(t/duration * 2*Math.PI)*7) + '%');
    scenes.forEach((scene,i) => {
      const local = t-starts[i];
      const left = starts[i+1]-t;
      const k = (i===0 ? 1 : out((local+190)/640)) * (i===2 ? 1 : ease((left+190)/475));
      scene.style.visibility = k ? 'visible' : 'hidden';
      enter(scene,k,left<300 ? -8 : 9,.045);
      enter(captions[i],k,left<300 ? -18 : 18);
      const progress = reduced ? Number(i===2) : clamp(local/(starts[i+1]-starts[i]));
      buttons[i].style.setProperty('--played',progress);
    });
    if (t < starts[1]+200) {
      const scan = ease((t-680)/2350);
      sites.forEach((site,i) => {
        enter(site,out((t-i*130)/530),14,.06);
        enter(ticks[i],out((scan-(.25+i*.31))/.11),16,.6);
      });
      scanner.style.opacity = ease((t-680)/210) * ease((3080-t)/220);
      scanner.style.transform = 'translateX(' + (scan * 1700) + '%)';
    }
    if (t >= starts[1]-200 && t < starts[2]+200) {
      marks.forEach((mark,i) => mark.style.setProperty('--highlight',ease((t-starts[1]-620-i*210)/580)));
    }
    if (t >= starts[2]-200) {
      ad.style.setProperty('--zoom',1+.09*(1-ease((t-starts[2])/4200)));
      enter(message,out((t-starts[2]-450)/820),12);
    }
  }
  const scene = window.moScene({
    target:stage, mount:one('.cr-clock'), label:'competitor research', slim:true,
    duration, render, threshold:.25
  });
  buttons.forEach((button,i) => {
    button.addEventListener('click', () => scene.seek(starts[i+1] - (i===2 ? 0 : 580)));
  });

  // The hash keeps the offer linkable in both the static build and the offline file.
  const route = '#competitor-research';
  function display(visible) {
    front.hidden = visible;
    page.hidden = !visible;
    document.title = visible ? 'Competitor research for $17 | Mo by PersonaOS' : landingTitle;
    if (visible) {
      scene.reset();
      one('h1').focus({preventScroll:true});
    } else {
      scene.cancel();
    }
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.moResearch = {
    open() {
      if (location.hash !== route) history.pushState(null, '', route);
      display(true);
    },
    close() {
      // Replace the resolved offer so Back cannot accept the same offer twice.
      if (location.hash === route) history.replaceState(null, '', '#top');
      display(false);
    }
  };
  window.addEventListener('hashchange', () => {
    const visible = location.hash === route;
    if (visible === !page.hidden) return;
    if (visible) document.querySelector('dialog[open]')?.close();
    display(visible);
  });
  if (location.hash === route) display(true);
})();
