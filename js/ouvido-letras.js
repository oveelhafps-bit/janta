// Do som ao texto, sem depender de ninguém: transforma a voz em "desenho de frequências" e lê as letras que a rede devolve.
const TAXA = 16000, PULO = 160, JANELA = 400, N = 512, META = N / 2 + 1, FAIXAS = 80;
const hann = Float32Array.from({ length: JANELA }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / (JANELA - 1))), COS = Float32Array.from({ length: N / 2 }, (_, i) => Math.cos(2 * Math.PI * i / N)), SEN = Float32Array.from({ length: N / 2 }, (_, i) => -Math.sin(2 * Math.PI * i / N)), VIRA = Uint16Array.from({ length: N }, (_, i) => { let r = 0; for (let b = 0; b < 9; b++) r |= (i >> b & 1) << 8 - b; return r; });
// filtros na escala do ouvido (Slaney)
const FILTRO = (() => {
  const hz = m => m < 15 ? m * 200 / 3 : 1000 * Math.exp((m - 15) * Math.log(6.4) / 27), mel = f => f < 1000 ? f * 3 / 200 : 15 + Math.log(f / 1000) * 27 / Math.log(6.4), topo = mel(8000), P = Array.from({ length: FAIXAS + 2 }, (_, i) => hz(topo * i / (FAIXAS + 1)));
  return Array.from({ length: FAIXAS }, (_, k) => { const [a, b, c] = [P[k], P[k + 1], P[k + 2]], w = []; let de = -1; for (let i = 0; i < META; i++) { const f = i * TAXA / N, v = Math.max(0, Math.min((f - a) / (b - a), (c - f) / (c - b))) * 2 / (c - a); if (v > 0) { if (de < 0) de = i; w.push(v); } } return { de: Math.max(0, de), w: Float32Array.from(w) }; });
})();
const re = new Float32Array(N), im = new Float32Array(N), forca = new Float32Array(META);
function fft() {
  for (let t = 2; t <= N; t <<= 1) { const m = t >> 1, p = N / t; for (let i = 0; i < N; i += t) for (let j = 0, k = 0; j < m; j++, k += p) { const a = i + j, b = a + m, r = re[b] * COS[k] - im[b] * SEN[k], q = re[b] * SEN[k] + im[b] * COS[k]; re[b] = re[a] - r; im[b] = im[a] - q; re[a] += r; im[a] += q; } }
}
// x: som a 16 mil amostras por segundo. Devolve { dados: 80 x T, T }
export function desenha(x) {
  const T = Math.floor(x.length / PULO); if (T < 2) return null; const D = new Float32Array(FAIXAS * T), borda = (N - JANELA) / 2;
  for (let t = 0; t < T; t++) {
    re.fill(0); im.fill(0); const c = t * PULO - N / 2;
    for (let i = 0; i < JANELA; i++) { const k = c + borda + i; if (k < 0 || k >= x.length) continue; re[VIRA[borda + i]] = (x[k] - (k ? .97 * x[k - 1] : 0)) * hann[i]; }
    fft(); for (let i = 0; i < META; i++) forca[i] = re[i] * re[i] + im[i] * im[i];
    for (let f = 0; f < FAIXAS; f++) { const { de, w } = FILTRO[f]; let s = 0; for (let i = 0; i < w.length; i++) s += w[i] * forca[de + i]; D[f * T + t] = Math.log(s + 5.960464477539063e-8); }
  }
  for (let f = 0; f < FAIXAS; f++) { const a = f * T; let m = 0, v = 0; for (let t = 0; t < T; t++) m += D[a + t]; m /= T; for (let t = 0; t < T; t++) v += (D[a + t] - m) ** 2; const d = Math.sqrt(v / (T - 1)) + 1e-5; for (let t = 0; t < T; t++) D[a + t] = (D[a + t] - m) / d; }
  return { dados: D, T };
}
// a leitura mais simples: a letra mais provável de cada instante
export function leSimples(p, passos, L, letras) { let s = '', ant = -1; for (let t = 0; t < passos; t++) { let m = 0; for (let i = 1; i < L; i++) if (p[t * L + i] > p[t * L + m]) m = i; if (m !== ant && m !== L - 1 && m) s += letras[m]; ant = m; } return s.replace(/▁/g, ' ').trim(); }

