# Criação Animal Agroecológica (CAA)

Portal educativo, aberto e em português do Brasil sobre produção animal em bases agroecológicas, para produtores, estudantes, pesquisadores e extensionistas. Começa pela bovinocultura de leite a pasto e foi feito para crescer para outras espécies. Cada guia tem quatro produtos: o guia (referência longa), o vídeo (cerca de 15 min), os slides (até 50) e o resumo em PDF (1 página). O plano completo está em `documentos/projeto.md`. Autor: João Pedro Donadio (JP), engenheiro agrônomo e pesquisador.

## Como trabalhar com o JP

- O JP escreve em inglês ou em português: responda na língua da mensagem dele.
- Todo o conteúdo do site, os comentários do código, os nomes de arquivos, pastas e variáveis são em **português do Brasil**.
- O JP faz doutorado e trabalha no portal quando pode, sem cronograma fixo. Prefira entregas pequenas e completas a grandes mudanças pela metade.
- Explique em linguagem simples o que mudou e como ver o resultado (`npm run dev`).
- Faça commits pequenos, com mensagem em português que diga o que mudou.

## Comandos

```bash
npm install        # uma vez, e sempre que package.json mudar
npx playwright install chromium   # uma vez: navegador dos PDFs e dos PNGs da marca
npm run dev        # site local em http://localhost:4321, mostra rascunhos
npm run check      # erros de tipo e de esquema: rode antes de cada commit
npm run build      # site final em dist/ + resumos em PDF + slides em PDF e PowerPoint + índice de busca (Pagefind)
npm run preview    # abre o site final; a busca só funciona aqui
node marca/gerar-marca.mjs   # regenera os SVGs da marca em public/marca/
node marca/gerar-png.cjs     # regenera os PNGs da marca (usa Playwright)
```

Antes de dar uma tarefa por concluída: `npm run check` sem erros e `npm run build` completo.

## Stack

Astro (site estático) + MDX, Reveal.js (aulas), rehype-citation (citações a partir de `bibliografia/biblioteca.bib`, exportado do Zotero), Pagefind (busca), fontes Alegreya e Alegreya Sans via @fontsource, Shinylive para as calculadoras em R. Node 22 ou mais novo.

## Estrutura e convenções

- **Um guia = uma pasta.** `src/content/guias/<seção>/<subseção>/<slug>/` contém `guia.mdx` (obrigatório), `aula.md` (slides), `roteiro.md` (roteiro do vídeo, não publicado), `caderno.md` (Caderno de Campo, opcional) e `imagens/`. O caminho da pasta é o endereço do guia e define a seção; não repita isso no frontmatter.
- **Esquema** de todo o conteúdo: `src/content.config.ts`. Mudou um campo? Atualize o esquema, os guias existentes e o README.
- **Taxonomia**: `src/data/taxonomia.ts` define seções, guias planejados (`planejados`) e materiais (`materiais`: ferramentas, Open Machines, apresentações, histórias). O slug planejado deve ser igual ao nome da pasta do guia.
- **Mapa da página inicial**: destinos em `src/data/mapa.ts`, desenho em `src/components/marca/MapaPropriedade.astro`.
- **Calculadoras**: `src/data/ferramentas.yaml`; código R em `ferramentas-shiny/<id>/app.R`, exportado com shinylive para `public/ferramentas/<id>/`.
- **Componentes do guia** (usáveis no MDX sem importar): `Protocolo`, `Checklist`, `Dica`, `Aviso`, `ExemploReal`, `ArvoreDeDecisao`. Ficam em `src/components/guia/` e são registrados em `src/components/guia/index.ts`.
- **Lista de guias**: `guias.csv` (um por linha: descrição, situação, endereço). `npm run guias` atualiza a situação e mantém as descrições e as colunas do JP. Rode depois de mudar a situação de um guia ou a taxonomia.
- **Painel de produção** em `/painel/`: compara o planejado com o publicado.
- Rascunhos (`rascunho: true`) aparecem só no `npm run dev`.
- **Fotos do JP**: biblioteca privada em `fotos/` (fora do git), com `fotos/catalogo.csv` (autor, licença, pessoas, autorização). Procure ali antes de pedir fotos ao JP. Para usar uma foto, copie para `imagens/` do guia com no máximo 1600 px e sem metadados (`ffmpeg -i <original> -vf "scale='min(1600,iw)':-2" -map_metadata -1 -q:v 3 <cópia>.jpg`), com a legenda do catálogo, e anote em `usada_em`. Só fotos com autor e licença anotados; pessoas reconhecíveis só com autorização.

## Modelo de guia (definido pelo JP)

Cada guia tem o seu esquema, escrito pelo JP a partir de `documentos/modelo-de-esquema.md`. Obrigatórios em todos: Em 1 minuto, selo de evidência e Referências. O restante abaixo é a base, e o esquema do guia pode mudá-la.

