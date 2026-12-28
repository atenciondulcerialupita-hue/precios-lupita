var V='pl-v28';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-180.png','./marca/cotizacion_header.jpg','./lib/zxing.min.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function fromNet(r){return fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res})}
self.addEventListener('fetch',function(e){
var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
var pagina=r.mode==='navigate'||/(\/|index\.html)$/.test(new URL(r.url).pathname);
if(pagina){
e.respondWith(Promise.race([fromNet(r),new Promise(function(ok,ko){setTimeout(function(){ko(new Error('t'))},4000)})]).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(h){return h||caches.match('./index.html')})}));
return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){var net=fromNet(r).catch(function(){return hit});return hit||net}))});
