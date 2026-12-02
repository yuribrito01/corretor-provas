(() => {
"use strict";

/* =========================================================================
   Geometria da folha de bolinhas (mm, origem no canto superior esquerdo do A4)
   ========================================================================= */
const GEO = {
  markers: [[18, 74], [192, 74], [18, 272], [192, 272]],   // TL, TR, BL, BR
  markerSize: 8,
  orient: [60, 74],                                         // quadradinho preto 4x4 mm
  r: 2.6,
  num: { rows: [86, 94], x0: 70, dx: 9 },                   // dezena, unidade
  q: { bx: [22, 80, 138], x0: 14, dx: 8, y0: 110, dy: 7.8, n: 20 },
};
const LET = "ABCDE";
const BUBBLES = [];   // {kind:'q', q, opt, x, y} | {kind:'n', row, d, x, y}
for (let k = 0; k < 3; k++) for (let i = 0; i < 20; i++) for (let j = 0; j < 5; j++)
  BUBBLES.push({ kind: "q", q: k * 20 + i, opt: j, x: GEO.q.bx[k] + GEO.q.x0 + j * GEO.q.dx, y: GEO.q.y0 + i * GEO.q.dy });
GEO.num.rows.forEach((y, row) => { for (let d = 0; d < 10; d++) BUBBLES.push({ kind: "n", row, d, x: GEO.num.x0 + d * GEO.num.dx, y }); });

/* =========================================================================
   Provas padrão
   ========================================================================= */
const C = (nome, ini, fim, valor, manual) => ({ nome, ini, fim, valor, manual: manual || [] });
const casos2 = [{ nome: "Caso 1", max: 1 }, { nome: "Caso 2", max: 1 }];
const caso1 = [{ nome: "Caso", max: 2 }];
const DEFAULT_PROVAS = [
  { id: "ds2", nome: "Desenvolvimento de Sistemas – 2ª série",
    key: "BDACEAEBDCDACEB" + "CAEBDDBAECECADB" + "DBEACBEDACADECB" + "ECADBCAEBDBEDAC",
    comps: [C("Lógica e Linguagem de Programação", 1, 15, 10 / 15), C("Processos de Desenvolvimento de Software", 16, 30, 10 / 15),
            C("Redes e Segurança da Informação", 31, 45, 10 / 15), C("Carreiras e Competências", 46, 60, 10 / 15)],
    extras: [{ nome: "Dissertativa", max: 10 }] },
  { id: "adm3", nome: "Administração – 3ª série",
    key: "BDAECACEDB" + "ACEBDCADEB" + "CADBEEBACD" + "EBCADDECBA" + "DEACBBDAEC" + "BAEDCACBDE",
    comps: [C("Comunicação Empresarial", 1, 10, .8, caso1), C("Marketing Estratégico", 11, 20, .8, caso1), C("Gestão Financeira e Contabilidade", 21, 30, .8, caso1),
            C("Gestão de Operações", 31, 40, .8, caso1), C("Inovação e Desenvolvimento de Negócios", 41, 50, .8, caso1), C("Projeto Multidisciplinar", 51, 60, .8, caso1)],
    extras: [] },
  { id: "log3", nome: "Logística – 3ª série",
    key: "CEBADBAECD" + "ADBECCEADB" + "ECADBDBEAC" + "BADCEAEDCB" + "DBCEAECBAD" + "BAEDCACBDE",
    comps: [C("Transporte e Distribuição", 1, 10, .8, caso1), C("Compras e Suprimentos", 11, 20, .8, caso1), C("Comércio Exterior", 21, 30, .8, caso1),
            C("Logística Reversa, Qualidade e Meio Ambiente", 31, 40, .8, caso1), C("Automação Logística", 41, 50, .8, caso1), C("Projeto Multidisciplinar", 51, 60, .8, caso1)],
    extras: [] },
  { id: "log1", nome: "Logística – Simulado Integrado (1ª série)",
    key: "BEADCACEBDDACEBEBDAC" + "DAECBBEDACCDBEAACEDB" + "CEABDEACDBBDEACDCBEA",
    comps: [C("Fundamentos e Processos Logísticos", 1, 20, .4, casos2), C("Gestão e Controle de Estoques", 21, 40, .4, casos2), C("Carreira e Competências", 41, 60, .4, casos2)],
    extras: [] },
  { id: "adm1", nome: "Administração – Simulado Integrado (1ª série)",
    key: "CEADBADBECADBECBDEAC" + "DAEBCADEBCEADBCEADBC" + "BCDCABDEBACDECBBADDE",
    comps: [C("Introdução à Administração", 1, 20, .4, casos2), C("Carreiras e Competências", 21, 40, .4, casos2), C("Matemática Aplicada", 41, 60, .4, casos2)],
    extras: [] },
];

const DEFAULT_TURMAS = [
 {
  "id": "t2adm",
  "nome": "2ª ADM",
  "prova": "adm1",
  "alunos": {
   "1": "ALICE WEGNER MELO DA SILVA",
   "2": "ANA BEATRIZ RODRIGUES MORAES",
   "3": "ANA CLARA POLASTRO GOMES",
   "4": "ANDRÉ COLETO DA SILVA",
   "5": "ANNA CLARA FERREIRA DA SILVA DE OLIVEIRA",
   "6": "DAVI LUCAS SILVA PEREIRA",
   "7": "EVELLYN SILVA",
   "8": "EVELLYN VITÓRIA BATISTA DE OLIVEIRA",
   "9": "EVELYN CAROLINE E SILVA",
   "10": "GUSTAVO QUITZAU DA CUNHA",
   "11": "HELOISA SOUSA ALVES",
   "13": "ISAQUE OLIVEIRA DE SOUSA",
   "14": "JOÃO VITOR TEODORO ZAMBELO",
   "16": "JOYCE MARIA TABORDO DE OLIVEIRA",
   "17": "LAUANE SOARES FREITAS BRANCO",
   "19": "LETÍCIA VITÓRIA DE SOUSA",
   "21": "LUIZ OTÁVIO CAPARRÓS",
   "22": "MANUELA QUINTELA DE SOUZA",
   "23": "MARIA CAROLINY LOPES LIMA",
   "24": "MARIA CLARA ALVES DOMINGUES",
   "25": "MARIA DE FÁTIMA ALVES DE SOUZA",
   "26": "MARIA EDUARDA DE SOUZA",
   "27": "MARINA SANCHES CORRÊA",
   "29": "SAMUEL SOARES DE OLIVEIRA",
   "31": "THAUANNY ROBERTA DOS SANTOS FREITAS",
   "32": "THIAGO WELLINGTON ALVES DO NASCIMENTO",
   "33": "VITÓRIA DE SOUZA DAMASIO",
   "34": "YASMIN SILVA DE LUNA",
   "35": "YHONARA ALBERTINA OLIMPIA CLEMENTE"
  }
 },
 {
  "id": "t2log",
  "nome": "2ª LOG",
  "prova": "log1",
  "alunos": {
   "1": "ANA CLARA TELES SOUZA",
   "2": "ANA JULIA DO CARMO RODRIGUES",
   "3": "ANA KAROLLINY LUCENA DE LIMA",
   "4": "BEATRIZ RIBEIRO SANTOS",
   "6": "CESAR GABRIEL FERRAZ DA SILVA",
   "7": "CHRISTOPHER WENDRICK LIRA DA SILVA",
   "8": "DAVI OLIVEIRA SANTOS",
   "9": "DAVI WILLIAM DA SILVA FERREIRA",
   "10": "EVELINE ERICA DE OLIVEIRA SOBREIRO",
   "11": "FELIPE DANIEL DE OLIVEIRA ABEL",
   "12": "GABRIEL BALARDIN ROSADA",
   "13": "GUILHERME AGUIAR DE SOUSA",
   "14": "HENRIQUE DE FARIA CURAN",
   "15": "JHULY AMANDA DE SENA DE MELO",
   "16": "JOÃO PEDRO LOPES DIAS",
   "19": "KAWÃ HENRYK DE GOYS AFONSO",
   "20": "LUCAS LOPES DA SILVA",
   "21": "LUCAS REIS DE BRITO",
   "22": "LUIZ FABIANO AFONSO SANTOS",
   "23": "MABILLY FERNANDES BUFALO",
   "24": "MÁRCIO LEVY DOS SANTOS",
   "25": "MARIA BLLENDA PEREIRA DIAS",
   "28": "MATEUS PEREIRA BRITO",
   "29": "NICOLAS CARVALHO DE SOUZA",
   "30": "RAISSA NATIELE DOS SANTOS",
   "31": "REBECA ARAUJO ROSA",
   "32": "SAMIRA FERREIRA DE ALMEIDA",
   "33": "VERONY DA LUZ DE SANTA RITA",
   "34": "WAGNER ANDRIEL SANTOS NASCIMENTO",
   "35": "PRISCILA NUNES DA SILVA"
  }
 },
 {
  "id": "t2ds",
  "nome": "2ª DS",
  "prova": "ds2",
  "alunos": {
   "1": "GUILHERME REIS GOMES",
   "2": "ISABELLA VICTÓRIA TELES BORTOLETTI SILVA",
   "3": "KIARA SOARES DA SILVA DE AVILA",
   "4": "LUAN LIMA SILVA",
   "5": "MATHEUS SARAIVA DE SOUSA",
   "6": "ALLANA RIBEIRO GOBBI",
   "7": "ANA BEATRIZ CÉSAR TAMBUQUE",
   "8": "ANA LÚCIA DA SILVA SANTOS",
   "10": "ASHLEY CRISTINE OLIVEIRA DOS SANTOS",
   "11": "BIANCA LIMA DE ARAUJO",
   "12": "BIANCA MENDES AMARAL",
   "13": "CARLOS ROMERIO DE SOUSA NASCIMENTO",
   "14": "DAVI DE LIMA VICENTE",
   "15": "ESTER EMPKE BERTOLDO",
   "16": "GRACILIANO JOSÉ DOS SANTOS NETO",
   "17": "GUILHERME ALBINO DA SILVA",
   "19": "GUSTAVO ALVES DOS SANTOS",
   "20": "GUSTAVO FELIPE RAMOS DUARTE",
   "21": "HAVY PINHEIRO FORTE",
   "22": "HEITOR BRAUM GIATTI",
   "23": "ISABELA CRISTINA ZAMBONINI",
   "24": "LUCAS PEDRO DA SILVA",
   "25": "LUÍS FELIPE CONCEIÇÃO ANTUNES DA GAMA",
   "26": "MARIA CLARA DA SILVA OLIVEIRA",
   "27": "MARIA EDUARDA DE AZEVEDO RODRIGUES MARTINS",
   "28": "MIGUEL AUGUSTO BANDEIRA",
   "29": "PEDRO HENRIQUE FERREIRA SILVA",
   "31": "RAYSSA MANUELA FLORÊNCIO BARBOSA",
   "32": "RICHARD HACKMAM DE OLIVEIRA",
   "33": "THIAGO BOTELHO GODOY",
   "34": "YRAN GUSTAVO SANTOS LIMA",
   "35": "MIGUEL HENRIQUE GONÇALVES DA SILVA"
  }
 },
 {
  "id": "t3adm",
  "nome": "3ª ADM",
  "prova": "adm3",
  "alunos": {
   "1": "AMANDA FRANCIÉLLY RODRIGUES DE FARIA",
   "2": "ANA BEATRIZ FREITAS DE CAMPOS",
   "3": "ANA CAROLINE DELPHINO",
   "5": "BIANCA DOS SANTOS MELCHIOR FERRAZ",
   "6": "ELOÁ TABORDO DIAS",
   "7": "ENZO EZEQUIEL DE OLIVEIRA SANTANA",
   "8": "FABRÍCIO DONIZETTI SANTOS FRANCISCO",
   "9": "GIOVANNA VITÓRIA SANTOS FORTE",
   "10": "GUILHERME LOPES SIQUEIRA",
   "11": "HELLEN CRISTINA BERNARDO DE FREITAS",
   "13": "HENRIQUE SOUZA CLARO DE AGUIAR",
   "14": "ISAAC WOLHK DE MORAES",
   "15": "JENIFFER CAMILA DA SILVA FERREIRA",
   "16": "JOÃO EDUARDO SHOLFES",
   "17": "JOSUÉ DA SILVA PINTO",
   "18": "LEANDRO LUIZ RODRIGUES DE OLIVEIRA FILHO",
   "20": "MATHEWS PABLO RODRIGUES LIMA DA SILVA",
   "21": "MIGUEL YURI GOMES DA SILVA",
   "22": "RAUL BARBOSA RIBEIRO",
   "23": "REGINA SAYURI TOSA",
   "24": "ROBERT PEREIRA DE ARAÚJO",
   "25": "VITÓRIA APARECIDA DOS SANTOS PEREIRA",
   "26": "WEVERTON LEME DA SILVA",
   "27": "YAN GUSTAVO DOS SANTOS SILVA",
   "28": "YASMIM CAMILLY DA SILVA VIDAL",
   "29": "YASMIN GABRIELY BARBOSA",
   "30": "MATHEUS HENRIQUE GONÇALVES PRIMO"
  }
 },
 {
  "id": "t3log",
  "nome": "3ª LOG",
  "prova": "log3",
  "alunos": {
   "1": "AMANDA RODRIGUES DE RAMOS",
   "2": "ANA JULIA MARQUES SOUZA",
   "3": "ANNA CLARA GARCIA OLIVEIRA",
   "4": "CARLOS EDUARDO DE SOUSA NASCIMENTO",
   "5": "EDUARDO DA SILVA LUÍS",
   "6": "EDUARDO FELIPPE GRANGE SILVA",
   "7": "EMELLY BICALHO VIANA",
   "8": "EMILLY ALVES DE OLIVEIRA",
   "9": "FABRICIO BATISTA CAMILO",
   "10": "FELIPE OLIVEIRA CAMPOS DE SOUZA",
   "11": "GABRIEL PEDRO VIDAL",
   "12": "GABRIELE BARBOSA DOS SANTOS",
   "13": "GABRIELLY VICENTIN PEREIRA DE OLIVEIRA",
   "14": "HEITOR FIGUEIREDO MASANO",
   "15": "HELOISA RODRIGUES DOS SANTOS",
   "16": "JHON ANTHONY SCAPINELLI DOS REIS",
   "18": "KÉVELLY NAIARA GOMES DE SOUZA",
   "19": "KEVIN MANOEL ANDRADE OLIVEIRA",
   "20": "LEONA CATHARINE TIZZIANI BUCHOLI",
   "21": "LÍVIA MARIA DA SILVA",
   "22": "LUCCAS MATHEUS LOPES DA CUNHA",
   "23": "MIGUEL DE CAMARGO ROSA",
   "24": "NICOLY EDUARDA CONSTANCIO RAMOS",
   "25": "PEDRO HENRIQUE DE LIMA AGUSTINHO",
   "26": "PEDRO LUIZ SANTOS DO NASCIMENTO",
   "27": "RAFAELA BUENO PINA",
   "28": "RENAN JESUS DOS SANTOS",
   "29": "RYANNA CRISTINA DA SILVA ALVES",
   "30": "SAMUEL LOBO BIANCHI",
   "31": "STEFANY VICTORIA LEITE DE MORAES",
   "32": "THÁMMILY SILVA LOPES"
  }
 }
];

/* =========================================================================
   Armazenamento local
   ========================================================================= */
const STORE = "corretor-provas.v1";
let S;
function blank() { return { provas: JSON.parse(JSON.stringify(DEFAULT_PROVAS)), turmas: [{ id: "t" + Date.now(), nome: "Minha turma", alunos: {} }], res: {}, sel: {} }; }
function load() {
  try { const raw = localStorage.getItem(STORE); S = raw ? JSON.parse(raw) : blank(); } catch (e) { S = blank(); }
  S.provas ||= []; S.turmas ||= []; S.res ||= {}; S.sel ||= {}; S.del ||= {};
  if (!S.provas.length) S.provas = JSON.parse(JSON.stringify(DEFAULT_PROVAS));
  // turmas padrão (listas de chamada): entram uma vez; o que o professor editar depois é mantido
  S.turmas = S.turmas.filter(t => !(t.nome === "Minha turma" && !Object.keys(t.alunos || {}).length));
  S.seeded ||= [];
  DEFAULT_TURMAS.forEach(d => { if (!S.seeded.includes(d.id)) { S.seeded.push(d.id); if (!S.turmas.some(t => t.id === d.id)) S.turmas.push(JSON.parse(JSON.stringify(d))); } });
  if (!S.turmas.length) S.turmas = [{ id: "t" + Date.now(), nome: "Minha turma", alunos: {} }];
  if (!S.sel.turma || !S.turmas.some(t => t.id === S.sel.turma)) { S.sel.turma = S.turmas[0].id; const p0 = S.turmas[0].prova; if (p0) S.sel.prova = p0; }
}
let storageWarned = false;
function persist() {
  try { localStorage.setItem(STORE, JSON.stringify(S)); }
  catch (e) { if (!storageWarned) { storageWarned = true; alert("Não consegui guardar os dados neste navegador (modo anônimo ou sem espaço). Baixe um backup para não perder as notas."); } }
}
load();

const prova = () => S.provas.find(p => p.id === S.sel.prova) || S.provas[0];
const turma = () => S.turmas.find(t => t.id === S.sel.turma) || S.turmas[0];
const resKey = (pid, tid, n) => `${pid}|${tid}|${n}`;
// apaga um resultado deixando um registro da exclusão (para a exclusão chegar aos outros aparelhos)
function delRes(k) { if (S.res[k]) { delete S.res[k]; S.del[k] = new Date().toISOString(); } }

/* =========================================================================
   Álgebra e leitura da imagem
   ========================================================================= */
function solve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    if (Math.abs(M[c][c]) < 1e-12) return null;
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
function homography(src, dst) {
  const A = [], b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  const h = solve(A, b); if (!h) return null;
  return ([x, y]) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
}
function toGray(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h).data, g = new Uint8ClampedArray(w * h);
  for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (d[j] * 299 + d[j + 1] * 587 + d[j + 2] * 114) / 1000;
  return g;
}
function findMarkers(g, w, h) {
  const s = Math.max(1, Math.round(Math.max(w, h) / 800));
  const W = Math.floor(w / s), H = Math.floor(h / s), sm = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let acc = 0; for (let yy = 0; yy < s; yy++) for (let xx = 0; xx < s; xx++) acc += g[(y * s + yy) * w + x * s + xx];
    sm[y * W + x] = acc / (s * s);
  }
  const I = new Float64Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) { let row = 0; for (let x = 0; x < W; x++) { row += sm[y * W + x]; I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + row; } }
  const R = Math.max(8, Math.round(Math.max(W, H) / 22));
  const dark = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const x0 = Math.max(0, x - R), y0 = Math.max(0, y - R), x1 = Math.min(W, x + R + 1), y1 = Math.min(H, y + R + 1);
    const mean = (I[y1 * (W + 1) + x1] - I[y0 * (W + 1) + x1] - I[y1 * (W + 1) + x0] + I[y0 * (W + 1) + x0]) / ((x1 - x0) * (y1 - y0));
    const v = sm[y * W + x];
    dark[y * W + x] = (v < mean * 0.62 && mean - v > 22) ? 1 : 0;
  }
  const lab = new Int32Array(W * H), comps = [], stack = [];
  let id = 0;
  for (let p = 0; p < W * H; p++) {
    if (!dark[p] || lab[p]) continue;
    id++; let area = 0, sx = 0, sy = 0, minx = W, miny = H, maxx = 0, maxy = 0;
    stack.push(p); lab[p] = id;
    while (stack.length) {
      const q = stack.pop(), x = q % W, y = (q / W) | 0;
      area++; sx += x; sy += y; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
      if (x > 0 && dark[q - 1] && !lab[q - 1]) { lab[q - 1] = id; stack.push(q - 1); }
      if (x < W - 1 && dark[q + 1] && !lab[q + 1]) { lab[q + 1] = id; stack.push(q + 1); }
      if (y > 0 && dark[q - W] && !lab[q - W]) { lab[q - W] = id; stack.push(q - W); }
      if (y < H - 1 && dark[q + W] && !lab[q + W]) { lab[q + W] = id; stack.push(q + W); }
    }
    const bw = maxx - minx + 1, bh = maxy - miny + 1, fill = area / (bw * bh), asp = bw / bh;
    if (area >= 25 && bw >= 5 && bh >= 5 && fill > 0.7 && asp > 0.6 && asp < 1.65 && bw < W / 8 && bh < H / 8 && minx > 0 && miny > 0 && maxx < W - 1 && maxy < H - 1)
      comps.push({ x: (sx / area + 0.5) * s, y: (sy / area + 0.5) * s, area });
  }
  comps.sort((a, b) => b.area - a.area);
  const Cs = comps.slice(0, 14), n = Cs.length;
  let best = null;
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) {
    const pts = [Cs[a], Cs[b], Cs[c], Cs[d]];
    const areas = pts.map(p => p.area); if (Math.max(...areas) / Math.min(...areas) > 3) continue;
    const bySum = [...pts].sort((p, q) => (p.x + p.y) - (q.x + q.y));
    const tl = bySum[0], br = bySum[3];
    const mid = [bySum[1], bySum[2]].sort((p, q) => (p.x - p.y) - (q.x - q.y));
    const bl = mid[0], tr = mid[1];
    const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
    const top = dist(tl, tr), bot = dist(bl, br), left = dist(tl, bl), right = dist(tr, br);
    if (!(top > 0 && bot > 0 && left > 0 && right > 0)) continue;
    if (top / bot > 1.7 || bot / top > 1.7 || left / right > 1.7 || right / left > 1.7) continue;
    const ratio = ((top + bot) / 2) / ((left + right) / 2);
    if (ratio < 0.5 || ratio > 1.6) continue;
    const poly = [tl, tr, br, bl];
    let cross = 0, sign = 0, ok = true;
    for (let i = 0; i < 4; i++) {
      const p = poly[i], q = poly[(i + 1) % 4], r = poly[(i + 2) % 4];
      const z = (q.x - p.x) * (r.y - q.y) - (q.y - p.y) * (r.x - q.x);
      if (sign === 0) sign = Math.sign(z); else if (Math.sign(z) !== sign) ok = false;
      cross += p.x * q.y - q.x * p.y;
    }
    if (!ok) continue;
    const quad = Math.abs(cross) / 2;
    if (quad < 0.12 * w * h) continue;
    const side = Math.max((top + bot) / 2, (left + right) / 2);
    const expected = Math.pow(side * 8 / 198 / s, 2);
    const meanA = areas.reduce((x, y) => x + y, 0) / 4;
    if (meanA < expected * 0.35 || meanA > expected * 3) continue;
    const score = quad * Math.min(...areas);
    if (!best || score > best.score) best = { score, pts: [tl, tr, bl, br] };
  }
  return best ? best.pts.map(p => [p.x, p.y]) : null;
}
function otsu(vals) {
  const B = 100, hist = new Array(B).fill(0);
  vals.forEach(v => hist[Math.min(B - 1, Math.max(0, Math.floor(v * B)))]++);
  const total = vals.length; let sum = 0; for (let i = 0; i < B; i++) sum += i * hist[i];
  let sumB = 0, wB = 0, max = 0, th = 0.35 * B;
  for (let i = 0; i < B; i++) {
    wB += hist[i]; if (!wB) continue; const wF = total - wB; if (!wF) break;
    sumB += i * hist[i]; const mB = sumB / wB, mF = (sum - sumB) / wF;
    const between = wB * wF * (mB - mF) * (mB - mF); if (between > max) { max = between; th = i; }
  }
  return (th + 0.5) / B;
}
function readSheet(g, w, h) {
  const m0 = findMarkers(g, w, h);
  if (!m0) return { error: "Não encontrei os quatro quadrados pretos. Fotografe a folha inteira, de cima, com os quatro cantos aparecendo." };
  const px = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return 255; return g[y * w + x]; };
  const ring = [m0[0], m0[1], m0[3], m0[2]];   // TL, TR, BR, BL
  // testa as 4 rotações; escolhe pela marca de orientação e pelo desenho das bolinhas
  const sample = BUBBLES.filter((b, i) => i % 3 === 0);
  let best = null;
  for (let r = 0; r < 4; r++) {
    const q = [0, 1, 2, 3].map(i => ring[(i + r) % 4]);
    const cand = [q[0], q[1], q[3], q[2]];
    const Hc = homography(GEO.markers, cand); if (!Hc) continue;
    const ppm = Math.hypot(cand[1][0] - cand[0][0], cand[1][1] - cand[0][1]) / 174;
    // marca de orientação: escura no centro, clara 6 mm acima
    const [ox, oy] = Hc(GEO.orient), [wx, wy] = Hc([GEO.orient[0], GEO.orient[1] - 6]);
    let orient = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) orient += px(wx + dx, wy + dy) - px(ox + dx, oy + dy);
    orient /= 9;
    // contorno impresso das bolinhas: anel escuro em volta de centro claro
    let ringScore = 0;
    for (const b of sample) {
      const [cx, cy] = Hc([b.x, b.y]);
      let rs = 0, os = 0;
      for (let a = 0; a < 16; a++) {
        const t = a * Math.PI / 8, c = Math.cos(t), s = Math.sin(t);
        rs += px(cx + c * GEO.r * ppm, cy + s * GEO.r * ppm);
        os += px(cx + c * GEO.r * 1.7 * ppm, cy + s * GEO.r * 1.7 * ppm);
      }
      ringScore += (os - rs) / 16;
    }
    ringScore /= sample.length;
    const score = ringScore + (orient > 60 ? 40 : 0);
    if (!best || score > best.score) best = { score, H: Hc, corners: cand, orient, ringScore };
  }
  if (!best) return { error: "Não consegui alinhar a folha. Tente outra foto, mais de frente." };
  if (best.ringScore < 4 && best.orient < 60) return { error: "Encontrei quatro quadrados escuros, mas não reconheci a folha de bolinhas. Use a folha de respostas de leitura por foto." };
  const H = best.H, m = best.corners;
  const pxPerMm = Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]) / (GEO.markers[1][0] - GEO.markers[0][0]);
  const rIn = Math.max(2, GEO.r * 0.55 * pxPerMm), rOut1 = GEO.r * 1.2 * pxPerMm, rOut2 = GEO.r * 1.65 * pxPerMm;
  const dark = BUBBLES.map(b => {
    const [cx, cy] = H([b.x, b.y]);
    let s = 0, n = 0; const ringv = [];
    const R = Math.ceil(rOut2);
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      const dd = Math.hypot(dx, dy), v = px(cx + dx, cy + dy);
      if (dd <= rIn) { s += v; n++; } else if (dd >= rOut1 && dd <= rOut2) ringv.push(v);
    }
    ringv.sort((a, b) => a - b);
    const white = Math.max(60, ringv[Math.floor(ringv.length * 0.8)] || 255);
    return Math.max(0, Math.min(1, (white - s / n) / white));
  });
  const thr = Math.min(0.55, Math.max(0.3, otsu(dark)));
  return { corners: m, H, pxPerMm, dark, thr, marks: BUBBLES.map((b, i) => dark[i] > thr), manual: new Set() };
}

