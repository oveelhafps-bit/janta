// Comanda a cozinha em 3D: onde a câmera fica, a porta, o pinguim e as comidas que caem na prateleira.
import { $, anima, depois, calmo, espera, toque } from './ui.js';
import { app, vista } from './nav.js';
import { tem, aoMudarTem, marca } from './tem.js';
import { ING } from './motor.js';
import { icone } from './desenhos.js';

const canvas = $('#cozinha'), inicio = $('#inicio'), chamada = $('#chamada'), escolha = $('#escolha'), opcoes = $('#opcoes');
export const largo = () => innerWidth >= 900;
let coz = null, NIVEL = null, nivel = 'frio'; const GRAV = { type: 'spring', stiffness: 120, damping: 19 };
export const temCena = () => !!coz;

export function pose(v = vista) {
  const W = app.clientWidth, H = app.clientHeight;
  if (v === 'escolha' || v === 'leitura') {
    if (largo()) { const w = escolha.offsetLeft || W * .56, k = Math.min(H * .86 / 10.6, w / 8.2); return { ax: -1.1, ay: 4.95 + (NIVEL[nivel] - 4) * .07, az: 0, sx: w / 2 / W, sy: .52, k, yaw: .06, pitch: .1 }; }
    const base = escolha.offsetTop || H * .38, k = Math.min(W / 4.75, base / 2.55); return { ax: 0, ay: NIVEL[nivel] + (nivel === 'armario' ? .92 : 1), az: .4, sx: .5, sy: (30 + base) / 2 / H, k, yaw: -.05, pitch: .13 };
  }
  if (v === 'bate') { const k = Math.min(H * .74 / 10.4, W * .8 / 5.4); return { ax: 0, ay: 5.1, az: 0, sx: .5, sy: .52, k, yaw: -.3, pitch: .06 }; } // a porta batendo
  if (v === 'opcoes') { const k = Math.max(W / 3.5, H / 5.9); return { ax: -.42, ay: 3.5, az: 1.8, sx: .5, sy: .5, k, yaw: -.1, pitch: .03 }; } // de cara com a porta
  if (largo()) { const k = Math.min(H * .82 / 10.4, W * .4 / 6.2); return { ax: 0, ay: 5.1, az: 0, sx: .74, sy: .52, k, yaw: -.42, pitch: .07 }; }
  const a = inicio.offsetTop + inicio.offsetHeight + 4, b = chamada.offsetTop + 30, k = Math.min((b - a) / 10.4, W * .68 / 5.4); return { ax: 0, ay: 5.12, az: 0, sx: .5, sy: (a + b) / 2 / H, k, yaw: -.42, pitch: .07 };
}
export const camera = (v, op = GRAV) => coz && anima(coz.e, pose(v), op);

/* ---------- a porta e o pinguim ---------- */
export function pula(alto = 1) { if (coz && !calmo) anima(coz.e, { pulo: [0, alto, 0, alto * .22, 0] }, { duration: .75, times: [0, .32, .66, .82, 1], ease: ['easeOut', 'easeIn', 'easeOut', 'easeIn'] }); }
export function abre() { if (!coz) return; toque(14); if (coz.e.cai) setTimeout(() => { if (vista !== 'opcoes') coz.e.cai = 0; }, 520); anima(coz.e, { porta: 1 }, { type: 'spring', stiffness: 62, damping: 13 }); if (!calmo) { anima(coz.e, { frio: [0, 1] }, { duration: 1.9, ease: 'easeOut' }); pula(.35); } camera('escolha', { type: 'spring', stiffness: 62, damping: 16 }); }
export function encosta() { if (!coz) return; anima(coz.e, { porta: 0 }, { type: 'spring', stiffness: 120, damping: 20 }); if (coz.e.cai) anima(coz.e, { cai: 0 }, { duration: .6, ease: 'easeOut' }); camera('inicio'); }
// bate a porta: treme, o pinguim pula e os ímãs caem
export async function bate() {
  if (!coz) return; const e = coz.e; if (calmo) { e.porta = 0; e.cai = 1; Object.assign(e, pose('opcoes')); return; }
  camera('bate', { type: 'spring', stiffness: 150, damping: 21 }); await espera(230); await anima(e, { porta: 0 }, { duration: .3, ease: [.55, 0, 1, .65] }).finished; if (vista !== 'opcoes') return;
  toque([30, 30, 50]); anima(e, { treme: [1, 0] }, { duration: .65, ease: 'easeOut' }); pula(1.15); anima(e, { cai: [0, 1] }, { duration: .75, ease: 'linear' }); await espera(560);
}
export const chegaNaPorta = () => camera('opcoes', { type: 'spring', stiffness: 95, damping: 18 });

