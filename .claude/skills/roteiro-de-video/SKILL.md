---
name: roteiro-de-video
description: Como escrever o roteiro do vídeo de um guia do portal CAA (roteiro.md), em tópicos, para cerca de 15 minutos com o JP falando para a câmera. Use em /roteiro.
---

# Roteiro do vídeo (roteiro.md)

O vídeo apresenta os dados do guia em cerca de 15 minutos. O JP fala para a câmera durante a maior parte do tempo; de vez em quando, aparecem na tela capas de livros e artigos, trechos, esquemas e figuras do guia.

O roteiro é **em tópicos**: a ideia do que dizer, não o texto para ler. O JP fala com as próprias palavras.

## Frontmatter

Confira `src/content.config.ts` (coleção `roteiros`). Use `formato: explicativo`, `duracaoAlvo: "15 min"` e liste em `imagensNecessarias` cada capa, trecho ou figura a mostrar.

## Blocos

De 6 a 10 blocos, na ordem das seções do guia. Cada bloco:

```markdown
## 3. Os animais na agroecologia (2 min)

**Ideia:** a frase que o espectador deve guardar.

- ponto a dizer
- ponto a dizer, com o número e a fonte (Dumont et al., 2013)
- ressalva que não pode faltar

**Na tela:** capa de Dumont et al. (2013); esquema dos cinco princípios (imagens/principios.svg).
```

- Primeiro bloco: a pergunta do guia e por que importa (1 min).
- Último bloco: o essencial (o Em 1 minuto) e onde achar o guia, os slides e o PDF (1 min).
- A soma das durações dá cerca de 15 minutos.

## Rigor

- Só conteúdo do guia aprovado. Mesma força de afirmação; as ressalvas aparecem.
- Toda fonte citada no tópico está nas referências do guia.
- Capa ou trecho de artigo na tela: só para identificar a fonte. Figura de artigo só com licença aberta; senão, use a figura redesenhada do guia.
