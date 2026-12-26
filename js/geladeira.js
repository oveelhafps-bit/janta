// A cozinha em 3D: geladeira esmaltada que abre, azulejo, piso xadrez e o pinguim em cima.
import * as T from '../vendor/three.js';
import { LETRAS } from './letreiro.js';
import { DESENHO } from './desenhos.js';
const { PI, sin, cos, tan, min, max, random, ceil } = Math;

const L = 4.6, A = 8.2, PE = .28, FR = 1.42; // largura, altura, pezinho, frente do gabinete
export const NIVEL = { frio: PE + 5.72, carne: PE + 3.42, horta: PE + .46, armario: PE + A }; // altura de cada prateleira; armário fica em cima da geladeira
const tela = (w, h, pinta) => { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
const cor = t => { t.colorSpace = T.SRGBColorSpace; return t; };
const sombra = (m, recebe = true) => { m.castShadow = true; m.receiveShadow = recebe; return m; };

// retângulo de cantos redondos, do chão (y0) pra cima
function moldura(C, w, y0, h, rt, rb) { const x = w / 2, y1 = y0 + h, s = new C(); s.moveTo(-x + rb, y0); s.lineTo(x - rb, y0); s.absarc(x - rb, y0 + rb, rb, -PI / 2, 0, false); s.lineTo(x, y1 - rt); s.absarc(x - rt, y1 - rt, rt, 0, PI / 2, false); s.lineTo(-x + rt, y1); s.absarc(-x + rt, y1 - rt, rt, PI / 2, PI, false); s.lineTo(-x, y0 + rb); s.absarc(-x + rb, y0 + rb, rb, PI, PI * 1.5, false); return s; }

/* ---------- comida: o desenho vira peça com espessura, pintada por vértice ---------- */
const SVG = new T.SVGLoader(), pecas = new Map(), CHEIA = new T.MeshStandardMaterial({ vertexColors: true, roughness: .46, side: T.DoubleSide }), RALA = new T.MeshStandardMaterial({ vertexColors: true, roughness: .4, transparent: true, depthWrite: false, side: T.DoubleSide });
const corDe = s => { const h = s.slice(1); return h.length === 4 ? ['#' + [...h.slice(0, 3)].map(x => x + x).join(''), parseInt(h[3] + h[3], 16) / 255] : h.length === 8 ? ['#' + h.slice(0, 6), parseInt(h.slice(6), 16) / 255] : [s, 1]; };
export function comida(id) {
  if (!pecas.has(id)) {
    const montes = [[], []], poe = (geo, c, op) => {
      for (const k of Object.keys(geo.attributes)) if (!/^(position|normal)$/.test(k)) geo.deleteAttribute(k); const q = geo.index ? geo.toNonIndexed() : geo, n = q.attributes.position.count, t = new T.Color(c), rala = op < 1, tam = rala ? 4 : 3, a = new Float32Array(n * tam);
      for (let i = 0; i < n; i++) { a[i * tam] = t.r; a[i * tam + 1] = t.g; a[i * tam + 2] = t.b; if (rala) a[i * tam + 3] = op; } q.setAttribute('color', new T.BufferAttribute(a, tam)); montes[+rala].push(q);
    };
    // o leitor de SVG não entende cor com transparência: separa antes
    const txt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${DESENHO[id].replace(/(fill|stroke)="(#[0-9a-f]{4}|#[0-9a-f]{8})"/gi, (_, a, c) => { const [x, o] = corDe(c); return `${a}="${x}" ${a}-opacity="${o}"`; })}</svg>`; let z = 0;
    for (const p of SVG.parse(txt).paths) {
      const st = p.userData.style; z += .42;
      if (st.fill && st.fill !== 'none') { const fs = p.toShapes(true), op = (st.fillOpacity ?? 1) * (st.opacity ?? 1); if (op < 1) { const q = new T.ShapeGeometry(fs, 8); q.translate(0, 0, 9.6 + z); poe(q, st.fill, op); } else { const q = new T.ExtrudeGeometry(fs, { depth: 8, bevelEnabled: true, bevelThickness: 1, bevelSize: .35, bevelOffset: -.35, bevelSegments: 1, curveSegments: 7 }); q.translate(0, 0, z); poe(q, st.fill, 1); } }
      if (st.stroke && st.stroke !== 'none') for (const s of p.subPaths) { const q = T.SVGLoader.pointsToStroke(s.getPoints(7), st, 5, .3); if (q) { q.translate(0, 0, 9.5 + z); poe(q, st.stroke, st.strokeOpacity ?? 1); } }
    }
    const g = new T.Group();
    montes.forEach((gs, rala) => {
      if (!gs.length) return; const geo = gs.length > 1 ? T.mergeGeometries(gs) : gs[0]; geo.scale(1, -1, 1); // o SVG cresce pra baixo; vira e acerta o lado de cada triângulo
      for (const k in geo.attributes) { const a = geo.attributes[k], n = a.itemSize, d = a.array; for (let i = n; i < d.length; i += n * 3) for (let j = 0; j < n; j++) { const x = d[i + j]; d[i + j] = d[i + n + j]; d[i + n + j] = x; } }
      const m = new T.Mesh(geo, rala ? RALA : CHEIA); m.castShadow = !rala; m.receiveShadow = true; g.add(m);
    });
    const cx = new T.Box3().setFromObject(g), dx = (cx.min.x + cx.max.x) / 2; g.children.forEach(m => m.geometry.translate(-dx, -cx.min.y, -5)); g.userData = { larg: cx.max.x - cx.min.x, alt: cx.max.y - cx.min.y }; pecas.set(id, g);
  }
  const c = pecas.get(id).clone(); c.userData = { ...pecas.get(id).userData }; return c;
}

/* ---------- luz de cozinha: janela grande de um lado ---------- */
function ambiente(r) {
  const s = new T.Scene(), p = new T.PMREMGenerator(r), luz = (c, f, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(f), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(40, 24, 16), new T.MeshBasicMaterial({ color: new T.Color('#b9cdc3').multiplyScalar(.62), side: T.BackSide })));
  for (const [x, y] of [[-16, 7], [-16, 1], [-11.500, 7], [-11.500, 1]]) luz('#fffaf0', 7.500, 3.700, 5, x, y, 15); // vidraças
  luz('#ffffff', 3.200, 14, 5, 6, 17, 6); luz('#e6fff4', 1.800, 5, 15, 18, 2, 8); luz('#20352c', 1, 30, 10, 0, -16, 8);
  const t = p.fromScene(s, .012).texture; p.dispose(); return t;
}

export function criaCozinha(canvas, recorte = false) { // recorte: só a geladeira, sem parede nem chão
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: recorte, powerPreference: 'high-performance' }); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .5, 160); cena.environment = ambiente(r); cena.environmentIntensity = .9;
  const sol = new T.DirectionalLight('#fff0d8', 2.3); sol.position.set(-9, 17, 15); sol.target.position.set(0, 4, 0); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -8, near: 4, far: 40 }); sol.shadow.bias = -.0005; sol.shadow.normalBias = .035; sol.shadow.radius = 5; cena.add(sol, sol.target);

  const M = {
    esmalte: new T.MeshPhysicalMaterial({ color: '#d3221a', roughness: .3, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .85 }),
    corpo: new T.MeshPhysicalMaterial({ color: '#cf2118', roughness: .46, clearcoat: .22, clearcoatRoughness: .3, envMapIntensity: .5 }),
    cromo: new T.MeshStandardMaterial({ color: '#f4f6f5', metalness: 1, roughness: .09 }), branco: new T.MeshPhysicalMaterial({ color: '#f7faf8', roughness: .38, clearcoat: .3 }), dentro: new T.MeshStandardMaterial({ color: '#e9f2ee', roughness: .6, side: T.BackSide, envMapIntensity: .7 }),
    vidro: new T.MeshPhysicalMaterial({ color: '#d5efe8', roughness: .08, transparent: true, opacity: .34, metalness: 0, clearcoat: 1, depthWrite: false }), borracha: new T.MeshStandardMaterial({ color: '#c9d2ce', roughness: .8 }),
    preto: new T.MeshPhysicalMaterial({ color: '#17191b', roughness: .3, clearcoat: 1, clearcoatRoughness: .1 }), louca: new T.MeshPhysicalMaterial({ color: '#fbfaf5', roughness: .3, clearcoat: 1, clearcoatRoughness: .1 }), laranja: new T.MeshPhysicalMaterial({ color: '#f58a1f', roughness: .35, clearcoat: .8 }), luz: new T.MeshBasicMaterial({ color: '#fff6dc' }),
  };
  const rb = (w, h, d, raio, mat, x = 0, y = 0, z = 0, pai) => { const m = sombra(new T.Mesh(new T.RoundedBoxGeometry(w, h, d, 4, raio), mat)); m.position.set(x, y, z); pai?.add(m); return m; };

  /* parede e chão */
  const azul = (alt) => tela(256, 256, (x, w) => { x.fillStyle = alt ? '#000' : '#a9cbbb'; x.fillRect(0, 0, w, w); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const q = 128, a = i * q + 4, b = j * q + 4, s = q - 8, v = (i * 7 + j * 3) % 4; if (alt) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(a, b, s, s, 6); x.fill(); } else { x.fillStyle = ['#d6ece2', '#cfe7dc', '#dbefe6', '#d2e9df'][v]; x.beginPath(); x.roundRect(a, b, s, s, 6); x.fill(); } } });
  const ta = cor(azul(false)), tb = azul(true); for (const t of [ta, tb]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(26, 20); }
  const parede = new T.Mesh(new T.PlaneGeometry(52, 40), new T.MeshStandardMaterial({ map: ta, bumpMap: tb, bumpScale: 1.2, roughness: .27, envMapIntensity: .75 })); parede.position.set(0, 20, -2.15); parede.receiveShadow = true; cena.add(parede);
  const tx = cor(tela(256, 256, (x) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#1c4a3b' : '#f1f5f1'; x.fillRect(i * 128, j * 128, 128, 128); } x.strokeStyle = '#0c241b55'; x.lineWidth = 2; for (const p of [0, 128, 256]) { x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 256); x.moveTo(0, p); x.lineTo(256, p); x.stroke(); } })); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(20, 12);
  const chao = new T.Mesh(new T.PlaneGeometry(56, 33.6), new T.MeshStandardMaterial({ map: tx, roughness: .26, envMapIntensity: .85 })); chao.rotation.x = -PI / 2; chao.position.set(0, 0, 14.6); chao.receiveShadow = true; cena.add(chao);
  const rodape = rb(52, .7, .22, .06, M.branco, 0, .35, -2.05, cena); rodape.castShadow = false; if (recorte) parede.visible = chao.visible = rodape.visible = false;

  /* gabinete */
  const gel = new T.Group(); cena.add(gel); const b = .1, fora = moldura(T.Shape, L - b * 2, PE + b, A - b * 2, .74, .36); fora.holes.push(moldura(T.Path, L - .66 + b * 2, PE + .4 - b, A - .8 + b * 2, .56, .42));
  const cx = sombra(new T.Mesh(T.toCreasedNormals(new T.ExtrudeGeometry(fora, { depth: 3.05 - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 16 }), .6), M.corpo)); cx.position.z = FR - 3.05 + b; gel.add(cx);
  const fundo = sombra(new T.Mesh(new T.ShapeGeometry(moldura(T.Shape, L - .2, PE + .1, A - .2, .7, .3), 12), M.corpo)); fundo.position.z = FR - 3.03; fundo.rotation.y = 0; gel.add(fundo);
  const forro = new T.Mesh(new T.RoundedBoxGeometry(L - .72, A - .86, 2.96, 6, .36), M.dentro); forro.position.set(0, PE + A / 2, FR - 1.5); gel.add(forro);
  for (const x of [-1.6, 1.6]) { const p = sombra(new T.Mesh(new T.CylinderGeometry(.2, .24, PE + .1, 24), M.cromo)); p.position.set(x, PE / 2, .7); gel.add(p); }
  for (const y of [NIVEL.frio, NIVEL.carne]) { const v = rb(3.86, .08, 2.45, .03, M.vidro, 0, y - .05, .02, gel); v.castShadow = false; rb(3.9, .15, .1, .05, M.cromo, 0, y - .04, 1.22, gel); }
  const gav = rb(3.7, .5, .07, .03, M.vidro, 0, NIVEL.horta + .22, 1.2, gel); gav.castShadow = false; rb(3.76, .11, .12, .05, M.cromo, 0, NIVEL.horta + .5, 1.21, gel);
  const lamp = rb(1.1, .16, .5, .07, M.luz, 0, PE + A - .52, .2, gel); lamp.castShadow = false; const fria = new T.PointLight('#fff4dd', 0, 13, 1.5); fria.position.set(0, PE + A - 1.2, .9); gel.add(fria); const fria2 = new T.PointLight('#eafff7', 0, 8, 1.6); fria2.position.set(0, PE + 2.9, 1.2); gel.add(fria2);

  /* porta, presa na dobradiça da esquerda */
  const porta = new T.Group(); porta.position.set(-L / 2 + .06, 0, FR + .05); gel.add(porta); const pt = new T.Group(); pt.position.x = L / 2 - .06; porta.add(pt); const bp = .2, ph = sombra(new T.Mesh(T.toCreasedNormals(new T.ExtrudeGeometry(moldura(T.Shape, L - bp * 2, PE + bp, A - bp * 2, .72, .34), { depth: .2, bevelEnabled: true, bevelSize: bp, bevelThickness: bp, bevelSegments: 9, curveSegments: 18 }), .6), M.esmalte)); ph.position.z = bp; pt.add(ph); const ZP = .2 + bp * 2;
  const placa = (f, d, mat, z, rt, rb_) => { const m = sombra(new T.Mesh(new T.ExtrudeGeometry(moldura(T.Shape, L - f, PE + f / 2, A - f, rt, rb_), { depth: d, bevelEnabled: false, curveSegments: 14 }), mat)); m.position.z = z; pt.add(m); }; placa(.5, .1, M.borracha, -.06, .58, .3); placa(.8, .2, M.branco, -.16, .48, .26);
  for (const y of [1.3, 3.5, 5.6]) { rb(3.4, .08, .62, .03, M.branco, 0, PE + y, -.42, pt); rb(3.4, .62, .07, .03, M.vidro, 0, PE + y + .32, -.72, pt); for (const x of [-1.7, 1.7]) rb(.08, .7, .62, .03, M.branco, x, PE + y + .3, -.42, pt); }
  const garrafa = (c, x, y, e = 1, op = 1) => { const m = sombra(new T.Mesh(new T.LatheGeometry([[0, 0], [.2, 0], [.22, .04], [.22, .85], [.2, .98], [.09, 1.2], [.085, 1.42], [.1, 1.43], [.1, 1.5], [0, 1.5]].map(a => new T.Vector2(...a)), 28), new T.MeshPhysicalMaterial({ color: c, roughness: .12, clearcoat: 1, transparent: op < 1, opacity: op }))); m.position.set(x, y, -.42); m.scale.setScalar(e); pt.add(m); };
  garrafa('#2f7d4f', -1.2, PE + 1.34, .95, .86); garrafa('#b5281e', -.55, PE + 1.34, .82); garrafa('#f3d9a0', .2, PE + 1.34, .9); garrafa('#fbfbf6', .95, PE + 1.34, .98); garrafa('#7a4a1e', -.9, PE + 3.54, .8, .9); garrafa('#e8a11c', .75, PE + 3.54, .74);
  /* puxador, letreiro e ímãs */
  const pux = new T.Group(); pux.position.set(L / 2 - .62, PE + 4.35, ZP); pt.add(pux); for (const y of [.86, -.86]) { const c = sombra(new T.Mesh(new T.CylinderGeometry(.1, .14, .34, 20), M.cromo)); c.rotation.x = PI / 2; c.position.set(0, y, .15); pux.add(c); } const barra = sombra(new T.Mesh(new T.CapsuleGeometry(.115, 2.05, 8, 24), M.cromo)); barra.position.z = .34; pux.add(barra);
  const let_ = new T.Group(); for (const conts of LETRAS) { const cs = []; let s = null; for (const c of conts) { if (c[0] === 'M') { s = new T.Path(); s.moveTo(c[1], c[2]); cs.push(s); } else if (c[0] === 'L') s.lineTo(c[1], c[2]); else if (c[0] === 'Q') s.quadraticCurveTo(c[1], c[2], c[3], c[4]); else if (c[0] === 'C') s.bezierCurveTo(...c.slice(1)); }
    const P = cs.map(q => q.getPoints(8)), area = p => p.reduce((a, v, i) => { const w = p[(i + 1) % p.length]; return a + v.x * w.y - w.x * v.y; }, 0) / 2, ord = P.map((p, i) => ({ p, a: area(p), i })).sort((x, y) => Math.abs(y.a) - Math.abs(x.a)); const sinal = Math.sign(ord[0].a), sh = []; for (const o of ord) if (Math.sign(o.a) === sinal) sh.push(new T.Shape(o.p)); else sh[0]?.holes.push(new T.Path(o.p));
    let_.add(sombra(new T.Mesh(T.toCreasedNormals(new T.ExtrudeGeometry(sh, { depth: .035, bevelEnabled: true, bevelSize: .008, bevelThickness: .014, bevelSegments: 3, curveSegments: 8 }), .5), M.cromo))); }
  { // cromo pintado: céu em cima, linha do horizonte no meio, chão claro
    const cx = new T.Box3().setFromObject(let_), h = cx.max.y - cx.min.y, g = cor(tela(8, 256, (x, w, H) => { const q = x.createLinearGradient(0, 0, 0, H); [[0, '#ffffff'], [.3, '#f2f7f5'], [.47, '#b7c6c0'], [.53, '#52645d'], [.6, '#9fb0a9'], [.78, '#eef4f1'], [1, '#ffffff']].forEach(c => q.addColorStop(...c)); x.fillStyle = q; x.fillRect(0, 0, w, H); })), mat = new T.MeshPhysicalMaterial({ map: g, metalness: .35, roughness: .2, clearcoat: 1, clearcoatRoughness: .05 });
    for (const m of let_.children) { const a = m.geometry.attributes, uv = new Float32Array(a.position.count * 2); for (let i = 0; i < a.position.count; i++) { uv[i * 2] = .5; uv[i * 2 + 1] = (a.position.getY(i) - cx.min.y) / h; } m.geometry.setAttribute('uv', new T.BufferAttribute(uv, 2)); m.material = mat; }
  }
  let_.scale.set(1.2, 1.2, 1.2); let_.position.set(-1.72, PE + 6.25, ZP + .01); pt.add(let_);
  const soltos = [], solta = (m, k) => { soltos.push({ m, y: m.position.y, r: m.rotation.z, k }); pt.add(m); }, ima = (id, x, y, e, gira) => { const m = comida(id); m.scale.setScalar(e); m.position.set(x, PE + y, ZP + .05); m.rotation.z = gira; solta(m, gira * 9); }; ima('tomate', -1.35, 1.35, .0125, -.18); ima('banana', -.35, 2.05, .013, .16); ima('camarao', .62, 1.05, .0125, -.1);
  const papel = new T.Mesh(new T.PlaneGeometry(1.24, 1.5), new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide, map: cor(tela(372, 450, (x, w, h) => { x.fillStyle = '#fff6c9'; x.fillRect(0, 0, w, h); x.fillStyle = '#1d3b30'; x.font = '800 60px Gabarito, sans-serif'; x.save(); x.translate(40, 130); x.rotate(-.03); ['O que tem', 'pra janta', 'hoje?'].forEach((l, i) => x.fillText(l, 0, i * 82)); x.restore(); x.strokeStyle = '#d3221a'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(44, 356); x.quadraticCurveTo(120, 340, 210, 352); x.stroke(); })) })); papel.position.set(-1.1, PE + 4.45, ZP + .02); papel.rotation.z = .05; papel.receiveShadow = true; solta(papel, -1.2); const tach = sombra(new T.Mesh(new T.CylinderGeometry(.11, .11, .07, 24), M.laranja)); tach.rotation.x = PI / 2; tach.position.set(-1.12, PE + 5.1, ZP + .05); solta(tach, .4);

  /* pinguim de geladeira */
  const pin = new T.Group(); pin.position.set(-1.32, PE + A, -.1); cena.add(pin); const macio = p => p.flatMap((b, i) => { if (i === p.length - 1) return [b]; const a = p[i - 1] || b, c = p[i + 1], d = p[i + 2] || c; return [0, .2, .4, .6, .8].map(t => [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)).map((v, k) => k ? v : max(0, v))); });
  const lat = (p, m, n = 64) => { const q = sombra(new T.Mesh(new T.LatheGeometry(macio(p).map(a => new T.Vector2(...a)), n), m)); pin.add(q); return q; }, bola = (R, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const f = R > .2 ? 56 : 24, q = sombra(new T.Mesh(new T.SphereGeometry(R, f, f * .7 | 0), m)); q.position.set(x, y, z); q.scale.set(sx, sy, sz); pin.add(q); return q; };
  lat([[0, .06], [.3, .06], [.46, .16], [.52, .42], [.5, .78], [.4, 1.08], [.3, 1.2], [.31, 1.32], [.33, 1.46], [.27, 1.66], [.14, 1.76], [0, 1.78]], M.preto); bola(.42, M.louca, 0, .62, .17, .94, 1.22, .92); bola(.235, M.louca, -.075, 1.44, .15, .72, .86, .82); bola(.235, M.louca, .075, 1.44, .15, .72, .86, .82);
  for (const x of [-.095, .095]) bola(.036, M.preto, x, 1.5, .325); const bico = sombra(new T.Mesh(new T.CylinderGeometry(0, .075, .24, 20), M.laranja)); bico.rotation.x = PI / 2; bico.position.set(0, 1.39, .42); bico.scale.x = 1.35; pin.add(bico);
  const asas = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .47, .98, .02); const q = sombra(new T.Mesh(new T.SphereGeometry(.3, 24, 18), M.preto)); q.scale.set(.22, 1.05, .56); q.position.y = -.27; g.add(q); g.rotation.z = s * .22; pin.add(g); return g; }); for (const x of [-.2, .2]) bola(.17, M.laranja, x, .06, .24, 1, .36, 1.3);
  const gv = M.esmalte; for (const s of [-1, 1]) { const q = sombra(new T.Mesh(new T.CylinderGeometry(.115, .03, .2, 20), gv)); q.rotation.z = s * PI / 2; q.position.set(s * .14, 1.07, .43); q.scale.set(1.15, 1.25, .6); pin.add(q); } bola(.06, gv, 0, 1.07, .46);

  /* friozinho que sai quando abre */
  const nev = cor(tela(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, '#ffffffcc'); g.addColorStop(.5, '#ffffff55'); g.addColorStop(1, '#ffffff00'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }));
  const frio = Array.from({ length: 9 }, (_, i) => { const m = new T.Mesh(new T.PlaneGeometry(3, 3), new T.MeshBasicMaterial({ map: nev, transparent: true, opacity: 0, depthWrite: false })); m.userData = { x: (i % 3 - 1) * 1.2, y: PE + .8 + Math.floor(i / 3) * 2.6, f: random() }; cena.add(m); return m; });

  /* ---------- comidas nas prateleiras ---------- */
  const dentro = new Map(); // id → { g, nivel, e: {x, y, z, s, r} }
  // até três, lado a lado; daí em diante, um na frente e outro atrás, pra nenhum sumir
  function lugares(nivel) {
    const ids = [...dentro].filter(([, v]) => v.nivel === nivel && !v.saindo).map(([k]) => k), n = ids.length, topo = nivel === 'armario', util = topo ? 2.75 : 3.6, meio = topo ? .66 : 0, junto = n <= (topo ? 2 : 3), passo = min(util / max(n, 1), topo ? 1.2 : 1.24);
    const esc = [.0225, .0225, .0225, .0222, .0205, .019, .0178, .0166, .0156, .0148][min(n, 9)] * (topo ? .82 : 1);
    return new Map(ids.map((id, i) => { const frente = junto || i % 2 === 0; return [id, { x: meio + (i - (n - 1) / 2) * passo, y: NIVEL[nivel], z: topo ? (junto ? .35 : frente ? .72 : -.3) : junto ? .5 : frente ? .68 : -.42, s: esc * (frente ? 1 : 1.08) }]; }));
  }
  const mancha = tela(64, 64, x => { const g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, '#000c'); g.addColorStop(.55, '#0006'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), chapa = new T.PlaneGeometry(1, 1); chapa.rotateX(-PI / 2);
  const e = { cai: 0, ax: 0, ay: 4.9, az: 0, sx: .5, sy: .5, k: 44, yaw: -.4, pitch: .06, porta: 0, treme: 0, frio: 0, pulo: 0, pisca: 0, px: 0, py: 0, vivo: 1 };
  let W = 1, H = 1, teto = 2, antes = NaN; r.shadowMap.autoUpdate = false; const olho = new T.Vector3(), alvo = new T.Vector3();
  const mede = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; W = w; H = h; r.setPixelRatio(min(devicePixelRatio || 1, teto)); r.setSize(w, h, false); };
  function desenha(t = 0) {
    const d = H / (2 * e.k * tan(cam.fov * PI / 360)), yw = e.yaw + e.px * .22 + sin(t * .0004) * .012 * e.vivo, pt_ = max(.01, e.pitch + e.py * .08);
    alvo.set(e.ax, e.ay, e.az); olho.set(sin(yw) * cos(pt_), sin(pt_), cos(yw) * cos(pt_)).multiplyScalar(d).add(alvo); cam.position.copy(olho); cam.lookAt(alvo); cam.aspect = W / H; cam.setViewOffset(W, H, (.5 - e.sx) * W, (.5 - e.sy) * H, W, H); cam.updateProjectionMatrix();
    porta.rotation.y = -e.porta * 2.02; gel.rotation.z = sin(t * .045) * .012 * e.treme; gel.position.y = Math.abs(sin(t * .03)) * .03 * e.treme; const l = max(0, min(1, e.porta * 2.4)); fria.intensity = 9 * l; fria2.intensity = 3.2 * l; M.luz.color.setRGB(.55 + .45 * l, .55 + .42 * l, .52 + .34 * l);
    pin.position.y = PE + A + e.pulo * .9 + gel.position.y; pin.rotation.set(sin(t * .0016) * .02 * e.vivo, .34 + sin(t * .0009) * .12 * e.vivo + e.px * .3, sin(t * .05) * .1 * e.treme + sin(t * .0013) * .015 * e.vivo); asas.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (.22 + e.pulo * 1.5 + e.treme * .5 + max(0, sin(t * .0011)) * .03); });
    for (const m of frio) { const f = e.frio, u = m.userData; m.visible = f > 0 && f < 1; m.material.opacity = sin(f * PI) * .5; m.position.set(u.x * (1 + f * .7), u.y - f * 1.1 + u.f * .5, FR + .3 + f * (2.6 + u.f)); m.scale.setScalar(.8 + f * 1.5); }
    for (const s of soltos) { s.m.visible = e.cai < 1; s.m.position.y = s.y - e.cai * e.cai * 8.5; s.m.rotation.z = s.r + e.cai * s.k; }
    let soma = e.porta * 7 + e.treme * 31 + e.pulo * 57 + e.cai * 83;
    for (const v of dentro.values()) { const q = v.e, y0 = NIVEL[v.nivel], alt = max(0, q.y - y0); v.g.position.set(q.x, q.y + gel.position.y, q.z); v.g.scale.set(q.s, q.s * q.a, q.s); v.g.rotation.set(0, q.r, q.i); v.m.position.set(q.x, y0 + .012, q.z + .02); v.m.scale.set(v.g.userData.larg * q.s * 1.12, 1, .62); v.m.material.opacity = .5 * max(0, 1 - alt / 1.1) * min(1, q.s / .012); soma += q.x + q.y * 3 + q.z * 5 + q.s * 900 + q.a; }
    if (soma !== antes) { antes = soma; r.shadowMap.needsUpdate = true; } r.render(cena, cam);
  }
  const raio = new T.Raycaster(), toque = (px, py) => { raio.setFromCamera(new T.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); for (const { object } of raio.intersectObjects([gel, pin, ...[...dentro.values()].map(v => v.g)], true)) for (let o = object; o; o = o.parent) { if (o === pin) return 'pinguim'; if (o.userData.id) return o.userData.id; if (o === gel) return 'geladeira'; } return null; };
  mede();
  return { e, desenha, mede, toque, dentro, lugares, poe(id, nivel) { const g = comida(id), m = new T.Mesh(chapa, new T.MeshBasicMaterial({ map: mancha, color: '#0b1f18', transparent: true, opacity: 0, depthWrite: false })); g.userData.id = id; m.renderOrder = 2; cena.add(g, m); const v = { g, m, nivel, e: { x: 0, y: NIVEL[nivel], z: 0, s: 0, a: 1, r: 0, i: 0 } }; dentro.set(id, v); return v; }, tira(id) { const v = dentro.get(id); if (v) { cena.remove(v.g, v.m); v.m.material.dispose(); dentro.delete(id); } },
    projeta(x, y, z) { alvo.set(x, y, z).project(cam); return { x: (alvo.x + 1) / 2 * W, y: (1 - alvo.y) / 2 * H }; }, qualidade: v => { teto = v; mede(); }, r, cena, M };
}
