// Trabalho pesado da foto, fora da tela: recorta um pedaço da imagem e compara com cada ingrediente.
import * as ort from '../vendor/ort/ort.js';

const LADO = 224, N = LADO * LADO, X = new Float32Array(3 * N), MEDIA = [.48145466, .4578275, .40821073], DESVIO = [.26862954, .26130258, .27577711], CALMA = 60; // CALMA: quanto menor, menos certeza sem prova
let sessao, W, CL, D, foto;

async function abre({ motor, olho, voc, info }) {
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = motor;
  sessao = await ort.InferenceSession.create(new Uint8Array(olho), { executionProviders: ['wasm'], graphOptimizationLevel: 'all', extra: { session: { disable_quant_qdq: '1' } } });
  CL = info.classes; D = info.dim; const q = new Int8Array(voc); W = new Float32Array(q.length);
  for (let i = 0; i < CL.length; i++) { let s = 0; for (let j = 0; j < D; j++) s += q[i * D + j] ** 2; s = Math.sqrt(s); for (let j = 0; j < D; j++) W[i * D + j] = q[i * D + j] / s; }
}
// reduz pela média da área; amplia misturando os vizinhos
function recorta({ p, w }, { x, y, t }) {
  const e = t / LADO; if (e < 1) {
    for (let j = 0; j < LADO; j++) {
      const v = Math.max(0, Math.min(t - 1, (j + .5) * e - .5)), v0 = v | 0, v1 = Math.min(t - 1, v0 + 1), fv = v - v0;
      for (let i = 0; i < LADO; i++) { const u = Math.max(0, Math.min(t - 1, (i + .5) * e - .5)), u0 = u | 0, u1 = Math.min(t - 1, u0 + 1), fu = u - u0, a = ((y + v0) * w + x + u0) * 4, b = ((y + v0) * w + x + u1) * 4, c = ((y + v1) * w + x + u0) * 4, d = ((y + v1) * w + x + u1) * 4, k = j * LADO + i; for (let q = 0; q < 3; q++) X[q * N + k] = ((p[a + q] * (1 - fu) + p[b + q] * fu) * (1 - fv) + (p[c + q] * (1 - fu) + p[d + q] * fu) * fv) / 255; }
    }
    return;
  }
  for (let j = 0; j < LADO; j++) {
    const y0 = y + Math.floor(j * e), y1 = Math.max(y0 + 1, y + Math.floor((j + 1) * e));
    for (let i = 0; i < LADO; i++) { const x0 = x + Math.floor(i * e), x1 = Math.max(x0 + 1, x + Math.floor((i + 1) * e)); let r = 0, g = 0, b = 0; for (let v = y0; v < y1; v++) for (let u = x0, k = (v * w + x0) * 4; u < x1; u++, k += 4) { r += p[k]; g += p[k + 1]; b += p[k + 2]; } const n = (x1 - x0) * (y1 - y0) * 255, k = j * LADO + i; X[k] = r / n; X[N + k] = g / n; X[2 * N + k] = b / n; }
  }
}
async function ve(pedaco) {
  recorta(foto, pedaco); for (let q = 0; q < 3; q++) for (let i = q * N, f = i + N; i < f; i++) X[i] = (X[i] - MEDIA[q]) / DESVIO[q]; const v = (await sessao.run({ pixel_values: new ort.Tensor('float32', X, [1, 3, LADO, LADO]) })).image_embeds.data; let s = 0; for (const a of v) s += a * a; s = Math.sqrt(s) || 1;
  const c = new Float64Array(CL.length); let mx = -1e9, tot = 0; for (let i = 0; i < c.length; i++) { let d = 0; for (let j = 0; j < D; j++) d += v[j] * W[i * D + j]; c[i] = d / s * CALMA; mx = Math.max(mx, c[i]); } for (let i = 0; i < c.length; i++) tot += c[i] = Math.exp(c[i] - mx);
  const por = {}; CL.forEach((k, i) => { const q = c[i] / tot; if (q > .004) por[k] = (por[k] || 0) + q; }); return por;
}
onmessage = async ({ data: d }) => {
  try {
    if (d.abre) { await abre(d); postMessage({ pronto: 1 }); }
    else if (d.foto) foto = { p: new Uint8ClampedArray(d.foto), w: d.w };
    else if (d.pedaco) postMessage({ vez: d.vez, pedaco: d.pedaco, por: await ve(d.pedaco) });
  } catch (e) { postMessage({ erro: String(e?.message || e) }); }
};
