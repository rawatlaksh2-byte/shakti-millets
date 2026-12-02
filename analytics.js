/* Shakti Millets analytics: GA4 + lead tracking.
   Set GA_ID to the GA4 Measurement ID (G-XXXXXXX) once the property exists.
   Until then nothing loads and nothing is tracked. */
(function(){
  var GA_ID = 'G-KJC7HJMKTD';
  if(!GA_ID) return;
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA_ID);
  function page(){return location.pathname.split('/').pop()||'index.html'}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me/')>-1){gtag('event','generate_lead',{method:'whatsapp',lead_type:(a.closest('.product-card')?'product':(/combo/i.test(h)?'combo':(/[Ww]holesale|bulk|B2B/.test(decodeURIComponent(h))?'wholesale':'general'))),link_text:(a.textContent||'').trim().slice(0,60),page:page()})}
    else if(h.indexOf('tel:')===0){gtag('event','generate_lead',{method:'phone',page:page()})}
    else if(h.indexOf('instagram.com')>-1||h.indexOf('facebook.com')>-1){gtag('event','social_click',{network:h.indexOf('instagram')>-1?'instagram':'facebook',page:page()})}
  },true);
  document.addEventListener('submit',function(e){if(e.target&&e.target.id==='quoteForm'){gtag('event','generate_lead',{method:'b2b_form',lead_type:'wholesale',page:page()})}},true);
})();