/* ---------- as comidas ---------- */
const poeNoLugar = (n, menos, op = { type: 'spring', stiffness: 260, damping: 22 }) => { for (const [id, l] of coz.lugares(n)) if (id !== menos) anima(coz.dentro.get(id).e, { x: l.x, z: l.z, s: l.s }, op); };
export function mudaNivel(n) { nivel = n; if (vista === 'escolha') camera('escolha', { type: 'spring', stiffness: 105, damping: 17 }); }
async function entra(id, de) {
  const n = ING[id].g; if (n !== nivel && vista === 'escolha') mudaNivel(n); const v = coz.poe(id, n), l = coz.lugares(n).get(id); poeNoLugar(n, id);
  if (calmo || vista !== 'escolha') { Object.assign(v.e, { x: l.x, y: l.y, z: l.z, s: l.s }); return; }
  // sai da lista voando e cai no lugar
  if (de && !largo()) { const a = de.getBoundingClientRect(), b = coz.projeta(l.x, l.y + 1.2, l.z), q = document.createElement('div'); q.className = 'voa'; q.innerHTML = icone(id); q.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; app.append(q); depois(anima(q, { x: [0, b.x - a.left - a.width / 2], y: [0, b.y - a.top - a.height / 2], scale: [1, 1.5], rotate: [0, -14] }, { duration: .3, ease: [.3, .1, .4, 1] }), () => q.remove()); await espera(250); if (v.saindo) return; }
  Object.assign(v.e, { x: l.x, y: l.y + 1.25, z: l.z, s: l.s * .96, r: .5 }); anima(v.e, { y: [l.y + 1.25, l.y, l.y + .2, l.y], a: [1, 1, .84, 1.06, 1] }, { duration: .56, times: [0, .42, .7, 1], ease: ['easeIn', 'easeOut', 'easeIn'] }); anima(v.e, { r: 0 }, { type: 'spring', stiffness: 190, damping: 12 }); setTimeout(() => toque(8), 230);
  setTimeout(() => { if (coz.dentro.get(id) === v && !v.saindo) poeNoLugar(n); }, 620);
}
function sai(id) { const v = coz.dentro.get(id); if (!v || v.saindo) return; v.saindo = true; poeNoLugar(v.nivel); if (calmo) return coz.tira(id); depois(anima(v.e, { y: v.e.y + .9, s: 0, r: 1.4 }, { duration: .26, ease: 'easeIn' }), () => { if (coz.dentro.get(id) === v) coz.tira(id); }); }
aoMudarTem((id, on, de) => { if (!coz) return; if (on) { if (coz.dentro.has(id)) coz.tira(id); entra(id, de); } else sai(id); });

