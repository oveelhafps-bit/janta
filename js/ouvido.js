// Escuta pela voz do navegador, em português. Quem decide que acabou é o silêncio depois da última palavra, não o navegador, que demora.
//
// iOS 27 tem um defeito (WebKit 326069): depois da primeira escuta, as próximas abrem e só recebem silêncio. O contorno tem três partes:
// nunca cortar uma escuta (ela termina sozinha, a gente só para de olhar), reaproveitar a que ainda está aberta, e, antes de abrir
// outra, o celular falar "Pode falar", que acorda o som do aparelho. Se mesmo assim vier silêncio, aoSurdo leva pro microfone do teclado.
import { ANDROID, IOS } from './ui.js';
import { limpo } from './motor.js';
import { escutaPropria, temProprio, prepara } from './ouvido-proprio.js';

const SR = window.SpeechRecognition || window.webkitSpeechRecognition, VERSAO = +(/Version\/(\d+)/.exec(navigator.userAgent)?.[1] || 0);
export const TRAVA = IOS && (VERSAO >= 27 || !VERSAO), PROPRIO = temProprio() && (TRAVA || !SR), temVoz = () => !!SR || PROPRIO;
const MOTIVO = {
  'no-speech': 'Não ouvi nada. Toque e fale de novo, mais perto do celular.',
  network: 'Sem internet pra transformar a voz em texto. Escreva ou use o microfone do teclado.',
  'audio-capture': 'Não achei o microfone deste aparelho. Dá pra escrever.',
  'not-allowed': 'O microfone está bloqueado pra este site. Libere nos ajustes do navegador, ou escreva.',
  'service-not-allowed': IOS ? 'O iPhone não liberou a voz. Veja se o Ditado está ligado em Ajustes, Geral, Teclado. Ou escreva.' : 'Este navegador não liberou a voz. Use o microfone do teclado ou escreva.',
};
const NAO_ABRIU = 'O microfone não abriu. Toque de novo, ou escreva.';

// os sites dividem o mesmo Safari: se um já usou o microfone, o outro também precisa do contorno
const USO = 'canivete.mic', usou = () => { try { return Date.now() - (+localStorage.getItem(USO) || 0) < 12 * 36e5; } catch { return false; } }, marca = () => { try { localStorage.setItem(USO, Date.now()); } catch {} };

/* uma escuta por vez. A sessão pode viver mais do que quem pediu: { rec, texto, base, dono, corta } */
let sessao = null;
const palavras = t => t.split(/\s+/).filter(Boolean);
function junta(res) { let t = '', tudo = true; for (const r of res) { tudo &&= r.isFinal; const x = r[0].transcript.trim(); if (!x) continue; if (t && limpo(x).startsWith(limpo(t))) t = x; else t += (t ? ' ' : '') + x; } return [t, tudo]; }
function abre(dono) {
  const rec = new SR(), s = { rec, texto: '', antes: '', base: '', dono, aberta: false, corta: 0 }; sessao = s;
  rec.lang = 'pt-BR'; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = !ANDROID && !TRAVA; // no Android, contínuo repete frases; no iOS 27, só termina sozinho sem contínuo
  const abriu = () => { if (s.aberta) return; s.aberta = true; marca(); s.dono?.abriu(); };
  rec.onaudiostart = abriu; rec.onspeechstart = abriu; rec.onstart = () => setTimeout(abriu, 400);
  rec.onresult = e => {
    abriu(); const [t, tudo] = junta(e.results); if (!t) return;
    // no iPhone, depois de uma pausa o texto pode recomeçar do zero: o que já tinha sido ouvido fica guardado
    if (s.ult && palavras(t).length < palavras(s.ult).length * .5 && !limpo(s.ult).startsWith(limpo(t)) && limpo(t).split(' ')[0] !== limpo(s.ult).split(' ')[0]) s.antes = (s.antes ? s.antes + ' ' : '') + s.ult;
    s.ult = t; s.texto = (s.antes ? s.antes + ' ' : '') + t; const novo = s.base ? palavras(s.texto).slice(palavras(s.base).length).join(' ') : s.texto; s.dono?.ouviu(novo, tudo && !rec.continuous);
  };
  rec.onerror = e => { if (e.error !== 'aborted') s.dono?.erro(e.error); };
  rec.onend = () => { clearTimeout(s.corta); if (sessao === s) sessao = null; s.dono?.fechou(s.aberta); s.dono = null; };
  try { rec.start(); } catch { sessao = null; dono.erro(''); }
  return s;
}
function larga(d) { // quem pediu já tem o que queria
  const s = sessao; if (!s || s.dono !== d) return; s.dono = null; s.base = s.texto;
  if (TRAVA) s.corta = setTimeout(() => { try { s.rec.abort(); } catch {} }, 15000); // só em último caso: cortar deixa a próxima muda
  else try { s.rec.abort(); } catch {}
}
// abriu e não veio som: solta logo, e por um minuto e meio o caminho é o teclado
let surdoEm = 0; export const micTravado = () => Date.now() - surdoEm < 90000;
function ensurdeceu() { surdoEm = Date.now(); const s = sessao; if (s) { s.dono = null; try { s.rec.abort(); } catch {} } }
addEventListener('pagehide', () => { try { sessao?.rec.abort(); } catch {} });

