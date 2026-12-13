const C='wordfarer-v59',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(/googleapis\.com|firebaseapp\.com|firebaseio\.com|apis\.google\.com|accounts\.google\.com|paddle\.com/.test(new URL(e.request.url).hostname))return;const same=new URL(e.request.url).origin===location.origin;e.respondWith(fetch(e.request,same?{cache:'no-cache'}:undefined).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
// Bildirimler: FCM'den gelen veri mesajları ve bildirime dokunma
self.addEventListener('push',e=>{let j={};try{j=e.data?e.data.json():{}}catch(x){j={}}const d=j.data||j.notification||j;
 const title=d.title||'Wordfarer';e.waitUntil(self.registration.showNotification(title,{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'wf',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c){if(url.includes('lm=1')&&c.navigate)return c.navigate(url).then(x=>x&&x.focus());return c.focus()}}return self.clients.openWindow(url)}))});
