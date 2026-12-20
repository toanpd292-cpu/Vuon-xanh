const CACHE = "vuon-xanh-v1";
const CORE = [
  "./",
  "./index.html",
  "./icon.svg",
  "./manifest.webmanifest"
];
const IMAGES = [
  "01-bia.webp", "02-khai-vi.webp", "03-dan-da.webp", "04-kho.webp",
  "05-heo.webp", "06-bo.webp", "07-ga.webp", "08-vit.webp",
  "09-ca-loc.webp", "10-ca-ro.webp", "11-ca-khac.webp", "12-luon.webp",
  "13-ech.webp", "14-chuot.webp", "15-oc.webp", "16-lau.webp",
  "17-com.webp", "18-mi.webp"
].map((name) => `./images/${name}`);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...CORE, ...IMAGES])));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("./index.html")));
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }))
  );
});