/* =========================================================================
   Notas
   ========================================================================= */
const keyOf = p => (p.key || "").toUpperCase().replace(/[^A-E]/g, "");
function interpret(sheet, p) {
  const key = keyOf(p), total = Math.min(60, key.length);
  const ans = [], doubt = [];
  for (let q = 0; q < 60; q++) {
    const idx = [0, 1, 2, 3, 4].map(o => q * 5 + o);
    const on = idx.filter(i => sheet.marks[i]).map(i => BUBBLES[i].opt);
    ans.push(on.length === 0 ? "-" : on.length > 1 ? "*" : LET[on[0]]);
    if (q < total && idx.some(i => Math.abs(sheet.dark[i] - sheet.thr) < 0.07) && !sheet.manual.has(q)) doubt.push(q);
  }
  const digits = [0, 1].map(row => {
    const on = BUBBLES.map((b, i) => [b, i]).filter(([b, i]) => b.kind === "n" && b.row === row && sheet.marks[i]);
    return on.length === 1 ? on[0][0].d : null;
  });
  const num = digits[0] === null && digits[1] === null ? null : (digits[0] || 0) * 10 + (digits[1] ?? 0);
  return { ans: ans.slice(0, total).join(""), doubt, num, numOk: digits[0] !== null && digits[1] !== null, total };
}
function score(p, respostas, manual, extras) {
  const key = keyOf(p);
  const comps = p.comps.map((c, k) => {
    let hits = 0, n = 0;
    for (let q = c.ini; q <= c.fim; q++) { if (q > key.length) break; n++; if (respostas[q - 1] === key[q - 1]) hits++; }
    const man = (manual?.[k] || []).reduce((a, v) => a + (+v || 0), 0);
    const nota = Math.round(Math.min(10, hits * c.valor + man) * 10) / 10;
    return { hits, n, man, nota };
  });
  const media = comps.length ? Math.round(comps.reduce((a, c) => a + c.nota, 0) / comps.length * 10) / 10 : 0;
  return { comps, media, extras: (p.extras || []).map((e, i) => extras?.[i] ?? null) };
}

