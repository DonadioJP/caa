# O projeto CAA

Como o portal funciona e como cada guia é produzido. Decidido pelo JP em dezembro de 2026.

## O que é

Portal aberto, em português do Brasil, sobre criação animal em bases agroecológicas. Começa pela bovinocultura de leite a pasto. Cada tema vira um **guia**, com três produtos, do mais longo ao mais curto:

| Produto | Para quê | Tamanho | Quem faz |
|---|---|---|---|
| **Guia** (página do site) | Referência completa e detalhada sobre o tema | Longo, sem limite de palavras; cerca de 40 referências | Claude monta, JP edita e aprova |
| **Vídeo** | Explicação do tema, sem mencionar o guia, com a narração do JP sobre figuras | Cerca de 15 minutos | Claude faz o roteiro em tópicos; JP grava |
| **Resumo em PDF** | Uma página com o essencial de tudo | 1 página A4 | Gerado no build |

O guia é a fonte. Vídeo e PDF só usam o que está no guia aprovado. Os slides saíram do projeto em dezembro de 2026.

## As etapas de um guia

1. **Artigos (JP).** Escolhe os artigos, cerca de 40, e os põe com PDF na pasta do guia no Zotero.
2. **Esquema (Claude).** `/esquema`: lê os artigos e propõe o esquema de forma curta: os títulos das partes e um ou dois parágrafos sobre o que cada uma explora, mais o selo de evidência proposto.
3. **Ajustes (JP).** Diz o que mudar no esquema, até aprová-lo.
4. **Guia (Claude).** `/montar`: lê os artigos, anota os achados com página e citação (planilha interna) e escreve o guia seguindo o esquema aprovado; script, build e uma leitura do conferente.
5. **Leitura e edição (JP).** Lê, edita ou pede mudanças, até aprovar. Então escreve "Aprovado pelo JP" em `aprovacao.md`.
6. **Publicação.** `/publicar`: tira o rascunho, gera o PDF e a planilha pública. O push só com o JP.
7. **Roteiro do vídeo (Claude).** `/roteiro`: tópicos de cada bloco, não texto para ler.
8. **Gravação e edição (JP e Claude).** O JP grava; `/editar-video` corta, põe legendas e insere as figuras.

## O guia: referência longa

- Ordem base: Em 1 minuto → A ciência por trás → Práticas no campo → Exemplo real → Calculadora → Referências → planilha de achados → Caderno de Campo. O esquema do JP pode mudar.
- Sem limite de palavras. Cada seção do esquema é tratada com profundidade, com as ressalvas e os conflitos.
- Cerca de 40 referências. O guia não precisa dizer tudo o que cada artigo diz: várias fontes sustentam a mesma afirmação.
- Toda afirmação tem achado marcado "sim" e citação. Nada de conhecimento próprio do Claude.
- Selo de evidência e Em 1 minuto continuam obrigatórios.
- Cerca de três esquemas por guia, feitos pelo Claude; o tipo de cada um é escolhido para o guia.
- No cabeçalho, o tempo de leitura do texto (200 palavras por minuto).

## O vídeo

- Cerca de 15 minutos. O JP não aparece: grava só a narração em áudio.
- Na tela, sempre, mudando a cada 20 a 30 s: esquemas e figuras do guia, fotos, capas de livros e artigos, trechos e cartelas.
- Montado no FilmCraft (código aberto), num projeto que o JP abre e muda antes de exportar.
- Roteiro em tópicos, por bloco: a ideia principal, os pontos a dizer, as fontes, o que mostrar na tela e a duração aproximada.
- Publicado no PeerTube (CAATube) e incorporado na página do guia.

## O resumo em PDF

Uma página A4: título, mensagem principal, Em 1 minuto, um diagrama opcional, link e QR code do guia. Resume o guia inteiro.

## O que fica onde

| Pasta | O quê | Público |
|---|---|---|
| `src/content/guias/<caminho>/` | `guia.mdx`, `roteiro.md` (vídeo), `caderno.md`, `imagens/` | sim (exceto o roteiro) |
| `pesquisa/<caminho>/` | esquema, achados, PDFs, textos, aprovação | não |
| `bibliografia/` | `biblioteca.bib` exportado do Zotero, estilo APA | sim |
| `videos/` | gravações e edição | não |
| `guias.csv` | lista de todos os guias e a situação de cada um | sim |

## A fazer

- [ ] Refazer o guia "O que é agroecologia?" como referência longa, com mais artigos
