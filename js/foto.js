// Foto da geladeira: escolhe a imagem, mostra o que foi achado e a pessoa confirma.
import { $, $$, el, ic, anima, depois, calmo, espera, MOLA, PULO, SAI, toque, aviso, folha } from './ui.js';
import { registra, vai, vista, volta, troca } from './nav.js';
import { tem } from './tem.js';
import { ING, nome, maiuscula } from './motor.js';
import { icone } from './desenhos.js';
import { poeVarios } from './escolha.js';

const sec = $('#leitura'), foto = $('.moldura img', sec), visor = $('.visor', sec), marcas = $('.marcas', sec), tit = $('#leitura-t'), diz = $('.diz', sec), barra = $('.andando i', sec), lista = $('.lista-foto', sec), acoes = $('.acoes', sec), camera = $('#arquivo'), galeria = $('#galeria');
let url = null, vez = 0, olho = null;

export function pedeFoto() {
  const celular = matchMedia('(pointer: coarse)').matches, f = folha('Foto da geladeira', el('p', {}, 'Abra bem a porta e acenda a luz. Se tiver muita coisa, chegue perto e faça uma prateleira por vez.'), el('div.opcoes-f', {}, celular && el('button.opcao', { onclick: () => { f.fecha(); camera.click(); } }, ic('camera'), el('span', {}, el('b', {}, 'Tirar agora'), el('small', {}, 'Abre a câmera'))), el('button.opcao', { onclick: () => { f.fecha(); galeria.click(); } }, ic('foto'), el('span', {}, el('b', {}, celular ? 'Escolher da galeria' : 'Escolher uma imagem'), el('small', {}, 'Uma foto que já existe')))), el('p.miudo', {}, 'A foto não sai do seu aparelho. Na primeira vez baixa o leitor, de 34 MB, então prefira o Wi-Fi.'));
}
for (const i of [camera, galeria]) i.onchange = () => { const a = i.files[0]; i.value = ''; if (a) recebe(a); };
export function recebe(arq) { if (!arq.type.startsWith('image/')) return aviso('Mande uma imagem.'); vista === 'leitura' ? le(arq) : (esperando = arq, vai('leitura')); }
let esperando = null;

