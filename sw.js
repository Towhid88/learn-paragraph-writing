const CACHE_NAME = "paragraph-explorer-v2";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/app-icon.svg",
  "./icons/app-icon-192.png",
  "./icons/app-icon-512.png",
  "./guided.css",
  "./guided.js",
  "./lessons.js",
  "./study-enhancements.css",
  "./study-enhancements.js",
  "./study-examples.js",
  "./study-language.js",
  "./study-lexicon.js",
  "./study-live.js",
  "./study-model-resources.js",
  "./study-paraphrases.js",
  "./study-plain-words.js",
  "./study-translations-eight.js",
  "./study-translations-upper.js",
  "./study-translations.js",
  "./study-vocabulary.js",
  "./writing-assessment-ui.js",
  "./writing-assessment.css",
  "./writing-assessment.js",
  "./writing-wordlist.js",
  "./app.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => request.mode === "navigate" ? caches.match("./index.html") : Response.error())));
});
