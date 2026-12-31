(() => {
  'use strict';
  // Illustrative public offers, unrelated to the example businesses.
  const examples = {
    tidy: {
      localAsk: 'Mo, we clean homes in three towns. How do I show what our $99 visit covers?',
      localOutcome: 'Homeowners in {town} can see exactly which rooms $99 covers before they call.',
      rivalAsk: 'Mo, here are three other cleaners’ sites. Why pick my $99 clean?',
      rivalOutcome: 'None of these offers names the rooms. Yours lets people compare the work behind the price.',
      query: 'house cleaning', page: 'House cleaning', offer: '$99 for one kitchen and two bathrooms.',
      field: 'Which rooms?', sites: [
        ['Neat', '$89 clean', 'Start your week with an $89 home clean.'],
        ['Bloom', 'From $105', 'Home cleaning from $105 per visit.'],
        ['Linen', '$95 visit', 'Freshen up your home for $95.']
      ], idea: 'One kitchen and two bathrooms for $99.'
    },
    lawn: {
      localAsk: 'Mo, we added three towns to our route. Can you show families where we mow?',
      localOutcome: 'Homeowners in {town} can see you serve their area and what the first mow costs.',
      rivalAsk: 'Mo, compare these three lawn care sites. What should I say about our $49 mow?',
      rivalOutcome: 'The other offers leave cleanup open. Your customer knows who handles the clippings.',
      query: 'lawn mowing', page: 'Lawn mowing', offer: '$49 first mow with edging and cleanup.',
      field: 'Cleanup?', sites: [
        ['Turf', '$45 mow', 'Book your first lawn cut for $45.'],
        ['Leaf', 'From $50', 'Request a mow starting at $50.'],
        ['Grove', '$55 cut', 'A fresh cut for $55 per visit.']
      ], idea: 'First mow, edging and cleanup for $49.'
    },
    air: {
      localAsk: 'Mo, how can homeowners in Temecula, Murrieta and Menifee find Canyon Air’s $79 tune-up?',
      localOutcome: 'Homeowners in {town} can see that one $79 visit doesn’t require a membership.',
      rivalAsk: 'Mo, here are three AC companies’ sites. How can I make our $79 offer stand out?',
      rivalOutcome: 'All three leave the membership question open. Your headline answers it before someone calls.',
      query: 'AC tune-up', page: 'AC tune-ups', offer: '$79 for one system. No membership required.',
      field: 'Plan needed?', sites: [
        ['Breeze', '$69 visit', 'Book a $69 seasonal maintenance visit.'],
        ['Summit', '$89 service', 'Get your AC ready for summer for $89.'],
        ['Peak', '$75 check', 'Schedule a $75 check on one AC unit.']
      ], idea: '$79 AC tune-up. No membership required.'
    },
    coffee: {
      localAsk: 'Mo, we sell coffee online. What should shoppers see when they search for delivery?',
      localOutcome: 'Shoppers in {town} can see the weight, price and whole bean option before they click.',
      rivalAsk: 'Mo, here are three roasters’ sites. How do I show what people get for $18?',
      rivalOutcome: 'The other blends list a price without a weight. Yours gives shoppers a way to compare value.',
      query: 'coffee delivery', page: 'House Blend', offer: '$18 for a 12 oz bag of whole beans.', online: true,
      field: 'Bag size?', sites: [
        ['Dawn', '$16 blend', 'Try our $16 morning blend.'],
        ['Cedar', '$19 bag', 'Order our dark roast for $19 a bag.'],
        ['Slope', '$20 roast', 'Fresh whole beans for $20.']
      ], idea: '12 oz of whole bean House Blend for $18.'
    },
    software: {
      localAsk: 'Mo, what should freelancers see when they search for a client portal?',
      localOutcome: 'A freelancer in {town} can see what the portal does and how long they have to try it.',
      rivalAsk: 'Mo, these three sites all offer free trials. What should I say about ours?',
      rivalOutcome: 'Only your headline tells freelancers how much time they have to test a real project.',
      query: 'client portal', page: 'A client portal for freelancers', offer: 'Share files and get approvals. Try it free for 14 days.', online: true,
      field: 'Trial length?', sites: [
        ['Frame', 'Try free', 'Try our client workspace for free.'],
        ['Stack', 'Free trial', 'Start a free trial and invite a client.'],
        ['Draft', 'Test free', 'Test our approval tools at no charge.']
      ], idea: 'Try Briefly free for 14 days.'
    }
  };
  document.addEventListener('DOMContentLoaded', () => {
    const google = document.getElementById('google');
    const rivals = document.getElementById('rivals');
    if (!google || !rivals) return;
    const inMap = selector => google.querySelector(selector);
    const inTable = selector => rivals.querySelector(selector);
    const towns = [...google.querySelectorAll('[data-town]')];
    const googleCopy = {
"air":["Need an AC tune-up?","If homeowners can’t tell you serve their town, they may call someone else. Mo drafts a page for each town with your price and how to book.","AC tune-ups in {town}","$79 for one working AC. No membership needed. Tell us your ZIP code and preferred day.","Request a tune-up"],
"tidy":["Need a house cleaner?","Someone looking for a cleaner wants to know if you cover their neighborhood and what’s included. Mo drafts a page for each town with those answers.","House cleaning in {town}","Your first clean is $99 for one kitchen and two bathrooms. Send your ZIP code for a quote.","Request a quote"],
"lawn":["Need your lawn mowed?","Neighbors may pass you by if they can’t tell whether you mow on their block. Mo drafts a page for each town with your price and how to check your route.","Lawn mowing in {town}","Your first mow is $49, including edging and cleanup. Send your nearest cross street to check our route.","Check my address"],
"coffee":["Looking for whole beans?","Shoppers may search for whole beans before they know your shop. Mo drafts a product page that tells them how the coffee tastes, what a bag costs and how to order.","House Blend whole bean coffee","Taste cocoa and caramel in every cup. Order a 12 oz bag of whole beans for $18.","Shop House Blend",["whole bean coffee online","coffee with cocoa notes","12 oz whole bean coffee"]],
"software":["Need client approval?","Freelancers may search for a way to get designs approved before they know your app. Mo drafts a page that shows how it works and how to try it.","Client approvals for freelancers","Share one link so clients can review files and approve designs. Try Briefly free for 14 days.","Start free trial",["client approval software","share designs with clients","client portal for freelancers"]]
};
    const rows = [...rivals.querySelectorAll('[data-site]')];
    const map = inMap('.mx-map'), query = inMap('.mx-query span');
    const quote = inTable('.mx-quote'), insight = inTable('.mx-idea');
    const press = (buttons, n) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    let brand, item, cityIndex, siteIndex;
    function setBrand(b) {
      brand = b;
      item = examples[b.key];
      cityIndex = siteIndex = -1;
      for (const section of [google, rivals]) {
        section.style.setProperty('--mx-brand', b.color);
        section.style.setProperty('--mx-paper', b.bg);
      }
      const data=googleCopy[b.key];
      inMap('#mx-local-title').textContent='Will they find you on Google?';
      inMap('.mx-copy .lead').textContent=data[1];
      inMap('.g-draft p').textContent=data[3];
      inMap('.g-scope').textContent=item.online
        ? 'You publish the page. Google Search management and tracking are separate from the $27 pass.'
        : 'You publish the page. Google Search, Maps and Business Profile management are separate from the $27 pass.';
      map.hidden=!!item.online;
      google.classList.toggle('g-online',!!item.online);
      inTable('.mx-ask p').textContent = item.rivalAsk;
      inTable('.mx-outcome').textContent = item.rivalOutcome;
      inMap('.mx-mark').textContent = b.name[0];
      inTable('.mx-field').textContent = item.field;
      rows.forEach((row, i) => {
        const [name, offer] = item.sites[i];
        row.children[0].textContent = name;
        row.children[1].textContent = offer;
        row.setAttribute('aria-label', name + ', ' + offer + '. ' + item.field + ' Unclear. Read sample offer.');
      });
      insight.querySelector('span').textContent = 'Mo’s headline for ' + b.name;
      insight.querySelector('strong').textContent = item.idea;
    }
    function mapView(city) {
      if(city===cityIndex)return;
      cityIndex=city;
      press(towns,city);
      const town=towns[city].textContent.trim(),data=googleCopy[brand.key];
      query.textContent=item.online?data[5][city]:item.query+' in '+town;
      inMap('.mx-source').textContent=brand.name;
      const title=data[2].replace('{town}',town);
      inMap('.g-draft h3').textContent=title;
      inMap('.mx-hit strong').textContent=title;
      inMap('.mx-hit p').textContent=item.offer;
    }
    function excerpt(index) {
      if (index === siteIndex) return;
      siteIndex = index;
      press(rows, index);
      const [site, , words] = item.sites[index];
      quote.querySelector('span').textContent = site.toLowerCase() + '.example';
      quote.querySelector('q').textContent = words;
    }
    setBrand(window.moBrand || window.moPlan[0]);
    mapView(0);
    excerpt(0);
    towns.forEach((button, i) => button.addEventListener('click', () => mapView(i)));
    rows.forEach((button, i) => button.addEventListener('click', () => excerpt(i)));
    window.addEventListener('mo:brand', e => {
      if (!examples[e.detail?.key]) return;
      setBrand(e.detail);
      mapView(0);
      excerpt(0);
    });
  });
})();
