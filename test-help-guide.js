'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {topics} = require('./help-topics.js');
const ids = new Set();
for (const t of topics) {
  assert.match(t.id,/^[a-z][a-z0-9-]*$/);
  assert(!ids.has(t.id),`Duplicate topic ${t.id}`); ids.add(t.id);
  assert(t.title.trim() && t.tour.trim(),`Missing title or tutorial: ${t.id}`);
  assert.match(t.since,/^(?:v\d+\.\d+\.\d+|Before v3\.1\.0 \(untagged\))$/);
  assert(Array.isArray(t.body) && t.body.length && t.body.every(p => p.trim()),`Missing wiki copy: ${t.id}`);
}
const intro = topics.filter(t => t.firstRun);
assert.deepEqual(intro.map(t=>t.id),['starter-pairs','model-list','model-geometry','edit-model','workspace-files']);
const example = topics.find(t=>t.id === 'ethanol-routes');
const filename = 'ethanol-routes.orgchem.json';
assert.equal(example.title,'Explore the ethanol routes');
assert.equal(example.since,'v3.8.0');
assert.equal(example.download,filename);
assert(fs.existsSync(require('node:path').join(__dirname,filename)), 'Missing example workspace');
console.log(`PASS ${topics.length} unique, versioned wiki articles and walkthroughs`);
async function checkDOM() {
  const {JSDOM} = require('./browser-check/node_modules/jsdom');
  const page = 'http://localhost/lab/bond-atlas.html';
  const dom = new JSDOM(fs.readFileSync('bond-atlas.html','utf8'),{runScripts:'outside-only',url:page,pretendToBeVisual:true});
  try {
    const w = dom.window, d = w.document, el = id => d.getElementById(id), click = id => el(id).click();
    const dialog=el('help-guide');
    dialog.showModal = () => {dialog.open=true;}; dialog.close = () => {dialog.open=false;};
    w.matchMedia=()=>Object.assign(new w.EventTarget(),{matches:false});
    w.ResizeObserver=class {observe(){} disconnect(){}}; w.fetch=async()=>({ok:false});
    for(const script of d.scripts) {
      const src=script.getAttribute('src');
      if(!src?.startsWith('vendor/')) w.eval(src?fs.readFileSync(src,'utf8'):script.textContent);
    }
    click('desk-starter-chain'); click('show-reagents'); el('plate-lab').open=true; click('plate-load');
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(w.ReactionPlates.capture().plates.length,2);
    const workspace=()=>({main:el('main-content').innerHTML,
      inputs:[...el('desk-rows').querySelectorAll('input')].map(i=>[i.value,i.checked]),
      rack:JSON.stringify(w.ReactionPlates.capture())});
    const before=workspace();
    let pickerClicks=0;
    el('desk-file-input').addEventListener('click',()=>{pickerClicks++;});
    function checkDownload(section,topic) {
      assert(!section.hidden);
      const links=section.querySelectorAll('a[download]');
      if(topic!==example) { assert.equal(links.length,0); return; }
      assert.equal(links.length,1);
      const [link]=links;
      assert.equal(link.getAttribute('href'),filename);
      assert.equal(link.href,new URL(filename,page).href);
      assert.equal(link.download,filename);
      assert.equal(link.textContent,`Download ${filename}`);
      // Observe the click after application handlers; jsdom has no native download manager.
      let native=false;
      w.addEventListener('click',event=>{native=!event.defaultPrevented;event.preventDefault();},{once:true});
      link.click(); assert(native,'The browser must handle the download');
      assert(dialog.open && !section.hidden);
      assert.equal(pickerClicks,0,'Download must not also open the file picker');
      assert.deepEqual(workspace(),before,'Downloading must not change the model list or rack');
    }
    assert(!dialog.open); click('about-button'); assert(dialog.open);
    assert(el('help-prev').disabled); assert.equal(el('help-step').textContent,intro[0].title);
    click('help-next'); dialog.close(); click('about-button'); assert.equal(el('help-step').textContent,intro[1].title);
    click('help-prev');
    for(const t of intro) {assert.equal(el('help-version').textContent,t.since); click('help-next');}
    assert(!el('help-wiki').hidden); assert.equal(d.activeElement,el('help-topic'));
    for(const t of topics) {
      el('help-topic').value=t.id; el('help-topic').dispatchEvent(new w.Event('change'));
      assert.equal(el('help-since').textContent,t.since); assert.equal(el('help-body').firstChild.textContent,t.body[0]);
      checkDownload(el('help-wiki'),t);
      click('help-walk'); assert.equal(el('help-version').textContent,t.since);
      assert.equal(el('help-instruction').firstChild.textContent,t.tour);
      checkDownload(el('help-lesson'),t); click('help-next');
    }
    click('help-start'); assert.equal(el('help-step').textContent,intro[0].title);
    assert.deepEqual(workspace(),before,'Help must leave the workspace untouched');
    const chemState=()=>({inputs:workspace().inputs,rack:workspace().rack,undo:el('desk-undo').disabled,redo:el('desk-redo').disabled});
    const prior=chemState();
    click('help-index');el('help-topic').value='resonance-structures';el('help-topic').dispatchEvent(new w.Event('change'));
    for(const surface of ['wiki','walkthrough']) {
      if(surface==='walkthrough')click('help-walk');
      assert.equal(el(surface==='wiki'?'help-since':'help-version').textContent,'v3.8.0');dialog.close();click('show-models');
      el('desk-resonance').open=true;
      const cases=[['Acetate','−1','CH₃ C O O⁻','CH₃ C O⁻ O',4],['Acetone enolate','−1','CH₃ C O⁻ CH₂','CH₃ C O CH₂⁻',4],['Acetamide','0','CH₃ C O NH₂','CH₃ C O⁻ NH₂⁺',4],['Allyl cation','+1','CH₂ CH CH₂⁺','CH₂⁺ CH CH₂',3],['Benzene','0','CH CH CH CH CH CH','CH CH CH CH CH CH',9]];
      for(const [name,net,a,b,lines] of cases) {
        const select=el('resonance-example');select.value=name;select.dispatchEvent(new w.Event('change'));
        const pair=[...el('resonance-pair').querySelectorAll('figure')];assert.equal(pair.length,2);
        const positions=fig=>[...fig.querySelectorAll('text')].map(t=>[t.getAttribute('x'),t.getAttribute('y')]);
        assert.deepEqual(positions(pair[0]),positions(pair[1]));
        for(const [i,fig] of pair.entries()) {
          assert.equal([...fig.querySelectorAll('text')].map(t=>t.textContent).join(' '),[a,b][i]);
          assert.equal(fig.querySelectorAll('line').length,lines);assert(fig.querySelector('svg').getAttribute('aria-label').includes(name));
          assert(fig.querySelector('figcaption').textContent.endsWith('net charge '+net));
        }
        const bonds=pair.map(fig=>fig.querySelector('svg').getAttribute('aria-label').split('Bonds: ')[1]);
        assert.notEqual(...bonds,'The pi bond changes position');
        assert.equal(...bonds.map(s=>s.replace(/single|double/g,'')),'The bonded atom pairs stay fixed');
        assert.deepEqual(chemState(),prior);
      }
      click('about-button');
    }
    click('help-index');
    const change=(id,value,event='change')=>{el(id).value=value;el(id).dispatchEvent(new w.Event(event));};
    change('help-topic','university-reference');
    const library=w.OrgchemUniversity;
    assert.equal(new Set(library.map(t=>t.id)).size,library.length);
    assert.equal(library.length,40);assert.equal(el('uni-area').options.length,5);
    for(const surface of ['wiki','walkthrough']) {
      if(surface==='walkthrough')click('help-walk');
      assert.equal(el(surface==='wiki'?'help-since':'help-version').textContent,'v3.8.0');dialog.close();
      el('university-reference').open=true;change('uni-area','Methods and connections');change('uni-query','EXTRACTION','input');
      assert.equal(el('uni-topic').value,'partition-extraction');assert(!el('uni-solution').open);
      el('uni-solution').querySelector('summary').click();assert(el('uni-solution').open);assert.match(el('uni-answer').textContent,/75%/);
      change('uni-query','no-such-search-term','input');assert(el('uni-reading').hidden && el('uni-topic').disabled);
      change('uni-area','');
      const hits=q=>{change('uni-query',q,'input');return [...el('uni-topic').options].map(o=>o.value);};
      const ir=['analysis-ir-constraints','analysis-structure-elucidation'];
      assert.deepEqual(hits('IR'),ir);assert.deepEqual(hits('infrared'),ir);
      for(const [q,id] of [['mass spectrometry','analysis-mass-spectra'],['stereochemistry','foundations-stereochemistry'],['hybridisation','foundations-bonding'],['hybridization','foundations-bonding'],['kinetics','foundations-energy-control'],['nomenclature','naming-to-structure']]) assert(hits(q).includes(id),q);
      change('uni-area','Foundations');assert.deepEqual(hits('IR'),[]);
      change('uni-area','');change('uni-query','','input');assert.equal(el('uni-topic').options.length,40);
      for(const t of library){
        change('uni-topic',t.id);assert(!el('uni-reading').hidden && !el('uni-solution').open);
        assert.equal(el('uni-title').textContent,t.title);assert(t.concepts.length>=2 && t.concepts.every(p=>p.trim()));
        for(const field of ['question','answer','pitfall'])assert(t[field].trim() && el('uni-'+field).textContent===t[field]);
      }
      assert.deepEqual(chemState(),prior);click('about-button');
    }
    console.log('PASS university reference: all 40 topics, filtering, worked answers and unchanged workspace via wiki and tutorial');
    click('help-index');click('help-scope'); assert(!dialog.open && el('coverage').open);
    console.log('PASS first visit, resume, replay, wiki, topic walkthroughs, native example downloads, workspace preservation and scope');
  } finally {dom.window.close();}
}
if(process.argv.includes('--dom')) checkDOM().catch(error=>{console.error(error);process.exitCode=1;});
