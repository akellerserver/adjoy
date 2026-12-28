/* ADJOY: consent-gated Google Analytics 4 */
(() => {
  'use strict';
  const id = 'G-90BTQDHYZ3';
  const key = 'adjoy_analytics_consent_v1';
  if (!['adjoytv.com','www.adjoytv.com'].includes(location.hostname)) return;
  let started = false;
  function choice() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      return saved && saved.expires > Date.now() && ['yes','no'].includes(saved.value) ? saved.value : null;
    } catch (_) { return null; }
  }
  function remember(value) {
    try { localStorage.setItem(key, JSON.stringify({value,expires:Date.now()+180*86400000})); } catch (_) {}
  }
  function start() {
    if(started) return;
    started = true;
    window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    let referrer = '';
    try { if(document.referrer) referrer = new URL(document.referrer).origin; } catch (_) {}
    window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:referrer});
    const tag=document.createElement('script');
    tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function disable() {
    window['ga-disable-'+id]=true;
    if (started && typeof window.gtag==='function') window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    for (const cookie of document.cookie.split(';')) {
      const name=cookie.split('=')[0].trim();
      if(!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; Domain=adjoytv.com','; Domain='+location.hostname]) {
        document.cookie=name+'=; Path=/; Max-Age=0; SameSite=Lax; Secure'+domain;
      }
    }
  }
  function decide(value) {
    remember(value);
    document.getElementById('adjoyAnalyticsConsent')?.remove();
    if(value==='yes') {
      if(started){location.reload();return;}
      start();
    } else { disable();if(started) location.reload(); }
  }
  function show() {
    if(document.getElementById('adjoyAnalyticsConsent')) return;
    const box=document.createElement('aside');
    box.id='adjoyAnalyticsConsent';box.setAttribute('role','region');box.setAttribute('aria-label','Analitik çerez tercihleri');
    box.style.cssText='position:fixed;z-index:9999;left:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));width:min(420px,calc(100vw - 24px));box-sizing:border-box;padding:14px;border:1px solid #365b51;border-radius:14px;background:#102c25;color:#f4fff8;box-shadow:0 8px 30px #0005;font:14px/1.45 system-ui,sans-serif;text-align:left';
    box.innerHTML='<strong style="font-size:15px">Ziyaretçi ölçümü</strong><p style="margin:6px 0 10px">İzin verirseniz Google Analytics ile site ziyaretlerini ölçüyoruz. Kabul etmeseniz de siteyi kullanabilirsiniz. <a href="/gizlilik.html" style="color:#b8f4cf;text-decoration:underline">Gizlilik ve çerezler</a></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-adjoy-choice="no">Reddet</button><button type="button" data-adjoy-choice="yes">Kabul et</button></div>';
    for(const b of box.querySelectorAll('button')) {
      b.style.cssText='flex:1;min-height:40px;background:#e4f4eb;color:#102c25;border:1px solid #e4f4eb;border-radius:8px;padding:8px;font:600 14px system-ui,sans-serif;cursor:pointer';
      b.addEventListener('click',()=>decide(b.dataset.adjoyChoice));
    }
    document.body.appendChild(box);
  }
  function setup() {
    document.querySelectorAll('[data-adjoy-analytics-settings]').forEach(b=>b.addEventListener('click',show));
    const value=choice();
    if(value==='yes') start();
    else if(value==='no') disable();
    else {disable();show();}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup,{once:true}); else setup();
})();
