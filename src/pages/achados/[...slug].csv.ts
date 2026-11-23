/**
 * Planilha de achados de cada guia (achados.csv, na pasta do guia), para baixar.
 * O arquivo é gerado por `node scripts/achados.mjs publicar <caminho>`.
 */
import type { APIRoute } from 'astro';
import { guiasPublicos, achadosDoGuia } from '../../lib/conteudo';

export async function getStaticPaths() {
  return (await guiasPublicos())
    .map((g) => ({ params: { slug: g.id }, props: { csv: achadosDoGuia(g.id) } }))
    .filter((r) => r.props.csv);
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
