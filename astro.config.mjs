// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypeCitation from 'rehype-citation';
import { fileURLToPath } from 'node:url';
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

export default defineConfig({
  // Endereço e prefixo vêm do ambiente na publicação (.github/workflows/publicar.yml).
  // Localmente o site fica na raiz.
  site: process.env.CAA_SITE ?? 'https://donadiojp.github.io',
  base: process.env.CAA_BASE ?? '/',
  trailingSlash: 'always',
  integrations: [mdx()],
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
