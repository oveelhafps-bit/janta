// Monta o cardápio do dia dentro da meta: café, almoço, lanche e janta, com os acompanhamentos na medida.
// Só conta, sem tela. Tudo sai das receitas e da tabela de comidas que já estão no aplicativo.
import { RECEITAS, ING, encaixa, ingredientes, maiuscula, nome } from './motor.js';
import { nutre, gramas } from './nutri.js';
import { COMIDAS, conta, medida } from './comidas.js';

export const REFS = ['cafe', 'almoco', 'lanche', 'janta'];
const PARTE = { cafe: .22, almoco: .35, lanche: .15, janta: .28 };

/* ---------- o que a pessoa come sem precisar de receita ---------- */
// [id, nome, comidas que entram: [id, quantas, medida]]
const lado = (f, q, u) => [f, q, u || COMIDAS.get(f).u];
export const PRONTOS = {
  cafe: [
    ['paoovo', 'Pão com ovo mexido', [['pao', 1], ['ovomexido', 2], ['cafeleite', 1]]], ['paominas', 'Pão integral com queijo minas', [['paointegral', 2], ['minas', 2], ['cafeleite', 1], ['mamao', 1]]], ['tapiocaqueijo', 'Tapioca com queijo', [['tapioca', 1], ['queijo', 2], ['cafe', 1]]], ['cuscuzovo', 'Cuscuz com ovo', [['cuscuz', 1], ['ovofrito', 1], ['cafeleite', 1]]],
    ['granolaiogurte', 'Iogurte com granola e banana', [['iogurte', 1], ['granola', 3], ['banana', 1]]], ['paoperu', 'Pão com peito de peru', [['pao', 1], ['peru', 3], ['requeijao', 1], ['cafeleite', 1]]], ['paomanteiga', 'Pão na chapa com fruta', [['pao', 1], ['manteiga', 1], ['cafeleite', 1], ['mamao', 1]]],
  ],
  lanche: [
    ['bananapasta', 'Banana com pasta de amendoim', [['banana', 1], ['pastaamendoim', 1]]], ['iogurteaveia', 'Iogurte com aveia', [['iogurte', 1], ['aveia', 2]]], ['macaqueijo', 'Maçã com queijo minas', [['maca', 1], ['minas', 1]]], ['doisovos', 'Dois ovos cozidos e uma fruta', [['ovo', 2], ['laranja', 1]]],
    ['frutacastanha', 'Fruta com castanha', [['mamao', 1], ['caju', 1]]], ['torradaricota', 'Torrada com ricota', [['torrada', 3], ['ricota', 2]]], ['pipocasuco', 'Pipoca com suco de laranja', [['pipoca', 1], ['sucolaranja', 1]]],
  ],
};
const pronto = (m, id) => (PRONTOS[m] || []).find(p => p[0] === id);

/* ---------- de que é feito cada prato ---------- */
const TEM = (c, re) => c.escolha.some(x => re.test(x));
const BASE = /^(?:arrozp|integral|arroz|macarrao|lamen|batata|batatadoce|mandioca|pao|paoforma|wrap|tapioca|flocao|fuba|trigo|pastel|farofa|batatapalha)$/, GRAO = /^(?:feijao|lentilha|grao)$/, VERDE = /^(?:alface|repolho|espinafre|couve|brocolis|couveflor|abobrinha|chuchu|vagem|cenoura|beterraba|pepino|tomate|berinjela|quiabo|abobora|pimentao)$/;
const CAFE = new Set('torradaabacate aveiadormida vitamina tigelaiogurte mingau crepioca panquecabanana omeletecaneca paocaneca tapiocabanana panquecacacau vitaminamamao vitaminaabacate sandperu omeleteespinafre cuscuzricota mexido cuscuz pudimchia tapioca'.split(' ')), TARDE = new Set('aveiadormida vitamina tigelaiogurte bolocaneca macaassada chipsdoce graocrocante pastaricota sorvetebanana barrinha cookiebanana docinho mousseabacate picoleiogurte ovomarinado pastaovo pastaatum saladafrutas bananaassada pudimchia vitaminamamao vitaminaabacate paocaneca omeletecaneca sandperu'.split(' '));
// na janta e no almoço, só o que é prato de verdade
const PRATO = r => !r.quando && !/^(?:lamen|hotdog|choripan|feijoada|homus|bruschetta|paoqueijo|caldofeijao|bolinhoarroz|crepioca|panquecabanana|tapioca|misto|farofa|polenta|mexido|cuscuz)$/.test(r.id), LEVE_NOITE = /^(?:sopa|caldo|canja|creme|salada|omelete|crepioca|taco|poke|caesar|wrap|muffin|fritada|peixe|tabule)/;
const proteinaDe = c => c.escolha.find(x => ING[x].c || x === 'ovo') || c.escolha.find(x => GRAO.test(x)) || c.escolha[0];