Ordem: cabeçalho (título, tags) → botões "Ver slides" e "Resumo em PDF" → **A ciência por trás** → **Práticas no campo** → **Exemplo real** → **Calculadora** → **Referências** → **Caderno de Campo** (opcional, em `caderno.md`; o layout o põe sempre no fim da página).

- *A ciência por trás*, com subestrutura sugerida: Contexto e importância; Mecanismos; Resumo das evidências; Controvérsias, lacunas e limitações; Direções futuras.
- *Práticas no campo*: protocolos numerados, métodos e equipamentos, checklists, árvores de decisão (`<ArvoreDeDecisao arvore={{ pergunta, sim, nao }}>`, folhas com `acao`; funciona sem JavaScript), dicas, links para guias relacionados.
- *Exemplo real*: componente `<ExemploReal>` com `tipo="video"` (URL de incorporação do PeerTube, título, legenda), `tipo="entrevista"` (citação no corpo; nome, função, local) ou `tipo="estudo"` (título, contexto, feito, resultados). Cor `--ceu`.
- *Referências*: tabela gerada automaticamente com Referência (APA), Achado principal e Link (DOI). O achado vem do campo `achados` do frontmatter (chave do `.bib` → frase curta); se faltar, a tabela mostra "—" e o build avisa. As citações no texto levam à linha da referência.
- Cada guia tem "Em 1 minuto" (2 a 5 frases para o produtor) e um selo de evidência (`forte`, `moderada`, `limitada`, `posicionamento`).
- Um guia pode ser publicado só com texto e referências e ganhar aula, calculadora e vídeo depois.

**Slides** (`aula.md`, Reveal.js): até 50, sempre no mesmo modelo, sem teste de conhecimento. Capa, pontos-chave e o último slide de contato (`src/data/contato.ts`, igual em todos) são gerados; o autor escreve o miolo, uma parte por seção do guia. Sempre com esquemas e gráficos feitos pelo Claude (um por seção, no mínimo) e fotos propostas ao JP, que as consegue; nenhum slide com uma frase só. Sem marca d'água nem assinatura pessoal; livres para usar (CC BY-SA). O build gera também o PDF e o PowerPoint editável para baixar (`scripts/gerar-slides.mjs`, com PptxGenJS).

**Vídeo**: sobre o tema, e não sobre o guia (nunca o menciona), com exemplos práticos; cerca de 15 minutos. O JP não aparece: grava só a narração em áudio, sobre esquemas, gráficos, fotos, capas e cartelas que mudam a cada 20 a 30 s. O roteiro (`roteiro.md`, skill roteiro-de-video) é em tópicos por bloco: a ideia, os pontos, as fontes, o que mostrar e a duração. Não é texto para ler. A edição (skill edicao-de-video) é montada no FilmCraft (código aberto), num projeto que o JP abre e muda.

**Resumo em PDF**: A4, uma página, tema claro, gerado no build para todo guia publicado: título, mensagem científica principal (`resumo.mensagem`, ou a `descricao`), pontos práticos (o "Em 1 minuto"), diagrama opcional (`resumo.diagrama`, `resumo.legenda`), link e QR code do guia. Página-fonte em `src/pages/resumos/[...slug].astro`; `scripts/gerar-resumos.mjs` faz o PDF com Playwright e para o build se passar de uma página. Texto de no mínimo 9 pt; o tamanho do arquivo não tem limite.

## Escrita

- *A ciência por trás*: terceira pessoa, formal e rigorosa, acessível a leigos sem perder profundidade. Perspectiva agroecológica sempre apoiada em evidências, deixando claro o que é posicionamento.
- Citações no formato (Autor et al., Ano), escritas como `[@chave]` (sintaxe Pandoc), com DOI ou link estável no `.bib`.
- Sempre indique quando a evidência é limitada.
- *Práticas no campo*: direto, verbos no imperativo.
- *Caderno de Campo*: o único lugar em primeira pessoa e em tom narrativo.
- Termos de campo do Brasil (piquete, PRV, recria, ordenha). Sem emoji. Sem pontos de exclamação.
- **Nunca invente referências, dados ou números.** Se faltar a fonte, deixe `[referência a confirmar]` e avise o JP. Textos de exemplo devem ser marcados como tal.

## Identidade visual

Conceito: **o corte da paisagem** (céu, pasto, solo). Tokens em `src/styles/global.css`, com temas Dia (claro) e Anoitecer (escuro).

