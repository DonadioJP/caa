/**
 * GERA O SCRIPT QUE CRIA AS COLEÇÕES DO ZOTERO a partir da taxonomia.
 *
 *   node scripts/gerar-colecoes-zotero.mjs
 *
 * Escreve pesquisa/zotero-criar-colecoes.js. O JP cola esse arquivo no Zotero:
 * Ferramentas → Desenvolvedor → Run JavaScript, com "Run as async function"
 * marcado. Estrutura: CAA > seções do site > uma pasta por guia planejado.
 * Pastas que já existem são mantidas: pode rodar de novo quando a taxonomia crescer.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { taxonomia } from '../src/data/taxonomia.ts';

/** Só as seções que têm guias, com os títulos como nome das pastas. */
const ramo = (no) => {
  const filhos = [
    ...(no.filhos ?? []).map(ramo).filter((r) => r.filhos.length),
    ...(no.planejados ?? []).map(([, titulo]) => ({ nome: titulo, filhos: [] })),
  ];
  return { nome: no.nome, filhos };
};
const arvore = { nome: 'CAA', filhos: taxonomia.map(ramo).filter((r) => r.filhos.length) };

const script = `// Gerado por scripts/gerar-colecoes-zotero.mjs. Só cria coleções; não mexe em itens.
const arvore = ${JSON.stringify(arvore, null, 1)};
const biblioteca = Zotero.Libraries.userLibraryID;
let criadas = 0, existentes = 0;
async function garantir(no, pai) {
  const irmas = pai ? pai.getChildCollections(false) : Zotero.Collections.getByLibrary(biblioteca);
  let colecao = irmas.find((c) => c.name === no.nome);
  if (colecao) {
    existentes++;
  } else {
    colecao = new Zotero.Collection();
    colecao.libraryID = biblioteca;
    colecao.name = no.nome;
    if (pai) colecao.parentID = pai.id;
    await colecao.saveTx();
    criadas++;
  }
  for (const filho of no.filhos) await garantir(filho, colecao);
}
await garantir(arvore, null);
return \`Coleções criadas: \${criadas}. Já existiam: \${existentes}.\`;
`;

await mkdir(new URL('../pesquisa/', import.meta.url), { recursive: true });
await writeFile(new URL('../pesquisa/zotero-criar-colecoes.js', import.meta.url), script);
console.log('pesquisa/zotero-criar-colecoes.js');
