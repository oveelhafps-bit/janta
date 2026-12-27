// As seções: a prateleira que vira janta, o cardápio que passa, a foto e o passo a passo.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI } from './ui.js';
import { scroll, inView } from '../vendor/motion.js';
import { RECEITAS, encaixa, sugere, passos } from './motor.js';
import { icone } from './desenhos.js';
import { pratoImg } from './pratos.js';
import { carta } from './opcoes.js';

// roda enquanto a seção está na tela
const naTela = (e, volta) => { let vivo = false, v = 0; new IntersectionObserver(([x]) => { const a = x.isIntersecting; if (a && !vivo) { vivo = true; const k = ++v; (async () => { while (vivo && k === v) { await volta(() => vivo && k === v); if (calmo) break; } })(); } else if (!a) vivo = false; }, { threshold: .25 }).observe(e); };

export function liga(abre) {
  if (!calmo) $$('.xadrez').forEach(x => scroll(p => x.style.setProperty('--anda', (p - .5) * -260 + 'px'), { target: x, offset: ['start end', 'end start'] }));

  /* o que tem vira janta: tudo sai do motor de verdade */
  const sec = $('.demo-junta'), prat = $('.prateleira', sec), sai = $('.sai', sec), CASOS = [['ovo', 'arrozp', 'alho'], ['frango', 'creme', 'alho'], ['pao', 'linguica', 'milho'], ['batata', 'moida', 'cheiro'], ['macarrao', 'atum', 'alho']]; let n = 0;
  naTela(sec, async vivo => {
    const tem = CASOS[n++ % CASOS.length], c = sugere(tem)[0], its = tem.map(id => el('span', { html: icone(id) })); prat.replaceChildren(...its); const k = carta(c); k.tabIndex = -1; k.inert = true; sai.replaceChildren(k); if (calmo) return;
    anima(k, { opacity: 0 }, { duration: 0 }); its.forEach((s, i) => anima(s, { y: [-90, 0, -12, 0], opacity: [0, 1, 1, 1], rotate: [i % 2 ? 14 : -14, 0, 0, 0] }, { duration: .6, delay: i * .15, times: [0, .5, .75, 1], ease: ['easeIn', 'easeOut', 'easeIn'] })); await espera(600 + tem.length * 150); if (!vivo()) return;
    anima(k, { opacity: [0, 1], scale: [1.25, 1] }, { type: 'spring', stiffness: 250, damping: 20 }); anima(k, { rotate: [-10, -1.5] }, { type: 'spring', stiffness: 120, damping: 6.5 }); await espera(3400); if (!vivo()) return;
    anima(its, { opacity: 0, y: 14 }, SAI); await anima(k, { y: 90, opacity: 0, rotate: 8 }, { duration: .25, ease: 'easeIn' }).finished; await espera(120);
  });

  /* o cardápio inteiro, em duas filas que andam devagar. Cada dia aparece um pedaço dele, e os desenhos saem aos poucos, quando a vitrine está chegando */
  const F = [], fila = (img, faz) => { F.push([img, faz]); return img; }, desenha = () => { const t = performance.now(); while (F.length && performance.now() - t < 9) { const [img, faz] = F.shift(); img.src = faz(); } if (F.length) setTimeout(desenha, 16); };
  new IntersectionObserver(([q], o) => { if (q.isIntersecting) { o.disconnect(); desenha(); } }, { rootMargin: '1400px 0px' }).observe($('.esteira'));
  const pratoM = r => { const c = encaixa(r, new Set(r.precisa.flat().concat(r.combina)), false); return el('button.prato-m', { onclick: () => abre(r.id) }, el('span.pr', {}, fila(el('img', { alt: '', width: 112, height: 112, decoding: 'async' }), () => pratoImg(r.id, c.escolha.concat(c.extras)))), el('b', {}, r.n), el('span.min', {}, ic('relogio'), `${r.min} min`)); };
  const hoje = Math.floor(Date.now() / 864e5), V = Array.from({ length: 88 }, (_, i) => RECEITAS[(hoje * 88 + i) * 37 % RECEITAS.length]), meio = Math.ceil(V.length / 2); $$('.esteira').forEach((e, i) => {
    const pista = el('div', {}, (i ? V.slice(meio) : V.slice(0, meio)).map(pratoM)); e.append(pista); if (calmo) return;
    let x = 0, d = i ? -1 : 1, para = 0, ult = 0, vivo = false; const max = () => pista.scrollWidth - e.clientWidth; if (i) { x = Math.min(900, max()); } const mexeu = () => { para = performance.now() + 3500; };
    for (const ev of ['pointerdown', 'wheel', 'touchmove', 'focusin']) e.addEventListener(ev, mexeu, { passive: true }); e.addEventListener('pointerenter', a => { if (a.pointerType === 'mouse') para = Infinity; }); e.addEventListener('pointerleave', a => { if (a.pointerType === 'mouse') para = 0; });
    const anda = t => { if (!vivo) return; requestAnimationFrame(anda); const dt = Math.min(50, t - (ult || t)); ult = t; if (t < para) return; x += d * dt * .026; if (x > max() - e.scrollLeft) d = -1; if (x < -e.scrollLeft) d = 1; pista.style.transform = `translate3d(${-x}px,0,0)`; };
    new IntersectionObserver(([q]) => { const a = q.isIntersecting; if (a && !vivo) { vivo = true; ult = 0; requestAnimationFrame(anda); } else if (!a) vivo = false; }).observe(e);
  });

  /* a foto: o visor passa e as coisas aparecem */
  const df = $('.demo-foto'), vis = $('.visor', df), ACHA = JSON.parse(df.dataset.acha || '[]'), pct = v => v * 100 + '%', poe = p => { const m = el('span.marca', { html: icone(p[0]), style: { left: pct(p[1]), top: pct(p[2]) } }); df.append(m); return m; };
  if (ACHA.length) naTela(df, async vivo => {
    $$('.marca', df).forEach(m => m.remove()); if (calmo) { ACHA.forEach(poe); return; } anima(vis, { opacity: 1 }, { duration: .2 });
    for (const p of ACHA) { if (!vivo()) return; anima(vis, { left: pct(p[1] - .17), top: pct(p[2] - .13), width: '34%', height: '26%' }, { type: 'spring', stiffness: 200, damping: 24 }); await espera(430); anima(poe(p), { scale: [0, 1], y: [20, 0] }, PULO); await espera(170); }
    anima(vis, { opacity: 0 }, { duration: .25 }); await espera(3200); if (vivo()) await anima($$('.marca', df), { scale: 0 }, { ...SAI, delay: i => i * .04 }).finished;
  });

  /* um passo por vez */
  const dp = $('.demo-passo .aparece'), c = sugere(['macarrao', 'alho', 'tomate', 'bacon'])[0], P = passos(c).slice(0, 4); let k = 0;
  naTela($('.demo-passo'), async vivo => {
    const p = P[k++ % P.length], anel = p.m > 0 && el('div.anel', {}, el('span', { html: '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle class="anda" cx="60" cy="60" r="54" pathLength="1"/></svg>' }), el('b', {}, `${p.m}:00`)), x = el('div', { style: { display: 'grid', gap: '24px' } }, el('p', {}, p.t), anel); dp.replaceChildren(x); if (calmo) return; anima(x, { x: [120, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 220, damping: 25 }); await espera(anel ? 700 : 2900); if (!vivo()) return;
    if (anel) { const b = $('b', anel), a = $('.anda', anel); a.style.transition = 'none'; await anima(0, 1, { duration: 2.6, ease: [.3, 0, .6, 1], onUpdate: v => { const s = Math.ceil(p.m * 60 * (1 - v)); b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; a.style.strokeDashoffset = v; } }).finished; anima(anel, { rotate: [0, -6, 6, -4, 0], scale: [1, 1.08, 1] }, { duration: .5 }); await espera(800); } if (vivo()) await anima(x, { x: -120, opacity: 0 }, { duration: .18, ease: 'easeIn' }).finished;
  });

  /* o prato que conta: a comida cai na borda e o número sobe */
  const dfit = $('.demo-fit'); new IntersectionObserver(async ([q], o) => {
    if (!q.isIntersecting) return; o.disconnect(); const [{ discoVazio, arruma, gira }, { COMIDAS, conta }] = await Promise.all([import('./fit.js'), import('./comidas.js')]), D1 = [['cafeleite', 1], ['pao', 1], ['ovofrito', 2], ['banana', 1], ['arroz', 5], ['feijao', 1], ['frango', 1.5], ['salada', 1], ['iogurte', 1], ['maca', 1], ['peixe', 1.5], ['batatadoce', 1]].map(([id, n], i) => { const c = COMIDAS.get(id); return { i: 'd' + i, f: id, k: conta(c, n, c.u).k }; }), META = 2100, p = discoVazio(); dfit.append(p); const num = $('.f-num', p), b = el('b', {}, '0'); num.append(b, el('span', {}, `de ${META.toLocaleString('pt-BR')} kcal`));
    naTela(dfit, async vivo => {
      const L = []; let t = 0; arruma(p, [], false); gira(p, 0, META, true); b.textContent = 0; if (calmo) { arruma(p, D1); t = D1.reduce((a, x) => a + x.k, 0); gira(p, t, META); b.textContent = t.toLocaleString('pt-BR'); return; } await espera(350);
      for (const x of D1) { if (!vivo()) return; L.push(x); const de = t; t += x.k; arruma(p, L, true); gira(p, t, META); anima(de, t, { duration: .5, onUpdate: v => { b.textContent = Math.round(v).toLocaleString('pt-BR'); } }); await espera(560); }
      await espera(3600); if (vivo()) await anima($$('.f-coisa', p), { scale: 0, rotate: 90 }, { ...SAI, delay: i => i * .03 }).finished;
    });
  }, { rootMargin: '500px 0px' }).observe(dfit);

  /* os três cartões do fitness: o boneco troca de exercício, a água corre e os pratos giram */
  const vt = $('.fit-vitrine'), vaiFit = depoisDe => { dispatchEvent(new Event('abre-fit')); setTimeout(depoisDe, 1100); }; $('.v-agua', vt).onclick = () => vaiFit(() => $('.a-barra')?.click()); $('.v-cardapio', vt).onclick = () => vaiFit(async () => (await import('./cardapio.js')).abreCardapio()); $('.v-treino', vt).onclick = () => vaiFit(() => $('.f-treino')?.scrollIntoView({ block: 'center', behavior: calmo ? 'instant' : 'smooth' })); $('.v-leves', vt).onclick = () => vaiFit(() => $('.f-leves .link')?.click());
  new IntersectionObserver(async ([q], o) => {
    if (!q.isIntersecting) return; o.disconnect(); const [{ boneco, EXERCICIOS }, { FILTRO }, { ehFit }] = await Promise.all([import('./boneco.js'), import('./agua.js'), import('./nutri.js')]), nomes = Object.keys(EXERCICIOS), b = boneco('agachamento'), em = $('.v-treino em', vt), fl = $('.v-filtro', vt), pr = $('.v-pratos', vt); $('.v-gente', vt).append(b.svg); fl.innerHTML = FILTRO.replaceAll('jarra', 'jarra-v');
    const nv = $('.nivel', fl), fio = $('.fio', fl), L = RECEITAS.map(r => encaixa(r, new Set(r.precisa.flat().concat(r.combina)), false)).filter(c => c.r.fit && ehFit(c)), img = () => { const c = L[k++ % L.length], i = el('img', { src: pratoImg(c.r.id, c.escolha.concat(c.extras)), alt: '' }); return i; }; let n = 1, k = 3; fio.style.strokeDasharray = '1 1'; fio.style.strokeDashoffset = 1; nv.style.transform = 'translateY(178px)'; pr.append(img()); if (calmo) { nv.style.transform = 'translateY(130px)'; return; }
    naTela(vt, async () => {
      em.textContent = `Agora: ${EXERCICIOS[nomes[n]].n.toLowerCase()}.`; b.troca(nomes[n]); n = (n + 1) % nomes.length; const nivel = 178 - (n % 5) * 14; anima(fio, { strokeDashoffset: [1, 0] }, { duration: .2 }); anima(nv, { y: nivel }, { type: 'spring', stiffness: 50, damping: 12 }); const velho = $('img', pr), novo = img(); pr.append(novo); anima(velho, { x: [0, -170], rotate: [0, -90], opacity: [1, 0] }, { duration: .4, ease: 'easeIn' }).finished.then(() => velho.remove()); anima(novo, { x: [190, 0], rotate: [120, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 120, damping: 15 });
      await espera(900); anima(fio, { strokeDashoffset: [0, -1] }, { duration: .2 }); await espera(2700);
    });
  }, { rootMargin: '300px 0px' }).observe(vt);
  // a bandeja: cardápios de verdade, sorteados na hora
  const tira = $('.v-cardapio .k-tira', vt); new IntersectionObserver(async ([q], o) => {
    if (!q.isIntersecting) return; o.disconnect(); const [P, { figuraDe }] = await Promise.all([import('./plano.js'), import('./cardapio.js')]), nichos = P.REFS.map(() => el('span')); tira.append(...nichos); let s = Math.floor(Date.now() / 6e5), d = P.monta({ sorte: P.dado(s) }); nichos.forEach((n, i) => n.append(figuraDe(d[P.REFS[i]]))); if (calmo) return;
    naTela(tira, async vivo => { await espera(2600); if (!vivo()) return; d = P.monta({ sorte: P.dado(++s) }); for (let i = 0; i < 4; i++) { const v = nichos[i].firstChild, n = figuraDe(d[P.REFS[i]]); await anima(v, { scale: .2, rotate: 160, opacity: 0 }, { duration: .16, ease: 'easeIn' }).finished; v.replaceWith(n); anima(n, { scale: [.2, 1], rotate: [-160, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 170, damping: 16 }); await espera(90); if (!vivo()) return; } });
  }, { rootMargin: '300px 0px' }).observe(tira);
}
