/*
DATA STRUCTURE 3: bounded QUEUE (first in, first out), kept for demonstration.
  BFS itself uses an array with a moving 'head' index, which is the same FIFO idea with O(1) dequeue.
*/
"use strict";

function Queue(max){this.q=[];this.max=max;}
Queue.prototype.enqueue=function(x){this.q.push(x);if(this.q.length>this.max)this.q.shift();};
