/**
 * LISTA DE GUIAS — atualiza guias.csv: um guia por linha, com descrição e situação.
 *
 *   npm run guias
 *
 * Os guias vêm da taxonomia e a situação, dos arquivos do projeto. A coluna Descrição
 * e qualquer coluna que o JP acrescentar são dele: o script as mantém.
 */
import { existsSync, writeFileSync } from 'node:fs';
import { taxonomia } from '../src/data/taxonomia.ts';
import { escreverCsv, lerCsv, lerTexto } from './csv.mjs';

const ARQUIVO = 'guias.csv';
const COLUNAS = ['Seção', 'Guia', 'Descrição', 'Situação', 'Aula', 'Vídeo', 'Endereço'];

/** Da situação mais adiantada para a menos adiantada. */
function situacao(id) {
  const guia = `src/content/guias/${id}/guia.mdx`;
  const pasta = `pesquisa/${id}`;
  if (existsSync(guia)) {
    const texto = lerTexto(guia);
    if (!/^rascunho:\s*true\s*$/m.test(texto)) return 'publicado';
    if (/\[(texto|a escrever|exemplo)[^\]]*\]/i.test(texto)) return 'só modelo';
    const aprovacao = `${pasta}/aprovacao.md`;
    return existsSync(aprovacao) && /^aprovado pelo JP\b/im.test(lerTexto(aprovacao)) ? 'aprovado' : 'rascunho';
  }
  if (existsSync(`${pasta}/achados.csv`) && lerCsv(lerTexto(`${pasta}/achados.csv`)).linhas.length) return 'achados';
  const esquema = `${pasta}/esquema.md`;
  if (existsSync(esquema) && lerTexto(esquema) !== lerTexto('documentos/modelo-de-esquema.md')) return 'esquema';
  return 'planejado';
}

function video(id) {
  const guia = `src/content/guias/${id}/guia.mdx`;
  const status = existsSync(guia) && lerTexto(guia).match(/^video:\s*\n(?:[ ].*\n)*?\s+status:\s*(\w+)/m)?.[1];
  return status === 'gravado' || status === 'publicado' ? status : '';
}

const antigas = existsSync(ARQUIVO) ? lerCsv(lerTexto(ARQUIVO)) : { colunas: [], linhas: [] };
const porEndereco = new Map(antigas.linhas.map((l) => [l['Endereço'], l]));
const extras = antigas.colunas.filter((c) => c && !COLUNAS.includes(c));

const linhas = [];
const percorrer = (nos, caminho, nomes) => {
  for (const no of nos) {
    const aqui = [...caminho, no.slug], secao = [...nomes, no.nome];
    for (const [slug, titulo] of no.planejados ?? []) {
      const id = [...aqui, slug].join('/');
      linhas.push({
        ...porEndereco.get(id),
        'Seção': secao.join(' > '), Guia: titulo, 'Descrição': porEndereco.get(id)?.['Descrição'] ?? '',
        'Situação': situacao(id), Aula: existsSync(`src/content/guias/${id}/aula.md`) ? 'sim' : '', 'Vídeo': video(id), 'Endereço': id,
      });
    }
    percorrer(no.filhos ?? [], aqui, secao);
  }
};
percorrer(taxonomia, [], []);

for (const l of antigas.linhas) if (!linhas.some((n) => n['Endereço'] === l['Endereço'])) console.warn(`Saiu da taxonomia e da lista: ${l['Endereço']} (${l.Guia})`);

try { writeFileSync(ARQUIVO, escreverCsv([...COLUNAS, ...extras], linhas, ',')); }
catch (e) {
  if (e.code !== 'EBUSY' && e.code !== 'EPERM') throw e;
  console.error(`Feche ${ARQUIVO} no Excel e rode de novo.`);
  process.exit(1);
}
const conta = {};
for (const l of linhas) conta[l['Situação']] = (conta[l['Situação']] ?? 0) + 1;
console.log(`${ARQUIVO}: ${linhas.length} guias (${Object.entries(conta).map(([s, n]) => `${n} ${s}`).join(', ')})`);
