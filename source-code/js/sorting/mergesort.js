/*
SORTING: MERGE SORT (hand written, stable)
  Split in half, sort each half recursively, merge the two sorted halves. Time O(n log n), extra space O(n).
  Used by Kruskal to sort the roads from shortest to longest.
*/
"use strict";

function mergeSort(arr,cmp){
  if(arr.length<2)return arr;var m=arr.length>>1,L=mergeSort(arr.slice(0,m),cmp),R=mergeSort(arr.slice(m),cmp),o=[],i=0,j=0;
  while(i<L.length&&j<R.length)o.push(cmp(L[i],R[j])<=0?L[i++]:R[j++]);
  while(i<L.length)o.push(L[i++]);while(j<R.length)o.push(R[j++]);return o;
}
