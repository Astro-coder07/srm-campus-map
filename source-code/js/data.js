/*
DATA - the campus graph
  The campus is an UNDIRECTED WEIGHTED GRAPH:
    vertices = 13 places (NAMES, XY positions on the map)
    edges    = roads, weight = length in metres (E0 / E)
    CAMPUS_CENTER = real GPS point (latitude/longitude) tied to Main Gate on the map, used by live GPS.
  Stored as an ADJACENCY LIST (adj[u] = [{to, w}, ...]) + hash map wmap for edge weights
  + hash map nameMap (name -> id). build() rebuilds them when roads are added/removed.
*/
"use strict";

/* ---------- Data ---------- */
/* PLACE NAMES: type a name between the quotes on each line. Leave '' to show "Place N" for now.
   The numbers match reference_map_numbered.png in this folder. */
var NAMES=[
 'Main building',            // 0  south-west corner, just below SRM Central Library
 'Main Gate',                // 1  north-west corner, near the red pin on Meerut Road
 'Stationery',               // 2  road junction north-east of SRM Central Library
 'Basketball Court',         // 3  north, on the path above the big grass field
 'Major Dhyan Chand Ground', // 4  far north corner
 'SRM Playground',           // 5  north-east, towards Temple, Akash Vihar
 'D Block',                  // 6  east corner
 'I Block',                  // 7  south-east corner
 'H Block',                  // 8  far south corner
 'G Block/Mess',            // 9  south-east, east end of the short spur
 'Hostel Main Gate',         // 10 south-east, beside the short spur between 8 and 9
 'Canteen',                  // 11 south-centre, north of XPLORE ESDC
 'Academic Block'            // 12 south-west, between 11 and 0
];
/* Positions on the map (x, y), taken from the points measured on Google Maps.
   Place 10 is moved about 30 units up and to the left of where it was measured, because places 8, 10 and 9 lie on one straight line there and the roads would draw on top of each other. */
var XY=[[181,444],[60,148],[315,319],[432,210],[610,50],[748,198],[860,388],[851,476],[682,610],[795,459],[690,551],[475,415],[311,455]];
var P=XY.map(function(c,i){var raw=String(NAMES[i]||'').trim();return {raw:raw,named:raw!=='',name:raw||('Place '+i),x:c[0],y:c[1]};});
/* Google Maps campus pin: 28.7974853, 77.5373408; anchored at Main Gate on the schematic. */
var CAMPUS_CENTER={lat:28.7974853,lon:77.5373408,x:60,y:148},gpsPoint=null;
/* Roads, with lengths in metres, as [place, place, metres].
   The first 13 are the loop measured on Google Maps, closing back to place 0 (1290 m in total, which is the 1.29 km Google showed).
   The last 16 are cross roads: every place is joined to each of its neighbours, so there are many ways to get from one place to another.
   Each is a straight line measured with the same scale and none crosses another road. To remove or add a road, edit this list or use the Roads box on the page. */
var E0=[[0,1,155],[1,2,149],[2,3,78],[3,4,116],[4,5,98],[5,6,107],[6,7,43],[7,8,104],[8,9,91],[9,10,66],[10,11,138],[11,12,82],[12,0,63],
 [0,2,89],[0,8,256],[2,11,90],[2,12,66],[3,5,153],[3,11,101],[5,9,129],[5,11,169],[6,9,47],[7,9,29],[8,10,25],[8,11,138],[8,12,195],[9,11,157]];var E=[],adj=[],wmap=new Map();
function resetRoads(){E=E0.map(function(e){return {a:e[0],b:e[1],w:e[2]}});}
var key=function(a,b){return a<b?a+'-'+b:b+'-'+a};
function build(){
  adj=P.map(function(){return []});wmap=new Map();
  E.forEach(function(e){adj[e.a].push({to:e.b,w:e.w});adj[e.b].push({to:e.a,w:e.w});wmap.set(key(e.a,e.b),e.w);});
  adj.forEach(function(l){l.sort(function(x,y){return x.to-y.to})});
}
var nameMap=new Map();P.forEach(function(p,i){nameMap.set(p.name.toLowerCase(),i)});   /* hash map: name -> id */
