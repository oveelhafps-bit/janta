// Guarda as anotações neste aparelho, e só nele.
const P = 'canivete.', mem = {}, ouvintes = new Set();
export const le = (k, padrao) => { try { const v = localStorage.getItem(P + k); return v == null ? (mem[k] ?? padrao) : JSON.parse(v); } catch { return mem[k] ?? padrao; } };
export function poe(k, v) { mem[k] = v; try { localStorage.setItem(P + k, JSON.stringify(v)); } catch {} ouvintes.forEach(f => f(k)); }
export const aoMudar = f => { ouvintes.add(f); return () => ouvintes.delete(f); };
addEventListener('storage', e => { if (e.key?.startsWith(P)) ouvintes.forEach(f => f(e.key.slice(P.length))); });

// Lista de compras: a mesma no Fala que eu resolvo e no Janta, porque os dois moram no mesmo endereço.
const chave = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/s$/, '');
export const compras = () => le('compras', []);
export function poeCompras(itens) {
  const l = compras(); let n = 0;
  for (const x of itens) { const a = l.find(y => chave(y.nome) === chave(x.nome)); if (a) { if (a.ok) { a.ok = false; n++; } if (x.qtd) a.qtd = x.qtd; } else { l.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome: x.nome, qtd: x.qtd || '', ok: false }); n++; } }
  poe('compras', l); return n;
}
