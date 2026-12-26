// Ouvido próprio: grava, entende e escreve aqui dentro do aparelho, sem o reconhecimento do navegador.
// Nasceu por causa do iOS 27, que só deixa o reconhecimento do Safari ouvir uma vez (WebKit 326069).
import { IOS } from './ui.js';

const Som = window.AudioContext || window.webkitAudioContext, le = (k, p) => { try { return localStorage.getItem(k) ?? p; } catch { return p; } }, poe = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
// se o aparelho já caiu duas vezes tentando abrir o ouvido, não insiste: volta pro teclado
const QUEDA = 'canivete.queda'; let quedas = +le(QUEDA, 0) || 0; if (quedas >= 10) poe(QUEDA, quedas -= 9);
export const temProprio = () => quedas < 2 && !!(navigator.mediaDevices?.getUserMedia && Som && window.WebAssembly && window.DecompressionStream && window.Worker);

/* ---------- quem entende ---------- */
let trab = null, abrindo = null, andou = 0, n = 0; const pedidos = new Map(), curiosos = new Set();
export const andamento = () => andou, pronto = () => andou === 2;
export function prepara() {
  return abrindo ||= new Promise((ok, ruim) => {
    trab = new Worker(new URL('./ouvido-trabalho.js', import.meta.url), { type: 'module' }); const caiu = m => { trab?.terminate(); trab = abrindo = null; andou = 0; for (const p of pedidos.values()) p.ruim(new Error(m)); pedidos.clear(); ruim(new Error(m)); };
    trab.onerror = e => { e.preventDefault?.(); caiu('motor'); }; trab.onmessage = ({ data: d }) => {
      if (d.ligando) poe(QUEDA, quedas + 10); else if (d.andou != null) { andou = Math.min(1, d.andou); curiosos.forEach(f => f(andou)); } else if (d.pronto) { poe(QUEDA, quedas = 0); andou = 2; curiosos.forEach(f => f(2)); ok(); } else if (d.n && pedidos.has(d.n)) { const p = pedidos.get(d.n); pedidos.delete(d.n); d.erro ? p.ruim(new Error(d.erro)) : p.ok(d); } else if (d.erro) caiu(d.erro);
    }; trab.postMessage({ abre: 1, assunto: tema });
  });
}
let tema = ''; // palavras que este site espera ouvir
const entende = (som, parcial) => prepara().then(() => new Promise((ok, ruim) => { const k = ++n; pedidos.set(k, { ok, ruim }); trab.postMessage({ n: k, som, parcial, assunto: tema }, [som.buffer]); }));

