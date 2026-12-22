/* A local reading index; its controls never call the molecule or file APIs. */
(() => {
  'use strict';
  const topics = globalThis.OrgchemUniversity;
  const el = id => document.getElementById('uni-' + id);
  const area = el('area'), query = el('query'), picker = el('topic'), tryExample = el('example');
  const resonance = document.getElementById('desk-resonance'), reference = document.getElementById('university-reference');
  const back = document.createElement('button');
  back.type = 'button'; back.id = 'uni-back'; back.className = 'plain-button'; back.lang = 'en';
  back.textContent = 'Back to reading'; back.setAttribute('aria-controls', reference.id); back.hidden = true;
  resonance.append(back);
  const selectedTopic = () => topics.find(t => t.id === picker.value);
  tryExample.addEventListener('click', () => {
    const example = selectedTopic()?.example;
    if (example && globalThis.AtlasResonance?.openExample(example.id)) back.hidden = false;
  });
  back.addEventListener('click', () => {
    reference.open = true;
    tryExample.focus();
    back.hidden = true;
  });
  const wordsOf = text => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const index = topics.map(topic => ({topic, words: new Set(wordsOf([topic.id, topic.area, topic.title, topic.keywords || '', ...topic.concepts, topic.question].join(' ')))}));
  // Short terms are often scientific abbreviations (IR, MS), not word fragments.
  const matchesWord = (words, term) => words.has(term) || (term.length > 3 && [...words].some(word => word.startsWith(term)));
  for (const value of new Set(topics.map(t => t.area))) area.add(new Option(value, value));
  // Position ordinary signs as superscripts; do not rely on system font fallback.
  function setProse(node, text) {
    node.replaceChildren(...text.split(/([⁺⁻])/).map(part => {
      if (part !== '⁺' && part !== '⁻') return part;
      const sup = document.createElement('sup');
      sup.textContent = part === '⁺' ? '+' : '−';
      return sup;
    }));
  }
  function read() {
    const topic = selectedTopic();
    back.hidden = true;
    tryExample.hidden = !topic?.example || typeof globalThis.AtlasResonance?.openExample !== 'function';
    if (!tryExample.hidden) tryExample.textContent = 'Try this example: ' + topic.example.name;
    el('reading').hidden = !topic;
    el('solution').open = false;
    if (!topic) return;
    el('title').textContent = topic.title;
    el('concepts').replaceChildren(...topic.concepts.map(text => {
      const p = document.createElement('p'); setProse(p, text); return p;
    }));
    for (const field of ['question','answer','pitfall']) setProse(el(field), topic[field]);
  }
  function filter() {
    const previous = picker.value, terms = wordsOf(query.value);
    const matches = index.filter(({topic,words}) => (!area.value || topic.area === area.value) && terms.every(term => matchesWord(words, term)));
    picker.replaceChildren(...matches.map(({topic}) => new Option(topic.title, topic.id)));
    if (matches.some(({topic}) => topic.id === previous)) picker.value = previous;
    picker.disabled = !matches.length;
    el('count').textContent = matches.length ? `${matches.length} of ${topics.length} topics` : 'No matching topics. Clear the search or choose All areas.';
    read();
  }
  area.addEventListener('change',filter); query.addEventListener('input',filter); picker.addEventListener('change',read);
  filter();
})();
