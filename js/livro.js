// Todas as receitas: procura por nome ou por ingrediente e filtra com um toque. Abre da página, das opções e do fitness.
import { $$, el, ic, anima, calmo, MOLA, stagger, toque, folha } from './ui.js';
import { vai } from './nav.js';
import { RECEITAS, encaixa, limpo, leIngredientes, ING } from './motor.js';
import { nutre, ehFit } from './nutri.js';
import { pratoImg } from './pratos.js';

const cheia = r => encaixa(r, new Set(r.precisa.flat().concat(r.combina)), false);
export const foto = r => { const c = cheia(r); return pratoImg(r.id, c.escolha.concat(c.extras)); };
let L = null; const todas = () => L ||= RECEITAS.map(r => { const c = encaixa(r, new Set(), false); return { r, n: nutre(c), leve: ehFit(c), busca: limpo(r.n + ' ' + r.precisa.flat().map(x => ING[x].n).join(' ')) }; });
export const leves = () => todas().filter(x => x.leve);

const FILTROS = [['Tudo', () => true], ['Leves', x => x.leve], ['Almoço e janta', x => !x.r.quando], ['Café e lanche', x => x.r.quando === 'lanche' || /^(?:crepioca|panquecabanana|tapioca|misto|mexido|cuscuz)$/.test(x.r.id)], ['Até 20 min', x => x.r.min <= 20], ['Mais proteína', x => x.n.p >= 30], ['Até 300 kcal', x => x.n.k <= 300], ['Sem carne', x => !!encaixa(x.r, new Set(), true)]];
export function abreLivro(comeca = 'Tudo') {
  const ligados = new Set(comeca === 'Tudo' ? [] : [comeca]), ul = el('ul.f-lista'), conta = el('p.miudo', { 'aria-live': 'polite' }), campo = el('input', { type: 'search', placeholder: 'Frango, sopa, aveia…', 'aria-label': 'Procurar receita', autocomplete: 'off', autocapitalize: 'off', enterKeyHint: 'search' });
  // os filtros somam: leve, sem carne e até 20 minutos ao mesmo tempo
  const fs = el('div.t-chips.l-filtros', { role: 'group', 'aria-label': 'Filtrar' }, FILTROS.map(([n]) => el('button', { type: 'button', 'data-n': n, onclick: () => { toque(8); if (n === 'Tudo') ligados.clear(); else { ligados.has(n) ? ligados.delete(n) : ligados.add(n); if (n === 'Almoço e janta') ligados.delete('Café e lanche'); if (n === 'Café e lanche') ligados.delete('Almoço e janta'); } pinta(); } }, n)));
  const f = folha('Todas as receitas', el('form.l-busca', { onsubmit: e => { e.preventDefault(); campo.blur(); } }, ic('lupa'), campo), fs, conta, ul), rola = f.cx.querySelector('.rola'); f.cx.classList.add('livro');
  // o desenho de cada prato só nasce quando a linha chega perto da tela
  const olho = new IntersectionObserver(q => { for (const x of q) if (x.isIntersecting) { olho.unobserve(x.target); const i = x.target.querySelector('img'); i.src = i._faz(); } }, { root: rola, rootMargin: '500px 0px' }); const linhas = new Map();
  const linha = x => { if (linhas.has(x.r.id)) return linhas.get(x.r.id); const img = el('img', { alt: '', width: 64, height: 64, decoding: 'async' }); img._faz = () => foto(x.r); const li = el('li', {}, el('button', { onclick: () => { f.fecha(); vai('receita', { id: x.r.id }); } }, el('span.pr', {}, img), el('span.tx', {}, el('b', {}, x.r.n), el('small', {}, `${x.r.min} min, ${x.n.p} g de proteína`)), el('em', {}, `${x.n.k}`, el('i', {}, 'kcal')))); linhas.set(x.r.id, li); olho.observe(li); return li; };
  function pinta() {
    $$('button', fs).forEach(b => b.setAttribute('aria-pressed', b.dataset.n === 'Tudo' ? !ligados.size : ligados.has(b.dataset.n)));
    const q = limpo(campo.value).trim(), pals = q.split(/[\s,]+/).filter(p => p.length > 1 && !/^(?:com|de|do|da|e|sem|no|na)$/.test(p)), ids = q ? leIngredientes(q) : [], ok = todas().filter(x => [...ligados].every(n => FILTROS.find(y => y[0] === n)[1](x)));
    // primeiro quem tem a palavra no nome, depois quem leva o ingrediente
    const achou = !pals.length ? ok : ok.map(x => { const nome = limpo(x.r.n), t = pals.every(p => nome.includes(p)) ? 0 : pals.every(p => x.busca.includes(p)) ? 1 : ids.length && ids.every(i => x.r.precisa.flat().includes(i)) ? 2 : ids.length && ids.every(i => x.r.precisa.flat().includes(i) || x.r.combina.includes(i)) ? 3 : 9; return [t, x]; }).filter(y => y[0] < 9).sort((a, b) => a[0] - b[0]).map(y => y[1]);
    conta.textContent = achou.length ? `${achou.length} ${achou.length > 1 ? 'receitas' : 'receita'}` : 'Nada com isso. Tente outro nome ou tire um filtro.'; ul.replaceChildren(...achou.map(linha)); rola.scrollTop = 0;
    if (!calmo) anima([...ul.children].slice(0, 9), { opacity: [0, 1], x: [30, 0] }, { ...MOLA, delay: stagger(.03) });
  }
  campo.oninput = () => { clearTimeout(campo.t); campo.t = setTimeout(pinta, 120); }; pinta(); return f;
}
