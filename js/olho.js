// Olha a foto da geladeira. Tudo acontece dentro do aparelho; a imagem não sai daqui.
const base = new URL('..', import.meta.url).href, PESO = 34.03e6;
let turma = null, vez = 0, chega = false;

async function baixa(url, soma) {
  const r = await fetch(base + url); if (!r.ok) throw new Error('rede'); if (!r.body?.getReader) { const b = await r.arrayBuffer(); soma(b.byteLength); return b; }
  const l = r.body.getReader(), ps = []; let n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; ps.push(value); n += value.length; soma(value.length); }
  const t = new Uint8Array(n); let i = 0; for (const p of ps) { t.set(p, i); i += p.length; } return t.buffer;
}
// dois ou três ajudantes dividem a foto, conforme o fôlego do aparelho
const quantos = () => { const n = navigator.hardwareConcurrency || 2, m = navigator.deviceMemory || 4; return m <= 2 || n < 4 ? 1 : m <= 4 || n < 6 ? 2 : 3; };
async function chama(baixando) {
  if (typeof DecompressionStream === 'undefined' || typeof WebAssembly === 'undefined') throw new Error('antigo'); let foi = 0; const soma = n => { foi += n; baixando?.(Math.min(1, foi / PESO)); };
  const [gz, gzo, voc, info] = await Promise.all([baixa('vendor/ort/ort.wasm.bin', soma), baixa('modelo/olho.bin', soma), baixa('modelo/palavras.bin', soma), fetch(base + 'modelo/palavras.json').then(r => r.json())]);
  const abre = b => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), [motor, olho] = await Promise.all([abre(gz), abre(gzo)]);
  return Promise.all(Array.from({ length: quantos() }, () => new Promise((ok, ruim) => { const t = new Worker(new URL('./olho-trabalho.js', import.meta.url), { type: 'module' }); t.onerror = e => { e.preventDefault?.(); ruim(new Error('motor')); }; t.onmessage = ({ data: d }) => d.pronto ? ok(t) : ruim(new Error(d.erro)); t.postMessage({ abre: 1, motor, olho, voc, info }); })));
}
// do geral pro detalhe
function pedacos(w, h) {
  const J = [], m = Math.min(w, h); for (const f of [1, .6, .4, .28]) { const t = Math.floor(m * f), nx = w <= t ? 1 : Math.ceil((w - t) / (t * .62)) + 1, ny = h <= t ? 1 : Math.ceil((h - t) / (t * .62)) + 1; for (let a = 0; a < ny; a++) for (let b = 0; b < nx; b++) J.push({ x: nx === 1 ? 0 : Math.floor((w - t) * b / (nx - 1)), y: ny === 1 ? 0 : Math.floor((h - t) * a / (ny - 1)), t }); }
  return J;
}
async function pixels(arquivo) {
  const url = URL.createObjectURL(arquivo), img = new Image(); img.src = url; try { await img.decode(); } catch { throw new Error('imagem'); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(32, Math.round(img.naturalWidth * k)), h = Math.max(32, Math.round(img.naturalHeight * k)), c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); const px = x.getImageData(0, 0, w, h).data; c.width = c.height = 0; return { w, h, px };
}
export async function olha(arquivo, { baixando, passo } = {}) {
  const minha = ++vez; chega = false; const { w, h, px } = await pixels(arquivo); try { turma ||= chama(baixando); var ts = await turma; } catch (e) { turma = null; throw e; } if (minha !== vez) throw new Error('parou');
  const J = pedacos(w, h), m = Math.min(w, h), topo = new Map(), t0 = performance.now(), de = J.length; let feito = 0, i = 0;
  const junta = (j, por) => { let vence = null; for (const k in por) { if (k[0] === '_') continue; const q = por[k]; if (q > .55 && (!vence || q > por[vence])) vence = k; const l = topo.get(k) || topo.set(k, { p: [], onde: null, v: 0 }).get(k); l.p = [...l.p, q].sort((a, b) => b - a).slice(0, 3); const v = q * (1.35 - j.t / m * .7); if (v > l.v) { l.v = v; l.onde = j; } } return vence; };
  const meio = j => ({ x: (j.x + j.t / 2) / w, y: (j.y + j.t / 2) / h, lx: j.t / w, ly: j.t / h });
  await Promise.all(ts.map(t => new Promise((ok, ruim) => {
    const proximo = () => { if (minha !== vez) return ruim(new Error('parou')); if (chega || i >= J.length || performance.now() - t0 > 20000) return ok(); t.postMessage({ vez: minha, pedaco: J[i++] }); };
    t.onerror = () => ruim(new Error('motor')); t.onmessage = ({ data: d }) => { if (d.erro) return ruim(new Error(d.erro)); if (d.vez !== minha) return; feito++; const vence = junta(d.pedaco, d.por); passo?.({ parte: feito / de, ...meio(d.pedaco), vence }); proximo(); };
    t.postMessage({ foto: px.slice().buffer, w }); proximo();
  })));
  return [...topo].map(([id, l]) => ({ id, nota: l.p[0] * .75 + Math.min(1, (l.p[1] || 0) + (l.p[2] || 0)) * .25, ...meio(l.onde) })).filter(x => x.nota > .35).sort((a, b) => b.nota - a.nota);
}
export const para = () => { vez++; }, basta = () => { chega = true; }; // basta: fica com o que já viu
