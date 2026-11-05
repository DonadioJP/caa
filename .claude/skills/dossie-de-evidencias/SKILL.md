---
name: dossie-de-evidencias
description: Formato do dossiê de evidências de um guia do portal CAA (pesquisa/<guia>/dossie.md). Use ao escrever o dossiê (pesquisador), ao escrever o guia a partir dele (redator e editor) e ao verificá-lo (verificador).
---

# Dossiê de evidências

O dossiê é a única fonte de conteúdo de um guia. Se uma informação não está no dossiê, ela não entra no guia, nos slides, no PDF nem no roteiro. Fica em `pesquisa/<guia>/dossie.md`, pasta privada (fora do repositório público).

## Estrutura do arquivo

```markdown
# Dossiê: <título do guia>

Data: AAAA-MM-DD · Status: rascunho | verificado | aprovado pelo JP

## Pergunta
<pergunta do guia e subperguntas, copiadas de busca.md>

## Fontes
| Chave | Referência curta | Tipo | Texto | Contexto |
|---|---|---|---|---|
| godden2019 | Godden et al. (2019) | Revisão narrativa | Completo | Bovinos de leite, EUA, sistemas variados |

## Afirmações
(uma por bloco, numeradas)

## Conflitos
## Lacunas
## Nível sugerido para o guia
```

## Formato de cada afirmação

(Exemplo ilustrativo do formato: página, DOI e citação são marcadores, não dados reais.)

```markdown
### C07
- **Afirmação:** A capacidade de absorção de imunoglobulinas pelo intestino da bezerra diminui ao longo das primeiras 24 horas de vida.
- **Fonte:** godden2019 · doi:10.xxxx/xxxxx
- **Onde:** p. 538, seção "Timing of colostrum feeding"
- **Citação exata:** "<trecho copiado do PDF, no idioma original, sem alterar uma palavra>"
- **Tipo de estudo:** Revisão narrativa (cita ensaios controlados)
- **Contexto:** Bovinos de leite; sistemas de confinamento nos EUA
- **Nível:** Forte — mecanismo bem estabelecido, consistente entre estudos
- **Uso no guia:** Ciência > Mecanismos
```

## Regras

- **Uma afirmação, uma ideia.** Afirmações compostas se dividem em duas.
- **A afirmação em português diz o mesmo que a citação**, nem mais forte, nem mais ampla. Números saem exatamente como na fonte, com unidade.
- **A citação exata é obrigatória.** Copie do PDF. Se a fonte só tiver resumo disponível, marque `Texto: só resumo` e não use a afirmação para números ou protocolos.
- **Contexto sempre preenchido**: espécie, categoria, raça quando relevante, sistema (pasto, confinamento), país e clima. É o que permite dizer se a evidência vale para o Brasil a pasto.
- **Afirmações práticas** (o que fazer, quanto, quando) precisam de fonte que estudou ou recomenda exatamente aquilo. Não derive protocolo de um mecanismo.
- **Várias fontes, mesma afirmação**: liste todas no campo Fonte, com uma citação exata de cada.
- **Conflitos**: quando fontes discordam, crie uma afirmação para cada lado e registre em "Conflitos" com uma frase explicando a possível razão (sistema, raça, desenho do estudo).
- **Lacunas**: escreva cada pergunta que a literatura não responde. Ex.: "Não há ensaios sobre fornecimento de colostro em bezerras que permanecem com a vaca no pasto."
- **Achado principal**: na tabela de Fontes, ou em nota no Zotero, uma frase com o achado principal de cada fonte. É o que alimenta a coluna "Achado principal" da tabela de referências do site.
- Nada de conhecimento próprio, exemplos inventados ou "é sabido que".

## Status

- `rascunho`: escrito pelo pesquisador.
- `verificado`: passou pelo verificador (ver `verificacao.md`).
- `aprovado pelo JP`: só o JP muda para este status. Nenhum agente escreve o guia antes disso.

## Rastreabilidade no texto do guia

O redator marca cada frase do rascunho longo (`guia-completo.md`) com os IDs das afirmações: `... nas primeiras horas de vida [C07, C08].` O editor mantém essas marcas como comentários `{/* C07 */}` no `guia.mdx`, para que o verificador consiga conferir. Frases sem marca só podem ser de transição, sem nenhuma informação factual.
