// Minimal service worker: makes the app installable. Nothing is cached, so the dashboard is always live.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { });
