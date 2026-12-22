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
  let matches = [];
  function filter() {
    const previous = picker.value, terms = wordsOf(query.value);
    matches = index.filter(({topic,words}) => (!area.value || topic.area === area.value) && terms.every(term => matchesWord(words, term)))
      .map(entry => entry.topic);
    picker.replaceChildren(...matches.map(topic => new Option(topic.title, topic.id)));
    if (matches.some(topic => topic.id === previous)) picker.value = previous;
    picker.disabled = el('practice').disabled = !matches.length;
    el('clear').disabled = !area.value && !query.value;
    el('count').textContent = matches.length ? `${matches.length} of ${topics.length} topics` : 'No matching topics. Clear the search or choose All areas.';
    if (!matches.length || picker.value !== previous) read();
  }
  area.addEventListener('change',filter); query.addEventListener('input',filter); picker.addEventListener('change',read);
  el('clear').addEventListener('click',()=>{
    area.value = query.value = '';
    filter(); query.focus();
  });
  filter();

  // Practice has its own cursor. Revealing an answer must not change the
  // selected reading, open solution or the return link from a resonance pair.
  const session = el('session');
  let round = [], marked = [], position = 0;
  function showCard() {
    const topic = round[position];
    el('draft').value = '';
    el('card').hidden = !topic;
    el('complete').hidden = !!topic;
    el('feedback').hidden = true;
    el('reveal').hidden = false;
    if (topic) {
      el('progress').textContent = `Question ${position+1} of ${round.length} · ${topic.area}`;
      el('card-title').textContent = topic.title;
      setProse(el('prompt'),topic.question);
    } else {
      el('progress').textContent = 'Round complete';
      el('card-title').textContent = marked.length ? 'Topics to revisit' : 'All topics reviewed';
      el('summary').textContent = `You marked ${round.length-marked.length} of ${round.length} as “Got it” and ${marked.length} for review.`;
      el('marked').replaceChildren(...marked.map(t=>{
        const item=document.createElement('li'); item.textContent=t.title; return item;
      }));
      el('retry').hidden = !marked.length;
    }
    session.scrollTop = 0;
    el('card-title').focus({preventScroll:true});
  }
  function startRound(list) {
    round=list; marked=[]; position=0;
    if (!session.open) session.showModal();
    showCard();
  }
  el('practice').addEventListener('click',()=>{
    const start=picker.selectedIndex;
    if (start>=0) startRound([...matches.slice(start),...matches.slice(0,start)]);
  });
  el('reveal').addEventListener('click',()=>{
    const topic=round[position];
    setProse(el('worked'),topic.answer);
    setProse(el('caution'),topic.pitfall);
    el('reveal').hidden=true;
    el('feedback').hidden=false;
    el('feedback-title').focus({preventScroll:true});
    el('feedback').scrollIntoView?.({block:'nearest'});
  });
  function advance(review) {
    if (el('feedback').hidden) return;
    if (review) marked.push(round[position]);
    position++;
    showCard();
  }
  el('again').addEventListener('click',()=>advance(true));
  el('got').addEventListener('click',()=>advance(false));
  el('retry').addEventListener('click',()=>startRound(marked));
  for (const id of ['end','return']) el(id).addEventListener('click',()=>session.close());
  session.addEventListener('close',()=>{
    if (session.open) return;
    el('draft').value='';
    round=[]; marked=[]; position=0;
    el('marked').replaceChildren();
  });
})();
