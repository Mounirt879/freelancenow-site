// Pages d'arrivée publicitaires : chaque bouton store porte la campagne (App Store : jeton ct ; Google Play : referrer UTM).
// L'annonce ajoute ?c=<variante> (lettres, chiffres, _ ; 12 caractères max). Aucune donnée personnelle.
(function(){
  var base=document.body.getAttribute('data-ct')||'site';
  var c=(new URLSearchParams(location.search).get('c')||'').toLowerCase();
  if(!/^[a-z0-9_]{1,12}$/.test(c))c='';
  var ct=c?base+'_'+c:base, src=c?'meta':'site', med=c?'paid':'landing';
  var as='https://apps.apple.com/app/apple-store/id6471960727?pt=126642499&ct='+encodeURIComponent(ct)+'&mt=8';
  var gp='https://play.google.com/store/apps/details?id=com.rn.freelancerapp&referrer='+encodeURIComponent('utm_source='+src+'&utm_medium='+med+'&utm_campaign='+ct);
  var links=document.querySelectorAll('a[href]');
  for(var i=0;i<links.length;i++){var h=links[i].getAttribute('href');
    if(h.indexOf('apps.apple.com')>-1)links[i].setAttribute('href',as);
    else if(h.indexOf('play.google.com/store')>-1)links[i].setAttribute('href',gp);}
})();
