// A receita aberta: porções, ingredientes, o que falta e o passo a passo.
import { $, $$, el, ic, anima, depois, calmo, MOLA, PULO, SAI, toque, aviso } from './ui.js';
import { registra, vai, vista, volta } from './nav.js';
import { tem } from './tem.js';
import { le, poeCompras } from './guarda.js';
import { RECEITAS, ING, encaixa, ingredientes, passos, nome, maiuscula } from './motor.js';
import { icone, DESENHO } from './desenhos.js';
import { prato } from './pratos.js';
import { abreLista, manda } from './compras.js';
import { nutre } from './nutri.js';
import { mil } from './diario.js';

export const viagem = { de: null }; const sec = $('#receita'), junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
export const vapor = () => el('span.vapor', { 'aria-hidden': 'true', html: '<svg viewBox="0 0 120 90"><path d="M30 84c-14-14 12-24 0-40s8-24 2-36"/><path d="M60 84c-14-14 12-24 0-40s8-24 2-36"/><path d="M90 84c-14-14 12-24 0-40s8-24 2-36"/></svg>' });
export const acha = id => { const r = RECEITAS.find(x => x.id === id); return r && (encaixa(r, tem, le('semcarne', false)) || encaixa(r, tem, false)); };
const porcoesDe = new Map(); export const porcoes = c => porcoesDe.get(c.r.id) || c.r.por;
const topo_ = $('#topo'), marca_ = $('.marca-topo'); sec.addEventListener('scroll', () => topo_.classList.toggle('cheio', vista === 'receita' && !$('.r-topo', sec)?.matches(':empty') && sec.scrollTop > $('.r-topo', sec).offsetHeight + 40), { passive: true });
// calorias por porção e o botão que põe no diário. O diário só carrega quando alguém toca
export const comi = async (c, b) => { b.disabled = true; const m = await import('./comer.js'); m.comiReceita(c.r.id, nutre(c), () => dispatchEvent(new Event('abre-fit'))); b.replaceChildren(ic('check'), 'Anotado'); anima(b, { scale: [.94, 1] }, PULO); setTimeout(() => { b.disabled = false; b.replaceChildren('Comi isso'); }, 2600); };
export function nutricao(c) { const n = nutre(c), t = Math.max(1, n.p * 4 + n.c * 4 + n.g * 9), b = el('button.bt.menor', { onclick: () => comi(c, b) }, 'Comi isso'), li = (r, g, v, k) => el('li', { style: { '--v': v, '--k': k } }, r, ' ', el('b', {}, `${g} g`), el('i')); return el('div.r-nutri', {}, el('p', {}, el('b', {}, mil(n.k)), 'kcal por porção'), b, el('ul', {}, li('Proteína', n.p, n.p * 4 / t, '#d9352b'), li('Carbo', n.c, n.c * 4 / t, '#e0a01a'), li('Gordura', n.g, n.g * 9 / t, '#3b82b4'))); }
let aberta = null; export const andamento = { id: null, passo: 0 };

