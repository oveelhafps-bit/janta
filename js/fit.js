// Meu dia: o prato que vai enchendo, os potes, as refeições, a água, o treino e a semana.
import { $, $$, el, ic, anima, depois, calmo, espera, stagger, MOLA, PULO, SAI, toque, aviso, folha } from './ui.js';
import { registra, vai, vista } from './nav.js';
import * as D from './diario.js';
import { leves, foto, abreLivro } from './livro.js';
import { abreComer, abreItem, figura } from './comer.js';
import { abreCorpo } from './corpo.js';
import { TREINOS, abreTreino, abreFora, gastoDe, treinoDoDia } from './treino.js';
import { boneco } from './boneco.js';
import { balanca } from './balanca.js';
import { barra, cartao } from './agua.js';
import { manda } from './compras.js';
import { viagem } from './receita.js';
import { abreCardapio, doDia, comi, figuraDe } from './cardapio.js';
import { REFS, tituloDe, somaRef } from './plano.js';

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

/* ---------- refeições ---------- */
function refeicao([id, nome], itens) {
  const L = itens.filter(x => x.m === id), t = D.soma(L), pl = !L.length && dia === D.hoje() && doDia(dia)?.[id], antes = L.length || pl ? [] : D.dia(D.maisDias(dia, -1)).itens.filter(x => x.m === id);
  return el('section.f-ref', { 'data-m': id }, el('div', {}, el('h4', {}, nome), t.k > 0 && el('span', {}, `${D.mil(t.k)} kcal`), el('button', { 'aria-label': `Pôr comida: ${nome}`, onclick: () => comer(id) }, ic('mais'))), L.length > 0 && el('ul', {}, L.map(x => el('li', { 'data-i': x.i }, el('button', { onclick: () => abreItem(dia, x, pinta) }, figura(x.f), el('span.tx', {}, el('b', {}, x.n), el('small', {}, x.d)), el('em', {}, D.mil(x.k)))))), pl && el('button.f-igual.f-plano', { onclick: () => { comi(dia, id); pinta(true); } }, el('span.k-mini', {}, figuraDe(pl)), el('span', {}, 'Do cardápio: ', el('b', {}, tituloDe(id, pl)), `, ${D.mil(somaRef(pl).k)} kcal`), ic('check')), antes.length > 0 && el('button.f-igual', { onclick: () => { D.poeItens(dia, antes.map(({ i, ...x }) => x)); toque([20, 40, 30]); pinta(true); } }, el('span', {}, antes.slice(0, 4).map(x => figura(x.f))), `Igual a ontem, ${D.mil(D.soma(antes).k)} kcal`));
}
const comer = (m, falando) => abreComer({ dia, m: m || (dia === D.hoje() ? D.refeicaoDeAgora() : 'almoco'), falando, aoPor: () => pinta(true) });

