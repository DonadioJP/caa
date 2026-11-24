---
description: Monta a página do guia com os achados marcados "sim", na ordem do esquema do JP
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

Escreva você mesmo, nesta conversa, sem agentes de redação.

1. Ache o caminho em `src/data/taxonomia.ts`. Leia `pesquisa/<caminho>/esquema.md` e `achados.csv`, e as skills planilha-de-achados, modelo-de-guia, escrita-caa e graduacao-de-evidencias. Pare se não houver achado "sim" ou se o selo não estiver decidido. "Talvez" não entra.
2. Rode `node scripts/achados.mjs conferir <caminho>`. Erros na planilha: mostre ao JP e pare.
3. Se `guia.mdx` já existir com texto real, pergunte antes de substituir.
4. Escreva `src/content/guias/<caminho>/guia.mdx` com `rascunho: true`, na ordem do esquema, seguindo as decisões de `observacao_jp`. Seção sem achado "sim": não invente; avise o JP.
5. Rode `node scripts/achados.mjs conferir <caminho>`, `npm run check` e `npm run build`. Corrija os erros e veja cada aviso.
6. Chame o agente **conferente** uma vez. Corrija cada erro de conteúdo com a menor mudança possível, uma vez só, e rode o passo 5 de novo. **Não chame o conferente outra vez.** O que sobrar vai para o JP.
7. Mostre ao JP:
   - endereços em `npm run dev`: a página, `http://localhost:4321/<caminho>/`, e o resumo, `http://localhost:4321/resumos/<caminho>/`;
   - palavras, selo, número de fontes, seções sem achado;
   - erros corrigidos, o que ele precisa decidir e as observações.

   Rode `npm run guias` para atualizar a lista.

   Peça que ele edite `guia.mdx` direto, mantendo as marcas `{/* A07 */}`, e, quando estiver bom, escreva "Aprovado pelo JP" e a data em `pesquisa/<caminho>/aprovacao.md`. O próximo passo é `/publicar $ARGUMENTS`.

Aula: só se o JP pedir, com o agente **aulas** e uma leitura do **conferente**.
