/* Local teaching models. A copied input never becomes a conformer or updates the desk. */
(() => {
  'use strict';
  const lessons = [
    ['CCO', 'Ethanol', 'Find the oxygen and follow its two bonds. One ends at a carbon and the other at a hydrogen.',
      'Can ethanol donate a hydrogen bond?', 'Yes. The O–H bond is polar. Its hydrogen can interact with a lone pair on another molecule. Compare methoxymethane next.'],
    ['COC', 'Methoxymethane', 'This ether has the same formula as ethanol. Turn the model until you can see both carbons bonded to oxygen.',
      'Why can it accept a hydrogen bond but not donate one?', 'Oxygen has available lone pairs, but there is no O–H bond. The six hydrogens are attached to carbon. These are constitutional isomers, not two views of ethanol.'],
    ['C', 'Methane', 'Look between two hydrogens, then rotate until one hydrogen hides the carbon.',
      'Why can a flat view make two bonds look perpendicular?', 'You see a projection of a tetrahedron. All four C–H bonds are equivalent, with angles near 109.5° in methane. The angle on the screen depends on your viewpoint.'],
    ['CC', 'Ethane', 'Look down the carbon–carbon bond. Each carbon has three hydrogen neighbours and one carbon neighbour.',
      'Does dragging change the conformation?', 'No. You rotate the whole model. Changing the conformation would require turning one methyl group relative to the other around the C–C bond.'],
    ['CCCC', 'Butane', 'Look down the middle bond. The two outer carbons mark the methyl groups. Try 180°, +60° and 0° in the Newman view.',
      'Why are two staggered shapes not equally favourable?', 'In anti butane (180°), the methyl groups are farther apart than in a gauche shape (±60°). Bringing them closer costs steric energy. At 0° the methyl groups eclipse each other. This model shows geometry, not an energy calculation.'],
    ['C=C', 'Ethene', 'Turn the double bond edge-on. The six atoms lie in a plane. Two parallel rods represent one double bond.',
      'Why is rotation around C=C restricted?', 'The π bond relies on sideways overlap of parallel p orbitals. Twisting one end by 90° would lose this overlap. The rods show bond order, not orbital positions.'],
    ['C#C', 'Ethyne', 'Trace the straight H–C≡C–H axis. Each carbon has only two bonded neighbours.',
      'How can each carbon still have a valence of four?', 'The triple bond contributes three bond orders and a C–H bond contributes one. Two bonding directions around an sp carbon give a linear arrangement.'],
    ['C=O', 'Methanal', 'Locate the double bond from carbon to oxygen. The two remaining bonds on carbon lead to hydrogens.',
      'Which end of the carbonyl attracts an electron-rich reagent?', 'Oxygen draws electron density towards itself. The partially positive carbon is the electrophilic end. The model colours identify elements, not charge.'],
    ['CC(=O)O', 'Ethanoic acid', 'Both oxygens are attached to the same carbon. One is double-bonded; the other carries a hydrogen.',
      'What changes when the O–H proton leaves?', 'The O–H electrons stay with oxygen. In the acetate ion, the negative charge is delocalised over both oxygens. Compare the acetate drawings in Resonance structures.'],
    ['CCN', 'Ethanamine', 'Find nitrogen. It has three single bonds and a lone pair that is not drawn.',
      'Why can this molecule act as a base?', 'Nitrogen can use its lone pair to form a bond to a proton, giving an ethylammonium ion with four bonds to nitrogen and a positive formal charge.'],
    ['CCBr', 'Bromoethane', 'Locate the carbon attached to bromine, then find the adjacent carbon. These sites play different roles in the bromoethane fork.',
      'Which bond breaks in both substitution and elimination?', 'The C–Br bond breaks. Substitution replaces bromine with another group. Elimination also removes a hydrogen on the adjacent carbon and forms C=C. A model alone cannot predict the product ratio.'],
    ['C1=CC=CC=C1', 'Benzene', 'Rotate the ring to see its plane. The alternating rods show one way of assigning the π bonds.',
      'Are there really two different C–C bond lengths here?', 'No. All six carbon–carbon bonds are equivalent in benzene. The π electrons are delocalised; one alternating drawing cannot show this by itself.']
  ];
  const el = id => document.getElementById('kit-' + id);
  const dialog = document.getElementById('model-kit'), svg = el('model'), picker = el('example');
  const ns = 'http://www.w3.org/2000/svg';
  const palette = {
    C:['Carbon','#42546c'], H:['Hydrogen','#e9eef6'], O:['Oxygen','#df4438'], N:['Nitrogen','#356dd6'],
    F:['Fluorine','#78ceac'], Cl:['Chlorine','#199667'], Br:['Bromine','#ab532d'], I:['Iodine','#9250b6']
  };
  let geometry, opening, pitch, yaw, drag, frame, description;
  const inspector = el('atom');
  const atomName = i => geometry.atoms[i].e + (i+1);
  const orders = ['', 'single', 'double', 'triple'];
  let selected = null;
  const neighbours = new Map();

  function observation(element) {
    const has = (symbol,order) => [...neighbours].some(([i,n])=>geometry.atoms[i].e===symbol && n===order);
    if (element==='O') {
      if (has('C',2)) return 'This is the oxygen of a carbonyl group (C=O).';
      if (has('H',1)) return 'This oxygen has an O–H bond. Follow it to the hydrogen.';
      if ([...neighbours.keys()].filter(i=>geometry.atoms[i].e==='C').length===2)
        return 'Two carbons share this oxygen. There is no O–H bond here.';
    }
    if (element==='C' && has('O',2)) return 'This is the carbon of a carbonyl group (C=O).';
    if (element==='H' && has('O',1)) return 'This hydrogen is bonded to oxygen, not carbon.';
    return '';
  }

  // Index atoms in the source geometry, never their depth-sorted screen order.
  function inspect(i, resetView=false) {
    selected = i;
    inspector.value = i===null ? '' : String(i);
    neighbours.clear();
    const links = el('neighbours');
    links.replaceChildren();
    if (i!==null) {
      for (const {a,b,order} of geometry.bonds) {
        if (i===a || i===b) neighbours.set(i===a ? b : a,order);
      }
    }
    const bonds = [];
    for (const [other,order] of neighbours) {
      const label = `${atomName(other)} · ${orders[order]}`;
      bonds.push(label);
      const button = document.createElement('button');
      button.className='plain-button'; button.type='button'; button.textContent=label;
      button.setAttribute('aria-label',`Follow ${orders[order]} bond to ${atomName(other)}`);
      button.addEventListener('click',()=>{inspect(other);inspector.focus({preventScroll:true});});
      links.append(button);
    }
    let detail='';
    if (i!==null) {
      const element=geometry.atoms[i].e, sum=[...neighbours.values()].reduce((a,b)=>a+b,0);
      detail=`${atomName(i)} · ${palette[element][0]} · ${neighbours.size} bonded ${neighbours.size===1?'atom':'atoms'} · Bond order sum: ${sum}. ${observation(element)}`.trim();
    }
    el('detail').textContent = detail;
    svg.setAttribute('aria-label',i===null ? description : `${description} ${detail} ${bonds.join('; ')}.`);
    if (resetView) reset(); else render();
  }
  inspector.addEventListener('change',()=>inspect(inspector.value==='' ? null : Number(inspector.value)));
  function node(tag, attrs, text) {
    const item = document.createElementNS(ns, tag);
    for (const [key,value] of Object.entries(attrs)) item.setAttribute(key, value);
    if (text) item.textContent = text;
    return item;
  }
  function shape(record) {
    // The general local layout doesn't constrain torsions. Start ethane
    // staggered: opposite methyl groups, with tetrahedral H–C–C angles.
    if (record.notation === 'CC') {
      const model = MoleculeGeometry.layout2D(record,true);
      const axial = 1.09 / 3, radial = axial * Math.sqrt(8);
      for (const [carbon,side] of [[0,-1],[1,1]]) {
        Object.assign(model.atoms[carbon],{x:side*.77,y:0,z:0});
        const hydrogens = model.bonds.filter(bond=>bond.a===carbon && model.atoms[bond.b].e==='H');
        hydrogens.forEach(({b},i)=>{
          const angle = i*2*Math.PI/3;
          Object.assign(model.atoms[b],{x:side*(.77+axial),y:side*radial*Math.cos(angle),z:side*radial*Math.sin(angle)});
        });
      }
      return model;
    }
    // Use idealised arrangements for the small planar lessons, including equivalent inputs.
    if (record.notation === 'C=C' || record.notation === 'C#C' || record.notation === 'C=O') {
      const linear = record.notation === 'C#C', half = linear ? .60 : .66;
      const positions = linear ? [[-half,0],[half,0],[-1.66,0],[1.66,0]] :
        [[-half,0],[half,0],[-1.2,.94],[-1.2,-.94],[1.2,.94],[1.2,-.94]];
      const flat = MoleculeGeometry.layout2D(record,true);
      flat.atoms.forEach((a,i) => { [a.x,a.y] = positions[i]; a.z = 0; });
      return flat;
    }
    if (BenzeneView.matches(record)) {
      const flat = MoleculeGeometry.layout2D(record,true);
      flat.atoms.forEach(a => { a.x *= 1.4; a.y *= 1.4; a.z = 0; });
      return flat;
    }
    return MoleculeGeometry.layout3D(record);
  }
  const rad = Math.PI / 180;
  function project({e,x,y,z},index) {
    const u = Math.cos(yaw)*x + Math.sin(yaw)*z, w = Math.cos(yaw)*z - Math.sin(yaw)*x;
    return {index,e,x:u,y:-Math.cos(pitch)*y + Math.sin(pitch)*w,z:Math.sin(pitch)*y + Math.cos(pitch)*w,
      r:e === 'H' ? .265 : ['Br','Cl','I'].includes(e) ? .52 : .415};
  }
  function gradient(id, type, attrs, stops) {
    const g = node(type+'Gradient',{id:'kit-'+id,...attrs});
    for (const [offset,color,opacity] of stops) g.append(node('stop',{offset,'stop-color':color,'stop-opacity':opacity}));
    return g;
  }
  function render() {
    const ink = el('finish').value === 'ink', gloss = el('finish').value === 'enamel';
    const points = geometry.atoms.map(project);
    const extent = (axis) => [Math.min(...points.map(p=>p[axis]-p.r)), Math.max(...points.map(p=>p[axis]+p.r))];
    const [left,right] = extent('x'), [top,bottom] = extent('y');
    // Don't magnify an end-on bond into a giant atom. Keep a stable scale
    // during rotation, shrinking only if the model would leave the viewport.
    const span = Math.max(...geometry.atoms.map(a=>Math.hypot(a.x,a.y,a.z)));
    const scale = Math.min(120,240/(span+.42),470/(right-left),340/(bottom-top));
    for (const p of points) {
      p.x = 270 + (p.x - (right+left)/2)*scale; p.y = 195 + (p.y - (top+bottom)/2)*scale; p.r *= scale;
    }
    const defs = node('defs',{});
    defs.append(gradient('light','radial',{cx:'.32',cy:'.24',r:'.79'},[
      [0,'white',gloss ? .62 : .34],[.42,'white',0],[.58,'#10192b',.04],[.92,'#10192b',gloss ? .55 : .36],[1,'#293749',.22]
    ]),gradient('rod','linear',{x1:0,y1:0,x2:0,y2:1},[
      [0,'#47576c',1],[.28,'#d8e2ed',1],[.5,'#a2b4c8',1],[1,'#495b72',1]
    ]));
    const scene = node('g',{'stroke-linejoin':'round'});
    // Draw each rod just before its nearer endpoint. Trim at the far
    // silhouette so a rod never cuts through the far atom's label.
    for (const p of [...points].sort((a,b)=>a.z-b.z)) {
      for (const {a,b,order} of geometry.bonds) {
        const near = points[a].z > points[b].z ? a : b;
        if (points[near] !== p) continue;
        const far = points[near===a?b:a], dx=p.x-far.x, dy=p.y-far.y, length=Math.hypot(dx,dy);
        if (length <= far.r) continue;
        const rod = node('g',{transform:`translate(${far.x} ${far.y}) rotate(${Math.atan2(dy,dx)/rad})`});
        const thick = scale*(order===1 ? .155 : .092);
        for (let k=0;k<order;k++) {
          const y=(k-(order-1)/2)*thick*1.85, start=Math.sqrt(Math.max(0,far.r**2-y**2))-thick*.35;
          rod.append(node('rect',{x:start,y:y-thick/2,width:length-start,height:thick,rx:thick*.16,
            fill:ink?'#798da4':'url(#kit-rod)',stroke:'#32465c','stroke-width':ink?1.8:.55}));
        }
        scene.append(rod);
      }
      const atom = node('g',{transform:`translate(${p.x} ${p.y})`,'data-element':p.e,'data-atom':p.index});
      atom.append(node('circle',{r:p.r,fill:palette[p.e][1],stroke:'#243954','stroke-width':ink?2.6:.85}));
      if (!ink) atom.append(node('circle',{r:p.r,fill:'url(#kit-light)'}));
      if (gloss) atom.append(node('ellipse',{cx:-p.r*.29,cy:-p.r*.59,rx:p.r*.26,ry:p.r*.105,transform:'rotate(-23)',fill:'#fff',opacity:'.72'}));
      const focus = p.index===selected, linked = neighbours.has(p.index);
      if (focus || linked) {
        const ring = {r:p.r+3,fill:'none','stroke-dasharray':focus?'none':'5 4'};
        atom.append(node('circle',{...ring,stroke:'white','stroke-width':5}),
          node('circle',{...ring,stroke:'#086059','stroke-width':3}));
      }
      const label = focus || linked ? atomName(p.index) : el('labels').checked ? p.e : '';
      if (label) atom.append(node('text',{y:p.r*.24,'text-anchor':'middle','font-family':'sans-serif',
        'font-size':p.r*Math.min(.78,2.1/label.length),'font-weight':'bold',fill:['H','F'].includes(p.e)?'#132338':'white',stroke:['H','F'].includes(p.e)?'white':'#142030','stroke-width':1.8,'paint-order':'stroke'},label));
      scene.append(atom);
    }
    svg.replaceChildren(defs,scene);
  }
  function reset() {
    pitch=opening[0]*rad; yaw=opening[1]*rad;
    render();
  }
  const twist = el('twist'), axisPicker = el('axis'), front = el('front'), rear = el('rear');
  const slider = el('angle'), newman = el('newman');
  let axes, axis, initialAtoms;

  function drawNewman({angles,alignment,degrees}) {
    const first = Number(front.value), last = Number(rear.value);
    const sequence = [first,axis.a,axis.b,last].map(atomName).join('–');
    const angle = Math.round(degrees);
    const magnitude = Math.abs(angle);
    const pair = magnitude===180 ? 'anti' : magnitude===60 ? 'gauche' : magnitude===0 ? 'syn' : '';
    const reading = `${sequence} · ${angle}°${pair ? ' ('+pair+')' : ''} · ${alignment}`;
    const elements = [geometry.atoms[first].e,geometry.atoms[last].e];
    const e2 = elements.includes('H') && elements.some(e=>['Cl','Br','I'].includes(e));
    const note = !e2 ? '' : magnitude===180 ? ' These C–H and C–halogen bonds are anti-periplanar, the usual alignment for E2 elimination. This does not predict a reaction.' : ' Try 180° to line up these bonds for E2 elimination.';
    el('alignment').textContent = reading + '.' + note;
    el('degrees').textContent = angle+'°';
    slider.value = angle;
    newman.setAttribute('aria-label',`Newman projection: ${reading}. Front: ${axis.front.map(atomName).join(', ')}. Rear: ${axis.rear.map(atomName).join(', ')}.`);
    const strokes = node('g',{'stroke-width':3,'stroke-linecap':'round'});
    const labels = node('g',{'text-anchor':'middle','font-size':15,'font-weight':650});
    // Two label radii keep both atom numbers legible even at exact eclipse.
    for (const [group,near] of [[axis.rear,false],[axis.front,true]]) {
      for (const i of group) {
        const theta = angles.get(i)*rad, x = Math.sin(theta), y = -Math.cos(theta);
        const start = near ? 0 : 30, end = near ? 54 : 96;
        const color = i===first || i===last ? 'var(--accent-ink)' : 'currentColor';
        strokes.append(node('line',{x1:x*start,y1:y*start,x2:x*end,y2:y*end,stroke:color,'stroke-width':near?4:2}));
        labels.append(node('text',{x:x*end,y:y*end+5,fill:color,stroke:'var(--wash)','stroke-width':6,'paint-order':'stroke'},atomName(i)));
      }
    }
    newman.replaceChildren(node('circle',{r:30,fill:'none',stroke:'currentColor','stroke-width':2}),strokes,
      node('circle',{r:5,fill:'currentColor'}),labels);
  }
  function readTorsion() {
    const view = KitTorsion.view(geometry.atoms,axis,Number(front.value),Number(rear.value));
    if (Math.round(view.degrees)===-180) view.degrees=180;
    drawNewman(view);
  }
  function chooseAxis() {
    axis = axes[Number(axisPicker.value)];
    for (const [select,group] of [[front,axis.front],[rear,axis.rear]]) {
      select.replaceChildren(...group.map(i=>new Option(atomName(i),String(i))));
    }
    readTorsion();
  }
  function setAngle(target) {
    if (!axis) return;
    const first = Number(front.value), last = Number(rear.value);
    geometry.atoms = KitTorsion.turn(geometry.atoms,axis,first,last,target);
    const view = KitTorsion.view(geometry.atoms,axis,first,last);
    // Keep the thumb at the requested end of the range at the ±180° seam.
    drawNewman({...view,degrees:target});
    render();
  }
  axisPicker.addEventListener('change',chooseAxis);
  for (const select of [front,rear]) select.addEventListener('change',readTorsion);
  slider.addEventListener('input',()=>setAngle(Number(slider.value)));
  for (const button of el('presets').children) button.addEventListener('click',()=>setAngle(Number(button.dataset.angle)));
  el('restore').addEventListener('click',()=>{geometry.atoms=initialAtoms;readTorsion();render();});

  function show(record, lesson) {
    drag=null;
    geometry = shape(record);
    axes = KitTorsion.axes(geometry);
    axis = axes[0];
    if (record.notation==='C(C)CC') {
      // Anti backbone, with both terminal methyl groups staggered too.
      for (const bond of axes) geometry.atoms = KitTorsion.turn(geometry.atoms,bond,bond.front[0],bond.rear[0],180);
      twist.open=true;
    }
    initialAtoms = geometry.atoms;
    el('rotor').hidden = !axis;
    el('no-axis').hidden = !!axis;
    axisPicker.replaceChildren(...axes.map(({a,b},i)=>new Option(`${atomName(a)} → ${atomName(b)}`,String(i))));
    if (axis) chooseAxis();
    // Keep all atom labels and the short bonds to rear hydrogens visible at reset.
    const poses = {'C(C)O':[15,-30], CC:[25,-40], 'C(C)CC':[-58,-16], 'C(C)N':[5,-15], 'C(C)(O)=O':[-10,30]};
    opening = poses[record.notation] || MoleculeGeometry.openingPose(geometry);
    const counts = new Map();
    for (const a of geometry.atoms) counts.set(a.e,(counts.get(a.e)||0)+1);
    el('key').replaceChildren(...Array.from(counts,([e,n])=>{
      const span=document.createElement('span'); span.style.setProperty('--ball',palette[e][1]);
      span.textContent=`${palette[e][0]} × ${n}`; return span;
    }));
    const name = lesson?.[1] || record.name;
    el('name').textContent = name;
    el('formula').textContent = MoleculeRecords.prettyFormula(record.formula);
    const multiple = record.bonds.filter(b=>b.order>1).length;
    el('note').textContent = lesson?.[2] || `Local structure: ${record.notation}. The rods show connections, not physical lengths.`;
    el('question').textContent = lesson?.[3] || 'How many pairs of atoms share a multiple bond?';
    el('answer').textContent = lesson?.[4] || `${multiple}. Count each double or triple bond once, even though it is drawn with two or three rods.`;
    el('solution').open=false; el('error').textContent='';
    description=`${name}, ${record.formula}. Illustrative model. Connectivity in SMILES: ${record.notation}.`;
    inspector.replaceChildren(new Option('Whole model',''), ...geometry.atoms.map(({e},i)=>
      new Option(`${atomName(i)} · ${palette[e][0]}`,String(i))));
    inspect(null,true);
  }
  lessons.forEach(([code,name])=>picker.add(new Option(name,code)));
  function study() {
    const lesson=lessons.find(l=>l[0]===picker.value);
    if (lesson) {
      picker.querySelector('option[value="custom"]')?.remove();
      show(ModelInput.preview(lesson[0]),lesson);
    }
  }
  el('open').addEventListener('click',()=>{
    if (!geometry) study();
    const rows = ModelDesk.kitRows().filter(row=>row.input.trim());
    el('row').replaceChildren(new Option('Choose a row…',''), ...rows.map(row=>
      new Option(`${row.id} · ${row.input.slice(0,50)}`,row.input)));
    el('row').disabled=!rows.length;
    dialog.showModal();
  });
  el('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{drag=null;});
  picker.addEventListener('change',study);
  el('row').addEventListener('change',()=>{
    if (!el('row').value) return;
    el('input').value=el('row').value;
    el('row').value='';
    el('input').focus();
  });
  el('form').addEventListener('submit',e=>{
    e.preventDefault();
    const value=el('input').value;
    const record=value.length<=100 && ModelInput.preview(value,{maxAtoms:12});
    if (!record) {
      el('error').textContent='Model unchanged. Use up to 100 characters and 12 non-hydrogen atoms. Try CC(C)O without stereo, isotope or charge notation.'; return;
    }
    if (!picker.querySelector('option[value="custom"]')) picker.add(new Option('Your model','custom'));
    picker.value='custom'; show(record); svg.focus(); dialog.scrollTop=0;
  });
  el('finish').addEventListener('change',render);
  el('labels').addEventListener('change',render);
  el('reset').addEventListener('click',reset);
  svg.addEventListener('keydown',e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const step = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if (e.key==='Home') { e.preventDefault(); reset(); }
    else if (step) { e.preventDefault(); yaw+=step[0]*15*rad; pitch+=step[1]*15*rad; render(); }
  });
  svg.addEventListener('pointerdown',e=>{
    if (drag || e.button!==0) return;
    const atom = e.target.closest('[data-atom]');
    drag={id:e.pointerId, atom:atom ? Number(atom.dataset.atom) : null,
      x:e.clientX,y:e.clientY, yaw,pitch, moved:false};
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove',e=>{
    if (drag?.id!==e.pointerId) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if (!drag.moved && Math.hypot(dx,dy)<5) return;
    drag.moved=true;
    yaw=drag.yaw+dx*.012; pitch=drag.pitch+dy*.012;
    if (!frame) frame=requestAnimationFrame(()=>{frame=null;render();});
  });
  svg.addEventListener('pointerup',e=>{
    if (drag?.id!==e.pointerId) return;
    const {moved,atom}=drag;
    drag=null;
    if (!moved) inspect(atom===selected ? null : atom);
  });
  for (const event of ['pointercancel','lostpointercapture']) {
    svg.addEventListener(event,e=>{if (drag?.id===e.pointerId) drag=null;});
  }
  el('print').addEventListener('click',()=>window.print());
  el('download').addEventListener('click',()=>{
    const copy=svg.cloneNode(true);
    copy.removeAttribute('id'); copy.removeAttribute('aria-describedby'); copy.removeAttribute('aria-keyshortcuts'); copy.removeAttribute('tabindex');
    copy.setAttribute('width',1080); copy.setAttribute('height',780);
    copy.prepend(node('title',{},svg.getAttribute('aria-label')));
    const blob=new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'});
    BondAtlas.saveBlob(blob,'orgchem-model.svg');
  });
})();
