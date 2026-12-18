---
name: roteiro-de-video
description: Como escrever o roteiro do vídeo de um guia do portal CAA (roteiro.md), em tópicos, para cerca de 15 minutos de narração do JP sobre figuras, fotos e cartelas. Use em /roteiro.
---

# Roteiro do vídeo (roteiro.md)

O vídeo é sobre o **tema**, e não sobre o guia (regra do JP): explica o assunto para quem nunca leu nada, com começo, meio e fim próprios. **Nunca mencione o guia**, o portal, os slides ou o PDF, nem "neste guia" ou "as fontes do guia". As informações continuam vindo só das fontes do guia (achados "sim"), com a mesma força e as mesmas ressalvas, mas a ordem e os blocos seguem as perguntas que o espectador faria, e não as seções do guia. Dê exemplos práticos, sobretudo de criação animal, quando o tema permitir.

O vídeo dura cerca de 15 minutos. O JP **não aparece**: ele grava só a narração em áudio, e o vídeo é feito de esquemas, gráficos, fotos, capas de livros e artigos, trechos e cartelas, montado no FilmCraft (skill edicao-de-video). Por isso **sempre há algo na tela, e a imagem muda a cada 20 a 30 s**: um bloco de 2 minutos pede de 4 a 6 imagens.

O roteiro é **em tópicos**: a ideia do que dizer, não o texto para ler. O JP fala com as próprias palavras.

## Frontmatter

Confira `src/content.config.ts` (coleção `roteiros`). Use `formato: explicativo`, `duracaoAlvo: "15 min"` e liste em `imagensNecessarias` cada capa, trecho ou figura a mostrar.

## Blocos

De 6 a 10 blocos, na ordem das perguntas do tema (o que é, quem define, de onde vem, qual a ideia, como se faz, o que se critica), não na ordem das seções do guia. Cada bloco:

```markdown
## 3. Os animais na agroecologia (2 min)

**Ideia:** a frase que o espectador deve guardar.

- ponto a dizer
- ponto a dizer, com o número e a fonte (Dumont et al., 2013)
- ressalva que não pode faltar

**Na tela:**
1. capa de Dumont et al. (2013)
2. esquema dos cinco princípios (imagens/principios.svg)
3. cartela: "Saúde pelo manejo, e não pelo remédio" (frase-chave em texto grande)
```

- **Na tela** é uma lista numerada, na ordem da fala, com uma imagem para cada ponto ou para cada 20 a 30 s. Cada item diz o tipo (foto, esquema, gráfico, capa, trecho, cartela) e o arquivo, se já existe.
- Procure fotos primeiro na biblioteca do JP (`fotos/catalogo.csv`). O que ainda não existe vai para `imagensNecessarias` com "a fazer" (esquema ou gráfico, feito pelo Claude) ou "foto a conseguir" (o JP consegue).
- Cartela = título do bloco ou frase-chave em texto grande, no fundo claro do portal. Serve de respiro entre imagens; não use mais de uma por bloco.

- Primeiro bloco: um gancho sobre o tema e as perguntas que o vídeo responde (1 min).
- Último bloco: a síntese e uma pergunta para o espectador levar para a propriedade (1 min). Sem convite para o guia, os slides ou o site.
- A soma das durações dá cerca de 15 minutos.

## Rigor

- Só conteúdo das fontes do guia aprovado, sem citar o guia. Mesma força de afirmação; as ressalvas aparecem.
- Toda fonte citada no tópico está nas referências do guia.
- Capa ou trecho de artigo na tela: só para identificar a fonte. Figura de artigo só com licença aberta; senão, use os esquemas e as fotos dos slides (`imagens/`).
