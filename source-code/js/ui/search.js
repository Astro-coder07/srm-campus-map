/*
SEARCH BOXES ("Starting from" and "Destination") with TRIE auto-suggestions.
*/
"use strict";

/* ---------- Place inputs with trie suggestions ---------- */
function bindPlace(inp,list,get,set){
  var sel=-1,items=[];
  function hide(){list.hidden=true;inp.setAttribute('aria-expanded','false');sel=-1;}
  function show(){
    var q=inp.value.trim().toLowerCase();
    items=q?trie.suggest(q):P.map(function(_,i){return i});
    if(!items.length){list.innerHTML='<li>No place matches that</li>';list.hidden=false;return;}
    list.innerHTML=items.map(function(id,i){var nm=P[id].name;return '<li data-id="'+id+'" class="'+(i===sel?'on':'')+'" role="option">'+esc(nm)+'</li>'}).join('');
    list.hidden=false;inp.setAttribute('aria-expanded','true');
  }
  function pick(id){set(id);inp.value=P[id].name;hide();compute(false);}
  inp.addEventListener('input',function(){sel=-1;show();var id=nameMap.get(inp.value.trim().toLowerCase());if(id!==undefined){set(id);compute(false);}});
  inp.addEventListener('focus',show);
inp.addEventListener('blur',function(){setTimeout(function(){hide();var current=get();inp.value=current===null?'':P[current].name;},120);});
  inp.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'){sel=Math.min(sel+1,items.length-1);show();e.preventDefault();}
    else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);show();e.preventDefault();}
    else if(e.key==='Enter'){var id=items[sel>=0?sel:0];if(id!==undefined)pick(id);}
    else if(e.key==='Escape')hide();
  });
  list.addEventListener('mousedown',function(e){var li=e.target.closest('li[data-id]');if(li){e.preventDefault();pick(+li.dataset.id);}});
}
function syncInputs(){$('#fromIn').value=from===null?'':P[from].name;$('#toIn').value=to===null?'':P[to].name;}