const pct = v => v * 100 + '%';
function enquadra(p, op = { type: 'spring', stiffness: 210, damping: 24 }) { anima(visor, { left: pct(p.x - p.lx / 2), top: pct(p.y - p.ly / 2), width: pct(p.lx), height: pct(p.ly) }, op); }
async function le(arq) {
  const v = ++vez, achou = new Map(); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(arq); foto.src = url; marcas.replaceChildren(); lista.replaceChildren(); acoes.replaceChildren(); sec.dataset.fase = 'lendo'; tit.textContent = 'Olhando a foto…'; diz.textContent = ''; barra.style.transform = 'scaleX(0)';
  try { await foto.decode(); } catch { volta(); return aviso('Não consegui abrir essa imagem.'); } if (v !== vez) return; const m = $('.moldura', sec), w = foto.naturalWidth, h = foto.naturalHeight; m.style.setProperty('--r', w / h); anima(m, { scale: [.86, 1], rotate: [-3, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 170, damping: 18 }); visor.style.opacity = 0;
  let r; try {
    olho ||= await import('./olho.js');
    r = await olho.olha(arq, { baixando: p => { if (v !== vez) return; diz.textContent = `Baixando o leitor, só na primeira vez: ${Math.round(p * 100)}%`; barra.style.transform = `scaleX(${p})`; },
      passo: p => { if (v !== vez) return; if (sec.dataset.fase !== 'vendo') { sec.dataset.fase = 'vendo'; diz.textContent = 'Procurando ingredientes, pedaço por pedaço.'; acoes.replaceChildren(el('button.bt.vidro.largo', { onclick: () => olho.basta() }, 'Já chega, mostrar o que achou')); visor.style.opacity = 1; } barra.style.transform = `scaleX(${p.parte})`; enquadra(p); if (p.vence && ING[p.vence] && !achou.has(p.vence)) { achou.set(p.vence, p); poeMarca(p.vence, p); tit.textContent = `Já vi ${achou.size === 1 ? nome(p.vence) : achou.size + ' coisas'}`; } } });
  } catch (e) {
    if (v !== vez || e.message === 'parou') return; volta(); return aviso({ rede: 'Sem internet pra baixar o leitor. Marque na lista, é rapidinho.', antigo: 'Este navegador é antigo pra ler foto. Marque na lista, é rapidinho.', imagem: 'Não consegui abrir essa imagem.' }[e.message] || 'O leitor não abriu neste aparelho. Marque na lista, é rapidinho.');
  }
  if (v === vez) mostra(r.filter(x => ING[x.id]));
}
function poeMarca(id, p) { const m = el('span.marca', { html: icone(id), 'data-id': id, style: { left: pct(p.x), top: pct(p.y) } }); marcas.append(m); anima(m, { scale: [0, 1], y: [18, 0] }, PULO); toque(7); }
function mostra(r) {
  sec.dataset.fase = 'pronto'; anima(visor, { opacity: 0 }, { duration: .2 }); const certos = r.filter(x => x.nota >= .6), talvez = r.filter(x => x.nota < .6).slice(0, 8), ligado = new Set(certos.map(x => x.id));
  $$('.marca', marcas).forEach(m => { if (!r.some(x => x.id === m.dataset.id)) depois(anima(m, { scale: 0 }, SAI), () => m.remove()); }); for (const x of certos) { const m = $(`.marca[data-id="${x.id}"]`, marcas); if (m) anima(m, { left: pct(x.x), top: pct(x.y) }, MOLA); else poeMarca(x.id, x); }
  const outra = el('button.bt.vidro', { onclick: pedeFoto }, ic('camera'), 'Outra foto');
  if (!r.length) { tit.textContent = 'Não reconheci nada.'; diz.textContent = 'Tente mais perto, com a luz acesa, uma prateleira por vez. Pote fechado e sacola ele não vê.'; acoes.replaceChildren(outra, el('button.bt', { onclick: () => { depoisDaFoto = []; volta(); } }, 'Marcar na lista')); tit.focus({ preventScroll: true }); return; }
  tit.textContent = certos.length ? 'Achei isto. Confere?' : 'Fiquei na dúvida.'; diz.textContent = certos.length ? 'Toque pra tirar o que estiver errado.' : 'Toque no que você tem mesmo.';
  const chip = x => { const b = el('button.item.curto', { 'aria-pressed': ligado.has(x.id), onclick: () => { ligado.has(x.id) ? ligado.delete(x.id) : ligado.add(x.id); b.setAttribute('aria-pressed', ligado.has(x.id)); anima(b, { scale: [.92, 1] }, PULO); toque(8); rotulo(); } }, el('span.des', { html: icone(x.id) }), el('span.nm', {}, maiuscula(nome(x.id))), el('span.ok', {}, ic('check'))); return b; };
  const bt = el('button.bt', { onclick: () => { if (!ligado.size) return aviso('Toque no que você tem.'); const l = [...ligado].filter(x => !tem.has(x)); depoisDaFoto = l; volta(); } }), rotulo = () => { bt.textContent = ligado.size ? 'Pôr na geladeira' : 'Escolha pelo menos um'; bt.setAttribute('aria-disabled', !ligado.size); }; rotulo();
  lista.replaceChildren(...(certos.length ? [el('div.fichas', {}, certos.map(chip))] : []), ...(talvez.length ? [certos.length && el('h3', {}, 'Talvez tenha também'), el('div.fichas', {}, talvez.map(chip))].filter(Boolean) : [])); acoes.replaceChildren(outra, bt);
  if (!calmo) anima($$('.item', lista), { opacity: [0, 1], scale: [.7, 1] }, { ...MOLA, delay: i => i * .04 }); tit.focus({ preventScroll: true }); toque([20, 40, 20]);
}
let depoisDaFoto = null;
registra('leitura', {
  entra(_, de) { sec.hidden = false; anima(sec, { opacity: [0, 1] }, { duration: .2 }); if (esperando) { const a = esperando; esperando = null; le(a); } else volta(); },
  sai(para) { vez++; olho?.para(); depois(anima(sec, { opacity: 0 }, SAI), () => { if (vista !== 'leitura') { sec.hidden = true; if (url) { URL.revokeObjectURL(url); url = null; foto.removeAttribute('src'); } } }); const l = depoisDaFoto; depoisDaFoto = null; if (l) setTimeout(async () => { if (vista === 'inicio') vai('escolha'); if (!l.length) return; await espera(700); const n = await poeVarios(l); aviso(n ? `Pus ${n} ${n === 1 ? 'coisa' : 'coisas'} na geladeira.` : 'Isso já estava na geladeira.'); }, 60); },
});
$('#foto').onclick = $('#foto-inicio').onclick = $('#foto-secao').onclick = pedeFoto;
addEventListener('paste', e => { const a = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith('image/')); if (a && /inicio|escolha|leitura/.test(vista)) { e.preventDefault(); recebe(a); } });
$('#app').addEventListener('dragover', e => e.preventDefault()); $('#app').addEventListener('drop', e => { e.preventDefault(); const a = e.dataTransfer.files[0]; if (a && /inicio|escolha|leitura/.test(vista)) recebe(a); });
