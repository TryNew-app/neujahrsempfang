const VERSION = 1;
const NAME = 'neujahr-' + VERSION;
const DATEIEN = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-512.png',
  'schrift/Leland.otf',
  'schrift/LIZENZ-Leland.txt',
  'klang/LIZENZ-Salamander.txt',
  'noten/1-bumerang.musicxml',
  'noten/2-briefmarke.musicxml',
  'noten/3-ameisen.musicxml',
  'noten/4-logik.musicxml',
  'noten/5-schulmeister.musicxml',
  'klang/A2.mp3',
  'klang/A3.mp3',
  'klang/A4.mp3',
  'klang/A5.mp3',
  'klang/C2.mp3',
  'klang/C3.mp3',
  'klang/C4.mp3',
  'klang/C5.mp3',
  'klang/C6.mp3',
  'klang/Ds2.mp3',
  'klang/Ds3.mp3',
  'klang/Ds4.mp3',
  'klang/Ds5.mp3',
  'klang/Fs2.mp3',
  'klang/Fs3.mp3',
  'klang/Fs4.mp3',
  'klang/Fs5.mp3'
];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME)
  .then(c => c.addAll(DATEIEN.map(d => new Request(d, {cache: 'reload'}))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('neujahr-') && n !== NAME).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
// Zuerst aus dem Speicher, im Hintergrund aktualisieren
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const seite = caches.open(NAME);
  const netz = seite.then(c => fetch(e.request, {cache: 'no-cache'}).then(a => {
    if (a.ok) c.put(e.request, a.clone());
    return a;
  }));
  e.waitUntil(netz.catch(() => {}));
  e.respondWith(seite.then(c => c.match(e.request, {ignoreSearch: true})).then(t => t || netz));
});
