# Criação Animal Agroecológica

> Projeto aberto. Conteúdo sob **CC BY-SA 4.0**, código sob **GPL-3.0-or-later**, fontes sob **SIL OFL**. Detalhes em [licencas/](licencas/README.md); para participar, veja [documentos/contribuindo.md](documentos/contribuindo.md).

Portal educativo sobre produção animal em bases agroecológicas. Cada guia tem quatro produtos: o guia (referência longa), o vídeo (cerca de 15 min), os slides (até 50) e o resumo em PDF (1 página). Veja [documentos/projeto.md](documentos/projeto.md).
Feito com [Astro](https://astro.build): o conteúdo é escrito em Markdown/MDX, e o site é gerado como páginas estáticas, leves e rápidas no celular.

## Rodar no computador

```bash
npm install
npx playwright install chromium   # uma vez: o navegador que gera os PDFs
npm run dev        # site local em http://localhost:4321, mostra rascunhos
npm run build      # gera o site final em dist/ + resumos em PDF + slides em PDF e PowerPoint + índice de busca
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
    │   ├── caderno/           ← entradas avulsas do Caderno de Campo
    │   └── builds/            ← Open Machines
    ├── components/guia/       ← Protocolo, Checklist, Dica, Caderno…
    ├── layouts/               ← Base (todas as páginas) e Guia (template do guia)
    ├── lib/                   ← funções auxiliares
    ├── pages/                 ← rotas do site
    └── styles/                ← paleta e tema das aulas
```

## Um guia = uma pasta

O caminho da pasta é o endereço do guia **e** define a seção. Não é preciso repetir área, sistema ou categoria no frontmatter.

```
src/content/guias/producao/bovinocultura-leite/bezerras/colostro/
├── guia.mdx       → a página do guia                      (obrigatório)
├── aula.md        → os slides (até 50)                    (opcional)
├── roteiro.md     → roteiro do vídeo, não é publicado     (opcional)
├── caderno.md     → Caderno de Campo, no fim da página    (opcional)
├── achados.csv    → planilha pública de achados, para baixar (opcional, gerada)
└── imagens/       → figuras usadas no guia e na aula
```

Endereços gerados:

- Guia: `/producao/bovinocultura-leite/bezerras/colostro/`
- Slides: `/aulas/producao/bovinocultura-leite/bezerras/colostro/`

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
| `video` | Status, formato e URL do PeerTube (independente da aula) |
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

Todo guia publicado ganha um PDF A4 de uma página, gerado no `npm run build`, no tema claro: título, mensagem científica principal, pontos práticos (o "Em 1 minuto"), um diagrama opcional, o link do guia e um QR code para ele. O botão "Resumo em PDF" fica ao lado de "Ver slides".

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

### caderno.md — Caderno de Campo

Texto em primeira pessoa e em tom narrativo: uma história de campo, um bastidor, uma conversa com um produtor. Não precisa de frontmatter. Aparece sempre como o último bloco da página, depois das Referências, com o visual de caderno pautado.


### aula.md — slides

Até 50 slides, sempre no mesmo modelo, sem teste de conhecimento. O build para se passar de 50.

Você escreve só o miolo. Separe os slides com uma linha `---` entre linhas em branco. O **primeiro** slide que você escreve é o "Por que é importante?". Notas do apresentador começam com `Note:`.

A capa, "O que você vai ver" (opcional), os pontos-chave e o último slide de contato são gerados. No `npm run build`, `scripts/gerar-slides.mjs` salva cada apresentação em `/aulas/<guia>.pdf` e `/aulas/<guia>.pptx` (PowerPoint editável, com as notas do apresentador), e a página do guia ganha os links para baixar. No PowerPoint, as fontes Alegreya e Alegreya Sans só aparecem se estiverem instaladas no computador. O contato é o mesmo em todas as apresentações e fica em `src/data/contato.ts`.

Na apresentação: **F** = tela cheia, **S** = notas do apresentador, **Esc** = visão geral.

### roteiro.md — vídeo

Cerca de 15 minutos, com a sua narração em áudio (você não aparece) sobre esquemas, fotos, capas de artigos e livros, trechos e cartelas, que mudam a cada 20 a 30 s. O Claude monta o vídeo no FilmCraft (`/editar-video`), e você abre o projeto e muda o que quiser. O roteiro é em tópicos por bloco (a ideia, os pontos, as fontes, o que mostrar e a duração), não texto para ler. Lista as imagens a mostrar em `imagensNecessarias`.

Quando o vídeo estiver no PeerTube, atualize o guia:

```yaml
video:
  status: publicado
  formato: campo
  url: https://<instancia>/videos/embed/<id>
  duracao: "6:40"
```

## Identidade visual

O conceito é **o corte da paisagem**: céu, pasto e solo. Cada camada tem uma função na interface:

| Camada | Token | Função |
|---|---|---|
| Pasto (verde) | `--pasto` | a marca e a prática: botão, "Em 1 minuto", Protocolo |
| Céu (azul) | `--ceu` | aprender: links, slides, vídeo, calculadora |
| Terra (marrom) | `--terra` | o campo: Dica, Checklist, Caderno, selo de evidência |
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

## Completude dos guias

Cada guia mostra o que já tem: **Texto · Slides · Calculadora · Vídeo**. Um guia pode ser publicado só com texto e referências e ganhar o resto depois.

O **painel de produção** em `/painel/` compara os guias planejados (em `taxonomia.ts`) com o que já existe. Para que um guia planejado seja reconhecido, o nome da pasta deve ser igual ao slug planejado.

## Novo guia, passo a passo

Com o Claude Code: artigos no Zotero, `/esquema <guia>` (o Claude propõe, o JP ajusta), `/montar <guia>`, leitura e aprovação do JP, `/publicar <guia>`, `/slides <guia>` e `/roteiro <guia>`; o vídeo sai com `/editar-video <guia>`. Veja "Produção de guias" no `CLAUDE.md`. À mão:

1. Crie a pasta na seção certa, com o nome do slug planejado.
2. Copie `guia.mdx` de um guia existente e preencha.
3. Adicione as referências no Zotero (vão para `biblioteca.bib` sozinhas).
4. Rode `npm run dev` e confira.
5. Quando der: `aula.md` (slides), `roteiro.md` e o vídeo.

## Programas e Zotero

Todos de código aberto; confira a licença antes de instalar outro.

- **PDFs:** `poppler` (`pdftotext`, `pdftoppm`).
- **Vídeo:** `ffmpeg`, `auto-editor`, `whisper.cpp` e o FilmCraft (editor de vídeo, MIT/Apache-2.0, instalador `.msi` em getartcraft.com/apps/filmcraft). O Claude monta o projeto pelo servidor MCP `filmcraft` (`claude mcp add filmcraft -- "C:\Program Files\ArtCraft\FilmCraft\filmcraft-cli.exe" mcp`), sem abrir a janela, e você abre o `.fcproj` depois. No Windows: `uv tool install auto-editor`; o `whisper-bin-x64.zip` de uma versão do whisper.cpp que traga binários (hoje a v1.9.2) e o modelo `ggml-large-v3-turbo.bin` ficam em `%LOCALAPPDATA%\Programs\whisper.cpp\`, com um atalho `whisper-cli` em `~/.local/bin`. Confira o SHA-256 de cada download.
- **Zotero:** em Configurações → Avançado, permita outros aplicativos. As pastas dos guias são criadas com `node scripts/gerar-colecoes-zotero.mjs`.
- O hook de aprovação vale só para os commits feitos pelo Claude Code.

## Pendências

### O que é agroecologia? (publicar tudo junto)

- [ ] JP revisa e edita o guia, os slides e o roteiro; mudanças maiores vão para o Claude, feitas sobre a versão editada
- [ ] Fonte e licença das 12 fotos dos slides; trocar a de gado sob árvores (parece de banco de imagens) e decidir sobre a ilustração do sistema tradicional (parece feita por IA)
- [ ] No guia, conferir a frase sobre Holandesa e Jersey: está atribuída a Dumont et al. (2013), mas vem de Sijpestijn et al. (2022)
- [ ] Zotero: ano de Matheus et al. (está 2027) e título de Herrero et al. (2010), pelo DOI
- [ ] Decidir se quatro temas que estão só nas notas dos slides ganham slide: Madsen, a disputa na FAO, permacultura e escala
- [ ] Imagens do vídeo: esquemas dos 10 elementos e dos cinco princípios (Claude); capas de Wezel et al. (2009), Loconto e Fouilleux (2019) e Dumont et al. (2013) (JP)
- [ ] Gravar a narração no Audacity (WAV, mono, 48 kHz) em `videos/brutos/o-que-e-agroecologia.wav`
- [ ] `/editar-video o-que-e-agroecologia`; o JP ajusta o projeto no FilmCraft e exporta
- [ ] Enviar ao PeerTube (vídeo, legenda, licença CC BY-SA) e pôr o endereço no guia
- [ ] `git push` (publica o site) e conferir a página, a planilha e o QR code

### Vídeo de apresentação do canal (fundamentos/como-usar)

- [ ] Conferir o que está marcado "a confirmar": nome do programa de doutorado, frase de Paulo Freire, concentração da terra (IBGE), insegurança alimentar (Rede PENSSAN ou IBGE), datas e quatro liberdades do software livre
- [ ] Imagens: quatro esquemas e as capturas de tela do portal (Claude); fotos de lavoura de soja ou porto de grãos, de pesquisa em ciência animal e de máquina de projeto aberto, e as capas dos livros (JP)
- [ ] Gravar a narração, editar e publicar
- [ ] Depois: escrever o guia "Como usar este portal"

### Ferramentas e canal

- [ ] Teste do vídeo: gravar 1 minuto em `videos/brutos/teste.wav` e rodar a edição completa
- [ ] Escolher a instância do PeerTube para o CAATube

### Próximos guias

- [ ] Escolher o próximo guia e pôr os artigos na pasta dele no Zotero (etapa 1 da produção)
- [ ] Guia de colostro: rascunho parado, feito pelo processo antigo
- [ ] Primeira calculadora (colostro)

### Feito

- [x] Primeiro guia pelo processo novo: O que é agroecologia?, referência longa com 215 achados, publicado no repositório
- [x] Slides com esquemas, gráficos e fotos; para baixar em PDF e PowerPoint
- [x] Vídeos com narração em áudio, montados no FilmCraft (servidor MCP, sem janela); Audacity com FFmpeg
- [x] Repositório público e hospedagem aberta (GitHub Pages, publicação automática a cada push)
- [x] Caderno de Campo no fim da página do guia (`caderno.md`)
- [x] Tabela de referências com achado principal (`achados`)
- [x] Componente Exemplo real (vídeo, entrevista, estudo de caso)
- [x] Componente de árvore de decisão
- [x] Resumo em PDF de uma página para cada guia
- [x] Exportação automática do Zotero para `bibliografia/biblioteca.bib`
