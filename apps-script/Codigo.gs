/**
 * Corretor de Provas – servidor da planilha (Google Apps Script)
 *
 * Como usar (uma vez só):
 *  1. Na planilha: Extensões > Apps Script. Apague o que estiver lá e cole este arquivo.
 *  2. Troque a SENHA abaixo por uma senha da equipe (qualquer texto, sem espaços).
 *  3. Clique em Implantar > Nova implantação > tipo "App da Web".
 *       Executar como: Eu     |     Quem pode acessar: Qualquer pessoa
 *  4. Autorize quando o Google pedir e copie a "URL do app da Web".
 *
 * A planilha ganha duas abas: "Notas" (para ler e imprimir) e "dados" (uso do app; não mexa).
 */
const SENHA = "TROQUE-ESTA-SENHA";

const ABA_DADOS = "dados";
const ABA_NOTAS = "Notas";
const COLS = ["chave", "atualizado", "apagado", "prova", "turma", "numero", "respostas", "manual", "extras", "turmaNome", "provaNome", "aluno", "media", "detalhe"];

function saida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function abaDados_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(ABA_DADOS);
  if (!sh) {
    sh = ss.insertSheet(ABA_DADOS);
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight("bold");
    sh.getRange(1, 1, sh.getMaxRows(), COLS.length).setNumberFormat("@"); // tudo como texto
    sh.setFrozenRows(1);
  }
  return sh;
}

function lerTudo_() {
  const sh = abaDados_();
  const n = sh.getLastRow();
  if (n < 2) return [];
  const vals = sh.getRange(2, 1, n - 1, COLS.length).getValues();
  return vals.filter(r => r[0] !== "").map(r => {
    const o = {};
    COLS.forEach((c, i) => { o[c] = r[i] === null ? "" : String(r[i]); });
    o.numero = Number(o.numero);
    return o;
  });
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== SENHA) return saida_({ erro: "senha" });
  return saida_({ ok: true, itens: lerTudo_() });
}

function doPost(e) {
  let corpo;
  try { corpo = JSON.parse(e.postData.contents); } catch (err) { return saida_({ erro: "formato" }); }
  if (!corpo || corpo.k !== SENHA) return saida_({ erro: "senha" });
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const sh = abaDados_();
    const atuais = lerTudo_();
    const linha = {};
    atuais.forEach((o, i) => { linha[o.chave] = { i: i + 2, atualizado: o.atualizado }; });
    let mudou = false, proxima = atuais.length + 2;
    (corpo.itens || []).forEach(it => {
      if (!it || !it.chave) return;
      const ex = linha[it.chave];
      if (ex && String(ex.atualizado) >= String(it.atualizado)) return; // vale o mais recente
      const vals = [COLS.map(c => (it[c] === undefined || it[c] === null) ? "" : String(it[c]))];
      const alvo = ex ? ex.i : proxima++;
      sh.getRange(alvo, 1, 1, COLS.length).setNumberFormat("@").setValues(vals);
      if (!ex) linha[it.chave] = { i: alvo, atualizado: it.atualizado };
      mudou = true;
    });
    if (mudou) atualizarNotas_();
    return saida_({ ok: true, itens: lerTudo_() });
  } finally {
    lock.releaseLock();
  }
}

function atualizarNotas_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(ABA_NOTAS);
  if (!sh) { sh = ss.insertSheet(ABA_NOTAS, 0); }
  const fuso = Session.getScriptTimeZone();
  const lista = lerTudo_().filter(o => o.apagado !== "1").sort((a, b) =>
    (a.turmaNome + "|" + a.provaNome).localeCompare(b.turmaNome + "|" + b.provaNome) || a.numero - b.numero);
  const cab = ["Turma", "Prova", "Nº", "Estudante", "Média", "Notas por componente", "Atualizado em"];
  const linhas = lista.map(o => [o.turmaNome, o.provaNome, o.numero, o.aluno, Number(String(o.media).replace(",", ".")) || 0, o.detalhe,
    Utilities.formatDate(new Date(o.atualizado), fuso, "dd/MM/yyyy HH:mm")]);
  sh.clearContents();
  sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight("bold").setBackground("#e8eef6");
  if (linhas.length) sh.getRange(2, 1, linhas.length, cab.length).setValues(linhas);
  sh.setFrozenRows(1);
}
