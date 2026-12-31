// Render the same ad thumbnails and branded meme in every chat preview.
(() => {
  'use strict';
  const plan=window.moSamples;
  const color=b=>'--brand:'+b.color+';--paper:'+b.bg;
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
