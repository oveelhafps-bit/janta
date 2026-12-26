// As três opções, presas com ímã na porta da geladeira.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI, toque, aviso } from './ui.js';
import { registra, vai, vista, volta } from './nav.js';
import { tem } from './tem.js';
import { le, poe } from './guarda.js';
import { sugere, nome } from './motor.js';
import { icone } from './desenhos.js';
import { prato } from './pratos.js';
import * as cena from './cena.js';
import { viagem } from './receita.js';
import { nutre, ehFit } from './nutri.js';

const sec = $('#opcoes'), cartas = $('#cartas'), fc = $('#f-carne'), ft = $('#f-tempo'), fl = $('#f-leve'); let pulados = [], atuais = [], rapido = false, leve = false, vez = 0;
export let semCarne = le('semcarne', false); fc.setAttribute('aria-pressed', semCarne);
export const junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);

const calcula = () => sugere([...tem], { semCarne, tempo: rapido ? 20 : 0, pula: pulados, so: leve ? ehFit : null });
export function carta(c, i = 0, ja = new Set()) {
  const ima = [...c.usa, ...c.escolha].find(x => !ja.has(x)) || c.escolha[0]; ja.add(ima); const falta = c.falta.map(f => nome(f.id)), b = el('button.carta', { style: { '--g': [-1.500, 1.200, -.8][i % 3] + 'deg' }, onclick: () => { toque(10); const s = $('.pr svg', b).getBoundingClientRect(); viagem.de = { x: s.left, y: s.top, w: s.width, h: s.height }; vai('receita', { id: c.r.id }); } },
    el('span.ima', { html: icone(ima) }), el('span.pr', { html: prato(c.r.id, c.usa.length ? c.usa : c.escolha) }), el('span.tx', {}, el('b', {}, c.r.n), el('span.min', {}, ic('relogio'), `${c.r.min} min`), el('span.kc', {}, `${nutre(c).k} kcal`), falta.length ? el('span.st.falta', {}, 'Falta ' + junta(falta)) : el('span.st', {}, ic('check'), 'Você tem tudo')));
  return b;
}
async function mostra(atraso = 0) {
  const v = ++vez; let l = calcula(); if (l.length < 3 && pulados.length) { pulados = []; l = calcula(); aviso('Essas são as que mais combinam. Voltei do começo.'); } atuais = l; const imas = new Set(); cartas.replaceChildren(...l.map((c, i) => carta(c, i, imas))); $('#outras').disabled = !l.length;
  if (!l.length) { cartas.append(el('div.sem', {}, el('b', {}, leve ? 'Nada leve com isso.' : 'Nada em até 20 minutos com isso.'), el('p', {}, 'Tire o filtro ou marque mais alguma coisa.'))); return; }
  const cs = $$('.carta', cartas); if (calmo) return; anima(cs, { opacity: 0 }, { duration: 0 }); await espera(atraso); if (v !== vez) return;
  cs.forEach((c, i) => { // cai na porta e balança pendurada no ímã
    anima(c, { opacity: [0, 1], scale: [1.35, 1] }, { type: 'spring', stiffness: 260, damping: 20, delay: i * .13 }); anima(c, { rotate: [i % 2 ? 9 : -9, i % 2 ? 1.2 : -1.5] }, { type: 'spring', stiffness: 130, damping: 6.5, delay: i * .13 }); anima($$('.pi', c), { opacity: [0, 1] }, { duration: .2, delay: j => i * .13 + .22 + j * .05 }); setTimeout(() => v === vez && toque(12), i * 130 + 140);
  });
}
async function trocaCartas() { const cs = $$('.carta', cartas); if (cs.length && !calmo) { cs.forEach((c, i) => anima(c, { y: innerHeight, rotate: i % 2 ? 22 : -26 }, { duration: .34, delay: i * .05, ease: [.5, 0, .9, .5] })); await espera(330); } mostra(); }

$('#outras').onclick = () => { toque(); pulados.push(...atuais.map(c => c.r.id)); sec.scrollTo({ top: 0, behavior: calmo ? 'instant' : 'smooth' }); trocaCartas(); };
fc.onclick = () => { semCarne = !semCarne; poe('semcarne', semCarne); fc.setAttribute('aria-pressed', semCarne); pulados = []; trocaCartas(); };
fl.onclick = () => { leve = !leve; fl.setAttribute('aria-pressed', leve); pulados = []; trocaCartas(); };
ft.onclick = () => { rapido = !rapido; ft.setAttribute('aria-pressed', rapido); pulados = []; trocaCartas(); };
$('#mudar').onclick = volta;

let pedido = 0;
registra('opcoes', {
  async entra({ nova }, de) {
    sec.hidden = false; $$('.cabeca, .pe', sec).forEach(x => anima(x, { opacity: calmo ? 1 : 0 }, { duration: 0 })); anima(sec, { opacity: 1 }, { duration: 0 });
    if (de === 'receita' && atuais.length) { $$('.cabeca, .pe', sec).forEach(x => anima(x, { opacity: 1 }, { duration: .25 })); return; }
    if (nova !== pedido) { pedido = nova; pulados = []; } cartas.replaceChildren(); sec.scrollTop = 0; await cena.bate(); if (vista !== 'opcoes') return; cena.chegaNaPorta(); if (cena.temCena()) await espera(240); if (vista !== 'opcoes') return;
    anima($('.cabeca', sec), { opacity: [0, 1], y: [-30, 0] }, MOLA); mostra(80); anima($('.pe', sec), { opacity: [0, 1], y: [40, 0] }, { ...MOLA, delay: .55 }); $('#opcoes-t').focus({ preventScroll: true });
  },
  sai(para) { vez++; if (para === 'receita') { setTimeout(() => { if (vista === 'receita') sec.hidden = true; }, 420); return; } depois(anima(sec, { opacity: 0 }, SAI), () => { if (vista !== 'opcoes') sec.hidden = true; }); if (para === 'inicio') cena.encosta(); },
});
