// Telas do aplicativo. Cada uma sabe entrar e sair; o botão de voltar do celular funciona em todas.
import { $, calmo } from './ui.js';

const app = $('#app'), html = document.documentElement, telas = {};
export let vista = 'inicio';
export const registra = (nome, t) => { telas[nome] = t; };

export function troca(v, d = {}) {
  if (v === vista) return; const de = vista, usa = v !== 'inicio'; vista = v; app.dataset.v = html.dataset.v = v; html.classList.toggle('usando', usa);
  // receita aberta pela página: o resto do site continua atrás enquanto ela sobe
  if (de === 'inicio') app.classList.toggle('por-cima', v === 'receita' && scrollY > 40);
  for (const s of ['#resto', 'footer', '#inicio', '#chamada']) $(s).inert = usa;
  telas[de]?.sai?.(v); if (de === 'cozinhar' && v !== 'receita') telas.receita.esconde(); telas[v]?.entra?.(d, de); // a receita fica embaixo do modo cozinhar
}
export function vai(v, d = {}) { if (v === vista) return; history.pushState({ v, d, n: (history.state?.n || 0) + 1 }, ''); troca(v, d); }
export const volta = () => { if (history.state?.v) history.back(); else troca('inicio'); };
// fecha tudo de uma vez e volta pra geladeira fechada
export function comeco() { const n = history.state?.n; if (n) history.go(-n); else troca('inicio'); }
addEventListener('popstate', e => { const s = e.state; troca(s?.v || 'inicio', s?.d || {}); });
if (history.state?.v) history.replaceState(null, '');
addEventListener('keydown', e => { if (e.key === 'Escape' && vista !== 'inicio') volta(); });
$('#fechar').onclick = volta;
export { app, html, calmo };
