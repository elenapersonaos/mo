/* A real photographic frame surrounding an independently editable website. */
(() => {
  'use strict';
  const observers = new WeakMap();
  const node = (tag, className, text) => {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text != null) item.textContent = String(text);
    return item;
  };
  const safeURL = value => {
    if (!value) return ''; if (value.startsWith('data:image/') || value.startsWith('assets/')) return value;
    try {
      const parsed = new URL(value, location.href);
      return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
    } catch { return ''; }
  };
  function image(src, className) {
    const result = node('img', className);
    result.src = safeURL(src); result.alt = '';
    result.loading = 'lazy'; result.decoding = 'async';
    return result;
  }
  // Map an editable 360 x 800 surface into the four photographed display corners.
  function project(screen, points, width, height, canvas) {
    if (!Array.isArray(points) || points.length !== 4) return;
    const p = points.map(([x, y]) => [x * canvas.clientWidth / width, y * canvas.clientHeight / height]);
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = p;
    const dx1=x1-x2, dx2=x3-x2, dx3=x0-x1+x2-x3;
    const dy1=y1-y2, dy2=y3-y2, dy3=y0-y1+y2-y3;
    const denominator=dx1*dy2-dx2*dy1;
    if (!Number.isFinite(denominator) || Math.abs(denominator)<0.001) return;
    const g=(dx3*dy2-dx2*dy3)/denominator;
    const h=(dx1*dy3-dx3*dy1)/denominator;
    const a=x1-x0+g*x1, b=x3-x0+h*x3, d=y1-y0+g*y1, e=y3-y0+h*y3;
    screen.style.transform='matrix3d('+[a/360,d/360,0,g/360,b/800,e/800,0,h/800,0,0,1,0,x0,y0,0,1].join(',')+')';
  }
  function render(config, target = document.getElementById('pages-chapter')) {
    if (!target || !config) return;
    observers.get(target)?.disconnect();
    const business=config.business || {}, website=config.website || {}, artwork=config.artwork || {};
    const canvas=node('div','lpt-canvas');
    canvas.style.aspectRatio=(artwork.width || 1122)+' / '+(artwork.height || 1402);
    for (const key of ['start','middle','end','brand','accent']) {
      target.style.removeProperty('--lpt-'+key);
      const value=config.theme?.[key];
      if (value && CSS.supports('color', value)) target.style.setProperty('--lpt-'+key, value);
    }
    const copy=node('div','lpt-copy');
    const heading=node('h2'); heading.id='pc-pages-title';
    const validLines=Array.isArray(config.headlineLines) && config.headlineLines.join(' ')===config.headline;
    if (validLines) config.headlineLines.forEach((line, index)=>{ if (index) heading.append(document.createTextNode(' ')); heading.append(node('span','lpt-headline-line',line)); });
    else heading.textContent=config.headline || '';
    copy.append(heading,node('p','lpt-intro',config.description));
    canvas.append(copy);
    const hand=image(artwork.image,'lpt-hand'); hand.setAttribute('aria-hidden','true');
    canvas.append(hand);
    const screen=node(safeURL(website.url)?'a':'div','lpt-screen');
    if (safeURL(website.url)) screen.href=safeURL(website.url);
    screen.setAttribute('aria-label', website.label || 'Open the landing-page preview');
    const content=node('div','lpt-screen-content'); content.setAttribute('aria-hidden','true');
    const status=node('div','lpt-status');
    const signals=node('span','lpt-signals');
    // These are fixed decorative symbols; configured content always uses textContent.
    signals.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 17h3v5H2zm5-5h3v10H7zm5-5h3v15h-3zm5-5h3v20h-3z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 8c6-6 14-6 20 0M6 12c4-4 8-4 12 0m-8 4c1-1 3-1 4 0"/><circle cx="12" cy="20" r="1"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="6" width="19" height="12" rx="3"/><path d="M23 10v4M4 9h13v6H4z" fill="currentColor"/></svg>';
    status.append(node('span','',website.time || '10:24'),node('span','lpt-island'),signals);
    const address=node('div','lpt-address');
    const lock=node('span');
    lock.innerHTML='<svg viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="10" height="8" rx="2"/><path d="M5 8V5a3 3 0 0 1 6 0v3"/></svg>';
    address.append(lock,document.createTextNode(business.domain || ''));
    const brand=node('div','lpt-brand');
    if (safeURL(business.logo)) brand.append(image(business.logo,'lpt-logo'));
    brand.append(node('strong','lpt-name',business.name),node('span','lpt-category',business.category));
    brand.append(node('span','lpt-menu','☰'));
    const photo=image(website.image,'lpt-site-photo');
    photo.style.objectPosition=website.imagePosition || '50% 50%';
    const offer=node('div','lpt-offer');
    offer.append(node('div','lpt-offer-title',website.title),node('p','lpt-offer-description',website.description));
    const form=node('div','lpt-form');
    (Array.isArray(website.fields)?website.fields:[]).slice(0,3).forEach(label=>form.append(node('span','lpt-field',label)));
    form.append(node('span','lpt-cta',website.cta));
    offer.append(form);
    content.append(status,address,brand,photo,offer,node('span','lpt-home-indicator'));
    screen.append(content); canvas.append(screen);
    const foreground=image(artwork.image,'lpt-finger'); foreground.setAttribute('aria-hidden','true');
    if (artwork.foregroundClip) foreground.style.clipPath=artwork.foregroundClip;
    canvas.append(foreground);
    target.classList.add('lpt-section');
    target.replaceChildren(canvas);
    const resize=()=>project(screen,artwork.screen,artwork.width || 1122,artwork.height || 1402,canvas);
    const observer=new ResizeObserver(resize); observer.observe(canvas); observers.set(target,observer); resize();
    // Keep arbitrary names and offers inside their slots without business-specific line breaks.
    for (const [item,minSize] of [[brand.querySelector('.lpt-name'),17],[offer.querySelector('.lpt-offer-title'),25]]) {
      if (!item) continue;
      let size=parseFloat(getComputedStyle(item).fontSize);
      while (size>minSize && item.scrollWidth>item.clientWidth+1) item.style.fontSize=(--size)+'px';
    }
  }
  window.MoLandingTitle={render};
  const start=()=>render(window.MO_LANDING_TITLE_CONFIG);
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();

