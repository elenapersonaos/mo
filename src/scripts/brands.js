(()=>{
const photos={
 room:'assets/optimized/interior.webp',bath:'assets/optimized/bathroom.webp',dog:'assets/optimized/dog.webp',lawn:'assets/optimized/home.webp',evening:'assets/campaign/thumbs/ad-comfort-384.webp',grass:'assets/optimized/golf.webp',ac:'assets/optimized/technician.webp',tech:'assets/campaign/thumbs/ad-price-384.webp',bag:'assets/optimized/bag.webp',brew:'assets/optimized/brew.webp',beans:'assets/optimized/beans.webp'
};
const plan=[
 {key:'tidy',tab:'Cleaning',name:'Tidy Club',color:'#10503d',bg:'#ccefdc',price:'$99',label:'First clean',cta:'Request a quote',
 photos:['room','bath','dog'],lines:['Take back|Saturday.','First clean.|Only $99.','Fur|happens.'],
 brief:'We have room for two more clients this week. Help me sell a $99 first clean for one kitchen and two bathrooms.',
 strategy:'Let’s lead with the weekend they get back. Then show exactly which rooms $99 covers.',
 why:['Sell the free Saturday.','Make the price clear.','Start with a familiar face.'],
 notes:['Give busy homeowners a reason to put the mop down and call.','One kitchen and two bathrooms for $99 answers the first question before they ask.','A dog on the sofa gives pet owners a reason to stop scrolling.'],
 title:'Your first clean for $99',detail:'One kitchen. Two bathrooms. A Saturday you can spend somewhere else.',more:'Send your ZIP code and preferred day. We’ll check our route and confirm what’s included before you book.',
 replies:[['Rooms','Does the $99 cover my whole house?','It covers one kitchen and two bathrooms on your first visit. Which other rooms would you like us to quote?'],['Availability','Any openings this week?','What’s your ZIP code and which day works best? I’ll check the route before confirming a time.'],['Pets','I have two dogs. Is that OK?','Thanks for the heads-up. Is there a separate space for them during the clean? I’ll check the arrangements with the crew.']]},
 {key:'lawn',tab:'Lawn care',name:'Fieldwork',color:'#093e2a',bg:'#dcf785',price:'$49',label:'First mow',cta:'Get a lawn quote',
 photos:['lawn','evening','lawn'],lines:['Goodbye,|tall grass.','Your first|mow for $49.','Mow. Edge.|Clean up.'],
 brief:'I’m adding homes to our mowing route. The first mow is $49 and includes edging and cleanup.',
 strategy:'Show the view from the curb, then answer what happens to the edges and the clippings.',
 why:['Show the finish.','Lead with the first visit.','Spell out what gets done.'],
 notes:['The photo shows homeowners what they want to come home to.','Make it clear when the $49 rate applies.','List the three jobs so a homeowner can compare quotes.'],
 title:'Your first mow for $49',detail:'We mow, edge and clean up the clippings. You get the view.',more:'Share your ZIP code and a little about your yard. We’ll check our route and confirm a quote before scheduling.',
 replies:[['Cleanup','Do you take care of clippings?','Yes. Your $49 first mow includes edging and cleanup. What ZIP code is the lawn in?'],['Service area','Do you come to my neighborhood?','Send your ZIP code and nearest cross street and I’ll check the route for you.'],['Next visit','Is every visit $49?','The $49 rate is for your first mow. How often would you like us to come back? I can check the ongoing price.']]},
 {key:'air',tab:'HVAC',name:'Canyon Air',fullName:'Canyon Air Heating & Cooling',color:'#073c30',bg:'#ffc568',price:'$79',label:'Tune-up',cta:'Request a tune-up',
 photos:['tech','ac','evening'],lines:['One system.|One price.','Know what’s|included.','Cold nights.|Warm home.'],
 brief:'I have two openings on Thursday. I want to book $79 tune-ups for one heater or AC. No membership needed.',
 strategy:'Put $79 up front. Then try the details of the visit and the feeling of walking into a warm house.',
 why:['Lead with the price.','Show what’s included.','Start with comfort.'],
 notes:['A homeowner comparing quotes can spot the $79 price before they tap.','Put the inspection and written findings front and center.','Show what a heating customer wants at the end of the day.'],
 title:'$79 heating or AC tune-up',detail:'One working heater or AC. Written findings. No membership required.',more:'Serving Temecula, Murrieta and Menifee. Tell us your ZIP code, system and preferred day. We’ll confirm a time. Repairs are quoted separately.',
 replies:[['Price','What does the $79 include?','We inspect one working heater or AC and give you written findings. Repairs are quoted separately. Which system needs a check?'],['Membership','Do I have to join a plan?','No membership required. You can book a single visit for $79. What day works for you?'],['Schedule','Can you check my AC on Thursday?','I can check Thursday for you. What’s your ZIP code, and would morning or afternoon work better?']]},
 {key:'coffee',tab:'Online coffee store',name:'Daymark Coffee',color:'#713015',bg:'#fee8c6',price:'$18',label:'House Blend',cta:'Shop House Blend',
 photos:['bag','brew','beans'],lines:['A better|morning.','Worth waking|up for.','Cocoa meets|caramel.'],
 brief:'I sell a 12 oz bag of whole bean coffee online for $18. Help me introduce House Blend to people who brew at home.',
 strategy:'Put the bag in their kitchen. Give them a reason to try it with tasting notes they can picture.',
 why:['Make the bag familiar.','Sell the morning ritual.','Describe the first sip.'],
 notes:['Put House Blend where shoppers can picture it every morning.','A slow pour gives someone a moment to imagine making their own cup.','Caramel and cocoa tell people more than “great taste.”'],
 title:'House Blend · $18',detail:'12 oz of whole bean coffee with notes of caramel and cocoa.',more:'Grind just before brewing. Choose House Blend for your next morning cup and check delivery options at checkout.',
 replies:[['Grind','Is it ground coffee?','House Blend comes as whole beans in a 12 oz bag for $18. What do you use to brew at home?'],['Taste','What does it taste like?','Look for cocoa and caramel notes in House Blend. What flavors do you usually enjoy?'],['Shipping','When will it arrive?','What’s your delivery ZIP code? I can check shipping options before you order.']]},
 {key:'software',tab:'Software',name:'Briefly',color:'#282371',bg:'#dadbff',price:'14 days',label:'Free trial',cta:'Start free trial',
 photos:[null,null,null],lines:['Less chasing.|More doing.','Where’s the|latest file?','One link.|All approved.'],
 brief:'I built a client portal for freelancers. Give people a reason to try Briefly free for 14 days.',
 strategy:'Open with a real headache. The client approved the wrong file. Show how one shared link can prevent it.',
 why:['Show the workflow.','Name the problem.','Make the next step small.'],
 notes:['Move one file from shared to approved so clients see exactly what changes.','Freelancers know the feeling of sending the same attachment three times.','Invite them to test one client project during the 14-day trial.'],
 title:'Try Briefly free for 14 days',detail:'Share files and collect client approvals in one place, with one link.',more:'Start with a single project. Add a file, send the link and see which version your client approves.',
 replies:[['Trial','How long can I try it?','The free trial runs for 14 days. Do you have a project you’d like to try with a client?'],['Files','Can I send the latest file?','Yes. Add it to your client portal and share one link. Would you like help setting up your first project?'],['Approvals','How does feedback work?','Your client can review the file and approve it in the portal. What does your process look like today?']]}
];
plan.forEach(b=>b.photos=b.photos.map(k=>photos[k]));
window.moPlan=plan;
})();

