// FreelanceNow site analytics (Google Analytics 4). No cookies in the EEA, the UK and Switzerland (consent denied by default there). No ads.
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',
 region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('set','ads_data_redaction',true);
gtag('js',new Date());gtag('config','G-N4Q5DH5XH3');
// Store button clicks: one "store_click" event per tap, with the store and the page (no personal data).
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.href||'';var s=h.indexOf('play.google.com')>-1?'google_play':(h.indexOf('apps.apple.com')>-1?'app_store':'');if(!s)return;gtag('event','store_click',{store:s,page_path:location.pathname,link_location:(a.closest('header,nav,footer,section,main')||{}).tagName||'',transport_type:'beacon'});},true);
