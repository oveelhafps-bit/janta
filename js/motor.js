// Escolhe três jantas com o que a pessoa tem. Roda no aparelho.
import { ING, RECEITAS, BASICO } from './receitas.js';

const lista = x => Array.isArray(x) ? x : [x];
export const nome = id => ING[id]?.n || BASICO[id] || id;

// Para cada item exigido, escolhe o que a pessoa tem; se não tem nenhum, fica o primeiro como falta.
export function encaixa(r, tem, semCarne) {
  const usado = new Set(), escolha = [], falta = [];
  for (const g of r.precisa) {
    const op = lista(g).filter(x => !(semCarne && ING[x].c));
    if (!op.length) return null;
    const s = op.find(x => tem.has(x) && !usado.has(x)) || op.find(x => tem.has(x));
    if (s) { usado.add(s); escolha.push(s); } else { escolha.push(op[0]); falta.push({ id: op[0], ou: op.slice(1, 3) }); }
  }
  const extras = r.combina.filter(x => tem.has(x) && !usado.has(x) && !(semCarne && ING[x].c));
  return { r, escolha, falta, extras, usa: [...usado, ...extras] };
}

const FAMILIA = { macarrao: 'massa', lamen: 'massa', arrozp: 'arroz', arroz: 'arroz', pao: 'pao', paoforma: 'pao', tapioca: 'goma', flocao: 'goma' };
const base = c => c.escolha.map(x => FAMILIA[x]).find(Boolean) || (/sopa|caldo|canja|creme/.test(c.r.id) ? 'sopa' : c.escolha.find(x => ING[x].c) || c.escolha[0]);

export function sugere(temLista, { semCarne = false, tempo = 0, pula = [] } = {}) {
  const tem = new Set(temLista), fora = new Set(pula);
  const c = RECEITAS.filter(r => (!tempo || r.min <= tempo) && !fora.has(r.id)).map(r => encaixa(r, tem, semCarne)).filter(Boolean).map(x => {
    const n = x.r.precisa.length, feitos = n - x.falta.length;
    // faltar pesa muito; usar mais do que a pessoa tem é bom; demorar demais é ruim
    x.nota = feitos / n * 60 - x.falta.length * 34 + Math.min(x.usa.length, 6) * 5 + n * 2 - Math.max(0, x.r.min - 20) * .35 + (x.usa.some(i => ING[i].g === 'carne') ? 4 : 0);
    if (tem.has(x.escolha[0])) x.nota += 6;
    // prioriza o que estraga primeiro
    x.nota += x.usa.filter(i => /^(peixe|camarao|frango|carne|moida|espinafre|alface|cogumelo|brocolis|creme)$/.test(i)).length * 2;
    return x;
  }).filter(x => x.r.precisa.length > x.falta.length || !tem.size).sort((a, b) => b.nota - a.nota);
  const out = [], bases = {};
  for (const x of c) { const b = base(x); if ((bases[b] || 0) >= 1 && c.some(y => !out.includes(y) && y !== x && !bases[base(y)] && y.falta.length <= x.falta.length && y.nota > x.nota - 24)) continue; bases[b] = (bases[b] || 0) + 1; out.push(x); if (out.length === 3) break; }
  for (const x of c) { if (out.length === 3) break; if (!out.includes(x)) out.push(x); }
  return out;
}

const FR = { 0.25: '¼', 0.5: '½', 0.75: '¾', 0.33: '⅓', 0.67: '⅔' };
export function numero(q) {
  if (q >= 20) return String(Math.round(q / 10) * 10);
  const i = Math.floor(q + .02), f = Math.round((q - i) * 4) / 4; if (f === 0) return String(i || 1); if (f === 1) return String(i + 1);
  return (i || '') + FR[f];
}
const PLURAL = { 'xícara de': 'xícaras de', 'xícaras de': 'xícaras de', 'colher (sopa) de': 'colheres (sopa) de', 'colher (chá) de': 'colheres (chá) de', 'lata de': 'latas de', 'copo de': 'copos de', 'sachê de': 'sachês de', 'caixinha de': 'caixinhas de', 'pacote de': 'pacotes de', 'maço de': 'maços de', 'punhado de': 'punhados de', 'porção de': 'porções de', 'litro de': 'litros de', 'dentes de': 'dentes de' };
const SING = { 'xícaras de': 'xícara de', 'colheres (sopa) de': 'colher (sopa) de', 'dentes de': 'dente de', 'fatias de': 'fatia de', 'rodelas de': 'rodela de', 'latas de': 'lata de', 'pedaços de': 'pedaço de', 'filés de': 'filé de' };