- `--pasto` (verde) = marca e prática: botão principal, Em 1 minuto, Protocolo.
- `--ceu` (azul) = aprender: links, foco do teclado, slides, vídeo, calculadora.
- `--terra` (marrom, terra roxa) = o campo: Dica, Checklist, Caderno de Campo, selo de evidência.
- `--sol` (âmbar) = só avisos.
- `--ilu-*` = só ilustração (símbolo, paisagem, mapa). Nunca texto.
- Títulos em Alegreya, texto em Alegreya Sans (19 px, entrelinha 1,6).
- Um raio (`--raio`, 8 px). Sem sombras, exceto o menu aberto. Sem barras coloridas no topo ou na lateral de cartões (exceto a borda do Aviso). Sem gradientes, sem emoji como ícone.
- Todo texto com contraste mínimo de 4,5:1 nos dois temas. Teste os dois temas e a largura de celular (400 px) a cada mudança visual.
- As aulas são sempre no tema claro.
- O desenho do símbolo e da paisagem fica em `marca/simbolo.mjs` e `marca/paisagem.mjs`. Não edite `public/marca/` à mão: rode os geradores.

## Público e acessibilidade

Produtores rurais no celular, com sinal fraco. Páginas leves, nada que dependa de JavaScript para o conteúdo principal, imagens otimizadas, alvos de toque grandes, navegação por teclado com foco visível.

## Código aberto (princípio do projeto)

- Conteúdo sob CC BY-SA 4.0, código sob GPL-3.0-or-later, fontes sob SIL OFL. Veja `licencas/README.md`.
- **Só adicione dependências de código aberto**, com licença compatível (MIT, BSD, Apache-2.0, ISC, MPL, LGPL, GPL). Confira a licença antes de instalar e avise o JP.
- Nada de serviços proprietários de rastreamento, anúncios ou CDNs de terceiros para fontes e scripts: tudo é servido pelo próprio site.
- Imagens de terceiros só com licença aberta (CC BY, CC BY-SA, CC0, domínio público), com fonte e licença na legenda.
- Hospedagem prevista: Codeberg Pages (ou GitHub Pages). Vídeos no PeerTube (CAATube).

## Pendências

A lista atualizada fica no fim do `README.md`. O modelo de guia está completo (Caderno de Campo no fim da página, tabela de referências com achado principal, Exemplo real, Árvore de decisão, Resumo em PDF).

## Produção de guias

O JP escolhe os artigos, ajusta o esquema e aprova o texto; o Claude propõe o esquema, escreve e confere.

1. **JP**: põe os artigos (cerca de 40), com PDF, na pasta do guia no Zotero.
2. `/esquema <guia>`: o Claude lê os artigos e propõe `pesquisa/<caminho>/esquema.md`, curto: títulos das partes, um ou dois parágrafos sobre cada uma e o selo proposto (modelo: `documentos/modelo-de-esquema.md`).
3. **JP**: diz o que mudar, até aprovar o esquema.
4. `/montar <guia>`: o agente **extrator** anota os achados na planilha interna `achados.csv` (todos "sim"; o JP não marca), e o Claude escreve o `guia.mdx` (rascunho) seguindo o esquema; o script confere e o agente **conferente** lê uma vez. Erro de conteúdo é corrigido uma vez; o resto vai para o JP.
5. **JP**: lê e edita, ou pede mudanças, até aprovar; então escreve a linha "Aprovado pelo JP" em `pesquisa/<caminho>/aprovacao.md`.
6. `/publicar <guia>`.
7. `/slides <guia>` (agente **aulas**, até 50 slides, PDF e PowerPoint).
8. `/roteiro <guia>` (roteiro do vídeo em tópicos).
9. **JP** grava a narração em áudio; `/editar-video <guia>` monta o vídeo no FilmCraft, e o JP ajusta o projeto.

- Todo conteúdo factual vem de um achado da planilha, tirado de um artigo do guia, com página e citação. Nada de conhecimento próprio. Não buscar artigos sem o JP pedir.
- Só o JP escreve `aprovacao.md`: nunca crie nem edite esse arquivo. Um hook bloqueia o commit de guia publicado sem ele. Isentos: `.claude/hooks/isentos.txt`.
- Tamanho: referência longa, sem limite de palavras, com cerca de 40 referências. Várias fontes podem sustentar a mesma afirmação; o guia não precisa dizer tudo o que cada artigo diz.
- `pesquisa/` e `videos/` são privados. A planilha pública (`achados.csv` na pasta do guia, gerada com `node scripts/achados.mjs publicar <caminho>`) não leva as citações exatas nem as observações do JP, e aparece para baixar abaixo das Referências.
- Zotero: uma pasta por guia em `CAA > seção > guia`. O `biblioteca.bib` já inclui os itens das subpastas; deixe desmarcado "Export all child collections", que só cria um arquivo vazio por pasta. PDFs e notas são lidos com `scripts/zotero.mjs`, com o Zotero aberto. Taxonomia nova: rode `node scripts/gerar-colecoes-zotero.mjs` e cole o resultado no Zotero.
- O guia de colostro foi feito com o processo antigo e está parado como rascunho; dossiê e verificações estão em `processo-antigo/`, na pasta dele em `pesquisa/`. As marcas `{/* C001 */}` são desse dossiê.
