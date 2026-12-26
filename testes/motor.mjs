// node testes/motor.mjs
import { sugere, ingredientes, passos, leIngredientes, encaixa, ING, RECEITAS } from '../js/motor.js';
let ok = 0, n = 0; const ver = process.argv.includes('-v'), t = (nome, c, x = '') => { n++; if (c) ok++; if (!c || ver) console.log(c ? 'ok  ' : 'FALHA', nome, x); };
const ids = new Set(Object.keys(ING)), BAS = new Set(['agua', 'oleo', 'sal', 'fermento']);
for (const r of RECEITAS) {
  const todos = [...r.precisa.flat(), ...r.combina], ruim = todos.filter(x => !ids.has(x));
  t(`${r.id}: ingredientes existem`, !ruim.length, ruim.join());
  t(`${r.id}: lista aponta certo`, r.ing.every(([q, , o]) => q > 0 && (typeof o === 'number' ? o < r.precisa.length : ids.has(o) || BAS.has(o))));
  t(`${r.id}: tudo que precisa aparece na lista`, r.precisa.every((g, i) => r.ing.some(([, , o]) => o === i || [g].flat().includes(o))), r.precisa.map((g, i) => [i, g]).filter(([i, g]) => !r.ing.some(([, , o]) => o === i || [g].flat().includes(o))).join('|'));
  const soma = passos(encaixa(r, new Set(r.precisa.map(g => [g].flat()[0])))).reduce((a, p) => a + p.m, 0); const frio = /^(wrapfrango|saladapote|saladaabacate|aveiadormida|vitamina|pastaricota|sucoverde|vitaminamamao|vitaminaabacate|pudimchia|saladafrutas|docinho|mousseabacate|picoleiogurte|pastaatum)$/.test(r.id); /* quase não vai ao fogo: o tempo é de montar */ t(`${r.id}: tempo bate`, soma <= r.min + 12 && (frio || soma >= r.min * .3), `${soma} de ${r.min}`);
  const maior = Math.max(...r.precisa.map(g => [g].flat().length)); t(`${r.id}: nenhuma troca deixa buraco`, Array.from({ length: maior }, (_, k) => encaixa(r, new Set(r.precisa.map(g => [g].flat()[k % [g].flat().length])))).every(c => passos(c).every(p => p.t && !/[{}]|undefined|false/.test(p.t)) && ingredientes(c, r.por * 2).every(x => !/undefined|NaN/.test(x.txt + x.det))));
}
const q = (tem, o) => sugere(tem, o).map(x => x.r.id + (x.falta.length ? `(-${x.falta.map(f => f.id)})` : ''));
const tres = q(['ovo', 'queijo', 'tomate', 'arrozp', 'cebola', 'alho']); t('geladeira básica dá três sem faltar nada', tres.length === 3 && !tres.some(x => x.includes('(')), tres.join(', '));
t('sem carne não traz carne', sugere(['linguica', 'arrozp', 'feijao', 'ovo', 'queijo', 'pao', 'tomate'], { semCarne: true }).every(x => x.escolha.every(i => !ING[i].c)), q(['linguica', 'arrozp', 'feijao', 'ovo', 'queijo', 'pao', 'tomate'], { semCarne: true }).join());
t('tempo é respeitado', sugere(['frango', 'creme', 'cebola', 'milho', 'ovo', 'pao'], { tempo: 15 }).every(x => x.r.min <= 15));
t('um ingrediente só ainda sugere', q(['frango']).length === 3, q(['frango']).join());
t('nada selecionado ainda sugere', q([]).length === 3, q([]).join());
const fala = leIngredientes('tenho uns ovos, arroz de ontem, queijo, molho de tomate, tomate, carne moída e batata doce'); t('entende a fala', JSON.stringify([...fala].sort()) === JSON.stringify(['arrozp', 'batatadoce', 'moida', 'molho', 'ovo', 'queijo', 'tomate']), fala.join());
for (const [f, q] of [['mamão papaia, manga e beterraba', 'beterraba,mamao,manga'], ['vagens, peito de peru e chia', 'chia,peru,vagem'], ['whey, chocolate em pó, pasta de amendoim', 'amendoim,cacau,whey'], ['uma manga e um mamão', 'mamao,manga']]) t('novos: ' + f, leIngredientes(f).sort().join() === q, leIngredientes(f).join());
t('miojo e margarina', JSON.stringify(leIngredientes('miojo, margarina e calabresa').sort()) === JSON.stringify(['lamen', 'linguica', 'manteiga']), leIngredientes('miojo, margarina e calabresa').join());
if (ver) for (const g of [['ovo', 'pao'], ['frango', 'creme', 'cebola', 'ketchup', 'arrozp'], ['macarrao', 'alho', 'atum', 'tomate'], ['feijao', 'arrozp', 'linguica', 'ovo', 'couve', 'farofa', 'alho'], ['batata', 'moida', 'cebola', 'queijo', 'leite']]) console.log(g.join('+'), '->', q(g).join(', '));
if (ver) { const c = sugere(['frango', 'creme', 'cebola', 'ketchup', 'arrozp'])[0]; console.log(ingredientes(c, 2).map(x => x.txt + ' ' + x.det).join('\n')); console.log(passos(c).map(p => `${p.t} [${p.m}]`).join('\n')); }
console.log(`${ok}/${n} verificações da janta (${RECEITAS.length} receitas)`); if (ok < n) process.exitCode = 1;
