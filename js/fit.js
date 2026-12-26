// Meu dia: o prato que vai enchendo, os potes, as refeições, a água, o treino e a semana.
import { $, $$, el, ic, anima, depois, calmo, espera, stagger, MOLA, PULO, SAI, toque, aviso, folha } from './ui.js';
import { registra, vai, vista } from './nav.js';
import * as D from './diario.js';
import { RECEITAS, encaixa } from './motor.js';
import { nutre, ehFit } from './nutri.js';
import { pratoImg } from './pratos.js';
import { abreComer, abreItem, figura } from './comer.js';
import { abreCorpo } from './corpo.js';
import { TREINOS, abreTreino, abreFora, gastoDe } from './treino.js';
import { boneco } from './boneco.js';
import { viagem } from './receita.js';

const sec = $('#fit'), marca = $('.marca-topo'); let dia = D.hoje(), bon = null; const visto = { k: 0, p: 0, c: 0, g: 0, a: 0 };
const g1 = v => Math.round(v), sobe = (n, v, faz) => { const de = visto[n]; visto[n] = v; if (calmo || de === v) return faz(v); anima(de, v, { duration: .7, ease: [.2, .8, .3, 1], onUpdate: faz }); };

/* ---------- o prato ---------- */
const NS = 'http://www.w3.org/2000/svg', DISCO = '<svg viewBox="-160 -160 320 320" aria-hidden="true"><circle class="trilha" r="148"/><circle class="volta" r="148" pathLength="1" transform="rotate(-90)"/><circle class="passa" r="148" pathLength="1" transform="rotate(-90)"/><circle cy="7" r="131" fill="#0b1f1833"/><circle r="131" fill="#fff"/><circle r="126" fill="none" stroke="#2b5fa0" stroke-width="5"/><circle r="84" fill="#e3e9ea"/><circle r="82" cy="1.500" fill="#fafcfc"/></svg>';
export const discoVazio = () => el('div.f-prato', {}, el('span', { html: DISCO }), el('div.f-coisas', { 'aria-hidden': 'true' }), el('div.f-num'));
// as comidas do dia se arrumam na borda do prato, na ordem em que entraram
export function arruma(p, itens, cai) {
  const cx = $('.f-coisas', p), L = itens.slice(-14), n = Math.max(8, L.length); const velhos = new Map([...cx.children].map(e => [e.dataset.i, e]));
  cx.replaceChildren(...L.map((x, i) => { const a = i / n * 6.2832 - 1.5708, e = velhos.get(x.i) || el('span.f-coisa', { 'data-i': x.i }, figura(x.f)); e.style.left = 50 + Math.cos(a) * 33.4 + '%'; e.style.top = 50 + Math.sin(a) * 33.4 + '%'; if (cai && !velhos.has(x.i) && !calmo) { anima(e, { y: [-260, 0], rotate: [i % 2 ? 120 : -120, 0], scale: [1.7, 1] }, { type: 'spring', stiffness: 190, damping: 15, delay: Math.min(6, [...L].filter(y => !velhos.has(y.i)).indexOf(x)) * .09 }); } return e; }));
}
export function gira(p, v, meta, ja) { const f = meta ? v / meta : 0, a = $('.volta', p), b = $('.passa', p), poe = (e, x) => { e.style.opacity = x > .004 ? 1 : 0; e.style.strokeDashoffset = 1 - Math.min(1, x); }; const de = p._f || 0; p._f = f; if (calmo || ja) { poe(a, f); poe(b, f - 1); return; } anima(de, f, { type: 'spring', stiffness: 60, damping: 15, onUpdate: x => { poe(a, x); poe(b, x - 1); } }); }