/* ---------- ligar ---------- */
export async function liga() {
  try { if (/[?&]sem3d/.test(location.search)) throw 0; const m = await import('./geladeira.js'); NIVEL = m.NIVEL; try { await Promise.race([document.fonts.load('800 60px Gabarito', 'O que'), espera(1200)]); } catch {} coz = m.criaCozinha(canvas); }
  catch { coz = null; app.classList.add('sem3d'); $('#cozinha-foto').hidden = false; return; }
  const e = coz.e, p = pose(); for (const id of tem) { const v = coz.poe(id, ING[id].g); v.e.s = .02; } for (const n of ['frio', 'carne', 'horta', 'armario']) for (const [id, l] of coz.lugares(n)) Object.assign(coz.dentro.get(id).e, { x: l.x, y: l.y, z: l.z, s: l.s });
  Object.assign(e, p, calmo || vista !== 'inicio' ? {} : { yaw: p.yaw - .75, k: p.k * .84, pulo: 3.4 }); coz.desenha(0); app.classList.add('com3d');
  if (!calmo && vista === 'inicio') { anima(e, { yaw: p.yaw, k: p.k }, { type: 'spring', stiffness: 46, damping: 12 }); anima(e, { pulo: [3.4, 0, .5, 0, .12, 0] }, { duration: 1.25, delay: .35, times: [0, .42, .6, .78, .89, 1], ease: ['easeIn', 'easeOut', 'easeIn', 'easeOut', 'easeIn'] }); }
  let ult = 0, n = 0, lento = 0, agito = 0, foto = 0, pintou = 0; const vivas = new Set(['inicio', 'escolha', 'opcoes']);
  const laco = t => {
    requestAnimationFrame(laco); const parado = document.hidden || !vivas.has(vista) || (vista === 'inicio' && scrollY > app.offsetHeight) || (calmo && t - ult < 200); if (parado) { ult = 0; return; }
    if (ult && n < 260) { n++; if (t - ult > 32) lento++; if (n === 90 && lento > 50) coz.qualidade(1.25); if (n === 220 && lento > 130) coz.qualidade(.9); } ult = t;
    if (vista === 'inicio' && !calmo && t - agito > 9000) { if (agito) espia(); agito = t; }
    const f = e.ax + e.ay * 3 + e.k + e.yaw * 50 + e.pitch * 70 + e.porta * 11 + e.pulo * 13 + e.treme * 17 + e.cai * 19 + e.frio * 23 + e.px * 29 + e.py * 31 + e.sx * 37 + e.sy * 41 + opcoes.scrollTop, igual = f === foto && ![...coz.dentro.values()].some(v => v.e.a !== 1 || v.saindo); foto = f; if (igual && t - pintou < 30) return; pintou = t; // parada, desenha metade dos quadros e poupa bateria
    const sy = e.sy; if (vista === 'opcoes') e.sy -= opcoes.scrollTop / app.clientHeight; coz.desenha(calmo ? 0 : t); e.sy = sy;
  }; requestAnimationFrame(laco);
  if (matchMedia('(hover: hover)').matches) app.addEventListener('pointermove', a => { if (vista !== 'opcoes') anima(e, { px: a.clientX / innerWidth - .5, py: a.clientY / innerHeight - .5 }, { type: 'spring', stiffness: 60, damping: 16 }); }, { passive: true });
  new ResizeObserver(() => { coz.mede(); Object.assign(e, pose()); coz.desenha(0); }).observe(app);
}
// de vez em quando a porta entreabre sozinha, como quem chama
function espia() { if (!coz || vista !== 'inicio') return; const e = coz.e; anima(e, { porta: [0, .13, .1, 0] }, { duration: 1.5, times: [0, .3, .7, 1], ease: ['easeOut', 'linear', 'easeIn'] }); anima(e, { treme: [.5, 0] }, { duration: .5 }); setTimeout(() => vista === 'inicio' && pula(.5), 1450); }

/* ---------- tocar na geladeira ---------- */
export function aoTocar(abrir) {
  let p0 = null; app.addEventListener('pointerdown', a => { p0 = a.target.closest('button,a,input,form,#chamada,#escolha,#opcoes,#receita,#cozinhar,#leitura') ? null : [a.clientX, a.clientY]; });
  addEventListener('pointerup', a => { if (!p0 || !coz || Math.hypot(a.clientX - p0[0], a.clientY - p0[1]) > 12) { p0 = null; return; } p0 = null; const r = canvas.getBoundingClientRect(), q = coz.toque(a.clientX - r.left, a.clientY - r.top); if (q === 'pinguim') { toque(); pula(1.2); } else if (vista === 'inicio' && q === 'geladeira') abrir(); else if (vista === 'escolha' && q && ING[q]) marca(q, false); });
}
export const recalcula = () => { if (coz) anima(coz.e, pose(), GRAV); };
