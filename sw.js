const CACHE = "npctown-v1";
const ARCHIVOS = ["./", "./index.html", "./style.css", "./data.js", "./render.js", "./game.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
