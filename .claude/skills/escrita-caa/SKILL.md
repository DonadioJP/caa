---
name: escrita-caa
description: Voz, estilo e regras de escrita do portal Criação Animal Agroecológica. Use ao escrever ou editar qualquer texto que vai para o site, o resumo em PDF ou o roteiro de vídeo.
---

# Escrita do portal CAA

## Para quem escrevemos

Produtores rurais, estudantes, extensionistas e pesquisadores no Brasil. O leitor mais exigente em clareza é o **produtor lendo no celular**, muitas vezes no campo e com sinal fraco. O leitor mais exigente em rigor é o **pesquisador**. O texto precisa servir aos dois.

## Idioma

- Português do Brasil, com termos de campo usados no país: piquete, PRV, recria, ordenha, novilha, vaca seca, cocho, bebedouro, sal mineral, capineira, terra roxa.
- Termo técnico na primeira vez: explique em palavras simples entre vírgulas ou parênteses ("imunoglobulinas, os anticorpos do colostro,").
- Unidades do Sistema Internacional e as de uso corrente no Brasil (L, kg, °C, ha, UA quando a fonte usar). Vírgula decimal (2,5 L).
- Nomes científicos em itálico na primeira menção.

## Voz por seção

| Seção | Pessoa | Tom |
|---|---|---|
| A ciência por trás | Terceira pessoa | Formal, preciso, acessível. Como um bom artigo de revisão escrito para quem não é da área. |
| Práticas no campo | Imperativo ("Ordenhe", "Meça", "Registre") | Direto, passo a passo. |
| Em 1 minuto | Terceira pessoa ou imperativo | Frases curtas, sem citação. |
| Caderno de Campo | Primeira pessoa | Narrativo, pessoal. Escrito só pelo JP; agentes deixam vazio. |

## Frases e parágrafos

- Frases de até 25 palavras.
- **Todo parágrafo tem introdução, desenvolvimento e conclusão**: abre com a ideia, desenvolve com os fatos e fecha dizendo o que isso mostra. Nunca um parágrafo de uma ou duas frases. Em geral, de 3 a 6 frases.
- **Nada de fato solto.** Cada número ou dado serve ao argumento do parágrafo e é explicado. Errado: "Em entrevistas na África, 57% definiram agroecologia como agricultura que não prejudica o ambiente." jogado sem dizer o que isso mostra nem por que importa.
- Uma ideia por frase. A informação mais importante primeiro.
- Voz ativa ("A vaca absorve" e não "É absorvido pela vaca").
- Números concretos em vez de adjetivos ("nas primeiras 6 horas" e não "rapidamente"), sempre com fonte.
- Prefira verbos a substantivos abstratos ("avaliar o colostro" e não "a realização da avaliação do colostro").

## Citações (regra do JP)

- **Sem citação direta.** Nunca o autor como sujeito da frase: nada de "Para Loconto e Fouilleux, ...", "Dumont e colaboradores propõem ...", "Segundo Hernandez, ...", "Os dados vêm do estudo de Hernandez". Escreva a ideia e ponha a fonte no fim: "São propostos cinco princípios para sistemas de produção animal agroecológicos (Dumont et al., 2013):".
- Quando for posição ou crítica, e não resultado, diga isso sem nomear o autor no texto: "Há quem critique ...", "Uma das críticas é ...", com a fonte no fim.
- **Mesma fonte, uma citação por parágrafo**, no fim do trecho que ela sustenta. Nunca repetir a mesma citação em frases seguidas. Várias fontes no mesmo parágrafo: cite onde a fonte muda, ou todas juntas no fim.
- **Não cite em toda frase.** Contexto geral, ligações entre ideias e conclusões do próprio texto ficam sem citação. A citação vai onde o leitor precisa conferir um dado, um número ou uma posição específica.
- As marcas `{/* A07 */}` continuam em toda frase factual: são invisíveis no site e servem só à conferência.
- **Citação de segunda mão é bem-vinda.** Se um artigo do guia cita outro autor com uma frase útil, cite o autor original diretamente (Gliessman, 2006), e não o artigo que o citou. A referência original vem copiada da lista de referências do artigo (nunca inventada) e entra no `.bib`; o "Achado principal" dela é a ideia como o artigo a apresenta. Na planilha, o achado fica com a chave do artigo lido e a coluna `cita_original` com a chave do autor original.
- **Nunca escreva "citado por"**, nem no texto nem no "Achado principal" do frontmatter. A obra original é citada como se tivesse sido lida; o JP busca o PDF depois ou confere a referência no Zotero.
- **"A literatura", e não "as fontes"**, quando o texto fala do conjunto de artigos: "A literatura recomenda ...", "A conclusão mais forte da literatura ...".

## Ficar no tema do guia

- Cada guia responde a uma pergunta (o título). Tudo no texto, incluindo o Em 1 minuto e as lacunas, fala dessa pergunta.
- Não traga recortes de outro guia: num guia de fundamentos ("O que é agroecologia?"), nada de "faltam comparações em propriedades leiteiras" ou de dados de leite. Lacunas e limites são as do tema do guia.

## Rigor

- Toda informação factual vem de um achado marcado "sim" na planilha, com marca `{/* A07 */}`. Ver skill planilha-de-achados.
- A força da frase acompanha o nível da evidência (skill graduacao-de-evidencias, seção 6).
- Evidência de outro sistema ou clima é identificada: "Em estudos com vacas confinadas nos EUA...".
- Perspectiva agroecológica é bem-vinda, mas quando for posição e não evidência, diga ("Do ponto de vista agroecológico, ...") e nunca a apresente como resultado de pesquisa.
- Sem exageros: nada de "revolucionário", "milagroso", "o melhor", "fundamental" sem fonte.

## O que não usar

- Emoji.
- Pontos de exclamação.
- Perguntas retóricas no texto científico.
- Clichês ("nos dias de hoje", "cada vez mais", "é de suma importância").
- Linguagem de venda ou recomendação de marcas comerciais.
- Generalizações sobre produtores ("o produtor não sabe...").
- Os sinais de texto gerado por IA (importância inflada, "serve como" no lugar de "é", gerúndio de análise no fim da frase, trios automáticos, travessões, ressalvas de fórmula): ver a skill sem-sinais-de-ia, que tem também um verificador.

## Acessibilidade

- Títulos de seção que dizem o que vem ("Quanto colostro fornecer" e não "Quantidade").
- Listas para itens paralelos; tabelas só quando o leitor compara.
- Texto alternativo em toda figura, descrevendo o que ela mostra (não "figura 1").
- Links com texto que diz para onde levam ("guia de Cama e conforto" e não "clique aqui").
