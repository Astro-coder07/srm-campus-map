/*
LIVE GPS
  gpsBtn      : starts navigator.geolocation.watchPosition (live tracking), tap again to stop.
  applyGpsFix : converts latitude/longitude to map x,y around CAMPUS_CENTER, draws the blue "You" pin,
                finds the NEAREST place (linear scan) and uses it as the start.
  manualBtn   : stop GPS and let the user pick the start by search or by tapping a place.
  The GPS details panel shows nearest node, distance and reported accuracy.
  Note: browsers allow GPS only on HTTPS or localhost.
*/
"use strict";

$('#manualBtn').addEventListener('click',function(){
  stopGpsTracking();gpsHasFix=false;stopPlay();manualPick=true;from=null;to=null;gpsReady=false;gpsPoint=null;
$('#manualBtn').setAttribute('aria-pressed','true');$('#gpsBtn').setAttribute('aria-pressed','false');
  $('#gpsStatus').textContent='';
  $('#gpsNearest').textContent='—';$('#gpsDistance').textContent='—';$('#gpsError').textContent='Not applicable';
  syncInputs();compute(false);
});
function stopGpsTracking(){
  gpsTracking=false;if(gpsWatchId!==null){navigator.geolocation.clearWatch(gpsWatchId);gpsWatchId=null;}
  var b=$('#gpsBtn');b.textContent='◎ Use GPS location';b.setAttribute('aria-pressed','false');
}
function applyGpsFix(pos){
  var lat=pos.coords.latitude,lon=pos.coords.longitude,accuracy=pos.coords.accuracy||0;
  var x=CAMPUS_CENTER.x+(lon-CAMPUS_CENTER.lon)*98000*2.05;
  var y=CAMPUS_CENTER.y-(lat-CAMPUS_CENTER.lat)*111000*2.05;
  gpsPoint={x:x,y:y,radius:Math.max(7,Math.min(26,accuracy*1.25))};
  var nearest=0,best=Infinity;
  P.forEach(function(p,i){var d=Math.pow(p.x-x,2)+Math.pow(p.y-y,2);if(d<best){best=d;nearest=i;}});
  var sourceNeedsSet=!gpsReady||to===null;
  if(sourceNeedsSet){from=nearest;gpsReady=true;}
  gpsHasFix=true;manualPick=false;clickNext='to';
  if(sourceNeedsSet){syncInputs();compute(false);}else{renderMap(run.steps[cur]);}
  var distanceMetres=Math.round(Math.sqrt(best)/2.05);
  $('#gpsNearest').textContent=P[nearest].name;
  $('#gpsDistance').textContent=distanceMetres+' m (straight-line estimate)';
  $('#gpsError').textContent=accuracy?('±'+Math.round(accuracy)+' m'):'Not reported';
  var inside=x>=0&&x<=920&&y>=0&&y<=680;
  var accuracyText=accuracy?(' Device GPS accuracy: about '+Math.round(accuracy)+' m.'):' ';
  $('#gpsStatus').textContent='';
}
function startGpsWatch(){
  if(!gpsTracking)return;
  gpsWatchId=navigator.geolocation.watchPosition(function(pos){
    if(gpsTracking)applyGpsFix(pos);
  },function(err){
    if(!gpsTracking)return;
    var messages={1:'Location permission was denied. Allow location access for this site to use live GPS.',2:'Your location is temporarily unavailable. Live tracking will continue.',3:'GPS update timed out. Live tracking will continue.'};
    $('#gpsStatus').textContent=messages[err.code]||'Could not update your location. Live tracking will continue.';
    if(err.code===1){stopGpsTracking();gpsHasFix=false;}
  },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
$('#gpsBtn').addEventListener('click',function(){
  var status=$('#gpsStatus'),btn=this;
  if(gpsTracking){stopGpsTracking();status.textContent='';return;}
  manualPick=false;
  if(!navigator.geolocation){status.textContent='GPS is not available in this browser.';return;}
  if(!gpsHasFix){from=null;to=null;gpsReady=false;gpsPoint=null;syncInputs();compute(false);}
  btn.textContent='Stop GPS tracking';btn.setAttribute('aria-pressed','true');$('#manualBtn').setAttribute('aria-pressed','false');
  gpsTracking=true;status.textContent='Getting your location…';startGpsWatch();
});
