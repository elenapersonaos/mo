const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const page = fs.readFileSync('public/index.html', 'utf8');
const scripts = [...page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
for (const script of scripts) new vm.Script(script);
const markup = page.slice(page.indexOf('<body')).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
const sections = [...markup.matchAll(/<section class="([^"]+)"[^>]*>[\s\S]*?<\/section>/g)];
assert.doesNotMatch(markup, /<(nav|footer)\b/);
assert.doesNotMatch(page, /watch-agents|demo-video|agent-demo\.mp4/i);
assert.equal([...markup.matchAll(/<video\b/g)].length,1);
const hero = markup.split('<section class="proposal-hero"')[1].split('</section>')[0];
assert.doesNotMatch(hero, /<video\b/);
assert.equal((hero.match(/class="role-badge"/g)||[]).length,7);
assert.match(hero, /Your marketing,<br>fully <span class="hero-emphasis">AI managed<\/span><span class="mo-dot">\.<\/span>/);
assert.match(hero, /Built by people from[\s\S]*YouTube[\s\S]*The White House[\s\S]*Google/);
assert.doesNotMatch(hero, /class="compat"|ChatGPT|Claude/);
const details = hero.split('class="call-details"')[1];
assert.ok(details && hero.indexOf('class="call-details"') > hero.indexOf('id="setup-mo"'));
assert.ok(details.includes('class="mo-builders"'), 'Team credit belongs below the live-call details');
assert.match(hero, /aria-describedby="call-benefits call-notice"/);
assert.match(details, /id="call-benefits"/);
assert.match(details.replace(/<[^>]+>/g, ''), /Free 15-min call\s+Camera stays off\s+No signup/);
assert.match(details, /id="call-notice">We record the call and send you free notes\./);
for (const policy of ['terms', 'privacy']) {
  assert.ok(details.includes('href="https://personaos.com/' + policy + '"'));
}
for (const [, id] of markup.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) {
  assert.ok(markup.includes('id="' + id + '"'), 'Missing link target ' + id);
}
assert.doesNotMatch(markup, /class="team-player"/);
// Read the destinations only. Opening the actual link could ring a rep.
const setupURL = 'https://talk.personaos.com/start/team?team=personaos&talk=now';
const callLinks = [...markup.matchAll(/<a\b[^>]*href="(https:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
  .filter(([, href]) => href.replaceAll('&amp;', '&') === setupURL);
assert.ok(callLinks.some(([a]) => a.includes('class="head-cta"') && a.includes('Start a setup call')));
assert.ok(callLinks.some(([a]) => a.includes('id="setup-mo"') &&
  /Set up your business now\s*<small>Live call with an AI expert<\/small>/.test(a)));
assert.ok(callLinks.some(([a]) => markup.split('id="agent-preview"')[1].split('</dialog>')[0].includes(a)));
const dock = markup.split('<div class="setup-dock" hidden>')[1].split('</div>')[0];
assert.ok(callLinks.some(([a]) => dock.includes(a) && a.includes('Start an AI setup call')));
assert.match(dock, /aria-describedby="call-benefits call-notice"/);
for (const area of [hero,dock]) assert.match(area, /<a [^>]*\bsetup-cta\b[^>]*>\s*<span class="setup-face">/);
for (const [link] of callLinks) assert.doesNotMatch(link, /data-buy|moCart|disabled/);
assert.doesNotMatch(markup, /coming soon|id="buy-mo"/i);
const agents = [...markup.matchAll(/data-agent="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(agents.sort(), ['ads','competitors','data','followup','google','mo','pages','social']);
assert.doesNotMatch(markup, /class="team-lead"/);
assert.doesNotMatch(hero, /class="(?:team-task|team-flow|setup-gem)"/);
assert.match(hero, /class="job-route"/);
const spokes = [...hero.matchAll(/data-spoke="([^"]+)" d="([^"]+)"/g)];
assert.deepEqual(spokes.map(m => m[1]).sort(), agents.filter(name => name !== 'mo'));
for (const [,agent,d] of spokes) assert.doesNotMatch(d, /[ACQST]/i, agent + ' needs a straight connection');
const context = {window: {}};
for (const script of ['samples', 'art']) {
  vm.runInNewContext(fs.readFileSync('src/scripts/' + script + '.js', 'utf8'), context);
}
const {moSamples, moArt, moMeme} = context.window;
assert.deepEqual(Array.from(moSamples, b => b.key).sort(), ['air']);
assert.doesNotMatch(markup,/demo-business|Change sample business/);
for (const b of moSamples) {
  assert.equal(new Set(b.posters.map(p=>p.image)).size, 3);
  for(const [i,poster] of b.posters.entries()){
    const ad=moArt(b,i);
    assert.ok(ad.includes(poster.image) && poster.lines.every(line=>ad.includes(line)));
    for (const layer of ['photo','logo','title','seal','book']) assert.ok(ad.includes('summer-'+layer));
  }
  assert.ok(b.reply[1] && b.search.query && b.comparison.headline);
  assert.equal(b.comparison.sites.length, 3);
  assert.equal(b.adResults.ids.length, 3);
  assert.ok(b.adResults.counts.every(n => n > 0));
  const examples = [moMeme(b), ...b.adResults.ids.map(i => moArt(b, i))];
  for (const html of examples) {
    assert.doesNotMatch(html, /undefined|NaN/, b.name);
    assert.match(html, /class="(?:creative|meme-photo)/);
    for (const [, file] of html.matchAll(/src="([^"]+)"/g)) assert.ok(fs.existsSync('public/' + file), file);
  }
}

// Keep the managed-service branch separate from the self-service checkout.
assert.equal(callLinks.length, 4);
assert.doesNotMatch(page, /data-buy|moCart|research-page|self-service|image credits|\$(?:17|27|37|499)\b/i);
assert.match(markup, /monthly price/);
console.log('Passed managed-service links, hero, call details, eight agents and Canyon Air HVAC.');

const storyContext={window:{moMeme,moArt}};
vm.runInNewContext(fs.readFileSync('src/scripts/conversation.js','utf8').replace('  window.moConversation =','  window.story={plans,assigned,example,weeks,adResultsRows};window.moConversation ='),storyContext);
const story=storyContext.window.story;
const storyKeys = ['mo', ...story.assigned];
assert.deepEqual([...storyKeys].sort(), agents);
assert.deepEqual(sections.map(m => m[1]), ['proposal-hero', ...storyKeys.map(() => 'agent-story'), 'mo-faq']);
for (const [i, key] of storyKeys.entries()) {
  const section = sections[i+1][0];
  assert.ok(section.includes('aria-labelledby="' + key + '-job"'));
  assert.ok(section.includes('<h2 id="' + key + '-job">'));
  assert.ok(section.includes('data-portrait="' + key + '"'));
  assert.match(section, /<\/h2>\s*<p>[^<]+<\/p>/);
  assert.match(section, /class="story-example"/);
  assert.ok(section.includes('data-agent-demo="' + key + '" aria-haspopup="dialog" aria-controls="agent-preview"'));
  assert.doesNotMatch(section, /<a\b/);
}
console.log('Passed the eight agent sections in campaign order and their demo controls.');
const planner = sections[1][0];
assert.match(planner, /Your Chief Marketing Officer/);
assert.match(planner, /monthly plan and manages all seven AI agents/);
const goals = ['visits', 'leads', 'appointments'];
const choices = [...planner.matchAll(/<button [^>]*data-goal="([^"]+)"[^>]*>/g)];
const plans = [...planner.matchAll(/<div data-plan="([^"]+)"( hidden)?>([\s\S]*?)<\/ol>/g)];
assert.deepEqual(choices.map(m => m[1]), goals);
assert.deepEqual(plans.map(m => m[1]), goals);
for (const [index, [button, goal]] of choices.entries()) {
  const [, , hidden, plan] = plans[index];
  assert.ok(button.includes('aria-controls="monthly-plan"'));
  assert.ok(button.includes('aria-pressed="' + !hidden + '"'));
  assert.equal(!hidden, goal === 'appointments');
  assert.deepEqual([...plan.matchAll(/<b>Week (\d)<\/b>/g)].map(m => m[1]), ['1','2','3','4']);
  assert.ok(plan.includes('Sample plan') && plan.includes('<img '));
}
for (const brand of ['google','facebook','instagram']) {
  assert.ok(planner.includes('href="#brand-' + brand + '"'));
}
console.log('Passed the three monthly goals, matching four-week plans and channel logos.');
const ads = sections[2][0];
assert.match(ads, /Your Advertising Specialist/);
assert.match(ads, /href="#brand-facebook"[\s\S]*href="#brand-instagram"/);
assert.match(ads, /id="ad-preview"[\s\S]*class="studio-control"[\s\S]*class="studio-scenes"/);
const adChoices = [...ads.matchAll(/<button [^>]*data-ad="([^"]+)"[^>]*>/g)];
const adKeys = adChoices.map(m => m[1]);
assert.deepEqual(adKeys, ['create','launch','optimize']);
const panels = ads.split('<div data-ad-panel="').slice(1);
assert.equal(panels.length, adKeys.length);
for (const [i,[tag,key]] of adChoices.entries()) {
  assert.ok(tag.includes('aria-controls="ad-preview"'));
  assert.ok(tag.includes('aria-pressed="' + (i===0) + '"'));
  assert.ok(panels[i].startsWith(key + '"' + (i===0?'':' hidden') + '>'));
  assert.ok(panels[i].includes('Sample '));
}
const formats = ['image','video','slideshow','search'];
const formatButtons = [...panels[0].matchAll(/<button [^>]*data-format="([^"]+)"[^>]*>/g)];
assert.deepEqual(formatButtons.map(m=>m[1]),formats);
assert.deepEqual([...panels[0].matchAll(/data-format-panel="([^"]+)"/g)].map(m=>m[1]),formats);
for (const [tag,format] of formatButtons) {
  const initial = format==='image';
  assert.ok(tag.includes('aria-controls="format-stage"'));
  assert.ok(tag.includes('aria-pressed="'+initial+'"'));
  assert.ok(panels[0].includes('data-format-panel="'+format+'"'+(initial?'':' hidden')+'>'));
}
for(const [,id] of ads.matchAll(/data-ad-art="(\d+)"/g)){
  assert.ok(moSamples[0].posters[moSamples[0].adResults.ids[id]]);
}
const channels=ads.match(/<div role="group" aria-label="Supported platforms" class="ad-channels">([\s\S]*?)<\/div>/)[1];
assert.deepEqual([...channels.matchAll(/href="#brand-([^"]+)"/g)].map(m=>m[1]),['facebook','instagram','youtube','google','tiktok']);
assert.deepEqual([...channels.matchAll(/aria-label="([^"]+)"/g)].map(m=>m[1]),['Facebook','Instagram','YouTube','Google','TikTok']);
assert.deepEqual([...ads.matchAll(/data-spot="([^"]+)"/g)].map(m=>m[1]),['ugc','clay','cartoon']);
// Drive the actual Create timeline at each cut, without playing media or waiting for timers.
{
  let tour;
  const studio = {moScene(config){tour=config}};
  vm.runInNewContext(fs.readFileSync('src/scripts/ad-studio.js','utf8'), {window:studio});
  const node = {
    addEventListener(){}, setAttribute(){}, pause(){}, animate(){return {pause(){},cancel(){}}},
    textContent:'Sample', querySelector(){return node}, querySelectorAll(){return []}
  };
  const buttons = formatButtons.map(([,format])=>({...node,dataset:{format},textContent:format}));
  const views = formats.map(formatPanel=>({dataset:{formatPanel}}));
  const groups = {'[data-format]':buttons, '[data-format-panel]':views, '[data-spot]':[node,node,node]};
  studio.moAdStudio({...node,querySelectorAll(selector){return groups[selector] || []}});
  assert.equal(tour.loop,true);
  assert.equal(tour.duration,30000);
  const cuts = [0,6000,18000,24000,30000];
  for(const [i,ms] of cuts.entries()){
    if(ms) checkFrame(ms-1,formats[i-1]);
    checkFrame(ms,formats[i%formats.length]);
  }
  function checkFrame(ms,expected){
    tour.render(ms % tour.duration,false);
    assert.deepEqual(views.filter(v=>!v.hidden).map(v=>v.dataset.formatPanel),[expected],'Ad rotation at '+ms+'ms');
  }
}
assert.match(panels[0], /<video id="summer-spots" muted playsinline preload="none"[^>]*src="assets\/campaign\/summer-spots\.mp4"/);
assert.ok(fs.existsSync('public/assets/campaign/summer-spots.mp4'));
assert.match(panels[1], /Audience[\s\S]*data-ad-spend[\s\S]*booking page/);
assert.match(panels[2], /Per booking[\s\S]*pause Ad 3[\s\S]*budget to Ad 2[\s\S]*new headline/);
const air = moSamples[0], {ids, counts, spend} = air.adResults;
const adRows = story.adResultsRows(air).split('</tr>').filter(Boolean);
assert.equal(adRows.length, counts.length);
for (const [i,row] of adRows.entries()) {
  assert.ok(row.includes(moArt(air,ids[i])));
  assert.ok(row.includes('class="booking-meter"'));
  assert.ok(row.includes('</span>'+counts[i]+'</td>') && row.includes('<td>$'+spend/counts[i]+'</td>'));
  assert.equal(row.includes('ad-winner'), counts[i]===Math.max(...counts));
}
assert.ok(story.example('ads',air).result.includes(moArt(air,1)));
console.log('Passed the layered ads, four formats, sample launch and booking costs.');
for(const brand of moSamples){
  for(const key of ['mo',...story.assigned]){
    const sample=story.example(key,brand);
    assert.equal(sample.lines.length,4);
    assert.ok(sample.lines.every(x=>typeof x==='string'&&x.trim()));
    assert.doesNotMatch(sample.result,/\bundefined\b|NaN/);
    if(key==='data') console.log(brand.key,sample.lines[3]);
  }
}
