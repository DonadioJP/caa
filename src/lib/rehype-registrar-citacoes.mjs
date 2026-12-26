/**
 * Faz o rehype-citation conhecer, desde a primeira citação, todos os
 * trabalhos que a página cita.
 *
 * Quando a página cita dois trabalhos que o APA precisa separar (mesmo
 * primeiro autor e mesmo ano), ele acrescenta nomes de autores
 * (Genest-Richard, Halde, et al., 2025) ou uma letra depois do ano
 * (Phocas et al., 2016a). O rehype-citation monta as citações na ordem do
 * texto e não volta às anteriores, então as que vinham antes do segundo
 * trabalho saíam sem a distinção. A lista de referências já saía certa.
 *
 * Por isso são dois passos:
 *   - rehypeRegistrarCitacoes, antes do rehype-citation: põe no começo da
 *     página um parágrafo com uma citação de todos os trabalhos citados,
 *     para que eles sejam registrados primeiro;
 *   - rehypeTirarRegistro, depois do rehype-citation: tira esse parágrafo.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { visit, SKIP } from 'unist-util-visit';

const MARCA = 'registroDeCitacoes';

/** Chave citada no texto: [@chave], [@a; @b] ou @chave. */
const CHAVE_CITADA = /(?<![\w.])@([\w:.#$%&+?<>~/-]+[\w])/g;

/** Chaves do arquivo .bib. */
function chavesDoBib(caminho) {
  const texto = readFileSync(caminho, 'utf8');
  return new Set([...texto.matchAll(/^@\w+\s*\{\s*([^,\s]+)\s*,/gm)].map((m) => m[1]));
}

/**
 * Antes do rehype-citation.
 * @param {{ path: string, bibliography: string }} opcoes os mesmos do rehype-citation
 */
export function rehypeRegistrarCitacoes(opcoes) {
  const doBib = chavesDoBib(join(opcoes.path, opcoes.bibliography));
  return (tree) => {
    const citadas = new Set();
    visit(tree, 'text', (node, _index, parent) => {
      // código não tem citações
      if (parent?.type === 'element' && (parent.tagName === 'code' || parent.tagName === 'pre')) return;
      for (const m of node.value.matchAll(CHAVE_CITADA)) {
        if (doBib.has(m[1])) citadas.add(m[1]);
      }
    });
    if (citadas.size < 2) return;
    // Uma citação por trabalho: uma citação única com todos quebra o
    // rehype-citation quando há vários trabalhos do mesmo autor
    tree.children.unshift({
      type: 'element',
      tagName: 'p',
      properties: { [MARCA]: true },
      children: [{ type: 'text', value: [...citadas].map((c) => `[@${c}]`).join(' ') }],
    });
  };
}

/** Depois do rehype-citation. */
export function rehypeTirarRegistro() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!node.properties?.[MARCA] || !parent || index === undefined) return;
      parent.children.splice(index, 1);
      return [SKIP, index];
    });
  };
}
