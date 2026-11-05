---
name: edicao-de-video
description: Como editar os vídeos gravados pelo JP para o CAATube com ferramentas livres (ffmpeg, auto-editor, whisper.cpp) — corte de silêncios e erros, legendas em português, cartelas de abertura e encerramento e inserção de figuras. Use ao rodar /editar-video ou qualquer edição de vídeo do portal.
---

# Edição de vídeo

O JP grava; você edita. Regra principal: **nunca mude o que o JP disse**. Só remova silêncios, repetições e falsos começos, e acrescente legendas, cartelas e figuras.

Ferramentas (todas de código aberto): ffmpeg, auto-editor, whisper.cpp. As opções de linha de comando mudam entre versões: **confira `--help` de cada ferramenta antes de usar** e ajuste os comandos abaixo.

## Pastas

```
videos/                    (fora do repositório público, no .gitignore)
├── brutos/<guia>.mp4      gravação original — nunca altere
├── trabalho/<guia>/       arquivos intermediários
└── prontos/<guia>.mp4     vídeo final + <guia>.pt-BR.vtt
```

## 1. Transcrever o bruto

```bash
ffmpeg -i videos/brutos/<guia>.mp4 -ar 16000 -ac 1 -c:a pcm_s16le videos/trabalho/<guia>/audio.wav
whisper-cli -m "$LOCALAPPDATA/Programs/whisper.cpp/models/ggml-large-v3-turbo.bin" -l pt -ovtt -otxt -f videos/trabalho/<guia>/audio.wav
```

A transcrição com marcas de tempo é o mapa do vídeo: é com ela que você encontra erros e trechos.

## 2. Corte

1. **Silêncios** com auto-editor, margem curta para não cortar respiração no meio da frase:
   ```bash
   auto-editor videos/brutos/<guia>.mp4 --margin 0.2sec -o videos/trabalho/<guia>/sem-silencio.mp4
   ```
2. **Erros e falsos começos**: na transcrição, procure frases repetidas, frases interrompidas seguidas de recomeço, e expressões como "corta", "de novo", "vou repetir". Remova a tentativa errada e mantenha a última versão completa. Corte com ffmpeg pelos tempos (lista de trechos a manter + `concat`).
3. **Liste os cortes** em `videos/trabalho/<guia>/cortes.md` (tempo, o que foi removido, por quê). Se tiver dúvida se um trecho é erro, **mantenha e anote** para o JP decidir.

## 3. Cartelas de abertura e encerramento

- Gere as cartelas como PNG 1920×1080 no tema claro do portal: abertura com assinatura do portal, seção e título do guia (até 4 s); encerramento com "Guia completo, referências e calculadora em" + endereço do guia + licença CC BY-SA 4.0 (até 6 s). Use os arquivos de `public/marca/` (paisagem e assinatura), nunca redesenhe a marca.
- Transforme em vídeo com áudio silencioso, nos mesmos parâmetros do vídeo principal (resolução, taxa de quadros, taxa de amostragem), para o `concat` funcionar:
  ```bash
  ffmpeg -loop 1 -i abertura.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 4 \
    -r <fps do vídeo> -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac -shortest abertura.mp4
  ```

## 4. Figuras sobre o vídeo

- Use só figuras do guia ou dos slides (`imagens/` da pasta do guia), já aprovadas.
- Encontre o momento na transcrição em que o JP fala do assunto da figura. Mostre a figura enquanto ele fala disso (mínimo 5 s), em tela cheia ou no canto, com ffmpeg `overlay` e `enable='between(t,início,fim)'`.
- Registre cada inserção em `videos/trabalho/<guia>/figuras.md` (tempo, figura, frase em que entra). **O JP confere esses momentos**: você trabalha pelo áudio, não vê o vídeo.

## 5. Legendas

- Refaça a transcrição **depois** dos cortes, para os tempos baterem com o vídeo final.
- Revise a legenda: nomes científicos, termos técnicos, números e unidades conforme o guia. Não reescreva a fala.
- Linhas de até 42 caracteres, no máximo 2 linhas por legenda.
- Salve como `videos/prontos/<guia>.pt-BR.vtt`. O JP sobe o arquivo como legenda no PeerTube (idioma: português).

## 6. Exportar

- H.264 + AAC, MP4, na resolução original (1080p de preferência), `-preset veryfast`, CRF por volta de 23. O PeerTube gera as resoluções menores (360p, 720p) sozinho.
- Áudio normalizado (`loudnorm`), para o volume ser parecido entre vídeos.

## Entrega ao JP

Diga em poucas linhas: duração antes e depois, lista de cortes duvidosos, momentos das figuras para ele conferir, e onde estão o vídeo e a legenda. Lembre de configurar a licença do vídeo no PeerTube como "Attribution - Share Alike".
