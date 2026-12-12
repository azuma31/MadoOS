importScripts('./sjc/controller.sw.js');
self.addEventListener('fetch', e => { if ($scramjetController.shouldRoute(e)) e.respondWith($scramjetController.route(e)); });