// O lembrete de água. Com o app fechado quem avisa é o calendário do celular; com ele aberto, avisa aqui mesmo.
import { aviso, toque } from './ui.js';
import { le, poe } from './guarda.js';
import { vista } from './nav.js';
import * as D from './diario.js';

export const COPO = 250, lembrete = () => le('agua-lembrete', null), guardaLembrete = c => poe('agua-lembrete', c);
export const horarios = c => { const L = []; for (let m = c.de * 60; m <= c.ate * 60; m += c.cada) L.push(m); return L; };
export const hora = m => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`, cadaQuanto = c => ({ 60: 'de hora em hora', 90: 'a cada hora e meia', 120: 'a cada 2 horas', 180: 'a cada 3 horas' })[c];
const falta = () => { const m = D.meta()?.agua || 2000, a = D.dia(D.hoje()).agua; return Math.max(0, m - a); };
export function bebi(ml = COPO) { D.poeAgua(D.hoje(), ml); toque([10, 60, 10]); dispatchEvent(new Event('fit')); }
async function mostra(c) {
  const f = falta(), txt = f > 0 ? `Faltam ${Math.ceil(f / COPO)} ${f > COPO ? 'copos' : 'copo'} pra fechar o dia.` : 'Um copo agora vai bem.';
  if (document.hidden) { if (!c.aqui || !('Notification' in window) || Notification.permission !== 'granted') return false; const r = await navigator.serviceWorker?.ready.catch(() => null), o = { body: txt, tag: 'agua', renotify: true, icon: 'img/icone-192.png', badge: 'img/icone-192.png', lang: 'pt-BR', actions: [{ action: 'bebi', title: 'Bebi um copo' }] }; try { r ? await r.showNotification('Hora da água', o) : new Notification('Hora da água', { body: txt }); } catch { return false; } return true; }
  aviso(`Hora da água. ${txt}`, 'Bebi um copo', () => { bebi(); aviso('Anotado.'); }); toque([40, 60, 40]); return true;
}
let mostrando = false; async function vigia() {
  const c = lembrete(); if (!c?.ligado || mostrando || /^(treino|cozinhar)$/.test(vista)) return; const n = new Date(), min = n.getHours() * 60 + n.getMinutes(), vez = horarios(c).filter(m => m <= min).at(-1); if (vez == null || min - vez > 50) return;
  const ch = `${D.hoje()} ${vez}`, g = D.ultimoGole(); if (le('agua-avisou', '') === ch || g && Date.now() - g < c.cada * 3e4 || D.meta()?.agua && falta() === 0) return; mostrando = true; if (await mostra(c)) poe('agua-avisou', ch); mostrando = false;
}
setTimeout(vigia, 2600); setInterval(vigia, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(vigia, 700); });
