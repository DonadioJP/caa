---
name: sem-sinais-de-ia
description: Como escrever e revisar textos em português sem os sinais de texto gerado por IA reunidos pela Wikipédia (importância inflada como "desempenha um papel crucial", "serve como" no lugar de "é", "não apenas X, mas também Y", trios automáticos, gerúndio de análise no fim da frase, atribuição vaga, fecho padronizado de desafios e perspectivas, ressalvas genéricas, troca de sinônimos para o mesmo referente, negrito e listas em excesso, travessões, restos de conversa). Use sempre que escrever ou revisar texto do portal CAA (guia.mdx, Em 1 minuto, resumo, roteiro.md, esquema.md), em /montar e /roteiro, e quando o JP pedir para "tirar a cara de IA", "humanizar", "deixar mais natural" ou revisar o estilo de um rascunho, mesmo sem citar esta skill. Complementa a skill escrita-caa.
---

# Escrita sem sinais de IA

## A ideia central

Texto de IA se reconhece menos por uma palavra e mais por uma troca: o fato específico vira uma frase genérica e grandiosa. "Mediu a qualidade do colostro em 40 vacas" vira "lança luz sobre o papel crucial do colostro". O conserto quase nunca é um sinônimo. É dizer a coisa específica, com o número e a fonte, e parar.

O objetivo é um texto melhor para o produtor e para o pesquisador, e não um texto que escape de um detector. Tirar só as palavras marcadas e manter a vagueza deixa o texto tão ruim quanto antes.

## Como usar

1. Ao escrever, siga os princípios abaixo desde o começo.
2. Antes de entregar, rode o verificador:
   `node .claude/skills/sem-sinais-de-ia/verificar.mjs <arquivo>` (ou `--resumo` para só a contagem).
   Ele lista trechos para reler, com linha e tipo. Não é veredito: um trecho apontado pode estar certo no contexto, e um arquivo sem nada apontado ainda pode ter os sinais que só a leitura acha (fecho genérico, trio, troca de sinônimos).
3. Releia o texto com a lista de conferência do fim.
4. Ao revisar texto do JP, diga o problema concreto ("a frase não diz o que o estudo mediu"), e nunca "isto parece IA". Não mude o estilo dele sem ele pedir.

## Princípios

Os exemplos abaixo mostram a forma; os dados entre colchetes viriam de um achado da planilha.

### 1. Diga o que a coisa é, não o que ela representa

O sinal mais comum é inflar a importância: "marca um ponto de virada", "desempenha um papel crucial", "reflete tendências mais amplas", "abre caminho para", "deixa um legado duradouro", "sublinha a importância de", "insere-se num debate mais amplo". Apague a oração de importância e veja se algo se perdeu. Se a importância é real, mostre com um fato: um número, uma data, uma consequência medida.

- Com o sinal: "A experiência da fazenda representa um marco na transição agroecológica, evidenciando o papel crucial da diversificação."
- Melhor: "Em [11] anos, a fazenda passou de [x] para [y] culturas e reduziu [o insumo medido] em [z %] [@chave]."

Em biologia e ecologia, o exagero tem forma própria: relações com o ecossistema infladas ("o pasto é vital para o equilíbrio de todo o ecossistema") e insistência em conservação sem dado. Num portal de agroecologia esse é o risco maior. A relação ecológica entra só se a fonte a mediu ou afirmou.

### 2. Use "é", "tem", "há"

Troque "serve como", "atua como", "funciona como", "configura-se como", "representa", "ostenta", "conta com" e "apresenta" (no sentido de ter) por "é", "são", "tem", "há". "A leguminosa atua como uma importante fonte de nitrogênio" vira "A leguminosa fornece nitrogênio ao pasto". Prefira também a palavra simples: usar (não utilizar), fazer (não realizar), mostrar (não evidenciar), ter (não possuir).

### 3. Sem análise pendurada no fim da frase

