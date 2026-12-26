// Peças comuns da interface.
import { animate, stagger } from '../vendor/motion.js';

export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const MOLA = { type: 'spring', stiffness: 420, damping: 32 };
export const PULO = { type: 'spring', stiffness: 380, damping: 19 };
export const SAI = { duration: .18, ease: [.4, 0, 1, 1] };
export { stagger };

// Mesma assinatura do animate do Motion, mas pula para o fim se a pessoa desligou animações.
export function anima(alvo, quadros, op = {}) { if (Array.isArray(alvo) && !alvo.length) return { finished: Promise.resolve() }; return animate(alvo, quadros, calmo ? { duration: 0 } : op); }
export const depois = (a, fn) => (a?.finished || Promise.resolve()).then(fn).catch(() => {});
export const espera = ms => new Promise(r => setTimeout(r, calmo ? Math.min(ms, 30) : ms));

// Cria elementos sem nunca interpretar texto de fora como HTML.
export function el(tag, p = {}, ...f) {
  const [t, ...cl] = tag.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
  for (const k in p) {
    const v = p[k]; if (k.startsWith('aria-') && v != null) { e.setAttribute(k, v); continue; } if (v == null || v === false) continue;
    if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className += ' ' + v;
    else if (k === 'style' && typeof v === 'object') for (const s in v) s.startsWith('--') ? e.style.setProperty(s, v[s]) : e.style[s] = v[s];
    else if (k in e && !/^(aria|role|for|list|form)/.test(k)) e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const x of f.flat(3)) if (x != null && x !== false && x !== '') e.append(x instanceof Node ? x : document.createTextNode(x));
  return e;
}

