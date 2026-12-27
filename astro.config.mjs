// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypeCitation from 'rehype-citation';
import { fileURLToPath } from 'node:url';
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import rehypeExtrairReferencias from './src/lib/rehype-extrair-referencias.mjs';
import { rehypeRegistrarCitacoes, rehypeTirarRegistro } from './src/lib/rehype-registrar-citacoes.mjs';

const raiz = fileURLToPath(new URL('.', import.meta.url));

const citacoes = {
  path: raiz,
  bibliography: 'bibliografia/biblioteca.bib',
  csl: 'bibliografia/apa.csl',
  lang: 'bibliografia/locales-pt-BR.xml',
  linkCitations: true,
};

// O servidor local não entrega direito os arquivos das ferramentas (shinylive): recusa os
// que não têm extensão e descompacta os .gz antes da hora. Aqui eles saem do disco como
// estão, igual ao site publicado. Só vale para `npm run dev`;
// no `npm run preview` as ferramentas não abrem.
const servirFerramentas = (/** @type {any} */ servidor) => {
  const base = resolve(raiz, 'public/ferramentas');
  const entregar = (/** @type {any} */ req, /** @type {any} */ res, /** @type {() => void} */ proximo) => {
    const caminho = decodeURIComponent((req.url ?? '').split('?')[0]).match(/\/ferramentas\/(.+)$/)?.[1];
    const arquivo = caminho && resolve(base, caminho);
    if (!arquivo || !arquivo.startsWith(base + sep) || !statSync(arquivo, { throwIfNoEntry: false })?.isFile()) return proximo();
    const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml' };
    res.setHeader('Content-Type', tipos[/** @type {keyof typeof tipos} */ (extname(arquivo))] ?? 'application/octet-stream');
    res.setHeader('Content-Length', statSync(arquivo).size);
    createReadStream(arquivo).pipe(res);
  };
  // Na frente de tudo, inclusive da regra da barra no fim do endereço do Astro
  return () => { servidor.middlewares.stack.unshift({ route: '', handle: entregar }); };
};

export default defineConfig({
  // Endereço e prefixo vêm do ambiente na publicação (.github/workflows/publicar.yml).
  // Localmente o site fica na raiz.
  site: process.env.CAA_SITE ?? 'https://donadiojp.github.io',
  base: process.env.CAA_BASE ?? '/',
  trailingSlash: 'always',
  integrations: [mdx()],
  vite: {
    plugins: [{ name: 'servir-ferramentas', enforce: 'post', configureServer: servirFerramentas }],
  },
  markdown: {
    processor: unified({
      rehypePlugins: [
        // Registra todos os trabalhos citados antes da primeira citação, para que
        // trabalhos do mesmo autor e ano saiam distintos desde o começo (2016a, 2016b)
        [rehypeRegistrarCitacoes, citacoes],
        // Citações no estilo Pandoc/Quarto: [@godden2008] ou @godden2008
        [rehypeCitation, citacoes],
        rehypeTirarRegistro,
        // Move a lista de referências para o fim da página do guia
        rehypeExtrairReferencias,
      ],
    }),
  },
});