/* ---------- os potes ---------- */
const ONDA = 'M-32 3q8-5 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0V90H-32z'; let np = 0;
function pote(nome, chave, cor, cor2) {
  const id = 'po' + np++, e = el('div.f-pote', { 'data-p': chave }, el('span', { html: `<svg viewBox="0 0 64 84" aria-hidden="true"><clipPath id="${id}"><path d="M8 18h48c3 3 4 6 4 10v44c0 6-4 9-9 9H13c-5 0-9-3-9-9V28c0-4 1-7 4-10z"/></clipPath><path d="M8 18h48c3 3 4 6 4 10v44c0 6-4 9-9 9H13c-5 0-9-3-9-9V28c0-4 1-7 4-10z" fill="#e6f0ee"/><g clip-path="url(#${id})"><g class="nivel"><path class="onda atras" d="${ONDA}" fill="${cor2}"/><path class="onda" d="${ONDA}" fill="${cor}"/></g></g><path d="M12 30v34" stroke="#ffffffb3" stroke-width="4" stroke-linecap="round"/><path d="M8 5h48q4 0 4 4v6q0 4-4 4H8q-4 0-4-4V9q0-4 4-4z" fill="#d9a24a"/><path d="M8 5h48q4 0 4 4v2H4V9q0-4 4-4z" fill="#f0c67c"/></svg>` }), el('p', {}, nome), el('b'), el('small'));
  e.poe = (v, m) => { const f = m ? Math.min(1.04, v / m) : Math.min(1, v / ({ p: 120, c: 260, g: 75 })[chave]), y = f ? 80 - f * 58 : 92, n = $('.nivel', e); if (calmo) n.style.transform = `translateY(${y}px)`; else anima(n, { y }, { type: 'spring', stiffness: 60, damping: 11 }); sobe(chave, g1(v), x => { $('b', e).textContent = `${g1(x)} g`; }); $('small', e).textContent = m ? `de ${m}` : 'hoje'; };
  $('.nivel', e).style.transform = 'translateY(92px)'; return e;
}

/* ---------- a água, no filtro de barro ---------- */
const FILTRO = '<svg viewBox="0 0 230 206" aria-hidden="true"><ellipse cx="112" cy="200" rx="104" ry="5" fill="#0b1f1826"/><path d="M12 164h92v9H12z" fill="#a5672c"/><path d="M12 164h92v4H12z" fill="#cf9354"/><path d="M20 173h9l-3 27h-8zM87 173h9l2 27h-8z" fill="#8a5626"/><path d="M36 14q22-10 44 0l2 9H34z" fill="#b4582c"/><ellipse cx="58" cy="8" rx="7" ry="5" fill="#cf7444"/><path d="M28 22h60l3 7H25z" fill="#cf7444"/><path d="M27 29h62c5 20 4 40-2 55H29c-6-15-7-35-2-55z" fill="#c9683a"/><path d="M70 29h19c5 20 4 40-2 55H68c7-18 7-38 2-55z" fill="#a34c25"/><path d="M24 84h68v8H24z" fill="#8f4220"/><path d="M27 92h62c6 24 5 52-3 72H30c-8-20-9-48-3-72z" fill="#c9683a"/><path d="M70 92h19c6 24 5 52-3 72H67c8-24 9-50 3-72z" fill="#a34c25"/><path d="M33 40c-2 12-1 24 1 34M33 104c-3 16-2 32 1 46" stroke="#eb9a6c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M25.500 46q32 7 65 0M24.500 118q34 7 67 0" stroke="#eb9a6c" stroke-width="2.500" fill="none" opacity=".7"/><path d="M88 130h30q9 0 9 9v7h-10v-5H88z" fill="#e9eeeb"/><path d="M88 137h28v4H88z" fill="#c2cfc8"/><path class="torn" d="M101 118h8v13h-8z" fill="#2b5fa0"/><rect class="torn" x="96" y="113" width="18" height="8" rx="4" fill="#3d7cc4"/><path class="fio" d="M122 147V196" stroke="#6fb7e0" stroke-width="6" stroke-linecap="round" pathLength="1"/><clipPath id="jarra"><path d="M112 110h86l-8 82q-35 9-70 0z"/></clipPath><path d="M195 124c26-6 30 46-3 46" fill="none" stroke="#c9dde3" stroke-width="9" stroke-linecap="round"/><path d="M112 110h86l-8 82q-35 9-70 0z" fill="#e3f0f3cc"/><g clip-path="url(#jarra)"><g class="nivel"><path class="onda larga atras" d="M80 3q12-6 24 0t24 0 24 0 24 0 24 0 24 0V110H80z" fill="#3b8fc4"/><path class="onda larga" d="M80 3q12-6 24 0t24 0 24 0 24 0 24 0 24 0V110H80z" fill="#6fb7e0"/></g></g><g class="marcas"></g><path d="M121 122l5 58" stroke="#ffffffb0" stroke-width="4.500" stroke-linecap="round"/><path d="M106 108h90l4 5h-90z" fill="#fff"/></svg>';
function agua() {
  const n = el('b'), de = el('small'), cena = el('div.f-filtro', { html: FILTRO }), menos = el('button.x', { 'aria-label': 'Tirar um copo de água', onclick: () => { if (D.dia(dia).agua) { D.poeAgua(dia, -250); toque(8); pinta(); } } }, ic('menos')), mais = el('button.bt', { onclick: () => bebe() }, 'Mais um copo'); let vez = 0;
  const e = el('section.f-agua', { 'aria-labelledby': 'f-agua-t' }, el('div', {}, el('h3', { id: 'f-agua-t' }, 'Água'), n, de), cena, el('div.f-manda', {}, menos, mais)), nivel = $('.nivel', cena), fio = $('.fio', cena); fio.style.strokeDasharray = '1 1'; fio.style.strokeDashoffset = 1; nivel.style.transform = 'translateY(200px)';
  e.poe = () => { const ml = D.dia(dia).agua, m = D.meta()?.agua, f = Math.min(1, ml / (m || 2000)), y = 194 - f * 78; if (calmo) nivel.style.transform = `translateY(${y}px)`; else anima(nivel, { y }, { type: 'spring', stiffness: 50, damping: 12 }); sobe('a', ml, v => { n.textContent = D.litros(Math.round(v / 50) * 50); }); de.textContent = m ? ml >= m ? 'Deu a água de hoje.' : `de ${D.litros(m)}` : ml ? `${Math.round(ml / 250)} ${ml > 300 ? 'copos' : 'copo'} hoje` : 'Cada copo tem 250 ml'; menos.disabled = !ml; };
  async function bebe() { const v = ++vez; toque([10, 60, 10]); D.poeAgua(dia, 250); if (!calmo) { anima($$(".torn", cena), { y: [0, 5, 5, 0] }, { duration: .8 }); fio.style.opacity = 1; fio.style.strokeDasharray = '1 1'; anima(fio, { strokeDashoffset: [1, 0] }, { duration: .16, ease: 'easeIn' }); await espera(180); } e.poe(); if (calmo) return; await espera(520); if (v === vez) anima(fio, { strokeDashoffset: [0, -1] }, { duration: .2, ease: 'easeIn' }); }
  return e;
}

