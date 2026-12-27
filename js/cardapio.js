// O cardápio do dia numa bandeja de quatro cantos. Monta sozinho dentro da meta, troca um prato por vez e vira lista de compras.
import { $, $$, el, ic, anima, depois, calmo, espera, stagger, MOLA, PULO, SAI, toque, aviso, folha } from './ui.js';
import { vai } from './nav.js';
import { le, poe, poeCompras } from './guarda.js';
import { tem } from './tem.js';
import * as D from './diario.js';
import * as P from './plano.js';
import { receitaDe } from './plano.js';
import { pratoImg } from './pratos.js';
import { icone, DESENHO } from './desenhos.js';
import './desenhos-fit.js';
import { COMIDAS } from './comidas.js';
import { abreLista } from './compras.js';
import { figura } from './comer.js';
import { abreCorpo } from './corpo.js';

const K = 'cardapio', COR = { cafe: '#e0a21a', almoco: '#d9352b', lanche: '#3b82b4', janta: '#2f7d5b' }, NOME = { cafe: 'Café da manhã', almoco: 'Almoço', lanche: 'Lanche', janta: 'Janta' };
const guarda = () => ({ op: { semCarne: false, rapido: false, usaTem: false, pessoas: 1 }, dias: {}, ...le(K, {}) }), grava = c => { const h = D.hoje(); for (const d in c.dias) if (d < h) delete c.dias[d]; poe(K, c); dispatchEvent(new Event('cardapio')); };
const metaDe = () => { const m = D.meta(); return m && !m.sem ? m : null; }, alvo = () => { const m = metaDe(); return m || P.PADRAO; };
// o que foi anotado por fora do cardápio vale no lugar do que estava planejado
const porFora = (d, x) => { const F = {}, meus = new Set(P.REFS.flatMap(m => x?.[m]?.feito || [])); for (const i of D.dia(d).itens) if (!meus.has(i.i)) { const a = F[i.m] ||= { k: 0, p: 0, c: 0, g: 0, f: [] }; for (const n of ['k', 'p', 'c', 'g']) a[n] += i[n] || 0; a.f.push(i.f || ''); } return F; };
const visao = (d, x) => { if (!x || d !== D.hoje()) return x; const F = porFora(d, x), v = { ...x }; for (const m of P.REFS) if (F[m] && !x[m].feito) v[m] = { ja: F[m] }; return v; };
export const doDia = d => { const x = guarda().dias[d]; return x && REFS_OK(x) ? visao(d, x) : null; }, REFS_OK = x => P.REFS.every(m => x[m]);

/* ---------- desenho de cada refeição ---------- */
const img = x => { if (x.ja) return juntos(x.ja.f.filter(Boolean)); if (x.r) { const c = receitaDe(x, new Set(x.com || []), !!x.sc); return el('img', { src: pratoImg(c.r.id, c.usa.length ? [...new Set([...c.usa, ...c.escolha])] : c.escolha.concat(c.r.combina.slice(0, 3))), alt: '', decoding: 'async' }); } return juntos(x.l.map(([f]) => f)); }, juntos = L => { const l = L.slice(0, 4).map(f => { if (f.startsWith('r:')) return el('i', {}, figura(f)); const d = COMIDAS.get(f)?.d; return el('i', { html: icone(DESENHO[d] ? d : 'arrozp') }); }); return el('span.k-juntos', { 'data-n': l.length }, l); };
export const figuraDe = img;

/* ---------- montar os dias ---------- */
const foraDe = (c, d) => { const F = new Map(); for (const k in c.dias) { const n = Math.abs(Math.round((D.data(k) - D.data(d)) / 864e5)); if (!n) continue; for (const m of P.REFS) { const x = c.dias[k][m]; if (!x) continue; const id = x.r || x.pr; F.set(id, Math.min(n, F.get(id) ?? 99)); } } return F; };
const opDe = (c, d) => ({ meta: alvo(), tem, usaTem: c.op.usaTem && tem.size > 0, semCarne: c.op.semCarne, rapido: c.op.rapido, fora: foraDe(c, d), fixos: d === D.hoje() ? porFora(d, c.dias[d]) : null });
export function garante(d, denovo) { const c = guarda(), x = c.dias[d], k = alvo().k; if (!denovo && x && REFS_OK(x) && (Math.abs((x.k || k) - k) < k * .03 || P.REFS.some(m => x[m].feito))) return visao(d, x); const op = opDe(c, d); if (x) for (const m of P.REFS) if (x[m]?.feito && anotado(d, x[m])) { op.fixos ||= {}; op.fixos[m] = P.somaRef(x[m]); } const novo = P.monta(op); if (!novo) return x || null; novo.k = k; if (x) for (const m of P.REFS) if (x[m]?.feito) novo[m] = x[m]; c.dias[d] = novo; grava(c); return visao(d, novo); }

