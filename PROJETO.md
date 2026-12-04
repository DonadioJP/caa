# O projeto CAA

Como o portal funciona e como cada guia é produzido. Decidido pelo JP em dezembro de 2026.

## O que é

Portal aberto, em português do Brasil, sobre criação animal em bases agroecológicas. Começa pela bovinocultura de leite a pasto. Cada tema vira um **guia**, com quatro produtos, do mais longo ao mais curto:

| Produto | Para quê | Tamanho | Quem faz |
|---|---|---|---|
| **Guia** (página do site) | Referência completa e detalhada sobre o tema | Longo, sem limite de palavras; cerca de 40 referências | Claude monta, JP edita e aprova |
| **Vídeo** | Apresentação dos dados, com o JP falando | Cerca de 15 minutos | Claude faz o roteiro em tópicos; JP grava |
| **Slides** | As seções do guia, de forma leve, para estudar ou apresentar | Até 50 slides | Claude monta, JP revisa |
| **Resumo em PDF** | Uma página com o essencial de tudo | 1 página A4 | Gerado no build |

O guia é a fonte. Vídeo, slides e PDF só usam o que está no guia aprovado.

## As etapas de um guia

1. **Esquema (JP).** Escreve `pesquisa/<caminho>/esquema.md`: seções, a pergunta de cada seção, o que precisa e o que não pode aparecer.
2. **Artigos (JP).** Põe cerca de 40 artigos, com PDF, na pasta do guia no Zotero.
3. **Achados (Claude).** `/achados`: o agente extrator lê os artigos e preenche `achados.csv`. Se o JP pedir, Claude pré-marca sugestões.
4. **Seleção (JP).** Marca cada achado (sim ou não), decide os conflitos e o selo.
5. **Guia (Claude).** `/montar`: escreve o guia só com os achados "sim"; script, build e uma leitura do conferente.
6. **Edição e aprovação (JP).** Edita o texto e escreve "Aprovado pelo JP" em `aprovacao.md`.
7. **Publicação.** `/publicar`: tira o rascunho, gera o PDF e a planilha pública. O push só com o JP.
8. **Slides (Claude).** `/slides`: até 50 slides a partir do guia aprovado, sempre no mesmo modelo.
9. **Roteiro do vídeo (Claude).** `/roteiro`: tópicos de cada bloco, não texto para ler.
10. **Vídeo (JP e Claude).** O JP grava; `/editar-video` corta, põe legendas e insere as figuras.

## O guia: referência longa

- Ordem base: Em 1 minuto → A ciência por trás → Práticas no campo → Exemplo real → Calculadora → Referências → planilha de achados → Caderno de Campo. O esquema do JP pode mudar.
- Sem limite de palavras. Cada seção do esquema é tratada com profundidade, com as ressalvas e os conflitos.
- Cerca de 40 referências. O guia não precisa dizer tudo o que cada artigo diz: várias fontes sustentam a mesma afirmação.
- Toda afirmação tem achado marcado "sim" e citação. Nada de conhecimento próprio do Claude.
- Selo de evidência e Em 1 minuto continuam obrigatórios.

## Os slides

- Até 50 slides, tema claro, sempre o mesmo modelo visual. O build para se passar de 50.
- Seguem as seções do guia, com pouco texto por slide, figuras e esquemas. Só informação: sem teste de conhecimento.
- Capa com o título do guia. Último slide sempre igual: o portal, o site, o Bluesky e a licença (`src/data/contato.ts`).
- Sem marca d'água nem assinatura pessoal nos slides. Livres para usar, com atribuição (CC BY-SA 4.0).
- Abrem no site e serão baixáveis em PDF e PowerPoint (a fazer).

## O vídeo

- Cerca de 15 minutos. O JP fala para a câmera na maior parte do tempo.
- Na tela, de vez em quando: capas de livros e artigos, trechos, esquemas e figuras do guia.
- Roteiro em tópicos, por bloco: a ideia principal, os pontos a dizer, as fontes, o que mostrar na tela e a duração aproximada.
- Publicado no PeerTube (CAATube) e incorporado na página do guia.

## O resumo em PDF

Uma página A4: título, mensagem principal, Em 1 minuto, um diagrama opcional, link e QR code do guia. Resume o guia inteiro.

## O que fica onde

| Pasta | O quê | Público |
|---|---|---|
| `src/content/guias/<caminho>/` | `guia.mdx`, `aula.md` (slides), `roteiro.md` (vídeo), `caderno.md`, `imagens/` | sim (exceto o roteiro) |
| `pesquisa/<caminho>/` | esquema, achados, PDFs, textos, aprovação | não |
| `bibliografia/` | `biblioteca.bib` exportado do Zotero, estilo APA | sim |
| `videos/` | gravações e edição | não |
| `guias.csv` | lista de todos os guias e a situação de cada um | sim |

## A fazer

- [ ] Perfil do Bluesky em `src/data/contato.ts`
- [ ] Baixar os slides em PDF e PowerPoint
- [ ] Refazer o guia "O que é agroecologia?" como referência longa, com mais artigos
