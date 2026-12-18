---
name: edicao-de-video
description: Como editar os vídeos do CAATube a partir da narração em áudio do JP, com ferramentas livres (ffmpeg, auto-editor, whisper.cpp, FilmCraft) — corte de silêncios e erros, legendas em português, figuras sincronizadas com a fala e projeto do FilmCraft que o JP abre e muda. Use ao rodar /editar-video ou qualquer edição de vídeo do portal.
---

# Edição de vídeo

O JP **não aparece no vídeo**: ele grava só a narração em áudio, seguindo o roteiro, e o vídeo é feito de figuras, fotos, capas e cartelas sincronizadas com a fala. Você prepara o áudio e monta o vídeo no **FilmCraft**, e o JP abre o projeto e muda o que quiser.

Regra principal: **nunca mude o que o JP disse**. Só remova silêncios, repetições e falsos começos, e acrescente legendas, cartelas e imagens.

Ferramentas (todas de código aberto): ffmpeg, auto-editor, whisper.cpp e FilmCraft (MIT/Apache-2.0, instalado em `C:\Program Files\ArtCraft\FilmCraft\`). As opções mudam entre versões: **confira `--help` de cada ferramenta, e a lista de comandos do FilmCraft (`filmcraft-cli commands`), antes de usar**.

## Pastas

```
videos/                       (fora do repositório público, no .gitignore)
├── brutos/<slug>.<wav|m4a|mp3>   narração original — nunca altere
├── trabalho/<slug>/              áudio limpo, transcrições, cortes.md, figuras.md
├── projetos/<slug>.fcproj        projeto do FilmCraft, que o JP abre e muda
└── prontos/<slug>.mp4            vídeo final + <slug>.pt-BR.srt
```

## 1. Transcrever o bruto

```bash
ffmpeg -i videos/brutos/<slug>.<ext> -ar 16000 -ac 1 -c:a pcm_s16le videos/trabalho/<slug>/bruto-16k.wav
whisper-cli -m "$LOCALAPPDATA/Programs/whisper.cpp/models/ggml-large-v3-turbo.bin" -l pt -osrt -otxt -f videos/trabalho/<slug>/bruto-16k.wav
```

A transcrição com marcas de tempo é o mapa do áudio: é com ela que você encontra erros e trechos.

## 2. Corte do áudio

1. **Silêncios** com auto-editor, margem curta para não cortar a respiração no meio da frase (`--margin 0.2sec`). Pausas longas entre blocos do roteiro ficam com cerca de 1 s.
2. **Erros e falsos começos**: na transcrição, procure frases repetidas, frases interrompidas seguidas de recomeço e expressões como "corta", "de novo", "vou repetir". Remova a tentativa errada e mantenha a última versão completa. Corte com ffmpeg pelos tempos (lista de trechos a manter + `concat`).
3. **Liste os cortes** em `videos/trabalho/<slug>/cortes.md` (tempo, o que saiu, por quê). Na dúvida, **mantenha e anote** para o JP decidir.
4. **Volume**: normalize com `loudnorm` (cerca de -16 LUFS integrado, pico de -1,5 dB) e salve `videos/trabalho/<slug>/narracao.wav` (48 kHz). Ruído de fundo forte: avise o JP; o FilmCraft tem DeNoise no clipe.

## 3. Legendas

- Transcreva de novo **a narração limpa**, para os tempos baterem com o vídeo.
- Revise: nomes científicos, termos técnicos, números e unidades conforme o guia. Não reescreva a fala.
- Linhas de até 42 caracteres, no máximo 2 linhas por legenda.
- Salve `videos/trabalho/<slug>/legendas.pt-BR.srt`.

## 4. Mapa das imagens

O vídeo não tem rosto: **sempre há algo na tela, e a imagem muda a cada 20 a 30 s**.

- Siga o **Na tela** de cada bloco do roteiro. Encontre na transcrição a frase em que o JP fala do assunto e ponha a imagem ali, por no mínimo 5 s.
- Use só imagens aprovadas: as de `imagens/` da pasta do guia (figuras e fotos dos slides) e as listadas em `imagensNecessarias` que o JP já entregou. Foto com "fonte e licença a confirmar" pode entrar no rascunho, mas avise o JP: não vai para o vídeo publicado assim.
- Entre uma imagem e outra, ou quando o roteiro não indica nada: a cartela do bloco (o título do bloco sobre fundo claro do portal) ou uma frase-chave da fala em texto grande. Nunca tela preta.
- Fotos podem ter um zoom lento (de 100% a 110% ao longo do tempo na tela); esquemas e gráficos ficam parados, para dar tempo de ler.
- Escreva `videos/trabalho/<slug>/figuras.md`: início, fim, imagem (caminho), frase em que entra e tipo (foto, esquema, capa, cartela). Marque com "FALTA" o que o roteiro pede e ainda não existe.

## 5. Montar no FilmCraft

Feito na conversa principal, pelo servidor MCP `filmcraft` (registrado neste projeto). A versão instalada (0.21.1, da suíte ArtCraft) não tem a opção de deixar agentes usarem a janela aberta, então o servidor trabalha **sem janela** (headless): o motor do FilmCraft monta e salva o projeto, e o JP abre o `.fcproj` depois (testado em 18/12/2026). **Peça ao JP que feche o projeto no FilmCraft** antes de você mexer no mesmo arquivo.

Como trabalhar com o servidor:
- `command_list` mostra os comandos e parâmetros da versão instalada; `command_run` executa um (`{"id": "...", "params": {...}}`).
- Os ids dos itens vêm do resultado de cada comando: `media_import` devolve `items`, `file.newSequence` devolve `sequence`, `timeline.place` devolve `clips`. Guarde-os; não adivinhe.
- O FilmCraft **não importa SVG**: converta os esquemas e gráficos para PNG com 1920 px de largura (Playwright, como em `scripts/gerar-slides.mjs`) em `videos/trabalho/<slug>/imagens/`.
- Fotos entram no tamanho original: ajuste a escala do clipe para preencher o quadro 1920×1080.
- Confira com `render_frame` (devolve um PNG do quadro) e salve com `file.saveAs`.
- Sem o servidor MCP na conversa (sessão aberta antes do registro), o mesmo protocolo funciona por `filmcraft-cli.exe mcp` em stdio, com um script Python.

- Projeto novo `videos/projetos/<slug>.fcproj`, sequência 1920×1080, 30 fps, áudio 48 kHz.
- Trilhas: **A1** narração; **V1** imagens do `figuras.md`; **V2** cartelas e textos; uma trilha de legendas com o `.srt` importado.
- **Abertura** (até 4 s): assinatura do portal e título do vídeo, a partir de `public/marca/` (paisagem e assinatura); nunca redesenhe a marca. **Encerramento** (até 6 s): assinatura, endereço do site e "CC BY-SA 4.0". Sem chamada para o guia: o vídeo é sobre o tema.
- Transições curtas (dissolve de cerca de 0,5 s) entre imagens; nada de efeitos chamativos.
- Confira quadros com `render_frame` em alguns pontos (abertura, uma figura por bloco, encerramento) e salve o projeto.
- Se o FilmCraft não funcionar: gere a linha do tempo em OpenTimelineIO (`videos/projetos/<slug>.otio`), que o JP importa em File ▸ Import (o Kdenlive também abre).

## 6. Revisão do JP

O JP abre o `.fcproj` e muda o que quiser. Pedidos de mudança depois disso são feitos **sobre o projeto salvo por ele**: abra o arquivo atual, nunca refaça a partir da sua versão anterior.

## 7. Exportar

- H.264 + AAC, MP4, 1080p (CRF por volta de 23). O PeerTube gera as resoluções menores sozinho.
- Legenda: `videos/prontos/<slug>.pt-BR.srt` (exportada do FilmCraft, se o JP mexeu nela).

## Entrega ao JP

Diga em poucas linhas: duração antes e depois, cortes duvidosos, imagens que faltam, onde estão o projeto, o vídeo e a legenda. Lembre de configurar a licença do vídeo no PeerTube como "Attribution - Share Alike".
