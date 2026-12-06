/*
MAIN - fills the road selects, connects the search boxes and starts the app. Loaded last.
*/
"use strict";

var opts=P.map(function(p,i){return '<option value="'+i+'">'+esc(p.name)+'</option>'}).join('');
$('#ra').innerHTML=opts;$('#rb').innerHTML=opts;$('#ra').value='1';$('#rb').value='4';
bindPlace($('#fromIn'),$('#fromSug'),function(){return from},function(id){stopGpsTracking();gpsHasFix=false;from=id;gpsReady=true;manualPick=false;gpsPoint=null;$('#gpsNearest').textContent=P[id].name;$('#gpsDistance').textContent='0 m (manually selected)';$('#gpsError').textContent='Not applicable';$('#gpsStatus').textContent='';$('#manualBtn').setAttribute('aria-pressed','true');$('#gpsBtn').setAttribute('aria-pressed','false');});
bindPlace($('#toIn'),$('#toSug'),function(){return to},function(id){to=id});
resetRoads();build();syncInputs();renderRoads();compute(false);
