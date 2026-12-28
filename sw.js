// 离线缓存：换科目/改数据后把版本号 +1，强制更新缓存
const CACHE = "review-template-v1";
const ASSETS = ["./","./index.html","./exam.html","./review.html","./mock.html","./mistakes.html","./heatmap.html","./stats.html","./assets/style.css","./assets/app.js","./data/config.js","./data/knowledge.js","./data/questions.js","./manifest.json","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon-180.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
