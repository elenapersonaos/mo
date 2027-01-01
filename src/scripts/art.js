// Render the same ad thumbnails and branded meme in every chat preview.
(() => {
  'use strict';
  const color=b=>'--brand:'+b.color+';--paper:'+b.bg;
  const software='<span class="mini-ui"><i></i><b>Client review</b><span>Brand guide <em>Approved</em></span><span>Logo files <em>Shared</em></span><span>Home page <em>Approved</em></span></span>';
  // Keep every piece separate so the studio can assemble the same ad seen in chat.
  function summerPoster(brand,i){
    const {image,lines}=brand.posters[i];
    return `<span class="creative summer summer-${i}" role="img" aria-label="${brand.name}. ${lines.join(' ')} ${brand.price} AC tune-up. Book now.">
      <img class="summer-photo" src="${image}" alt="" draggable="false" loading="lazy">
      <span class="summer-logo"><svg viewBox="0 0 32 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round">
        <path d="M2 8C11 8 9 2 18 2h11M3 15c10 0 9-7 17-7h6M8 21c7 0 8-7 15-7"/>
      </svg>${brand.name}</span>
      <span class="summer-title"><b>${lines[0]}</b><em>${lines[1]}</em>
        <svg aria-hidden="true" viewBox="0 0 102 14"><path pathLength="1" d="M3 11Q41 -1 99 6" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>
      </span>
      <span class="summer-seal"><b>${brand.price}</b>AC tune-up</span>
      <span class="summer-book">Book now <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3 13 13 3M3 3h10v10" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></span>
    </span>`;
  }
  function art(b,i=0,headline=b.lines?.[i]){
   if(b.posters)return summerPoster(b,i);
   if(b.artwork?.[i])return '<span class="creative print-ad" style="'+color(b)+'"><img src="'+b.artwork[i]+'" alt="'+b.name+' · '+b.lines[i].replace('|',' ')+'" draggable="false"></span>';
   const pic=b.photos[i];
   const file=pic?'<img src="'+pic+'" alt="" draggable="false">':software;
   const [a,z]=headline.split('|');
   const price=b.key==='software'?'Free for 14 days':b.price+' '+b.label.toLowerCase();
   const brand='<span class="art-brand">△ '+b.name+'</span>';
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

  window.moMeme = brand => {
    const [kind,top,bottom,caption]=brand.meme;
    const pic=src=>'<img alt="" src="'+src+'" draggable="false">';
    const labels='<b>'+top+'</b><b>'+bottom+'</b>';
    let style=kind, art;
    switch(kind){
      case 'meet': {
        const panel='<span>'+pic('assets/optimized/kit-dog.webp')+'</span>';
        art=panel+panel+labels;
        break;
      }
      case 'wait':
        art='<b>'+top+'<br>'+bottom+'</b><span>'+pic('assets/campaign/meme-skeleton.webp')+'</span>';
        break;
      case 'latte':
        art='<b>'+top+'</b><span>'+['7:00 AM','7:12 AM','7:24 AM'].map(time=>
          '<i>'+pic('assets/optimized/latte.webp')+'<em>'+time+'</em></i>').join('')+'</span>';
        break;
      case 'yard':
        art=pic('assets/optimized/golf.webp')+labels;
        break;
      case 'dog':
        style='fur';
        art=pic('assets/optimized/dog.webp')+labels;
        break;
    }
    return '<figure><div class="meme-photo"><span class="mm-art mm-'+style+'">'+art+
      '</span></div><b style="background:'+brand.color+'">'+brand.name+'</b><figcaption>'+caption+'</figcaption></figure>';
  };
})();
