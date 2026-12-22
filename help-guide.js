/* Optional help: keep navigation local to this dialog, never to the molecule desk. */
(() => {
  'use strict';
  const {topics} = window.AtlasHelpTopics;
  const get = id => document.getElementById(id);
  const dialog = get('help-guide'), picker = get('help-topic');
  const firstRun = topics.filter(topic => topic.firstRun);
  let steps = firstRun, index = 0;

  const query = get('help-query');
  const normalize = text => text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[-–—]/g,' ');
  function indexText(value) {
    const text = normalize(value);
    const words = new Set(text.match(/[\p{L}\p{N}]+/gu));
    // Short chemistry terms such as IR should not match “first” or “pairs”.
    return term => /^[\p{L}\p{N}]{1,3}$/u.test(term) ? words.has(term) : text.includes(term);
  }
  const searchIndex = topics.map(topic => ({
    topic, inTitle:indexText(topic.title+' '+topic.since),
    inTask:indexText([topic.title,topic.since,topic.tour,...topic.body].join(' '))
  }));
  const selected = () => topics.find(topic => topic.id === picker.value);
  function filter() {
    const previous = picker.value;
    const terms = normalize(query.value).split(/\s+/).filter(Boolean);
    // Prefer tasks named by the user over incidental mentions in long articles.
    const hits = searchIndex.filter(hit=>terms.every(hit.inTask));
    if (terms.length) {
      const rank = hit => terms.filter(hit.inTitle).length;
      hits.sort((a,b)=>rank(b)-rank(a));
    }
    picker.replaceChildren(...hits.map(({topic})=>new Option(topic.title,topic.id)));
    if (!terms.length && hits.some(({topic})=>topic.id===previous)) picker.value=previous;
    picker.disabled = get('help-result').hidden = !hits.length;
    get('help-clear').disabled = !query.value;
    get('help-count').textContent = hits.length ? `${hits.length} of ${topics.length} tasks` : 'No matching tasks. Try fewer words or clear the search.';
    article();
  }
  function clearSearch() { query.value=''; filter(); }
  query.addEventListener('input',filter);
  get('help-clear').addEventListener('click',()=>{clearSearch();query.focus();});
  function appendDownload(container, filename) {
    if (!filename) return;
    const link = document.createElement('a');
    link.href = filename;
    link.download = filename;
    link.textContent = `Download ${filename}`;
    container.append(link);
  }
  function article() {
    const topic = selected();
    if (!topic) {
      get('help-article').textContent=get('help-since').textContent='';
      get('help-body').replaceChildren();
      return;
    }
    get('help-article').textContent = topic.title;
    get('help-since').textContent = topic.since;
    get('help-body').replaceChildren(...topic.body.map(text => {
      const p = document.createElement('p'); p.textContent = text; return p;
    }));
    appendDownload(get('help-body'), topic.download);
  }
  function wiki() {
    get('help-lesson').hidden = true;
    get('help-wiki').hidden = false;
    article(); (picker.disabled ? query : picker).focus();
  }
  function step() {
    const topic = steps[index];
    const heading = get('help-step');
    get('help-wiki').hidden = true;
    get('help-lesson').hidden = false;
    get('help-progress').textContent = `Step ${index+1} of ${steps.length}`;
    heading.textContent = topic.title;
    const instruction = get('help-instruction');
    instruction.textContent = topic.tour;
    if (topic.download) instruction.append(document.createElement('br'));
    appendDownload(instruction, topic.download);
    get('help-version').textContent = topic.since;
    picker.value = topic.id;
    get('help-prev').disabled = index === 0;
    get('help-next').textContent = index === steps.length-1 ? 'Finish' : 'Next';
    heading.focus();
  }
  function start(sequence) {
    if (sequence===firstRun) clearSearch();
    steps = sequence; index = 0; step();
  }
  get('about-button').addEventListener('click', () => {
    dialog.showModal();
    // A reader can close the guide, try the step, then return to the same page.
    if (get('help-lesson').hidden && get('help-wiki').hidden) start(firstRun);
    else if (get('help-wiki').hidden) get('help-step').focus();
    else (picker.disabled ? query : picker).focus();
  });
  get('help-start').addEventListener('click', () => start(firstRun));
  get('help-index').addEventListener('click', wiki);
  picker.addEventListener('change', article);
  get('help-walk').addEventListener('click', () => {
    const topic=selected();
    if (topic) start([topic]);
  });
  get('help-prev').addEventListener('click', () => { if(index > 0) { index--; step(); } });
  get('help-next').addEventListener('click', () => {
    if (index === steps.length-1) wiki();
    else { index++; step(); }
  });
  get('help-scope').addEventListener('click', () => {
    dialog.close();
    const coverage = get('coverage'); coverage.open = true;
    coverage.querySelector('summary').focus();
  });
  filter();
})();
