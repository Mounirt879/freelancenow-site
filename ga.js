// FreelanceNow site analytics (Google Analytics 4). No cookies in the EEA, the UK and Switzerland (consent denied by default there). No ads.
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',
 region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('set','ads_data_redaction',true);
gtag('js',new Date());
// The Google script loads once the page is on screen: it never slows the page down. Taps made before are kept and sent.
(function(){var on=0;function go(){if(on)return;on=1;var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id=G-N4Q5DH5XH3';document.head.appendChild(t)}
function later(){window.requestIdleCallback?requestIdleCallback(go,{timeout:2000}):setTimeout(go,800)}
if(document.readyState==='complete')later();else addEventListener('load',later);addEventListener('pagehide',go);document.addEventListener('pointerdown',go,{once:true,passive:true})})();
gtag('config','G-N4Q5DH5XH3');
// Store button clicks: one "store_click" event per tap, with the store and the page (no personal data).
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.href||'';var s=h.indexOf('play.google.com')>-1?'google_play':(h.indexOf('apps.apple.com')>-1?'app_store':'');if(!s)return;gtag('event','store_click',{store:s,page_path:location.pathname,link_location:(a.closest('header,nav,footer,section,main')||{}).tagName||'',transport_type:'beacon'});},true);
