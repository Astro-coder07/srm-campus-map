/*
DATA STRUCTURE 2: TRIE (prefix tree) - powers the search-box suggestions
  Every place name (and each word-suffix, e.g. "block" for "H Block") is inserted letter by letter.
  suggest(prefix) walks down the prefix and returns every place below it -> O(prefix length + results).
  Needs P from data.js, so it must load after it.
*/
"use strict";

function Trie(){this.root={c:{},ids:[]};}
Trie.prototype.insert=function(word,id){var n=this.root;for(var i=0;i<word.length;i++){var ch=word[i];n=n.c[ch]||(n.c[ch]={c:{},ids:[]});}n.ids.push(id);};
Trie.prototype.suggest=function(prefix){
  var n=this.root;for(var i=0;i<prefix.length;i++){n=n.c[prefix[i]];if(!n)return [];}
  var out=[],seen={};(function walk(x){x.ids.forEach(function(id){if(!seen[id]){seen[id]=1;out.push(id);}});Object.keys(x.c).forEach(function(k){walk(x.c[k])});})(n);
  return out.sort(function(a,b){return a-b});
};
var trie=new Trie();
P.forEach(function(p,i){var w=p.name.toLowerCase().split(' ');for(var k=0;k<w.length;k++)trie.insert(w.slice(k).join(' '),i);});
