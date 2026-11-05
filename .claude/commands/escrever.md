---
description: Etapa 2 de um guia — texto, página do site, resumo em PDF e aula, todos verificados, até a 2ª checagem do JP
argument-hint: <nome ou slug do guia>
---

Vamos produzir o guia: **$ARGUMENTS**

Identifique o caminho completo do guia em `src/data/taxonomia.ts`, como em /pesquisar. Confirme que `pesquisa/<caminho>/dossie.md` está com status `aprovado pelo JP`. Se não estiver, pare e diga ao JP para terminar /pesquisar.

Rode as etapas em ordem. Depois de cada verificação com FALHA, devolva a lista de falhas ao agente da etapa para corrigir e verifique de novo — no máximo 2 rodadas. Se ainda falhar, pare e mostre os problemas ao JP.

1. **redator** → `pesquisa/<caminho>/guia-completo.md`.
2. **editor** → `src/content/guias/<caminho>/guia.mdx` (com `rascunho: true`).
3. **verificador**, etapa `guia`.
4. Em paralelo: **resumo-pdf** e **aulas**.
5. **verificador**, etapa `materiais`.
6. Rode `npm run check` e `npm run build`. Corrija só erros técnicos.

## Checagem 2 do JP

Mostre ao JP:
- o endereço local da página (`npm run dev`, em `http://localhost:4321/<caminho>/`) e da aula;
- o caminho do PDF;
- número de palavras, selo de evidência, número de fontes;
- o que o editor cortou de mais importante;
- seções sem evidência suficiente, se houver.

Peça que ele confira no celular (largura estreita) e no computador, e responda **"aprovado"** ou diga o que mudar. Mudanças de conteúdo voltam ao agente certo (redator para texto, editor para forma) e passam de novo pelo verificador. Quando ele aprovar, diga que o próximo passo é `/publicar $ARGUMENTS`.
