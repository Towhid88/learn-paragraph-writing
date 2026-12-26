const CACHE_NAME = "paragraph-explorer-v10";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/app-icon.svg",
  "./icons/app-icon-192.png",
  "./icons/app-icon-512.png",
  "./icons/learning-english-logo.png",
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
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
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
  event.respondWith((async () => {
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response.ok) {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, copy);
      }
      return response;
    } catch {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        const shell = await caches.match("./index.html");
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
