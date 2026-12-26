// Marcar o que tem: grupos, busca e voz.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI, toque, aviso } from './ui.js';
import { registra, vai, vista } from './nav.js';
import { tem, marca, aoMudarTem } from './tem.js';
import { ING, leIngredientes, leFalado, limpo, maiuscula, nome } from './motor.js';
import { icone } from './desenhos.js';
import * as cena from './cena.js';
import { temVoz, escuta, micTravado } from './ouvido.js';

const sec = $('#escolha'), grupos = $('#grupos'), paginas = $('#paginas'), achados = $('#achados'), campo = $('#campo'), falar = $('#falar'), ver = $('#ver'), conta = $('.conta', sec), G = [['frio', 'Frios', 'leite'], ['carne', 'Carne e ovo', 'ovo'], ['horta', 'Verduras', 'cenoura'], ['armario', 'Armário', 'macarrao']];
let atual = 'frio';

export const ficha = (id, de) => { const b = el('button.item', { 'aria-pressed': tem.has(id), 'data-id': id, onclick: () => { const on = !tem.has(id); toque(9); marca(id, on, $('.des', b)); if (de === 'busca' && on) { campo.value = ''; filtra(); campo.focus({ preventScroll: true }); } } }, el('span.des', { html: icone(id) }), el('span.nm', {}, maiuscula(nome(id))), el('span.ok', {}, ic('check'))); return b; };
const linha = el('i.pilula', { 'aria-hidden': 'true' }); grupos.append(linha);
for (const [g, n, ico] of G) {
  grupos.append(el('button', { role: 'tab', id: 'aba-' + g, 'aria-controls': 'pg-' + g, 'aria-selected': g === atual, tabIndex: g === atual ? 0 : -1, onclick: () => vaiGrupo(g, true) }, el('span.des', { html: icone(ico) }), el('span', {}, n), el('em', { hidden: true })));
  paginas.append(el('div.pagina', { role: 'tabpanel', id: 'pg-' + g, 'aria-labelledby': 'aba-' + g, inert: g !== atual }, Object.keys(ING).filter(id => ING[id].g === g).map(id => ficha(id))));
}
const abas = $$('[role=tab]', grupos), pgs = $$('.pagina', paginas);
grupos.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (G.findIndex(x => x[0] === atual) + d + 4) % 4; vaiGrupo(G[i][0], true); abas[i].focus(); };
function pinta(g) { atual = g; const i = G.findIndex(x => x[0] === g); abas.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); pgs.forEach((p, k) => { p.inert = k !== i; }); anima(linha, { x: i * 100 + '%' }, MOLA); }
let rolando = 0; export function vaiGrupo(g, suave) { const i = G.findIndex(x => x[0] === g); if (g !== atual) cena.mudaNivel(g); pinta(g); rolando = Date.now(); paginas.scrollTo({ left: i * paginas.clientWidth, behavior: suave && !calmo ? 'smooth' : 'instant' }); }
paginas.addEventListener('scroll', () => { if (Date.now() - rolando < 700) return; const g = G[Math.round(paginas.scrollLeft / Math.max(1, paginas.clientWidth))]?.[0]; if (g && g !== atual) { toque(6); cena.mudaNivel(g); pinta(g); } }, { passive: true });
paginas.addEventListener('pointerdown', () => { rolando = 0; }, { passive: true });

