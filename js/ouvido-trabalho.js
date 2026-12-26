// O ouvido do app, fora da tela: baixa a rede uma vez, guarda no aparelho e transforma voz em texto aqui mesmo.
import * as ort from '../vendor/ort/ort.js';
import { desenha, le, abreFrases } from './ouvido-letras.js';

const casa = new URL('../', import.meta.url).href, VIZINHOS = ['fala-que-eu-resolvo', 'janta'].map(s => new URL(`../${s}/`, casa).href), GUARDA = new URL(casa).pathname.split('/').filter(Boolean).pop() + '-pesado';
let sessao, info, cru = null, frases = null, tema = null;
const lingua = (t = '') => { if (cru && t !== tema) { tema = t; frases = abreFrases(cru, t); } return frases; };
// se o outro site já baixou, aproveita: é o mesmo arquivo
async function pega(nome, soma) {
  const u = casa + 'modelo/' + nome; let r = null; try { for (const v of [u, ...VIZINHOS.map(v => v + 'modelo/' + nome)]) if (r = await caches.match(v)) break; } catch {}
  if (r) { const b = await r.arrayBuffer(); soma(b.byteLength); return b; }
  for (let vez = 0; ; vez++) {
    try {
      r = await fetch(u); if (!r.ok) throw 0; const l = r.body.getReader(), ps = []; let n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; ps.push(value); n += value.length; soma(value.length); } const t = new Uint8Array(n); let i = 0; for (const p of ps) { t.set(p, i); i += p.length; }
      try { const c = await caches.open(GUARDA); await c.put(u, new Response(t, { headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': n } })); } catch {} return t.buffer;
    } catch { if (vez > 3) throw new Error('rede'); await new Promise(k => setTimeout(k, 700 * 2 ** vez)); }
  }
}
const abreGz = fluxo => new Response(fluxo.pipeThrough(new DecompressionStream('gzip')));
async function abre(assunto) {
  info = await (await fetch(casa + 'modelo/ouvido-a.json')).json(); let foi = 0, dito = 0; const soma = n => { foi += n; const f = Math.min(1, foi / info.bytes); if (f - dito > .008 || f === 1) { dito = f; postMessage({ andou: f }); } };
  fetch(casa + 'modelo/ouvido-frases-a.json').then(r => r.json()).then(j => { cru = j; lingua(assunto); }).catch(() => {});
  const motor = abreGz((await fetch(casa + 'vendor/ort/ort.wasm.bin')).body).arrayBuffer(), P = Array(info.partes.length); let k = 0;
  await Promise.all([0, 1, 2].map(async () => { while (k < P.length) { const i = k++; P[i] = await pega(info.partes[i], soma); } }));
  // abre direto no lugar final, sem segurar duas cópias
  let bytes = new Uint8Array(info.aberto), i = 0, n = 0; const l = abreGz(new ReadableStream({ pull(c) { if (n < P.length) { c.enqueue(new Uint8Array(P[n])); P[n++] = null; } else c.close(); } })).body.getReader(); for (;;) { const { done, value } = await l.read(); if (done) break; bytes.set(value, i); i += value.length; }
  if (i !== info.aberto) throw new Error('incompleto'); ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = await motor; postMessage({ ligando: 1 }); sessao = await ort.InferenceSession.create(bytes, { executionProviders: ['wasm'], graphOptimizationLevel: 'all', enableCpuMemArena: false, enableMemPattern: false }); bytes = null;
  await escreve(new Float32Array(32000).map(() => (Math.random() - .5) * 1e-3), false, assunto); // a primeira vez é mais lenta: gasta ela aqui
}
async function escreve(som, parcial, assunto) {
  const d = desenha(som); if (!d) return ''; const r = await sessao.run({ audio_signal: new ort.Tensor('float32', d.dados, [1, 80, d.T]), length: new ort.Tensor('int64', BigInt64Array.from([BigInt(d.T)]), [1]) }), o = r.logprobs, t = le(o.data, o.dims[1], o.dims[2], info.letras, lingua(assunto), parcial); o.dispose?.(); return t;
}
onmessage = async ({ data: d }) => {
  try { if (d.abre) { await abre(d.assunto); postMessage({ pronto: 1 }); } else if (d.som) { const t0 = performance.now(), texto = await escreve(d.som, d.parcial, d.assunto); postMessage({ n: d.n, texto, ms: performance.now() - t0 }); } } catch (e) { postMessage({ n: d.n, erro: String(e?.message || e) }); }
};
