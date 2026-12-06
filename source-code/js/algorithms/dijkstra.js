/*
ALGORITHM 1: DIJKSTRA'S SHORTEST PATH ("Shortest walk")
  Idea : always visit the unvisited place with the smallest known distance; once popped, its distance is final.
  Steps: 1) dist[start]=0, others = infinity; push start into the min-heap.
         2) pop the closest place u and mark it done.
         3) RELAXATION: for each neighbour v, if dist[u]+w < dist[v] -> dist[v]=dist[u]+w, prev[v]=u, push v.
         4) stop when the destination is popped; rebuild the path from prev[].
  Uses : MinHeap, adjacency list.      Time: O((V+E) log V)
*/
"use strict";

function runDijkstra(s,t){
  if(s===t)return same(s);
  var n=P.length,dist=[],prev=[],done=new Set(),h=new MinHeap(),steps=[],i;
  for(i=0;i<n;i++){dist.push(Infinity);prev.push(-1);}
  dist[s]=0;h.push(0,s);
  var snap=mkSnap(steps,function(){return {visited:new Set(done),front:new Set(h.items().map(function(x){return x[1]})),ds:[
    {t:'Next places to visit, closest first (min-heap)',rows:h.items().map(function(x){return P[x[1]].name+': '+x[0]+' m'}),note:'The closest place is always at the front.'},
    {t:'Best known distance to each place (m)',rows:dist.map(function(d,k){return {t:P[k].name+': '+(d===Infinity?'∞':d),hi:done.has(k)}})}]};});
  snap({msg:'Start at '+P[s].name+', which is 0 m from itself. Every other place is still unknown (∞).'});
  var reached=false;
  while(h.size){
    var top=h.pop(),d=top[0],u=top[1];if(done.has(u))continue;done.add(u);
    var look=[],upd=[];
    adj[u].forEach(function(e){if(done.has(e.to))return;if(d+e.w<dist[e.to]){dist[e.to]=d+e.w;prev[e.to]=u;h.push(dist[e.to],e.to);look.push(key(u,e.to));upd.push(P[e.to].name+' ('+dist[e.to]+' m)');}});
    snap({current:u,look:look,msg:'Visit '+P[u].name+' ('+d+' m away). It is the closest place not yet visited, so this distance is final. '+(upd.length?'New best distances: '+upd.join(', ')+'.':'Nothing shorter found from here.')});
    if(u===t){reached=true;break;}
  }
  var p=reached?pathOf(prev,s,t):[];
  snap({visited:new Set(done),current:-1,path:pathKeys(p),front:new Set(),msg:p.length?'Done. The shortest walk is '+pathLen(p)+' m through '+p.length+' places.':'No route: no chain of roads joins these places. Add a road to connect them.'});
  return {steps:steps,res:routeRes(p,{settled:done.size})};
}
