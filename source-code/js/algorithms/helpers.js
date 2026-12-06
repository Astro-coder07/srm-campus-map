/*
ALGORITHM HELPERS shared by all algorithms
  Algorithms do not draw anything: each returns a list of STEPS (snapshots) that the UI plays back.
    mkSnap  = records one step        pathOf   = rebuilds the path by following prev/parent backwards
    pathKeys= path -> edge keys       pathLen  = total metres of a path
    routeRes= packs the final result  same     = result when start == destination
    totalAll= sum of all road lengths (to show the saving of a spanning tree)
*/
"use strict";

function mkSnap(steps,base){return function(o){steps.push(Object.assign({visited:new Set(),current:-1,front:new Set(),look:[],path:[],tree:[],rej:null,ds:[],msg:''},base(),o));};}
function pathOf(prev,s,t){var p=[],c=t;while(c!==-1){p.push(c);if(c===s)break;c=prev[c];}p.reverse();return p[0]===s?p:[];}
function pathKeys(p){var k=[];for(var i=0;i+1<p.length;i++)k.push(key(p[i],p[i+1]));return k;}
function pathLen(p){var s=0;for(var i=0;i+1<p.length;i++)s+=wmap.get(key(p[i],p[i+1]));return s;}
function routeRes(p,extra){return Object.assign({kind:'route',ok:p.length>0,path:p,dist:p.length?pathLen(p):0,hops:Math.max(p.length-1,0)},extra||{});}
function same(s){return {steps:[{visited:new Set([s]),current:s,front:new Set(),look:[],path:[],tree:[],rej:null,ds:[],msg:'Start and destination are the same place.'}],res:routeRes([s])};}
function totalAll(){var s=0;E.forEach(function(e){s+=e.w});return s;}
