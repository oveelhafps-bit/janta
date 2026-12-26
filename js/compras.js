// Lista de compras, a mesma do Fala que eu resolvo.
import { $, $$, el, ic, anima, depois, stagger, MOLA, toque, aviso, folha } from './ui.js';
import { poe, compras, poeCompras, aoMudar } from './guarda.js';
import { maiuscula } from './motor.js';

const em = $('#b-lista em'), conta = pulo => { const n = compras().filter(x => !x.ok).length, antes = em.textContent; em.hidden = !n; em.textContent = n; if (pulo && antes !== String(n) && n) anima($('#b-lista'), { scale: [1, 1.18, 1], rotate: [0, -8, 6, 0] }, { duration: .45 }); };
aoMudar(k => { if (k === 'compras') conta(true); }); conta();
export const manda = async (texto, titulo) => { if (navigator.share && matchMedia('(pointer: coarse)').matches) try { await navigator.share({ text: texto, title: titulo }); return; } catch (e) { if (e.name === 'AbortError') return; } window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener'); };
// "2 leites, café e pão" vira três itens
const um = n => n.replace(/^(\S+)/, p => p.replace(/^pães$/i, 'pão').replace(/ões$/i, 'ão').replace(/([aeiouáéíóúâêô])s$/i, '$1').replace(/ns$/i, 'm'));
const separa = t => t.split(/[,;\n]| e (?=\S)/).map(x => x.trim()).filter(Boolean).map(x => { const m = /^(\d+(?:[.,]\d+)?\s*(?:kg|g|l|ml|x)?)\s+(?:de\s+)?(.+)$/i.exec(x); return m ? { nome: maiuscula(um(m[2])), qtd: m[1] } : { nome: maiuscula(x), qtd: '' }; });

export function abreLista() {
  const cx = el('div', { style: { display: 'grid', gap: '16px' } }); const f = folha('Lista de compras', cx);
  const volta = antes => () => { poe('compras', antes); desenha(); };
  function desenha(foco) {
    const l = compras(), novo = el('input', { type: 'text', placeholder: '2 leites, café…', 'aria-label': 'Acrescentar à lista', enterKeyHint: 'done', autocomplete: 'off' }), acrescenta = () => { if (!novo.value.trim()) return novo.focus(); poeCompras(separa(novo.value)); desenha(true); }; novo.onkeydown = e => { if (e.key === 'Enter') acrescenta(); };
    const limpar = el('button.bt.menor.vidro', { hidden: !l.some(x => x.ok), onclick: () => { const antes = [...l]; poe('compras', l.filter(x => !x.ok)); desenha(); aviso('Tirei o que já foi comprado.', 'Desfazer', volta(antes)); } }, ic('lixo'), 'Tirar os comprados');
    const linha = x => {
      const b = el('button.nm', { role: 'checkbox', 'aria-checked': x.ok, onclick: () => { x.ok = !x.ok; b.setAttribute('aria-checked', x.ok); li.classList.toggle('ok', x.ok); toque(); if (x.ok) anima($('.q', li), { scale: [1, 1.35, 1] }, { duration: .3 }); poe('compras', l); limpar.hidden = !l.some(y => y.ok); } }, el('span.q', {}, ic('check')), el('span', {}, x.nome), x.qtd && el('em', {}, x.qtd));
      const li = el('li', { class: x.ok ? 'ok' : '' }, b, el('button.tira', { 'aria-label': 'Tirar ' + x.nome, onclick: () => { const antes = [...l]; l.splice(l.indexOf(x), 1); poe('compras', l); depois(anima(li, { height: 0, opacity: 0, x: 60 }, { duration: .24 }), () => { li.remove(); if (!l.length) desenha(); }); aviso(x.nome + ' saiu da lista.', 'Desfazer', volta(antes)); } }, ic('x'))); return li;
    };
    const texto = () => compras().filter(x => !x.ok).map(x => '• ' + x.nome + (x.qtd ? ' (' + x.qtd + ')' : '')).join('\n');
    cx.replaceChildren(el('div.novo-item', {}, novo, el('button', { 'aria-label': 'Acrescentar', onclick: acrescenta }, ic('mais'))), l.length ? el('ul.papel', {}, [...l].sort((a, b) => a.ok - b.ok).map(linha)) : el('div.vazio', {}, el('b', {}, 'Lista vazia.'), el('p', {}, 'O que faltar em uma receita você põe aqui com um toque.')), l.length ? el('div.lado', {}, el('button.bt.menor', { onclick: () => { const t = texto(); t ? manda('Lista de compras:\n' + t, 'Lista de compras') : aviso('Já comprou tudo.'); } }, ic('zap'), 'Mandar a lista'), limpar) : '');
    anima($$('.papel li', cx), { opacity: [0, 1], x: [-14, 0] }, { ...MOLA, delay: stagger(.025) }); if (foco) novo.focus({ preventScroll: true }); else if (document.activeElement === document.body) novo.focus({ preventScroll: true });
  }
  desenha(); return f;
}
$('#b-lista').onclick = abreLista;
