/**
 * Servidor local simples do dist/, para o Playwright abrir as páginas do site
 * final com os mesmos caminhos do site publicado (CAA_BASE).
 * Usado por gerar-resumos.mjs e gerar-slides.mjs.
 */
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
export const BASE = (process.env.CAA_BASE ?? '/').replace(/\/$/, '');

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff',
};

/** Abre o servidor e devolve o endereço base (http://127.0.0.1:<porta><BASE>) e como fechá-lo. */
export async function servirDist() {
  const servidor = createServer(async (req, res) => {
    let caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (BASE && caminho.startsWith(BASE)) caminho = caminho.slice(BASE.length);
    if (caminho.endsWith('/')) caminho += 'index.html';
    try {
      const conteudo = await readFile(join(DIST, caminho));
      res.writeHead(200, { 'content-type': TIPOS[extname(caminho)] ?? 'application/octet-stream' });
      res.end(conteudo);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  return { endereco: `http://127.0.0.1:${servidor.address().port}${BASE}`, fechar: () => servidor.close() };
}

/** Todas as pastas com index.html dentro de uma pasta do dist/ */
export async function pastasComPagina(pasta) {
  const saida = [];
  for (const item of await readdir(pasta, { withFileTypes: true }).catch(() => [])) {
    const caminho = join(pasta, item.name);
    if (item.isDirectory()) saida.push(...(await pastasComPagina(caminho)));
    else if (item.name === 'index.html') saida.push(pasta);
  }
  return saida;
}