const G = {
  mic: '<rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500V22M8.500 22h7"/>',
  lupa: '<circle cx="10.500" cy="10.500" r="7"/><path d="M15.700 15.700L21.500 21.500"/>',
  garfo: '<path d="M8 2.500v6M12 2.500v6M16 2.500v6M8 8.500c0 3 1.500 4.500 4 4.500s4-1.500 4-4.500M12 13v8.500"/>',
  x: '<path d="M5 5l14 14M19 5L5 19"/>', check: '<path d="M4 12.500l5.500 5.500L20 6.500"/>', mais: '<path d="M12 4v16M4 12h16"/>', menos: '<path d="M4 12h16"/>',
  zap: '<path d="M4 20l1.300-4.200A8.500 8.500 0 1 1 8.600 19L4 20z"/><path d="M8.500 11h.01M12 11h.01M15.500 11h.01"/>',
  tel: '<path d="M6 3h3l1.800 4.800-2.300 1.700a13 13 0 0 0 6 6l1.700-2.300L21 15v3.500A2.500 2.500 0 0 1 18.500 21 15.500 15.500 0 0 1 3 5.500 2.500 2.500 0 0 1 5.500 3z"/>',
  sacola: '<path d="M5 8h14l1 13H4L5 8z"/><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>',
  boleto: '<path d="M3 5v14M6.500 5v14M9.500 5v10M12.500 5v14M16 5v10M18 5v14M21 5v14"/>',
  agenda: '<rect x="3.500" y="5" width="17" height="16" rx="2.500"/><path d="M3.500 10h17M8 2.500v4M16 2.500v4M8 14.500h3"/>',
  tarefa: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16 9.500"/>',
  copiar: '<rect x="8" y="8" width="13" height="13" rx="2.500"/><path d="M16 8V5.500A2.500 2.500 0 0 0 13.500 3h-8A2.500 2.500 0 0 0 3 5.500v8A2.500 2.500 0 0 0 5.500 16H8"/>',
  camera: '<path d="M3 8.500A2.500 2.500 0 0 1 5.500 6H8l1.500-2.500h5L16 6h2.500A2.500 2.500 0 0 1 21 8.500v9a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 17.500z"/><circle cx="12" cy="13" r="4"/>',
  foto: '<rect x="3" y="4" width="18" height="16" rx="2.500"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="M4 18l5-5 3.500 3.500L16 13l4.500 4.500"/>',
  teclado: '<rect x="2" y="5.500" width="20" height="13" rx="2.500"/><path d="M6 9.500h.01M10 9.500h.01M14 9.500h.01M18 9.500h.01M6 13h.01M18 13h.01M9 15h6"/>',
  colar: '<rect x="5" y="4.500" width="14" height="17" rx="2.500"/><path d="M9 4.500V3h6v1.500M9 11h6M9 15h4"/>',
  relogio: '<circle cx="12" cy="13" r="8.500"/><path d="M12 8.500V13l3 2M9.500 2h5"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pausa: '<path d="M8 4.500v15M16 4.500v15" stroke-width="4"/>',
  volta: '<path d="M14.500 5L7.500 12l7 7"/>', vai: '<path d="M9.500 5l7 7-7 7"/>', caderno: '<path d="M6 3h11.500A1.500 1.500 0 0 1 19 4.500v15a1.500 1.500 0 0 1-1.500 1.500H6zM3.500 7.500h3M3.500 12h3M3.500 16.500h3M10 8h5.500M10 12h5.500"/>',
  alerta: '<path d="M12 3.500L22 20.500H2z"/><path d="M12 10v4.500M12 17.500h.01"/>', escudo: '<path d="M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', link: '<path d="M10 14a4.500 4.500 0 0 0 6.500 0l3-3A4.600 4.600 0 0 0 13 4.500l-1 1M14 10a4.500 4.500 0 0 0-6.500 0l-3 3A4.600 4.600 0 0 0 11 19.500l1-1"/>',
  gente: '<circle cx="9" cy="8" r="4"/><path d="M2 20.500c0-4 3-6 7-6s7 2 7 6M16 4.500a4 4 0 0 1 0 7M18 15c2.500.700 4 2.500 4 5.500"/>', giro: '<path d="M20 11a8 8 0 1 0-2 6.500M20 4v7h-7"/>', lixo: '<path d="M4 6.500h16M9 6V3.500h6V6M6 6.500l1 14h10l1-14M10 11v6M14 11v6"/>',
  casa: '<path d="M3.500 11L12 4l8.500 7M6 9.500V20h12V9.500"/>', compartilhar: '<path d="M12 15V3M7.500 7L12 2.500 16.500 7M6 11H4.500v10h15V11H18"/>', pontos: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>',
  dinheiro: '<rect x="2.500" y="6" width="19" height="12" rx="2.500"/><circle cx="12" cy="12" r="2.800"/><path d="M6 12h.01M18 12h.01"/>', chave: '<circle cx="8" cy="15.500" r="4.500"/><path d="M11.500 12.500L20.500 3.500M16.500 7.500l3 3"/>', cracha: '<rect x="3" y="5.500" width="18" height="14" rx="2.500"/><circle cx="8.500" cy="11.500" r="2"/><path d="M5.500 16.500c.500-1.500 1.500-2 3-2s2.500.500 3 2M14.500 10.500h3.500M14.500 14h3.500"/>',
  nada: '<circle cx="12" cy="12" r="9"/><path d="M6 18L18 6"/>', interroga: '<path d="M8 8.500a4 4 0 1 1 5.500 3.700c-1 .500-1.500 1.200-1.500 2.300v.500M12 19h.01"/>',
};
export const ic = n => el('span.icn', { html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[n] || ''}</svg>` });
export const poeIcones = (r = document) => $$('[data-ic]', r).forEach(e => { e.innerHTML = ic(e.dataset.ic).innerHTML; });
export const toque = (p = 12) => { try { navigator.vibrate?.(p); } catch {} };

export async function copia(txt) {
  try { await navigator.clipboard.writeText(txt); return true; } catch {}
  const t = el('textarea', { value: txt, readOnly: true, style: { position: 'fixed', opacity: 0, top: 0 } }); ($('.camada') || document.body).append(t); t.select(); t.setSelectionRange(0, 99999);
  let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); return ok;
}

// Aviso curto embaixo, com desfazer quando faz sentido.
export function aviso(txt, acao, fn) {
  const c = $('#avisos'); while (c.children.length > 1) c.firstChild.remove();
  const a = el('div.aviso', {}, txt, acao && el('button', { onclick: () => { some(); fn(); } }, acao)); c.append(a);
  anima(a, { y: [40, 0], opacity: [0, 1], scale: [.94, 1] }, MOLA);
  let foi = false; const some = () => { if (foi) return; foi = true; depois(anima(a, { y: 24, opacity: 0 }, SAI), () => a.remove()); };
  setTimeout(some, acao ? 6000 : Math.max(3200, txt.length * 62));
}

// Folha que sobe de baixo. Fecha no X, tocando fora, arrastando ou com Esc.
export function folha(titulo, ...conteudo) {
  const antes = document.activeElement, fundo = el('div.fundo'), id = 'f' + Math.random().toString(36).slice(2, 7), paradas = [...document.body.children].filter(e => !/^(folhas|avisos)$/.test(e.id) && !e.inert);
  const cx = el('section.folha', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': id }, el('div.puxa'), el('div.cab', {}, el('h2', { id }, titulo), el('button.x', { 'aria-label': 'Fechar', onclick: () => fecha() }, ic('x'))), el('div.rola', {}, ...conteudo));
  const raiz = el('div.camada', {}, fundo, cx); $('#folhas').append(raiz); paradas.forEach(e => { e.inert = true; });
  anima(fundo, { opacity: [0, 1] }, { duration: .25 }); anima(cx, { y: ['100%', '0%'] }, { type: 'spring', stiffness: 330, damping: 34 });
  let foi = false; const fecha = () => { if (foi) return; foi = true; removeEventListener('keydown', tecla, true); paradas.forEach(e => { e.inert = false; }); anima(fundo, { opacity: 0 }, SAI); depois(anima(cx, { y: '105%' }, { duration: .24, ease: [.4, 0, 1, 1] }), () => raiz.remove()); antes?.focus?.({ preventScroll: true }); };
  const tecla = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); fecha(); } }; addEventListener('keydown', tecla, true); fundo.onclick = fecha;
  let y0 = null, dy = 0;
  for (const a of [$('.puxa', cx), $('.cab', cx)]) {
    a.onpointerdown = e => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; a.setPointerCapture(e.pointerId); };
    a.onpointermove = e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); cx.style.transform = `translateY(${dy}px)`; };
    a.onpointerup = a.onpointercancel = () => { if (y0 == null) return; y0 = null; dy > 90 ? fecha() : anima(cx, { y: [dy, 0] }, MOLA); };
  }
  $('.x', cx).focus({ preventScroll: true }); return { cx, fecha };
}

// Instalar no celular: mostra o caminho certo para cada aparelho.
export const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), ANDROID = /android/i.test(navigator.userAgent), INSTALADO = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export function instalar(nome) {
  const sec = $('#instalar'); if (sec && INSTALADO) sec.hidden = true; if (INSTALADO) document.documentElement.classList.add('instalado');
  const abas = $$('[data-aparelho]'), escolhe = q => { abas.forEach(b => b.setAttribute('aria-selected', b.dataset.aparelho === q)); $$('[data-passos]').forEach(p => { p.hidden = p.dataset.passos !== q; if (!p.hidden) anima([...p.children], { opacity: [0, 1], x: [24, 0] }, { ...MOLA, delay: stagger(.06) }); }); };
  abas.forEach(b => { b.onclick = () => escolhe(b.dataset.aparelho); }); if (ANDROID) escolhe('android');
  let convite = null; const bt = $('#bt-instalar'); addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; if (bt) bt.hidden = false; });
  if (bt) bt.onclick = async () => { if (!convite) return; convite.prompt(); const r = await convite.userChoice; convite = null; bt.hidden = true; if (r.outcome === 'accepted') aviso(`Pronto. ${nome} está na tela do seu celular.`); };
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').then(r => r.addEventListener('updatefound', () => { const n = r.installing; n?.addEventListener('statechange', () => { if (n.state === 'installed' && navigator.serviceWorker.controller) aviso('Tem versão nova.', 'Atualizar', () => location.reload()); }); })).catch(() => {});
}
