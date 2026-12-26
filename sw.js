// Deixa o site abrir sem internet. A versão muda sozinha a cada publicação.
const VERSAO = 'janta-ed014d42d0', NUCLEO = ["./", "css/app.css", "css/base.css", "css/fit.css", "css/secoes.css", "fontes/gabarito.woff2", "img/aberta.webp", "img/cozinha.webp", "img/icone-180.png", "img/icone-192.png", "img/icone.svg", "js/app.js", "js/boneco.js", "js/cena.js", "js/comer.js", "js/comidas.js", "js/compras.js", "js/corpo.js", "js/cozinhar.js", "js/desenhos-fit.js", "js/desenhos.js", "js/diario.js", "js/escolha.js", "js/fit.js", "js/foto.js", "js/geladeira.js", "js/guarda.js", "js/letreiro.js", "js/meta.js", "js/motor.js", "js/nav.js", "js/nutri.js", "js/olho-trabalho.js", "js/olho.js", "js/opcoes.js", "js/ouvido-captura.js", "js/ouvido-letras.js", "js/ouvido-proprio.js", "js/ouvido-trabalho.js", "js/ouvido.js", "js/pratos.js", "js/receita.js", "js/receitas.js", "js/secoes.js", "js/tem.js", "js/treino.js", "js/ui.js", "manifest.webmanifest", "vendor/motion.js", "vendor/three.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(NUCLEO.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k.startsWith('janta') && !k.endsWith('-pesado')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  if (r.mode === 'navigate') { // página: tenta a rede por 3 segundos, depois usa a guardada
    e.respondWith((async () => { const guardada = await caches.match('./', { ignoreSearch: true }); try { const x = await Promise.race([fetch(r), new Promise((_, n) => setTimeout(n, guardada ? 3000 : 20000))]); if (x.ok || !guardada) return x; } catch {} return guardada || Response.error(); })()); return;
  }
  // arquivos grandes (modelos de leitura) ficam num lugar à parte, que não apaga a cada versão
  const pesado = /\/(modelo|vendor\/(ort|tesseract|zxing))|\/base\/.*\.bin$/.test(u.pathname);
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(g => g || fetch(r).then(x => { if (x.ok && x.status === 200) { const c = x.clone(); caches.open(pesado ? 'janta-pesado' : VERSAO).then(k => k.put(r, c)).catch(() => {}); } return x; })));
});
