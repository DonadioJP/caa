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
- Prefira figura a lista: esquema, gráfico redesenhado com dados da planilha, foto com licença aberta. Figuras em `imagens/`, como `./imagens/nome.svg`.
- Gráficos: fonte no rodapé ("Dados: Autor et al., Ano"). Nunca copie figura de artigo sem licença aberta.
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
