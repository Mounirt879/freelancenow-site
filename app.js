(function(){
  "use strict";
  var LANG=(document.documentElement.lang||"en").slice(0,2);
  var ROOT=LANG==="en"?"":"../";
  var jobs=document.getElementById("jobs");
  if(jobs&&window.fetch){
    fetch(ROOT+"jobs.json",{credentials:"omit"}).then(function(r){return r.ok?r.json():{}}).then(function(d){
      (d[LANG]||[]).forEach(function(o){var op=document.createElement("option");op.value=String(o.j);jobs.appendChild(op)});
    }).catch(function(){});
  }
  var need=document.getElementById("need"),ask=document.getElementById("ask"),reveal=document.getElementById("reveal");
  document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){if(need){need.value=c.textContent;need.focus()}})});
  if(ask&&reveal){
    ask.addEventListener("submit",function(e){
      e.preventDefault();reveal.hidden=false;var hs=document.querySelector(".hero-stores");if(hs)hs.hidden=true;
      var a=reveal.querySelector("a");if(a)a.focus();
    });
  }
  // On a phone, one tap goes to the right store (the page links already carry the campaign tag).
  var ua=navigator.userAgent||"",kind=/android/i.test(ua)?"play.google.com":(/iphone|ipad|ipod/i.test(ua)?"apps.apple.com":"");
  if(kind){
    var st=document.querySelector('a.store[href*="'+kind+'"]');
    if(st){
      document.querySelectorAll('.bar-work,.btn-w,.burger a[href$="#get-app"]').forEach(function(a){if((a.getAttribute("href")||"").indexOf("#get-app")>-1)a.href=st.href});
      if(!need)document.querySelectorAll(".bar-find").forEach(function(a){a.href=st.href});
    }
  }
  document.querySelectorAll("details.langs,details.burger").forEach(function(d){
    document.addEventListener("click",function(e){if(d.open&&!d.contains(e.target))d.open=false});
  });
})();