// A medida foi escrita pro primeiro da lista. Trocou o ingrediente, mudam a medida e o corte.
const CORTE = { milho: '', ervilha: '', espinafre: '', moida: '', brocolis: 'em buquês pequenos', repolho: 'em tirinhas', couve: 'em tirinhas', tomate: 'picado', cogumelo: 'fatiado' };
const TORTA = { presunto: 'picado', queijo: 'picado', salsicha: 'picada', moida: 'já refogada' }, soq = (...a) => () => a;
const MEDIDA = {
  tomate: { 'sachê de': q => [q * 4, '', 'picados'], 'xícara de': (q, r) => [2, '', /^pizza/.test(r) ? 'em rodelas finas' : 'bem picados'], 'fatias de': q => [q, 'rodelas de'] },
  molho: { '': q => q > 1 ? [1, 'sachê de'] : [.5, 'xícara de'] }, paoforma: { '': q => [q > 4 ? q : q * 2, 'fatias de'] }, pao: { 'fatias de': q => [q / 2, '', 'aberto ao meio'] },
  ovo: { 'fatias de': (q, r) => [1, '', r === 'misto' ? 'frito' : 'mexido'], 'lata de': soq(2, '', 'cozidos'), 'g de': soq(2, '', 'cozidos') },
  manteiga: { 'punhado de': soq(1, 'colher (sopa) de'), 'xícara de': soq(3, 'colheres (sopa) de'), 'g de': soq(3, 'colheres (sopa) de') },
  atum: { 'fatias de': soq(3, 'colheres (sopa) de', 'escorrido'), 'xícaras de': soq(2, 'latas de', 'escorrido'), 'g de': soq(1, 'lata de', 'escorrido') }, sardinha: { 'xícaras de': soq(2, 'latas de', 'escorrida'), 'g de': soq(1, 'lata de', 'escorrida') },
  frango: { 'fatias de': soq(3, 'colheres (sopa) de', 'cozido e desfiado') }, grao: { 'g de': soq(1, 'xícara de', 'cozido e escorrido') }, queijo: { 'lata de': soq(100, 'g de', 'em cubos'), 'g de': q => [q, 'g de', q === 200 ? 'em cubos' : ''] },
  requeijao: { 'fatias de': soq(2, 'colheres (sopa) de'), 'caixinha de': soq(1, 'copo de') }, creme: { 'colheres (sopa) de': soq(.5, 'caixinha de') }, arrozp: { 'xícara de': q => [q * 2, 'xícara de'] }, arroz: { 'punhado de': soq(.5, 'xícara de') },
};
function acerta(r, id, q, un, det = '') {
  const t = MEDIDA[id]?.[un]?.(q, r); if (t) return [t[0], t[1], t[2] || '']; if (r === 'torta') return [q, un, TORTA[id] ?? det];
  if (/^em |fatiad|rasgad/.test(det) && id in CORTE && !(id === 'tomate' && r === 'saladagrao')) det = CORTE[id]; if (ING[id].a === 'a') det = det.replace(/\b(picad|fatiad|cozid|escorrid|ralad|desfiad)o\b/g, '$1a'); return [q, un, det];
}

export function ingredientes(c, porcoes) {
  const k = porcoes / c.r.por, tem = new Set(c.usa), falta = new Set(c.falta.map(f => f.id));
  const l = c.r.ing.map(([q, un, o, det]) => {
    const id = typeof o === 'number' ? c.escolha[o] : o, ops = typeof o === 'number' && c.r.precisa[o]; if (Array.isArray(ops) && id !== ops[0]) [q, un, det] = acerta(c.r.id, id, q, un, det);
    const v = q * k, num = numero(v), muitos = v >= 1.75;
    const u = un ? (muitos ? PLURAL[un] || un : v <= 1.2 ? SING[un] || un : un) : '';
    const n = !un && muitos ? ING[id]?.p || nome(id) : nome(id);
    const basico = id in BASICO, opcional = !basico && typeof o !== 'number' && !tem.has(id) && !c.escolha.includes(id);
    return { id, txt: `${num} ${u ? u + ' ' : ''}${n}`, det: det || '', falta: falta.has(id), opcional, basico };
  });
  const ja = new Set(l.map(x => x.id));
  for (const e of c.extras) if (!ja.has(e)) l.push({ id: e, txt: maiuscula(nome(e)), det: 'a gosto', extra: true });
  return l;
}
export const maiuscula = s => s[0].toUpperCase() + s.slice(1);