/* =========================================================================
   Interface
   ========================================================================= */
const $ = id => document.getElementById(id);
const cv = $("cv"), ctx = cv.getContext("2d");
let queue = [], cur = null;
const fmt = n => (n === null || n === undefined || n === "") ? "" : (+n).toFixed(1).replace(".", ",");
const parseN = v => { const n = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(n) ? n : null; };
const gClass = g => g < 5 ? "g-low" : g < 7 ? "g-mid" : "g-hi";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function setMsg(el, text, err) { el.textContent = text; el.className = "msg" + (err ? " err" : ""); }

function fillSelects() {
  const ps = $("provaSel"), ts = $("turmaSel");
  ps.innerHTML = S.provas.map(p => `<option value="${esc(p.id)}">${esc(p.nome)}</option>`).join("");
  ts.innerHTML = S.turmas.map(t => `<option value="${esc(t.id)}">${esc(t.nome)} (${Object.keys(t.alunos).length} alunos)</option>`).join("");
  S.sel.prova = prova().id; S.sel.turma = turma().id;
  ps.value = S.sel.prova; ts.value = S.sel.turma;
}
$("provaSel").addEventListener("change", e => { S.sel.prova = e.target.value; persist(); show(); renderTable(); });
$("turmaSel").addEventListener("change", e => {
  S.sel.turma = e.target.value;
  const p = turma().prova; if (p && S.provas.some(x => x.id === p)) { S.sel.prova = p; $("provaSel").value = p; }
  persist(); show(); renderTable();
});

