/*
APP STATE
  MODES : title, description, data structure and complexity of each algorithm (shown in the UI)
  mode, from (start), to (destination), run (steps + result), cur (current step) and the GPS flags.
  compute() runs the selected algorithm and shows its first step.
*/
"use strict";

var MODES={
 dij:{t:'Shortest walk',d:'Find the shortest walk between two places. Pick where you are and where you want to go.',tech:'min-heap (priority queue), array of distances, adjacency list of roads.',cx:'O((V+E) log V)',needT:true,needS:true,hint:'Use GPS or choose a starting node manually, then search or tap a destination node on the map.'},
 bfs:{t:'Fewest stops',d:'Find the route that passes through the fewest places, even if the walk is a little longer.',tech:'queue (first in, first out).',cx:'O(V+E)',needT:true,needS:true,hint:'Use GPS or choose a starting node manually, then search or tap a destination node on the map.'},
 dfs:{t:'Explore campus',d:'Follow one road as far as it goes, then turn back at dead ends. It finds a route, but not always a short one.',tech:'stack (last in, first out).',cx:'O(V+E)',needT:true,needS:true,hint:'Use GPS or choose a starting node manually, then search or tap a destination node on the map.'},
 prim:{t:'Cheapest cables: Prim',d:'Plan the least cable needed to reach every place, growing the network outward from one starting place.',tech:'min-heap of roads.',cx:'O(E log V)',needT:false,needS:true,hint:'Choose where the cable network starts, or tap a place on the map, then press Plan cables.'},
 kru:{t:'Cheapest cables: Kruskal',d:'Plan the least cable needed to reach every place by adding the shortest roads first and skipping any that would make a loop.',tech:'merge sort and union-find.',cx:'O(E log E)',needT:false,needS:false,hint:'No starting place needed. Press Plan cables, then step through.'}};
var mode='dij',from=null,to=null,gpsReady=false,manualPick=false,gpsTracking=false,gpsHasFix=false,gpsWatchId=null,run=null,cur=0,timer=null,clickNext='to';


function compute(enq){
  stopPlay();build();
  var safeFrom=from===null?0:from,safeTo=to===null?safeFrom:to;
  if(mode==='dij')run=runDijkstra(safeFrom,safeTo);else if(mode==='bfs')run=runBFS(safeFrom,safeTo);else if(mode==='dfs')run=runDFS(safeFrom,safeTo);
  else if(mode==='prim')run=runPrim(safeFrom);else run=runKruskal();
  cur=0;
  render();
}
