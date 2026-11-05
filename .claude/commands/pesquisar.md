---
description: Etapa 1 de um guia — pesquisa científica e dossiê de evidências, até a 1ª checagem do JP
argument-hint: <nome ou slug do guia>
---

Vamos fazer a pesquisa do guia: **$ARGUMENTS**

## 1. Identifique o guia

- Procure o guia em `src/data/taxonomia.ts` (campo `planejados` das seções) pelo slug ou pelo título.
- Defina o **caminho completo** (ex.: `producao/bovinocultura-leite/bezerras/colostro`). Em todas as skills, `<guia>` e `<caminho>` significam esse caminho completo, e a pasta de trabalho é `pesquisa/<caminho>/`.
- Se houver mais de um guia com esse nome, ou nenhum, pergunte ao JP antes de seguir.

## 2. Veja em que ponto está

- Sem `pesquisa/<caminho>/busca.md` completo → rode a **Fase A**.
- Com `pedidos.md` e o JP dizendo que adicionou os PDFs → rode a **Fase B**.
- Com dossiê já `verificado` → apenas mostre o resumo e lembre o JP de revisar.

## 3. Fase A — busca

Chame o agente **pesquisador** (fase A) com o caminho e o título. Ao terminar, mostre ao JP:
- quantas fontes foram encontradas, triadas e mantidas;
- a lista de `pedidos.md`, curta e legível (autor, ano, título, revista), para ele adicionar os PDFs à subcoleção do guia no Zotero ou salvar em `pesquisa/<caminho>/pdfs/<chave>.pdf`.

Pare aqui e espere o JP responder "pronto".

## 4. Fase B — dossiê e verificação

1. Chame o **pesquisador** (fase B).
2. Chame o **verificador** na etapa `dossie`.
3. Se FALHA, passe a lista de falhas ao pesquisador para corrigir e verifique de novo. No máximo 2 rodadas; se ainda falhar, pare e mostre os problemas ao JP.

## 5. Checagem 1 do JP

Quando o dossiê estiver `verificado`, mostre ao JP um resumo para revisão:
- pergunta do guia e número de fontes por tipo;
- lista das fontes (autor, ano, tipo, contexto);
- as afirmações agrupadas por seção do guia, uma linha cada, com o nível;
- conflitos e lacunas;
- o selo sugerido para o guia.

Peça que ele responda **"aprovado"** ou diga o que mudar. Só quando ele aprovar, mude o status do dossiê para `aprovado pelo JP` (registre a data e as observações dele no topo do dossiê) e diga que o próximo passo é `/escrever $ARGUMENTS`.
