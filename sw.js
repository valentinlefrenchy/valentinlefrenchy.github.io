const C='clairotools-v8';
const BASE=new URL('./',self.registration.scope);
const FILES=[
  '', 'index.html', 'a-propos.html', 'contact.html', 'confidentialite.html',
  'mentions-legales.html', 'assets/style.css', 'assets/app.js', 'manifest.json',
  'outils/cout-trajet.html', 'outils/consommation.html', 'outils/electrique.html',
  'outils/budget-mensuel.html', 'outils/ma-fiche-auto.html', 'vehicule.html',
  'guides/', 'guides/consommation.html', 'guides/cout-trajet.html'
].map(p=>new URL(p,BASE).toString());
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
  if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  }
});
