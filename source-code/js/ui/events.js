/*
EVENTS - buttons, map clicks, player controls and the road editor
*/
"use strict";

/* ---------- Wiring ---------- */
$('#modes').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.m;[].forEach.call(document.querySelectorAll('#modes button'),function(x){x.setAttribute('aria-selected',String(x===b))});compute(false);});
$('#settingsBtn').addEventListener('click',function(){var on=document.querySelector('.app').classList.toggle('settings-view');this.setAttribute('aria-pressed',String(on));this.textContent=on?'Back to planner':'Settings';document.querySelector('header.top h1').textContent=on?'Campus settings':'Campus Route Planner';});
$('#goBtn').addEventListener('click',function(){if(MODES[mode].needT&&(from===null||to===null)){toast(from===null?'Choose a starting point with GPS or manual mode.':'Choose a destination by searching or clicking a map node.');return;}compute(true);if(!(run.res.kind==='route'&&run.res.ok))toast(run.res.kind==='route'?'No route found. Try adding a road.':'Cable plan ready.');});
$('#bNext').addEventListener('click',function(){stopPlay();if(cur<run.steps.length-1){cur++;render();}});
$('#bBack').addEventListener('click',function(){stopPlay();if(cur>0){cur--;render();}});
$('#bReset').addEventListener('click',function(){stopPlay();cur=0;render();});
$('#bEnd').addEventListener('click',function(){stopPlay();cur=run.steps.length-1;render();});
$('#bPlay').addEventListener('click',function(){
  if(timer){stopPlay();return;}
  if(cur>=run.steps.length-1)return;render();
  $('#bPlay').textContent='Pause';
  timer=setInterval(function(){if(cur<run.steps.length-1){cur++;render();}else stopPlay();},800);
});
$('#map').addEventListener('click',function(e){
  var g=e.target.closest('.n');if(!g)return;var id=+g.dataset.id;
  if(MODES[mode].needT){
    if(manualPick){
      stopGpsTracking();gpsHasFix=false;from=id;gpsReady=true;manualPick=false;gpsPoint=null;
      $('#gpsNearest').textContent=P[id].name;$('#gpsDistance').textContent='0 m (manually selected)';$('#gpsError').textContent='Not applicable';
  $('#gpsStatus').textContent='';
    }else if(!gpsReady){toast('Choose GPS or manual mode to set your starting point.');return;}
    else{to=id;clickNext='to';}
  }else if(MODES[mode].needS){from=id;}
  syncInputs();compute(false);
});
$('#map').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var g=e.target.closest('.n');if(g){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}));}}});
$('#roads').addEventListener('click',function(e){
  var b=e.target.closest('[data-del]');if(!b)return;var r=E.splice(+b.dataset.del,1)[0];renderRoads();compute(false);toast('Removed road '+P[r.a].name+' – '+P[r.b].name);
});
$('#rAdd').addEventListener('click',function(){
  var a=+$('#ra').value,b=+$('#rb').value,w=Math.round(+$('#rw').value),er=$('#rErr');er.textContent='';
  if(a===b){er.textContent='Pick two different places.';return;}
  if(!(w>=1&&w<=5000)){er.textContent='Enter a length between 1 and 5000 metres.';return;}
  var ex=E.filter(function(e){return key(e.a,e.b)===key(a,b)})[0];
  if(ex){ex.w=w;toast('Updated road length to '+w+' m');}else{E.push({a:Math.min(a,b),b:Math.max(a,b),w:w});toast('Added road '+P[a].name+' – '+P[b].name);}
  renderRoads();compute(false);
});
$('#rReset').addEventListener('click',function(){resetRoads();$('#rErr').textContent='';renderRoads();compute(false);toast('Roads restored');});