/* ---------- fila de imagens ---------- */
async function loadImage(src) {
  const img = new Image(); img.decoding = "async";
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("img")); img.src = src; });
  return img;
}
async function processItem(item) {
  const img = await loadImage(item.url);
  const scale = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const cx = c.getContext("2d", { willReadFrequently: true }); cx.drawImage(img, 0, 0, w, h);
  return { ...item, canvas: c, w, h, sheet: readSheet(toGray(cx, w, h), w, h), manual: {}, extras: [] };
}
function addFiles(files) {
  const list = [...files].filter(f => !f.type || f.type.startsWith("image/") || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name));
  if (!list.length) return;
  const idle = !cur;
  list.forEach(f => queue.push({ url: URL.createObjectURL(f), name: f.name }));
  if (idle) next(); else showQueue();
}
async function next() {
  if (cur?.url) URL.revokeObjectURL(cur.url);
  cur = null; setMsg($("msg"), "");
  if (!queue.length) { show(); return; }
  const item = queue.shift();
  setMsg($("msg"), "Lendo a folha…"); show();
  try { cur = await processItem(item); setMsg($("msg"), ""); }
  catch (e) {
    cur = null;
    setMsg($("msg"), /\.hei[cf]$/i.test(item.name || "") ? "Esta foto está em HEIC, formato que este navegador não abre. No iPhone: Ajustes › Câmera › Formatos › “Mais compatível”." : "Não consegui abrir essa imagem. Envie uma foto em JPG ou PNG.", true);
    URL.revokeObjectURL(item.url);
  }
  show();
}
["camIn", "galIn"].forEach(id => $(id).addEventListener("change", e => { if (e.target.files?.length) addFiles(e.target.files); e.target.value = ""; }));
const drop = $("drop");
["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("drag"); }));
["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("drag"); }));
drop.addEventListener("drop", e => addFiles(e.dataTransfer.files));
document.addEventListener("paste", e => { const fs = [...(e.clipboardData?.files || [])]; if (fs.length) addFiles(fs); });
function showQueue() { $("queue").textContent = queue.length ? `${queue.length} foto(s) na fila depois desta.` : "No computador, também dá para arrastar as fotos para esta área."; }

/* ---------- desenho ---------- */
function draw() {
  $("emptyPhoto").hidden = !!cur; cv.hidden = !cur;
  if (!cur) return;
  const s = Math.min(1, 1100 / cur.w);
  cv.width = Math.round(cur.w * s); cv.height = Math.round(cur.h * s);
  ctx.drawImage(cur.canvas, 0, 0, cv.width, cv.height);
  cur.viewScale = s;
  const sh = cur.sheet; if (sh.error) return;
  const p = prova(), key = keyOf(p), info = interpret(sh, p);
  const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue(n).trim();
  const r = GEO.r * sh.pxPerMm * s;
  ctx.lineWidth = 2; ctx.strokeStyle = col("--pen"); ctx.beginPath();
  [0, 1, 3, 2].map(i => sh.corners[i]).forEach(([x, y], i) => i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s)); ctx.closePath(); ctx.stroke();
  BUBBLES.forEach((b, i) => {
    const [x, y] = sh.H([b.x, b.y]).map(v => v * s);
    if (b.kind === "n") { if (sh.marks[i]) { ctx.strokeStyle = col("--pen"); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r * 1.25, 0, 7); ctx.stroke(); } return; }
    if (b.q >= info.total) return;
    const isKey = key[b.q] === LET[b.opt], a = info.ans[b.q];
    if (sh.marks[i]) {
      ctx.fillStyle = (a !== "*" && isKey) ? col("--ok") : col("--bad"); ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(x, y, r * 1.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (isKey && a !== LET[b.opt]) { ctx.strokeStyle = col("--pen"); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r * 1.3, 0, 7); ctx.stroke(); }
    if (info.doubt.includes(b.q) && b.opt === 0) { ctx.fillStyle = col("--warn"); ctx.beginPath(); ctx.arc(x - r * 3.2, y, r * 0.55, 0, 7); ctx.fill(); }
  });
}
cv.addEventListener("click", e => {
  if (!cur || cur.sheet.error) return;
  const rect = cv.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (cv.width / rect.width) / cur.viewScale, y = (e.clientY - rect.top) * (cv.height / rect.height) / cur.viewScale;
  let bi = -1, bd = Infinity;
  BUBBLES.forEach((b, i) => { const [bx, by] = cur.sheet.H([b.x, b.y]); const d = Math.hypot(bx - x, by - y); if (d < bd) { bd = d; bi = i; } });
  if (bi < 0 || bd > GEO.r * 1.8 * cur.sheet.pxPerMm) return;
  readManualInputs();
  cur.sheet.marks[bi] = !cur.sheet.marks[bi];
  if (BUBBLES[bi].kind === "q") cur.sheet.manual.add(BUBBLES[bi].q); else cur.numTouched = false;
  show();
});

/* ---------- painel ---------- */
function studentName(n) { const t = turma(); return t.alunos[n] || null; }
function readManualInputs() {
  if (!cur) return;
  const p = prova();
  cur.manual = p.comps.map((c, k) => c.manual.map((m, j) => parseN($(`m${k}_${j}`)?.value)));
  cur.extras = (p.extras || []).map((e, j) => parseN($(`x${j}`)?.value));
}
function renderPanel() {
  const p = prova(), al = $("alerts"), box = $("scoreRows");
  $("saveBtn").disabled = !cur || !!cur.sheet?.error; $("skipBtn").disabled = !cur;
  al.innerHTML = ""; box.innerHTML = "";
  if (!cur) { $("numIn").value = ""; updateWho(); renderRows(p, null); return; }
  if (cur.sheet.error) { al.innerHTML = `<div class="alert err"><b>!</b><span>${esc(cur.sheet.error)}</span></div>`; renderRows(p, null); updateWho(); return; }
  const info = interpret(cur.sheet, p);
  if (!cur.numTouched) $("numIn").value = info.num ?? "";
  updateWho();
  renderRows(p, info);
  const items = [];
  const blanks = [...info.ans].map((a, i) => a === "-" ? i + 1 : null).filter(Boolean);
  const dbl = [...info.ans].map((a, i) => a === "*" ? i + 1 : null).filter(Boolean);
  if (!info.numOk) items.push(["Nº", "Número de chamada não marcado ou incompleto. Digite no campo acima."]);
  if (dbl.length) items.push(["2×", `Mais de uma marcação (anuladas): ${dbl.join(", ")}`]);
  if (blanks.length) items.push(["–", `Em branco: ${blanks.join(", ")}`]);
  if (info.doubt.length) items.push(["?", `Marcação fraca, confira na foto: ${info.doubt.map(q => q + 1).join(", ")}`]);
  const n = parseInt($("numIn").value, 10);
  if (Number.isFinite(n) && S.res[resKey(p.id, turma().id, n)]) items.push(["↺", `O nº ${n} já tem nota salva nesta prova e turma. Ao salvar, ela será substituída.`]);
  if (!items.length) { const sc = score(p, info.ans, cur.manual, cur.extras); al.innerHTML = `<div class="alert ok"><b>✓</b><span>Leitura sem pendências. ${sc.comps.reduce((a, c) => a + c.hits, 0)} acertos em ${info.total}.</span></div>`; }
  else items.forEach(([b, t]) => { const d = document.createElement("div"); d.className = "alert"; d.innerHTML = `<b>${esc(b)}</b><span>${esc(t)}</span>`; al.appendChild(d); });
}
function renderRows(p, info) {
  const box = $("scoreRows");
  const sc = info ? score(p, info.ans, cur.manual, cur.extras) : null;
  box.innerHTML = p.comps.map((c, k) => `<div class="srow"><div class="name">${esc(c.nome)}<small>${sc ? `${sc.comps[k].hits}/${sc.comps[k].n} acertos · ${fmt(sc.comps[k].hits * c.valor)} pts` : `questões ${c.ini} a ${c.fim}`}</small></div>
    <div class="man">${c.manual.map((m, j) => `<input id="m${k}_${j}" inputmode="decimal" placeholder="${esc(m.nome)}" title="${esc(m.nome)} (até ${fmt(m.max)})" aria-label="${esc(m.nome)} de ${esc(c.nome)}">`).join("")}</div>
    <div class="grade ${sc ? gClass(sc.comps[k].nota) : ""}" id="g${k}">${sc ? fmt(sc.comps[k].nota) : "–"}</div></div>`).join("")
    + (p.extras || []).map((e, j) => `<div class="srow"><div class="name">${esc(e.nome)}<small>nota de 0 a ${fmt(e.max)}, digitada pelo professor</small></div><div class="man"><input id="x${j}" inputmode="decimal" placeholder="0,0" aria-label="${esc(e.nome)}"></div><div></div></div>`).join("");
  if (cur) {
    p.comps.forEach((c, k) => c.manual.forEach((m, j) => { const v = cur.manual?.[k]?.[j]; if (v !== null && v !== undefined) $(`m${k}_${j}`).value = fmt(v); }));
    (p.extras || []).forEach((e, j) => { const v = cur.extras?.[j]; if (v !== null && v !== undefined) $(`x${j}`).value = fmt(v); });
  }
  box.querySelectorAll("input").forEach(i => i.addEventListener("input", () => {
    readManualInputs();
    if (!info) return;
    const s2 = score(p, info.ans, cur.manual, cur.extras);
    p.comps.forEach((c, k) => { const el = $(`g${k}`); el.textContent = fmt(s2.comps[k].nota); el.className = "grade " + gClass(s2.comps[k].nota); });
  }));
}
function updateWho() {
  const n = parseInt($("numIn").value, 10), el = $("who");
  if (!Number.isFinite(n)) { el.textContent = "–"; el.className = "who"; return; }
  const nm = studentName(n);
  el.textContent = nm || `Nº ${n} não está na lista da turma ${turma().nome}`;
  el.className = "who" + (nm ? "" : " unknown");
}
$("numIn").addEventListener("input", () => { if (cur) cur.numTouched = true; updateWho(); });
function show() { draw(); renderPanel(); showQueue(); }

$("skipBtn").addEventListener("click", () => next());
$("saveBtn").addEventListener("click", () => {
  if (!cur || cur.sheet.error) return;
  readManualInputs();
  const p = prova(), t = turma(), n = parseInt($("numIn").value, 10);
  if (!Number.isFinite(n) || n < 1) { setMsg($("msg"), "Informe o número de chamada.", true); $("numIn").focus(); return; }
  const info = interpret(cur.sheet, p);
  S.res[resKey(p.id, t.id, n)] = { prova: p.id, turma: t.id, numero: n, respostas: info.ans, manual: cur.manual, extras: cur.extras, atualizado: new Date().toISOString() };
  delete S.del[resKey(p.id, t.id, n)];
  persist(); renderTable(); syncNow();
  const done = `Salvo: nº ${n}${studentName(n) ? " – " + studentName(n) : ""}.`;
  next().then(() => setMsg($("msg"), cur ? done : done + " Fila concluída."));
});


/* =========================================================================
   Sincronização em tempo real com a planilha (Google Apps Script)
   ========================================================================= */
const SYNC_KEY = "corretor-sync.v1";
let SY = {};
try { SY = JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { SY = {}; }
const SYNC_PADRAO = { url: "https://script.google.com/macros/s/AKfycby8OzAf9MrOWOTcGZv_QAk5GHPJUUDgKBUWQYf2QdylflkacIb2IZy5EaxBRNKqHJBe/exec", k: "Prova-FIEC-5Z7gFl" };
if (!SY.url) SY = { ...SYNC_PADRAO };  // já vem ligado à planilha da equipe, sem configurar nada
const saveSY = () => { try { localStorage.setItem(SYNC_KEY, JSON.stringify(SY)); } catch (e) {} };
(function fromLink() {  // link com ?s=URL&k=SENHA configura o aparelho sozinho
  const q = new URLSearchParams(location.search);
  if (q.get("s")) { SY.url = q.get("s"); SY.k = SYNC_PADRAO.k; saveSY(); history.replaceState(null, "", location.pathname); }
})();

function toItem(k) {
  const r = S.res[k], p = S.provas.find(x => x.id === r.prova), t = S.turmas.find(x => x.id === r.turma);
  let media = "", detalhe = "";
  if (p) { const sc = score(p, r.respostas, r.manual, r.extras); media = fmt(sc.media); detalhe = p.comps.map((c, i) => `${short(c.nome)} ${fmt(sc.comps[i].nota)}`).join(" · "); }
  return { chave: k, atualizado: r.atualizado || "1970-01-01T00:00:00.000Z", apagado: "", prova: r.prova, turma: r.turma, numero: r.numero,
    respostas: r.respostas, manual: JSON.stringify(r.manual ?? null), extras: JSON.stringify(r.extras ?? null),
    turmaNome: t ? t.nome : r.turma, provaNome: p ? p.nome : r.prova, aluno: (t && t.alunos[r.numero]) || "", media, detalhe };
}
function toTomb(k) { const [prova, turma, n] = k.split("|"); return { chave: k, atualizado: S.del[k], apagado: "1", prova, turma, numero: Number(n), respostas: "", manual: "", extras: "", turmaNome: "", provaNome: "", aluno: "", media: "", detalhe: "" }; }
const safeJSON = s => { try { return JSON.parse(s); } catch (e) { return null; } };

// junta o que veio da planilha com o que há neste aparelho (vale sempre o mais recente)
function mergeRemote(itens) {
  let changed = false; const rmap = {};
  for (const it of itens) {
    const k = it.chave; rmap[k] = it;
    const loc = S.res[k], tomb = S.del[k];
    if (it.apagado === "1") {
      if (loc && (loc.atualizado || "") <= it.atualizado) { delete S.res[k]; changed = true; }
      if (!loc || (loc.atualizado || "") <= it.atualizado) { if (!tomb || tomb < it.atualizado) S.del[k] = it.atualizado; }
    } else {
      if (tomb && tomb > it.atualizado) continue;                       // apaguei depois: mantém apagado
      if (!loc || (loc.atualizado || "") < it.atualizado) {
        S.res[k] = { prova: it.prova, turma: it.turma, numero: Number(it.numero), respostas: it.respostas, manual: safeJSON(it.manual), extras: safeJSON(it.extras), atualizado: it.atualizado };
        delete S.del[k]; changed = true;
      }
    }
  }
  return { changed, rmap };
}
async function syncCall(body) {
  const r = body
    ? await fetch(SY.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ k: SY.k, itens: body }) })
    : await fetch(`${SY.url}${SY.url.includes("?") ? "&" : "?"}k=${encodeURIComponent(SY.k)}&_=${Date.now()}`);
  const j = await r.json();
  if (j.erro) throw new Error(j.erro === "senha" ? "Senha da equipe incorreta." : j.erro);
  return j.itens || [];
}
let syncBusy = false, syncAgain = false;
function setSyncState(txt, cls) {
  for (const id of ["syncPill", "syncMsg"]) { const el = $(id); if (el) { el.textContent = txt; el.className = (id === "syncPill" ? "pill " : "msg ") + (cls || ""); } }
}
async function syncNow() {
  if (!SY.url || !SY.k) { setSyncState("", ""); return; }
  if (syncBusy) { syncAgain = true; return; }
  syncBusy = true; setSyncState("sincronizando…", "");
  try {
    let { changed, rmap } = mergeRemote(await syncCall());
    const out = [];
    for (const k of Object.keys(S.res)) { const rm = rmap[k]; if (!rm || (S.res[k].atualizado || "") > rm.atualizado) out.push(toItem(k)); }
    for (const k of Object.keys(S.del)) { const rm = rmap[k]; if (!S.res[k] && (!rm || S.del[k] > rm.atualizado)) out.push(toTomb(k)); }
    if (out.length) { const m = mergeRemote(await syncCall(out)); changed = changed || m.changed; }
    persist();
    if (changed && !document.getElementById("edOk")) renderTable();
    const h = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setSyncState(`sincronizado às ${h}`, "ok");
  } catch (e) {
    setSyncState(/Senha/.test(e.message) ? e.message : "sem conexão com a planilha (as notas ficam salvas aqui e sobem depois)", "err");
  } finally { syncBusy = false; if (syncAgain) { syncAgain = false; setTimeout(syncNow, 300); } }
}
setInterval(() => { if (!document.hidden) syncNow(); }, 8000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncNow(); });
addEventListener("online", syncNow);

