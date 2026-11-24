---
description: Publica o guia aprovado pelo JP
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

1. Ache o caminho completo em `src/data/taxonomia.ts`.
2. Pare se `pesquisa/<caminho>/aprovacao.md` não tiver a linha "Aprovado pelo JP". Só ele a escreve.
3. Rode `node scripts/achados.mjs conferir <caminho>`: o JP pode ter editado o texto. Mostre erros ou números novos antes de seguir.
4. Pare se a pasta do guia ainda tiver conteúdo de exemplo (`aula.md`, `caderno.md`, `video`, figuras) e pergunte ao JP.
5. Rode `node scripts/achados.mjs publicar <caminho>` (planilha pública).
6. No `guia.mdx`, tire `rascunho: true` e confira a data de `publicado` (hoje).
7. Rode `npm run guias`, `npm run check` e `npm run build`. Confira que o PDF do resumo saiu.
8. Commit só com os arquivos do guia, `guias.csv` e da bibliografia, se mudou. Mensagem: `Publica o guia <título>`. Nunca inclua `pesquisa/` ou `videos/`.
9. Pergunte ao JP antes do `git push`, que publica o site. Depois do push, confira a página, a planilha e o QR code no endereço público.
