const prefix='caddie-'+self.registration.scope+'@',version=prefix+'6.0-play2.3-r1'
const files=['./','index.html','manifest.webmanifest','sw.js','three170.js','play/','play/index.html','play/manifest.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))))
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
  if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
    e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
}
self.onmessage=e=>{if(e.data==='update')self.skipWaiting()}
