/**
 * PLANILHA DE ACHADOS — liga os artigos escolhidos pelo JP ao texto do guia.
 *
 *   node scripts/achados.mjs novo <caminho>       cria pesquisa/<caminho>/ com o esquema e a planilha vazia
 *   node scripts/achados.mjs conferir <caminho>   confere a planilha e, se já existir, o guia.mdx
 *   node scripts/achados.mjs publicar <caminho>   grava a versão pública ao lado do guia.mdx
 *
 * <caminho> é o do guia: producao/bovinocultura-leite/bezerras/colostro
 *
 * A planilha de trabalho (pesquisa/, privada) é um CSV com vírgula, que abre direto no
 * Excel do JP. A pública usa ponto e vírgula, o padrão do Excel no Brasil, e leva só as
 * linhas marcadas "sim", sem a citação exata (texto dos artigos) nem as observações do JP.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const COLUNAS = ['id', 'usar', 'secao', 'chave', 'referencia', 'doi', 'achado', 'contexto', 'tipo_de_estudo', 'limites', 'nivel', 'pagina', 'citacao', 'observacao_jp'];
const PUBLICAS = ['id', 'secao', 'referencia', 'doi', 'achado', 'contexto', 'tipo_de_estudo', 'limites', 'nivel', 'pagina'];
const OBRIGATORIAS = ['id', 'secao', 'chave', 'referencia', 'achado', 'contexto', 'tipo_de_estudo', 'nivel', 'pagina', 'citacao'];

const sair = (mensagem) => { console.error(mensagem); process.exit(1); };

/** Lê texto em UTF-8; se o Excel tiver salvo em ANSI, lê como Windows-1252. */
function lerTexto(arquivo) {
  const bytes = readFileSync(arquivo);
  let texto;
  try { texto = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { texto = new TextDecoder('windows-1252').decode(bytes); }
  return texto.replace(/\r\n/g, '\n');
}

/** CSV com aspas; o separador (vírgula, ponto e vírgula ou tabulação) vem do cabeçalho. */
function lerCsv(texto) {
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

const escreverCsv = (colunas, linhas, sep) => {
  const celula = (v = '') => (/["\n,;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  return '﻿' + [colunas, ...linhas.map((l) => colunas.map((c) => l[c]))].map((l) => l.map(celula).join(sep)).join('\r\n') + '\r\n';
};

/** Normaliza para comparar com o texto do PDF: ligaduras, hifens, traços, aspas e espaços. */
const normalizar = (t) => t.normalize('NFKC').replace(/­/g, '')
  .replace(/[‐-―−]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
  .replace(/[\s-]+/g, '').toLowerCase();

const [comando, caminhoBruto] = process.argv.slice(2);
const caminho = caminhoBruto?.replace(/^\/|\/$/g, '');
if (!caminho || !['novo', 'conferir', 'publicar'].includes(comando)) sair('Uso: node scripts/achados.mjs novo | conferir | publicar <caminho do guia>');

const pasta = `pesquisa/${caminho}`;
const planilha = `${pasta}/achados.csv`;
const guia = `src/content/guias/${caminho}/guia.mdx`;

if (comando === 'novo') {
  mkdirSync(`${pasta}/textos`, { recursive: true });
  if (existsSync(`${pasta}/esquema.md`)) console.log(`Já existe: ${pasta}/esquema.md`);
  else { copyFileSync('modelos/esquema.md', `${pasta}/esquema.md`); console.log(`Criado: ${pasta}/esquema.md`); }
  if (existsSync(planilha)) console.log(`Já existe: ${planilha}`);
  else { writeFileSync(planilha, escreverCsv(COLUNAS, [], ',')); console.log(`Criada: ${planilha}`); }
  process.exit(0);
}

if (!existsSync(planilha)) sair(`Não há ${planilha}. Rode: node scripts/achados.mjs novo ${caminho}`);
const { colunas, linhas } = lerCsv(lerTexto(planilha));
const erros = [], avisos = [];

const faltam = COLUNAS.filter((c) => !colunas.includes(c));
if (faltam.length) sair(`Colunas que faltam em ${planilha}: ${faltam.join(', ')}`);

const marca = (l) => l.usar.toLowerCase().replace('nao', 'não');
const usadas = linhas.filter((l) => marca(l) === 'sim');
const porId = new Map();
const textos = new Map();
for (const l of linhas) {
  const nome = l.id || '(sem id)';
  if (porId.has(l.id)) erros.push(`${nome}: id repetido`);
  porId.set(l.id, l);
  if (!/^A\d{2,3}$/.test(l.id)) erros.push(`${nome}: o id deve ser A01, A02...`);
  if (!['', 'sim', 'talvez', 'não'].includes(marca(l))) erros.push(`${nome}: usar = "${l.usar}" (use sim, talvez ou não)`);
  for (const c of OBRIGATORIAS) if (!l[c]) erros.push(`${nome}: falta ${c}`);
  // "12-15" vira data no Excel; com "p. 12-15" não
  if (l.pagina && !/^p/i.test(l.pagina)) erros.push(`${nome}: escreva a página como "p. 12-15" (está "${l.pagina}")`);
  if (l.chave && !textos.has(l.chave)) {
    const t = `${pasta}/textos/${l.chave}.txt`;
    textos.set(l.chave, existsSync(t) ? normalizar(lerTexto(t)) : null);
  }
  const texto = textos.get(l.chave);
  if (l.chave && texto === null) avisos.push(`${nome}: sem o texto extraído de ${l.chave}; citação não conferida`);
  else if (texto) {
    // Trechos separados por " / " ou [...] são conferidos um a um
    for (const t of l.citacao.split(/\s+\/\s+|\[\.\.\.\]/)) {
      if (normalizar(t) && !texto.includes(normalizar(t))) erros.push(`${nome}: citação não encontrada em ${l.chave}: "${t.trim().slice(0, 60)}"`);
    }
  }
}

if (comando === 'publicar') {
  if (erros.length) sair(`Planilha com erros; rode "conferir":\n- ${erros.join('\n- ')}`);
  if (!usadas.length) sair('Nenhum achado marcado "sim".');
  if (!existsSync(guia)) sair(`Não há ${guia}.`);
  const destino = guia.replace('guia.mdx', 'achados.csv');
  writeFileSync(destino, escreverCsv(PUBLICAS, usadas, ';'));
  console.log(`${destino}: ${usadas.length} achados`);
  process.exit(0);
}

if (existsSync(guia)) {
  const mdx = lerTexto(guia);
  const bib = new Set([...lerTexto('bibliografia/biblioteca.bib').matchAll(/^@\w+\{([^,\s]+),/gm)].map((m) => m[1]));
  const [, frontmatter = '', corpo = mdx] = mdx.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const citadas = new Set([...corpo.matchAll(/\[[^\]]*@[^\]]*\]/g)].flatMap((c) => [...c[0].matchAll(/@([\w:-]+)/g)].map((m) => m[1])));
  for (const c of citadas) {
    if (!bib.has(c)) erros.push(`guia: a chave @${c} não está em biblioteca.bib`);
    if (!usadas.some((l) => l.chave === c)) erros.push(`guia: @${c} não tem achado marcado "sim"`);
    if (!new RegExp(`^ +['"]?${c}['"]?:`, 'm').test(frontmatter)) erros.push(`guia: falta o achado principal de ${c} no frontmatter`);
  }
  const marcas = [...corpo.matchAll(/\{\/\*\s*(A\d{2,3}(?:\s*,\s*A\d{2,3})*)\s*\*\/\}/g)];
  if (!marcas.length) erros.push('guia: nenhuma marca {/* A01 */} no corpo');
  const usadosNoTexto = new Set();
  // O trecho de cada marca vai da marca anterior (ou do começo do parágrafo) até ela
  let fim = 0;
  for (const m of marcas) {
    const trecho = corpo.slice(Math.max(fim, corpo.lastIndexOf('\n\n', m.index)), m.index);
    fim = m.index + m[0].length;
    const ids = m[1].split(/\s*,\s*/);
    let fonte = '';
    for (const id of ids) {
      usadosNoTexto.add(id);
      const l = porId.get(id);
      if (!l) { erros.push(`guia: ${id} não está na planilha`); continue; }
      if (marca(l) !== 'sim') erros.push(`guia: ${id} não está marcado "sim" (${l.usar || 'vazio'})`);
      fonte += ` ${l.achado} ${l.contexto} ${l.limites} ${l.referencia}`;
    }
    const limpo = trecho.replace(/\[[^\]]*@[^\]]*\]/g, '').replace(/^\s*\d+\.\s/gm, '').replace(/<[^>]*>/g, '');
    const numeros = (t) => new Set(t.match(/\d+(?:[.,]\d+)*/g) ?? []);
    const daFonte = numeros(fonte);
    for (const n of numeros(limpo)) if (!daFonte.has(n)) avisos.push(`guia: o número ${n} não aparece em ${ids.join(', ')}`);
  }
  for (const l of usadas) if (!usadosNoTexto.has(l.id)) avisos.push(`${l.id}: marcado "sim", mas não está no guia`);
}

const conta = (v) => linhas.filter((l) => marca(l) === v).length;
console.log(`${linhas.length} achados: ${conta('sim')} sim, ${conta('talvez')} talvez, ${conta('não')} não, ${conta('')} sem marca`);
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n- ${avisos.join('\n- ')}`);
if (erros.length) sair(`\nErros (${erros.length}):\n- ${erros.join('\n- ')}`);
console.log('\nSem erros.');