// o celular diz "Pode falar" e, assim que ele cala, o microfone abre
function aviso(depois) {
  let foi = false; const vai = () => { if (foi) return; foi = true; clearTimeout(t); setTimeout(depois, 120); }, t = setTimeout(vai, 2400);
  try { const u = new SpeechSynthesisUtterance('Pode falar.'); u.lang = 'pt-BR'; u.rate = 1.1; u.volume = .7; const v = speechSynthesis.getVoices().find(v => /^pt[-_]BR/i.test(v.lang)); if (v) u.voice = v; u.onend = u.onerror = vai; if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { vai(); }
}

// aoAbrir(): está ouvindo de verdade. aoOuvir(texto): a cada palavra. aoEsperar(ms): silêncio, fecha em ms; 0 quando voltou a falar.
// aoFim(texto). aoErro(recado, tentarDeNovo). aoSurdo(): abriu e não chega som. pausa(texto): quanto silêncio fecha.
export function escuta(o) { if (PROPRIO) { marca(); return escutaPropria(o); } return escutaNavegador(o); }
// quem já usou o microfone antes não espera: a rede do ouvido vai chegando enquanto a página está aberta
if (PROPRIO && usou()) setTimeout(() => prepara().catch(() => {}), 900);
function escutaNavegador({ aoAbrir = () => {}, aoOuvir, aoEsperar = () => {}, aoFim, aoErro, aoSurdo, pausa = () => 1300 }) {
  let texto = '', t1 = 0, t2 = 0, acabou = false, aberto = false, ultimo = 0, folga = 0; const suspeito = TRAVA && usou();
  const para = () => { clearTimeout(t1); clearTimeout(t2); }, fim = fn => { if (acabou) return; acabou = true; para(); larga(d); fn(); }, termina = () => fim(() => aoFim(texto));
  const surdo = () => { ensurdeceu(); fim(aoSurdo); };
  // quem fala com pausas ganha mais tempo: a maior pausa que já teve no meio da fala vira a medida
  const silencio = () => { const agora = performance.now(); if (ultimo) folga = Math.max(folga, agora - ultimo); ultimo = agora; para(); aoEsperar(0); const ms = Math.max(pausa(texto), Math.min(2600, folga > 700 ? folga * 1.4 + 250 : 0)); t1 = setTimeout(() => aoEsperar(ms - 250), 250); t2 = setTimeout(termina, ms); };
  const d = {
    abriu() { if (aberto || acabou) return; aberto = true; para(); t2 = setTimeout(() => suspeito && aoSurdo ? surdo() : fim(() => aoErro(MOTIVO['no-speech'], true)), suspeito ? 5500 : 7000); aoAbrir(suspeito); },
    ouviu(t, fechado) { if (acabou || !t) return; if (t !== texto) { texto = t; aoOuvir(t); silencio(); } if (fechado) termina(); }, // uma fala por toque: fechou, pode seguir
    erro(e) { if (acabou) return; if (texto) return termina(); if (e === 'no-speech' && suspeito && aoSurdo) return surdo(); fim(() => aoErro(e ? MOTIVO[e] || 'O navegador não liberou o microfone. Use o microfone do teclado ou escreva.' : NAO_ABRIU, !e || e === 'no-speech')); },
    fechou(estava) { if (acabou) return; if (texto) return termina(); if (TRAVA && aberto && !d.repetiu) { d.repetiu = true; aberto = false; para(); return nova(true); } estava && suspeito && aoSurdo ? surdo() : fim(() => aoErro(estava ? MOTIVO['no-speech'] : NAO_ABRIU, true)); },
  };
  const nova = comAviso => { const vai = () => { if (acabou) return; if (sessao && !TRAVA) { const s = sessao; let foi = false; const liga = () => { if (!foi && !acabou) { foi = true; abre(d); } }; s.rec.addEventListener('end', liga, { once: true }); setTimeout(liga, 450); } else abre(d); }; comAviso ? aviso(vai) : vai(); t2 = setTimeout(() => fim(() => aoErro(NAO_ABRIU, true)), 9000); };
  if (TRAVA && sessao) { clearTimeout(sessao.corta); sessao.dono = d; sessao.base = sessao.texto; if (sessao.aberta) d.abriu(); else t2 = setTimeout(() => fim(() => aoErro(NAO_ABRIU, true)), 9000); } else nova(suspeito);
  return {
    para: () => { if (acabou) return; para(); if (!texto) return termina(); if (!TRAVA) try { sessao?.rec.stop(); } catch {} t2 = setTimeout(termina, 380); }, // um instante pra última palavra chegar
    cancela: () => fim(() => {}),
  };
}
