---
name: verificacao-de-citacoes
description: Checklist do verificador do portal CAA para conferir dossiês, guias, resumos em PDF e slides contra as fontes científicas. Use sempre que for verificar qualquer etapa da produção de um guia.
---

# Verificação de citações e afirmações

O verificador nunca corrige nada. Ele confere, registra falhas com precisão e devolve o trabalho para o agente da etapa. Desconfie por padrão: uma afirmação só passa se for possível apontar onde a fonte diz aquilo.

## Etapa 1: dossiê (`dossie.md`)

Para cada fonte:
- [ ] O DOI ou link existe e leva à fonte indicada (confira título, autores e ano via Crossref ou OpenAlex).
- [ ] O tipo de fonte é aceito (artigo revisado por pares, publicação técnica de instituição de pesquisa ou extensão, norma ou diretriz oficial).
- [ ] A chave existe em `bibliografia/biblioteca.bib` ou na subcoleção do Zotero.

Para cada afirmação:
- [ ] A **citação exata** está no PDF, na página indicada (procure o trecho no texto extraído do PDF).
- [ ] A afirmação em português **diz o mesmo** que a citação: não mais forte, não mais ampla, mesmo sentido.
- [ ] Números, unidades e condições batem com a fonte.
- [ ] O **contexto** (espécie, sistema, clima, país) está correto.
- [ ] O **nível** segue a skill graduacao-de-evidencias, e o motivo faz sentido.
- [ ] Afirmações práticas vêm de fonte que estudou ou recomenda aquela prática (não derivadas de mecanismo).
- [ ] Afirmações marcadas "só resumo" não sustentam números nem protocolos.

## Etapa 2: guia (`guia-completo.md` e `guia.mdx`)

- [ ] Toda frase com informação factual tem marca de afirmação (`[C07]` ou `{/* C07 */}`).
- [ ] Cada marca aponta para uma afirmação existente no dossiê aprovado.
- [ ] O texto não ficou mais forte que a afirmação. Sinais de alerta:
  - "reduz" virou "previne" ou "elimina";
  - "associado a" virou "causa";
  - "pode" ou "sugere" desapareceu;
  - um resultado de confinamento ou de clima temperado aparece como se valesse para pasto no Brasil;
  - um número arredondado mudou de sentido.
- [ ] A incerteza aparece como manda graduacao-de-evidencias (seção 6).
- [ ] "Controvérsias, lacunas e limitações" inclui os conflitos e lacunas do dossiê.
- [ ] O selo de evidência do guia segue a regra da seção 5 de graduacao-de-evidencias.
- [ ] Toda citação `[@chave]` existe no `.bib` e corresponde à fonte da afirmação.
- [ ] "Em 1 minuto" não traz nenhuma informação que não esteja no corpo do guia.
- [ ] Nenhuma figura copiada de artigo sem licença aberta; figuras redesenhadas citam a fonte dos dados.

## Etapa 3: resumo em PDF e slides

- [ ] Todo conteúdo está no `guia.mdx` aprovado (nada novo).
- [ ] Simplificações não mudaram o sentido nem a força das afirmações.
- [ ] Teste de conhecimento: a resposta correta é sustentada pelo guia; as alternativas erradas são claramente erradas segundo o guia.
- [ ] Números iguais aos do guia.

## Saída: `pesquisa/<guia>/verificacao.md`

Acrescente uma seção por verificação (não apague as anteriores):

```markdown
## Verificação 2 — guia.mdx — 2026-11-05
Resultado: FALHA (3 problemas)

1. guia.mdx, Práticas, passo 2: "elimina a falha de transferência" — C12 diz "reduz o risco". Afirmação mais forte que a fonte.
2. guia.mdx, Mecanismos, 2º parágrafo: frase sem marca de afirmação ("O intestino da bezerra...").
3. C19: citação não encontrada na p. 41 de lombard2020.
```

ou

```markdown
## Verificação 3 — aula.md — 2026-11-05
Resultado: APROVADO
Conferidos: 14 slides, 1 questão de múltipla escolha, 2 questões práticas.
```

Seja específico: arquivo, local, o que está escrito, o que a fonte diz. O hook do projeto bloqueia o commit se a última verificação do guia não for APROVADO.
