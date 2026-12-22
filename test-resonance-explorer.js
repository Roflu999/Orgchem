'use strict';
// The baseline Node suite runs before the optional DOM dependencies are installed.
if (!process.argv.includes('--dom')) {
  console.log('SKIP resonance viewer DOM test (pass --dom after installing browser-check dependencies)');
  process.exit(0);
}
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('./browser-check/node_modules/jsdom');
const dom = new JSDOM(fs.readFileSync('bond-atlas.html', 'utf8'), { runScripts: 'outside-only' });
try {
  const w = dom.window, d = w.document, el = id => d.getElementById(id);
  // No app backend, fetch, or other project scripts are available in this fixture.
  w.eval(fs.readFileSync('resonance.js', 'utf8'));
  const api = w.AtlasResonance, parent = el('desk-resonance'), picker = el('resonance-example');
  const first = el('resonance-first'), toggle = el('resonance-reveal'), note = el('resonance-note');
  const figures = () => [...el('resonance-pair').querySelectorAll('figure')];
  const labels = fig => [...fig.querySelectorAll('svg text')].map(n => {
    const sign=n.querySelector('tspan');
    if (!sign) return n.textContent;
    assert(Number(sign.getAttribute('dy'))<0, 'Formal charge must be raised above the atom');
    assert.match(sign.textContent,/^[+−]$/);
    return n.firstChild.textContent+(sign.textContent==='+'?'⁺':'⁻');
  });
  assert.equal(first.checked, false);
  assert.equal(toggle.hidden, true);
  assert.equal(figures().length, 2);
  assert.equal(api.openExample('unknown-structure'), false);
  assert.equal(parent.open, false);
  assert.deepEqual([...picker.options].map(o => o.value), ['Acetate','Acetone enolate','Acetamide','Allyl cation','Benzene','Bicarbonate','Nitromethane']);
  for (const [id, net, left, right] of [
    ['bicarbonate', '−1', ['HO','C','O','O⁻'], ['HO','C','O⁻','O']],
    ['nitromethane', '0', ['CH₃','N⁺','O','O⁻'], ['CH₃','N⁺','O⁻','O']]
  ]) {
    assert.equal(api.openExample(id), true);
    assert.equal(d.activeElement, picker);
    assert(parent.open);
    assert(!first.checked);
    const [a,b] = figures();
    assert.deepEqual(labels(a), left); assert.deepEqual(labels(b), right);
    for (const fig of [a,b]) assert(fig.querySelector('figcaption').textContent.endsWith('net charge '+net));
    const accessible = fig => fig.querySelector('svg').getAttribute('aria-label');
    assert.match(accessible(a), /2 to 3 double; 2 to 4 single/);
    assert.match(accessible(b), /2 to 3 single; 2 to 4 double/);
    const why = note.textContent;
    first.click();
    assert.equal(figures().length, 1); assert(!toggle.hidden);
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    assert(!note.textContent.includes(why));
    toggle.focus(); toggle.click();
    assert.equal(d.activeElement, toggle); assert.equal(toggle.getAttribute('aria-expanded'), 'true');
    assert.deepEqual(labels(figures()[1]), right); assert.equal(note.textContent, why);
    toggle.click(); assert.equal(figures().length, 1);
    toggle.click(); picker.value = 'Acetone enolate'; picker.dispatchEvent(new w.Event('change'));
    assert.equal(figures().length, 1); assert.equal(toggle.textContent, 'Reveal contributor B');
    assert.equal(api.openExample('invalid'), false); assert.equal(figures().length, 1); assert(first.checked);
  }
  console.log('PASS offline resonance explorer: default comparisons, new structures and charges, reveal/reset, accessible labels and focused reference links');
} finally { dom.window.close(); }