// Each example follows the same customer from the first offer to the next visit or purchase.
(()=>{
 const extra={
  air:{
   path:['$79 tune-up','Repair quote','Future visits'],
   opportunity:'A first visit can turn into a repair or a replacement when the time comes.',
   ideas:[
    ['Right here|in the valley.','Show up as the local choice.','Name the towns you serve so the right neighbors know who to call.'],
    ['No membership|required.','Answer the objection.','Customers can book one visit without joining a maintenance plan.'],
    ['Your system.|Your season.','Give them a choice.','Let the homeowner choose the heater or the AC they want checked.']
   ],
   follow:['I’ll check with my partner.','Still interested in the $79 tune-up? I can check our next openings if you’d like.'],
   close:['Two openings on Thursday.','What would you like to book?','Homeowners in Temecula, Murrieta and Menifee',['Tune-ups','Repairs','Replacements'],['a $79 tune-up for one AC or heater','AC repair appointments','estimates for a new HVAC system'],1],
   clip:['A look inside a tune-up','Here’s what we inspect on a $79 visit, from the outdoor unit to the thermostat. You get our findings in writing.']
  },
  tidy:{
   path:['First clean','Return visit','Regular client'],
   opportunity:'Give a family their Saturday back once. They might want that help every other week.',
   ideas:[
    ['One kitchen.|Two baths.','Define the first visit.','Make it easy to see which rooms the first clean covers.'],
    ['Company|coming?','Give them a deadline.','Invite the person hosting dinner to take cleaning off their to-do list.'],
    ['Put down|the mop.','Show the alternative.','Lead with a clean home and time to spend with the people in it.']
   ],
   follow:['I need to check my calendar.','Would you like me to check a couple of dates for your first clean? Send your ZIP and the days that work for you.'],
   close:['Two openings on Thursday.','What would you like to book?','Busy homeowners in my area',['First cleans','Deep cleans','Weekly visits'],['a $99 first clean for a kitchen and two bathrooms','a whole-home deep clean','weekly home cleaning'],1],
   clip:['The last five minutes','Watch us finish a kitchen, from the cooktop to that last fingerprint on the faucet. Which spot in your kitchen is always the first to get dirty?']
  },
  lawn:{
   path:['First mow','Next cut','Weekly route'],
   opportunity:'A first mow gives a new neighbor a reason to join your weekly route.',
   ideas:[
    ['On your|block.','Make the route local.','Ask for a ZIP code so you can group nearby jobs together.'],
    ['Your weekend|is yours.','Sell the time back.','Show what a homeowner could do with a free Saturday morning.'],
    ['Right to|the edge.','Show the detail.','A neat line along the walk shows what edging adds to a regular cut.']
   ],
   follow:['Let me take a look outside.','Still need a hand with the yard? Send your ZIP and I’ll check when we’re on your block.'],
   close:['Room on Thursday’s route.','What would you like to book?','Homeowners near my weekly route',['First mows','Weekly cuts','Cleanups'],['a $49 first mow with edging and cleanup','weekly mowing','a one-time yard cleanup'],1],
   clip:['Watch the edge appear','Here’s what a clean edge does for the whole front yard. Edging and cleanup are included in your first $49 mow.']
  },
  coffee:{
   path:['First bag','Next order','Regular buyer'],
   opportunity:'Give them a blend they look forward to and the next bag is an easy decision.',
   ideas:[
    ['12 ounces.|Whole bean.','Show what ships.','Answer the size and grind questions before anyone needs to ask.'],
    ['Fresh start.|Just $18.','Put the price up front.','Let new customers see the price before they reach the cart.'],
    ['Brew it|your way.','Make it personal.','Connect the new blend to a routine the customer already loves.']
   ],
   follow:['I’ll think about it.','Still looking for your next bag? Tell me how you brew and I’ll help you decide if House Blend is a good fit.'],
   close:['Your next order starts here.','What do you want to sell?','People who brew coffee at home',['House Blend','Gift boxes','Refills'],['an $18 bag of House Blend coffee','a coffee gift box','a second bag of coffee for returning customers'],2],
   clip:['From bag to first sip','A little look at our morning pour-over. Today we’re brewing House Blend for those caramel and cocoa notes.']
  },
  software:{
   path:['Free trial','First project','Paid plan'],
   opportunity:'One approval on a real project gives a freelancer a reason to keep using the tool.',
   ideas:[
    ['One link.|Fewer emails.','Make the handoff easy.','Show how clients use one link instead of searching their inbox.'],
    ['14 days.|Try it free.','Make the trial clear.','A specific trial window makes the next step easy to understand.'],
    ['Feedback|in one place.','Show the payoff.','Give clients and freelancers one shared place to review a project.']
   ],
   follow:['I’ll try it on another project.','Have a project in mind for your trial? I can walk you through sharing the first file with a client.'],
   close:['A new week of signups.','What do you want to promote?','Freelancers who work with clients',['Free trial','Live demo','Paid plan'],['a 14-day free trial of Briefly','a live demo of our client portal','a paid plan for our client portal'],3],
   clip:['From shared to approved','Here’s a client reviewing a file and approving it in Briefly. One link takes them straight to the current version.']
  }
 };
 // Short, concrete handoffs between the plan and each finished example.
 const plans={
  air:['our $79 tune-up','Let’s show homeowners in Temecula, Murrieta and Menifee what $79 covers. I’ll draft an ad, a visit request form and a reply.',['$79 ads','Visit request','Time options'],'Your customer can see the price and ask for a spot without calling to find out what it costs.'],
  tidy:['our $99 first clean','I’ll show busy families how to get Saturday back, spell out which rooms $99 covers and draft a reply to check their ZIP code.',['Cleaning ads','Room details','Quote reply'],'People can see exactly what they’ll get before they ask for a quote.'],
  lawn:['our $49 first mow','I’ll make ads for the $49 mow, list edging and cleanup on your page and draft a reply asking where the lawn is.',['$49 ads','Service list','ZIP request'],'You can check whether a new customer fits your route before you offer a time.'],
  coffee:['our $18 House Blend','I’ll show the bag in a morning coffee ad, write the tasting notes for your store and draft an answer about the grind.',['Coffee ads','Tasting notes','Grind details'],'A shopper can tell if these beans suit their morning routine before they order.'],
  software:['our 14-day free trial','I’ll show a freelancer chasing down the right file, write a page for your free trial and draft a reply about sharing a first project.',['Trial ads','Signup page','First project'],'A freelancer can picture how to use Briefly with a client before signing up.']
 };
 for(const b of window.moPlan){
  [b.topic,b.planReply,b.planSteps,b.takeaway]=plans[b.key];
  const m=extra[b.key];
  Object.assign(b,{path:m.path,opportunity:m.opportunity,close:m.close,clip:m.clip});
  b.replies.push(['Follow-up',...m.follow]);
  for(const [i,[line,why,note]] of m.ideas.entries()){
   b.lines.push(line); b.why.push(why); b.notes.push(note); b.photos.push(b.photos[[1,0,2][i]]);
  }
 }
 const hvac=window.moPlan.find(b=>b.key==='air');
 hvac.brief='Mo, help me fill Thursday with $79 tune-ups. One heater or AC, no membership required.';
 hvac.strategy='Let’s reach local homeowners with one easy first visit. $79 for a heater or AC, no membership required.';
 hvac.artwork={1:'assets/campaign/thumbs/ad-included-384.webp',3:'assets/campaign/thumbs/ad-local-384.webp',4:'assets/campaign/thumbs/ad-membership-384.webp',5:'assets/campaign/thumbs/ad-system-choice-384.webp'};
 window.moBrand=hvac;
})();