/* ---------- resultados ---------- */
function resultsFor(p, t) {
  return Object.values(S.res).filter(r => r.prova === p.id && r.turma === t.id).sort((a, b) => a.numero - b.numero);
}
function renderTable() {
  const p = prova(), t = turma(), list = resultsFor(p, t);
  $("resTitle").textContent = `${p.nome} · ${t.nome}`;
  const head = `<tr><th class="n">Nº</th><th>Estudante</th>${p.comps.map(c => `<th class="n" title="${esc(c.nome)}">${esc(short(c.nome))}</th>`).join("")}<th class="n">Média</th>${(p.extras || []).map(e => `<th class="n">${esc(e.nome)}</th>`).join("")}<th></th></tr>`;
  $("thead").innerHTML = head;
  const tb = $("tbody");
  const listed = new Set(list.map(r => r.numero));
  const missing = Object.keys(t.alunos).map(Number).filter(n => !listed.has(n)).sort((a, b) => a - b);
  if (!list.length && !missing.length) { tb.innerHTML = `<tr><td colspan="${p.comps.length + 5}" class="empty">Nenhuma folha corrigida ainda para esta prova e turma.</td></tr>`; $("stats").innerHTML = ""; return; }
  const rows = list.map(r => {
    const sc = score(p, r.respostas, r.manual, r.extras);
    return `<tr data-n="${r.numero}"><td class="n">${r.numero}</td><td>${esc(t.alunos[r.numero] || "—")}</td>${sc.comps.map(c => `<td class="n ${gClass(c.nota)}">${fmt(c.nota)}</td>`).join("")}<td class="n ${gClass(sc.media)}"><b>${fmt(sc.media)}</b></td>${sc.extras.map(v => `<td class="n">${v === null ? "" : fmt(v)}</td>`).join("")}<td><button class="small ghost" data-act="edit">Editar</button> <button class="small ghost danger" data-act="del">Excluir</button></td></tr>`;
  });
  const miss = missing.map(n => `<tr><td class="n missing">${n}</td><td class="missing">${esc(t.alunos[n])}</td><td colspan="${p.comps.length + 1 + (p.extras || []).length}" class="missing">sem folha corrigida</td><td></td></tr>`);
  tb.innerHTML = rows.concat(miss).join("");
  tb.querySelectorAll("button[data-act]").forEach(b => b.addEventListener("click", () => {
    const n = +b.closest("tr").dataset.n, k = resKey(p.id, t.id, n);
    if (b.dataset.act === "del") {
      if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Confirmar"; setTimeout(() => { b.dataset.armed = ""; b.textContent = "Excluir"; }, 3500); return; }
      delRes(k); persist(); renderTable(); syncNow();
    } else editRow(k, b.closest("tr"));
  }));
  if (list.length) {
    const scs = list.map(r => score(p, r.respostas, r.manual, r.extras));
    const mean = f => scs.reduce((a, s) => a + f(s), 0) / scs.length;
    $("stats").innerHTML = `<div><b>${list.length}</b>folhas corrigidas</div>` + p.comps.map((c, k) => `<div><b class="${gClass(mean(s => s.comps[k].nota))}">${fmt(mean(s => s.comps[k].nota))}</b>${esc(short(c.nome))}</div>`).join("")
      + `<div><b class="${gClass(mean(s => s.media))}">${fmt(mean(s => s.media))}</b>média geral</div>` + (missing.length ? `<div><b>${missing.length}</b>sem folha</div>` : "");
  } else $("stats").innerHTML = "";
}
function short(n) { return n.split(/\s+(?:e|de|da|do)\s+|,\s*/)[0].replace(/^Introdução à /, "Introdução ").slice(0, 18); }
function editRow(k, tr) {
  const p = prova(), r = S.res[k];
  const fields = [];
  p.comps.forEach((c, ci) => c.manual.forEach((m, j) => fields.push({ lab: `${short(c.nome)} – ${m.nome} (até ${fmt(m.max)})`, get: () => r.manual?.[ci]?.[j], set: v => { r.manual ||= []; r.manual[ci] ||= []; r.manual[ci][j] = v; } })));
  (p.extras || []).forEach((e, j) => fields.push({ lab: `${e.nome} (0 a ${fmt(e.max)})`, get: () => r.extras?.[j], set: v => { r.extras ||= []; r.extras[j] = v; } }));
  fields.unshift({ lab: "Respostas lidas (corrija se precisar)", text: true, get: () => r.respostas, set: v => { r.respostas = v.toUpperCase().replace(/[^A-E\-*]/g, "").padEnd(r.respostas.length, "-").slice(0, r.respostas.length); } });
  const row = document.createElement("tr");
  row.innerHTML = `<td colspan="${p.comps.length + 5 + (p.extras || []).length}"><div class="cfg" style="margin:0"><div class="comps">${fields.map((f, i) => `<label class="f">${esc(f.lab)}<input id="ed${i}" ${f.text ? 'class="mono"' : 'inputmode="decimal"'} value="${esc(f.text ? f.get() : fmt(f.get()))}"></label>`).join("")}</div><div class="row-acts" style="justify-content:flex-start"><button class="primary small" id="edOk">Salvar</button><button class="small" id="edNo">Cancelar</button></div></div></td>`;
  tr.after(row);
  row.querySelector("#edNo").onclick = () => row.remove();
  row.querySelector("#edOk").onclick = () => { fields.forEach((f, i) => { const v = $("ed" + i).value; f.set(f.text ? v : parseN(v)); }); r.atualizado = new Date().toISOString(); persist(); renderTable(); syncNow(); };
}

