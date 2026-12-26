'use strict';
const assert = require('node:assert/strict');
require('./chemistry.js');
require('./molecule-record.js');
const input = require('./model-input.js');
const geometry = require('./geometry.js');
const {axes,view,turn} = require('./kit-torsion.js');
const shape = text => geometry.layout3D(input.preview(text));
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const close = (a,b) => assert(Math.abs(a-b)<1e-8, `${a} != ${b}`);

for (const text of ['C','C=C','C#C','CC=CC','CC(=O)N','C1CCCCC1','C1=CC=CC=C1','C1CC2CCC1C2']) {
  assert.equal(axes(shape(text)).length,0,text);
}
assert.equal(axes(shape('CC1CCCCC1')).length,1,'allow an exocyclic bond only');
assert.equal(axes(shape('CCCC')).length,3);
const branched = shape('CC(C)CCO');
const axis = axes(branched)[0];
assert(axis.internal);
const {atoms,bonds} = branched;
const original = structuredClone(atoms);
for (const first of axis.front) for (const last of axis.rear) {
  for (const target of [-180,-127,-60,0,60,114,180]) {
    const rotated = turn(atoms,axis,first,last,target);
    const {degrees} = view(rotated,axis,first,last);
    close((degrees-target+540)%360,180);
    for (const {a,b} of bonds) close(distance(rotated[a],rotated[b]),distance(atoms[a],atoms[b]));
    for (const [i,a] of atoms.entries()) {
      if (!axis.moving.has(i)) assert.deepEqual(rotated[i],a);
      for (const j of axis.moving) if (axis.moving.has(i) || i===axis.a || i===axis.b) {
        close(distance(rotated[i],rotated[j]),distance(a,atoms[j]));
      }
    }
  }
}
assert.deepEqual(atoms,original);

// Known geometry: look along +z from the front carbon. +90 turns +y towards -x.
const fixture = [{x:0,y:0,z:0},{x:0,y:0,z:1},{x:0,y:1,z:0},{x:0,y:1,z:1}];
const pair = {a:0,b:1,front:[2],rear:[3],moving:new Set([3])};
const quarter = turn(fixture,pair,2,3,90);
close(quarter[3].x,-1);close(quarter[3].y,0);close(quarter[3].z,1);
assert.equal(view(fixture,pair).alignment,'Eclipsed');
assert.equal(view(quarter,pair).alignment,'Intermediate');
assert.equal(view(fixture.map(p=>({...p,y:0})),pair),null);
console.log('PASS kit torsions: ring exclusion, signed viewing direction, rigid branches and bond lengths');
