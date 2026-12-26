/* Bond rotations on explicit-H kit geometry only. No energy or stereo inference. */
(function (root) {
  'use strict';
  const rad = Math.PI / 180;
  const diff = (a,b) => [a.x-b.x,a.y-b.y,a.z-b.z];
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a];
  function unit(v) {
    const length = Math.hypot(...v);
    return length > 1e-8 ? v.map(n=>n/length) : null;
  }

  function axes({atoms,bonds}) {
    const adj = atoms.map(()=>[]);
    for (const {a,b} of bonds) { adj[a].push(b); adj[b].push(a); }
    const saturated = i => atoms[i].e==='C' && adj[i].length===4;
    const heavy = i => atoms[i].e!=='H';
    const result = [];
    for (const {a,b,order} of bonds) {
      if (order!==1 || !saturated(a) || !saturated(b)) continue;
      // Cut the axis. If we can still reach the front carbon, this is a ring bond.
      const moving = new Set([b]);
      for (const i of moving) for (const j of adj[i]) {
        if (i!==b || j!==a) moving.add(j);
      }
      if (moving.has(a)) continue;
      moving.delete(b);
      const front = adj[a].filter(i=>i!==b), rear = adj[b].filter(i=>i!==a);
      const axis = {a,b,front,rear,moving,internal:front.some(heavy) && rear.some(heavy)};
      if (view(atoms,axis)) result.push(axis);
    }
    return result.sort((x,y)=>Number(y.internal)-Number(x.internal));
  }

  // Look from a to b, with the front reference pointing up. Positive is clockwise.
  function view(atoms,axis,first=axis.front[0],last=axis.rear[0]) {
    const {a,b,front,rear} = axis;
    const normal = unit(diff(atoms[b],atoms[a]));
    if (!normal) return null;
    const right = unit(cross(normal,diff(atoms[first],atoms[a])));
    if (!right) return null;
    const up = cross(right,normal);
    const angles = new Map();
    for (const [center,group] of [[a,front],[b,rear]]) for (const i of group) {
      const v = diff(atoms[i],atoms[center]), x = dot(v,right), y = dot(v,up);
      if (!(Math.hypot(x,y)>1e-8)) return null;
      angles.set(i,Math.atan2(x,y)/rad);
    }
    const gaps = front.map(i=>Math.min(...rear.map(j=>{
      const d = Math.abs(angles.get(i)-angles.get(j));
      return Math.min(d,360-d);
    })));
    const alignment = gaps.every(d=>d<=10) ? 'Eclipsed' :
      gaps.every(d=>Math.abs(d-60)<=10) ? 'Staggered' : 'Intermediate';
    return {normal,angles,degrees:angles.get(last),alignment};
  }

  function turn(atoms,axis,first,last,target) {
    const {normal,degrees} = view(atoms,axis,first,last);
    const angle = (target-degrees)*rad, c = Math.cos(angle), s = Math.sin(angle);
    const origin = atoms[axis.b];
    return atoms.map((atom,i)=>{
      if (!axis.moving.has(i)) return atom;
      const v = diff(atom,origin), w = cross(normal,v), axial = dot(normal,v)*(1-c);
      const [x,y,z] = v.map((n,k)=>n*c+w[k]*s+normal[k]*axial);
      return {...atom,x:x+origin.x,y:y+origin.y,z:z+origin.z};
    });
  }

  const api = {axes,view,turn};
  if (typeof module!=='undefined' && module.exports) module.exports = api;
  root.KitTorsion = api;
})(typeof self!=='undefined' ? self : globalThis);