/* ---------- atalhos e cardápio ---------- */
const S = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`, DES = {
  cardapio: '<rect x="4" y="11" width="56" height="44" rx="11" fill="#93a2a8"/><rect x="4" y="8" width="56" height="44" rx="11" fill="#e6edef"/><rect x="9" y="13" width="20" height="16" rx="5" fill="#b7c3c8"/><rect x="32" y="13" width="23" height="16" rx="5" fill="#b7c3c8"/><rect x="9" y="32" width="20" height="15" rx="5" fill="#b7c3c8"/><rect x="32" y="32" width="23" height="15" rx="5" fill="#b7c3c8"/><circle cx="19" cy="21" r="6" fill="#ffc93c"/><circle cx="43.500" cy="21" r="6.500" fill="#d9352b"/><circle cx="19" cy="39.500" r="5.500" fill="#3b82b4"/><circle cx="43.500" cy="39.500" r="6.500" fill="#2f7d5b"/>',
  receitas: S('M10 10h36q8 0 8 8v36H18q-8 0-8-8z', '#a3231a') + S('M10 8h36q8 0 8 8v34H18q-8 0-8 6z', '#e2493a') + S('M12 50q0-5 6-5h36v7H18q-4 0-4 4', '#fff3dc') + '<circle cx="33" cy="26" r="12" fill="#fff"/><circle cx="33" cy="26" r="8" fill="#ffc93c"/>' + S('M28 27q5-7 10-2', 'none', ' stroke="#5f9a34" stroke-width="3" stroke-linecap="round"'),
  treino: S('M4 24h7v18H4zM53 24h7v18h-7z', '#0f0f0d') + '<rect x="9" y="16" width="11" height="34" rx="4" fill="#23251c"/><rect x="44" y="16" width="11" height="34" rx="4" fill="#23251c"/><rect x="19" y="29" width="26" height="8" fill="#93a2a8"/><rect x="19" y="29" width="26" height="3.500" fill="#e6edef"/><rect x="11" y="19" width="3.500" height="26" rx="1.700" fill="#ffffff40"/><rect x="46" y="19" width="3.500" height="26" rx="1.700" fill="#ffffff40"/>',
  agua: S('M14 10h36l-5 44q-13 5-26 0z', '#dbe8ea') + S('M17 24q7-5 15 0t15 0l-3.500 28q-11.500 4-23 0z', '#5fb0dc') + S('M17 24q7-5 15 0l-1 29.500q-6-.300-10.500-1.500z', '#8fcdef') + S('M19 15l3.500 32', 'none', ' stroke="#ffffffd0" stroke-width="3.400" stroke-linecap="round"'),
};
const pra = q => { const e = $(q, sec); if (e) { e.scrollIntoView({ block: 'start', behavior: calmo ? 'instant' : 'smooth' }); if (!calmo) setTimeout(() => anima(e, { scale: [1, 1.02, 1] }, { duration: .4 }), 450); } }, ATALHOS = [['cardapio', 'Cardápio', () => abreCardapio()], ['receitas', 'Receitas', () => abreLivro('Leves')], ['treino', 'Treino', () => pra('.f-treino')], ['agua', 'Água', () => pra('.f-agua')]];
const atalhos = () => el('nav.f-atalhos', { 'aria-label': 'Atalhos do fitness' }, ATALHOS.map(([k, n, f]) => el('button', { onclick: e => { toque(8); if (!calmo) anima($('svg', e.currentTarget), { rotate: [0, -14, 10, 0], scale: [1, 1.18, 1] }, { duration: .45 }); f(); } }, el('span', { html: `<svg viewBox="0 0 64 64" aria-hidden="true">${DES[k]}</svg>` }), n)));
const VAZIO = '<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle cy="4" r="44" fill="#0b1f1826"/><circle r="44" fill="#fff"/><circle r="42" fill="none" stroke="#2b5fa0" stroke-width="3"/><circle r="29" fill="#eef3f4"/></svg>';
function cardapio() {
  const p = dia === D.hoje() && doDia(dia), h = D.refeicaoDeAgora(), falta = p && [...REFS.slice(REFS.indexOf(h)), ...REFS].find(m => !p[m].feito && !p[m].ja), tx = !p ? 'Café, almoço, lanche e janta dentro da sua meta, com lista de compras.' : falta ? `${{ cafe: 'No café da manhã', almoco: 'No almoço', lanche: 'No lanche', janta: 'Na janta' }[falta]}: ${tituloDe(falta, p[falta])}.` : 'Tudo comido. Amanhã tem mais.';
  return el('section.f-cardapio', { 'aria-labelledby': 'f-car-t' }, el('h3', { id: 'f-car-t' }, p ? 'Cardápio de hoje' : 'Monte o cardápio do dia'), el('p', {}, tx), el('div.k-tira', { 'aria-hidden': 'true' }, REFS.map(m => el('span', { class: p && (p[m].feito || p[m].ja) ? 'feito' : '' }, p ? figuraDe(p[m]) : el('i', { html: VAZIO })))), el('button.bt', { onclick: () => abreCardapio() }, p ? 'Abrir o cardápio' : 'Montar agora'));
}

/* ---------- receitas leves ---------- */
const abreR = (id, e) => { const i = $('img', e)?.getBoundingClientRect(); if (i) viagem.de = { x: i.left, y: i.top, w: i.width, h: i.height }; vai('receita', { id }); };
const cartaR = ({ r, n }) => el('button.prato-m', { onclick: e => abreR(r.id, e.currentTarget) }, el('span.pr', {}, el('img', { src: foto(r), alt: '', width: 112, height: 112 })), el('b', {}, r.n), el('span.f-kc', {}, `${n.k} kcal`), el('span.f-pt', {}, `${n.p} g de proteína`));

/* ---------- treino e semana ---------- */
const POSE = { leve: ['marcha', .02], medio: ['flexao', .02], forte: ['escalador', .02], bracos: ['desenvolve', .5], pernas: ['sumo', .5], barriga: ['bicicleta', .02], costas: ['remada', .5], queima: ['corda', .5], solta: ['alonga', .3] }; let cartoes = null;
const cartaoT = x => { const [ex, em] = POSE[x.id], b = boneco(ex, { tapete: false }); b.em(em); b.para(); return el('button.t-cartao', { 'data-t': x.id, onclick: () => abreTreino(x.id) }, b.svg, el('b', {}, x.n), el('small', {}, `${x.min} min, ${x.tom}`), el('em', {}, `${gastoDe(x)} kcal`)); };
function treino() {
  const t = D.dia(dia).treino, tot = t.reduce((a, x) => a + x.k, 0), hoje = treinoDoDia(D.data(dia)), S = Array.from({ length: 7 }, (_, i) => D.maisDias(dia, i - 6)), n = S.filter(d => D.dia(d).treino.length).length; bon ||= boneco(hoje.ex[1]); cartoes ||= el('div.t-cartoes', { tabindex: 0, role: 'group', 'aria-label': 'Todos os treinos' }, [hoje, ...TREINOS.filter(x => x !== hoje)].map(cartaoT));
  return el('section.f-treino', { 'aria-labelledby': 'f-treino-t' }, el('div', { class: `f-palco${dia === D.hoje() && !t.length ? ' chama' : ''}` }, bon.svg, el('div', {}, el('h3', { id: 'f-treino-t' }, 'Treino'), el('p', {}, t.length ? `Já foram umas ${D.mil(tot)} kcal ${dia === D.hoje() ? 'hoje' : 'no dia'}.` : `${dia === D.hoje() ? 'Hoje é dia de' : 'Era dia de'} ${hoje.n.toLowerCase()}. ${hoje.diz}`))),
    dia === D.hoje() && !t.length && el('button.bt', { onclick: () => abreTreino(hoje.id) }, ic('play'), `${hoje.n}, ${hoje.min} min`), cartoes,
    el('div.t-semana', {}, S.map(d => el('span', { class: D.dia(d).treino.length ? 'sim' : '' }, el('i', {}, D.dia(d).treino.length > 0 && ic('check')), D.data(d).toLocaleDateString('pt-BR', { weekday: 'narrow' })))), el('p.t-conta', {}, n ? `${n} ${n > 1 ? 'dias' : 'dia'} de treino nos últimos sete.` : 'Nenhum treino nos últimos sete dias. Dez minutos já contam.'),
    t.length > 0 && el('ul.f-feitos', {}, t.map(x => el('li', {}, ic('check'), el('span', {}, el('b', {}, x.n), ` ${x.min} min, ${x.k} kcal`), el('button', { 'aria-label': `Tirar ${x.n}`, onclick: () => { D.tiraTreino(dia, x.i); pinta(); aviso(`${x.n} saiu.`, 'Desfazer', () => { D.poeTreino(dia, { n: x.n, min: x.min, k: x.k }); pinta(); }); } }, ic('x'))))), el('button.link', { onclick: () => abreFora(dia, pinta) }, 'Fiz outro treino'));
}
const data = () => D.data(dia).getDate();
function semana() {
  const h = D.hoje(), m = D.meta()?.k, dias = Array.from({ length: 7 }, (_, i) => D.maisDias(h, i - 6)), S = dias.map(d => D.soma(D.dia(d).itens).k), com = S.filter(Boolean), topo = Math.max(m ? m * 1.25 : 0, ...S, 1500), nd = d => D.data(d).toLocaleDateString('pt-BR', { weekday: 'long' });
  return el('section.f-semana', { 'aria-labelledby': 'f-sem-t' }, el('h3', { id: 'f-sem-t' }, 'Últimos sete dias'), el('div.f-barras', { style: { '--m': m ? m / topo : 0 }, class: m ? 'com' : '' }, dias.map((d, i) => { const b = el('i', { style: { height: S[i] / topo * 100 + '%' } }); return el('button', { 'aria-pressed': d === dia, onclick: () => { toque(8); vaiDia(d); sec.scrollTo({ top: 0, behavior: calmo ? 'instant' : 'smooth' }); } }, el('span', {}, b), el('small', {}, d === h ? 'hoje' : nd(d).slice(0, 3)), el('span.so-leitor', {}, `${D.mil(S[i])} kcal`)); })), el('p', {}, com.length > 1 ? `Média de ${D.mil(com.reduce((a, b) => a + b, 0) / com.length)} kcal nos dias anotados.` : 'Toque em um dia pra ver o que entrou.'));
}

// pra mostrar pra nutricionista, pro treinador ou pra quem quiser
function texto() { const x = D.dia(dia), t = D.soma(x.itens), m = D.meta()?.k; return [`Meu dia, ${D.data(dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}: ${D.mil(t.k)} kcal${m ? ` de ${D.mil(m)}` : ''}`, `Proteína ${g1(t.p)} g, carboidrato ${g1(t.c)} g, gordura ${g1(t.g)} g. Água: ${D.litros(x.agua)}.`, ...D.REFEICOES.map(([id, n]) => [n, x.itens.filter(y => y.m === id)]).filter(([, l]) => l.length).map(([n, l]) => `\n${n}\n` + l.map(y => `• ${y.n}, ${y.d}: ${D.mil(y.k)} kcal`).join('\n')), ...(x.treino.length ? ['\nTreino\n' + x.treino.map(y => `• ${y.n}, ${y.min} min: ${y.k} kcal`).join('\n')] : [])].join('\n'); }

/* ---------- a tela ---------- */
let prato = null, potes = [], ag = null, gole = null;
const rotulo = d => { const h = D.hoje(); return d === h ? 'Hoje' : d === D.maisDias(h, -1) ? 'Ontem' : D.data(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }); };
function monta() {
  semana.vista = false; Object.assign(visto, { k: 0, p: 0, c: 0, g: 0, a: 0 }); bon?.para(); bon = cartoes = null; prato = discoVazio(); prato._f = 0; potes = [pote('Proteína', 'p', '#e2493a', '#a8231c'), pote('Carboidrato', 'c', '#ffb92e', '#d98f12'), pote('Gordura', 'g', '#5a9ac6', '#2f6f9e')]; ag = cartao({ diaDe: () => dia, vaiDia, mudou: () => pinta() }); gole = barra(() => { ag.scrollIntoView({ block: 'center', behavior: calmo ? 'instant' : 'smooth' }); $('#f-agua-t').focus({ preventScroll: true }); }, ml => ag.bebe(ml));
  sec.replaceChildren(el('div.f-topo', {}, el('div.f-dia', {}, el('button.x', { id: 'f-antes', 'aria-label': 'Dia anterior', onclick: () => vaiDia(D.maisDias(dia, -1)) }, ic('volta')), el('h2', { id: 'fit-t', tabIndex: -1, 'aria-live': 'polite' }), el('button.x', { id: 'f-depois', 'aria-label': 'Próximo dia', onclick: () => vaiDia(D.maisDias(dia, 1)) }, ic('vai')), el('button.f-meta', { onclick: () => abreCorpo(() => pinta()) })), prato, el('div.f-cta', {}, el('button.bt.tomate', { onclick: () => comer() }, ic('mais'), 'Pôr comida'), el('button.quad', { 'aria-label': 'Falar o que comi', onclick: () => comer(null, true) }, ic('mic'))), gole),
    el('article.f-folha', {}, atalhos(), el('div.f-potes', {}, potes), el('div.f-convite'), el('div.f-ca'), el('div.f-refs'), ag, el('div.f-tr'), el('section.f-leves', { 'aria-labelledby': 'f-lev-t' }, el('div', {}, el('h3', { id: 'f-lev-t' }, 'Receitas leves'), el('button.link', { onclick: () => abreLivro('Leves') }, `Ver as ${leves().length}`)), el('div.f-fila', { tabindex: 0, role: 'group', 'aria-label': 'Receitas leves' }, daHora().map(cartaR))), el('div.f-se'), el('div.f-pe'), el('button.bt.vidro.f-manda-dia', { onclick: () => manda(texto(), 'Meu dia') }, ic('zap'), 'Mandar meu dia pra alguém'), el('p.f-nota', {}, 'Tudo aqui é estimativa. Os valores vêm da tabela de alimentos da Unicamp (TACO) e de rótulos comuns, e mudam com a marca e o tamanho da porção. Não substitui nutricionista nem médico.')));
}
// começa pelas que combinam com a hora
const daHora = () => { const m = D.refeicaoDeAgora(), lan = m === 'cafe' || m === 'lanche', s = new Date().getDate(); return leves().filter(x => (x.r.quando === 'lanche') === lan && x.r.fit).sort((a, b) => (a.r.id.charCodeAt(1) * 7 + s) % 11 - (b.r.id.charCodeAt(1) * 7 + s) % 11).slice(0, 10); };
function pinta(cai) {
  const x = D.dia(dia), t = D.soma(x.itens), m = D.meta(), k = m?.k, h = dia === D.hoje(); $('#fit-t').textContent = rotulo(dia); $('#f-depois').disabled = h; $('.f-meta', sec).replaceChildren(el('span', {}, m ? 'Meta' : 'Pôr meta'));
  arruma(prato, x.itens, cai === true); gira(prato, t.k, k); const num = $('.f-num', prato); if (!num.firstChild) num.append(el('b'), el('span'), el('small')); sobe('k', t.k, v => { $('b', num).textContent = D.mil(v); }); $('span', num).textContent = k ? `de ${D.mil(k)} kcal` : 'kcal'; const f = k - t.k; $('small', num).textContent = !k ? h ? 'até agora' : 'no dia' : !t.k ? 'Prato limpo' : f > 60 ? `Cabem mais ${D.mil(Math.round(f / 10) * 10)}` : f > -120 ? 'Na medida' : `Passou ${D.mil(-f)}`;
  prato.setAttribute('role', 'img'); prato.setAttribute('aria-label', `${D.mil(t.k)} calorias${k ? ` de ${D.mil(k)}` : ''}`); potes.forEach(p => p.poe(t[p.dataset.p], m && !m.sem ? m[p.dataset.p] : 0));
  $('.f-convite', sec).replaceChildren(...(D.perfil() ? tarde(t.k, m, h) : [el('button', { onclick: () => abreCorpo(() => pinta()) }, el('b', {}, 'Quanto dá pra comer por dia?'), el('span', {}, 'Responda seis coisas e ganhe uma meta de calorias, proteína e água.'), ic('vai'))])); $('.f-refs', sec).replaceChildren(el('h3', {}, 'Refeições'), ...D.REFEICOES.map(r => refeicao(r, x.itens))); $('.f-ca', sec).replaceChildren(dia === D.hoje() ? cardapio() : ''); ag.poe(); gole.poe(dia); $('.f-tr', sec).replaceChildren(treino()); $('.f-se', sec).replaceChildren(semana()); $('.f-pe', sec).replaceChildren(...(m?.sem ? [] : [balanca(() => pinta())]));
  if (!calmo && !semana.vista) { const b = $('.f-barras', sec); anima($$('i', b), { scaleY: 0 }, { duration: 0 }); new IntersectionObserver(([q], o) => { if (!q.isIntersecting) return; o.disconnect(); semana.vista = true; anima($$('i', b), { scaleY: [0, 1] }, { type: 'spring', stiffness: 130, damping: 14, delay: stagger(.05) }); }, { threshold: .4 }).observe(b); }
  if (cai === true && !calmo) { const nov = [...$$('.f-ref li', sec)].slice(-3); anima(nov, { backgroundColor: ['#ffe9a8', '#ffffff00'] }, { duration: 1.4 }); }
}
// dia que já acabou quase sem comida anotada: um lembrete manso, nunca bronca
const tarde = (k, m, h) => m && !m.sem && h && k > 0 && k < m.k * .5 && (new Date().getHours() >= 22 || new Date().getHours() < 4) ? [el('p', {}, 'Hoje entrou pouca comida. Se faltou anotar, dá pra pôr agora. Se comeu pouco mesmo, vale um lanche: o corpo precisa.')] : [];
async function vaiDia(d) { if (d > D.hoje() || d === dia) return; const s = d > dia ? 1 : -1; dia = d; toque(8); if (!calmo) { await anima(prato, { x: -s * 160, opacity: 0, rotate: -s * 40 }, { duration: .16, ease: 'easeIn' }).finished; } $('.f-coisas', prato).replaceChildren(); pinta(); if (!calmo) { anima(prato, { x: [s * 200, 0], opacity: [0, 1], rotate: [s * 60, 0] }, { type: 'spring', stiffness: 200, damping: 21 }); } }
for (const ev of ['fit', 'cardapio']) addEventListener(ev, () => { if (vista === 'fit' && prato) pinta(); });
document.addEventListener('visibilitychange', () => { if (vista === 'fit' && !document.hidden && prato) { pinta(); } });

const topo = $('#topo'), rolou = () => { const c = vista === 'fit' && prato && sec.scrollTop > $('.f-topo', sec).offsetHeight - 130; topo.classList.toggle('cheio', !!c); if (c) { const k = D.soma(D.dia(dia).itens).k, m = D.meta()?.k; marca.textContent = m ? `${D.mil(k)} de ${D.mil(m)} kcal` : `${D.mil(k)} kcal`; } }; sec.addEventListener('scroll', rolou, { passive: true });
registra('fit', {
  entra(_, de) {
    marca.textContent = 'Meu dia'; if (de === 'treino' || de === 'receita' && prato) { sec.hidden = false; pinta(true); $('#fit-t').focus({ preventScroll: true }); return; }
    dia = D.hoje(); monta(); sec.hidden = false; sec.scrollTop = 0; anima(sec, { opacity: 1 }, { duration: 0 }); pinta(true); $('#fit-t').focus({ preventScroll: true }); if (calmo) return;
    anima($('.f-topo', sec), { opacity: [0, 1] }, { duration: .25 }); anima(prato, { scale: [.4, 1] }, { type: 'spring', stiffness: 130, damping: 15 }); anima($('.f-coisas', prato), { rotate: [-140, 0] }, { type: 'spring', stiffness: 70, damping: 14 }); anima($$('.f-dia > *', sec), { opacity: [0, 1], y: [-24, 0] }, { ...MOLA, delay: stagger(.05) }); anima($$('.f-cta > *, .f-gole > *', sec), { opacity: [0, 1], y: [50, 0] }, { ...MOLA, delay: stagger(.06, { startDelay: .15 }) }); anima($('.f-folha', sec), { y: [innerHeight * .6, 0] }, { type: 'spring', stiffness: 190, damping: 26 });
  },
  sai(para) { topo.classList.remove('cheio'); if (para === 'receita') { setTimeout(() => { if (vista === 'receita' || vista === 'cozinhar') sec.hidden = true; }, 420); marca.textContent = 'Janta'; return; } if (para === 'treino') { setTimeout(() => { if (vista === 'treino') sec.hidden = true; }, 420); return; } marca.textContent = 'Janta'; depois(anima(sec, { opacity: 0, y: [0, 40] }, SAI), () => { if (vista !== 'fit') { sec.hidden = true; sec.replaceChildren(); prato = null; bon?.para(); sec.style.transform = ''; } }); },
});
export { pinta };
