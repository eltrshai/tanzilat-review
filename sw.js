// الصور والخط تنحفظ في التلفون أول مرة وبعدها تطلع طول
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!/\/img\/|\.woff2$/.test(u.pathname))return;
  e.respondWith(caches.open('tz-v1').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
