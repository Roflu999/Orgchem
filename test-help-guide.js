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
for (const [id,title,since] of [['ethanol-routes','Explore the ethanol routes','v3.8.0'],['bromoethane-fork','Explore the bromoethane fork','v3.9.0']]) {
  const topic=topics.find(t=>t.id===id);
  assert.equal(topic.title,title);assert.equal(topic.since,since);
  assert.equal(topic.download,`${id}.orgchem.json`);
  assert(fs.existsSync(require('node:path').join(__dirname,topic.download)), `Missing ${topic.download}`);
}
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
      const filename=topic.download;
      if(!filename) { assert.equal(links.length,0); return; }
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
          assert.equal([...fig.querySelectorAll('text')].map(t=>t.textContent).join(' '),[a,b][i].replaceAll('⁻','−').replaceAll('⁺','+'));
          assert.equal(fig.querySelectorAll('tspan[dy="-6"]').length,([a,b][i].match(/[⁺⁻]/g)||[]).length);
          assert.equal(fig.querySelectorAll('line').length,lines);assert(fig.querySelector('svg').getAttribute('aria-label').includes(name));
          assert(fig.querySelector('figcaption').textContent.endsWith('net charge '+net));
        }
        const bonds=pair.map(fig=>fig.querySelector('svg').getAttribute('aria-label').split('Bonds: ')[1]);
        assert.notEqual(...bonds,'The pi bond changes position');
        assert.equal(...bonds.map(s=>s.replace(/single|double/g,'')),'The bonded atom pairs stay fixed');
        assert.deepEqual(chemState(),prior);
      }
      const select=el('resonance-example');select.value='Bicarbonate';select.dispatchEvent(new w.Event('change'));
      click('resonance-first');assert.equal(el('resonance-pair').querySelectorAll('figure').length,1);
      click('resonance-reveal');assert.equal(el('resonance-pair').querySelectorAll('figure').length,2);
      click('resonance-first');assert.deepEqual(chemState(),prior);
      click('about-button');
    }
    click('help-index');
    const change=(id,value,event='change')=>{el(id).value=value;el(id).dispatchEvent(new w.Event(event));};
    change('help-topic','university-reference');
    const library=w.OrgchemUniversity;
    assert.equal(new Set(library.map(t=>t.id)).size,library.length);
    assert.equal(library.length,45);assert.equal(el('uni-area').options.length,5);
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
      change('uni-area','');change('uni-query','','input');assert.equal(el('uni-topic').options.length,library.length);
      for(const t of library){
        change('uni-topic',t.id);assert(!el('uni-reading').hidden && !el('uni-solution').open);
        assert.equal(el('uni-title').textContent,t.title);assert(t.concepts.length>=2 && t.concepts.every(p=>p.trim()));
        for(const field of ['question','answer','pitfall']) {
          const source=t[field], prose=el('uni-'+field);
          assert(source.trim());assert.equal(prose.textContent,source.replaceAll('⁺','+').replaceAll('⁻','−'));
          assert.equal(prose.querySelectorAll('sup').length,(source.match(/[⁺⁻]/g)||[]).length);
        }
        assert.equal(el('uni-concepts').querySelectorAll('sup').length,(t.concepts.join('').match(/[⁺⁻]/g)||[]).length);
      }
      change('uni-query','bicarbonate','input');assert(!el('uni-example').hidden);
      click('uni-example');assert.equal(el('resonance-example').value,'Bicarbonate');
      click('uni-back');assert.equal(d.activeElement,el('uni-example'));assert.equal(el('uni-query').value,'bicarbonate');
      assert.deepEqual(chemState(),prior);click('about-button');
    }
    console.log(`PASS university reference: all ${library.length} topics, example round trip and unchanged workspace via wiki and tutorial`);
    for(const id of ['model-kit','preferences-dialog']) {
      const modal=el(id);
      modal.showModal=()=>{modal.open=true;};modal.close=()=>{modal.open=false;};
    }
    const model=el('kit-model'), kit=el('model-kit');
    const key=key=>model.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true}));
    let prints=0,downloads=0;
    w.print=()=>{assert(kit.open);prints++;};
    w.URL.createObjectURL=blob=>{assert.equal(blob.type,'image/svg+xml');return 'blob:kit';};
    w.URL.revokeObjectURL=()=>{};
    d.addEventListener('click',e=>{
      if(e.target.download==='orgchem-model.svg'){e.preventDefault();downloads++;}
    });
    for(const surface of ['wiki','walkthrough']) {
      for(const id of ['model-kit','study-sheet','canvas-texture']) {
        click('help-index');change('help-topic',id);
        if(surface==='walkthrough')click('help-walk');
        const version=el(surface==='wiki'?'help-since':'help-version');
        assert(!version.closest('section').hidden);assert.equal(version.textContent,'v3.10.0');
        assert.deepEqual(chemState(),prior);dialog.close();
        if(id==='canvas-texture') {
          click('desk-in');const grid=d.querySelector('#desk-stage .model-stage-2d'),zoom=grid.style.transform;
          click('preferences-button');change('preference-texture','grid');change('preference-model-style','fine');change('preference-theme','dark');
          await Promise.resolve();assert.equal(grid.style.transform,zoom);
          assert.equal(d.documentElement.dataset.texture,'grid');assert.equal(d.documentElement.dataset.modelStyle,'fine');
          const stored=JSON.parse(w.localStorage.getItem('bond-atlas.preferences.v1'));
          assert.equal(stored.texture,'grid');assert.equal(stored.modelStyle,'fine');
          click('reset-preferences');assert.equal(el('preference-texture').value,'dots');assert.equal(el('preference-model-style').value,'standard');
          click('close-preferences');click('desk-fit');
        } else {
          click('kit-open');assert(kit.open);
          if(id==='model-kit') {
            const examples=[...el('kit-example').options].filter(o=>o.value!=='custom');assert.equal(examples.length,12);
            for(const example of examples) {
              change('kit-example',example.value);const record=w.ModelInput.preview(example.value);
              assert.equal(el('kit-name').textContent,example.textContent);
              assert.equal(model.querySelectorAll('[data-element]').length,record.atoms.length+record.hydrogens.reduce((a,b)=>a+b));
              assert(!el('kit-solution').open);assert(el('kit-answer').textContent);assert.doesNotMatch(model.innerHTML,/NaN|Infinity/);
              const atoms=[...model.querySelectorAll('[data-element]')].map(group=>{
                const [x,y]=group.getAttribute('transform').slice(10,-1).split(' ').map(Number);
                return {x,y,r:Number(group.querySelector('circle').getAttribute('r'))};
              });
              for(const [i,a] of atoms.entries()) for(const b of atoms.slice(0,i))
                assert(Math.hypot(a.x-b.x,a.y-b.y)>a.r+b.r,`${example.textContent}: overlapping atoms at reset`);
            }
            change('kit-example','CCO');change('kit-finish','enamel');assert(model.querySelector('ellipse'));
            if(!el('kit-labels').checked)click('kit-labels');assert.equal(model.querySelectorAll('text').length,9);
            const start=model.innerHTML;key('ArrowRight');assert.notEqual(model.innerHTML,start);key('Home');assert.equal(model.innerHTML,start);
            el('kit-solution').querySelector('summary').click();assert(el('kit-solution').open);
            change('kit-example','COC');assert(!el('kit-solution').open);change('kit-finish','ink');assert(!model.querySelector('ellipse'));
          } else {
            const row=el('kit-row').options[1].value;change('kit-row',row);assert.equal(el('kit-input').value,row);
            const build=()=>el('kit-form').querySelector('button').click();build();assert.equal(el('kit-example').value,'custom');
            change('kit-example','C1=CC=CC=C1');const benzene=model.innerHTML;
            el('kit-input').value='cyclohexa-1,3,5-triene';build();assert.equal(el('kit-example').value,'custom');
            assert.equal(model.innerHTML,benzene,'Equivalent benzene input uses the same planar model');
            el('kit-input').value='CC(C)O';build();assert.equal(el('kit-name').textContent,'Propan-2-ol');
            click('kit-print');click('kit-download');const good=model.innerHTML;
            for(const invalid of ['C[C@H](F)Cl','[13CH3]CO','[O-]','C'.repeat(13),'C'+' '.repeat(100)]) {
              el('kit-input').value=invalid;build();assert.match(el('kit-error').textContent,/unchanged/);assert.equal(model.innerHTML,good);
            }
          }
          click('kit-close');assert(!kit.open);
        }
        assert.deepEqual(chemState(),prior);click('about-button');
      }
    }
    assert.equal(prints,2);assert.equal(downloads,2);
    console.log('PASS Model kit wiki and tutorial: 12 study models, custom input, SVG, print, texture and unchanged desk and rack');
    const session=el('uni-session');
    session.showModal=()=>{session.open=true;};
    session.close=()=>{session.open=false;session.dispatchEvent(new w.Event('close'));};
    const search=text=>change('help-query',text,'input');
    const stored=JSON.stringify(w.localStorage);
    for (const surface of ['wiki','walkthrough']) {
      const openTask=(id,term,since='v3.11.0')=>{
        click('help-index');search(term);change('help-topic',id);
        assert.equal(el('help-topic').value,id);
        if(surface==='walkthrough')click('help-walk');
        const version=el(surface==='wiki'?'help-since':'help-version');
        assert(!version.closest('section').hidden);assert.equal(version.textContent,since);
        assert.deepEqual(chemState(),prior);
      };
      openTask('help','first-time tour','v3.7.0');
      assert.match(el(surface==='wiki'?'help-body':'help-instruction').textContent,/v3\.11\.0/);
      click('help-index');search('IR');
      assert.deepEqual([...el('help-topic').options].map(o=>o.value),['practice-round','university-reference']);
      search('nmr');assert.equal(el('help-topic').value,'university-reference');
      search('BROMOETHANE');
      assert.equal(el('help-topic').value,'bromoethane-fork');
      assert.equal(el('help-body').querySelector('a').download,'bromoethane-fork.orgchem.json');
      click('help-walk');assert.equal(el('help-version').textContent,'v3.9.0');click('help-next');
      assert.equal(el('help-query').value,'BROMOETHANE');assert.equal(el('help-topic').value,'bromoethane-fork');
      search('no-such-subject-here');assert(el('help-topic').disabled && el('help-result').hidden);
      assert(!el('help-body').querySelector('a'));assert.match(el('help-count').textContent,/No matching/);
      search('v3.11.0');assert.equal(el('help-since').textContent,'v3.11.0');
      click('help-clear');assert.equal(el('help-topic').options.length,topics.length);
      openTask('kit-torsion','Newman','v3.12.0');
      assert.match(el(surface==='wiki'?'help-body':'help-instruction').textContent,/anti-periplanar/);
      dialog.close();click('kit-open');change('kit-example','CCCC');
      assert(el('kit-twist').open && !el('kit-rotor').hidden);
      assert.equal(el('kit-axis').options.length,3);
      assert.match(el('kit-alignment').textContent,/180° \(anti\) · Staggered/);
      const original=model.innerHTML, projection=el('kit-newman');
      assert.equal(projection.querySelectorAll('text').length,6);
      const preset=n=>el('kit-presets').querySelector(`[data-angle="${n}"]`).click();
      preset(60);assert.match(el('kit-alignment').textContent,/60° \(gauche\) · Staggered/);
      assert.notEqual(model.innerHTML,original);
      const gauche=projection.innerHTML;key('ArrowLeft');click('kit-reset');assert.equal(projection.innerHTML,gauche);
      preset(0);assert.match(el('kit-alignment').textContent,/Eclipsed/);
      change('kit-angle','-42','input');assert.equal(el('kit-degrees').textContent,'-42°');
      const turned=model.innerHTML;
      change('kit-front',el('kit-front').options[1].value);change('kit-axis','1');assert.equal(model.innerHTML,turned);
      change('kit-axis','0');assert.equal(el('kit-angle').value,'-42');click('kit-restore');assert.equal(model.innerHTML,original);
      change('kit-example','CCBr');preset(180);assert.match(el('kit-alignment').textContent,/anti-periplanar.*E2/);
      change('kit-example','C=C');assert(el('kit-rotor').hidden && !el('kit-no-axis').hidden);
      el('kit-input').value='pentane';el('kit-form').querySelector('button').click();
      assert.equal(el('kit-axis').options.length,4);preset(-60);assert.doesNotMatch(projection.innerHTML,/NaN|Infinity/);
      click('kit-close');assert.deepEqual(chemState(),prior);click('about-button');
      openTask('inspect-kit','inspect atom');dialog.close();click('kit-open');
      change('kit-example','CCO');change('kit-atom','2');
      assert.match(el('kit-detail').textContent,/Oxygen · 2 bonded atoms · Bond order sum: 2/);
      assert.equal(model.querySelectorAll('[stroke-dasharray="5 4"]').length,4);
      assert.deepEqual([...el('kit-neighbours').children].map(b=>b.textContent),['C1 · single','H9 · single']);
      key('ArrowLeft');change('kit-finish','satin');click('kit-reset');assert.equal(el('kit-atom').value,'2');
      el('kit-neighbours').lastChild.click();assert.match(el('kit-detail').textContent,/H9 · Hydrogen · 1 bonded atom/);
      change('kit-example','COC');assert.equal(el('kit-atom').value,'');change('kit-atom','0');
      assert.match(el('kit-detail').textContent,/no O–H bond/);
      change('kit-example','C#C');change('kit-atom','0');assert.match(el('kit-detail').textContent,/2 bonded atoms · Bond order sum: 4/);
      assert.match(el('kit-neighbours').textContent,/C2 · triple/);
      change('kit-atom','');assert(!el('kit-neighbours').children.length);click('kit-close');click('about-button');
      openTask('practice-round','retry marked');dialog.close();
      change('uni-query','IR','input');const reading=el('uni-topic').options[1].value;
      change('uni-topic',reading);el('uni-solution').open=true;click('uni-practice');
      assert(session.open);assert.equal(el('uni-prompt').textContent,el('uni-question').textContent);
      const first=el('uni-card-title').textContent;assert.match(el('uni-progress').textContent,/1 of 2/);
      assert(el('uni-feedback').hidden);el('uni-draft').value='Temporary answer';click('uni-reveal');
      assert.equal(el('uni-worked').textContent,el('uni-answer').textContent);
      assert.equal(el('uni-draft').value,'Temporary answer');click('uni-again');
      assert.equal(el('uni-draft').value,'');assert(el('uni-feedback').hidden);
      assert.notEqual(el('uni-card-title').textContent,first);click('uni-reveal');click('uni-got');
      assert.equal(el('uni-marked').textContent,first);click('uni-retry');
      assert.equal(el('uni-card-title').textContent,first);assert.match(el('uni-progress').textContent,/1 of 1/);
      click('uni-reveal');click('uni-got');assert(el('uni-retry').hidden);click('uni-return');
      assert(!session.open && el('uni-solution').open);assert.equal(el('uni-query').value,'IR');assert.equal(el('uni-topic').value,reading);
      change('uni-query','not-a-matching-topic','input');assert(el('uni-practice').disabled);click('uni-clear');
      assert.equal(el('uni-topic').options.length,library.length);click('uni-practice');el('uni-draft').value='Discard me';click('uni-end');
      assert.equal(el('uni-draft').value,'');assert.deepEqual(chemState(),prior);assert.equal(JSON.stringify(w.localStorage),stored);
      click('about-button');click('help-start');assert.equal(el('help-query').value,'');
    }
    console.log('PASS v3.12.0 bond rotation, Newman projection and E2 alignment via wiki and walkthrough');
    console.log('PASS v3.11.0 guide search, atom inspection and filtered practice via both help surfaces without saving progress');
    click('help-index');click('help-scope'); assert(!dialog.open && el('coverage').open);
    console.log('PASS first visit, resume, replay, wiki, topic walkthroughs, native example downloads, workspace preservation and scope');
  } finally {dom.window.close();}
}
if(process.argv.includes('--dom')) checkDOM().catch(error=>{console.error(error);process.exitCode=1;});
