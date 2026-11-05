---
name: protocolo-de-busca
description: Protocolo de busca e seleção da literatura científica para um guia do portal CAA. Use sempre que for pesquisar fontes para um guia (agente pesquisador), antes de qualquer busca.
---

# Protocolo de busca

Objetivo: encontrar as melhores evidências disponíveis sobre o tema de um guia, de forma registrada e repetível, usando só fontes aceitas. Nada entra no guia sem passar por este protocolo.

## 1. Defina a pergunta

Antes de buscar, escreva em `pesquisa/<guia>/busca.md`:

- **Pergunta do guia** em uma frase (ex.: "Como o manejo do colostro afeta a transferência de imunidade passiva e a saúde de bezerras leiteiras?").
- **Elementos** (formato PICO adaptado):
  - População: espécie, categoria animal, sistema (pasto, confinamento, misto).
  - Intervenção ou exposição: a prática ou o fator estudado.
  - Comparação: o que se compara (quando houver).
  - Desfechos: o que importa para o produtor (saúde, mortalidade, produção, bem-estar, custo, ambiente).
- **Subperguntas**, uma por seção prevista do guia (mecanismos, efeito prático, protocolo, limitações).

## 2. Fontes aceitas

Somente três tipos:

1. **Artigos revisados por pares** (artigos originais, revisões, revisões sistemáticas, meta-análises).
2. **Publicações técnicas de instituições de pesquisa e extensão**: Embrapa (comunicados técnicos, circulares, documentos, boletins), universidades, institutos estaduais de pesquisa e extensão (ex.: Epagri, IDR-Paraná, Emater).
3. **Normas e diretrizes oficiais**: MAPA, legislação, consensos de sociedades científicas e veterinárias, documentos de organismos internacionais (FAO, WOAH).

Não são aceitos: teses e dissertações, resumos de congresso, sites comerciais, blogs, notícias, materiais de empresas que vendem o produto avaliado, preprints sem revisão, e conteúdo gerado por IA. Se só existir evidência desse tipo, registre a lacuna (seção 7) e não use a fonte.

## 3. Onde buscar

Busque em todas as bases abaixo, nesta ordem. Todas são abertas; use as APIs públicas.

| Base | Para quê | Acesso |
|---|---|---|
| OpenAlex | Cobertura ampla de artigos, com resumos e citações | `https://api.openalex.org/works?search=<termos>&filter=...` |
| Crossref | Conferir metadados e DOI | `https://api.crossref.org/works?query=<termos>` |
| Europe PMC | Ciências veterinárias e biomédicas, textos completos abertos | `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=<termos>&format=json` |
| SciELO | Literatura brasileira e latino-americana | `https://search.scielo.org/` |
| Embrapa Alice | Produção científica da Embrapa | `https://www.alice.cnptia.embrapa.br/` |
| Embrapa Infoteca-e | Publicações técnicas e de transferência da Embrapa | `https://www.infoteca.cnptia.embrapa.br/` |
| Unpaywall | Achar versão aberta e legal de um artigo pelo DOI | `https://api.unpaywall.org/v2/<doi>?email=<e-mail do projeto>` |

Para MAPA e diretrizes oficiais, busque diretamente nos sites oficiais (gov.br/agricultura, FAO, WOAH).

Se o JP exportar resultados do Web of Science, Scopus ou CAB Abstracts (arquivo RIS ou BibTeX em `pesquisa/<guia>/exportacoes/`), inclua-os na triagem.

## 4. Termos de busca

- Monte os termos em **inglês, português e espanhol**. A maior parte da literatura está em inglês; a brasileira e a latino-americana, em português e espanhol.
- Combine blocos com AND e sinônimos com OR. Ex.: `(colostrum OR "passive transfer") AND (calf OR calves) AND (dairy)`.
- Para cada tema, faça também uma busca focada em **sistemas a pasto e clima tropical/subtropical** (ex.: `AND (pasture OR grazing OR tropical OR Brazil)`), porque é o contexto do portal.
- Comece pelas revisões e meta-análises (filtre por tipo ou busque `review OR meta-analysis`). Depois, os estudos originais mais recentes que elas ainda não cobrem.
- Registre cada busca: base, data, string exata, filtros, número de resultados.

## 5. Triagem

1. **Título e resumo**: mantenha se responde a alguma subpergunta, é de fonte aceita e trata da espécie certa (ou de espécie próxima, marcada como evidência indireta).
2. **Prioridade**: meta-análises e revisões sistemáticas > ensaios controlados > estudos observacionais > revisões narrativas > publicações técnicas. Estudos brasileiros e a pasto sobem de prioridade dentro de cada nível.
3. **Recência**: prefira os últimos 15 anos, mas mantenha estudos clássicos que definem o tema.
4. **Quantidade**: mire em 10 a 30 fontes por guia. Menos que 5 fontes de qualidade = avise o JP antes de seguir.
5. Registre cada exclusão com o motivo, em uma linha (ex.: "excluído: confinamento total, sem dado aplicável a pasto").

## 6. Texto completo

- Para cada fonte mantida, procure a versão aberta (Unpaywall, Europe PMC, SciELO, repositórios da Embrapa).
- O que não for aberto vai para `pesquisa/<guia>/pedidos.md`: referência completa, DOI e por que a fonte é necessária. **Pare e peça ao JP** para adicionar esses PDFs à subcoleção do guia no Zotero.
- Nunca extraia achados só do resumo quando o texto completo for necessário para o dado (números, protocolos, condições do estudo). Se o PDF não vier, a fonte fica marcada como "só resumo" no dossiê e não sustenta números.

## 7. Saídas

- `pesquisa/<guia>/busca.md`: pergunta, termos, buscas registradas, contagens (encontrados → triados → mantidos), exclusões com motivo.
- `pesquisa/<guia>/pedidos.md`: PDFs a obter.
- Depois da leitura: `pesquisa/<guia>/dossie.md`, no formato da skill **dossie-de-evidencias**, com a graduação da skill **graduacao-de-evidencias**.
- Lacunas: o que a literatura não responde, especialmente para pasto e clima tropical. Lacuna não se preenche com suposição.

## Regras que não se quebram

- Nunca invente uma referência, um DOI, um número ou uma citação.
- Nunca use conhecimento próprio como fonte. Se "todo mundo sabe", ache a fonte ou registre como lacuna.
- Nunca copie PDFs para fora de `pesquisa/` (pasta privada, fora do repositório público).
