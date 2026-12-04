---
description: Escreve o roteiro em tópicos do vídeo sobre o tema de um guia aprovado (cerca de 15 minutos), sem mencionar o guia
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

Escreva você mesmo, nesta conversa.

1. Ache o caminho em `src/data/taxonomia.ts`. Pare se `pesquisa/<caminho>/aprovacao.md` não tiver "Aprovado pelo JP".
2. Leia a skill roteiro-de-video, o `guia.mdx` e, se existir, o `aula.md`.
3. Se `roteiro.md` já existir, pergunte antes de substituir.
4. Escreva `src/content/guias/<caminho>/roteiro.md`: um vídeo sobre o tema, com exemplos práticos, que nunca menciona o guia. Rode `npm run check`.
5. Mostre ao JP os blocos com as durações, a soma e a lista do que mostrar na tela.
