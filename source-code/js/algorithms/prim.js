/*
ALGORITHM 4: PRIM'S MINIMUM SPANNING TREE ("Cheapest cables: Prim")
  Goal : connect ALL places with the least total road length and no loops.
  Idea : grow one tree from the start place; always add the CHEAPEST road that reaches a NEW place.
  Steps: 1) mark start, push its roads into a min-heap.  2) pop the cheapest road (u,v); skip it if v is already
         in the tree.  3) otherwise add v and the road, push v's roads.  4) repeat until the heap is empty.
  Uses : MinHeap.      Time: O(E log V)
*/
"use strict";

function runPrim(s){
  var h=new MinHeap(),done=new Set([s]),tree=[],steps=[],total=0;
  var snap=mkSnap(steps,function(){return {visited:new Set(done),tree:tree.slice(),front:new Set(h.items().map(function(x){return x[1][1]})),ds:[{t:'Roads to consider, cheapest first (min-heap)',rows:h.items().map(function(x){return P[x[1][0]].name+' – '+P[x[1][1]].name+' · '+x[0]}),note:'Always take the cheapest road that reaches a new place.'}]};});
  function push(u){adj[u].forEach(function(e){if(!done.has(e.to))h.push(e.w,[u,e.to]);});}
  push(s);snap({current:s,msg:'Start at '+P[s].name+' and look at every road leaving it.'});
  while(h.size){
    var top=h.pop(),w=top[0],u=top[1][0],v=top[1][1];if(done.has(v))continue;
    done.add(v);tree.push(key(u,v));total+=w;push(v);
    snap({current:v,look:[key(u,v)],msg:'Cheapest road to a new place: '+P[u].name+' – '+P[v].name+' ('+w+' m). '+P[v].name+' joins the network.'});
  }
  snap({current:-1,msg:'Done. '+tree.length+' roads connect '+done.size+' places using '+total+' m of cable.'});
  return {steps:steps,res:{kind:'mst',total:total,used:tree.length,all:E.length,saved:totalAll()-total,places:done.size}};
}
