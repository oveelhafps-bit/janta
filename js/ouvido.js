// Escuta pela voz do navegador, em português. Não espera o navegador avisar que acabou, porque ele demora:
// quem decide é o silêncio depois da última palavra, e aí vale o que já foi ouvido.
import { ANDROID, IOS } from './ui.js';
import { limpo } from './motor.js';

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const temVoz = () => !!SR;
const MOTIVO = {
  'no-speech': 'Não ouvi nada. Toque e fale de novo, mais perto do celular.',
  network: 'Sem internet pra transformar a voz em texto. Escreva ou use o microfone do teclado.',
  'audio-capture': 'Não achei o microfone deste aparelho. Dá pra escrever.',
  'not-allowed': 'O microfone está bloqueado pra este site. Libere nos ajustes do navegador, ou escreva.',
  'service-not-allowed': IOS ? 'O iPhone não liberou a voz. Veja se o Ditado está ligado em Ajustes, Geral, Teclado. Ou escreva.' : 'Este navegador não liberou a voz. Use o microfone do teclado ou escreva.',
};
let fechando = null; // a escuta anterior ainda está soltando o microfone

// aoAbrir(): o microfone está ouvindo de verdade. aoOuvir(texto): a cada palavra. aoEsperar(ms): ficou em silêncio e
// fecha em ms; 0 quando voltou a falar. aoFim(texto). aoErro(recado, tentarDeNovo). pausa(texto): quanto silêncio fecha.
export function escuta({ aoAbrir = () => {}, aoOuvir, aoEsperar = () => {}, aoFim, aoErro, pausa = () => 1300 }) {
  const rec = new SR(); let texto = '', t1 = 0, t2 = 0, acabou = false, aberto = false, fechou = false, ultimo = 0, folga = 0;
  rec.lang = 'pt-BR'; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = !ANDROID; // no Android, contínuo repete frases
  const para = () => { clearTimeout(t1); clearTimeout(t2); }, fim = fn => { if (acabou) return; acabou = true; para(); fn(); };
  const solta = () => { if (fechou) return; fechando = rec; try { rec.abort(); } catch {} };
  const termina = () => fim(() => { solta(); aoFim(texto); });
  const abriu = () => { if (aberto || acabou) return; aberto = true; para(); t2 = setTimeout(() => fim(() => { solta(); aoErro(MOTIVO['no-speech'], true); }), 7000); aoAbrir(); };
  // quem fala com pausas ganha mais tempo: a maior pausa que já teve no meio da fala vira a medida
  const silencio = () => { const agora = performance.now(); if (ultimo) folga = Math.max(folga, agora - ultimo); ultimo = agora; para(); aoEsperar(0); const ms = Math.max(pausa(texto), Math.min(2600, folga > 700 ? folga * 1.4 + 250 : 0)); t1 = setTimeout(() => aoEsperar(ms - 250), 250); t2 = setTimeout(termina, ms); };
  rec.onaudiostart = abriu; rec.onspeechstart = abriu; rec.onstart = () => setTimeout(abriu, 400);
  rec.onresult = e => {
    if (acabou) return; abriu(); let t = '', tudo = true;
    for (const r of e.results) { tudo &&= r.isFinal; const x = r[0].transcript.trim(); if (!x) continue; if (t && limpo(x).startsWith(limpo(t))) t = x; else t += (t ? ' ' : '') + x; }
    if (t && t !== texto) { texto = t; aoOuvir(t); silencio(); }
    if (texto && tudo && !rec.continuous) termina(); // uma fala por toque: fechou, pode seguir
  };
  rec.onerror = e => { if (e.error === 'aborted' || acabou) return; if (texto) return termina(); fim(() => aoErro(MOTIVO[e.error] || 'O navegador não liberou o microfone. Use o microfone do teclado ou escreva.', e.error === 'no-speech')); };
  rec.onend = () => { fechou = true; if (fechando === rec) fechando = null; fim(() => texto ? aoFim(texto) : aberto ? aoErro(MOTIVO['no-speech'], true) : aoErro('O microfone não abriu. Toque de novo, ou escreva.', true)); };
  let ligou = false; const liga = () => { if (ligou || acabou) return; ligou = true; try { rec.start(); } catch { fim(() => aoErro('O microfone não abriu. Toque de novo, ou escreva.', true)); } };
  if (fechando) { fechando.addEventListener('end', liga, { once: true }); setTimeout(liga, 450); } else liga();
  t2 = setTimeout(() => fim(() => { solta(); aoErro('O microfone não abriu. Toque de novo, ou escreva.', true); }), 9000);
  return {
    para: () => { if (acabou) return; para(); if (!texto) return termina(); try { rec.stop(); } catch {} t2 = setTimeout(termina, 380); }, // um instante pra última palavra chegar
    cancela: () => fim(solta),
  };
}