// noção de frase: palavras que existem, e o que costuma vir depois do quê
const PESO = .9, PALAVRA = 3.2, INVENTADA = 15, FEIXE = 28, limpa = s => s.toLowerCase();
// palavra do dia a dia que não aparece em legenda de filme
const EXTRA = new Set('couves bistecas bisteca costelinhas palmitos wrap wraps tortilhas quiabos chuchus alcatra contrafilé coxão sobrecoxas linguiças calabresa muçarela coalho catupiry penne talharim nissin aipim macaxeira champignon shimeji shitake passata sugo pimentões tilápia merluza pescada couve-flor cheiro-verde grão-de-bico batata-doce cominho ibuprofeno amoxicilina omeprazol losartana metformina buscopan novalgina torsilax rivotril neosaldina loratadina azitromicina prednisona sinvastatina pantoprazol nimesulida antialérgico esparadrapo pampers bucha nubank picpay itaú bradesco santander sicredi sicoob ifood shopee shein spotify whatsapp fgts cnh darf petshop tosa raio-x borracheiro balanceamento coca-cola danone toddy nescau nutella panetone rapadura maminha acém coxinha mexerica goiaba rúcula agrião jiló maxixe'.split(' ')), COMECO = new Set([...EXTRA].flatMap(w => Array.from(w, (_, i) => w.slice(0, i + 1))));
// assunto: as palavras que o site espera ouvir ganham preferência (na Janta, os ingredientes)
export function abreFrases({ p, c, fim, b, h, m }, assunto = '', custo = 5) {
  const A = new Set(assunto.split(' ').filter(Boolean)), AC = new Set([...A].flatMap(w => Array.from(w, (_, i) => w.slice(0, i + 1))));
  const V = p.split(' '), C = Uint8Array.from(atob(c), x => x.charCodeAt(0)), N = V.length, par = new Map(); for (const l of b.split(';')) { const [a, r] = l.split(':'); for (const x of r.split(',')) { const [w, k] = x.split('.'); par.set(+a * 65536 + parseInt(w, 16), parseInt(k, 16) / 12); } }
  const acha = s => { let a = 0, z = N; while (a < z) { const m = a + z >> 1; V[m] < s ? a = m + 1 : z = m; } return a; };
  // custo de uma palavra depois da outra, em nats
  return { h: new Set(h.split(' ')), m: new Set(m.split(' ')), ini: N, fim: a => par.get(a * 65536 + N + 1) ?? fim / 12 + 1.6, palavra(a, s) { const i = acha(s), meu = A.has(s); if (V[i] !== s) return [meu ? custo : EXTRA.has(s) ? 10.5 : INVENTADA + s.length * .35, N + 2]; const c = par.get(a * 65536 + i) ?? C[i] / 12 + 1.6; return [meu ? Math.min(c, custo) : c, i]; }, comeca: s => { const i = acha(s); return i < N && V[i].startsWith(s) || COMECO.has(s) || AC.has(s); } };
}
// lê várias hipóteses ao mesmo tempo e fica com a que soa como frase de verdade
export function le(P, passos, L, letras, F, parcial) {
  if (!F) return leSimples(P, passos, L, letras); const VZ = L - 1, soma = (a, b) => a === -Infinity ? b : b === -Infinity ? a : a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
  const novo = (txt, pal, h, lm, n) => ({ txt, pal, h, lm, n, b: -Infinity, nb: -Infinity, ult: -1, b2: -Infinity, nb2: -Infinity }), nota = x => soma(x.b, x.nb) - x.lm * PESO + x.n * PALAVRA - (x.pal && !F.comeca(limpa(x.pal)) ? INVENTADA * PESO * .8 : 0);
  const fecha = x => { if (!x.pal) return [x.h, x.lm, x.n]; const [c, i] = F.palavra(x.h, limpa(x.pal)); return [i, x.lm + c, x.n + 1]; };
  let feixe = [novo('', '', F.ini, 0, 0)]; feixe[0].b = 0; const ids = Array.from({ length: L }, (_, i) => i);
  for (let t = 0; t < passos; t++) {
    const o = t * L; let mx = -Infinity; for (let i = 0; i < L; i++) if (P[o + i] > mx) mx = P[o + i]; const cand = ids.filter(i => i && P[o + i] > mx - 7.5); const M = new Map(), de = (k, f) => { let x = M.get(k); if (!x) M.set(k, x = f()); return x; };
    for (const x of feixe) {
      const tot = soma(x.b, x.nb), eu = de(x.txt, () => ({ ...x, b2: -Infinity, nb2: -Infinity })); eu.b2 = soma(eu.b2, tot + P[o + VZ]); if (x.ult >= 0) eu.nb2 = soma(eu.nb2, x.nb + P[o + x.ult]);
      for (const i of cand) {
        if (i === VZ) continue; const l = letras[i], p = P[o + i], ganha = i === x.ult ? x.b + p : tot + p; if (ganha === -Infinity) continue; const k = x.txt + l;
        const y = de(k, () => { let r; if (l[0] === '▁') { const [h, lm, n] = fecha(x); r = novo(k, l.slice(1), h, lm, n); } else if (l === '.' || l === ',' || l === '?') { const [h, lm, n] = fecha(x); r = novo(k, '', h, lm, n); } else r = novo(k, x.pal + l, x.h, x.lm, x.n); r.ult = i; return r; }); y.nb2 = soma(y.nb2, ganha);
      }
    }
    feixe = [...M.values()]; for (const x of feixe) { x.b = x.b2; x.nb = x.nb2; x.b2 = x.nb2 = -Infinity; x.v = nota(x); } feixe.sort((a, b) => b.v - a.v); feixe.length = Math.min(FEIXE, feixe.length); const corte = feixe[0].v - 14; while (feixe.length > 1 && feixe.at(-1).v < corte) feixe.pop();
  }
  let m = null, mv = -Infinity; for (const x of feixe) { const [h, lm, n] = parcial ? [x.h, x.lm, x.n] : fecha(x), v = soma(x.b, x.nb) - (lm + (parcial ? 0 : F.fim(h))) * PESO + n * PALAVRA - (parcial && x.pal && !F.comeca(limpa(x.pal)) ? 6 : 0); if (v > mv) { mv = v; m = x; } }
  return conserta(m.txt.replace(/▁/g, ' ').replace(/ +/g, ' ').trim(), F);
}

