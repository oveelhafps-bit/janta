// O diário de cada dia: o que comeu, a água e o treino. Fica só neste aparelho.
import { le, poe, aoMudar } from './guarda.js';
import { calcula } from './meta.js';

const K = 'fit', VAZIO = () => ({ itens: [], agua: 0, treino: [] }); let B = null; const tudo = () => B ||= { perfil: null, dias: {}, ...le(K, {}) }; aoMudar(k => { if (k === K) B = null; });
const dois = n => String(n).padStart(2, '0'), id = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
// quem come à uma da manhã ainda está no dia de ontem: o dia vira às 4
export const hoje = () => id(new Date(Date.now() - 4 * 36e5));
export const maisDias = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return id(x); };
export const data = d => new Date(d + 'T12:00:00');
export const REFEICOES = [['cafe', 'Café da manhã', 'no café da manhã'], ['almoco', 'Almoço', 'no almoço'], ['lanche', 'Lanche', 'no lanche'], ['janta', 'Janta', 'na janta']];
export const refeicaoDeAgora = (h = new Date().getHours() + new Date().getMinutes() / 60) => h >= 4 && h < 10.5 ? 'cafe' : h >= 10.5 && h < 15 ? 'almoco' : h >= 15 && h < 18.5 ? 'lanche' : 'janta';

export const dia = d => ({ ...VAZIO(), ...tudo().dias[d] });
function muda(d, f) { const t = tudo(), x = t.dias[d] ? { ...VAZIO(), ...t.dias[d] } : VAZIO(); f(x); if (x.itens.length || x.agua || x.treino.length) t.dias[d] = x; else delete t.dias[d]; const ks = Object.keys(t.dias).sort(); while (ks.length > 120) delete t.dias[ks.shift()]; poe(K, t); }
let n = 0; const novo = () => Date.now().toString(36) + (n++).toString(36);
// item: { m refeição, n nome, d medida, k, p, c, g, f id da comida, q, u }
export const poeItens = (d, l) => { l = l.map(x => ({ i: novo(), ...x })); muda(d, x => x.itens.push(...l)); return l; };
export const tiraItens = (d, ids) => { const s = new Set(ids); let fora = []; muda(d, x => { fora = x.itens.filter(y => s.has(y.i)); x.itens = x.itens.filter(y => !s.has(y.i)); }); return fora; };
export const devolve = (d, l) => muda(d, x => x.itens.push(...l));
export const trocaItem = (d, i, novoItem) => muda(d, x => { const k = x.itens.findIndex(y => y.i === i); if (k >= 0) x.itens[k] = { ...x.itens[k], ...novoItem }; });
// cada gole guarda a hora: serve pro lembrete e pra desfazer o último
export const poeAgua = (d, ml) => muda(d, x => { x.agua = Math.max(0, Math.min(9000, x.agua + ml)); x.goles = [...(x.goles || []), [Date.now(), ml]].slice(-40); });
export const tiraGole = d => muda(d, x => { const g = (x.goles || []).pop(); x.agua = Math.max(0, x.agua - (g ? g[1] : 250)); });
export const ultimoGole = () => (dia(hoje()).goles || []).at(-1)?.[0] || 0;
export const poeTreino = (d, t) => { const x = { i: novo(), ...t }; muda(d, y => y.treino.push(x)); return x; };
export const tiraTreino = (d, i) => muda(d, x => { x.treino = x.treino.filter(y => y.i !== i); });
export const soma = l => l.reduce((a, x) => ({ k: a.k + x.k, p: a.p + x.p, c: a.c + x.c, g: a.g + x.g }), { k: 0, p: 0, c: 0, g: 0 });
export const perfil = () => tudo().perfil; export const poePerfil = p => { const t = tudo(); t.perfil = p; poe(K, t); }; export const meta = () => calcula(perfil());
// peso: um por dia, do mais antigo pro mais novo. Anotar também acerta a meta
export const pesos = () => tudo().pesos || []; export function poePeso(kg) { const t = tudo(), d = hoje(); t.pesos = [...(t.pesos || []).filter(x => x.d !== d), { d, kg }].sort((a, b) => a.d < b.d ? -1 : 1).slice(-200); if (t.perfil) t.perfil = { ...t.perfil, peso: kg }; poe(K, t); }
export const tiraPeso = d => { const t = tudo(); t.pesos = (t.pesos || []).filter(x => x.d !== d); poe(K, t); };
export const temDiario = () => Object.keys(tudo().dias).length > 0;
// o que a pessoa mais põe, pra ficar a um toque
export function deSempre(m, max = 8) { const v = new Map(), ks = Object.keys(tudo().dias).sort().slice(-30); ks.forEach((d, i) => { for (const x of tudo().dias[d].itens || []) if (x.f) { const a = v.get(x.f) || { x, n: 0 }; a.n += (x.m === m ? 3 : 1) + i / 30; a.x = x; v.set(x.f, a); } }); return [...v.values()].sort((a, b) => b.n - a.n).slice(0, max).map(a => a.x); }
export const apagaTudo = () => { B = null; poe(K, {}); };
export const mil = v => Math.round(v).toLocaleString('pt-BR'), litros = ml => (ml / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' L';
