// Treino em casa: o boneco mostra, o relógio conta e a voz avisa. Também anota o treino feito fora.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI, toque, aviso, folha } from './ui.js';
import { registra, vai, vista, volta } from './nav.js';
import { le, poe } from './guarda.js';
import * as D from './diario.js';
import { queima } from './meta.js';
import { boneco, EXERCICIOS } from './boneco.js';

const V = (l, n) => Array.from({ length: n }, () => l).flat();
// faz e pausa: segundos de cada volta. Sem nada, 40 de exercício e 20 de descanso
export const TREINOS = [
  { id: 'leve', n: 'Acorda o corpo', min: 10, met: 3.5, tom: 'leve', diz: 'Sem pulo e sem barulho pro vizinho.', ex: ['marcha', 'alonga', 'agachamento', 'soco', 'ponte', 'marcha', 'panturrilha', 'prancha', 'soco', 'alonga'] },
  { id: 'medio', n: 'Treino completo', min: 12, met: 6, tom: 'médio', diz: 'Perna, braço e barriga, sem aparelho.', ex: V(['polichinelo', 'agachamento', 'flexao', 'afundo', 'abdominal', 'prancha'], 2) },
  { id: 'forte', n: 'Sem dó', min: 21, met: 8, tom: 'forte', diz: 'Três voltas. Leve água e uma toalha.', ex: V(['joelho', 'agachamento', 'flexao', 'escalador', 'afundo', 'polichinelo', 'abdominal'], 3) },
  { id: 'bracos', n: 'Braço e peito', min: 12, met: 5, tom: 'médio', diz: 'Separe duas garrafas de água cheias e uma cadeira firme.', ex: V(['abraco', 'flexaojoelho', 'rosca', 'desenvolve', 'triceps', 'elevacao'], 2) },
  { id: 'pernas', n: 'Perna e glúteo', min: 12, met: 6, tom: 'médio', diz: 'Só com o peso do corpo, sem aparelho.', ex: V(['sumo', 'coice', 'afundo', 'ponte', 'panturrilha', 'agachamento'], 2) },
  { id: 'barriga', n: 'Barriga e lombar', min: 10, met: 5, tom: 'médio', diz: 'Uma ajuda a outra, e as costas agradecem.', ex: V(['abdominal', 'prancha', 'bicicleta', 'escalador', 'superman'], 2) },
  { id: 'costas', n: 'Costas e postura', min: 10, met: 3.8, tom: 'leve', diz: 'Bom pra quem passa o dia sentado. Use duas garrafas cheias.', ex: V(['abraco', 'remada', 'superman', 'elevacao', 'ponte'], 2) },
  { id: 'queima', n: 'Queima rápida', min: 8, met: 9, tom: 'forte', diz: 'Curto e puxado, com pulo. Se o joelho reclama, escolha outro.', ex: V(['burpee', 'corda', 'joelho', 'polichinelo'], 2) },
  { id: 'solta', n: 'Soltar o corpo', min: 7, met: 2.5, tom: 'alongamento', diz: 'Pra depois do treino ou antes de dormir. Sem forçar.', faz: 45, pausa: 10, ex: ['pescoco', 'abraco', 'alonga', 'posterior', 'quadriceps', 'crianca', 'alonga', 'crianca'] },
];
// um por dia da semana, pra não repetir músculo. Domingo é de soltar o corpo
const DA_SEMANA = ['solta', 'bracos', 'pernas', 'barriga', 'costas', 'medio', 'queima'];
export const treinoDoDia = (d = new Date()) => TREINOS.find(t => t.id === DA_SEMANA[d.getDay()]);
export const FORA = [['Caminhada', 3.5, 30], ['Corrida', 9, 30], ['Musculação', 5, 50], ['Futebol', 7.5, 60], ['Bicicleta', 6.5, 40], ['Dança', 5.5, 45], ['Natação', 6.5, 40], ['Funcional ou crossfit', 8, 45], ['Luta', 8.5, 60], ['Faxina pesada', 3.8, 40]];
const peso = () => D.perfil()?.peso || 70; export const gastoDe = t => queima(t.met, t.min, peso());
const PRONTO = 10, fazDe = t => t.faz || 40, pausaDe = t => t.pausa || 20;

