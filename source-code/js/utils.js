/*
UTILS - tiny helpers
  $(sel) = querySelector, esc(s) = escape text for innerHTML, toast(m) = small message at the bottom.
*/
"use strict";

var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var toastT;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2200);}