/* ---------- refeições ---------- */
function refeicao([id, nome], itens) {
  const L = itens.filter(x => x.m === id), t = D.soma(L);
  return el('section.f-ref', { 'data-m': id }, el('div', {}, el('h4', {}, nome), t.k > 0 && el('span', {}, `${D.mil(t.k)} kcal`), el('button', { 'aria-label': `Pôr comida: ${nome}`, onclick: () => comer(id) }, ic('mais'))), L.length > 0 && el('ul', {}, L.map(x => el('li', { 'data-i': x.i }, el('button', { onclick: () => abreItem(dia, x, pinta) }, figura(x.f), el('span.tx', {}, el('b', {}, x.n), el('small', {}, x.d)), el('em', {}, D.mil(x.k)))))));
}
const comer = (m, falando) => abreComer({ dia, m: m || (dia === D.hoje() ? D.refeicaoDeAgora() : 'almoco'), falando, aoPor: () => pinta(true) });

/* ---------- receitas leves ---------- */
const encaixada = r => encaixa(r, new Set(r.precisa.flat().concat(r.combina)), false), simples = r => encaixa(r, new Set(), false); let FIT = null; const fits = () => FIT ||= RECEITAS.map(r => [r, simples(r)]).filter(([, c]) => ehFit(c)).map(([r, c]) => ({ r, n: nutre(c) }));
const foto = r => { const c = encaixada(r); return pratoImg(r.id, c.escolha.concat(c.extras)); }, abreR = (id, e) => { const i = $('img', e)?.getBoundingClientRect(); if (i) viagem.de = { x: i.left, y: i.top, w: i.width, h: i.height }; vai('receita', { id }); };
const cartaR = ({ r, n }) => el('button.prato-m', { onclick: e => abreR(r.id, e.currentTarget) }, el('span.pr', {}, el('img', { src: foto(r), alt: '', width: 112, height: 112 })), el('b', {}, r.n), el('span.f-kc', {}, `${n.k} kcal`), el('span.f-pt', {}, `${n.p} g de proteína`));
export function abreReceitas() {
  const F = [['Tudo', () => true], ['Almoço e janta', x => !x.r.quando], ['Café e lanche', x => x.r.quando === 'lanche' || x.r.id === 'crepioca' || x.r.id === 'panquecabanana'], ['Até 20 min', x => x.r.min <= 20], ['Mais proteína', x => x.n.p >= 30], ['Até 300 kcal', x => x.n.k <= 300], ['Sem carne', x => !!encaixa(x.r, new Set(), true)]]; let q = F[0]; const ul = el('ul.f-lista'), fs = el('div.t-chips', { role: 'radiogroup', 'aria-label': 'Filtrar' }, F.map(x => el('button', { type: 'button', role: 'radio', 'aria-checked': x === q, onclick: e => { q = x; toque(8); $$('button', fs).forEach(b => b.setAttribute('aria-checked', b === e.currentTarget)); pinta2(); } }, x[0])));
  const f = folha('Receitas leves', fs, ul); const pinta2 = () => { ul.replaceChildren(...fits().filter(q[1]).map(({ r, n }) => el('li', {}, el('button', { onclick: () => { f.fecha(); vai('receita', { id: r.id }); } }, el('span.pr', {}, el('img', { src: foto(r), alt: '', loading: 'lazy', width: 64, height: 64 })), el('span.tx', {}, el('b', {}, r.n), el('small', {}, `${r.min} min, ${n.p} g de proteína`)), el('em', {}, `${n.k}`, el('i', {}, 'kcal')))))); if (!calmo) anima([...ul.children].slice(0, 9), { opacity: [0, 1], x: [30, 0] }, { ...MOLA, delay: stagger(.03) }); }; pinta2(); return f;
}

