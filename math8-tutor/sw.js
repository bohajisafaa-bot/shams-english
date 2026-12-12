var C="m8-v3";
var SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./bg-app.webp","./bg-exam.webp","./bg-game.webp","../sign.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("m8-")===0&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("message",function(e){if(e.data==="check"){caches.open(C).then(function(c){return Promise.all(SHELL.slice(0,8).map(function(u){return c.match(u)}))}).then(function(r){e.source.postMessage({ready:r.every(Boolean)})})}});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("./index.html")||caches.match("./")})}));
});
