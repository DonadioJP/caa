/**
 * GERA OS RESUMOS EM PDF — roda depois do `astro build` (veja "build" no package.json).
 *
 * Para cada página dist/resumos/<guia>/index.html, abre no Chromium (Playwright)
 * e salva dist/resumos/<guia>.pdf, A4, uma página.
 * Serve o dist/ num servidor local simples, para os caminhos /caa/_astro/...
 * funcionarem como no site publicado.
 *
 * Para quando a página passa de uma folha. O tamanho do arquivo não tem limite:
 * só é mostrado no registro do build.
 */
import { writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { chromium } from 'playwright';
import { DIST, servirDist, pastasComPagina } from './servidor-dist.mjs';

const { endereco, fechar } = await servirDist();

const pastas = await pastasComPagina(join(DIST, 'resumos'));
const navegador = await chromium.launch();
const pagina = await navegador.newPage();
await pagina.emulateMedia({ media: 'print', colorScheme: 'light' });
const erros = [];

for (const pasta of pastas) {
  const id = relative(join(DIST, 'resumos'), pasta).split(sep).join('/');
  await pagina.goto(`${endereco}/resumos/${id}/`, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);

  // A .folha tem altura fixa de A4: se o conteúdo for maior, não cabe em uma página
  const transborda = await pagina.evaluate(() => {
    const f = document.querySelector('.folha');
    return f ? f.scrollHeight - f.clientHeight : 0;
  });
  if (transborda > 1) {
    erros.push(`${id}: o resumo passou de uma página (sobram ${transborda}px). Encurte a mensagem, os pontos do "Em 1 minuto" ou o diagrama.`);
    continue;
  }

  const destino = `${pasta}.pdf`;
  await writeFile(destino, await pagina.pdf({ preferCSSPageSize: true, printBackground: true }));
  const kb = Math.round((await stat(destino)).size / 1024);
  console.log(`[resumos] ${id}.pdf (${kb} KB)`);
}

await navegador.close();
fechar();

if (erros.length) {
  console.error(`\n[resumos] Não foi possível gerar ${erros.length} resumo(s):\n- ${erros.join('\n- ')}`);
  process.exit(1);
}