const CARTA = new Map();
function fichas(semCarne) { const ch = semCarne ? 's' : 'c'; if (!CARTA.has(ch)) CARTA.set(ch, RECEITAS.map(r => encaixa(r, new Set(), semCarne)).filter(Boolean).map(c => ({ c, r: c.r, n: nutre(c), base: TEM(c, BASE), grao: TEM(c, GRAO), verde: TEM(c, VERDE), prot: proteinaDe(c) }))); return CARTA.get(ch); }

/* ---------- somas ---------- */
const Z = () => ({ k: 0, p: 0, c: 0, g: 0 }), mais = (a, b, f = 1) => ({ k: a.k + b.k * f, p: a.p + b.p * f, c: a.c + b.c * f, g: a.g + b.g * f });
const doLado = ([f, q, u]) => conta(COMIDAS.get(f), q, u);
// a receita sai com o que a pessoa tem em casa; sem isso, com o primeiro de cada troca
export const receitaDe = (x, tem = new Set(), semCarne = false) => { const r = RECEITAS.find(y => y.id === x.r); return r && (encaixa(r, tem, semCarne) || encaixa(r, tem, false)); };
export function somaRef(x) { if (x.ja) return x.ja; let s = Z(); if (x.r) s = mais(s, nutre(receitaDe(x, new Set(x.com || []), !!x.sc)), x.por || 1); for (const l of x.l || []) s = mais(s, doLado(l)); return s; }
export const somaDia = d => REFS.reduce((a, m) => d[m] ? mais(a, somaRef(d[m])) : a, Z());