/* ---------- CSV ---------- */
function download(name, data, type) {
  const blob = new Blob([data], { type }), a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
$("csvBtn").addEventListener("click", () => {
  const p = prova(), t = turma(), list = resultsFor(p, t);
  if (!list.length) { setMsg($("resTitle"), "Não há resultados para exportar nesta prova e turma.", true); return; }
  const head = ["Turma", "Nº", "Estudante"];
  p.comps.forEach(c => { head.push(`${c.nome} – acertos`); c.manual.forEach(m => head.push(`${c.nome} – ${m.nome}`)); head.push(`${c.nome} – nota`); });
  head.push("Média"); (p.extras || []).forEach(e => head.push(e.nome)); head.push("Respostas");
  const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [head.map(q).join(";")];
  list.forEach(r => {
    const sc = score(p, r.respostas, r.manual, r.extras), row = [t.nome, r.numero, t.alunos[r.numero] || ""];
    p.comps.forEach((c, k) => { row.push(sc.comps[k].hits); c.manual.forEach((m, j) => row.push(fmt(r.manual?.[k]?.[j]))); row.push(fmt(sc.comps[k].nota)); });
    row.push(fmt(sc.media)); sc.extras.forEach(v => row.push(fmt(v))); row.push(r.respostas);
    lines.push(row.map(q).join(";"));
  });
  const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");
  download(`notas_${slug(p.nome)}_${slug(t.nome)}.csv`, "﻿" + lines.join("\r\n"), "text/csv;charset=utf-8");
});

/* ---------- turmas ---------- */
function parseRoster(text) {
  const out = {}; let seq = 0;
  text.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
    const m = l.match(/^"?(\d{1,3})"?\s*[;,\t.\-–)]\s*"?(.+?)"?\s*$/);
    if (m) { seq = +m[1]; out[seq] = m[2].replace(/[;,\t].*$/, "").trim(); }
    else if (!/^(n[ºo°]?|numero|número)\b/i.test(l)) { seq++; out[seq] = l.replace(/^"|"$/g, "").split(/[;\t]/)[0].trim(); }
  });
  return out;
}
const rosterText = t => Object.keys(t.alunos).map(Number).sort((a, b) => a - b).map(n => `${n};${t.alunos[n]}`).join("\n");
function fillTurmaEditor(id) {
  const ts = $("tEdSel");
  ts.innerHTML = S.turmas.map(t => `<option value="${esc(t.id)}">${esc(t.nome)}</option>`).join("");
  const t = S.turmas.find(x => x.id === id) || turma();
  ts.value = t.id; $("tName").value = t.nome; $("tList").value = rosterText(t);
}
$("tEdSel").addEventListener("change", e => fillTurmaEditor(e.target.value));
$("tSave").addEventListener("click", () => {
  const t = S.turmas.find(x => x.id === $("tEdSel").value); if (!t) return;
  t.nome = $("tName").value.trim() || t.nome; t.alunos = parseRoster($("tList").value);
  S.sel.turma = t.id; persist(); fillSelects(); fillTurmaEditor(t.id); renderTable(); show();
  setMsg($("tMsg"), `Turma salva com ${Object.keys(t.alunos).length} estudantes.`);
});
$("tNew").addEventListener("click", () => {
  const t = { id: "t" + Date.now(), nome: "Nova turma", alunos: {} };
  S.turmas.push(t); persist(); fillSelects(); fillTurmaEditor(t.id); $("tName").focus(); $("tName").select();
  setMsg($("tMsg"), "Turma criada. Dê um nome, cole a lista e clique em Salvar turma.");
});
$("tDel").addEventListener("click", e => {
  const b = e.currentTarget;
  if (S.turmas.length < 2) { setMsg($("tMsg"), "É preciso ter pelo menos uma turma.", true); return; }
  if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Confirmar exclusão"; setTimeout(() => { b.dataset.armed = ""; b.textContent = "Excluir turma"; }, 3500); return; }
  const id = $("tEdSel").value;
  S.turmas = S.turmas.filter(t => t.id !== id);
  Object.keys(S.res).forEach(k => { if (S.res[k].turma === id) delRes(k); });
  persist(); fillSelects(); fillTurmaEditor(); renderTable(); show(); setMsg($("tMsg"), "Turma excluída.");
});
$("tCsv").addEventListener("change", async e => {
  const f = e.target.files?.[0]; if (!f) return;
  let txt = await f.text(); if (/�/.test(txt)) { const buf = await f.arrayBuffer(); txt = new TextDecoder("windows-1252").decode(buf); }
  $("tList").value = rosterText({ alunos: parseRoster(txt) }); e.target.value = "";
  setMsg($("tMsg"), "Lista carregada. Confira e clique em Salvar turma.");
});

