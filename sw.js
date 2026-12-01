// El sistema se pasó a https://taller-sistema.pages.dev/ : este service worker borra lo guardado y se quita solo
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}).then(function(){return self.registration.unregister()}).then(function(){return self.clients.matchAll()}).then(function(cs){cs.forEach(function(c){try{c.navigate(c.url)}catch(e){}})}))});
self.addEventListener('fetch',function(){});
