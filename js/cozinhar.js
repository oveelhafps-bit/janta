// Modo cozinhar: um passo por vez, cronômetro, tela acesa e leitura em voz alta.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI, toque, aviso } from './ui.js';
import { registra, vista, volta, comeco } from './nav.js';
import { le, poe, poeCompras } from './guarda.js';
import { marca, tem } from './tem.js';
import { passos, nome, maiuscula, leIngredientes, ING } from './motor.js';
import { icone, DESENHO } from './desenhos.js';
import { prato, roteiro, noFogo } from './pratos.js';
import { acha, andamento, vapor, comi } from './receita.js';
import { nutre } from './nutri.js';

const sec = $('#cozinhar'); let c = null, P = [], i = 0, tic = 0, ler = le('ler', false), trava = null, som = null, T = new Map(), plano = []; // T: passo → { total, resta, fim }
const doisD = n => String(n).padStart(2, '0'), mmss = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${doisD(s % 60)}`; };

/* tela acesa */
async function acorda() { try { trava = await navigator.wakeLock?.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (vista === 'cozinhar' && !document.hidden) acorda(); });
/* voz */
const vozPt = () => speechSynthesis.getVoices().find(v => /^pt[-_]BR/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^pt/i.test(v.lang));
function fala(t) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = .96; const v = vozPt(); if (v) u.voice = v; speechSynthesis.speak(u); }
const leiaPasso = () => { if (ler && P[i]) fala(P[i].t + (P[i].m ? ` Cronômetro de ${P[i].m} ${P[i].m > 1 ? 'minutos' : 'minuto'}.` : '')); };
/* campainha */
function ligaSom() { try { som ||= new (window.AudioContext || window.webkitAudioContext)(); som.resume?.(); } catch {} }
function toca() { if (!som) return; const t = som.currentTime + .02; for (const [d, f] of [[0, 880], [.16, 1175], [.32, 880], [.48, 1175]]) { const o = som.createOscillator(), g = som.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.5, t + d + .015); g.gain.exponentialRampToValueAtTime(.001, t + d + .5); o.connect(g).connect(som.destination); o.start(t + d); o.stop(t + d + .55); } }
let alarme = 0; function toqueAlarme(k) { clearInterval(alarme); let n = 0; const bip = () => { toca(); toque([220, 90, 220, 90, 400]); if (++n > 9) clearInterval(alarme); }; bip(); alarme = setInterval(bip, 2600); const a = P[k]; if (ler) fala(`Deu o tempo do passo ${k + 1}.`); aviso(`Deu o tempo do passo ${k + 1}.`, 'Desligar', () => clearInterval(alarme)); if (a && vista === 'cozinhar') { const r = $('.anel', sec); if (r && k === i) anima(r, { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }, { duration: .5, repeat: 3 }); } }

const resta = t => t.fim ? (t.fim - Date.now()) / 1000 : t.resta;
function bate() { let vivo = false; for (const [k, t] of T) if (t.fim) { if (resta(t) <= 0) { t.fim = 0; t.resta = 0; t.pronto = true; toqueAlarme(k); } else vivo = true; } pintaRelogio(); if (!vivo) { clearInterval(tic); tic = 0; } }
const roda = () => { if (!tic) tic = setInterval(bate, 200); };
function aperta() {
  ligaSom(); clearInterval(alarme); const t = T.get(i) || T.set(i, { total: P[i].m * 60, resta: P[i].m * 60, fim: 0 }).get(i); toque(16);
  if (t.fim) { t.resta = resta(t); t.fim = 0; } else { if (t.resta <= 0) { t.resta = t.total = P[i].m * 60; t.pronto = false; } t.fim = Date.now() + t.resta * 1000; roda(); } anima($('.anel', sec), { scale: [.93, 1] }, PULO); pintaRelogio();
}
const maisUm = () => { const t = T.get(i) || T.set(i, { total: P[i].m * 60, resta: P[i].m * 60, fim: 0 }).get(i); clearInterval(alarme); t.total += 60; if (t.fim) t.fim += 60000; else t.resta += 60; if (t.pronto) { t.pronto = false; t.total = 60; t.resta = 60; t.fim = Date.now() + 60000; roda(); } toque(8); pintaRelogio(); };
function pintaRelogio() {
  const a = $('.anel', sec); if (a && P[i]?.m) { const t = T.get(i), r = t ? resta(t) : P[i].m * 60, tot = t ? t.total : r; $('b', a).textContent = mmss(r); $('small', a).textContent = t?.pronto ? 'Deu o tempo' : t?.fim ? 'Pausar' : t && r < tot ? 'Continuar' : 'Começar'; $('.anda', a).style.strokeDashoffset = 1 - Math.max(0, r / tot); a.classList.toggle('on', !!t?.fim); a.classList.toggle('fim', !!t?.pronto); }
  const outros = [...T].filter(([k, t]) => k !== i && (t.fim || t.pronto)), cx = $('.correndo', sec); if (cx) { while (cx.children.length > outros.length) cx.lastChild.remove(); outros.forEach(([k, t], n) => { let b = cx.children[n]; if (!b) { b = el('button', {}); cx.append(b); anima(b, { scale: [0, 1] }, PULO); } b.textContent = `Passo ${k + 1}: ${t.pronto ? 'pronto' : mmss(resta(t))}`; b.onclick = () => vaiPasso(k); b.classList.toggle('fim', !!t.pronto); }); }
}
/* telas */
// de cada passo, os ingredientes citados: eles caem na vasilha certa, e o que já entrou continua lá
const IRMAO = { arrozp: 'arroz', arroz: 'arrozp', carne: 'moida', queijo: 'parmesao', farofa: 'trigo', trigo: 'farofa', pao: 'paoforma', macarrao: 'lamen' }, SO_AVISO = /(?:Ficam|Maionese em|Folha|Não ponha)[^.]*\./g;
const deste = t => { const u = new Set([...c.usa, ...c.escolha, ...c.r.ing.map(x => x[2])]); return [...new Set(leIngredientes(t.replace(SO_AVISO, '')).map(x => !u.has(x) && u.has(IRMAO[x]) ? IRMAO[x] : x))].filter(x => u.has(x) && DESENHO[x]).slice(0, 7); };
function corpoPasso(k) {
  const p = P[k]; if (p) { const q = plano[k], cai = q.novos.slice(0, 4), on = q.fim ? q.quente ? 'fogo' : 'mesa' : q.onde; return el('div.passo', {}, el('div.fogao', { 'aria-hidden': 'true', 'data-onde': on }, el('span.pr', { html: noFogo(q) }), (q.quente > 0 || q.fim || on === 'forno') && vapor(), cai.map((id, n) => el('span.cai', { html: icone(id), style: { left: `calc(50% + ${(n - (cai.length - 1) / 2) * 62}px)` } }))), el('p.texto', { class: p.t.length > 120 ? 'longo' : '' }, p.t), p.m > 0 && el('div.cron', {}, el('button.anel', { onclick: aperta }, el('span', { html: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="anda" cx="60" cy="60" r="54" pathLength="1"/></svg>' }), el('span.so-leitor', {}, 'Cronômetro: '), el('b', {}, mmss(p.m * 60)), ' ', el('small', {}, 'Começar')), el('button.mais1', { onclick: maisUm }, 'Mais 1 min'))); }
  const usados = [...new Set([...c.usa, ...c.escolha])].filter(x => ING[x] && tem.has(x));
  return el('div.passo.mesa', {}, el('div.r-prato', {}, el('span.pr', { html: prato(c.r.id, c.usa.length ? c.usa : c.escolha) }), vapor()), el('button.bt.menor.comi', { onclick: e => comi(c, e.currentTarget) }, `Comi isso: ${nutre(c).k} kcal`), usados.length > 0 && el('div.acabou', {}, el('p', {}, 'Acabou alguma coisa? Toque e ela vai pra lista de compras.'), el('div.fichas', {}, usados.map(id => { const b = el('button.item.curto', { 'aria-pressed': 'false', onclick: () => { if (b.getAttribute('aria-pressed') === 'true') return; b.setAttribute('aria-pressed', 'true'); marca(id, false); poeCompras([{ nome: maiuscula(nome(id)) }]); toque(12); anima(b, { scale: [.9, 1] }, PULO); } }, el('span.des', { html: icone(id) }), el('span.nm', {}, maiuscula(nome(id))), el('span.ok', {}, ic('check'))); return b; }))));
}
// os ingredientes caem do alto e viram pedaço dentro da panela
function enche(novo) {
  const C = $$('.cai', novo), pr = $('.fogao .pr', novo); if (!pr) return; const cam = $$('.pi', pr).at(-1), fim = .34 + C.length * .13;
  if (!C.length) return; anima(cam, { opacity: 0 }, { duration: 0 });
  C.forEach((s, n) => anima(s, { y: [-190, 6], x: ['-50%', '-50%'], rotate: [n % 2 ? 40 : -40, n % 2 ? -20 : 20], scale: [1, .62], opacity: [1, 1, 0] }, { duration: .42, delay: .12 + n * .13, ease: [.5, 0, .9, .6], opacity: { times: [0, .9, 1], duration: .42, delay: .12 + n * .13 } }));
  setTimeout(() => { anima(cam, { opacity: [0, 1] }, { duration: .14 }); anima(pr, { y: [0, 9, -5, 0], rotate: [0, -3, 2, 0] }, { duration: .4 }); toque(14); }, fim * 1000);
}
let trocando = 0;
async function vaiPasso(k, sem) {
  k = Math.max(0, Math.min(P.length, k)); if (k === i && !sem) return; const d = Math.sign(k - i) || 1, v = ++trocando, palco = $('.palco', sec), velho = $('.passo', palco); i = k; andamento.passo = k; clearInterval(alarme); toque(9); const fim = k === P.length;
  $('#cozinhar-t').textContent = fim ? 'Tá na mesa.' : `Passo ${k + 1} de ${P.length}`; sec.classList.toggle('acabou-tudo', fim); $$('.trilho i', sec).forEach((x, n) => anima(x, { scaleX: n < k || fim ? 1 : n === k ? .5 : 0 }, { type: 'spring', stiffness: 220, damping: 28 }));
  const bv = $('#passo-volta'), bf = $('#passo-vai'); bv.disabled = k === 0; bf.replaceChildren(fim ? 'Fechar' : k === P.length - 1 ? 'Pronto, terminei' : 'Próximo passo');
  if (velho && !calmo) { anima(velho, { x: -d * 90, opacity: 0 }, { duration: .14, ease: 'easeIn' }); await espera(130); if (v !== trocando) return; } const novo = corpoPasso(k); palco.replaceChildren(novo); palco.scrollTop = 0; pintaRelogio();
  if (!calmo) { anima(novo, { x: [d * 130, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 260, damping: 26 }); enche(novo); if (fim) { anima($('.pr', novo), { scale: [.3, 1], rotate: [-120, 0] }, { type: 'spring', stiffness: 120, damping: 13 }); anima($$('.pi', novo), { opacity: [0, 1] }, { duration: .2, delay: n => .3 + n * .08 }); anima($$('.item', novo), { opacity: [0, 1], y: [30, 0] }, { ...MOLA, delay: n => .35 + n * .05 }); toque([30, 60, 30, 60, 80]); } }
  if (fim) { if (ler) fala('Tá na mesa. Bom apetite.'); andamento.id = null; T = new Map(); clearInterval(tic); tic = 0; pintaRelogio(); } else leiaPasso();
}
function monta() {
  const temFala = 'speechSynthesis' in window, bl = temFala && el('button.ler', { 'aria-pressed': ler, onclick: () => { ler = !ler; poe('ler', ler); bl.setAttribute('aria-pressed', ler); ler ? leiaPasso() : speechSynthesis.cancel(); toque(10); anima(bl, { scale: [.94, 1] }, PULO); } }, el('span.icn', { html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/></svg>' }), 'Ler pra mim');
  sec.replaceChildren(el('div.c-topo', {}, el('button.x', { 'aria-label': 'Voltar pra receita', onclick: volta }, ic('volta')), el('h2', { id: 'cozinhar-t', tabIndex: -1, 'aria-live': 'polite' }), bl || ''), el('div.trilho', { 'aria-hidden': 'true' }, P.map(() => el('span', {}, el('i')))), el('div.correndo'), el('div.palco'), el('div.c-pe', {}, el('button.bt.vidro', { id: 'passo-volta', 'aria-label': 'Passo anterior', onclick: () => vaiPasso(i - 1) }, ic('volta')), el('button.bt', { id: 'passo-vai', onclick: () => i >= P.length ? comeco() : vaiPasso(i + 1) })));
  const palco = $('.palco', sec); let x0 = null, y0 = 0; palco.onpointerdown = e => { if (e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; }; palco.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) vaiPasso(i + (dx < 0 ? 1 : -1)); }; palco.onpointercancel = () => { x0 = null; };
}
addEventListener('keydown', e => { if (vista !== 'cozinhar' || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') vaiPasso(i + 1); else if (e.key === 'ArrowLeft') vaiPasso(i - 1); });
registra('cozinhar', {
  entra({ id }) {
    c = acha(id); if (!c) return volta(); P = passos(c); plano = roteiro(c.r.id, P.map(p => p.t), P.map(p => deste(p.t)), c.usa.length ? c.usa : c.escolha, P.map(p => p.m), c.escolha); if (andamento.id !== id) { andamento.id = id; andamento.passo = 0; T = new Map(); clearInterval(tic); tic = 0; } i = Math.min(andamento.passo, P.length - 1); monta(); sec.hidden = false; anima(sec, { opacity: 1, y: calmo ? 0 : [innerHeight, 0] }, { type: 'spring', stiffness: 210, damping: 28 }); vaiPasso(i, true); acorda(); $('#cozinhar-t').focus({ preventScroll: true });
  },
  sai() { trocando++; clearInterval(alarme); if ('speechSynthesis' in window) speechSynthesis.cancel(); trava?.release?.().catch(() => {}); trava = null; depois(anima(sec, { y: innerHeight }, { duration: .26, ease: [.4, 0, 1, 1] }), () => { if (vista !== 'cozinhar') { sec.hidden = true; sec.replaceChildren(); } }); },
});