/* ---------- anotar no diário ---------- */
const anotado = (d, x) => x.feito && D.dia(d).itens.some(i => x.feito.includes(i.i));
export function comi(d, m) { const c = guarda(), x = c.dias[d]?.[m]; if (!x) return; if (anotado(d, x)) { const fora = D.tiraItens(d, x.feito); delete x.feito; grava(c); aviso('Tirei do seu dia.', 'Desfazer', () => { D.devolve(d, fora); const c2 = guarda(); c2.dias[d][m].feito = fora.map(i => i.i); grava(c2); dispatchEvent(new Event('fit')); }); return false; } const L = D.poeItens(d, P.itensDe(m, x)); x.feito = L.map(i => i.i); grava(c); toque([20, 40, 30]); return true; }

const semana = () => { const h = D.hoje(); return Array.from({ length: 7 }, (_, i) => D.maisDias(h, i)); }, rotulo = (d, i) => i === 0 ? 'Hoje' : D.data(d).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
const comecaMaiuscula = s => s && s[0].toUpperCase() + s.slice(1);

/* ---------- a folha ---------- */
export function abreCardapio(comeca = D.hoje()) {
  let dia = comeca, plano = null, vez = 0, ocupado = false; const band = el('div.k-band', { role: 'group', 'aria-label': 'Bandeja do dia' }), soma = el('div.k-soma'), lista = el('ul.k-lista'), dias = el('div.k-dias', { role: 'radiogroup', 'aria-label': 'Dia' }), op = el('div.t-chips.k-op', { role: 'group', 'aria-label': 'Preferências' }), nota = el('p.f-nota');
  const f = folha('Cardápio', dias, band, soma, op, lista, nota), rola = $('.rola', f.cx); f.cx.classList.add('cardapio');
  f.cx.append(el('div.m-pe.k-pe', {}, el('button.bt.vidro', { onclick: () => outro() }, ic('giro'), 'Mudar tudo'), el('button.bt', { onclick: () => abreCompras() }, ic('sacola'), 'Lista de compras')));
  const semanaL = semana(); dias.append(...semanaL.map((d, i) => el('button', { type: 'button', role: 'radio', 'data-d': d, onclick: () => vaiDia(d) }, el('small', {}, comecaMaiuscula(rotulo(d, i))), el('b', {}, D.data(d).getDate()))));

  /* bandeja: quatro cantos, como a do restaurante por quilo */
  const canto = m => { const x = plano[m], s = P.somaRef(x); return el('button.k-canto', { type: 'button', 'data-m': m, onclick: () => abre(m) }, el('span.k-rot', {}, NOME[m].split(' ')[0], m === 'cafe' && el('span.so-leitor', {}, ' da manhã')), el('span.k-img', { 'aria-hidden': 'true' }, img(x)), el('span.so-leitor', {}, `: ${P.tituloDe(m, x)}, `), el('b', {}, D.mil(s.k)), el('span.so-leitor', {}, ' calorias'), (x.ja || anotado(dia, x)) && el('span.k-ok', {}, ic('check'))); };
  const abre = m => { const x = plano[m]; if (!x.r) return $(`[data-m="${m}"]`, lista)?.scrollIntoView({ block: 'center', behavior: calmo ? 'instant' : 'smooth' }); f.fecha(); vai('receita', { id: x.r }); };
  let visto = 0; const seg = m => el('i', { 'data-m': m, style: { background: COR[m] } });
  function pintaSoma() {
    const s = P.somaDia(plano), M = metaDe(), de = visto; visto = s.k; if (!soma.firstChild) soma.append(el('p', {}, el('b'), el('span')), el('div.k-barra', { 'aria-hidden': 'true' }, P.REFS.map(seg)), el('small'));
    const b = $('b', soma); if (calmo || de === s.k) b.textContent = D.mil(s.k); else anima(de, s.k, { duration: .6, ease: [.2, .8, .3, 1], onUpdate: v => { b.textContent = D.mil(v); } }); $('span', soma).textContent = M ? `de ${D.mil(M.k)} kcal` : 'kcal no dia'; $('small', soma).textContent = `Proteína ${Math.round(s.p)} g, carboidrato ${Math.round(s.c)} g, gordura ${Math.round(s.g)} g`;
    $$('.k-barra i', soma).forEach(i => { const v = P.somaRef(plano[i.dataset.m]).k / Math.max(s.k, 1); if (calmo) i.style.flexGrow = v; else { const a = +i._v || .25; i._v = v; anima(a, v, { type: 'spring', stiffness: 140, damping: 18, onUpdate: z => { i.style.flexGrow = Math.max(0, z); } }); } });
  }
  const linha = m => {
    const x = plano[m], s = P.somaRef(x), l = P.ladosDe(x), hoje = dia === D.hoje(), agora = hoje && m === D.refeicaoDeAgora(), ja = anotado(dia, x), min = P.minutosDe(x);
    return el('li.k-linha', { 'data-m': m, class: ja ? 'feito' : '', style: { '--k': COR[m] } }, el('div.k-tx', {}, el('small', {}, `${NOME[m]}, ${D.mil(s.k)} kcal`), x.r ? el('button.k-nome', { type: 'button', onclick: () => abre(m) }, P.tituloDe(m, x), ic('vai')) : el('b.k-nome', {}, P.tituloDe(m, x)), el('p', {}, [x.por > 1 ? `${String(x.por).replace('.', ',')} porções` : '', x.ja ? 'Está no seu dia' : x.r && l ? (x.por > 1 ? 'com ' : 'Com ') + l : comecaMaiuscula(l || '')].filter(Boolean).join(', ') || `Pronto em ${min} minutos`)),
      !x.ja && el('div.k-acoes', {}, hoje && el('button.bt.menor', { type: 'button', class: ja || !agora ? 'vidro' : '', 'aria-pressed': ja, onclick: () => { const r = comi(dia, m); plano = visao(dia, guarda().dias[dia]); pinta(); dispatchEvent(new Event('fit')); if (r) { aviso(`Entrou no seu dia: ${D.mil(s.k)} kcal.`); anima($(`.k-canto[data-m="${m}"] .k-ok`, band), { scale: [0, 1], rotate: [-60, 0] }, PULO); } } }, ic('check'), ja ? 'Anotado' : 'Comi isso'), el('button.bt.menor.vidro.k-troca', { type: 'button', disabled: ja, 'aria-label': `Trocar ${NOME[m].toLowerCase()}`, onclick: () => trocaUm(m) }, ic('giro'), 'Trocar')));
  };
  function pintaOp() { const c = guarda(), L = [['usaTem', 'Com o que tenho', tem.size > 0], ['semCarne', 'Sem carne', true], ['rapido', 'Até 20 min', true]]; op.replaceChildren(...L.filter(x => x[2]).map(([k, n]) => el('button', { type: 'button', 'aria-pressed': !!c.op[k], onclick: () => { const c2 = guarda(); c2.op[k] = !c2.op[k]; for (const d in c2.dias) if (!P.REFS.some(m => c2.dias[d][m]?.feito)) delete c2.dias[d]; grava(c2); toque(10); pintaOp(); outro(true); } }, n))); }
  function pinta(entra) {
    $$('button', dias).forEach(b => { const e = b.dataset.d === dia; b.setAttribute('aria-checked', e); b.tabIndex = e ? 0 : -1; }); band.replaceChildren(...P.REFS.map(canto)); lista.replaceChildren(...P.REFS.map(linha)); pintaSoma(); const m = D.meta(); nota.replaceChildren(...[!D.perfil() ? 'Sem a sua meta, uso 2.000 kcal de referência. ' : m?.sem ? 'Aqui não tem meta, é só ideia de cardápio. Quem acompanha você é o profissional de saúde.' : 'Os valores são estimativa e não substituem nutricionista.', !D.perfil() && el('button.link', { type: 'button', onclick: () => abreCorpo(() => { vaiDia(dia, true); }) }, 'Pôr minha meta')].filter(Boolean));
    if (!entra || calmo) return; const I = $$('.k-img', band); anima(I, { scale: [.2, 1], rotate: i => [i % 2 ? 160 : -160, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 170, damping: 17, delay: stagger(.07) }); anima($$('.k-linha', lista), { opacity: [0, 1], y: [30, 0] }, { ...MOLA, delay: stagger(.05, { startDelay: .15 }) });
  }
  async function vaiDia(d, denovo) { if (ocupado) return; const muda = d !== dia; dia = d; toque(8); const v = ++vez; plano = garante(d, denovo); if (!plano) return; if (muda && !calmo) { await anima($$('.k-img', band), { scale: 0, opacity: 0 }, { duration: .14 }).finished; if (v !== vez) return; } pinta(true); }
  // sorteia de novo o dia aberto, menos o que já foi comido
  async function outro(quieto) { if (ocupado) return; ocupado = true; if (!quieto) toque([10, 30, 10]); if (!calmo) await anima($$('.k-img', band), { rotate: 220, scale: .2, opacity: 0 }, { duration: .22, ease: 'easeIn', delay: stagger(.03) }).finished; plano = garante(dia, true); ocupado = false; pinta(true); rola.scrollTo({ top: 0, behavior: calmo ? 'instant' : 'smooth' }); }
  async function trocaUm(m) {
    if (ocupado) return; ocupado = true; toque(12); const c = guarda(), novo = P.troca(plano, m, opDe(c, dia)), i = $(`.k-canto[data-m="${m}"] .k-img`, band), li = $(`.k-linha[data-m="${m}"]`, lista); c.dias[dia][m] = novo; grava(c); if (!calmo) { anima(li, { x: [0, -40], opacity: 0 }, SAI); await anima(i, { x: [0, 90], rotate: 140, opacity: 0 }, { duration: .2, ease: 'easeIn' }).finished; } plano = visao(dia, c.dias[dia]); ocupado = false; pinta();
    if (!calmo) { anima($(`.k-canto[data-m="${m}"] .k-img`, band), { x: [-110, 0], rotate: [-180, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 180, damping: 17 }); anima($(`.k-linha[data-m="${m}"]`, lista), { x: [70, 0], opacity: [0, 1] }, MOLA); } $(`.k-linha[data-m="${m}"] .k-troca`, lista)?.focus({ preventScroll: true });
  }
  dias.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const i = (semanaL.indexOf(dia) + d + 7) % 7; vaiDia(semanaL[i]); $$('button', dias)[i].focus(); };
  pintaOp(); plano = garante(dia); if (plano) pinta(true); return f;
}

/* ---------- da bandeja pro mercado ---------- */
export function abreCompras() {
  let quando = 'semana', c = guarda(), n = c.op.pessoas || 1; const ul = el('ul.papel.k-papel'), conta = el('b', { 'aria-live': 'polite' }), bt = el('button.bt', { onclick: () => { const q = poeCompras(L.map(x => ({ nome: x.nome, qtd: x.qtd }))); f.fecha(); toque([20, 40, 30]); aviso(q ? `${q} ${q > 1 ? 'coisas entraram' : 'coisa entrou'} na lista.` : 'Já estava tudo na lista.', 'Ver lista', abreLista); } }), tira = el('p.miudo'); let L = [];
  const muda = d => { n = Math.max(1, Math.min(8, n + d)); const c2 = guarda(); c2.op.pessoas = n; grava(c2); toque(8); pinta(); anima(conta, { y: [d * 12, 0], opacity: [0, 1] }, PULO); }, quem = el('div.k-quem', {}, el('span', {}, 'Pra quantas pessoas'), el('span.passos', {}, el('button', { type: 'button', 'aria-label': 'Menos uma pessoa', onclick: () => muda(-1) }, ic('menos')), conta, el('button', { type: 'button', 'aria-label': 'Mais uma pessoa', onclick: () => muda(1) }, ic('mais'))));
  const ab = el('div.g-op.dupla', { role: 'radiogroup', 'aria-label': 'Comprar pra' }, [['semana', 'Os sete dias'], ['hoje', 'Só hoje']].map(([k, t]) => el('button', { type: 'button', role: 'radio', 'data-k': k, onclick: () => { quando = k; toque(8); pinta(); } }, t)));
  const f = folha('Comprar pro cardápio', ab, quem, ul, tira); f.cx.classList.add('compra'); f.cx.append(el('div.m-pe', {}, bt));
  function pinta() { $$('button', ab).forEach(b => b.setAttribute('aria-checked', b.dataset.k === quando)); conta.textContent = n; const dias = (quando === 'hoje' ? [D.hoje()] : semana()).map(d => garante(d)); L = P.compras(dias, { pessoas: n, tem, semCarne: guarda().op.semCarne }); ul.replaceChildren(...L.map(x => el('li', {}, el('span', {}, x.nome), el('em', {}, x.qtd)))); tira.textContent = tem.size ? 'O que você marcou na geladeira ficou de fora.' : 'Sal, óleo e temperos eu conto que você tem.'; bt.replaceChildren(ic('sacola'), `Pôr ${L.length} coisas na lista`); if (!calmo) anima([...ul.children].slice(0, 14), { opacity: [0, 1], x: [-14, 0] }, { ...MOLA, delay: stagger(.02) }); }
  pinta(); return f;
}
