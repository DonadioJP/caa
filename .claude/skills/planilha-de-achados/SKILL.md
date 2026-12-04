---
name: planilha-de-achados
description: Formato da planilha de achados de um guia do portal CAA (pesquisa/<caminho>/achados.csv). Use ao extrair achados dos artigos (extrator), ao escrever o guia a partir deles (/montar) e ao conferi-lo (conferente).
---

# Planilha de achados

A planilha liga cada fato do guia a um artigo e a uma página. É a base interna do Claude para escrever o guia: o JP não precisa marcá-la. Se um fato não está num achado marcado "sim", ele não entra no guia, no PDF nem nos slides.

CSV em UTF-8 com BOM, separado por vírgula, com aspas nos campos que tiverem vírgula, aspas ou quebra de linha. Crie com `node scripts/achados.mjs novo <caminho>` e confira com `node scripts/achados.mjs conferir <caminho>`.

| Coluna | Conteúdo |
|---|---|
| `id` | A01, A02... Não reaproveite nem renumere |
| `usar` | O extrator preenche "sim". O JP pode trocar por "não" para tirar um achado |
| `secao` | Código do esquema (S1, S2...) |
| `chave` | Chave do artigo em `biblioteca.bib` |
| `referencia` | Autor et al. (Ano), como no `.bib` |
| `doi` | DOI ou link |
| `achado` | Uma ideia, em português, com número e unidade quando houver |
| `contexto` | Raça ou categoria, sistema, país, clima |
| `tipo_de_estudo` | Como no artigo |
| `limites` | O que enfraquece o achado ou impede levá-lo a pasto no Brasil |
| `nivel` | Forte, Moderada ou Limitada, segundo graduacao-de-evidencias |
| `pagina` | Sempre com "p." ("p. 12-15"; sem isso o Excel troca por data) |
| `citacao` | Trecho exato e curto, no idioma original. Dois trechos: separe com ` / ` |
| `cita_original` | Opcional. Quando o achado é de segunda mão (o artigo cita outro autor), a chave do autor original, com a referência copiada da lista do artigo para o `.bib`. O guia pode então citar o original. Ver escrita-caa |
| `observacao_jp` | **Só o JP preenche** |

## Regras de extração

- Só os artigos da pasta do guia no Zotero. **2 a 6 achados por artigo**, já que o guia tem cerca de 40 artigos,, e só os que respondem a uma pergunta do esquema. Artigo que não responde a nenhuma: diga isso, sem achado.
- O achado diz o mesmo que a citação: nem mais forte, nem mais amplo. "Associado a" não vira "causa". Número igual ao da fonte.
- Leia métodos, resultados e discussão; não tire número do resumo. O que o artigo só cita de outro é achado de revisão: diga em `limites`.
- Prática só de fonte que estudou ou recomenda aquela prática.
- Resultados que se contradizem viram achados separados, e o conflito vai para o relatório.
- Nada de conhecimento próprio.

## No texto do guia

- Toda frase factual termina com a marca `{/* A07 */}` (ou `{/* A07, A12 */}`), invisível no site. A citação `[@chave]` segue a skill escrita-caa: uma vez por parágrafo para a mesma fonte, no fim, sem nomear o autor no texto.
- Nunca afirme que "as fontes não dizem" algo. Lacuna é só a que está no esquema do JP ou num achado. Se o guia não orienta um ponto, escreva "este guia ainda não orienta...".
- Ao cortar, nunca tire ressalva, conflito nem contexto do estudo, e nunca junte duas fontes numa frase que só uma sustenta.
- Todo número tem de estar num achado da marca.
