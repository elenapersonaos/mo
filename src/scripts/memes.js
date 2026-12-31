document.addEventListener('DOMContentLoaded',()=>{
    'use strict';
    const library={
      air:[
        ["meet","Dad with the AC on","Someone opens a window","He heard it from two floors away."],
        ["wait","Me waiting for the AC to make","that noise again for the technician","It rehearsed all night."],
        ["dog","Everyone says 78° is fine.","Nobody asked the guy in a fur coat.","He would like a word with management."],
        ["room","“Is it cold in here?”","The guest room we keep at 61°","The good blankets are in the closet."],
        ["tools","My plan to fix the heater","Step 1. Open this. Step 2. Call someone.","I found the phone charger."],
        ["grill","The upstairs bedroom","every day at 4 p.m.","Somehow the hallway is still January."],
        ["note","A love letter to my thermostat","We need some space.<br>Stop following<br>my schedule.","I came home early. The house did not."],
        ["cup","My hands in the office AC","This is a heater with a handle.","The coffee is strictly structural."]
      ],
      tidy:[
        ["dog","The cleaners: “We got all the dog hair.”","Me: “You got yesterday’s.”","He’s already started on tomorrow’s."],
        ["room","Three hours of cleaning.","Enjoy these nine seconds<br>before the kids get home.","Take a picture. It lasts longer."],
        ["meet","Doorbell rings","“It’s your mother.”","You have eight seconds to hide the laundry."],
        ["wait","Me waiting for the rest of the family","to notice the full trash can","We’re calling it an installation."],
        ["bath","I just cleaned this bathroom.","Please use the one at work.","The fancy towels are for looking at."],
        ["note","A note for my houseguests","If you see dust,<br>please write your name.<br>Skip the date.","We’ll pretend it happened this morning."],
        ["pasta","We cleaned the whole kitchen.","Somebody had the nerve to get hungry.","The pan was clean for eleven minutes."],
        ["home","Me cleaning before the cleaner comes","so they know I clean","The pre-clean is a competitive sport."]
      ],
      lawn:[
        ["yard","How Dad sees our front lawn","after mowing diagonally once","You have to book a tee time to get the mail."],
        ["meet","Watching the rain","Remembering I left the mower out","It’s getting a rinse."],
        ["wait","Me waiting for the grass seed","to grow where I actually put it","Meanwhile, the driveway is thriving."],
        ["dog","I spent all weekend filling holes.","The guy who put them there:","He calls it aeration."],
        ["grill","“I’ll mow right after lunch.”","Lunch, six hours later","You can’t rush a brisket."],
        ["flowers","A weed with one tiny flower","getting a full pardon from my wife","We’re a wildflower sanctuary now."],
        ["tools","Everything required to fix my mower","except the one socket I need","Last seen right here in 2018."],
        ["home","I cut the grass yesterday.","The grass: “Great. Same time today?”","Spring has entered the chat."]
      ],
      coffee:[
        ["latte","“I only have one coffee in the morning.”","","The other two are emotional support beverages."],
        ["meet","Before coffee","After one sip","The lights are on. Someone finally came home."],
        ["wait","Me waiting for the kettle","that I forgot to turn on","A watched pot needs electricity."],
        ["beans","The last three beans in the bag","trying to look like a full scoop","Shake it one more time."],
        ["dog","When somebody says “decaf”","after you’ve thanked them twice","Betrayal tastes a lot like coffee."],
        ["brew","Me: “I’m saving money brewing at home.”","Also me: buys a scale accurate to 0.1 g","I’ll break even in April of 2047."],
        ["note","My out-of-office message","Back in five minutes.<br>Or whenever<br>the coffee works.","Response times vary by roast."],
        ["bag","Them: “Just grab the essentials.”","Me:","Forgot the milk. Remembered the beans."]
      ],
      software:[
        ["wait","Me waiting for feedback on the file","they urgently needed yesterday","The file has been viewed zero times."],
        ["meet","“Great meeting.”","“Love you, bye.”","The client said it back. We’re in this together now."],
        ["note","The brief: “Just one tiny edit.”","New logo.<br>New colors.<br>Different company.","Should be done by lunch, right?"],
        ["tools","My file naming system","FINAL · FINAL2 · USE_THIS_ONE","Now accepting suggestions for version 43."],
        ["dog","When the client approves the first draft","and you’re scared to move","Nobody remind them they had another idea."],
        ["cup","“I sent the attachment.”","The attachment:","Just the signature and a very small logo."],
        ["room","My office at 5:00","My client’s feedback at 5:01","The comments have excellent timing."],
        ["grill","My laptop opening","the 400 MB “quick preview”","We can hear the fan in the next room."]
      ]
    };
    const assets={
      dog:'assets/optimized/dog.webp',flowers:'assets/optimized/tulips.webp',cup:'assets/optimized/latte.webp',
      pasta:'assets/optimized/pasta.webp',bones:'assets/campaign/meme-skeleton.webp',golf:'assets/optimized/golf.webp',
      room:'assets/optimized/living-room.webp',faces:'assets/optimized/kit-dog.webp',
      tools:'assets/optimized/tools.webp',grill:'assets/optimized/grill.webp',home:'assets/optimized/home.webp',
      bath:'assets/optimized/bathroom.webp',bag:'assets/optimized/bag.webp',beans:'assets/optimized/beans.webp',brew:'assets/optimized/brew.webp'
    };
    const descriptions={meet:'A startled terrier',dog:'A retriever on a sofa',room:'An empty living room',tools:'A wall of tools',grill:'Steaks on a hot grill',note:'A handwritten note on flowers',cup:'A cup of coffee',flowers:'Spring flowers',pasta:'A plate of pasta',wait:'A skeleton on a park bench',latte:'Three coffees',yard:'A manicured golf course',home:'A suburban home',bath:'A sparkling bathroom',bag:'A bag of coffee',brew:'Pour-over coffee',beans:'Coffee beans'};
    const pic=k=>'<img loading="lazy" decoding="async" src="'+assets[k]+'" alt="" draggable="false">';
    let brand=window.moBrand||window.moPlan.find(b=>b.key==='air');
    const artwork=i=>{
      const [kind,top,bottom]=library[brand.key][i];
      const pair='<b>'+top+'</b><b>'+bottom+'</b>';
      let look='room',markup;
      switch(kind){
        case 'meet':look='meet';markup='<span>'+pic('faces')+'</span><span>'+pic('faces')+'</span>'+pair;break;
        case 'wait':look='wait';markup='<b>'+top+'<br>'+bottom+'</b><span>'+pic('bones')+'</span>';break;
        case 'note':look='note';markup=pic('flowers')+'<b>'+top+'</b><i>'+bottom+'</i>';break;
        case 'latte':look='latte';markup='<b>'+top+'</b><span>'+['7:00 AM','7:12 AM','7:24 AM'].map(v=>'<i>'+pic('cup')+'<em>'+v+'</em></i>').join('')+'</span>';break;
        case 'yard':look='yard';markup=pic('golf')+pair;break;
        default:look=kind==='dog'?'fur':(['tools','bath','home','beans'].includes(kind)?'yard':'room');markup=pic(kind)+pair;
      }
      return '<span class="mm-art mm-'+look+'">'+markup+'</span>';
    };

    const prompts={
      air:['their dad','Let’s show Dad’s face when someone opens a window with the AC on.'],
      tidy:['a friend with a dog','Let’s show the dog getting a head start on tomorrow’s shedding just as the cleaners leave.'],
      lawn:['a dad who loves his lawn','Let’s show the golf course Dad sees after mowing one diagonal stripe.'],
      coffee:['a friend who lives on coffee','Let’s show what “just one coffee” looks like by 7:24 a.m.'],
      software:['a freelancer friend','Let’s show a skeleton waiting for feedback on a file the client needed yesterday.']
    };
    const list=document.querySelector('.meme-list');
    function render(b){
      brand=b;
      const [recipient,joke]=prompts[b.key];
      document.querySelector('#meme-ask').textContent='Mo, can you make a meme my customers would send to '+recipient+'?';
      document.querySelector('#meme-reply').textContent=joke+' I’ll put '+b.name+' on it so your name gets shared with the joke.';
      list.innerHTML=library[b.key].map((entry,i)=>
        '<figure><div class="meme-photo">'+artwork(i)+'</div><b style="background:'+b.color+'">'+b.name+'</b><figcaption>'+entry[3]+'</figcaption></figure>'
      ).join('');
    }
    render(brand);
    window.addEventListener('mo:brand',e=>render(e.detail));
});