export const passos = c => c.r.passos.map(p => typeof p === 'function' ? p(c.escolha) : p).filter(Boolean).map(p => Array.isArray(p) ? { t: p[0], m: p[1] } : { t: p }).map(p => ({ m: p.m || 0, t: p.t.replace(/\{(\d)(n?)\}/g, (_, i, n) => { const x = ING[c.escolha[i]]; return n ? x.n : `${x.a} ${x.n}`; }).replace(/(^|[.!?]\s+)([a-zà-ú])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bde o\b/g, 'do').replace(/\bde a\b/g, 'da').replace(/\bem o\b/g, 'no').replace(/\bem a\b/g, 'na') }));

// Entende "tenho ovo, arroz de ontem, queijo e uns tomates"
export const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const OUTROS = { arrozp: ['arroz pronto', 'arroz de ontem', 'arroz cozido', 'sobra de arroz', 'arroz'], arroz: ['arroz cru'], feijao: ['feijao'], carne: ['bifes?', 'carne(?! moida| de sol| seca)', 'alcatra', 'patinho', 'contrafile', 'file mignon', 'coxao mole'], moida: ['carne moida', 'moida'], frango: ['frango', 'peito de frango', 'sobrecoxas?', 'coxas?'], linguica: ['linguicas?', 'calabresa'], queijo: ['queijos?(?! ralado)', 'mussarela', 'mucarela', 'coalho', 'prato'], parmesao: ['queijo ralado', 'parmesao'], requeijao: ['requeijao', 'catupiry', 'cream cheese'], manteiga: ['manteiga', 'margarina'], creme: ['creme de leite'], leite: ['leite(?! de coco| condensado)'], cheiro: ['cheiro[- ]verde', 'salsinha', 'cebolinha', 'coentro', 'salsa'], macarrao: ['macarrao(?! instantaneo)', 'espaguete', 'penne', 'parafuso', 'talharim', 'massa'], lamen: ['macarrao instantaneo', 'miojo', 'lamen', 'nissin'], pao: ['pao(?! de forma| de queijo| de hamburguer)', 'paes'], paoforma: ['pao de forma', 'pao de hamburguer', 'pao integral'], tapioca: ['tapioca', 'goma'], flocao: ['flocao', 'cuscuz', 'fuba'], farofa: ['farinha de mandioca', 'farofa'], trigo: ['farinha(?! de mandioca| de rosca)', 'trigo'], mandioca: ['mandioca(?! )', 'aipim', 'macaxeira'], batatadoce: ['batata[- ]doce'], batatapalha: ['batata palha'], batata: ['batatas?(?![- ]doce| palha)'], cogumelo: ['cogumelos?', 'champignon', 'shimeji', 'shitake'], molho: ['(?:molho|extrato|polpa|passata|sugo) de tomate', 'molho', 'extrato'], tomate: ['tomates?'], grao: ['grao[- ]de[- ]bico'], ovo: ['ovos?'], limao: ['limao', 'limoes'], pimentao: ['pimentao', 'pimentoes'], peixe: ['peixes?', 'tilapia', 'merluza', 'salmao', 'pescada'], camarao: ['camarao', 'camaroes'] };
export function leIngredientes(txt) {
  let n = ' ' + limpo(txt).replace(/[.,;:!?\n]+/g, ' , ') + ' '; const out = [];
  const ordem = Object.keys(ING).map(id => [id, OUTROS[id] || [limpo(ING[id].n), limpo(ING[id].p)]]);
  const pares = ordem.flatMap(([id, ps]) => ps.map(p => [id, p])).sort((a, b) => b[1].replace(/\(.*?\)/g, '').length - a[1].replace(/\(.*?\)/g, '').length);
  for (const [id, p] of pares) { const re = new RegExp(`\\b${p.replace('(?! )', '')}\\b`, 'g'); if (re.test(n)) { if (!out.includes(id)) out.push(id); n = n.replace(re, ' , '); } }
  return out;
}
export { ING, RECEITAS };
