/*
RENDERING - draws everything from the current step
  render() updates text, buttons, map and the data-structure view; renderResult() draws the result tiles;
  placeLabels() places place names without overlaps; renderMap() draws roads/places and the blue GPS pin;
  renderRoads() fills the roads table in Settings.
*/
"use strict";

function render(){
  var m=MODES[mode],st=run.steps[cur],last=run.steps.length-1;
  $('#about').innerHTML='<span>'+m.d+'</span>';$('#tech').textContent='Under the hood: '+m.tech+' Speed: '+m.cx+'.';$('#hint').textContent=m.hint;$('#goBtn').textContent=m.needT?'Find route':'Plan cables';
$('#nameNote').textContent=P.some(function(p){return !p.named})?'Some places have no name yet, so they show as Place 0, Place 1 and so on. Type names into the NAMES list in the code.':'';
  $('#fromIn').disabled=!m.needS;$('#toIn').disabled=!m.needT;
  $('#stepNo').textContent='Step '+(cur+1)+' of '+(last+1);
  $('#msg').textContent=st.msg;
  $('#bBack').disabled=cur===0;$('#bReset').disabled=cur===0;$('#bNext').disabled=cur===last;$('#bEnd').disabled=cur===last;$('#bPlay').disabled=cur===last;
  renderMap(st);
  $('#dsView').innerHTML=st.ds.length?st.ds.map(function(b){return '<div class="ds"><div class="lbl">'+esc(b.t)+'</div><div class="chips">'+(b.rows.length?b.rows.map(function(r){var o=typeof r==='string'?{t:r}:r;return '<span class="chip'+(o.hi?' hi':'')+'">'+esc(o.t)+'</span>'}).join(''):'<span class="chip empty">empty</span>')+'</div>'+(b.note?'<p class="note">'+esc(b.note)+'</p>':'')+'</div>'}).join(''):'<p class="note">Nothing to show for a single place.</p>';
  renderResult();
}
function renderResult(){
  var r=run.res,h='';
  if(r.kind==='route'&&to===null){document.querySelector('#result').textContent='Set your starting point with GPS or manual mode, then search or click a map node for your destination.';return;}
  if(r.kind==='route'){
    if(!r.ok)h='<p class="route">No route between '+esc(P[from].name)+' and '+esc(P[to].name)+'. Add a road below to connect them.</p>';
    else{
      var lead=r.hops===0?'You are already at '+esc(P[from].name)+'.':esc(P[from].name)+' to '+esc(P[to].name)+': '+r.dist+' m, about '+Math.max(1,Math.round(r.dist/80))+' min on foot.';
      h='<p class="lead">'+lead+'</p><div class="kvs"><div class="kv"><div class="lbl">Distance</div><div class="v">'+r.dist+' m</div></div><div class="kv"><div class="lbl">Walking time</div><div class="v">~'+Math.max(1,Math.round(r.dist/80))+' min</div></div><div class="kv"><div class="lbl">Roads to walk</div><div class="v">'+r.hops+'</div></div><div class="kv"><div class="lbl">Places checked</div><div class="v">'+(r.settled||1)+' of '+P.length+'</div></div></div><p class="route"><b>Your route</b> &nbsp;'+r.path.map(function(i){return esc(P[i].name)}).join(' \u2192 ')+'</p>';
    }
  }else{
    h='<p class="lead">Connecting '+r.places+' places takes '+r.total+' m of cable, '+r.saved+' m less than building every road.</p><div class="kvs"><div class="kv"><div class="lbl">Cable needed</div><div class="v">'+r.total+' m</div></div><div class="kv"><div class="lbl">Roads used</div><div class="v">'+r.used+' of '+r.all+'</div></div><div class="kv"><div class="lbl">Saved vs building all roads</div><div class="v">'+r.saved+' m</div></div><div class="kv"><div class="lbl">Places connected</div><div class="v">'+r.places+'</div></div></div><p class="note">A network that reaches every place without loops always needs one road fewer than the number of places. Prim and Kruskal end with the same total length.</p>';
  }
  $('#result').innerHTML=h;
}
/* Put each typed place name where it does not cover a place, a distance number, a road or another name. Unnamed places get no label. */
function placeLabels(){
  var boxes=[],dots=[],out=[];
  P.forEach(function(p){boxes.push([p.x-19,p.y-19,p.x+19,p.y+19,15]);});   /* last number = how bad it is to cover this */
  E.forEach(function(e){
    var A=P[e.a],Bn=P[e.b],mx=(A.x+Bn.x)/2,my=(A.y+Bn.y)/2,n=Math.max(6,Math.round(Math.hypot(Bn.x-A.x,Bn.y-A.y)/6));
    boxes.push([mx-16,my-11,mx+16,my+11,20]);
    for(var i=1;i<n;i++)dots.push([A.x+(Bn.x-A.x)*i/n,A.y+(Bn.y-A.y)*i/n]);
  });
  function hit(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];}
  P.forEach(function(p,k){
    if(!p.named){out.push(null);return;}
    var w=p.name.length*8.6+6,x=p.x,y=p.y;
    var C=[['middle',x,y+41,[x-w/2,y+26,x+w/2,y+45]],['middle',x,y-27,[x-w/2,y-41,x+w/2,y-23]],
      ['start',x+26,y+5,[x+23,y-9,x+26+w,y+10]],['end',x-26,y+5,[x-26-w,y-9,x-23,y+10]],
      ['start',x+12,y+39,[x+10,y+24,x+12+w,y+43]],['end',x-12,y+39,[x-12-w,y+24,x-10,y+43]],
      ['start',x+12,y-25,[x+10,y-40,x+12+w,y-21]],['end',x-12,y-25,[x-12-w,y-40,x-10,y-21]],
      ['middle',x,y+62,[x-w/2,y+47,x+w/2,y+66]],['middle',x,y-48,[x-w/2,y-62,x+w/2,y-44]],
      ['start',x+46,y+5,[x+43,y-9,x+46+w,y+10]],['end',x-46,y+5,[x-46-w,y-9,x-43,y+10]]];   /* the last four are used only when every closer spot is taken */
    var best=null,bs=1e9;
    C.forEach(function(c,ci){
      var b=c[3],s=ci>=8?10:(ci>=4?1:0);   /* spots further from the place cost a little more */
      if(b[0]<2||b[2]>918||b[1]<2||b[3]>678)s+=50;
      boxes.forEach(function(o,j){if(j!==k&&hit(b,o))s+=o[4];});
      dots.forEach(function(d){if(d[0]>b[0]-2&&d[0]<b[2]+2&&d[1]>b[1]-2&&d[1]<b[3]+2)s+=2;});
      if(s<bs){bs=s;best=c;}
    });
    boxes.push(best[3].concat([30]));
    out.push({a:best[0],x:best[1],y:best[2]});
  });
  return out;
}
function renderMap(st){
  var svg='',needT=MODES[mode].needT,pathNodes=new Set();
  var pk=new Set(st.path),tk=new Set(st.tree),lk=new Set(st.look);
  st.path.forEach(function(k){k.split('-').forEach(function(x){pathNodes.add(+x)})});
  E.forEach(function(e){
    var k=key(e.a,e.b),c='e';if(pk.has(k))c+=' path';else if(tk.has(k))c+=' tree';else if(st.rej===k)c+=' rej';else if(lk.has(k))c+=' look';
    var A=P[e.a],Bn=P[e.b];
    svg+='<line class="'+c+'" x1="'+A.x+'" y1="'+A.y+'" x2="'+Bn.x+'" y2="'+Bn.y+'"/>';
  });
  E.forEach(function(e){var A=P[e.a],Bn=P[e.b];svg+='<text class="w" x="'+((A.x+Bn.x)/2)+'" y="'+((A.y+Bn.y)/2+5)+'">'+e.w+'</text>';});
  var LB=placeLabels();
  P.forEach(function(p,i){
    var c='n';if(st.visited.has(i))c+=' visited';if(st.front.has(i))c+=' front';if(pathNodes.has(i))c+=' path';if(st.current===i)c+=' current';
    if(from!==null&&i===from&&MODES[mode].needS)c+=' start';if(needT&&to!==null&&i===to)c+=' end';
    svg+='<g class="'+c+'" data-id="'+i+'" tabindex="0" role="button" aria-label="'+esc(p.name)+'"><circle cx="'+p.x+'" cy="'+p.y+'" r="17"/><text class="id" x="'+p.x+'" y="'+(p.y+5)+'">'+i+'</text>'+(LB[i]?'<text class="nm" style="text-anchor:'+LB[i].a+'" x="'+LB[i].x+'" y="'+LB[i].y+'">'+esc(p.name)+'</text>':'')+'</g>';
  });
  if(gpsPoint){svg+='<g class="gps-pin" aria-label="Your approximate GPS location"><circle cx="'+gpsPoint.x+'" cy="'+gpsPoint.y+'" r="'+gpsPoint.radius+'"/><circle class="gps-core" cx="'+gpsPoint.x+'" cy="'+gpsPoint.y+'" r="6"/><text class="nm" x="'+(gpsPoint.x+24)+'" y="'+(gpsPoint.y-10)+'">You</text></g>';}
  $('#map').innerHTML=svg;
}
function renderRoads(){
  var h='<tr><th>From</th><th>To</th><th>Metres</th><th></th></tr>';
  E.forEach(function(e,i){h+='<tr><td>'+esc(P[e.a].name)+'</td><td>'+esc(P[e.b].name)+'</td><td class="num">'+e.w+'</td><td><button class="btn" type="button" data-del="'+i+'" aria-label="Remove road '+esc(P[e.a].name)+' to '+esc(P[e.b].name)+'">Remove</button></td></tr>';});
  $('#roads').innerHTML=h;
}
function stopPlay(){if(timer){clearInterval(timer);timer=null;}$('#bPlay').textContent='Play';}
