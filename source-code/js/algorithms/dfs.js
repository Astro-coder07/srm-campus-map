/*
ALGORITHM 3: DEPTH-FIRST SEARCH ("Explore campus")
  Idea : follow one road as far as possible, back up at dead ends, using a STACK (last in, first out).
         Finds A route, not always a short one.
  Steps: 1) push start.  2) pop the top place u; if unvisited mark it and record its parent.
         3) push its unvisited neighbours.  4) stop when the destination is popped; rebuild the path.
  Uses : stack (array push/pop), adjacency list.      Time: O(V+E)
*/
"use strict";

function runDFS(s,t){
  if(s===t)return same(s);
  var st=[[s,-1]],done=new Set(),par=P.map(function(){return -1}),steps=[],found=false;
  var snap=mkSnap(steps,function(){return {visited:new Set(done),front:new Set(st.map(function(x){return x[0]})),ds:[{t:'Stack of places to try (top on the right)',rows:st.map(function(x){return P[x[0]].name}),note:'The last one added is tried first, so it keeps going deeper before backing up.'}]};});
  snap({msg:'Start at '+P[s].name+'. Follow one road as far as it goes, then back up at dead ends.'});
  while(st.length){
    var top=st.pop(),u=top[0];if(done.has(u))continue;done.add(u);par[u]=top[1];
    var look=[],add=[];
    for(var i=adj[u].length-1;i>=0;i--){var e=adj[u][i];if(!done.has(e.to)){st.push([e.to,u]);look.push(key(u,e.to));add.push(P[e.to].name);}}
    snap({current:u,look:look,msg:'Visit '+P[u].name+'. '+(add.length?'Roads to try next: '+add.slice().reverse().join(', ')+'.':'Dead end, so back up to the last fork.')});
    if(u===t){found=true;break;}
  }
  var p=found?pathOf(par,s,t):[];
  snap({visited:new Set(done),current:-1,path:pathKeys(p),front:new Set(),msg:p.length?'Done. Found a route of '+pathLen(p)+' m. It works, but it may be longer than the shortest walk.':'No route: no chain of roads joins these places. Add a road to connect them.'});
  return {steps:steps,res:routeRes(p,{settled:done.size})};
}
