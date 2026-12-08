// Service worker: guarda os arquivos do app para ele abrir rápido e funcionar sem internet
const CACHE = "plano2027-v1"; // Nome da "gaveta" de arquivos guardados (mude o número a cada nova versão)
const FILES = ["./", "index.html", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"]; // Arquivos do próprio app

self.addEventListener("install", event => { // Quando o app é instalado ou atualizado
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))); // Guarda os arquivos do app
  self.skipWaiting(); // Ativa a versão nova logo
}); // Fim da instalação

self.addEventListener("activate", event => { // Quando a versão nova assume
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); // Apaga gavetas de versões antigas
  self.clients.claim(); // Passa a controlar as páginas abertas
}); // Fim da ativação

self.addEventListener("fetch", event => { // Cada vez que o app pede um arquivo
  const req = event.request; // O pedido
  if (req.method !== "GET") return; // Só cuida de leituras
  const url = new URL(req.url); // Endereço pedido
  const isPage = req.mode === "navigate"; // É a página principal?
  if (isPage) { // Para a página: tenta a internet primeiro (pega atualizações) e cai no guardado se estiver offline
    event.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); return res; }).catch(() => caches.match("index.html"))); // Rede, senão cópia guardada
    return; // Fim da página
  } // Fim do caso página
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com"; // É fonte do Google?
  if (url.origin === location.origin || isFont) { // Arquivos do app e fontes
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; }))); // Usa o guardado; se não tiver, baixa e guarda
  } // Fim do caso arquivos
}); // Fim do fetch
