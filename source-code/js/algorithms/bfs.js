/*
ALGORITHM 2: BREADTH-FIRST SEARCH ("Fewest stops")
  Idea : visit places 1 road away, then 2 roads away, ... using a QUEUE (first in, first out).
         Gives the route with the FEWEST ROADS (not always the shortest in metres).
  Steps: 1) enqueue start, mark seen.  2) take the front place u; for each unseen neighbour: mark seen,
         remember parent, enqueue.  3) stop when the destination is seen; rebuild the path from parents.
  Uses : queue (array + head index), adjacency list.      Time: O(V+E)
*/
"use strict";

function runBFS(s,t){
  if(s===t)return same(s);
  var seen=new Set([s]),par=P.map(function(){return -1}),q=[s],head=0,done=new Set(),steps=[];
  var snap=mkSnap(steps,function(){return {visited:new Set(done),front:new Set(q.slice(head)),ds:[{t:'Waiting line (queue), front on the left',rows:q.slice(head).map(function(x){return P[x].name}),note:'First come, first served, so nearby places are visited first.'}]};});
  snap({msg:'Start at '+P[s].name+'. Next we visit its neighbours, then their neighbours, and so on.'});
  while(head<q.length){
    var u=q[head++];done.add(u);var look=[],add=[];
    adj[u].forEach(function(e){if(!seen.has(e.to)){seen.add(e.to);par[e.to]=u;q.push(e.to);look.push(key(u,e.to));add.push(P[e.to].name);}});
    snap({current:u,look:look,msg:'Visit '+P[u].name+'. '+(add.length?'Next in line: '+add.join(', ')+'.':'No new places from here.')});
    if(seen.has(t))break;
  }
  var p=seen.has(t)?pathOf(par,s,t):[];
  snap({visited:new Set(done),current:-1,path:pathKeys(p),front:new Set(),msg:p.length?'Done. '+(p.length-1)+' roads, '+pathLen(p)+' m. Fewest stops is not always the shortest walk.':'No route: no chain of roads joins these places. Add a road to connect them.'});
  return {steps:steps,res:routeRes(p,{settled:done.size})};
}
