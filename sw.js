'use strict';
const CACHE='ow-assistant-v020';
const base=self.registration.scope;
const paths=['./','index.html','app.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const urls=paths.map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('ow-assistant-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(base))return;const url=new URL(req.url);url.search='';url.hash='';if(req.mode==='navigate'&&(url.href===urls[0]||url.href===urls[1])){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(urls[1]))||fetch(req);})());return;}if(urls.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(url.href))||fetch(req);})());}});
