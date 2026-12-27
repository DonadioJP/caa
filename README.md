# Criação Animal Agroecológica

> Projeto aberto. Conteúdo sob **CC BY-SA 4.0**, código sob **GPL-3.0-or-later**, fontes sob **SIL OFL**. Detalhes em [licencas/](licencas/README.md); para participar, veja [documentos/contribuindo.md](documentos/contribuindo.md).

Portal educativo sobre produção animal em bases agroecológicas. Cada guia tem três produtos: o guia (referência longa), o vídeo (cerca de 15 min) e o resumo em PDF (1 página). Veja [documentos/projeto.md](documentos/projeto.md).
Feito com [Astro](https://astro.build): o conteúdo é escrito em Markdown/MDX, e o site é gerado como páginas estáticas, leves e rápidas no celular.

## Rodar no computador

```bash
npm install
npx playwright install chromium   # uma vez: o navegador que gera os PDFs
npm run dev        # site local em http://localhost:4321, mostra rascunhos
npm run build      # gera o site final em dist/ + resumos em PDF + índice de busca
npm run preview    # abre o site final (a busca só funciona aqui)
npm run check      # confere erros de tipo e de esquema
npm run guias      # atualiza guias.csv, a lista de guias
```

## Estrutura

```
caa/
├── guias.csv                  ← LISTA DE GUIAS: descrição e situação de cada um (npm run guias)
├── documentos/                ← plano do projeto, modelo de esquema, como contribuir
├── licencas/                  ← licenças do conteúdo, do código e das fontes
├── pesquisa/                  ← privada: esquema, planilha e artigos de cada guia
├── bibliografia/
│   ├── biblioteca.bib         ← exportação automática do Zotero (Better BibTeX)
│   ├── apa.csl                ← estilo de citação
│   └── locales-pt-BR.xml      ← termos em português ("et al.", "In", etc.)
├── marca/                     ← desenho e geradores da marca
├── scripts/                   ← Zotero, planilha de achados, lista de guias, PDFs
├── ferramentas-shiny/         ← código R das calculadoras (exportadas com shinylive)
├── public/                    ← arquivos servidos como estão (favicon, ferramentas, PDFs)
└── src/
    ├── content.config.ts      ← ESQUEMA: os campos de cada tipo de conteúdo
    ├── data/
    │   ├── taxonomia.ts       ← árvore de seções + guias planejados
    │   └── ferramentas.yaml   ← lista de calculadoras
    ├── content/
    │   ├── guias/             ← um guia = uma pasta (veja abaixo)
    │   └── builds/            ← Open Machines
    ├── components/guia/       ← Protocolo, Checklist, Dica…
    ├── layouts/               ← Base (todas as páginas) e Guia (template do guia)
    ├── lib/                   ← funções auxiliares
    ├── pages/                 ← rotas do site
    └── styles/                ← paleta e temas Dia e Anoitecer
```

## Um guia = uma pasta

O caminho da pasta é o endereço do guia **e** define a seção. Não é preciso repetir área, sistema ou categoria no frontmatter.

```
src/content/guias/producao/bovinocultura-leite/bezerras/colostro/
├── guia.mdx       → a página do guia                      (obrigatório)
├── achados.csv    → planilha pública de achados, para baixar (opcional, gerada)
└── imagens/       → figuras usadas no guia
```

Endereços gerados:

- Guia: `/producao/bovinocultura-leite/bezerras/colostro/`
- Resumo em PDF: `/resumos/producao/bovinocultura-leite/bezerras/colostro.pdf`

### guia.mdx

Campos principais do frontmatter (a lista completa está em `src/content.config.ts`):

| Campo | O que é |
|---|---|
| `titulo`, `descricao` | Título e 1–2 frases de resumo |
| `emUmMinuto` | 2 a 5 pontos essenciais, para o produtor |
| `evidencia` | `forte`, `moderada`, `limitada` ou `posicionamento` |
| `achados` | Achado principal de cada referência citada (chave do `.bib` → frase curta) |
| `resumo` | Para o PDF de uma página: `mensagem`, `diagrama`, `legenda`, `corte` e `nota` (todos opcionais) |
| `nivel` | `introdutorio`, `intermediario` ou `avancado` |
| `tags` | Viram páginas `/tags/<tag>/` |
| `video` | Status, formato e URL do PeerTube |
| `calculadora` | id de uma ferramenta em `ferramentas.yaml` |
| `relacionados`, `builds` | Ligações com outros guias e Open Machines |
| `rascunho: true` | Aparece só no `npm run dev` |

No corpo, use os componentes sem importar nada:

```mdx
<Protocolo titulo="Fornecimento de colostro">
1. Primeiro passo
2. Segundo passo
</Protocolo>

<Checklist titulo="Antes de fornecer">
- Item que o leitor pode marcar no celular
</Checklist>

<Dica>Truque de campo.</Dica>
```

Na seção **Exemplo real** (entre Práticas no campo e a Calculadora), use `<ExemploReal>` em uma de três variantes:

```mdx
<ExemploReal tipo="video" url="https://peertube.watch/videos/embed/<id>"
  titulo="Ordenha do colostro" legenda="Onde e quando foi gravado." />

<ExemploReal tipo="entrevista" nome="Nome" funcao="Produtora de leite" local="Município (UF)">
O trecho da entrevista vai aqui dentro.
</ExemploReal>

<ExemploReal tipo="estudo" titulo="Título do caso"
  contexto="Quem, onde, qual era o problema."
  feito="O que foi feito."
  resultados="O que se observou." />
```

Para decisões no campo, use `<ArvoreDeDecisao>`: perguntas de sim/não que levam a uma ação recomendada. Cada nó tem `pergunta`, `sim` e `nao`, ou é uma folha com `acao`:

```mdx
<ArvoreDeDecisao titulo="A bezerra já mamou?" arvore={{
  pergunta: "A bezerra mamou sozinha?",
  sim: { acao: "Registre o horário na ficha." },
  nao: {
    pergunta: "Há colostro bom da mãe?",
    sim: { acao: "Forneça com mamadeira." },
    nao: { acao: "Use colostro congelado." },
  },
}} />
```

Sem JavaScript a árvore aparece inteira, em blocos Sim/Não que abrem e fecham; com JavaScript, uma pergunta por vez, com as respostas dadas e o botão "Recomeçar".

Citações como no Quarto: `[@godden2008]`. As referências citadas aparecem automaticamente no fim da página, numa tabela com três colunas: Referência (APA), Achado principal e Link (DOI ou URL). O achado vem do frontmatter:

```yaml
achados:
  godden2008: "Frase curta com o achado principal."
```

Se faltar o achado de uma referência citada, a tabela mostra "—" e o `npm run build` avisa no terminal. No celular, cada referência vira um cartão.

### Resumo em PDF

Todo guia publicado ganha um PDF A4 de uma página, gerado no `npm run build`, no tema claro: título, mensagem científica principal, pontos práticos (o "Em 1 minuto"), um diagrama opcional, o link do guia e um QR code para ele. O botão "Resumo em PDF" fica no cabeçalho do guia.

```yaml
resumo:
  mensagem: "A mensagem científica principal, em 1 a 3 frases."   # sem ela, usa a descricao
  diagrama: ./imagens/figura.svg                                  # opcional; SVG fica mais leve
  legenda: "O que a figura mostra."
```

**O corte da paisagem.** Com `resumo.corte`, o PDF troca os pontos práticos e o diagrama por um desenho da propriedade em três camadas (céu, pasto e solo, com árvores, galpão, produtor e vacas no horizonte), com os itens do guia em cada camada:

```yaml
resumo:
  corte:
    menos: { rotulo: "Menos insumos externos", texto: "concentrado · adubo nitrogenado · remédios" }   # opcional
    mais: { rotulo: "Mais funções da propriedade", texto: "pasto · leguminosas · reciclagem · prevenção" } # opcional
    ceu: { titulo: "princípios sociais", itens: ["Conhecimento construído em conjunto", "..."] }   # 1 a 5 itens
    pasto: { titulo: "princípios ecológicos", itens: ["Saúde que vem do sistema", "..."] }
    solo: { titulo: "ciclos", itens: ["Reciclagem de nutrientes", "..."] }
    legenda: "Uma frase sob o desenho."   # opcional
  nota: "O que se sabe, numa frase."      # opcional; aparece sob o corte, em "O que se sabe"
```

Como funciona: a página `/resumos/<guia>/` tem o tamanho exato de um A4; depois do `astro build`, `scripts/gerar-resumos.mjs` a abre no Chromium (Playwright) e salva `/resumos/<guia>.pdf`. O build **para com erro** se um resumo passar de uma página. O tamanho do arquivo não tem limite, e o texto tem no mínimo 9 pt. No `npm run dev` não há PDF: o botão abre a página do resumo, que mostra como o PDF vai ficar.

## Identidade visual

O conceito é **o corte da paisagem**: céu, pasto e solo. Cada camada tem uma função na interface:

| Camada | Token | Função |
|---|---|---|
| Pasto (verde) | `--pasto` | a marca e a prática: botão, "Em 1 minuto", Protocolo |
| Céu (azul) | `--ceu` | aprender: links, vídeo, calculadora |
| Terra (marrom) | `--terra` | o campo: Dica, Checklist, selo de evidência |
| Sol (âmbar) | `--sol` | só avisos |

- Cores, fontes e escala: `src/styles/global.css` (temas Dia e Anoitecer). Todo texto passa contraste AA.
- Fontes: Alegreya (títulos) e Alegreya Sans (texto), servidas pelo próprio site.
- O desenho do símbolo e da paisagem fica em `marca/simbolo.mjs` e `marca/paisagem.mjs`; o site e os arquivos da marca usam o mesmo desenho.
- Para regenerar os arquivos da marca em `public/marca/` e o favicon:

```bash
node marca/gerar-marca.mjs   # SVGs (texto em contornos)
node marca/gerar-png.cjs     # PNGs (ícone 180/512, assinaturas)
```

## Mapa da propriedade (página inicial)

A paisagem da página inicial é um mapa clicável (`src/components/marca/MapaPropriedade.astro`). Os destinos ficam em `src/data/mapa.ts`:

| Elemento | Seção |
|---|---|
| Sol e nuvem | Clima e Ambiente |
| Casa | Gestão, Economia e Sociedade |
| Galpão e silo | Infraestrutura e Equipamentos |
| Árvore | Árvores e Sistemas Silvipastoris |
| Vaca | Bovinocultura de Leite a Pasto |
| Bezerra | Bezerras |
| Cerca elétrica | Manejo do Pastoreio |
| Pasto | Pastagens e Forragem |
| Açude | Água |
| Área degradada com muda | Restauração Ecológica |
| Solo | Solo |
| Raízes da árvore | Fundamentos |

Nome, descrição e contagem de guias aparecem sozinhos, vindos de `taxonomia.ts`. Para mudar um destino, troque o `caminho` em `mapa.ts`; para mover um marcador, troque `pino`.

Mouse: passar por cima mostra o resumo. Toque: o primeiro toque mostra o resumo, o segundo abre. Teclado: Tab percorre os elementos, Enter abre. No celular o desenho desliza para os lados.

## Programas e Zotero

Todos de código aberto; confira a licença antes de instalar outro.

- **PDFs:** `poppler` (`pdftotext`, `pdftoppm`).
- **Zotero:** em Configurações → Avançado, permita outros aplicativos. As pastas dos guias são criadas com `node scripts/gerar-colecoes-zotero.mjs`.
- O hook de aprovação vale só para os commits feitos pelo Claude Code.
