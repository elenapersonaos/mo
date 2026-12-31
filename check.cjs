const fs=require('fs'), assert=require('node:assert/strict'),vm=require('vm');
const page=fs.readFileSync('preview.html','utf8'),read=n=>fs.readFileSync('src/scripts/'+n+'.js','utf8')
const scripts=[...page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);scripts.forEach(s=>new Function(s));
const answer=page.split('<article class="ml-answer"')[1].split('</article>')[0]
let lastPart=-1
for(const part of ['class="mo-face"','>Mo</span>','id="ml-verdict"','id="ml-why"','class="ml-results"','id="ml-cost"','class="ml-variants"','id="ml-check"']){
 const i=answer.indexOf(part);assert(i>lastPart,part);lastPart=i
}
for(const removed of ['class="lead-map"','data-source="','class="flow-control"','One request. Four companies.'])assert(!page.includes(removed))
const replies=[...page.matchAll(/<article class="(?:mo-output|ml-answer)" aria-label="Mo’s answer">([\s\S]*?)<\/article>/g)].map(m=>m[1])
const examples=['journey','single-art','ff-demo','era-track','week-content','meme-list','dest-comparison','flow-draft','mx-local-demo','id="answer"','ml-variants','mx-compare']
assert.equal(replies.length,examples.length)
examples.forEach((key,i)=>{
 const reply=replies[i]
 assert(reply.includes('class="mo-face"')&&reply.indexOf('>Mo</span>')>0&&reply.indexOf(key)>reply.indexOf('>Mo</span>'),key)
 assert(!reply.includes('class="brief-chat"'))
})
let pos=0
for(let id of ['hero-title','story','ads','feeds','shift','week','social','destination','direct','google','order','moCart']){let j=page.indexOf('id="'+id+'"');assert(j>pos,id);pos=j}
for(let s of ['Copy form text','Making your meme','pagecopy','Your offer ↗','data-mode="','local search\',\n      duration:'])assert(!page.includes(s),s);
assert.equal((page.match(/data-agent="/g)||[]).filter(Boolean).length>=7,true)
class El{
 constructor(){this.style={setProperty(k,v){this[k]=v}};this.dataset={};this.value=this.placeholder=this.textContent='';this.children=[];this.classList={add(){},toggle(){}};this.cells=[{},{},{animate(){}}]}
 querySelector(k){return q(k)} querySelectorAll(k){return all(k)} setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]}addEventListener(k,f){this[k]=f}append(...kids){this.children.push(...kids)}prepend(){}replaceWith(){}animate(){}replaceChildren(...a){this.children=a}insertAdjacentHTML(){}cloneNode(){return new El()}focus(){}showModal(){this.open=true}close(){this.open=false}contains(){return false}
}
const els={},q=s=>els[s]??=new El(),lists={},all=s=>lists[s]??=[],choices=[17,27,37].map(v=>Object.assign(new El(),{value:v,nextElementSibling:new El()}))
lists['#setup .setup-steps li']=[new El(),new El(),new El()];lists.input=choices;lists['.dest-comparison tbody tr']=[new El(),new El(),new El()]
lists['.brand-toggle']=Array.from(page.matchAll(/class="brand-toggle"/g),()=>new El());assert(lists['.brand-toggle'].length>=12);assert(!page.includes('class="sample-pills'));assert(!page.includes('Sample group chat'))
lists['[data-site]']=Array.from({length:3},()=>Object.assign(new El(),{children:[new El(),new El()]}))
lists['[data-town]']=[Object.assign(new El(),{textContent:'Temecula'})]
assert.match(page,/id="mx-rival-title">[^<]+<\/h2>\s*<p class="lead">/)
assert(!page.includes('mx-clock'))
const docEvents={},events={},scenes={}
global.document={getElementById:q,querySelector:q,querySelectorAll:all,createElement:()=>new El(),createTextNode:v=>v,addEventListener(k,f){(docEvents[k]??=[]).push(f)}}
global.matchMedia=()=>({matches:false});global.CustomEvent=class{constructor(type,opt){this.type=type;this.detail=opt.detail}}
global.window={addEventListener(k,f){(events[k]??=[]).push(f)},dispatchEvent(e){for(let f of events[e.type]||[])f(e)},moScene(o){scenes[o.label]=o;o.render(0,false);return{cancel(){},finish(){o.render(o.duration,true)},replay(){o.render(0,false)}}}}
vm.runInThisContext(scripts[0]);for(let n of ['brands','weeks','captions','ads','main','campaign','memes','learn','extras'])vm.runInThisContext(read(n))
const observed=new Map()
global.IntersectionObserver=window.IntersectionObserver=class{
 constructor(callback){this.callback=callback}
 observe(target){observed.set(target,this.callback)}
 unobserve(target){observed.delete(target)}
}
for(const target of [q('.pass-recap'),q('.setup-steps')]){
 target.stack=new Set()
 target.classList=target.stack
 target.stack.remove=k=>target.stack.delete(k)
}
for(let f of docEvents.DOMContentLoaded)f();
assert(!page.includes('recap-control')&&!page.includes('setup-control'))
assert(!read('campaign').includes('caption.textContent'))
for(const target of [q('.pass-recap'),q('.setup-steps')]){
 let calls=0
 for(const ratio of [0,.15,.45,1,0,.6]){
  const cb=observed.get(target)
  if(cb){cb([{target,isIntersecting:ratio>0,intersectionRatio:ratio}]);if(ratio>=.38)calls++}
  assert.equal(target.stack.has('is-stacked'),calls===0)
 }
 assert.equal(calls,1);assert(!observed.has(target))
}
const mem=read('memes'),lib=vm.runInNewContext(mem.slice(mem.indexOf('const library='),mem.indexOf('const assets='))+';library')
const feeds=read('feeds'),pairs=vm.runInNewContext(feeds.slice(feeds.indexOf('const versions='),feeds.indexOf('const lanes='))+';versions')
for(let [i,b] of window.moPlan.entries()){
 const clicked={dataset:{brand:String(i)},closest:()=>null}
 for(let f of docEvents.click)f({target:{closest:s=>s==='[data-brand]'?clicked:null}})
 for(const t of [0,1200,5300]){scenes['campaign brief'].render(t,false);assert.equal(q('#insight').textContent,window.moExamples[b.key].reply.join(' '))}
 for(let j=0;j<b.replies.length;j++){q('.reply-switch').onclick({target:{closest:()=>({dataset:{question:j}})}});assert.equal(q('#answer').textContent,b.replies[j][2])}
 assert.equal(q('#story-brow').textContent,window.moExamples[b.key].brow)
 assert(q('#story-title').textContent.includes('Mo'))
 assert.equal(q('#setup-brief').textContent.slice(0,3),'Mo,')
 assert(q('#meme-ask').textContent.endsWith('?'))
 assert(q('#meme-reply').textContent.includes(b.name))
 assert(q('#week-ask').textContent.includes(b.topic))
 assert(q('#week-ask').textContent.endsWith('?'))
 assert(q('#week-reply').textContent.includes('Friday.') && q('#week-reply').textContent.includes(b.name))
 assert(page.includes('<p id="week-ask">Mo, how can I promote our $79 tune-up'))
 assert(q('.ad-inquiry p').textContent.endsWith('?”'))
 assert(q('.ad-pitch .lead').textContent.includes('You set the budget.'))
 assert(window.moExamples[b.key].feed.title.join(' ').includes('potential customers'))
 assert.equal(window.moBrand,b);assert.equal(q('.single-ask').textContent,window.moExamples[b.key].ad.ask);assert(fs.existsSync('src/'+q('.single-art').src))
 assert(all('.brand-toggle').every(el=>el.innerHTML.includes(b.tab)));assert.equal(q('.meme-list').innerHTML.split('<figure>').length,9);
 assert.equal(q('#ml-interest').textContent,['Inquiries','Inquiries','Inquiries','Carts','Trials'][i])
 assert.equal(q('#ml-sales').textContent,['Bookings','Bookings','Bookings','Orders','Paid users'][i])
 assert(!scenes['competitor comparison'])
 assert.equal(all('[data-site]')[0]['aria-pressed'],'true')
 assert(all('[data-site]').every(row=>row.children.every(cell=>cell.textContent)))
 const excerpt=q('q').textContent
 all('[data-site]')[2].click()
 assert.notEqual(q('q').textContent,excerpt)
 const results=q('.ml-results').innerHTML;
 assert.equal(results.split(' '+q('#ml-interest').textContent.toLowerCase()+'</small>').length,4)
 assert.equal(results.split('class="ml-result').length,4);assert.equal(results.split('ml-best').length,2)
 assert.equal(q('#ml-verdict').textContent,'I’d keep Ad 2')
 assert(q('#ml-why').textContent.includes('but Ad 2'))
 assert.equal(q('#ml-ask').textContent.match(/Ad [123] got/g).length,3)
 if(b.key==='air')assert(q('#ml-ask').textContent.includes('I spent $180 on each ad. Ad 1 got 10 inquiries and 2 bookings. Ad 2 got 6 inquiries and 3 bookings. Ad 3 got 4 inquiries and 1 booking.'))
 const variants=q('.ml-variants').innerHTML.split('<figure>').slice(1)
 assert.equal(variants.length,2)
 const original=window.moArt(b,[0,0,2,2,2][i])
 assert(variants[0].includes(original));assert(!variants[1].includes(original))
 assert(variants[1].includes(['Skip the','Fresh cut.','Come home','Your first','Get client'][i]))
 assert(q('#ml-cost').textContent.includes(['$50','$18','$60','$6','$40'][i]))
 assert.equal(lib[b.key].length,8);assert.equal(new Set(pairs[b.key].pairs.flat().map(p=>p[0])).size,6)
 assert(q('#flow-ask').textContent.startsWith('Mo,'));assert(q('#flow-draft p').textContent);assert.equal(q('.journey ol').innerHTML.match(/<li>/g).length,4)
 for(let d=0;d<7;d++){scenes['week of posts'].render(d*10000,false);assert.equal(q('#post-head').textContent,d===3?b.clip[0]:window.moWeeks[b.key][d][0])}
 for(let t of [0,6000,11000,17500,26000]){scenes['before and after'].render(t,false);assert.equal(q('.lpt-cta').textContent,t<6000?'Learn more':b.cta)}
 for(let o of Object.values(scenes))o.render(o.duration,true)
 console.log(b.name,'OK')
}
for(let bits=0;bits<8;bits++){
 choices.forEach((c,i)=>c.checked=!!(bits&(1<<i)));docEvents.click[0]({target:{closest:()=>true},preventDefault(){}})
 q('.mc-primary').click();assert.equal(q('.mc-price').textContent,'$'+choices.reduce((t,c)=>t+(c.checked?c.value:0),27));assert(q('#mcNote').textContent.includes('no payment'));q('.mc-primary').click();assert(!q('moCart').open)
}
console.log('Section order, all 5 businesses, 35 calendar entries, 40 meme records, 15 feed pairs, timeline and 8 simulated carts passed.')

const roles={'story':'mo','ads':'ads','feeds':'data','shift':'mo','week':'social','social':'social','destination':'pages','direct':'pages','google':'google','follow-up-chapter':'followup','next':'data','rivals':'competitors','included':'mo','setup':'mo','how':'ads'}
for(const [section,role] of Object.entries(roles)){
  const markup=page.split('id="'+section+'"')[1].split('</section>')[0]
  assert(markup.includes('data-guide="'+role+'"'),section)
  if(role!=='mo')assert(page.includes('data-agent="'+role+'"'),role)
}
