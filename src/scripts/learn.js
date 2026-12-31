document.addEventListener('DOMContentLoaded',()=>{
 const cases={
  air:{leads:[10,6,4],ids:[0,2,1],spend:180,counts:[2,3,1]},
  tidy:{leads:[10,6,5],ids:[1,0,2],spend:150,counts:[2,3,1]},
  lawn:{leads:[10,6,5],ids:[1,0,2],spend:90,counts:[3,5,2]},
  coffee:{leads:[24,12,9],interest:"Carts",sales:"Orders",ids:[0,2,1],spend:48,counts:[4,8,3],unit:'order',plural:'orders'},
  software:{leads:[24,16,12],interest:"Trials",sales:"Paid users",ids:[1,2,0],spend:240,counts:[3,6,4],unit:'customer',plural:'paying customers'}
 };
 const tests={
  air:['Come home|to warmth.', 'the feeling of walking into a warm house'],
  tidy:['Skip the|scrub.', 'the chore a customer gets to skip'],
  lawn:['Fresh cut.|Feet up.', 'the time a homeowner gets back'],
  coffee:['Your first|sip.', 'the first sip of the morning'],
  software:['Get client|sign-off.', 'the approval a freelancer needs']
 };
 const q=s=>document.querySelector(s);
 function render(b){
  b.adResults=cases[b.key];
  const {leads,interest="Inquiries",sales="Bookings",ids,spend,counts,unit='job',plural='bookings'}=cases[b.key];
  q('#ml-interest').textContent=interest;
  q('#ml-sales').textContent=sales;
  const costs=counts.map(n=>spend/n);
  const best=costs.indexOf(Math.min(...costs));
  const most=leads.indexOf(Math.max(...leads));
  const [headline,angle]=tests[b.key];
  const action=interest.toLowerCase();

  q('#ml-intro').textContent='More '+interest.toLowerCase()+' don’t always mean more '+plural+'. Give Mo your results and ad costs. He’ll show you which ad to keep and draft a new one to test.';
  const outcomeLabel=i=>counts[i]===1?'booking':plural;
  q('#ml-ask').textContent='I spent $'+spend+' on each ad. '+ids.map((_,i)=>
   'Ad '+(i+1)+' got '+leads[i]+' '+interest.toLowerCase()+' and '+counts[i]+' '+outcomeLabel(i)+'.'
  ).join(' ')+' Can you make me a new version to test?';
  q('.ml-sample').textContent='Sample results for '+b.name;
  q('.ml-results').innerHTML=ids.map((id,i)=>
   '<div class="ml-result'+(i===best?' ml-best':'')+'">'+window.moArt(b,id)+
   '<b>Ad '+(i+1)+'</b><small>'+leads[i]+' '+interest.toLowerCase()+'</small><small>'+counts[i]+' '+(counts[i]===1?'booking':b.key==='software'?'paid':plural)+'</small>'+
   '<strong>$'+costs[i]+'</strong><small>per '+unit+'</small></div>'
  ).join('');
  q('#ml-verdict').textContent='I’d keep Ad '+(best+1);
  q('#ml-why').textContent='Ad '+(most+1)+' got the most '+action+', but Ad '+(best+1)+' brought in more '+plural+' for the same money.';
  q('#ml-cost').textContent='I divided $'+spend+' by '+counts[best]+' '+plural+'. That’s $'+costs[best]+' per '+unit+', compared with $'+costs[most]+' for Ad '+(most+1)+'.';
  q('#ml-plan').textContent='I’d keep the offer and design. I’d change just the headline to focus on '+angle+'.';
  q('.ml-variants').innerHTML=[['Keep · Ad '+(best+1),b.lines[ids[best]]],['Test · New headline',headline]].map(([label,line])=>
   '<figure><figcaption>'+label+'</figcaption>'+window.moArt(b,ids[best],line)+'</figure>'
  ).join('');
  q('#ml-check').textContent='Run both with the same budget and audience. Send me the results so we can see if the new ad beats $'+costs[best]+' per '+unit+'.';
 }
 render(window.moBrand);
 window.addEventListener('mo:brand',e=>render(e.detail));
});
