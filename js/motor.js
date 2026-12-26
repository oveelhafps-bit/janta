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

const FAMILIA = { macarrao: 'massa', lamen: 'massa', arrozp: 'arroz', arroz: 'arroz', pao: 'pao', paoforma: 'pao', tapioca: 'goma', flocao: 'goma', fuba: 'goma', wrap: 'pao', pastel: 'pao' };
const base = c => c.escolha.map(x => FAMILIA[x]).find(Boolean) || (/sopa|caldo|canja|creme|salada|caesar|salpicao/.test(c.r.id) ? 'sopa' : c.escolha.find(x => ING[x].c) || c.escolha[0]);

// so: filtro a mais (o modo fit usa). lanche: café e tarde só entram quando pedem
export function sugere(temLista, { semCarne = false, tempo = 0, pula = [], so = null, lanche = false } = {}) {
  const tem = new Set(temLista), fora = new Set(pula);
  const c = RECEITAS.filter(r => (!tempo || r.min <= tempo) && !fora.has(r.id) && (lanche || r.quando !== 'lanche')).map(r => encaixa(r, tem, semCarne)).filter(x => x && (!so || so(x))).map(x => {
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
const PLURAL = { 'garrafinha de': 'garrafinhas de', 'pote de': 'potes de', 'pé de': 'pés de', 'xícara de': 'xícaras de', 'xícaras de': 'xícaras de', 'colher (sopa) de': 'colheres (sopa) de', 'colher (chá) de': 'colheres (chá) de', 'lata de': 'latas de', 'copo de': 'copos de', 'sachê de': 'sachês de', 'caixinha de': 'caixinhas de', 'pacote de': 'pacotes de', 'maço de': 'maços de', 'punhado de': 'punhados de', 'porção de': 'porções de', 'litro de': 'litros de', 'dentes de': 'dentes de' };
const SING = { 'copos de': 'copo de', 'potes de': 'pote de', 'pacotes de': 'pacote de', 'discos de': 'disco de', 'folhas de': 'folha de', 'xícaras de': 'xícara de', 'colheres (sopa) de': 'colher (sopa) de', 'dentes de': 'dente de', 'fatias de': 'fatia de', 'rodelas de': 'rodela de', 'latas de': 'lata de', 'pedaços de': 'pedaço de', 'filés de': 'filé de' };

// A medida foi escrita pro primeiro da lista. Trocou o ingrediente, mudam a medida e o corte.
const CORTE = { milho: '', ervilha: '', espinafre: '', moida: '', brocolis: 'em buquês pequenos', repolho: 'em tirinhas', couve: 'em tirinhas', tomate: 'picado', cogumelo: 'fatiado' };
const TORTA = { presunto: 'picado', queijo: 'picado', salsicha: 'picada', moida: 'já refogada' }, soq = (...a) => () => a;
const LATA = soq(1, 'lata de'), CARNE_FINA = soq(2, '', 'finos'), RALADO = soq(1, '', 'amanhecido, ralado');
const MEDIDA = {
  integral: { 'g de': soq(2, 'xícaras de') }, espinafre: { '': soq(1, 'xícara de', 'picado') }, banana: { 'xícara de': soq(1, '', 'picada'), 'xícaras de': q => [q, '', 'bem maduras'] }, maca: { 'xícara de': soq(1, '', 'picada') }, morango: { '': soq(1, 'xícara de', 'picado') }, iogurte: { 'copo de': soq(1, 'copo de'), '': soq(4, 'colheres (sopa) de') }, ricota: { 'g de': q => [q, 'g de', 'esfarelada'] },
  macarrao: { 'pacotes de': soq(250, 'g de') }, carne: { 'filés de': CARNE_FINA }, milho: { '': (q, r) => r === 'pastaatum' ? [3, 'colheres (sopa) de'] : [1, 'lata de'], 'copo de': LATA }, ervilha: { '': LATA }, repolho: { '': q => [q, 'xícaras de', 'em tirinhas'] }, alface: { '': soq(4, 'folhas de') }, mandioca: { '': soq(500, 'g de', 'em pedaços') },
  chia: { 'colheres (sopa) de': soq(1, 'colher (sopa) de') }, alho: { 'punhado de': soq(3, 'dentes de', 'picados') }, ketchup: { 'xícara de': soq(3, 'colheres (sopa) de') }, lentilha: { 'lata de': soq(.75, 'xícara de', 'crua, depois cozida') }, feijao: { 'lata de': soq(1.5, 'xícara de', 'escorrido') }, shoyu: { '': soq(2, 'colheres (sopa) de') }, mostarda: { '': soq(1, 'colheres (sopa) de') }, limao: { 'colheres (sopa) de': soq(.5, ''), 'pote de': soq(1, '') }, leite: { 'caixinha de': soq(1, 'copo de'), 'pote de': soq(1, 'copo de') }, lcoco: { 'copo de': soq(1, 'garrafinha de'), 'pote de': soq(1, 'garrafinha de') }, wrap: { 'fatias de': q => [q / 2, ''] }, presunto: { 'lata de': soq(150, 'g de', 'em cubos') },
  tomate: { 'sachê de': q => [q * 4, '', 'picados'], 'xícara de': (q, r) => [2, '', /^pizza/.test(r) ? 'em rodelas finas' : 'bem picados'], 'fatias de': q => [q, 'rodelas de'], 'colheres (sopa) de': soq(1, '', 'em rodelas finas') },
  molho: { '': q => q > 1 ? [1, 'sachê de'] : [.5, 'xícara de'] }, paoforma: { '': q => [q > 4 ? q : q * 2, 'fatias de'] }, pao: { 'fatias de': q => [q / 2, '', 'pra abrir no meio'], 'colheres (sopa) de': RALADO, 'xícara de': RALADO },
  ovo: { 'filé de': soq(2, ''), 'caixinha de': soq(2, '', 'batidos'), 'fatias de': (q, r) => [1, '', r === 'misto' ? 'frito' : 'mexido'], 'lata de': soq(2, '', 'cozidos'), 'g de': (q, r) => /^chuchu|^vagem/.test(r) ? [3, ''] : r === 'integraltigela' ? [3, '', 'batidos'] : [2, '', 'cozidos'] },
  manteiga: { 'punhado de': soq(1, 'colher (sopa) de'), 'xícara de': soq(3, 'colheres (sopa) de'), 'g de': soq(3, 'colheres (sopa) de') },
  atum: { 'fatias de': soq(3, 'colheres (sopa) de', 'escorrido'), 'xícaras de': soq(2, 'latas de', 'escorrido'), 'g de': soq(1, 'lata de', 'escorrido') }, sardinha: { 'xícaras de': soq(2, 'latas de', 'escorrida'), 'g de': soq(1, 'lata de', 'escorrida') },
  frango: { 'lata de': soq(200, 'g de', 'cozido e desfiado'), 'latas de': soq(300, 'g de', 'cozido e desfiado'), 'fatias de': soq(3, 'colheres (sopa) de', 'cozido e desfiado') }, grao: { 'g de': soq(1, 'xícara de', 'cozido e escorrido') }, queijo: { 'lata de': soq(100, 'g de', 'em cubos'), 'g de': q => [q, 'g de', q === 200 ? 'em cubos' : ''], 'colheres (sopa) de': q => [q, 'colheres (sopa) de', 'ralado'] },
  requeijao: { 'copo de': (q, r) => /^creme/.test(r) ? [3, 'colheres (sopa) de'] : null, 'g de': soq(4, 'colheres (sopa) de'), 'fatias de': soq(2, 'colheres (sopa) de'), 'caixinha de': soq(1, 'copo de') }, creme: { 'copo de': soq(1, 'caixinha de'), 'xícaras de': soq(1, 'caixinha de'), 'colheres (sopa) de': q => q > 3 && [.5, 'caixinha de'] }, camarao: { 'g de': q => [q, 'g de', 'limpo'] }, aveia: { '': soq(4, 'colheres (sopa) de', 'em flocos finos'), 'xícara de': q => [q, 'xícara de', 'em flocos finos'] }, arrozp: { 'g de': (q, r) => r === 'marmita' ? [2, 'xícaras de'] : null, 'xícara de': (q, r) => /^(?:pimentaorecheado|pfleve)$/.test(r) ? null : [q * 2, 'xícara de'], 'xícaras de': (q, r) => r === 'bolinhoatum' ? [q, 'xícaras de', 'bem amassado'] : null }, arroz: { 'punhado de': soq(.5, 'xícara de') },
};
function acerta(r, id, q, un, det = '') {
  const t = MEDIDA[id]?.[un]?.(q, r); if (t) return [t[0], t[1], t[2] || '']; if (r === 'torta') return [q, un, TORTA[id] ?? det];
  if (/flocos/.test(det) && id !== 'aveia' || /^(milho|ervilha|moida)$/.test(id) && /picad|desfiad|cozid/.test(det)) det = id === 'milho' && /escorr/.test(det) ? 'escorrido' : ''; if (id === 'feijao' && /cozid|picad/.test(det)) det = 'escorrido'; if (id === 'molho' && /picad/.test(det)) det = ''; if (id === 'presunto' && /desfiad/.test(det)) det = 'picado';
  if (/^em |fatiad|rasgad/.test(det) && id in CORTE && !(id === 'tomate' && r === 'saladagrao')) det = CORTE[id]; if (ING[id].a === 'a') det = det.replace(/\b(picad|fatiad|cozid|escorrid|ralad|desfiad|batid)o(s?)\b/g, '$1a$2');
  if (id === 'parmesao' && /ralad|fatias/.test(det) || id === 'moida' && det === 'picada') det = ''; return [q, un, det];
}

export function ingredientes(c, porcoes) {
  const k = porcoes / c.r.por, tem = new Set(c.usa), falta = new Set(c.falta.map(f => f.id));
  const l = c.r.ing.map(([q, un, o, det]) => {
    const id = typeof o === 'number' ? c.escolha[o] : o, ops = typeof o === 'number' && c.r.precisa[o]; if (Array.isArray(ops) && id !== ops[0]) [q, un, det] = acerta(c.r.id, id, q, un, det);
    const v = q * k, num = numero(v), muitos = v >= 1.75;
    const u = un ? (muitos ? PLURAL[un] || un : v <= 1.2 ? SING[un] || un : un) : '';
    const n = un ? nome(id) : muitos ? ING[id]?.p || nome(id) : ING[id]?.u || nome(id);
    const basico = id in BASICO, opcional = !basico && typeof o !== 'number' && !tem.has(id) && !c.escolha.includes(id);
    return { id, q: v, un, txt: `${num} ${u ? u + ' ' : ''}${n}`, det: det || '', falta: falta.has(id), opcional, basico };
  });
  const ja = new Set(l.map(x => x.id));
  for (const e of c.extras) if (!ja.has(e)) l.push({ id: e, txt: maiuscula(nome(e)), det: 'a gosto', extra: true });
  return l;
}
export const maiuscula = s => s[0].toUpperCase() + s.slice(1);

export const passos = c => c.r.passos.map(p => typeof p === 'function' ? p(c.escolha) : p).filter(Boolean).map(p => Array.isArray(p) ? { t: p[0], m: p[1] } : { t: p }).map(p => ({ m: p.m || 0, t: p.t.replace(/\{(\d)(n?)\}/g, (_, i, n) => { const x = ING[c.escolha[i]]; const m = x.n.replace(/ (pronto|natural)$/, ''); return n ? m : `${x.a} ${m}`; }).replace(/(^|[.!?]\s+)([a-zà-ú])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bde ([oa])(?= )/g, 'd$1').replace(/\bem ([oa])(?= )/g, 'n$1') }));

// Entende "tenho ovo, arroz de ontem, queijo e uns tomates"
export const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const OUTROS = { arrozp: ['arroz pronto', 'arroz de ontem', 'arroz cozido', 'sobra de arroz', 'arroz'], arroz: ['arroz cru'], feijao: ['feijao'], porco: ['bistecas? de porco', 'bistecas?', 'carne de porco', 'costelinhas?', 'lombo', 'pernil', 'porco'], couveflor: ['couve[- ]flor'], couve: ['couve(?![- ]flor)', 'couves'], mostarda: ['mostarda'], lcoco: ['leite de coco'], fuba: ['fuba'], palmito: ['palmitos?'], wrap: ['pao folha', 'pao sirio', 'pao arabe', 'tortilhas?', 'rap ?10', 'wraps?'], pastel: ['massa de pastel', 'massa pra pastel', 'pastel'], quiabo: ['quiabos?'], chuchu: ['chuchus?'], carne: ['bifes?', 'carne(?! moida| de sol| seca| de porco)', 'alcatra', 'patinho', 'contrafile', 'file mignon', 'coxao mole'], moida: ['carne moida', 'moida'], frango: ['frango', 'peito de frango', 'sobrecoxas?', 'coxas?'], linguica: ['linguicas?', 'calabresa'], queijo: ['queijos?(?! ralado)', 'mussarela', 'mucarela', 'coalho', 'prato'], parmesao: ['queijo ralado', 'parmesao'], requeijao: ['requeijao', 'catupiry', 'cream cheese'], manteiga: ['manteiga', 'margarina'], creme: ['creme de leite'], leite: ['leite(?! de coco| condensado)'], cheiro: ['cheiro[- ]verde', 'salsinha', 'cebolinha', 'coentro', 'salsa'], macarrao: ['macarrao(?! instantaneo)', 'espaguete', 'penne', 'parafuso', 'talharim', 'massa'], lamen: ['macarrao instantaneo', 'miojo', 'lamen', 'nissin'], pao: ['pao(?! de forma| de queijo| de hamburguer| folha| sirio| arabe)', 'paes'], paoforma: ['pao de forma', 'pao de hamburguer', 'pao integral'], tapioca: ['tapioca', 'goma'], flocao: ['flocao', 'cuscuz'], farofa: ['farinha de mandioca', 'farofa'], trigo: ['farinha(?! de mandioca| de rosca)', 'trigo'], mandioca: ['mandioca(?! )', 'aipim', 'macaxeira'], batatadoce: ['batatas?[- ]doces?'], batatapalha: ['batata palha'], batata: ['batatas?(?![- ]doces?| palha)'], cogumelo: ['cogumelos?', 'champignon', 'shimeji', 'shitake'], molho: ['(?:molho|extrato|polpa|passata|sugo) de tomate', 'molho', 'extrato'], tomate: ['tomates?'], grao: ['grao[- ]de[- ]bico'], ovo: ['ovos?'], limao: ['limao', 'limoes'], pimentao: ['pimentao', 'pimentoes'], peixe: ['peixes?', 'tilapia', 'merluza', 'salmao', 'pescada'], camarao: ['camarao', 'camaroes'], iogurte: ['iogurtes?(?: natural)?'], ricota: ['ricota', 'cottage'], integral: ['arroz integral'], amendoim: ['(?:pasta|manteiga) de amendoim', 'amendoim'], abacate: ['abacates?', 'avocado'], maca: ['macas?'], morango: ['morangos?'], mamao: ['mamao(?: papaia| formosa)?', 'mamoes', 'papaia'], manga: ['mangas?'], beterraba: ['beterrabas?'], vagem: ['vagens', 'vagem'], peru: ['(?:peito|blanquet) de peru', 'peru'], cacau: ['(?:cacau|chocolate) em po', 'cacau'], chia: ['(?:semente de )?chia'], whey: ['whey(?: protein)?', 'proteina em po'] };
const PARES = Object.keys(ING).flatMap(id => (OUTROS[id] || [limpo(ING[id].n), limpo(ING[id].p)]).map(p => [id, p])).sort((a, b) => b[1].replace(/\(.*?\)/g, '').length - a[1].replace(/\(.*?\)/g, '').length).map(([id, p]) => [id, new RegExp(`\\b${p.replace('(?! )', '')}\\b`, 'g')]);
function acha(txt) { let n = ' ' + limpo(txt).replace(/[.,;:!?\n]+/g, ' , ') + ' '; const out = []; for (const [id, re] of PARES) { re.lastIndex = 0; if (re.test(n)) { if (!out.includes(id)) out.push(id); n = n.replace(re, ' , '); } } return [out, n]; }
export const leIngredientes = txt => acha(txt)[0];
// no passo, "o arroz" é o arroz que a receita usa: pronto, cru ou integral
const IRMAO = { arrozp: ['arroz', 'integral'], arroz: ['arrozp', 'integral'], carne: ['moida'], queijo: ['parmesao'], farofa: ['trigo'], trigo: ['farofa'], pao: ['paoforma', 'wrap'], macarrao: ['lamen'] }, SO_AVISO = /(?:Ficam|Maionese em|Folha|Não ponha)[^.]*\./g;
export const citados = (t, usados) => [...new Set(leIngredientes(t.replace(SO_AVISO, '')).map(x => usados.has(x) ? x : (IRMAO[x] || []).find(y => usados.has(y)) || x))].filter(x => usados.has(x)).slice(0, 7);

// Na voz, o que não bateu certinho é comparado pelo som: "cove" é couve, "berengela" é berinjela
const VOZ = 'ovo, ovos, arroz, feijão, queijo, queijo ralado, muçarela, requeijão, catupiry, manteiga, margarina, creme de leite, leite, leite de coco, frango, peito de frango, sobrecoxa, carne, carne moída, bife, alcatra, patinho, porco, bisteca, costelinha, linguiça, calabresa, bacon, presunto, salsicha, atum, sardinha, peixe, tilápia, merluza, camarão, tomate, cebola, alho, batata, batata doce, batata palha, cenoura, abobrinha, berinjela, brócolis, couve, couve flor, repolho, espinafre, alface, pepino, pimentão, abóbora, chuchu, quiabo, mandioca, macaxeira, milho, ervilha, palmito, cogumelo, champignon, azeitona, limão, banana, maçã, cheiro verde, salsinha, cebolinha, coentro, macarrão, espaguete, macarrão instantâneo, miojo, pão francês, pão, pão de forma, pão folha, pão sírio, farinha de trigo, farinha de mandioca, farofa, fubá, cuscuz, flocão, tapioca, aveia, lentilha, grão de bico, molho de tomate, extrato de tomate, maionese, mostarda, shoyu, massa de pastel, tortilha, iogurte, ricota, arroz integral, pasta de amendoim, abacate, morango, mamão, manga, beterraba, vagem, peito de peru, cacau em pó, cacau, chia, whey';
const COMUM = new Set('tem tenho tinha ainda aqui ali la em casa na no geladeira freezer armario so um uma uns umas dois duas tres quatro cinco seis pouco pouca resto restinho sobrou sobra meio meia metade lata latas pacote pacotes caixa caixinha saco pote vidro quilo quilos grama gramas litro fatia fatias pedaco pedacos maco dente dentes cabeca colher copo xicara mais menos e ou com sem de da do das dos pra para a o as os que acho tambem cheio cheia vazio vazia certo certa pronto pronta isso nada coisa coisas fruta frutas verdura verduras legume legumes comida janta fazer faco quero queria posso hoje ontem amanha novo nova fresco fresca congelado congelada maduro madura grande pequeno bom boa meu minha ver bem muito muita eu voce ele ela ta to pode falar fala oi ok sim nao e uns ralado cozido cozida cru crua desfiado frito assado'.split(' '));
export const som = s => limpo(s.replace(/ç/gi, 'ss')).replace(/[^a-z]/g, '').replace(/ch|sh/g, 'x').replace(/lh/g, 'L').replace(/nh/g, 'N').replace(/qu(?=[ei])|q/g, 'k').replace(/gu(?=[ei])/g, 'G').replace(/g(?=[ei])/g, 'j').replace(/G/g, 'g').replace(/s?c(?=[ei])/g, 's').replace(/ck?|k/g, 'k').replace(/z/g, 's').replace(/y/g, 'i').replace(/ou/g, 'o').replace(/ei/g, 'e').replace(/h/g, '').replace(/(.)\1+/g, '$1').replace(/l(?=[^aeiou]|$)/g, 'u').replace(/e$/, 'i').replace(/o$/, 'u');
export const dist = (a, b) => { let l = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(n[j - 1] + 1, l[j] + 1, l[j - 1] + (a[i - 1] !== b[j - 1])); l = n; } return l[b.length]; };
let SONS = null; const osso = s => s.replace(/[aeiou]/g, '');
export function leFalado(txt) {
  const [out, resto] = acha(txt); SONS ||= [...VOZ.split(', ').map(v => [leIngredientes(v)[0], som(v)]), ['quiabo', som('diabo')]].filter(x => x[0]);
  for (const parte of resto.split(',')) {
    const W = parte.split(' ').filter(Boolean), usado = new Set();
    for (const n of [3, 2, 1]) for (let i = 0; i + n <= W.length; i++) {
      const J = W.slice(i, i + n); if (J.some((_, k) => usado.has(i + k)) || J.every(w => COMUM.has(w)) || n > 1 && COMUM.has(J[0]) && COMUM.has(J.at(-1))) continue; const s = som(J.join('')); if (s.length < 3) continue;
      let m = null, mv = 9; for (const [id, t] of SONS) { if (Math.abs(t.length - s.length) > 2 && !(s.length >= 5 && t.startsWith(s)) && !s.includes(t)) continue; const d = s === t ? 0 : t.length >= 6 && s.includes(t) || s.length >= 5 && t.startsWith(s) && t.length - s.length < 3 ? .5 : dist(s, t), pode = t.length >= 8 ? 2 : t.length >= 6 ? 1 : osso(s) === osso(t) ? 1 : 0; if (d <= pode && d < mv) { mv = d; m = id; } }
      if (m && (mv > 0 || n > 1)) { for (let k = 0; k < n; k++) usado.add(i + k); if (!out.includes(m)) out.push(m); }
    }
  }
  return out;
}
export { ING, RECEITAS };
