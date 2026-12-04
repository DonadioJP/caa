---
name: modelo-de-guia
description: Estrutura, tamanho e componentes da página de um guia do portal CAA (guia.mdx). Use ao montar ou revisar um guia em /montar.
---

# Modelo de guia

Três regras de prioridade: o **esquema do JP** (`pesquisa/<caminho>/esquema.md`) define seções e ordem; o esquema do site (`src/content.config.ts`) define os campos; este arquivo é a base quando os dois calam.

## Obrigatório em todo guia

- **Em 1 minuto** (2 a 5 itens, cerca de 25 palavras cada, sem citação nem jargão): escrito por último, só com o que está no corpo, com a mesma força.
- **Selo de evidência**, decidido pelo JP.
- **Referências**, com uma frase em `achados` para cada chave citada.

## Frontmatter

`titulo`, `descricao` (1–2 frases, até 240 caracteres), `emUmMinuto`, `tags` (3–6; reutilize as existentes), `nivel`, `evidencia`, `achados`, `publicado`, `rascunho: true`. O PDF usa o Em 1 minuto; `resumo.mensagem` (até 40 palavras) é opcional e, sem ela, vale a `descricao`. Não preencha `calculadora`, `video` nem figuras sem o JP pedir.

## Base de seções

`## A ciência por trás` (Contexto e importância; Mecanismos; Resumo das evidências; Controvérsias, lacunas e limitações; Direções futuras), `## Práticas no campo` (só quando as fontes recomendam práticas para o produtor e o esquema do JP pede; guias de fundamentos em geral não têm), `## Exemplo real` (só com material do JP). Calculadora, teste, referências, planilha e Caderno de Campo são montados pelo layout. Caderno é só do JP.

## Tamanho

Referência longa, sem limite de palavras: cada seção do esquema tratada com profundidade, com ressalvas, conflitos e contexto dos estudos. Cerca de 40 referências por guia; várias fontes podem sustentar a mesma afirmação, e o guia não precisa dizer tudo o que cada artigo diz. Parágrafos com introdução, desenvolvimento e conclusão, nunca de uma ou duas frases; citações como manda a skill escrita-caa.

## Componentes (no MDX, sem importar)

| Componente | Quando usar |
|---|---|
| `<Protocolo titulo="...">` + lista numerada | Procedimento com ordem. Cada passo começa com verbo |
| `<Checklist titulo="...">` + lista | Itens a conferir, sem ordem, só se a própria fonte traz a lista. Nunca monte um checklist a partir de princípios |
| `<ArvoreDeDecisao>` | Escolha que depende de condições, só se a fonte propõe a decisão. Nunca invente perguntas nem folhas |
| `<Dica>` | Truque prático que esteja num achado |
| `<Aviso>` | Risco ou conteúdo provisório. No máximo um |
| `<ExemploReal>` | Só com material real do JP |

Prefira um componente a um parágrafo quando o leitor for **fazer** algo. Ligue 2 a 4 guias relacionados, só se existirem.
