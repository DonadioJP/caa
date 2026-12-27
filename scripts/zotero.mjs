/**
 * LEITURA DO ZOTERO DO JP — só leitura, pela API local (Zotero aberto, com
 * "Permitir que outros aplicativos..." marcado em Configurações → Avançado).
 *
 *   node scripts/zotero.mjs colecoes [filtro]    coleções, com caminho e número de itens
 *   node scripts/zotero.mjs itens <pasta>        itens da pasta: chave, ano, título, DOI, PDFs, notas
 *   node scripts/zotero.mjs pdf <chave>          caminho dos PDFs do item (para o pdftotext)
 *   node scripts/zotero.mjs notas <chave>        notas do item, em texto
 *
 * <pasta> é o caminho do guia (producao/bovinocultura-leite/bezerras/colostro)
 * ou o caminho no Zotero (CAA > Fundamentos > O que é agroecologia?).
 * <chave> é a chave de citação (godden2008).
 */
import { fileURLToPath } from 'node:url';
import { taxonomia } from '../src/data/taxonomia.ts';

const API = 'http://127.0.0.1:23119/api/users/0';

async function pedir(caminho) {
  let r;
  try {
    r = await fetch(API + caminho, { headers: { 'Zotero-Allowed-Request': '1' } });
  } catch {
    sair('O Zotero não respondeu. Abra o Zotero e tente de novo.');
  }
  if (r.status === 403) sair('A API local está desligada. No Zotero: Configurações → Avançado → "Permitir que outros aplicativos...".');
  if (!r.ok) sair(`O Zotero respondeu ${r.status} para ${caminho}`);
  return r;
}

function sair(mensagem) {
  console.error(mensagem);
  process.exit(1);
}

/** Todas as páginas de uma listagem da API. */
async function todos(caminho) {
  const saida = [];
  const juntar = caminho.includes('?') ? '&' : '?';
  for (let inicio = 0; ; inicio += 100) {
    const pagina = await (await pedir(`${caminho}${juntar}limit=100&start=${inicio}`)).json();
    saida.push(...pagina);
    if (pagina.length < 100) return saida;
  }
}

/** Mapa do caminho completo ("CAA > Fundamentos") para a coleção. */
async function colecoes() {
  const lista = await todos('/collections');
  const porChave = new Map(lista.map((c) => [c.key, c]));
  const caminho = (c) => {
    const pai = c.data.parentCollection && porChave.get(c.data.parentCollection);
    return (pai ? `${caminho(pai)} > ` : '') + c.data.name;
  };
  return new Map(lista.map((c) => [caminho(c), c]));
}

/** producao/.../colostro → "CAA > Criação de Animais > ... > Colostro: ..." (pela taxonomia). */
function pastaDoGuia(caminhoDoGuia) {
  const partes = caminhoDoGuia.split('/');
  const nomes = ['CAA'];
  let nos = taxonomia;
  let no = null;
  for (const [i, slug] of partes.entries()) {
    const planejado = no?.planejados?.find(([s]) => s === slug);
    if (i === partes.length - 1 && planejado) return [...nomes, planejado[1]].join(' > ');
    no = nos.find((n) => n.slug === slug);
    if (!no) return null;
    nomes.push(no.nome);
    nos = no.filhos ?? [];
  }
  return nomes.join(' > ');
}

async function acharItem(chave) {
  const itens = await todos('/items/top');
  const item = itens.find((i) => i.data.citationKey === chave || i.key === chave);
  if (!item) sair(`Nenhum item com a chave "${chave}" na biblioteca.`);
  return item;
}

/** Filhos do item: caminhos dos PDFs e textos das notas. */
async function anexos(item) {
  const filhos = await todos(`/items/${item.key}/children`);
  const pdfs = [];
  for (const f of filhos) {
    if (f.data.itemType !== 'attachment' || f.data.contentType !== 'application/pdf') continue;
    if (f.data.linkMode === 'linked_url') continue;
    const url = (await (await pedir(`/items/${f.key}/file/view/url`)).text()).trim();
    pdfs.push(fileURLToPath(url));
  }
  const notas = filhos.filter((f) => f.data.itemType === 'note').map((f) => f.data.note);
  return { pdfs, notas };
}

const emTexto = (html) => html
  .replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/g, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  .trim();

const [comando, ...resto] = process.argv.slice(2);
const argumento = resto.join(' ');

if (comando === 'colecoes') {
  for (const [caminho, c] of await colecoes()) {
    if (caminho.toLowerCase().includes(argumento.toLowerCase())) console.log(`${c.meta.numItems}\t${caminho}`);
  }
} else if (comando === 'itens' && argumento) {
  const mapa = await colecoes();
  const pasta = argumento.includes('/') ? pastaDoGuia(argumento) : argumento;
  const colecao = mapa.get(pasta);
  if (!colecao) sair(`Pasta não encontrada no Zotero: ${pasta ?? argumento}`);
  console.log(pasta);
  const itens = await todos(`/collections/${colecao.key}/items/top`);
  if (!itens.length) console.log('(pasta vazia)');
  for (const item of itens) {
    const { pdfs, notas } = await anexos(item);
    const d = item.data;
    console.log(`\n${d.citationKey || item.key} | ${item.meta.creatorSummary ?? 's/ autor'} (${item.meta.parsedDate?.slice(0, 4) ?? 's/ data'}) | ${d.title}`);
    console.log(`  DOI: ${d.DOI || '—'} | notas: ${notas.length}`);
    for (const p of pdfs) console.log(`  PDF: ${p}`);
    if (!pdfs.length) console.log('  PDF: nenhum');
  }
} else if (comando === 'pdf' && argumento) {
  const { pdfs } = await anexos(await acharItem(argumento));
  if (!pdfs.length) sair(`"${argumento}" não tem PDF no Zotero.`);
  pdfs.forEach((p) => console.log(p));
} else if (comando === 'notas' && argumento) {
  const { notas } = await anexos(await acharItem(argumento));
  console.log(notas.length ? notas.map(emTexto).join('\n\n---\n\n') : '(sem notas)');
} else {
  sair('Uso: node scripts/zotero.mjs colecoes [filtro] | itens <pasta> | pdf <chave> | notas <chave>');
}
