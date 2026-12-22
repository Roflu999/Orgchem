'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const readings = ['foundations', 'reactivity', 'analysis', 'methods'].map(part => `university-${part}.js`);
for (const script of readings) require('./' + script);
const linked = globalThis.OrgchemUniversity.filter(t => t.example);
const expected = {
  'foundations-conjugation': 'acetone-enolate', 'foundations-aromaticity': 'benzene',
  'foundations-acetate':'acetate', 'foundations-amide-rotation':'acetamide',
  'foundations-allyl-charge':'allyl-cation', 'foundations-bicarbonate':'bicarbonate',
  'foundations-nitro-charges':'nitromethane'
};
assert.deepEqual(Object.fromEntries(linked.map(t => [t.id, t.example.id])), expected);
console.log('PASS seven readings identify matching resonance examples');

function checkDOM() {
  const {JSDOM} = require('./browser-check/node_modules/jsdom');
  const dom = new JSDOM(fs.readFileSync('bond-atlas.html','utf8'), {runScripts:'outside-only', pretendToBeVisual:true});
  try {
    const w = dom.window, d = w.document, el = id => d.getElementById(id);
    w.fetch = () => {throw new Error('Reading an example must not fetch data');};
    // Use the shipped controls and scripts without a chemistry service or optional libraries.
    for (const script of ['resonance.js', ...readings, 'university-reference.js']) w.eval(fs.readFileSync(script,'utf8'));
    const set = (id, value, event='change') => {el(id).value=value; el(id).dispatchEvent(new w.Event(event));};
    const ref=el('university-reference'), solution=el('uni-solution'), button=el('uni-example'), back=el('uni-back');
    const panel=el('desk-resonance'), picker=el('resonance-example');
    ref.open=true;
    set('uni-area','Foundations');
    for (const t of linked) {
      const query=t.title.split(' ').slice(-2).join(' ');
      set('uni-query',query,'input'); set('uni-topic',t.id);
      assert.equal(el('uni-title').textContent,t.title);
      assert(!button.hidden && back.hidden && !solution.open && !panel.open);
      assert.equal(button.textContent,'Try this example: '+t.example.name);
      solution.open=true; button.click();
      assert(panel.open && !back.hidden && solution.open);
      assert.equal(picker.selectedOptions[0].text,t.example.name);
      assert.equal(d.activeElement,picker);
      ref.open=false; back.click();
      assert(ref.open && back.hidden && solution.open);
      assert.equal(d.activeElement,button);
      assert.equal(el('uni-area').value,'Foundations'); assert.equal(el('uni-query').value,query); assert.equal(el('uni-topic').value,t.id);
      panel.open=false;
    }
    set('uni-query','','input'); set('uni-topic','foundations-conformation');
    assert(button.hidden && back.hidden && !solution.open);
    set('uni-query','no match exists for this query','input');
    assert(el('uni-reading').hidden && button.hidden && !panel.open);
    console.log('PASS offline linked readings, exact example selection, focus and return with reading state intact');
  } finally {dom.window.close();}
}
if (process.argv.includes('--dom')) checkDOM();