function contas(pulo) {
  const n = tem.size; $('b', conta).textContent = n ? `${n} ${n === 1 ? 'coisa' : 'coisas'}` : 'Vazia'; $('#esvazia').hidden = !n; ver.setAttribute('aria-disabled', !n); ver.textContent = n ? 'Ver a janta' : 'Marque o que tem';
  G.forEach(([g], i) => { const k = [...tem].filter(id => ING[id].g === g).length, em = $('em', abas[i]), antes = em.textContent; em.hidden = !k; em.textContent = k; if (pulo && antes !== String(k) && k) anima(em, { scale: [1.5, 1] }, PULO); });
}
aoMudarTem((id, on) => { if (on && vista === 'escolha' && ING[id].g !== atual) vaiGrupo(ING[id].g, true); $$(`.item[data-id="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', on); if (vista === 'escolha') { anima(b, { scale: [.92, 1] }, PULO); if (on) anima($('.ok', b), { scale: [0, 1.25, 1], rotate: [-40, 0] }, { duration: .35 }); } }); contas(true); });
contas();

/* ---------- busca ---------- */
const PALAVRAS = Object.keys(ING).map(id => [id, limpo(nome(id) + ' ' + ING[id].p)]);
function filtra() {
  const q = limpo(campo.value.split(/[,;]| e /).pop()).trim(), on = !!campo.value.trim(); achados.hidden = !on; paginas.hidden = grupos.hidden = on; if (!on) return paginas.scrollTo({ left: G.findIndex(x => x[0] === atual) * paginas.clientWidth, behavior: 'instant' });
  const certos = leIngredientes(campo.value), l = [...new Set([...(q ? PALAVRAS.filter(([, p]) => p.split(/[\s-]/).some(x => x.startsWith(q))).map(x => x[0]) : []), ...certos])];
  achados.replaceChildren(...l.map(id => ficha(id, 'busca')), ...(l.length ? [] : [el('p.nada', {}, 'Não tenho esse na lista. As receitas usam o básico do mercado; tente outro nome.')]));
}
async function poeVarios(ids) { let n = 0; const ordem = id => G.findIndex(g => g[0] === ING[id].g); ids = [...ids].sort((a, b) => ordem(a) - ordem(b)); // de prateleira em prateleira, sem ziguezague
  for (const id of ids) if (marca(id, true)) { n++; await espera(260); } return n; }
export { poeVarios };
// falou pelo microfone do teclado: chega em pedaços, e depois do silêncio entra tudo na geladeira
let ditou = 0; campo.oninput = e => {
  filtra(); clearTimeout(ditou); const t = campo.value; if (/paste|drop|delete|history/i.test(e.inputType || '') || !(/dictation/i.test(e.inputType || '') || (e.data || '').trim().length > 3) || !leIngredientes(t).length) return;
  ditou = setTimeout(async () => { if (campo.value !== t) return; const novos = leFalado(t).filter(x => !tem.has(x)); campo.blur(); campo.value = ''; filtra(); if (!novos.length) return aviso('Isso já está na geladeira.'); const n = await poeVarios(novos); aviso(`Pus ${n} ${n === 1 ? 'coisa' : 'coisas'} na geladeira.`); }, 1700);
};
$('#busca').onsubmit = async e => { e.preventDefault(); if (!campo.value.trim()) return campo.blur(); let l = leIngredientes(campo.value); const vistos = $$('.item', achados).map(b => b.dataset.id); if (!l.length && vistos.length) l = [vistos[0]]; if (!l.length) return aviso('Não achei isso na minha lista.'); campo.value = ''; filtra(); campo.blur(); const novos = l.filter(x => !tem.has(x)); if (!novos.length) return aviso('Isso já está na geladeira.'); await poeVarios(novos); };

/* ---------- voz ---------- */
let ouvindo = null, pulso = null; const busca = $('#busca');
function paraVoz() { ouvindo = null; falar.classList.remove('on', 'aberto'); busca.classList.remove('baixa'); falar.setAttribute('aria-label', 'Falar o que tem'); pulso?.stop?.(); pulso = null; anima(falar, { scale: 1 }, { duration: .15 }); campo.placeholder = 'Ovo, arroz, queijo…'; }
falar.onclick = () => {
  if (ouvindo) return ouvindo.para(); if (!temVoz() || micTravado()) { campo.focus(); return aviso('Toque no microfone do teclado e fale o que tem.'); }
  toque(20); falar.classList.add('on'); falar.setAttribute('aria-label', 'Pronto, parar de ouvir'); campo.placeholder = 'Abrindo o microfone…'; let aberto = false, chegou = true, contou = false, luz = 0;
  const dica = () => { campo.placeholder = !chegou ? campo.placeholder : aberto ? 'Pode falar o que tem…' : 'Abrindo o microfone…'; };
  const abriu = () => { aberto = true; dica(); toque([12, 40, 12]); falar.classList.add('aberto'); if (!calmo) pulso = anima(falar, { scale: [1, 1.1, 1] }, { duration: .9, repeat: Infinity, ease: 'easeInOut' }); };
  // a primeira vez baixa o ouvido do app; enquanto isso ele já grava o que a pessoa diz
  const chega = (f, gravou) => { chegou = f === 2; busca.classList.toggle('baixa', !chegou); busca.style.setProperty('--f', Math.min(1, f)); if (chegou) return gravou ? campo.placeholder = 'Entendendo…' : dica(); campo.placeholder = gravou ? `Já gravei. Baixando: ${Math.round(Math.min(1, f) * 100)}%` : f >= 1 ? 'Ligando o ouvido…' : `Baixando o ouvido: ${Math.round(f * 100)}%`; if (!contou && f < .9) { contou = true; aviso('Só na primeira vez, uns 65 MB. Pode ir falando.'); } };
  const nivel = (f, fala) => { luz += ((fala ? Math.min(1, f * 9) : 0) - luz) * .4; falar.style.setProperty('--som', luz.toFixed(2)); };
  let fila = Promise.resolve(), total = 0; const poeOuvidos = (t, fim) => { campo.value = t; const ids = (fim ? leFalado : leIngredientes)(t).filter(x => !tem.has(x)); fila = fila.then(() => poeVarios(ids)).then(n => { total += n; }); };
  try { ouvindo = escuta({ assunto: COZINHA, aoAbrir: abriu, aoPreparar: chega, aoNivel: nivel, pausa: t => / (?:e|de|um|uma|mais|tem|tambem|também)$/i.test(t) ? 2800 : 2000, aoOuvir: t => poeOuvidos(t), aoFim: async t => { paraVoz(); if (t) poeOuvidos(t, true); await fila; campo.value = ''; filtra(); if (t) aviso(total ? `Pus ${total} ${total === 1 ? 'coisa' : 'coisas'} na geladeira.` : leFalado(t).length ? 'Isso já está na geladeira.' : 'Não reconheci nenhum ingrediente. Tente falar um por um.'); }, aoErro: m => { paraVoz(); aviso(m); }, aoSurdo: () => { paraVoz(); toque([30, 60, 30]); aviso('O iPhone travou o som do microfone. Feche o Safari por completo e abra de novo. Pelo teclado já funciona.', 'Abrir teclado', () => campo.focus()); } }); } catch { paraVoz(); aviso('O microfone não abriu. Dá pra escrever.'); }
};
// palavras que o ouvido deve preferir aqui
const COZINHA = 'ovo ovos arroz feijão feijões queijo queijos ralado muçarela mussarela parmesão requeijão catupiry coalho prato manteiga margarina creme leite iogurte frango peito coxa coxas sobrecoxa sobrecoxas carne moída bife bifes alcatra patinho contrafilé porco bisteca bistecas costelinha costelinhas lombo pernil linguiça linguiças calabresa bacon presunto mortadela salsicha salsichas atum sardinha sardinhas peixe tilápia merluza pescada camarão camarões tomate tomates cebola cebolas alho batata batatas cenoura cenouras abobrinha abobrinhas berinjela berinjelas brócolis couve couves couve-flor repolho espinafre alface pepino pepinos pimentão pimentões abóbora chuchu chuchus quiabo quiabos mandioca aipim macaxeira batata-doce milho ervilha ervilhas palmito palmitos cogumelo cogumelos champignon azeitona azeitonas limão limões banana bananas maçã maçãs cheiro-verde salsinha cebolinha coentro manjericão macarrão espaguete penne talharim instantâneo miojo pão pães forma folha sírio francês farinha trigo farofa fubá cuscuz tapioca goma aveia lentilha lentilhas grão grão-de-bico bico molho extrato sugo passata ketchup mostarda maionese shoyu coco pastel massa wrap wraps tortilha tortilhas palha desfiado desfiada cozido cozida pronto pronta cru crua lata pacote';

$('#esvazia').onclick = () => { const l = [...tem]; l.forEach(id => marca(id, false)); aviso('Geladeira vazia.', 'Desfazer', () => l.forEach(id => marca(id, true))); };
ver.onclick = () => { if (!tem.size) { anima(ver, { x: [0, -9, 8, -5, 0] }, { duration: .35 }); return aviso('Marque pelo menos uma coisa que você tem.'); } if (ouvindo) ouvindo.para(); vai('opcoes', { nova: Date.now() }); };

registra('escolha', {
  entra(_, de) {
    sec.hidden = false; campo.value = ''; filtra(); vaiGrupo(atual); const lado = cena.largo(); anima(sec, lado ? { x: ['105%', '0%'], y: 0 } : { y: ['100%', '0%'], x: 0 }, { type: 'spring', stiffness: 210, damping: 27, delay: calmo ? 0 : de === 'opcoes' ? 0 : .22 }); cena.abre(); if (!calmo) anima(pgs.find(p => !p.inert).querySelectorAll('.item'), { opacity: [0, 1], y: [40, 0] }, { ...MOLA, delay: (i => .38 + Math.min(i, 12) * .03) }); $('#escolha-t').focus({ preventScroll: true });
  },
  sai(para) { if (ouvindo) ouvindo.para(); depois(anima(sec, cena.largo() ? { x: '105%' } : { y: '100%' }, SAI), () => { if (vista !== 'escolha') sec.hidden = true; }); if (para === 'inicio') cena.encosta(); },
});