/* ---------- variações de acompanhamento ---------- */
const VAR = [0, 2, 3, 4, 5, 6, 8, 10], TETO = alvo => alvo > 1050 ? 10 : alvo > 850 ? 8 : 6; // colheres de arroz: ninguém come dez à toa
function* variacoes(m, f, alvo) {
  const porcoes = alvo > 1300 ? [1.5, 2, 2.5] : alvo > 900 ? [1, 1.5, 2] : alvo > 640 ? [1, 1.5] : [1], sal = !f.verde && !/^(?:sopa|caldo|canja|creme)/.test(f.r.id) ? [lado('salada', 1)] : [];
  if (m === 'cafe' || m === 'lanche') { yield [1, []]; for (const fr of ['banana', 'maca', 'mamao', 'laranja']) if (!f.c.escolha.includes(fr) && !/^(?:banana|maca|mamao)/.test(f.r.id)) yield [1, [lado(fr, 1)]]; if (m === 'cafe') { yield [1, [lado('cafeleite', 1)]]; yield [1, [lado('cafeleite', 1), lado('mamao', 1)]]; yield [1, [lado('cafe', 1), lado('ovo', 1)]]; yield [1, [lado('cafeleite', 1), lado('ovo', 2), lado('banana', 1)]]; } else yield [1, [lado('iogurte', 1)]]; if (alvo > 420) { yield [2, []]; yield [2, [lado('banana', 1)]]; yield [1.5, []]; yield [1, [lado('iogurte', 1), lado('banana', 1)]]; } if (alvo > 600) { yield [2, [lado('cafeleite', 1), lado('mamao', 1)]]; yield [2, [lado('iogurte', 1), lado('banana', 1)]]; } return; }
  for (const por of porcoes) {
    if (f.base) { yield [por, sal]; yield [por, [...sal, lado('laranja', 1)]]; if (!f.grao && m === 'almoco' && /^(?:frango|carne|bife|peixe)/.test(f.r.id)) yield [por, [...sal, lado('feijao', 1)]]; continue; }
    const liquido = /^(?:sopa|caldo|canja|creme)/.test(f.r.id);
    if (liquido) { yield [por, []]; yield [por, [lado('torrada', 3)]]; yield [por, [lado('pao', 1)]]; continue; }
    for (const a of VAR) { if (a > TETO(alvo)) break; for (const fe of f.grao || m === 'janta' && a < 3 ? [0] : [0, .5, 1, 1.5]) { if (m === 'almoco' && a < 2 && alvo > 450 && !f.grao) continue; if (fe && a < 2) continue; const L = [...(a ? [lado('arroz', a)] : []), ...(fe ? [lado('feijao', fe)] : []), ...sal]; yield [por, L]; if (alvo > 480 && a) yield [por, [...L, lado('laranja', 1)]]; } }
  }
}
// acha o acompanhamento que deixa a refeição mais perto do alvo, sem esquecer da proteína
function acerta(m, f, alvo, protAlvo) {
  let bom = null, nota = 1e9; for (const [por, l] of variacoes(m, f, alvo)) { let s = mais(Z(), f.n, por); for (const x of l) s = mais(s, doLado(x)); const v = Math.abs(s.k - alvo) / alvo * 100 + Math.max(0, protAlvo - s.p) / Math.max(12, protAlvo) * 22 + l.length * .6 + Math.max(0, (l.find(x => x[0] === 'arroz')?.[1] || 0) - 5) * 1.5; if (v < nota) { nota = v; bom = { ref: { r: f.r.id, por, l }, s, nota: v }; } } return bom;
}
const doPronto = (m, [id, n, l], semCarne) => semCarne && l.some(([x]) => x === 'peru') ? null : { ref: { pr: id, l: l.map(([f, q]) => lado(f, q)) }, s: l.reduce((a, [f, q]) => mais(a, doLado(lado(f, q))), Z()) };

