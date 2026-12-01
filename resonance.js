/* Each pair shares atom labels, coordinates and sigma connectivity. Only pi bonds and formal charges vary. */
(() => {
  'use strict';
  const branch = [[35,74],[105,74],[164,27],[164,121]], fork = [[0,1],[1,2],[1,3]];
  const examples = [
    {name:'Acetate', atoms:['CH₃','C','O','O'], xy:branch, edges:fork, doubles:[[1],[2]], charges:[{3:-1},{2:-1}],
      note:'The two oxygens are equivalent. A lone pair on the singly bonded oxygen can be drawn as a π bond while the other π pair becomes a lone pair. In the ion the two C–O bonds are equivalent; neither oxygen permanently owns the whole negative charge.'},
    {name:'Acetone enolate', atoms:['CH₃','C','O','CH₂'], xy:branch, edges:fork, doubles:[[2],[1]], charges:[{2:-1},{3:-1}],
      note:'The same CH₂ group stays attached to the same carbon. Drawing an oxygen lone pair as C=O puts the adjacent π pair on CH₂. Both drawings matter, but they are not equivalent: the contributor with negative charge on the more electronegative oxygen is favored.'},
    {name:'Acetamide', atoms:['CH₃','C','O','NH₂'], xy:branch, edges:fork, doubles:[[1],[2]], charges:[{},{2:-1,3:1}],
      note:'Draw the nitrogen lone pair as a C=N bond and the C=O π pair on oxygen. The neutral drawing contributes more than the charge-separated one. The second helps explain why the C–N bond has partial double-bond character and resists rotation.'},
    {name:'Allyl cation', atoms:['CH₂','CH','CH₂'], xy:[[36,88],[105,52],[174,88]], edges:[[0,1],[1,2]], doubles:[[0],[1]], charges:[{2:1},{0:1}],
      note:'The π pair can be drawn at either end of this three-carbon unit. The two terminal CH₂ groups are equivalent and share the positive charge. No hydrogen changes carbon.'},
    {name:'Benzene', atoms:Array(6).fill('CH'), xy:[[105,18],[158,44],[158,102],[105,132],[52,102],[52,44]], edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]], doubles:[[0,2,4],[1,3,5]], charges:[{},{}],
      note:'The two equivalent Kekulé drawings place three π bonds on alternating edges. The six π electrons are delocalized around one ring with six equivalent C–C bonds. Unlike cyclohexene, benzene has no single localized C=C bond.'}
  ];
  const picker=document.getElementById('resonance-example'), pair=document.getElementById('resonance-pair');
  function svgNode(tag,attrs){
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    return node;
  }
  function drawing(example,side){
    const {name,atoms,xy,edges,doubles,charges}=example, letter=side?'B':'A';
    const charge=charges[side], totals=Object.values(charge).reduce((a,b)=>a+b,0);
    const chargeText=q=>q<0?'−1':q>0?'+1':'0';
    const accessible=atoms.map((a,i)=>`Atom ${i+1}: ${a}${charge[i]?`, formal charge ${chargeText(charge[i])}`:''}`).join('; ');
    const bonds=edges.map(([a,b],i)=>`${a+1} to ${b+1} ${doubles[side].includes(i)?'double':'single'}`).join('; ');
    const svg=svgNode('svg',{viewBox:'0 0 210 150',role:'img','aria-label':`${name}, contributor ${letter}. ${accessible}. Bonds: ${bonds}.`});
    edges.forEach(([a,b],i)=>{
      const [x,y]=xy[a],[u,v]=xy[b],length=Math.hypot(u-x,v-y),dx=(u-x)/length,dy=(v-y)/length;
      // Stop at the label box so lines never run through an O or the charge sign.
      const inset=i=>Math.min((5*(atoms[i].length+(charge[i]?1:0))+3)/Math.abs(dx),12/Math.abs(dy));
      const start=inset(a), end=inset(b);
      for(const shift of doubles[side].includes(i)?[-2.3,2.3]:[0]){
        svg.append(svgNode('line',{x1:x+start*dx-shift*dy,y1:y+start*dy+shift*dx,x2:u-end*dx-shift*dy,y2:v-end*dy+shift*dx,stroke:'currentColor','stroke-width':2}));
      }
    });
    atoms.forEach((a,i)=>{
      const [x,y]=xy[i], label=svgNode('text',{x,y,'text-anchor':'middle','dominant-baseline':'central'});
      label.textContent=a+(charge[i]===1?'⁺':charge[i]===-1?'⁻':'');svg.append(label);
    });
    const fig=document.createElement('figure'),caption=document.createElement('figcaption');
    caption.textContent=`Contributor ${letter} · net charge ${chargeText(totals)}`;fig.append(svg,caption);return fig;
  }
  function show(){
    const example=examples[picker.selectedIndex],arrow=document.createElement('span');
    arrow.className='resonance-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↔';
    pair.replaceChildren(drawing(example,0),arrow,drawing(example,1));
    document.getElementById('resonance-note').textContent=example.note;
  }
  for(const {name} of examples)picker.add(new Option(name,name));
  picker.addEventListener('change',show);show();
})();
