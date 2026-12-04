---
description: Escreve o guia a partir do esquema aprovado pelo JP e dos artigos dele
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

Escreva o guia você mesmo, nesta conversa, sem agentes de redação.

1. Ache o caminho em `src/data/taxonomia.ts`. Leia `pesquisa/<caminho>/esquema.md` e as skills planilha-de-achados, modelo-de-guia, escrita-caa e graduacao-de-evidencias. Pare se o JP ainda não aprovou o esquema nesta conversa ou no próprio arquivo.
2. **Achados (interno).** Se `achados.csv` estiver vazio, chame o agente **extrator** uma vez. Ele lê só os artigos do guia e anota, por parte do esquema, cada achado com página e citação exata. A planilha é a sua base de trabalho; o JP não precisa marcá-la.
3. Rode `node scripts/achados.mjs conferir <caminho>`. Corrija os erros da planilha antes de escrever.
4. Se `guia.mdx` já existir com texto real, pergunte antes de substituir.
5. Escreva `src/content/guias/<caminho>/guia.mdx` com `rascunho: true`, na ordem do esquema. Toda afirmação factual vem de um achado marcado "sim", com a marca `{/* A07 */}`; as citações `[@chave]` seguem a skill escrita-caa (sem citação direta, uma por parágrafo para a mesma fonte, não em toda frase), e todo parágrafo tem introdução, desenvolvimento e conclusão. Parte do esquema sem achado: não invente; avise o JP. Conflito entre artigos: mostre os dois lados no texto.
6. Rode `node scripts/achados.mjs conferir <caminho>`, `npm run check` e `npm run build`. Corrija os erros e veja cada aviso.
7. Chame o agente **conferente** uma vez. Corrija cada erro de conteúdo com a menor mudança possível, uma vez só, e rode o passo 6 de novo. **Não chame o conferente outra vez.** O que sobrar vai para o JP.
8. Rode `npm run guias` e mostre ao JP:
   - o endereço em `npm run dev`: `http://localhost:4321/<caminho>/`, e o resumo, `http://localhost:4321/resumos/<caminho>/`;
   - palavras, selo, número de referências, partes sem achado;
   - erros corrigidos e o que ele precisa decidir.

Peça que ele leia e edite `guia.mdx` direto (mantendo as marcas `{/* A07 */}`) ou peça as mudanças no chat. Repita até ele aprovar. Quando aprovar, ele escreve "Aprovado pelo JP" e a data em `pesquisa/<caminho>/aprovacao.md`. O próximo passo é `/publicar $ARGUMENTS`.

Mudança pedida pelo JP que traga fato novo: só com achado de um artigo do guia. Se não houver, diga isso a ele.