/* ---------- gabaritos ---------- */
function compRow(c, i) {
  return `<div class="comp" data-i="${i}">
    <label class="f wide">Componente<input data-f="nome" value="${esc(c.nome)}"></label>
    <label class="f">De<input data-f="ini" inputmode="numeric" value="${c.ini}"></label>
    <label class="f">Até<input data-f="fim" inputmode="numeric" value="${c.fim}"></label>
    <label class="f">Valor/acerto<input data-f="valor" inputmode="decimal" value="${String(Math.round(c.valor * 10000) / 10000).replace(".", ",")}"></label>
    <label class="f wide">Itens manuais<input data-f="manual" value="${esc(c.manual.map(m => `${m.nome}:${fmt(m.max)}`).join("; "))}" placeholder="Caso 1:1; Caso 2:1"></label>
    <button class="small ghost danger" data-rm="${i}" type="button" title="Remover componente">✕</button></div>`;
}
const parseItems = s => String(s || "").split(";").map(x => x.trim()).filter(Boolean).map(x => { const [n, v] = x.split(":"); return { nome: n.trim(), max: parseN(v) ?? 10 }; });
function fillProvaEditor(id) {
  const ps = $("pEdSel");
  ps.innerHTML = S.provas.map(p => `<option value="${esc(p.id)}">${esc(p.nome)}</option>`).join("");
  const p = S.provas.find(x => x.id === id) || prova();
  ps.value = p.id; $("pName").value = p.nome;
  $("pKey").value = keyOf(p).replace(/(.{5})/g, "$1 ").trim();
  $("pComps").innerHTML = p.comps.map(compRow).join("");
  $("pExtras").value = (p.extras || []).map(e => `${e.nome}:${fmt(e.max)}`).join("; ");
  bindCompRm();
}
function bindCompRm() { $("pComps").querySelectorAll("[data-rm]").forEach(b => b.onclick = () => b.closest(".comp").remove()); }
$("pEdSel").addEventListener("change", e => fillProvaEditor(e.target.value));
$("pAddComp").addEventListener("click", () => {
  const n = $("pComps").children.length, last = $("pComps").lastElementChild;
  const ini = last ? (parseInt(last.querySelector('[data-f="fim"]').value, 10) || 0) + 1 : 1;
  $("pComps").insertAdjacentHTML("beforeend", compRow(C("Novo componente", ini, Math.min(60, ini + 9), 1), n)); bindCompRm();
});
$("pSave").addEventListener("click", () => {
  const p = S.provas.find(x => x.id === $("pEdSel").value); if (!p) return;
  const key = $("pKey").value.toUpperCase().replace(/[^A-E]/g, "");
  if (!key.length || key.length > 60) { setMsg($("pMsg"), `O gabarito precisa ter de 1 a 60 letras de A a E (tem ${key.length}).`, true); return; }
  const comps = [...$("pComps").querySelectorAll(".comp")].map(d => {
    const v = f => d.querySelector(`[data-f="${f}"]`).value;
    return C(v("nome").trim() || "Componente", parseInt(v("ini"), 10) || 1, parseInt(v("fim"), 10) || 1, parseN(v("valor")) ?? 1, parseItems(v("manual")));
  });
  const bad = comps.find(c => c.ini < 1 || c.fim < c.ini || c.fim > key.length);
  if (bad) { setMsg($("pMsg"), `Confira as questões de “${bad.nome}”: devem estar entre 1 e ${key.length}.`, true); return; }
  p.nome = $("pName").value.trim() || p.nome; p.key = key; p.comps = comps; p.extras = parseItems($("pExtras").value);
  S.sel.prova = p.id; persist(); fillSelects(); fillProvaEditor(p.id); renderTable(); show();
  setMsg($("pMsg"), `Prova salva: ${key.length} questões, ${comps.length} componentes.`);
});
$("pDup").addEventListener("click", () => {
  const src = S.provas.find(x => x.id === $("pEdSel").value); if (!src) return;
  const p = JSON.parse(JSON.stringify(src)); p.id = "p" + Date.now(); p.nome = src.nome + " (cópia)";
  S.provas.push(p); persist(); fillSelects(); fillProvaEditor(p.id); setMsg($("pMsg"), "Cópia criada. Edite o nome e o gabarito e clique em Salvar prova.");
});
$("pDel").addEventListener("click", e => {
  const b = e.currentTarget;
  if (S.provas.length < 2) { setMsg($("pMsg"), "É preciso ter pelo menos uma prova.", true); return; }
  if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Confirmar exclusão"; setTimeout(() => { b.dataset.armed = ""; b.textContent = "Excluir prova"; }, 3500); return; }
  const id = $("pEdSel").value;
  S.provas = S.provas.filter(p => p.id !== id);
  Object.keys(S.res).forEach(k => { if (S.res[k].prova === id) delRes(k); });
  persist(); fillSelects(); fillProvaEditor(); renderTable(); show(); setMsg($("pMsg"), "Prova excluída.");
});
$("pReset").addEventListener("click", e => {
  const b = e.currentTarget;
  if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Confirmar: repor gabaritos padrão"; setTimeout(() => { b.dataset.armed = ""; b.textContent = "Restaurar provas padrão"; }, 3500); return; }
  DEFAULT_PROVAS.forEach(d => { const i = S.provas.findIndex(p => p.id === d.id); const copy = JSON.parse(JSON.stringify(d)); if (i >= 0) S.provas[i] = copy; else S.provas.push(copy); });
  persist(); fillSelects(); fillProvaEditor(); renderTable(); show(); setMsg($("pMsg"), "Provas padrão restauradas. Suas provas extras e as notas foram mantidas.");
});