const sec = $('#treino'); let T = null, E = 0, fase = 'pronto', fim = 0, resta = 0, tic = 0, bon = null, ler = le('ler-treino', true), som = null, trava = null, ultimo = 0, feitos = 0, ativo = false;
const total = () => fase === 'faz' ? fazDe(T) : fase === 'pausa' ? pausaDe(T) : PRONTO, rodando = () => fim > 0;
function ligaSom() { try { som ||= new (window.AudioContext || window.webkitAudioContext)(); som.resume?.(); } catch {} }
function bip(f, d = .12, v = .4) { if (!som) return; const t = som.currentTime + .01, o = som.createOscillator(), g = som.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(som.destination); o.start(t); o.stop(t + d + .05); }
function fala(t) { if (!ler || !('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), vs = speechSynthesis.getVoices(), v = vs.find(x => /^pt[-_]BR/i.test(x.lang)) || vs.find(x => /^pt/i.test(x.lang)); u.lang = 'pt-BR'; u.rate = 1.02; if (v) u.voice = v; speechSynthesis.speak(u); }
async function acorda() { try { trava = await navigator.wakeLock?.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (vista === 'treino' && !document.hidden) acorda(); });

const ex = i => EXERCICIOS[T.ex[i]];
function pinta(entra) {
  const pausa = fase === 'pausa', x = ex(E); sec.dataset.fase = fase; $('#treino-t').textContent = `${E + 1} de ${T.ex.length}`; $('.t-nome', sec).textContent = x.n; $('.t-sobre', sec).textContent = fase === 'faz' ? 'Agora' : pausa ? 'Descanse. Depois vem' : 'Prepare-se. Começa com'; $('.t-dica', sec).textContent = x.dica;
  $$('.trilho i', sec).forEach((t, n) => anima(t, { scaleX: n < E ? 1 : n === E && fase === 'faz' ? .5 : 0 }, { type: 'spring', stiffness: 220, damping: 28 })); if (bon.atual !== T.ex[E]) { bon.atual = T.ex[E]; bon.troca(T.ex[E]); } bon.veloz(fase === 'faz' ? 1 : .7); rodando() ? bon.toca() : bon.para();
  if (entra && !calmo) { anima($('.t-palco .boneco', sec), { x: [120, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 210, damping: 23 }); anima($$('.t-sobre, .t-nome, .t-dica', sec), { x: [60, 0], opacity: [0, 1] }, { ...MOLA, delay: (_, i) => i * .05 }); }
}
function relogio() { const s = Math.max(0, Math.ceil(resta)), a = $('.anel', sec); if (!a) return; $('b', a).textContent = s; $('small', a).textContent = rodando() ? 'Pausar' : 'Continuar'; $('.anda', a).style.strokeDashoffset = 1 - Math.max(0, resta / total()); if (s !== ultimo) { ultimo = s; if (rodando() && s <= 3 && s > 0) { bip(660); toque(8); anima($('b', a), { scale: [1.25, 1] }, { duration: .3 }); } } }
function comeca(f, i, entra = true) { fase = f; E = i; resta = total(); fim = Date.now() + resta * 1000; ultimo = 0; pinta(entra); relogio(); if (f === 'faz') { bip(1175, .4, .5); toque([40, 30, 40]); } if (f === 'pausa') bip(520, .3); fala(f === 'faz' ? `Valendo! ${ex(i).n}.` : f === 'pausa' ? `Descansa. Depois vem ${ex(i).n}.` : `Prepare-se. ${ex(i).n}.`); }
function segue() { if (fase === 'faz') { feitos += fazDe(T); E + 1 < T.ex.length ? comeca('pausa', E + 1) : acabou(); } else comeca('faz', E, false); }
function bate() { if (!rodando()) return; resta = (fim - Date.now()) / 1000; if (resta <= 0) return segue(); relogio(); }
function pausa() { ligaSom(); toque(14); if (rodando()) { resta = (fim - Date.now()) / 1000; fim = 0; if ('speechSynthesis' in window) speechSynthesis.cancel(); } else fim = Date.now() + resta * 1000; sec.classList.toggle('parado', !rodando()); rodando() ? bon.toca() : bon.para(); anima($('.anel', sec), { scale: [.93, 1] }, PULO); relogio(); }
function pula(d) { toque(10); sec.classList.remove('parado'); const i = E + d; if (i < 0) return comeca('faz', 0); if (d > 0 && fase !== 'faz') return comeca('faz', E, false); if (i >= T.ex.length) return acabou(); comeca('faz', i); }
function acabou() {
  clearInterval(tic); fim = 0; ativo = false; const real = Math.min(T.min, Math.max(1, Math.round((feitos / fazDe(T)) * (fazDe(T) + pausaDe(T)) / 60))), k = queima(T.met, real, peso()); bon.troca('polichinelo'); bon.atual = 'polichinelo'; bon.veloz(1); bon.toca(); sec.dataset.fase = 'fim'; $$('.trilho i', sec).forEach(t => anima(t, { scaleX: 1 }, MOLA)); $('#treino-t').textContent = 'Treino feito.';
  if (feitos) D.poeTreino(D.hoje(), { n: T.n, min: real, k }); [660, 880, 1175].forEach((f, i) => setTimeout(() => bip(f, .35, .5), i * 130)); toque([30, 60, 30, 60, 80]); fala(feitos ? 'Treino feito. Mandou bem.' : 'Treino encerrado.');
  $('.t-baixo', sec).replaceChildren(el('div.t-fim', {}, el('p.t-nome', {}, feitos ? 'Mandou bem.' : 'Fica pra próxima.'), el('p.t-dica', {}, feitos ? `${real} ${real > 1 ? 'minutos' : 'minuto'} e umas ${k} kcal gastas. Já está no seu dia. Agora beba água.` : 'Nada foi anotado.'), el('button.bt', { onclick: volta }, 'Voltar pro meu dia'))); if (!calmo) anima($$('.t-fim > *', sec), { opacity: [0, 1], y: [40, 0] }, { ...MOLA, delay: (_, i) => i * .08 });
}
function monta() {
  const temFala = 'speechSynthesis' in window, bl = temFala && el('button.ler', { 'aria-pressed': ler, onclick: () => { ler = !ler; poe('ler-treino', ler); bl.setAttribute('aria-pressed', ler); if (!ler) speechSynthesis.cancel(); else fala('Voz ligada.'); toque(10); anima(bl, { scale: [.94, 1] }, PULO); } }, 'Voz'); bon = boneco(T.ex[0], { tapete: true }); bon.atual = T.ex[0];
  sec.replaceChildren(el('div.c-topo', {}, el('button.x', { 'aria-label': 'Sair do treino', onclick: volta }, ic('volta')), el('h2', { id: 'treino-t', tabIndex: -1, 'aria-live': 'polite' }), bl || ''), el('div.trilho', { 'aria-hidden': 'true' }, T.ex.map(() => el('span', {}, el('i')))), el('div.t-palco', {}, bon.svg),
    el('div.t-baixo', {}, el('div.t-texto', {}, el('p.t-sobre'), el('p.t-nome', { 'aria-live': 'polite' }), el('p.t-dica')), el('div.t-manda', {}, el('button.x', { 'aria-label': 'Exercício anterior', onclick: () => pula(-1) }, ic('volta')), el('button.anel', { onclick: pausa }, el('span', { html: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="anda" cx="60" cy="60" r="54" pathLength="1"/></svg>' }), el('b'), el('small')), el('button.x', { 'aria-label': 'Pular pro próximo', onclick: () => pula(1) }, ic('vai')))));
}
registra('treino', {
  entra({ id }) { T = TREINOS.find(t => t.id === id) || TREINOS[1]; feitos = 0; ativo = true; ligaSom(); monta(); sec.hidden = false; sec.classList.remove('parado'); anima(sec, { opacity: 1, y: calmo ? 0 : [innerHeight, 0] }, { type: 'spring', stiffness: 210, damping: 28 }); acorda(); comeca('pronto', 0); clearInterval(tic); tic = setInterval(bate, 100); $('#treino-t').focus({ preventScroll: true }); },
  sai() { clearInterval(tic); if (ativo && feitos) { const real = Math.max(1, Math.round((feitos / fazDe(T)) * (fazDe(T) + pausaDe(T)) / 60)), k = queima(T.met, real, peso()), t = D.poeTreino(D.hoje(), { n: T.n, min: real, k }); aviso(`Anotei ${real} min de treino.`, 'Tirar', () => { D.tiraTreino(D.hoje(), t.i); dispatchEvent(new Event('fit')); }); } fim = 0; ativo = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); trava?.release?.().catch(() => {}); trava = null; bon?.para(); depois(anima(sec, { y: innerHeight }, { duration: .26, ease: [.4, 0, 1, 1] }), () => { if (vista !== 'treino') { sec.hidden = true; sec.replaceChildren(); } }); },
});
addEventListener('keydown', e => { if (vista !== 'treino' || sec.dataset.fase === 'fim') return; if (e.key === ' ') { e.preventDefault(); if (e.target.closest('button') && !e.target.closest('.anel')) return e.target.closest('button').click(); pausa(); } else if (e.key === 'ArrowRight') pula(1); else if (e.key === 'ArrowLeft') pula(-1); });

// antes de começar: o que tem no treino e quando parar
export function abreTreino(id) {
  const t = TREINOS.find(x => x.id === id), unicos = [...new Set(t.ex)], b = boneco(unicos[0]); let i = 0; const nome = el('b', {}, EXERCICIOS[unicos[0]].n), chips = unicos.map((u, k) => el('button', { type: 'button', 'aria-pressed': k === 0, onclick: () => mostra(k, true) }, EXERCICIOS[u].n));
  const mostra = (k, tocou) => { i = k; if (tocou) { clearInterval(r); toque(8); } b.troca(unicos[k]); b.toca(); nome.textContent = EXERCICIOS[unicos[k]].n; dica.textContent = EXERCICIOS[unicos[k]].dica; chips.forEach((c, n) => c.setAttribute('aria-pressed', n === k)); }, dica = el('p.miudo', {}, EXERCICIOS[unicos[0]].dica), r = calmo ? 0 : setInterval(() => { if (!b.svg.isConnected) return clearInterval(r); mostra((i + 1) % unicos.length); }, 3400);
  const f = folha(t.n, el('div.t-previa', {}, b.svg, el('div', {}, nome, dica)), el('div.t-chips', { role: 'group', 'aria-label': 'Exercícios' }, chips), el('p', {}, `${t.diz} São ${t.min} minutos: ${fazDe(t)} segundos de exercício e ${pausaDe(t)} de descanso. Gasta umas ${gastoDe(t)} kcal.`), el('p.t-cuida', {}, 'Dor no peito, tontura ou falta de ar? Pare na hora. Se tem problema de saúde ou está parado faz tempo, fale com um médico antes.'), el('button.bt', { onclick: () => { f.fecha(); vai('treino', { id }); } }, ic('play'), 'Começar'));
  return f;
}
export function abreFora(dia, aoPor) {
  let q = FORA[0], min = q[2]; const n = el('b'), k = el('span'), r = el('input', { type: 'range', min: 5, max: 180, step: 5, 'aria-label': 'Minutos', oninput: () => { min = +r.value; pinta(); } }), pinta = () => { n.textContent = min; k.textContent = `Gasta umas ${D.mil(queima(q[1], min, peso()))} kcal`; r.value = min; r.style.setProperty('--v', (min - 5) / 175); r.setAttribute('aria-valuetext', `${min} minutos`); };
  const g = el('div.t-chips', { role: 'radiogroup', 'aria-label': 'Qual treino' }, FORA.map(x => el('button', { type: 'button', role: 'radio', 'aria-checked': x === q, onclick: e => { q = x; min = x[2]; toque(8); $$('button', g).forEach(b => b.setAttribute('aria-checked', b === e.currentTarget)); anima(e.currentTarget, { scale: [.94, 1] }, PULO); pinta(); } }, x[0])));
  const f = folha('Que treino foi?', g, el('div.g-campo.regua', {}, el('div', {}, el('h3', {}, 'Quanto tempo'), el('span', {}, n, ' min')), el('div.trena', {}, el('button', { type: 'button', 'aria-label': 'Menos tempo', onclick: () => { min = Math.max(5, min - 5); pinta(); } }, ic('menos')), r, el('button', { type: 'button', 'aria-label': 'Mais tempo', onclick: () => { min = Math.min(180, min + 5); pinta(); } }, ic('mais')))), el('div.t-soma', {}, k), el('button.bt', { onclick: () => { D.poeTreino(dia, { n: q[0], min, k: queima(q[1], min, peso()) }); f.fecha(); toque([20, 40, 30]); aoPor(); } }, 'Pôr no meu dia')); pinta(); return f;
}