/* ---------- treino e semana ---------- */
function treino() {
  const t = D.dia(dia).treino, tot = t.reduce((a, x) => a + x.k, 0); bon ||= boneco(TREINOS[1].ex[[1, 0, 3, 2][data() % 4]]);
  return el('section.f-treino', { 'aria-labelledby': 'f-treino-t' }, el('div.f-palco', {}, bon.svg, el('div', {}, el('h3', { id: 'f-treino-t' }, 'Treino'), el('p', {}, t.length ? `Já foram umas ${D.mil(tot)} kcal hoje.` : 'Em casa e sem aparelho. O boneco mostra, o relógio conta.'))),
    el('div.f-treinos', {}, TREINOS.map(x => el('button', { onclick: () => abreTreino(x.id) }, el('b', {}, x.n), el('small', {}, `${x.min} min, ${x.tom}`), el('em', {}, `${gastoDe(x)} kcal`)))), t.length > 0 && el('ul.f-feitos', {}, t.map(x => el('li', {}, ic('check'), el('span', {}, el('b', {}, x.n), ` ${x.min} min, ${x.k} kcal`), el('button', { 'aria-label': `Tirar ${x.n}`, onclick: () => { D.tiraTreino(dia, x.i); pinta(); aviso(`${x.n} saiu.`, 'Desfazer', () => { D.poeTreino(dia, { n: x.n, min: x.min, k: x.k }); pinta(); }); } }, ic('x'))))), el('button.link', { onclick: () => abreFora(dia, pinta) }, 'Fiz outro treino'));
}
const data = () => D.data(dia).getDate();
function semana() {
  const h = D.hoje(), m = D.meta()?.k, dias = Array.from({ length: 7 }, (_, i) => D.maisDias(h, i - 6)), S = dias.map(d => D.soma(D.dia(d).itens).k), com = S.filter(Boolean), topo = Math.max(m ? m * 1.25 : 0, ...S, 1500), nd = d => D.data(d).toLocaleDateString('pt-BR', { weekday: 'long' });
  return el('section.f-semana', { 'aria-labelledby': 'f-sem-t' }, el('h3', { id: 'f-sem-t' }, 'Últimos sete dias'), el('div.f-barras', { style: { '--m': m ? m / topo : 0 }, class: m ? 'com' : '' }, dias.map((d, i) => { const b = el('i', { style: { height: S[i] / topo * 100 + '%' } }); return el('button', { 'aria-pressed': d === dia, onclick: () => { toque(8); vaiDia(d); sec.scrollTo({ top: 0, behavior: calmo ? 'instant' : 'smooth' }); } }, el('span', {}, b), el('small', {}, d === h ? 'hoje' : nd(d).slice(0, 3)), el('span.so-leitor', {}, `${D.mil(S[i])} kcal`)); })), el('p', {}, com.length > 1 ? `Média de ${D.mil(com.reduce((a, b) => a + b, 0) / com.length)} kcal nos dias anotados.` : 'Toque em um dia pra ver o que entrou.'));
}