/* ---------- o microfone ---------- */
// de qualquer taxa para 16 mil por segundo, com filtro
function reduz(taxa) {
  const r = taxa / 16000, m = Math.ceil(9 * Math.max(1, r)), F = 64, K = new Float32Array((F + 1) * 2 * m), c = Math.min(1, 1 / r) * .94; for (let f = 0; f <= F; f++) { let s = 0; for (let i = 0; i < 2 * m; i++) { const x = i - m + 1 - f / F, w = Math.abs(x) >= m ? 0 : .5 + .5 * Math.cos(Math.PI * x / m), v = (x ? Math.sin(Math.PI * x * c) / (Math.PI * x) : c) * w; K[f * 2 * m + i] = v; s += v; } for (let i = 0; i < 2 * m; i++) K[f * 2 * m + i] /= s; }
  let resto = new Float32Array(m), pos = m; return b => { const x = new Float32Array(resto.length + b.length); x.set(resto); x.set(b, resto.length); const y = []; while (pos + m < x.length) { const p = pos | 0, f = Math.round((pos - p) * F) * 2 * m; let s = 0; for (let i = 0; i < 2 * m; i++) s += x[p - m + 1 + i] * K[f + i]; y.push(s); pos += r; } const corta = Math.max(0, (pos | 0) - m); resto = x.slice(corta); pos -= corta; return Float32Array.from(y); };
}
let ctx = null, fluxo = null, no = null, fonte = null, solta = 0, quem = null, desde = 0; // desde: quando o microfone abriu, pra notar se não vier som nenhum
// chamado dentro do toque: o iPhone só liga o som assim
function acorda() { if (ctx && ctx.state === 'closed') ctx = null; ctx ||= new Som({ latencyHint: 'interactive' }); if (ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx; }
function larga() { clearTimeout(solta); fonte?.disconnect(); no?.disconnect(); fluxo?.getTracks().forEach(t => t.stop()); fluxo = fonte = no = null; desde = 0; }
function fecha() { larga(); if (ctx?.state === 'running') ctx.suspend().catch(() => {}); }
addEventListener('pagehide', fecha); document.addEventListener('visibilitychange', () => { if (document.hidden && !quem) fecha(); });
const vivo = () => { const t = fluxo?.getAudioTracks()[0]; return !!t && t.readyState === 'live' && !t.muted && ctx?.state === 'running'; };
// no iOS 27 a captura pode ficar "ligada" por dentro e muda por fora. Trocar o cancelamento de eco obriga o aparelho a religar tudo
async function abreMic(novo) {
  larga(); if (novo && ctx) { ctx.close().catch(() => {}); ctx = null; } acorda(); const eco = le('canivete.eco', '1') !== '1'; poe('canivete.eco', eco ? '1' : '0');
  const pedido = navigator.mediaDevices.getUserMedia({ audio: IOS ? { echoCancellation: eco } : { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }), modulo = ctx.audioWorklet ? (ctx.mod ||= ctx.audioWorklet.addModule(new URL('./ouvido-captura.js', import.meta.url))) : Promise.reject();
  fluxo = await pedido; const meu = fluxo; if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(k => setTimeout(k, 800))]).catch(() => {});
  fonte = ctx.createMediaStreamSource(fluxo); const filtro = reduz(ctx.sampleRate), chega = b => { if (fluxo === meu) quem?.(filtro(b)); }, mudo = ctx.createGain(); mudo.gain.value = 0; mudo.connect(ctx.destination);
  try { await modulo; if (fluxo !== meu) return; no = new AudioWorkletNode(ctx, 'captura', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' }); no.port.onmessage = e => chega(e.data); }
  catch { if (fluxo !== meu) return; no = ctx.createScriptProcessor(4096, 1, 1); no.onaudioprocess = e => chega(e.inputBuffer.getChannelData(0).slice()); }
  fonte.connect(no); no.connect(mudo); desde = performance.now();
}

/* ---------- uma escuta ---------- */
const RUIM = { NotAllowedError: 'O microfone está bloqueado pra este site. Libere nos ajustes do navegador, ou escreva.', NotFoundError: 'Não achei o microfone deste aparelho. Dá pra escrever.', NotReadableError: 'Outro app está usando o microfone. Feche ele e toque de novo.' };
export function escutaPropria({ aoAbrir = () => {}, aoOuvir, aoEsperar = () => {}, aoFim, aoErro, aoSurdo, aoPreparar = () => {}, aoNivel = () => {}, pausa = () => 1300, assunto = '' }) {
  tema = assunto;
  const P = []; let total = 0, zeros = 0, tentou = 0, aberto = false, acabou = false, texto = '', piso = 1, falou = 0, voz = 0, inicio = -1, lidoAte = 0, lendo = false, quer = false, folga = 0, avisou = false, mudouEm = 0, t0 = performance.now(), nasceu = 0;
  const agora = () => performance.now(), seg = x => x * 16000 | 0, curioso = f => { if (!acabou) aoPreparar(f, quer); }; curiosos.add(curioso); if (!pronto()) curioso(andou);
  const trecho = ate => { const de = Math.max(0, inicio - seg(.4)), fim = Math.min(total, ate); const x = new Float32Array(Math.max(0, fim - de)); let p = 0; for (const b of P) { const a = Math.max(p, de), z = Math.min(p + b.length, fim); if (z > a) x.set(b.subarray(a - p, z - p), a - de); p += b.length; } return x; };
  const encerra = fn => { if (acabou) return; acabou = true; clearInterval(ritmo); curiosos.delete(curioso); quem = null; solta = setTimeout(fecha, 12000); if (document.hidden) fecha(); fn(); };
  const erro = e => encerra(() => { fecha(); aoErro(RUIM[e?.name] || (e?.message === 'rede' ? 'Não consegui baixar o ouvido do app. Confira a internet e toque de novo.' : 'O microfone não abriu. Toque de novo, ou escreva.'), !RUIM[e?.name]); });
  // no meio da fala, a última palavra ainda está sendo dita: espera ela acabar
  async function leitura(final) {
    if (lendo) { quer ||= final; return; } lendo = true; quer ||= final; const falando = !final && total - voz < seg(.2), ate = final ? Math.min(total, Math.max(voz + seg(.45), inicio + seg(.6))) : total; lidoAte = ate; if (final && !pronto()) curioso(andou);
    try { const d = await entende(trecho(ate), !final); lendo = false; if (acabou) return; const t = falando ? d.texto.replace(/\s*\S+$/, '') : d.texto; if (t && t !== texto) { texto = t; mudouEm = agora(); aoOuvir(t); } if (quer) { if (voz + seg(.3) > lidoAte && total > lidoAte) return leitura(true); if (!texto && !final) return leitura(true); encerra(() => aoFim(texto)); } } catch (e) { lendo = false; if (!acabou) erro(e); }
  }
  async function reabre() { if (tentou++ >= 3) return encerra(() => { fecha(); (aoSurdo || (() => aoErro('O microfone ficou mudo. Feche o navegador, abra de novo e tente.', false)))(); }); zeros = 0; P.length = 0; total = 0; piso = 1; inicio = -1; falou = 0; nasceu = 0; try { await abreMic(tentou > 1); if (acabou) fecha(); } catch (e) { erro(e); } }
  quem = b => {
    if (acabou || !b.length) return; let s = 0, mx = 0; for (const v of b) { s += v * v; const a = Math.abs(v); if (a > mx) mx = a; } if (mx < 1e-7) { zeros += b.length; if (!aberto && zeros > seg(.7)) { zeros = -1e9; reabre(); } return; } zeros = 0;
    if (!aberto) { aberto = true; nasceu = agora(); t0 = agora(); aoAbrir(false); } P.push(b); total += b.length; const f = Math.sqrt(s / b.length); piso = Math.min(piso * (1 + b.length / 16000 * .25), Math.max(f, 1e-5)); const fala = f > Math.max(piso * 2.8, .0022); aoNivel(f, fala);
    if (fala) { falou += b.length; if (inicio < 0 || falou < seg(.12) && total - inicio > seg(1)) inicio = Math.max(0, total - b.length); if (voz && texto) folga = Math.max(folga, (total - voz) / 16); voz = total; if (avisou) { avisou = false; aoEsperar(0); } }
  };
  const ritmo = setInterval(() => {
    if (acabou) return; if (!aberto) { if (desde && agora() - desde > 1500) { desde = 0; reabre(); } return; } const calado = (total - voz) / 16, ouviu = falou > seg(.18);
    if (!ouviu) { if (agora() - t0 > 7500) encerra(() => aoErro('Não ouvi nada. Toque e fale de novo, mais perto do celular.', true)); return; }
    if (quer) return; const ms = Math.max(pausa(texto) - 250, Math.min(2600, folga > 700 ? folga * 1.4 + 250 : 0)), parado = texto && agora() - mudouEm > 3200 && lidoAte > voz - seg(.2) && calado < 200;
    if (calado > 260 && !avisou && pronto()) { avisou = true; aoEsperar(Math.max(200, ms - calado)); }
    if (calado > ms || parado || total > seg(38)) { if (!lendo && lidoAte >= voz + seg(.25) && texto) return encerra(() => aoFim(texto)); return leitura(true); }
    if (pronto() && !lendo && (total - lidoAte > seg(.45) && voz > lidoAte - seg(.2) || calado > 280 && lidoAte < voz + seg(.25))) leitura(false);
  }, 60);
  acorda(); prepara().catch(() => {}); if (vivo() && no) { clearTimeout(solta); } else abreMic().then(() => { if (acabou) fecha(); }).catch(erro);
  return { para: () => { if (acabou) return; falou > seg(.12) ? leitura(true) : encerra(() => aoFim(texto)); }, cancela: () => encerra(() => {}) };
}