/* ---------- do jeito que se escreve ---------- */
// número por extenso vira algarismo, "para o" vira "pro", nome próprio ganha maiúscula
const NUM = { zero: 0, um: 1, uma: 1, dois: 2, duas: 2, três: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, catorze: 14, quatorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quinhentos: 500, seiscentos: 600, setecentos: 700, oitocentos: 800, novecentos: 900 };
function algarismos(W) {
  const o = [], nu = w => w && Object.hasOwn(NUM, limpa(w).replace(/[.,?]$/, '')) ? NUM[limpa(w).replace(/[.,?]$/, '')] : null, fecha = w => /[.,?]$/.exec(w || '')?.[0] || '';
  for (let i = 0; i < W.length; i++) {
    const v = nu(W[i]), mil = limpa(W[i]) === 'mil'; if (v === null && !(mil && nu(W[i + 1] === 'e' ? W[i + 2] : W[i + 1]) !== null && !/^(?:um|uma)$/.test(W[i + 1])) || /^uma?$/i.test(W[i]) && limpa(W[i + 1] || '') !== 'mil') { o.push(mil ? '1000' : W[i]); continue; }
    // soma as partes: duzentos e cinquenta e três; mil e duzentos
    let tot = 0, parte = 0, menor = 1000, j = i, fim = ''; for (; j < W.length; j++) { const w = limpa(W[j]).replace(/[.,?]$/, ''); let x = nu(W[j]); if (w === 'mil') { tot += (parte || 1) * 1000; parte = 0; menor = 1000; fim = fecha(W[j]); if (fim) { j++; break; } continue; } if (w === 'e' && j > i) { const y = nu(W[j + 1]); if (!y || y >= menor) break; continue; } if (x === null || x >= menor || j > i && limpa(W[j - 1]) !== 'e' && limpa(W[j - 1]) !== 'mil') break; parte += x; menor = x >= 100 ? 100 : x >= 20 ? 10 : 0; fim = fecha(W[j]); if (fim) { j++; break; } }
    if (limpa(W[j - 1]) === 'e') j--; o.push(tot + parte + fim); i = j - 1;
  }
  return o;
}
const RECADO = 'lig[ao]r?|fal[ae]r?|di[zs](?:er|se)?|pergunt[ae]r?|mand[ae]r?|mensagem|zap|áudio|recado|parabéns|ped[ei]r?|respond[eo]r?|escrev[ei]r?|agradece[r]?|entreg[ao]r?|cobr[ao]r?|envi[ao]r?', NAO_GENTE = '(?!telefone|vídeo|mensagem|whatsapp|zap|e-?mail|favor|causa|que|um|uma|isso|aqui|aí|mim|volta|semana|mês|dia|enquanto|último|fim)';
export function conserta(t, F) {
  if (!t) return t; t = ' ' + algarismos(t.split(' ')).join(' ') + ' '; const H = F?.h, M = F?.m;
  t = t.replace(/ e mail(?=[ .,?])/gi, ' e-mail').replace(/^ disse (?=pr|par)/i, ' Diz ').replace(/ (às?|as) (\d+) e (?=\d\d\D)/gi, ' $1 $2:').replace(/ p(?:a)?ra os? (?=\S)/gi, m => / os /i.test(m) ? ' pros ' : ' pro ').replace(/ p(?:a)?ra as? (?=\S)/gi, m => / as /i.test(m) ? ' pras ' : ' pra ').replace(/ para (?=\S)/gi, ' pra ');
  t = t.replace(new RegExp(`( (?:${RECADO})) por (?:o )?${NAO_GENTE}(?=\\p{L})`, 'giu'), '$1 pro ');
  if (H) t = t.replace(/\p{L}+/gu, w => { const l = limpa(w); return H.has(l) || M.has(l) ? w[0].toUpperCase() + w.slice(1) : w; }).replace(/ pra (\p{Lu}\p{L}+)/gu, (m, n) => H.has(limpa(n)) ? ' pro ' + n : m).replace(/ pro (\p{Lu}\p{L}+)/gu, (m, n) => M.has(limpa(n)) ? ' pra ' + n : m);
  t = t.replace(/ pra (?=(?:meu|teu|seu|nosso|doutor|senhor|dr) )/gi, ' pro ').trim().replace(/[.,?]+$/, ''); return t && t[0].toUpperCase() + t.slice(1);
}
