// Janta: abre a geladeira, marca o que tem e cozinha.
import { $, $$, poeIcones, anima, calmo, MOLA, stagger, instalar } from './ui.js';
import { vai, vista } from './nav.js';
import * as cena from './cena.js';
import { RECEITAS } from './motor.js';
import { tem } from './tem.js';
import { aoMudar } from './guarda.js';
import './escolha.js';
import './receita.js';
import './opcoes.js';
import './cozinhar.js';
import { pedeFoto } from './foto.js';
import { abreLista } from './compras.js';
import * as D from './diario.js';
import { bebi } from './gole.js';

poeIcones(); instalar('Janta'); $('#n-receitas').textContent = RECEITAS.filter(r => r.quando !== 'lanche').length;
const abrir = () => { if (vista === 'inicio') { scrollTo({ top: 0, behavior: 'instant' }); vai('escolha'); } };
$('#abrir').onclick = abrir; cena.aoTocar(abrir);
/* o fitness só carrega quando alguém abre */
const abreFit = async () => { await import('./fit.js'); if (vista !== 'fit') { if (vista === 'inicio') scrollTo({ top: 0, behavior: 'instant' }); vai('fit'); } }; addEventListener('abre-fit', abreFit); $('#b-fit').onclick = $('#abre-fit').onclick = abreFit;
function resumo() { const d = D.dia(D.hoje()), k = D.soma(d.itens).k, m = D.meta()?.k, usou = D.temDiario() || D.perfil(), v = $('#b-fit .volta'); $('#b-fit small').textContent = !usou ? 'Calorias, treino e água' : `${D.mil(k)} kcal e ${D.litros(d.agua)} de água`; v.style.strokeDashoffset = !usou ? .36 : 1 - Math.min(1, k / (m || 2000)); v.style.opacity = usou && !k ? 0 : 1; }
aoMudar(k => { if (k === 'fit') resumo(); }); resumo(); document.addEventListener('visibilitychange', () => { if (!document.hidden) resumo(); });
if (!calmo) { anima($('h1'), { opacity: [0, 1], y: [-46, 0] }, { type: 'spring', stiffness: 170, damping: 15 }); anima($('.sub'), { opacity: [0, 1], y: [16, 0] }, { ...MOLA, delay: .16 }); anima($('#b-fit'), { opacity: [0, 1], x: [90, 0], rotate: [8, 0] }, { type: 'spring', stiffness: 160, damping: 15, delay: .42 }); anima($$('#chamada .bt'), { opacity: [0, 1], y: [120, 0] }, { type: 'spring', stiffness: 170, damping: 18, delay: stagger(.08, { startDelay: .2 }) }); }
cena.liga(); import('./secoes.js').then(m => m.liga(id => vai('receita', { id }))); document.fonts?.ready.then(cena.recalcula);

/* chegou por um link de receita ou por um atalho do celular */
{ const r = new URLSearchParams(location.hash.slice(1)).get('r'), u = new URLSearchParams(location.search); if (r || u.has('foto') || u.has('compras') || u.has('geladeira') || u.has('fit') || u.has('agua')) history.replaceState(null, '', location.pathname + (u.has('sem3d') ? '?sem3d' : '')); if (r && RECEITAS.some(x => x.id === r)) vai('receita', { id: r }); else if (u.has('foto')) pedeFoto(); else if (u.has('compras')) abreLista(); else if (u.has('geladeira')) vai('escolha'); else if (u.has('fit')) abreFit(); else if (u.has('agua')) { if (u.has('bebi')) bebi(); abreFit().then(() => setTimeout(() => document.querySelector('.a-barra')?.click(), 900)); } }
export { tem };
