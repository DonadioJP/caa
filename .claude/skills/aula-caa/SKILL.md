---
name: aula-caa
description: Como montar a aula (slides Reveal.js, arquivo aula.md) de um guia do portal CAA, com teste de conhecimento e notas do apresentador. Use ao criar ou revisar o aula.md de um guia.
---

# Aula do guia (aula.md)

A aula serve para estudar e para o JP apresentar em sala, curso ou dia de campo. Fica em `aula.md`, na pasta do guia. Confira o formato atual do frontmatter em `src/content.config.ts` (coleção `aulas`) antes de escrever.

## O que é gerado e o que você escreve

O site gera sozinho, a partir do frontmatter: capa, "O que você vai aprender" (`destaques`), pontos-chave (`pontosChave`, ou o Em 1 minuto), teste de conhecimento (`quiz`) e agradecimentos.

Você escreve o miolo, em Markdown, com slides separados por uma linha `---` entre linhas em branco:

1. **Primeiro slide: "Por que isso importa?"** O problema e o que está em jogo para o produtor.
2. **Temas principais** (4 a 8 slides): a ciência do guia, um conceito por slide.
3. **Protocolos e práticas** (2 a 5 slides): o passo a passo, checklists, a árvore de decisão resumida.

Total: 10 a 20 slides, para uma aula de 15 a 25 minutos (`duracaoMin`).

## Regras de cada slide

- Um título que diz a mensagem do slide ("O intestino absorve anticorpos só nas primeiras horas", e não "Absorção"). Ressalva que muda a decisão fica na tela, mesmo que passe do limite de palavras.
- No máximo 5 itens e 30 palavras na tela. O resto vai para as notas.
- Uma figura vale mais que uma lista: esquema, gráfico redesenhado com dados da planilha, foto com licença aberta. Figuras na pasta `imagens/` do guia, referenciadas como `./imagens/nome.svg`.
- Gráficos: redesenhe a partir dos números da planilha, com a fonte no rodapé do slide ("Dados: Autor et al., Ano"). Nunca copie figura de artigo sem licença aberta.
- Cores e fontes vêm do tema do site; não defina estilos no slide.

## Notas do apresentador

Cada slide do miolo tem notas (`Note:` no fim do slide) com o que o JP pode falar: a explicação completa, o número com a fonte, uma pergunta para a turma. As notas também servem de base para o roteiro do vídeo.

## Teste de conhecimento (`quiz`)

- **Múltipla escolha**: 1 pergunta sobre o conceito mais importante do guia; 3 ou 4 alternativas; uma claramente correta segundo o guia; as erradas plausíveis (erros comuns no campo), mas claramente erradas segundo o guia. `explicacao` em 1–2 frases.
- **2 questões práticas**: situações reais de campo que pedem aplicar o protocolo ("Uma bezerra nasceu de madrugada e só foi encontrada às 10h. O que fazer, e em que ordem?"). A resposta tem que estar no guia.

## Rigor

- Só conteúdo do `guia.mdx` aprovado e dos achados marcados "sim" que o sustentam. Nada novo.
- Mesma força de afirmação do guia.
- Depois de pronto, passa pelo conferente.

## Conferência

- [ ] `npm run dev` e abra `/aulas/<caminho do guia>/`: todos os slides aparecem, nenhum texto transborda.
- [ ] Imagens carregam.
- [ ] O teste tem a resposta certa marcada no índice correto (começa em 0).
