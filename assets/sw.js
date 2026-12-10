/* Dawrak notification service worker.
   Android Chrome refuses `new Notification()` from page code ("Illegal
   constructor") — notifications there must go through
   ServiceWorkerRegistration.showNotification(), which needs a registered,
   active service worker. This worker's only job is that: it caches nothing
   and intercepts no fetches, so the page itself behaves exactly as before.
   It lives under assets/ (the only folder served next to index.html), so
   its scope is the assets/ folder; showNotification still works from that
   registration, and the click handler below sends the user back to the
   page one level up. When publishing outside the artifact (e.g. GitHub
   Pages), this file must be published at the same relative path:
   assets/sw.js next to index.html. */
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var data = event.notification.data || {};
  var target = data.url;
  if (!target || target.indexOf(self.location.origin) !== 0) {
    var path = self.location.pathname;
    target = path.slice(-"/assets/sw.js".length) === "/assets/sw.js"
      ? new URL("../", self.location.href).href
      : new URL("./", self.location.href).href;
  }
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i++) {
        var client = clients[i];
        if (client.url.indexOf(self.location.origin) === 0 && "focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
      return undefined;
    })
  );
});