export const textoDa = c => `${c.r.n} (${c.r.min} min, ${porcoes(c)} ${porcoes(c) > 1 ? 'porções' : 'porção'}, ${nutre(c).k} kcal cada)\n\n${ingredientes(c, porcoes(c)).filter(x => !x.extra).map(x => '• ' + x.txt + (x.det ? ', ' + x.det : '')).join('\n')}\n\n${passos(c).map((p, i) => `${i + 1}. ${p.t}`).join('\n')}\n\nhttps://oveelhafps-bit.github.io/janta/#r=${c.r.id}`;
function linhas(c) {
  return ingredientes(c, porcoes(c)).map(x => { const f = x.falta && tem.size, ou = f && c.falta.find(y => y.id === x.id)?.ou || []; return el('li', { class: f ? 'nao' : x.basico || x.opcional ? 'calmo' : '' }, el('span.des', { html: DESENHO[x.id] ? icone(x.id) : '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="8" fill="#7f9689"/></svg>' }), el('span.q', {}, el('b', {}, x.txt), x.det && el('small', {}, x.det), ou.length > 0 && el('small', {}, 'serve ' + junta(ou.map(nome)))), f ? el('em', {}, 'falta') : x.opcional && !tem.has(x.id) ? el('em.se', {}, 'se tiver') : ''); });
}
function monta(c) {
  aberta = c; const temAlgo = tem.size > 0, falta = temAlgo ? c.falta.map(f => nome(f.id)) : [], n = el('b', {}, porcoes(c)), rot = el('span', {}, porcoes(c) > 1 ? 'porções' : 'porção'), ul = el('ul.ing', {}, linhas(c));
  const muda = d => { const v = Math.max(1, Math.min(12, porcoes(c) + d)); if (v === porcoes(c)) return; porcoesDe.set(c.r.id, v); toque(8); n.textContent = v; rot.textContent = v > 1 ? 'porções' : 'porção'; anima(n, { y: [d > 0 ? 14 : -14, 0], opacity: [0, 1] }, PULO); ul.replaceChildren(...linhas(c)); anima($$('.q b', ul), { opacity: [.2, 1] }, { duration: .25 }); };
  const poeLista = async (nomes, b) => { const q = poeCompras(nomes.map(x => ({ nome: maiuscula(x) }))); toque(15); b.replaceChildren(ic('check'), 'Está na lista'); anima(b, { scale: [.94, 1] }, PULO); aviso(q ? `${q === 1 ? 'Entrou' : 'Entraram'} na lista de compras.` : 'Já estava na lista.', 'Ver lista', abreLista); };
  const pes = passos(c), retoma = andamento.id === c.r.id && andamento.passo > 0 && andamento.passo < pes.length;
  sec.replaceChildren(
    el('div.r-topo', {}, el('div.r-prato', {}, el('span.pr', { html: prato(c.r.id, c.usa.length ? c.usa : c.escolha) }), vapor())),
    el('article.r-folha', {}, el('h2', { id: 'receita-t', tabIndex: -1 }, c.r.n),
      el('div.r-meta', {}, el('span.min', {}, ic('relogio'), `${c.r.min} min`), el('div.porcoes', { role: 'group', 'aria-label': 'Porções' }, el('button', { 'aria-label': 'Menos uma porção', onclick: () => muda(-1) }, ic('menos')), el('span', { 'aria-live': 'polite' }, n, ' ', rot), el('button', { 'aria-label': 'Mais uma porção', onclick: () => muda(1) }, ic('mais')))),
      nutricao(c), falta.length > 0 && el('div.r-falta', {}, el('p', {}, el('b', {}, `Falta ${junta(falta)}.`)), el('button.bt.menor', { onclick: e => poeLista(falta, e.currentTarget) }, ic('sacola'), 'Pôr na lista')),
      el('h3', {}, 'Ingredientes'), ul, !temAlgo && el('button.bt.menor.vidro', { onclick: e => poeLista([...new Set(ingredientes(c, porcoes(c)).filter(x => ING[x.id] && !x.extra).map(x => nome(x.id)))], e.currentTarget) }, ic('sacola'), 'Pôr tudo na lista de compras'),
      el('h3', {}, 'Como fazer'), el('ol.passos-r', {}, pes.map(p => el('li', {}, p.t, p.m > 0 && el('span.min', {}, ic('relogio'), `${p.m} min`)))), c.r.dica && el('p.dica', {}, c.r.dica), el('button.link', { onclick: () => manda(textoDa(c), c.r.n) }, 'Mandar a receita pra alguém')),
    el('div.r-pe', {}, el('button.bt', { id: 'comecar', onclick: () => vai('cozinhar', { id: c.r.id }) }, retoma ? `Continuar do passo ${andamento.passo + 1}` : 'Começar a cozinhar')));
}
registra('receita', {
  esconde() { sec.hidden = true; sec.replaceChildren(); topo_.classList.remove('cheio'); marca_.textContent = 'Janta'; },
  entra({ id }, de) {
    const c = acha(id); if (!c) return volta(); if (de === 'cozinhar' && aberta?.r.id === id && !sec.hidden) { monta(c); return; } monta(c); marca_.textContent = c.r.n; topo_.classList.remove('cheio'); sec.hidden = false; sec.scrollTop = 0; const topo = $('.r-topo', sec), fol = $('.r-folha', sec), pe = $('.r-pe', sec), pr = $('.r-prato', sec), o = viagem.de; viagem.de = null;
    anima(sec, { opacity: 1 }, { duration: 0 }); if (calmo) { $('#receita-t').focus({ preventScroll: true }); return; }
    anima(topo, { opacity: [0, 1] }, { duration: .28 }); anima(fol, { y: [innerHeight * .8, 0] }, { type: 'spring', stiffness: 190, damping: 26 }); anima(pe, { y: [130, 0] }, { ...MOLA, delay: .35 });
    if (o) { const r = $('.pr svg', pr).getBoundingClientRect(); anima(pr, { x: [o.x + o.w / 2 - r.left - r.width / 2, 0], y: [o.y + o.h / 2 - r.top - r.height / 2, 0], scale: [o.h / r.height, 1], rotate: [-8, 0] }, { type: 'spring', stiffness: 170, damping: 20 }); } else anima(pr, { scale: [.5, 1], rotate: [-40, 0] }, { type: 'spring', stiffness: 170, damping: 16 });
    anima($$('.pi', pr), { opacity: [0, 1] }, { duration: .25, delay: i => .12 + i * .06 }); anima($$('.ing li', sec), { opacity: [0, 1], x: [-22, 0] }, { ...MOLA, delay: i => .22 + Math.min(i, 9) * .035 }); $('#receita-t').focus({ preventScroll: true });
  },
  sai(para) { if (para === 'cozinhar') return; topo_.classList.remove('cheio'); marca_.textContent = 'Janta'; anima($('.r-pe', sec), { y: 130 }, SAI); anima($('.r-topo', sec), { opacity: 0 }, { duration: .25 }); depois(anima($('.r-folha', sec), { y: innerHeight }, { duration: .26, ease: [.4, 0, 1, 1] }), () => { if (vista !== 'receita') { sec.hidden = true; sec.replaceChildren(); } }); },
});
