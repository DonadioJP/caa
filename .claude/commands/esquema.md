---
description: Propõe o esquema de um guia (títulos e o que cada parte explora) a partir dos artigos do JP
argument-hint: <nome ou slug do guia>
---

Guia: **$ARGUMENTS**

Escreva você mesmo, nesta conversa.

1. Ache o caminho em `src/data/taxonomia.ts`. Se houver mais de um ou nenhum, pergunte ao JP.
2. Rode `node scripts/achados.mjs novo <caminho>` (não apaga nada que já exista).
3. Rode `node scripts/zotero.mjs itens <caminho>` (Zotero aberto). Se a pasta estiver vazia, procure PDFs em `pesquisa/<caminho>/pdfs/`. Se não houver artigos, pare e peça ao JP. Diga quais itens estão sem PDF e quais chaves faltam em `bibliografia/biblioteca.bib`.
4. Extraia o texto de cada PDF para `pesquisa/<caminho>/textos/<chave>.txt` (`pdftotext -layout`). Leia título, resumo, introdução, títulos de seção e conclusões de cada artigo. Não busque outros artigos.
5. Escreva `pesquisa/<caminho>/esquema.md` no formato de `documentos/modelo-de-esquema.md`: a mensagem principal, o selo proposto e, para cada parte, o título e um ou dois parágrafos curtos sobre o que ela explora e quais artigos a sustentam. Curto: o JP lê em poucos minutos.
6. Mostre ao JP o esquema inteiro no chat, mais: artigos que não entraram em nenhuma parte, partes com poucos artigos e conflitos que você já viu entre eles.

Peça que ele diga o que mudar. Ajuste `esquema.md` com as sugestões e mostre de novo só o que mudou. Quando ele aprovar o esquema, o próximo passo é `/montar $ARGUMENTS`.
