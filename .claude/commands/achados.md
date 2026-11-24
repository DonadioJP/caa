---
description: Extrai os achados dos artigos escolhidos pelo JP e os organiza pelo esquema do guia
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

1. Ache o caminho completo em `src/data/taxonomia.ts`. Se houver mais de um ou nenhum, pergunte ao JP.
2. Rode `node scripts/achados.mjs novo <caminho>` (não apaga nada que já exista).
3. Se `pesquisa/<caminho>/esquema.md` ainda for o modelo, pare: peça ao JP para preenchê-lo e para pôr os artigos, com PDF, na pasta do guia no Zotero.
4. Rode `node scripts/zotero.mjs itens <caminho>`. Mostre quantos artigos há e quais estão sem PDF. Se nenhum, pare. Se só alguns, siga com os que têm e diga quais ficaram de fora.
5. Chame o agente **extrator** uma vez.
6. Rode `node scripts/achados.mjs conferir <caminho>`.
7. Mostre ao JP: total de achados por seção, seções vazias, conflitos, artigos sem uso e o caminho da planilha. Peça que ele:
   - marque a coluna `usar` (sim, talvez, não) e salve em CSV, com a planilha fechada antes de `/montar`;
   - decida os conflitos na coluna `observacao_jp`;
   - escreva o selo em "Decisões do JP" no esquema.

   Rode `npm run guias` para atualizar a lista.

   O próximo passo é `/montar $ARGUMENTS`. Não escreva o guia agora.
