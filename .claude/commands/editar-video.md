---
description: Edita o vídeo de um guia a partir da narração em áudio do JP — cortes, legendas, figuras e projeto do FilmCraft
argument-hint: <nome ou slug do guia>
---

Vamos editar o vídeo do guia: **$ARGUMENTS**

1. Identifique o caminho completo em `src/data/taxonomia.ts` e o slug do guia.
2. Confira se existe a narração em `videos/brutos/<slug>.*` (wav, m4a ou mp3). Se não existir, liste o que há em `videos/brutos/` e pergunte ao JP qual é o arquivo.
3. Chame o agente **editor-video** com o slug e o caminho (passos 1 a 4 da skill edicao-de-video).
4. Monte o vídeo você mesmo no FilmCraft (passo 5 da skill), pelo servidor MCP `filmcraft`, sem janela. Peça ao JP que feche o projeto no FilmCraft antes. Se o FilmCraft falhar, gere a linha do tempo em OpenTimelineIO.
5. Mostre ao JP:
   - duração antes e depois;
   - os cortes duvidosos (para ele decidir);
   - as imagens que faltam;
   - os caminhos do projeto, da narração e da legenda.
   Peça que ele abra o projeto no FilmCraft e mude o que quiser. Mudanças pedidas depois são feitas sobre o projeto salvo por ele.
6. Depois que ele aprovar, exporte o MP4 e a legenda (passo 7) e lembre os passos no PeerTube: enviar o vídeo, enviar a legenda `.pt-BR.srt` (idioma português), licença "Attribution - Share Alike", e colar o endereço de incorporação (`/videos/embed/<id>`) aqui para você atualizar o campo `video` do guia (`status: publicado`, `url`, `duracao`, `legendas: true`).