/* ---------- a tela ---------- */
let prato = null, potes = [], ag = null;
const rotulo = d => { const h = D.hoje(); return d === h ? 'Hoje' : d === D.maisDias(h, -1) ? 'Ontem' : D.data(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }); };
function monta() {
  semana.vista = false; Object.assign(visto, { k: 0, p: 0, c: 0, g: 0, a: 0 }); bon?.para(); bon = null; prato = discoVazio(); prato._f = 0; potes = [pote('Proteína', 'p', '#e2493a', '#a8231c'), pote('Carboidrato', 'c', '#ffb92e', '#d98f12'), pote('Gordura', 'g', '#5a9ac6', '#2f6f9e')]; ag = agua();
  sec.replaceChildren(el('div.f-topo', {}, el('div.f-dia', {}, el('button.x', { id: 'f-antes', 'aria-label': 'Dia anterior', onclick: () => vaiDia(D.maisDias(dia, -1)) }, ic('volta')), el('h2', { id: 'fit-t', tabIndex: -1, 'aria-live': 'polite' }), el('button.x', { id: 'f-depois', 'aria-label': 'Próximo dia', onclick: () => vaiDia(D.maisDias(dia, 1)) }, ic('vai')), el('button.f-meta', { onclick: () => abreCorpo(() => pinta()) })), prato, el('div.f-cta', {}, el('button.bt.tomate', { onclick: () => comer() }, ic('mais'), 'Pôr comida'), el('button.quad', { 'aria-label': 'Falar o que comi', onclick: () => comer(null, true) }, ic('mic')))),
    el('article.f-folha', {}, el('div.f-potes', {}, potes), el('div.f-convite'), el('div.f-refs'), ag, el('div.f-tr'), el('section.f-leves', { 'aria-labelledby': 'f-lev-t' }, el('div', {}, el('h3', { id: 'f-lev-t' }, 'Receitas leves'), el('button.link', { onclick: abreReceitas }, `Ver as ${fits().length}`)), el('div.f-fila', { tabindex: 0, role: 'group', 'aria-label': 'Receitas leves' }, daHora().map(cartaR))), el('div.f-se'), el('p.f-nota', {}, 'Tudo aqui é estimativa. Os valores vêm da tabela de alimentos da Unicamp (TACO) e de rótulos comuns, e mudam com a marca e o tamanho da porção. Não substitui nutricionista nem médico.')));
}
// começa pelas que combinam com a hora
const daHora = () => { const m = D.refeicaoDeAgora(), lan = m === 'cafe' || m === 'lanche', s = new Date().getDate(); return fits().filter(x => (x.r.quando === 'lanche') === lan && x.r.fit).sort((a, b) => (a.r.id.charCodeAt(1) * 7 + s) % 11 - (b.r.id.charCodeAt(1) * 7 + s) % 11).slice(0, 10); };
function pinta(cai) {
  const x = D.dia(dia), t = D.soma(x.itens), m = D.meta(), k = m?.k, h = dia === D.hoje(); $('#fit-t').textContent = rotulo(dia); $('#f-depois').disabled = h; $('.f-meta', sec).replaceChildren(el('span', {}, m ? 'Meta' : 'Pôr meta'));
  arruma(prato, x.itens, cai === true); gira(prato, t.k, k); const num = $('.f-num', prato); if (!num.firstChild) num.append(el('b'), el('span'), el('small')); sobe('k', t.k, v => { $('b', num).textContent = D.mil(v); }); $('span', num).textContent = k ? `de ${D.mil(k)} kcal` : 'kcal'; const f = k - t.k; $('small', num).textContent = !k ? h ? 'até agora' : 'no dia' : !t.k ? 'Prato limpo' : f > 60 ? `Cabem mais ${D.mil(Math.round(f / 10) * 10)}` : f > -120 ? 'Na medida' : `Passou ${D.mil(-f)}`;
  prato.setAttribute('role', 'img'); prato.setAttribute('aria-label', `${D.mil(t.k)} calorias${k ? ` de ${D.mil(k)}` : ''}`); potes.forEach(p => p.poe(t[p.dataset.p], m && !m.sem ? m[p.dataset.p] : 0));
  $('.f-convite', sec).replaceChildren(...(D.perfil() ? tarde(t.k, m, h) : [el('button', { onclick: () => abreCorpo(() => pinta()) }, el('b', {}, 'Quanto dá pra comer por dia?'), el('span', {}, 'Responda seis coisas e ganhe uma meta de calorias, proteína e água.'), ic('vai'))])); $('.f-refs', sec).replaceChildren(el('h3', {}, 'Refeições'), ...D.REFEICOES.map(r => refeicao(r, x.itens))); ag.poe(); $('.f-tr', sec).replaceChildren(treino()); $('.f-se', sec).replaceChildren(semana());
  if (!calmo && !semana.vista) { const b = $('.f-barras', sec); anima($$('i', b), { scaleY: 0 }, { duration: 0 }); new IntersectionObserver(([q], o) => { if (!q.isIntersecting) return; o.disconnect(); semana.vista = true; anima($$('i', b), { scaleY: [0, 1] }, { type: 'spring', stiffness: 130, damping: 14, delay: stagger(.05) }); }, { threshold: .4 }).observe(b); }
  if (cai === true && !calmo) { const nov = [...$$('.f-ref li', sec)].slice(-3); anima(nov, { backgroundColor: ['#ffe9a8', '#ffffff00'] }, { duration: 1.4 }); }
}
// dia que já acabou quase sem comida anotada: um lembrete manso, nunca bronca
const tarde = (k, m, h) => m && !m.sem && h && k > 0 && k < m.k * .5 && (new Date().getHours() >= 22 || new Date().getHours() < 4) ? [el('p', {}, 'Hoje entrou pouca comida. Se faltou anotar, dá pra pôr agora. Se comeu pouco mesmo, vale um lanche: o corpo precisa.')] : [];
async function vaiDia(d) { if (d > D.hoje() || d === dia) return; const s = d > dia ? 1 : -1; dia = d; toque(8); if (!calmo) { await anima(prato, { x: -s * 160, opacity: 0, rotate: -s * 40 }, { duration: .16, ease: 'easeIn' }).finished; } $('.f-coisas', prato).replaceChildren(); pinta(); if (!calmo) { anima(prato, { x: [s * 200, 0], opacity: [0, 1], rotate: [s * 60, 0] }, { type: 'spring', stiffness: 200, damping: 21 }); } }
addEventListener('fit', () => { if (vista === 'fit' && prato) pinta(); });
document.addEventListener('visibilitychange', () => { if (vista === 'fit' && !document.hidden && prato) { pinta(); } });

