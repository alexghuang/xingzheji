/**
 * 行者记 (xingzheji.com) Service Worker
 * 每次更新代码时，请同步修改下方的 CACHE_VERSION（如 v1.0.2），以触发客户端更新。
 */
const CACHE_VERSION = 'xingzheji-v1.0.15';

const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './tools-data.js',
  './app.js',
  './manifest.json',
  './icon.svg',
  './bamboo.svg'
];

// 安装阶段：预缓存核心静态资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 激活阶段：清理旧版本缓存并立即接管页面
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      ))
      .then(() => self.clients.claim())
  );
});

// 请求拦截：导航与数据文件优先网络（保证上新及时），其余静态资源缓存优先
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  const isDynamicContent =
    event.request.mode === 'navigate' ||
    requestUrl.pathname.endsWith('tools-data.js') ||
    requestUrl.pathname.endsWith('index.html');

  if (isDynamicContent) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_VERSION).then((cache) => {
            cache.put(event.request, responseClone);
          });
          return networkResponse;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseClone = networkResponse.clone();
        caches.open(CACHE_VERSION).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return networkResponse;
      });
    })
  );
});
