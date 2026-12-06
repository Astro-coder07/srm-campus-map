/*
ALGORITHM 5: KRUSKAL'S MINIMUM SPANNING TREE ("Cheapest cables: Kruskal")
  Goal : same as Prim (same total length).
  Idea : sort all roads shortest first; keep a road only if it joins two DIFFERENT groups.
  Steps: 1) MERGE SORT the roads by length.
         2) UNION-FIND: each place starts as its own group. find(x) = group leader (with PATH COMPRESSION);
            merge = attach the smaller group under the larger (UNION BY SIZE).
         3) for each road (a,b): if find(a) != find(b) keep it and merge; else skip (it would make a loop).
  Uses : merge sort + union-find.      Time: O(E log E)
*/
"use strict";

function runKruskal(){
  var n=P.length,parent=[],size=[],i;for(i=0;i<n;i++){parent.push(i);size.push(1);}
  function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
  var sorted=mergeSort(E.map(function(e){return {a:e.a,b:e.b,w:e.w}}),function(x,y){return x.w-y.w||x.a-y.a||x.b-y.b;});
  var tree=[],steps=[],total=0,idx=0;
  var snap=mkSnap(steps,function(){return {tree:tree.slice(),ds:[
    {t:'Roads sorted shortest first (merge sort)',rows:sorted.slice(idx).slice(0,8).map(function(e){return P[e.a].name+' – '+P[e.b].name+' · '+e.w}).concat(sorted.length-idx>8?['… +'+(sorted.length-idx-8)+' more']:[])},
    {t:'Group leader of each place (union-find)',rows:parent.map(function(p,k){return {t:P[k].name+' \u2192 '+P[p].name,hi:p===k}}),note:'Two places with the same leader are already linked, so another road between them would only make a loop.'}]};});
  snap({msg:'Line up all '+sorted.length+' roads from shortest to longest. Every place starts in a group of its own.'});
  for(idx=0;idx<sorted.length;idx++){
    var e=sorted[idx],ra=find(e.a),rb=find(e.b);
    if(ra!==rb){
      if(size[ra]<size[rb]){var t=ra;ra=rb;rb=t;}parent[rb]=ra;size[ra]+=size[rb];tree.push(key(e.a,e.b));total+=e.w;
      var cur=idx;idx=cur+1;snap({look:[key(e.a,e.b)],msg:'Check '+P[e.a].name+' – '+P[e.b].name+' ('+e.w+' m): the two places are not linked yet, so keep this road and merge their groups.'});idx=cur;
    }else{
      var cur2=idx;idx=cur2+1;snap({rej:key(e.a,e.b),msg:'Check '+P[e.a].name+' – '+P[e.b].name+' ('+e.w+' m): already linked through other roads, so skip it (it would make a loop).'});idx=cur2;
    }
  }
  idx=sorted.length;
  var comps=0;for(i=0;i<n;i++)if(find(i)===i)comps++;
  snap({msg:'Done. '+tree.length+' roads, '+total+' m of cable'+(comps>1?' ('+comps+' separate groups, because some places are not connected).':'.')});
  return {steps:steps,res:{kind:'mst',total:total,used:tree.length,all:E.length,saved:totalAll()-total,places:n}};
}