// sorteio com semente, pra poder repetir o mesmo cardápio nos testes
export function dado(s) { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- escolher ---------- */
// op: { meta: {k,p,c,g}, tem: Set, usaTem, semCarne, rapido, fora: Map id → quantos dias atrás saiu, sorte }
export const PADRAO = { k: 2000, p: 90, c: 245, g: 65 };
const falta = (f, tem) => f.r.precisa.reduce((a, g) => a + ([g].flat().some(x => tem.has(x)) ? 0 : 1), 0);
function peneira(m, op) {
  const F = fichas(op.semCarne).filter(f => (m === 'cafe' ? CAFE.has(f.r.id) : m === 'lanche' ? TARDE.has(f.r.id) : PRATO(f.r)) && (!op.rapido || f.r.min <= 20) && f.n.k <= (m === 'lanche' ? 380 : 640));
  // leve e com proteína sai mais; o que a pessoa tem em casa também; o que saiu há pouco quase não volta
  return F.map(f => { let p = 1; if (f.r.fit) p *= 2.4; if (f.n.g > 28) p *= .35; if (TEM(f.c, /^(?:salsicha|bacon|linguica|batatapalha|lamen)$/)) p *= .15; if (m === 'janta' && LEVE_NOITE.test(f.r.id)) p *= 1.9; if (m === 'almoco' && LEVE_NOITE.test(f.r.id)) p *= .45; if (f.r.min > 40) p *= .5; if (op.usaTem && op.tem?.size) p *= [30, 3, .4, .08, .03, .03][Math.min(5, falta(f, op.tem))]; const d = op.fora?.get(f.r.id); if (d != null) p *= d < 3 ? .01 : d < 6 ? .12 : .5; return [f, p]; });
}
const sorteia = (L, r) => { let t = 0; for (const x of L) t += x[1]; let v = r() * t; for (const x of L) if ((v -= x[1]) <= 0) return x[0]; return L.at(-1)?.[0]; };
const fator = (m, op) => { const d = op.fora?.get(m); return d != null ? d < 2 ? .02 : d < 5 ? .3 : .8 : 1; };

function umaRef(m, op, alvo, protAlvo, P) {
  const lista = P[m], pr = op.rapido || m === 'almoco' || m === 'janta' ? [] : null, usa = PRONTOS[m] && op.sorte() < .4 && !pr?.length ? PRONTOS[m].map(p => [p, fator(p[0], op)]) : null;
  if (PRONTOS[m] && (usa || !lista.length)) { const x = doPronto(m, sorteia(usa || PRONTOS[m].map(p => [p, 1]), op.sorte), op.semCarne); if (x) return x; } const f = sorteia(lista, op.sorte); if (!f) return null; const b = acerta(m, f, alvo, protAlvo); return b && { ...b, f };
}
// fixos: o que já foi comido hoje, por refeição. O resto do dia se acerta em volta disso
export function monta(op) {
  const M = op.meta || PADRAO, r = op.sorte || Math.random, o = { ...op, sorte: r }, F = op.fixos || {}, P = {}, vaz = REFS.filter(m => !F[m]); let bom = null, nota = 1e9; const base = {}; let ja = Z(); for (const m of REFS) if (F[m]) { base[m] = { ja: F[m] }; ja = mais(ja, F[m]); }
  if (!vaz.length) return base; for (const m of vaz) P[m] = peneira(m, o);
  // quem fecha a conta é a maior refeição que falta; cada uma fica entre metade e pouco mais que o normal
  const fecha = ['almoco', 'janta', 'cafe', 'lanche'].find(m => vaz.includes(m)), ordem = [...vaz.filter(m => m !== fecha), fecha], partes = vaz.reduce((a, m) => a + PARTE[m], 0), sobra = Math.max(0, M.k - ja.k), alvoDe = m => Math.max(M.k * PARTE[m] * .5, Math.min(M.k * PARTE[m] * 1.3, sobra * PARTE[m] / partes)), protDe = m => Math.max(0, M.p - ja.p) * PARTE[m] / partes, teto = M.k > 3000 ? .46 : .42;
  for (let n = 0; n < 260; n++) {
    const d = {}; let s = { ...ja }, ok = true, prots = [], torto = 0; for (const m of ordem) {
      const alvo = m === fecha ? Math.max(alvoDe(m) * (ja.k ? .92 : .74), Math.min(M.k * (fecha === 'almoco' ? teto : PARTE[m] * 1.35), M.k - s.k)) : alvoDe(m), x = umaRef(m, o, alvo, m === fecha ? Math.max(0, M.p - s.p) : protDe(m), P); if (!x) { ok = false; break; } d[m] = x.ref; s = mais(s, x.s); torto += Math.max(0, Math.abs(x.s.k - alvoDe(m)) / alvoDe(m) - .28) * 14 + Math.max(0, x.s.k / (M.k * PARTE[m]) - 1.4) * 90; if (x.f && (m === 'almoco' || m === 'janta')) prots.push(x.f.prot); }
    if (!ok) continue; const desvio = Math.abs(s.k - Math.max(M.k, ja.k)) / M.k * 100, v = desvio * 2.4 + Math.max(0, M.p - s.p) / M.p * 90 + Math.max(0, s.g - M.g * 1.15) / M.g * 24 + (prots[1] && prots[0] === prots[1] ? 9 : 0) + (d.almoco && d.janta && d.almoco.r === d.janta.r ? 60 : 0) + (d.cafe?.r && d.cafe.r === d.lanche?.r ? 40 : 0) + torto + r() * 3; if (v < nota) { nota = v; bom = d; }
  }
  if (!bom) return null; for (const m of vaz) { if (op.usaTem && bom[m].r) { const c = receitaDe(bom[m], op.tem, op.semCarne); bom[m].com = c.usa.filter(x => c.escolha.includes(x)); } if (op.semCarne) bom[m].sc = 1; } return { ...base, ...bom };
}
// troca uma refeição só, sem estragar a conta do dia
export function troca(d, m, op) {
  const M = op.meta || PADRAO, r = op.sorte || Math.random, resto = REFS.reduce((a, x) => x === m || !d[x] ? a : mais(a, somaRef(d[x])), Z()), alvo = Math.max(M.k * PARTE[m] * .75, Math.min(M.k * PARTE[m] * 1.35, M.k - resto.k)), pAlvo = Math.max(M.p * PARTE[m] * .8, M.p - resto.p), o = { ...op, sorte: r, fora: new Map(op.fora || []) }; for (const x of REFS) if (d[x]) o.fora.set(d[x].r || d[x].pr, 0);
  const P = { [m]: peneira(m, o) }; let bom = null, nota = 1e9; for (let n = 0; n < 60; n++) { const x = umaRef(m, o, alvo, pAlvo, P); if (!x || (x.ref.r || x.ref.pr) === (d[m]?.r || d[m]?.pr)) continue; const v = Math.abs(x.s.k + resto.k - M.k) / M.k * 100 + Math.max(0, pAlvo - x.s.p) / M.p * 40 + r() * 7; if (v < nota) { nota = v; bom = x.ref; } }
  if (bom?.r && op.usaTem) { const c = receitaDe(bom, op.tem, op.semCarne); bom.com = c.usa.filter(x => c.escolha.includes(x)); } if (bom && op.semCarne) bom.sc = 1; return bom || d[m];
}

/* ---------- pra mostrar e pra anotar ---------- */
export const tituloDe = (m, x) => x.ja ? 'O que você já anotou' : x.r ? RECEITAS.find(r => r.id === x.r).n : pronto(m, x.pr)?.[1] || 'Refeição';
export const minutosDe = x => x.r ? RECEITAS.find(r => r.id === x.r).min : 8;
const junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
const VARIOS = { pao: 'pães franceses', ovo: 'ovos cozidos', ovofrito: 'ovos fritos', ovomexido: 'ovos mexidos', torrada: 'torradas', banana: 'bananas', maca: 'maçãs', laranja: 'laranjas', tapioca: 'tapiocas' }, UM = { pao: 'um pão francês', ovo: 'um ovo cozido', ovofrito: 'um ovo frito', ovomexido: 'um ovo mexido', torrada: 'uma torrada', banana: 'uma banana', maca: 'uma maçã', laranja: 'uma laranja', tapioca: 'uma tapioca' };
export function ladosDe(x) { return junta((x.l || []).map(([f, q, u]) => { const c = COMIDAS.get(f); if (f === 'salada') return 'salada'; if (u === 'unidade' && UM[f]) return q > 1 ? `${medida(c, q, u).split(' ')[0]} ${VARIOS[f]}` : UM[f]; return `${medida(c, q, u)} de ${c.n.toLowerCase().replace(' branco', '').replace(' sem açúcar', '').replace('cuscuz de milho', 'cuscuz')}`; })); }
// vira item do diário: a receita e cada acompanhamento
export function itensDe(m, x) { const L = []; if (x.r) { const n = nutre(receitaDe(x, new Set(x.com || []), !!x.sc)), q = x.por || 1; L.push({ m, n: tituloDe(m, x), d: q === 1 ? '1 porção' : `${String(q).replace('.', ',')} porções`, f: 'r:' + x.r, q, u: 'porção', v: [n.k, n.p, n.c, n.g], k: Math.round(n.k * q), p: +(n.p * q).toFixed(1), c: +(n.c * q).toFixed(1), g: +(n.g * q).toFixed(1) }); } for (const [f, q, u] of x.l || []) { const c = COMIDAS.get(f); L.push({ m, n: c.n, d: medida(c, q, u), f, q, u, ...conta(c, q, u) }); } return L; }

/* ---------- lista de compras ---------- */
// como cada coisa é vendida: [tipo, gramas de cada, como se chama]. O que já vem cozido na receita vira o cru que se compra
const VENDE = {
  arrozp: ['kg', .36, 'Arroz'], arroz: ['kg', 1, 'Arroz'], integral: ['kg', .38, 'Arroz integral'], feijao: ['kg', .42, 'Feijão'], grao: ['un', 240, 'lata', 'Grão-de-bico'], lentilha: ['kg', 1, 'Lentilha'], ovo: ['un', 50, ''], pao: ['un', 50, ''], paoforma: ['un', 500, 'pacote'], wrap: ['un', 40, ''], atum: ['un', 120, 'lata'], sardinha: ['un', 85, 'lata'], milho: ['un', 170, 'lata'], ervilha: ['un', 170, 'lata'], molho: ['un', 300, 'sachê'], leite: ['un', 1000, 'litro'], creme: ['un', 200, 'caixinha'], requeijao: ['un', 200, 'copo'], iogurte: ['un', 170, 'pote'], lcoco: ['un', 200, 'garrafinha'], alho: ['un', 40, 'cabeça'], alface: ['un', 220, 'pé'], couve: ['un', 180, 'maço'], espinafre: ['un', 200, 'maço'], cheiro: ['un', 60, 'maço'], repolho: ['un', 900, ''], tomate: ['un', 120, ''], cebola: ['un', 100, ''], batata: ['kg', 1.15], cenoura: ['un', 90, ''], pimentao: ['un', 120, ''], abobrinha: ['un', 220, ''], berinjela: ['un', 270, ''], pepino: ['un', 200, ''], chuchu: ['un', 250, ''], limao: ['un', 60, ''], banana: ['un', 80, ''], maca: ['un', 130, ''], abacate: ['un', 200, ''], mamao: ['un', 300, ''], manga: ['un', 250, ''], beterraba: ['un', 110, ''], brocolis: ['un', 300, 'maço'], couveflor: ['un', 500, ''], palmito: ['un', 300, 'vidro'],
  aveia: ['un', 200, 'pacote'], amendoim: ['un', 250, 'pote'], cacau: ['un', 100, 'pacote'], chia: ['un', 150, 'pacote'], whey: ['un', 900, 'pote'], shoyu: ['un', 150, 'vidro'], mostarda: ['un', 200, 'frasco'], ketchup: ['un', 200, 'frasco'], maionese: ['un', 250, 'pote'], manteiga: ['un', 200, 'pote'], macarrao: ['un', 500, 'pacote'], lamen: ['un', 80, 'pacote'], farofa: ['un', 500, 'pacote'], trigo: ['un', 1000, 'pacote'], flocao: ['un', 500, 'pacote'], tapioca: ['un', 500, 'pacote'], fuba: ['un', 500, 'pacote'], azeitona: ['un', 100, 'sachê'], parmesao: ['un', 50, 'pacotinho'], batatapalha: ['un', 100, 'pacote'], pastel: ['un', 400, 'pacote'], cogumelo: ['un', 200, 'bandeja'],
};
const PLU = { lata: 'latas', pacote: 'pacotes', 'sachê': 'sachês', litro: 'litros', caixinha: 'caixinhas', copo: 'copos', pote: 'potes', garrafinha: 'garrafinhas', 'cabeça': 'cabeças', 'pé': 'pés', 'maço': 'maços', vidro: 'vidros', frasco: 'frascos', pacotinho: 'pacotinhos', bandeja: 'bandejas' };
// comida solta do cardápio → o que se compra
const COMPRA_LADO = { arroz: 'arrozp', integral: 'integral', feijao: 'feijao', salada: 'alface', pao: 'pao', paointegral: 'paoforma', ovo: 'ovo', ovofrito: 'ovo', ovomexido: 'ovo', cafeleite: 'leite', iogurte: 'iogurte', banana: 'banana', maca: 'maca', mamao: 'mamao', aveia: 'aveia', pastaamendoim: 'amendoim', queijo: 'queijo', ricota: 'ricota', requeijao: 'requeijao', manteiga: 'manteiga', peru: 'peru', tapioca: 'tapioca', cuscuz: 'flocao' }, SOLTO = { minas: ['Queijo minas', 300, 'peça'], laranja: ['Laranja', 130, ''], granola: ['Granola', 250, 'pacote'], torrada: ['Torrada', 140, 'pacote'], pipoca: ['Milho de pipoca', 500, 'pacote'], caju: ['Castanha', 100, 'pacote'], sucolaranja: ['Laranja', 90, ''], cafe: ['Café', 500, 'pacote'] };
const quilo = g => g > 950 ? `${(Math.ceil(g / 100 - .01) / 10).toLocaleString('pt-BR')} kg` : `${Math.max(50, Math.ceil(g / 50 - .01) * 50)} g`;
// dias: lista de cardápios. pessoas: pra quantas. tem: o que já está em casa não entra
export function compras(dias, { pessoas = 1, tem = new Set(), semCarne = false } = {}) {
  const S = new Map(), T = new Map(), poe = (id, g) => S.set(id, (S.get(id) || 0) + g), solta = (n, g) => T.set(n, (T.get(n) || 0) + g);
  for (const d of dias) for (const m of REFS) { const x = d?.[m]; if (!x || x.feito || x.ja) continue; if (x.r) { const c = receitaDe(x, new Set(x.com || []), semCarne || !!x.sc); for (const i of ingredientes(c, (x.por || 1) * pessoas)) { if (i.basico || i.extra || i.opcional && !/^(?:alho|cebola|limao)$/.test(i.id)) continue; poe(i.id, gramas(i.id, i.q, i.un) || 0); } } for (const [f, q, u] of x.l || []) { const c = COMIDAS.get(f), g = (u === 'g' || u === 'ml' ? q : q * (c.un[u] || 0)) * pessoas; if (COMPRA_LADO[f]) poe(COMPRA_LADO[f], f === 'cafeleite' ? g * .6 : f === 'salada' ? g : g); else if (SOLTO[f]) solta(f, f === 'sucolaranja' ? g * 1.6 : g); } }
  if (S.has('arroz') && S.has('arrozp')) { S.set('arroz', S.get('arroz') + S.get('arrozp') * .36); S.delete('arrozp'); }
  const L = []; for (const [id, g] of S) { if (tem.has(id) || !g) continue; const v = VENDE[id], g0 = ING[id].g; if (!v) { L.push({ nome: maiuscula(nome(id)), qtd: quilo(g), g: g0 }); continue; } if (v[0] === 'kg') { L.push({ nome: v[2] || maiuscula(nome(id)), qtd: quilo(g * v[1]), g: g0 }); continue; } const n = Math.max(1, Math.ceil(g / v[1] - .15)); L.push({ nome: v[3] || maiuscula(nome(id)), qtd: v[2] ? `${n} ${n > 1 ? PLU[v[2]] : v[2]}` : String(n), g: g0 }); }
  const lar = T.get('sucolaranja'); if (lar) { T.set('laranja', (T.get('laranja') || 0) + lar); T.delete('sucolaranja'); } for (const [f, g] of T) { const [n, u, t] = SOLTO[f], q = Math.max(1, Math.ceil(g / u - .1)); L.push({ nome: n, qtd: t ? `${q} ${q > 1 ? t + 's' : t}` : String(q), g: f === 'laranja' ? 'horta' : 'armario' }); }
  const O = { horta: 0, carne: 1, frio: 2, armario: 3 }; return L.sort((a, b) => O[a.g] - O[b.g] || a.nome.localeCompare(b.nome, 'pt'));
}
