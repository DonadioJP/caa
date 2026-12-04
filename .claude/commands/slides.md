---
description: Monta os slides (até 50) de um guia aprovado
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

1. Ache o caminho em `src/data/taxonomia.ts`. Pare se `pesquisa/<caminho>/aprovacao.md` não tiver "Aprovado pelo JP".
2. Se `aula.md` já existir, pergunte antes de substituir.
3. Chame o agente **aulas** uma vez.
4. Rode `npm run check` e `npm run build`.
5. Chame o agente **conferente** uma vez, para os slides. Corrija os erros de conteúdo uma vez.
6. Mostre ao JP o endereço `http://localhost:4321/aulas/<caminho>/` (`npm run dev`), o número de slides, as figuras criadas e o que ele precisa decidir. Rode `npm run guias`.
