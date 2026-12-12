// 앱 내용은 항상 인터넷에서 새로 받고, 연결이 없을 때만 안내를 보여 줍니다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (event) {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(function () {
    return new Response(
      '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<p style="font-family:\'Segoe UI\',\'Malgun Gothic\',sans-serif;padding:24px">인터넷 연결을 확인한 뒤 다시 열어 주세요.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
