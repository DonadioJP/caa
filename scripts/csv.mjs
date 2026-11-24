/** Leitura e escrita de CSV, usadas por achados.mjs e lista-guias.mjs. */
import { readFileSync } from 'node:fs';

/** Lê texto em UTF-8; se o Excel tiver salvo em ANSI, lê como Windows-1252. */
export function lerTexto(arquivo) {
  const bytes = readFileSync(arquivo);
  let texto;
  try { texto = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { texto = new TextDecoder('windows-1252').decode(bytes); }
  return texto.replace(/\r\n/g, '\n');
}

/** CSV com aspas; o separador (vírgula, ponto e vírgula ou tabulação) vem do cabeçalho. */
export function lerCsv(texto) {
  const cabecalho = texto.split('\n', 1)[0];
  const sep = [',', ';', '\t'].sort((a, b) => cabecalho.split(b).length - cabecalho.split(a).length)[0];
  const linhas = [];
  let campo = '', linha = [], aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ''; }
    else if (c === '\n') { linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  const [nomes = [], ...dados] = linhas;
  const colunas = nomes.map((n) => n.trim());
  return {
    colunas,
    linhas: dados.filter((l) => l.some((v) => v.trim()))
      .map((l) => Object.fromEntries(colunas.map((n, i) => [n, (l[i] ?? '').trim()]))),
  };
}

export const escreverCsv = (colunas, linhas, sep) => {
  const celula = (v = '') => (/["\n,;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return '﻿' + [colunas, ...linhas.map((l) => colunas.map((c) => l[c]))].map((l) => l.map(celula).join(sep)).join('\r\n') + '\r\n';
};
