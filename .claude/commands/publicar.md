---
description: Etapa 3 de um guia — publica o guia aprovado pelo JP
argument-hint: <nome ou slug do guia>
---

Vamos publicar o guia: **$ARGUMENTS**

1. Identifique o caminho completo em `src/data/taxonomia.ts`.
2. Confira, e pare se algo faltar:
   - o JP aprovou o guia nesta conversa (checagem 2);
   - a última seção de `pesquisa/<caminho>/verificacao.md` é `Resultado: APROVADO` e cobre a etapa `materiais`.
3. No `guia.mdx`: tire `rascunho: true` e confira a data de `publicado` (hoje).
4. Rode `npm run check` e `npm run build`.
5. Faça um commit só com os arquivos do guia (`src/content/guias/<caminho>/`) e da bibliografia, se mudou. Mensagem: `Publica o guia <título>`. Nunca inclua nada de `pesquisa/` ou `videos/`.
6. Envie ao repositório remoto (`git push`), se ele estiver configurado.
7. Diga ao JP: o endereço do guia no site, que pode marcar o guia na lista de guias, e que o vídeo pode ser gravado quando ele quiser, com base nas notas do apresentador da aula.
