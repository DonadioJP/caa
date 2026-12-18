---
name: aula-caa
description: Como montar os slides (arquivo aula.md, Reveal.js) de um guia do portal CAA, até 50 slides, sem teste de conhecimento. Use ao criar ou revisar o aula.md de um guia.
---

# Slides do guia (aula.md)

Os slides mostram as seções do guia de forma leve, para estudar ou para o JP apresentar. Ficam em `aula.md`, na pasta do guia. Confira o frontmatter em `src/content.config.ts` (coleção `aulas`).

## O que é gerado e o que você escreve

O site gera: capa, "O que você vai ver" (`destaques`, opcional), pontos-chave (`pontosChave`, ou o Em 1 minuto) e o último slide de contato, igual em todas as apresentações (`src/data/contato.ts`).

Você escreve o miolo, em Markdown, com slides separados por uma linha `---` entre linhas em branco:

1. **Primeiro slide: "Por que isso importa?"**
2. **Uma parte por seção do guia**, na mesma ordem, cada uma aberta por um slide de título da seção.
3. **Práticas no campo**: os passos, checklists e decisões, resumidos.

**Total: até 50 slides**, contando os gerados. O build para se passar. Sem teste de conhecimento: só informação.

## Regras de cada slide

- Título que diz a mensagem ("O intestino absorve anticorpos só nas primeiras horas", e não "Absorção").
- No máximo 5 itens e 30 palavras na tela. Ressalva que muda a decisão fica na tela.
- Nenhum slide vazio: o slide de título de cada seção leva 2 a 3 itens do que vem na parte e, quando houver, o esquema que resume a parte. Nada de slide com uma frase só.

## Figuras (regra do JP: sempre)

Os slides nunca são só texto. Em toda aula:

- **Esquemas e gráficos, feitos por você**: um por seção, no mínimo, e em todo slide com número que caiba num gráfico. Esquema de conceito (ciclos, camadas, comparações, linhas do tempo, escadas) e gráfico redesenhado com os números do guia. SVG nas cores e fontes do portal (`--pasto`, `--ceu`, `--terra`, `--ilu-*`; Alegreya Sans), texto de no mínimo 17 px no viewBox, com a fonte no rodapé ("Dados: Autor et al., Ano" ou "Esquema a partir de Autor et al., Ano"). Salve em `imagens/`.
- **Fotos, ideias suas, arquivos do JP**: procure primeiro na biblioteca do JP (`fotos/catalogo.csv`) e use as que servem, copiadas como manda o CLAUDE.md (1600 px, sem metadados, legenda do catálogo). O que faltar, proponha (o que mostrar, em que slide) numa lista em `pesquisa/<caminho>/fotos-para-slides.md`. Só entram fotos do JP ou com licença aberta, com fonte e licença.
- **Posição**: no `aula.md`, a imagem antes da lista fica ao lado do texto (até 3 itens curtos); a imagem depois da lista, ou sozinha, ocupa a largura abaixo do título. O PowerPoint segue o mesmo arranjo.
- Texto alternativo (`![...]`) que descreve a figura e os números.
- Nunca copie figura de artigo sem licença aberta: redesenhe.
- Mesmo modelo visual em todos: cores e fontes do tema; não defina estilos no slide. Sem marca d'água nem assinatura pessoal.

## Notas do apresentador

Cada slide do miolo tem notas (`Note:` no fim) com o que o JP pode falar: a explicação, o número com a fonte.

## Rigor

- Só conteúdo do `guia.mdx` aprovado e dos achados "sim" que o sustentam. Nada novo.
- Mesma força de afirmação do guia.
- Depois de pronto, uma leitura do conferente.

## Conferência

- [ ] `npm run dev`, abra `/aulas/<caminho do guia>/`: nenhum texto transborda, as imagens carregam.
- [ ] Até 50 slides (o build confere).
- [ ] Toda seção tem ao menos um esquema ou gráfico; nenhum slide com uma frase só.
- [ ] A lista de fotos para o JP está em `pesquisa/<caminho>/fotos-para-slides.md`.
