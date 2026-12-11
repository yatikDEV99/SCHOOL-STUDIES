// Minimal service worker: required by browsers to allow "Install app".
// It does NOT cache chat data — every open still loads fresh from Supabase.
const V = "studyspace-shell-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => self.clients.claim());
self.addEventListener("fetch", e => {
  // Pass everything straight to the network; this just satisfies install criteria.
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
