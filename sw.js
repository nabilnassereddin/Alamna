// يخلي التطبيق يفتح بسرعة وحتى بدون نت. غيّر الرقم لما تعدل أي ملف.
// الإشعارات: OneSignal
try{ importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); }catch(e){}
const V = 'alamna-v19';
const FILES = ['./','index.html','trips1.js','trips2.js','trips3.js','trips4.js','trips4b.js','trips5.js','trips6.js','eps.js','eps2.js','extra.js','manifest.json','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
// الشبكة أولاً عشان التعديلات توصل، والكاش احتياط
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  // نتجاوز كاش المتصفح عشان التعديلات توصل على طول
  const net = sameOrigin ? fetch(e.request.url, {cache:'no-cache', credentials:'same-origin'}) : fetch(e.request);
  e.respondWith(net.then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