O gerúndio depois de vírgula no fim da frase costuma trazer uma opinião sem fonte colada a um fato: ", contribuindo para...", ", garantindo...", ", destacando a importância de...", ", refletindo...", ", promovendo...", ", reforçando...". Corte a oração. Se o efeito é um achado, faça dele uma frase própria, com fonte. O gerúndio que descreve um modo ou um fato está certo ("as vacas ficam um dia no piquete, pastejando só a parte de cima do capim").

Não atribua à fonte uma análise que ela não fez. "O estudo destaca o legado duradouro..." com `[@chave]` só se o achado disser isso.

### 4. O fecho do parágrafo conclui, não enfeita

A escrita-caa pede que todo parágrafo feche dizendo o que os fatos mostram. É nesse fecho que o sinal mais aparece: "Isso evidencia a importância de uma abordagem integrada." O bom fecho tira uma conclusão que só aquele parágrafo permite: compara, limita, liga ao próximo ponto. Teste: se a frase caberia no fim de qualquer parágrafo do guia, ela não serve.

- Genérico: "Esses resultados reforçam o papel fundamental da diversidade nos sistemas agroecológicos."
- Específico: "Os dois estudos medem associação em [n] fazendas; nenhum testou se a diversidade causa a resiliência."

### 5. Atribuição na medida das fontes

"Estudos mostram", "especialistas afirmam", "a literatura aponta", "diversos autores" e "há consenso" com uma ou duas citações são exagero. O quantificador acompanha as fontes citadas: uma fonte, "um estudo"; duas, "dois estudos". "Há quem critique..." (forma da escrita-caa) vale para uma posição, e não vira "muitos críticos". "Como" antes de uma lista só quando a lista não é completa.

### 6. Contraste só quando o conteúdo contrasta

"Não apenas X, mas também Y", "não é X, é Y", "mais do que X, Y" e "em vez de X, Y" soam como correção de um engano que o leitor não cometeu. Afirme Y direto. O contraste fica quando ele é o próprio conteúdo: agroecológico e convencional, por quilo e por fazenda, quando as fontes comparam.

### 7. Sem trios automáticos

"Econômico, ambiental e social" pode ser a lista real (as três dimensões medidas no estudo). O sinal é o trio por hábito: três adjetivos ou três frases curtas para parecer completo. Use o número de itens que o conteúdo tem, seja um, dois ou quatro.

### 8. Lacunas e direções futuras com conteúdo

O modelo do guia tem "Controvérsias, lacunas e limitações" e "Direções futuras". O sinal é a fórmula: "Apesar dos avanços, ainda há desafios", "O futuro é promissor", "Mais pesquisas são necessárias". Diga qual lacuna, onde e por quê: "Nenhum dos estudos mediu [x] em pastagens tropicais". "Faltam estudos que..." está certo quando diz o quê.

### 9. Ressalvas concretas

O portal manda dizer quando a evidência é limitada. Diga o limite concreto: o tipo de estudo, o lugar, o número de fazendas. Evite as ressalvas de fórmula: "com base nas evidências disponíveis", "não está amplamente documentado", "deve ser entendido como... e não como...", "não permite, por si só, concluir", "é importante notar que", "vale ressaltar que". Nunca escreva que algo "não está documentado" sem conferir nos artigos do guia: seria especulação.

### 10. Um nome para cada coisa

Modelos trocam sinônimos para não repetir palavras: "as vacas", "os animais", "os bovinos", "o rebanho", "esses ruminantes", todos para o mesmo referente. Num texto técnico isso confunde, porque o leitor pensa que são coisas diferentes. Repita o termo. Mude só quando o referente muda.

### 11. Vocabulário que vira sinal quando se acumula

Uma palavra solta pode ser coincidência. Várias delas em parágrafos seguidos são sinal. A lista vale ao pé da letra: não proíbe os sinônimos, e o sentido técnico continua valendo.

