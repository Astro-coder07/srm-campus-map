/*
DATA STRUCTURE 1: MIN-HEAP (priority queue), hand written
  Array of [key, value]; parent of i is (i-1)>>1, children are 2i+1 and 2i+2.
  push: add at the end and bubble UP -> O(log n).  pop: take the root, move last item to root, bubble DOWN -> O(log n).
  Used by Dijkstra (key = distance) and Prim (key = road length).
*/
"use strict";

function MinHeap(){this.a=[];}
MinHeap.prototype.push=function(k,v){var a=this.a;a.push([k,v]);var i=a.length-1;while(i>0){var p=(i-1)>>1;if(a[p][0]<=a[i][0])break;var t=a[p];a[p]=a[i];a[i]=t;i=p;}};
MinHeap.prototype.pop=function(){var a=this.a,top=a[0],last=a.pop();if(a.length){a[0]=last;var i=0;for(;;){var l=2*i+1,r=l+1,m=i;if(l<a.length&&a[l][0]<a[m][0])m=l;if(r<a.length&&a[r][0]<a[m][0])m=r;if(m===i)break;var t=a[m];a[m]=a[i];a[i]=t;i=m;}}return top;};
Object.defineProperty(MinHeap.prototype,'size',{get:function(){return this.a.length}});
MinHeap.prototype.items=function(){return this.a.slice()};
