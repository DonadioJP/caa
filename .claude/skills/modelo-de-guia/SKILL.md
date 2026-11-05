---
name: modelo-de-guia
description: Estrutura, limites de tamanho e componentes de um guia do portal CAA. Use ao escrever o rascunho longo de um guia (redator) e ao transformá-lo na página final guia.mdx (editor).
---

# Modelo de guia

Os nomes de campos e componentes abaixo seguem o esquema do site (`src/content.config.ts`) e os componentes em `src/components/guia/`. Se o esquema tiver mudado, **o esquema vale**: leia-o antes de escrever.

## Duas etapas

1. **Redator → `pesquisa/<guia>/guia-completo.md`**: texto longo, completo, com todas as afirmações úteis do dossiê, cada frase marcada com IDs (`[C07]`). Sem preocupação com tamanho.
2. **Editor → `src/content/guias/<caminho>/<slug>/guia.mdx`**: a página do site. Corta, reorganiza e transforma em componentes visuais. **Nunca acrescenta informação.** Mantém as marcas como comentários `{/* C07 */}`.

## Ordem da página

1. **Frontmatter**: `titulo`, `descricao` (1–2 frases, até 240 caracteres), `emUmMinuto` (2–5 itens), `tags` (3–6, minúsculas), `nivel`, `evidencia`, `publicado`, `achados` (uma frase por chave de referência citada), `rascunho: true` até o JP aprovar.
2. **A ciência por trás** (`## A ciência por trás`), com subseções nesta ordem:
   - `### Contexto e importância`: 1–2 parágrafos.
   - `### Mecanismos`: a ciência em linguagem acessível; subseções se preciso.
   - `### Resumo das evidências`: o que a literatura mostra, tipos de estudo, tamanho dos efeitos.
   - `### Controvérsias, lacunas e limitações`: conflitos e lacunas do dossiê, incluindo o quanto a evidência vale para pasto e clima tropical.
   - `### Direções futuras`: 1–2 frases.
3. **Práticas no campo** (`## Práticas no campo`): protocolos, métodos, checklists, árvores de decisão, dicas, links para guias relacionados.
4. **Exemplo real** (`## Exemplo real`), opcional: só com material real fornecido pelo JP (vídeo, entrevista, caso). Agentes nunca inventam exemplos.
5. Calculadora, teste, referências e Caderno de Campo são montados pelo layout a partir dos dados; não escreva no corpo.

## Limites de tamanho do guia.mdx

| Parte | Limite |
|---|---|
| Página inteira (sem frontmatter) | 900–1.600 palavras |
| A ciência por trás | até 700 palavras |
| Práticas no campo | até 600 palavras |
| Cada item de Em 1 minuto | até 25 palavras |
| Parágrafo | até 4 frases |

Se não couber, corte o que é menos útil para decidir o que fazer no campo. O rascunho longo fica guardado em `pesquisa/` para consulta.

## Componentes (usar no MDX sem importar)

| Componente | Quando usar |
|---|---|
| `<Protocolo titulo="...">` + lista numerada | Procedimento com ordem. Cada passo começa com verbo. |
| `<Checklist titulo="...">` + lista | Itens a conferir, sem ordem. |
| `<ArvoreDeDecisao>` | Escolha entre caminhos que depende de condições (sim/não). |
| `<Dica>` | Truque prático **que esteja no dossiê**. |
| `<Aviso>` | Risco à saúde animal ou humana, uso de medicamentos, conteúdo provisório. No máximo um. |
| `<ExemploReal>` | Só com material real do JP. |

Prefira um componente a um parágrafo sempre que o leitor for **fazer** algo.

## Em 1 minuto

- Escreva por último.
- O que o produtor precisa saber mesmo que não leia mais nada: o problema, o que fazer, como saber se deu certo.
- Só informação que está no corpo do guia. Sem citações, sem jargão.

## Descrição, tags e selos

- `descricao`: diz o problema e o que o guia resolve.
- `tags`: temas transversais que ligam guias de seções diferentes (ex.: `bem-estar`, `estresse-termico`, `imunidade`), reutilize tags existentes antes de criar novas.
- `evidencia`: a do dossiê aprovado, segundo graduacao-de-evidencias.
- `nivel`: introdutório (sem pré-requisito), intermediário (supõe o básico do tema), avançado (técnico).

## Links internos

Ligue 2–4 guias relacionados (planejados ou publicados) pelo endereço da taxonomia. Para guias ainda não publicados, use o campo `relacionados` só se existirem; senão, não crie link.
