// Cache do app para uso offline. Versão gerada a partir do conteúdo: 89e62cfaadcb
const CACHE="gramatica-89e62cfaadcb";
const ARQUIVOS=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "ibm-plex-sans-latin-400-italic.woff2", "ibm-plex-sans-latin-400-normal.woff2", "ibm-plex-sans-latin-500-normal.woff2", "ibm-plex-sans-latin-600-normal.woff2", "ibm-plex-sans-latin-700-normal.woff2", "pdf.min.js", "pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=="voz-neural").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(/cdnjs[.]cloudflare[.]com|cdn[.]jsdelivr[.]net/.test(u.host)&&/onnxruntime|piper|vits-web/.test(u.pathname)){e.respondWith(caches.open("voz-neural").then(c=>c.match(r).then(h=>h||fetch(r).then(resp=>{if(resp.ok)c.put(r,resp.clone());return resp}))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const rede=fetch(r,{cache:"no-cache"}).then(resp=>{if(resp&&resp.ok){const c=resp.clone();caches.open(CACHE).then(cc=>cc.put(r,c))}return resp}).catch(()=>hit||caches.match("index.html"));
    return hit||rede;
  }))
});