- Importância: crucial, fundamental, essencial, vital, decisivo, primordial, pilar, pedra angular, marco, divisor de águas, ponto de virada.
- Verbos de ênfase: destacar, ressaltar, sublinhar, enfatizar, evidenciar, reforçar a importância, lançar luz, abrir caminho, moldar.
- Promoção: robusto, valioso, rico, vibrante, inovador, notável, renomado, abrangente, multifacetado, intrincado, sem precedentes, transformador, potencializar, alavancar, impulsionar, catalisar, fomentar, aprimorar, otimizar.
- Abstrações: cenário, panorama, jornada, tapeçaria, navegar (fora do sentido literal), no cerne de, no coração de, mergulhar, aprofundar-se.
- Conectivos de abertura (sinal fraco): além disso, ademais, nesse sentido, nesse contexto, dessa forma, vale ressaltar, cabe destacar, em suma, em última análise, de modo geral.

Os termos técnicos da agroecologia ficam: resiliência, sinergia, diversidade, integração, autonomia, holístico, ecossistema, robustez (no melhoramento animal), quando usados no sentido dos quadros de princípios e com fonte. "Sinergia" e "resiliência" são princípios do HLPE, e não enfeites.

### 12. Formatação e restos de conversa

- Títulos só com a inicial maiúscula, além dos nomes próprios: "Saúde que vem do sistema", e nunca "Saúde Que Vem do Sistema".
- Negrito raro: não destaque cada termo-chave.
- Listas em que todo item começa com "**Título:** explicação" são sinal forte quando viram o jeito padrão de escrever. Em A ciência por trás, escreva em parágrafos; lista só para itens paralelos.
- Seção que só contém subseções, sem texto próprio: evite, exceto nas seções fixas do modelo do guia.
- Travessão: segundo a análise citada pela Wikipédia (julho de 2026), o Claude usa mais travessões que escritores profissionais. No texto do portal, use vírgula, parênteses ou dois-pontos. A meia-risca de intervalo (2010–2020) continua.
- Sem seção "Conclusão" nem parágrafo final que repete o que já foi dito ("Em suma, ...").
- Nunca entram no texto: emoji, exclamação, "Claro", "Espero que ajude", "Aqui está", "Se quiser, posso...", campos por preencher ("[inserir]", "2025-xx-xx"). A marca do portal `[referência a confirmar]` é outra coisa e fica.

## O que não é sinal

Não corrija:

- gramática correta e tom formal, porque A ciência por trás é formal por regra;
- um "além disso" isolado, que é sinal fraco;
- frases com "é", "tem" e "há", palavras simples, "tende a" e "em geral" quando a evidência pede, afirmações categóricas com fonte ("foi o primeiro estudo a..."), que são marcas de escrita humana;
- português do Brasil com termos de campo, que é o estilo do portal;
- contraste, trio ou termo técnico que é o conteúdo da fonte.

Corrigir demais também estraga: o texto fica truncado, sem conectivos, e perde a lógica. Corrija a vagueza, não a fluência.

## Lista de conferência

- Rodei o verificador e reli cada trecho apontado.
- Nenhuma frase de importância sem fato ("papel crucial", "marco", "legado").
- Nenhum gerúndio de análise no fim da frase sem fonte.
- Cada fecho de parágrafo diz algo que só aquele parágrafo permite.
- Quantificadores ("vários estudos", "autores") batem com as citações.
- Lacunas e ressalvas dizem o quê, onde e por quê.
- O mesmo referente tem o mesmo nome em todo o texto.
- Sem travessão, emoji, exclamação, restos de conversa ou campos por preencher.
- Títulos só com a inicial maiúscula; negrito e listas na medida.

## Fonte

Adaptado de "Wikipédia:Sinais de texto gerado por inteligência artificial" (pt.wikipedia.org, CC BY-SA 4.0), versão lida em 25/12/2026. A própria página avisa que as listas de palavras vêm de estudos em inglês e que traduzi-las não prova a mesma frequência em português. Por isso a lista desta skill aponta lugares para reler, e não proíbe palavras.
