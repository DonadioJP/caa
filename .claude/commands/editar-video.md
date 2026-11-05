---
description: Edita o vídeo gravado de um guia — cortes, cartelas, figuras e legendas em português
argument-hint: <nome ou slug do guia>
---

Vamos editar o vídeo do guia: **$ARGUMENTS**

1. Identifique o caminho completo em `src/data/taxonomia.ts` e o slug do guia.
2. Confira se existe `videos/brutos/<slug>.mp4`. Se não existir, liste o que há em `videos/brutos/` e pergunte ao JP qual é o arquivo.
3. Chame o agente **editor-video** com o slug e o caminho.
4. Mostre ao JP:
   - duração antes e depois;
   - os cortes duvidosos (para ele decidir);
   - os momentos em que as figuras aparecem (para ele conferir no vídeo);
   - os caminhos do vídeo final e da legenda.
5. Lembre o JP dos passos no PeerTube: enviar o vídeo, enviar a legenda `.pt-BR.vtt` (idioma português), licença "Attribution - Share Alike", e depois colar o endereço de incorporação (`/videos/embed/<id>`) aqui para você atualizar o campo `video` do guia (`status: publicado`, `url`, `duracao`, `legendas: true`).