const topo = $('#topo'), rolou = () => { const c = vista === 'fit' && prato && sec.scrollTop > $('.f-topo', sec).offsetHeight - 130; topo.classList.toggle('cheio', !!c); if (c) { const k = D.soma(D.dia(dia).itens).k, m = D.meta()?.k; marca.textContent = m ? `${D.mil(k)} de ${D.mil(m)} kcal` : `${D.mil(k)} kcal`; } }; sec.addEventListener('scroll', rolou, { passive: true });
registra('fit', {
  entra(_, de) {
    marca.textContent = 'Meu dia'; if (de === 'treino' || de === 'receita' && prato) { sec.hidden = false; pinta(true); $('#fit-t').focus({ preventScroll: true }); return; }
    dia = D.hoje(); monta(); sec.hidden = false; sec.scrollTop = 0; anima(sec, { opacity: 1 }, { duration: 0 }); pinta(true); $('#fit-t').focus({ preventScroll: true }); if (calmo) return;
    anima($('.f-topo', sec), { opacity: [0, 1] }, { duration: .25 }); anima(prato, { scale: [.4, 1] }, { type: 'spring', stiffness: 130, damping: 15 }); anima($('.f-coisas', prato), { rotate: [-140, 0] }, { type: 'spring', stiffness: 70, damping: 14 }); anima($$('.f-dia > *', sec), { opacity: [0, 1], y: [-24, 0] }, { ...MOLA, delay: stagger(.05) }); anima($$('.f-cta > *', sec), { opacity: [0, 1], y: [50, 0] }, { ...MOLA, delay: stagger(.06, { startDelay: .15 }) }); anima($('.f-folha', sec), { y: [innerHeight * .6, 0] }, { type: 'spring', stiffness: 190, damping: 26 });
  },
  sai(para) { topo.classList.remove('cheio'); if (para === 'receita') { setTimeout(() => { if (vista === 'receita' || vista === 'cozinhar') sec.hidden = true; }, 420); marca.textContent = 'Janta'; return; } if (para === 'treino') { setTimeout(() => { if (vista === 'treino') sec.hidden = true; }, 420); return; } marca.textContent = 'Janta'; depois(anima(sec, { opacity: 0, y: [0, 40] }, SAI), () => { if (vista !== 'fit') { sec.hidden = true; sec.replaceChildren(); prato = null; bon?.para(); sec.style.transform = ''; } }); },
});
export { pinta };
