const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const page = fs.readFileSync('public/index.html', 'utf8');
const scripts = [...page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
for (const script of scripts) new vm.Script(script);
const markup = page.slice(page.indexOf('<body')).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
assert.equal((markup.match(/<section\b/g) || []).length, 2);
assert.doesNotMatch(markup, /<(nav|footer)\b/);
assert.match(markup, /id="watch-agents"[^>]*aria-controls="demo-video"[^>]*>[\s\S]*?Watch all 8 agents<\/span>[\s\S]*?<\/button>\s*<\/div>\s*<\/div>\s*<\/section>\s*<section class="mo-faq"[\s\S]*?<\/section>\s*<\/main>/);
for (const [, id] of markup.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) {
  assert.ok(markup.includes('id="' + id + '"'), 'Missing link target ' + id);
}
assert.doesNotMatch(markup, /class="team-player"/);
assert.match(markup, /id="buy-mo"[^>]*data-buy[^>]*aria-controls="moCart"[^>]*>[\s\S]*?class="buy-label">Get Mo for \$27<\/span>/);
assert.match(markup, /<time datetime="PT\d+M\d+S"[^>]*>\d+:[0-5]\d<\/time>/);
const agents = [...markup.matchAll(/data-agent="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(agents.sort(), ['ads','competitors','data','followup','google','mo','pages','social']);
assert.doesNotMatch(markup, /class="team-lead"/);
assert.match(markup, /class="team-task"/);
const routes = [...markup.matchAll(/data-link="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(routes.sort(), agents.filter(name => name !== 'mo'));
const spokes = [...markup.matchAll(/data-spoke="([^"]+)" d="([^"]+)"/g)];
assert.deepEqual(spokes.map(m => m[1]).sort(), routes);
for (const [,agent,d] of spokes) assert.doesNotMatch(d, /[ACQST]/i, agent + ' needs a straight connection');
const jobs = [...fs.readFileSync('src/scripts/team.js', 'utf8').matchAll(/job\('([^']+)','([^']+)'/g)];
assert.deepEqual([...new Set(jobs.map(m => m[1]))].sort(), routes);
for (const [,agent,sample] of jobs) {
  assert.ok(markup.includes('data-sample="' + sample + '"'), 'Missing work sample for ' + agent);
}
const video = markup.match(/<dialog id="demo-video"[^>]*>\s*(<video [^>]*>)/)[1];
for (const attr of ['playsinline', 'controls', 'preload="none"', 'src="assets/agent-demo.mp4"']) {
  assert.ok(video.includes(attr), 'Missing video attribute ' + attr);
}
assert.equal(fs.readFileSync('public/assets/agent-demo.mp4').toString('ascii', 4, 8), 'ftyp');

const context = {window: {}};
for (const script of ['samples', 'art']) {
  vm.runInNewContext(fs.readFileSync('src/scripts/' + script + '.js', 'utf8'), context);
}
const {moSamples, moArt, moMeme} = context.window;
assert.deepEqual(Array.from(moSamples, b => b.key).sort(), ['air']);
assert.doesNotMatch(markup,/demo-business|Change sample business/);
for (const b of moSamples) {
  assert.ok(fs.existsSync('public/' + b.ad));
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

// Exercise the checkout controller without a browser or a payment service.
const checkout = fs.readFileSync('src/scripts/checkout.js', 'utf8');
assert.ok(scripts.some(script => script.includes(checkout)), 'Rebuild the checkout script');
const firstScreen = markup.split('id="mcCheckout"')[1].split('id="mcUpsell"')[0];
assert.match(firstScreen, /One-time total[\s\S]*\$27/);
assert.doesNotMatch(firstScreen, /checkbox|mc-option|\$17|\$37/);
assert.match(markup, /id="mcUpsell" hidden/);
assert.match(markup, /id="mcReceipt" hidden/);

class Element {
  dataset = {};
  addEventListener(type, callback) { this[type] = callback; }
  setAttribute(name, value) { this[name] = value; }
  querySelector(selector) { return find(selector); }
  querySelectorAll(selector) { return selector === '.mc-option input' ? choices : []; }
  replaceChildren(...children) { this.children = children; }
  focus() {}
  contains() { return false; }
  showModal() { this.open = true; }
  close() { this.open = false; }
}
const elements = new Map();
function find(selector) {
  if (!elements.has(selector)) elements.set(selector, new Element());
  return elements.get(selector);
}

const choices = [...markup.matchAll(/type="checkbox" value="(\d+)" name="(\w+)"/g)]
  .map(([, value, name]) => ({value, nextElementSibling: {cloneNode: () => name}}));
assert.deepEqual(choices.map(c => Number(c.value)), [27, 37]);
const offer = markup.split('<main id="research-page"')[1].split('</main>')[0];
assert.match(offer, /id="research-yes".*\$17/);
assert.match(offer, /id="research-no">No thanks/);
assert.doesNotMatch(offer, /type="checkbox"/);
assert.equal((offer.match(/class="cr-site"/g) || []).length, 3);
const moResearch = {
  visible: false,
  open() { this.visible = true; },
  close() { this.visible = false; }
};
const document = Object.assign(new Element(), {getElementById: find});
vm.runInNewContext(checkout, {document, window: {moResearch}});
const cart = find('moCart');
const primary = find('.mc-primary');
const skip = find('.mc-skip');
const buttonText = () => find('.mc-primary span').textContent;
function expectStep(step) {
  assert.ok(cart.open);
  assert.equal(cart.dataset.step, step);
  assert.equal(skip.hidden, step !== 'upsell');
  for (const id of ['Checkout','Upsell','Receipt']) {
    assert.equal(find('#mc' + id).hidden, step !== id.toLowerCase());
  }
}

function confirmPass(research) {
  document.click({target: {closest: () => true}, preventDefault() {}});
  expectStep('checkout');
  assert.match(buttonText(), /\$27$/);
  assert.ok(!primary.disabled);
  primary.click();
  assert.ok(!cart.open && moResearch.visible);
  find(research ? 'research-yes' : 'research-no').click();
  assert.ok(!moResearch.visible);
  expectStep('upsell');
  assert.ok(find('#mcPassConfirmed').textContent.includes(research ? '$44' : '$27'));
  assert.ok(primary.disabled);
  assert.ok(choices.every(choice => !choice.checked));
}

for (let mask = 0; mask < 8; mask++) {
  const research = Boolean(mask & 1);
  confirmPass(research);
  choices.forEach((choice, i) => { choice.checked = Boolean(mask & (2 << i)); });
  find('.mc-options').change();
  const extra = [0,27,37,64][mask >> 1];
  if (extra) {
    assert.ok(!primary.disabled);
    assert.ok(buttonText().endsWith('$' + extra), 'Only the additional amount is due');
    primary.click();
  } else skip.click();
  expectStep('receipt');
  assert.equal(find('.mc-price').textContent, '$' + [27,44,54,71,64,81,91,108][mask]);
  assert.equal(find('#mcResearchLine').hidden, !research);
  assert.equal(find('.mc-lines').children.length, choices.filter(c => c.checked).length);
  primary.click();
  assert.ok(!cart.open);
}
confirmPass(true);
choices[0].checked = true;
find('.mc-options').change();
skip.click();
expectStep('receipt');
assert.equal(find('.mc-price').textContent, '$44');
assert.equal(find('.mc-lines').children.length, 0);
console.log('Passed hero, video, eight agents, Canyon Air HVAC, $27 pass, post-purchase offers and skip.');

const storyContext={window:{moMeme,moArt}};
vm.runInNewContext(fs.readFileSync('src/scripts/conversation.js','utf8').replace('  window.moConversation =','  window.story={plans,assigned,example,weeks};window.moConversation ='),storyContext);
const story=storyContext.window.story;
for(const brand of moSamples){
  for(const key of ['mo',...story.assigned]){
    const sample=story.example(key,brand);
    assert.equal(sample.lines.length,4);
    assert.ok(sample.lines.every(x=>typeof x==='string'&&x.trim()));
    assert.doesNotMatch(sample.result,/\bundefined\b|NaN/);
    if(key==='data') console.log(brand.key,sample.lines[3]);
  }
}