/* ---------- backup ---------- */
$("bkOut").addEventListener("click", () => download(`corretor_backup_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S, null, 1), "application/json"));
$("bkIn").addEventListener("change", async e => {
  const f = e.target.files?.[0]; if (!f) return; e.target.value = "";
  try {
    const d = JSON.parse(await f.text());
    if (!d || !Array.isArray(d.provas) || !Array.isArray(d.turmas) || typeof d.res !== "object") throw new Error("formato");
    S = d; S.sel ||= {}; persist(); fillSelects(); fillTurmaEditor(); fillProvaEditor(); renderTable(); show();
    setMsg($("bkMsg"), "Backup restaurado.");
  } catch (err) { setMsg($("bkMsg"), "Esse arquivo não é um backup válido do corretor.", true); }
});


/* ---------- interface da sincronização ---------- */
function fillSyncUI() {
  $("syUrl").value = SY.url || ""; 
  $("syOff").hidden = !(SY.url && SY.k);
  $("syLink").hidden = !(SY.url && SY.k);
}
$("syOn").addEventListener("click", () => {
  const u = $("syUrl").value.trim();
  if (!/^https:\/\/script\.google\.com\//.test(u)) { setSyncState("Cole o endereço do app da Web (começa com https://script.google.com/).", "err"); return; }
  SY = { url: u, k: SYNC_PADRAO.k }; saveSY(); fillSyncUI(); syncNow();
});
$("syOff").addEventListener("click", () => { SY = {}; saveSY(); fillSyncUI(); setSyncState("Sincronização desligada neste aparelho. As notas continuam salvas aqui.", ""); });
$("syLink").addEventListener("click", async () => {
  const link = `${location.origin}${location.pathname}?s=${encodeURIComponent(SY.url)}`;
  try { await navigator.clipboard.writeText(link); setSyncState("Link copiado. Mande no grupo: quem abrir já fica conectado.", "ok"); }
  catch (e) { prompt("Copie este link e mande no grupo:", link); }
});

/* ---------- início ---------- */
fillSelects(); fillTurmaEditor(); fillProvaEditor(); renderTable(); show(); fillSyncUI(); syncNow();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
window.__omr = { syncNow, mergeRemote, persist, delRes, readSheet, interpret, score, toGray, processItem, addFiles, BUBBLES, get cur() { return cur; }, get S() { return S; } };
})();
