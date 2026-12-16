// Cache do app para uso offline. Versão gerada a partir do conteúdo: 23e26797ccfa
const CACHE="gramatica-23e26797ccfa";
const ARQUIVOS=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "ibm-plex-sans-latin-400-italic.woff2", "ibm-plex-sans-latin-400-normal.woff2", "ibm-plex-sans-latin-500-normal.woff2", "ibm-plex-sans-latin-600-normal.woff2", "ibm-plex-sans-latin-700-normal.woff2", "pdf.min.js", "pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const rede=fetch(r,{cache:"no-cache"}).then(resp=>{if(resp&&resp.ok){const c=resp.clone();caches.open(CACHE).then(cc=>cc.put(r,c))}return resp}).catch(()=>hit||caches.match("index.html"));
    return hit||rede;
  }))
});
