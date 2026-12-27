# Ferramentas Shiny

Cada ferramenta numa pasta própria (`<id>/app.R`), com o mesmo `id` usado em
`src/data/ferramentas.yaml`.

Para publicar uma ferramenta como app que roda no navegador (sem servidor Shiny):

```r
# install.packages("shinylive")
```

```bash
Rscript ferramentas-shiny/exportar.R mapa-nutrientes "Mapa de Nutrientes"
```

Para testar a ferramenta exportada, use `npm run dev`: no `npm run preview` ela não abre
(o servidor do Astro altera os arquivos). No site publicado, funciona.

Os testes das contas ficam em `testes/` e rodam na raiz do projeto:

```bash
Rscript ferramentas-shiny/testes/mapa-nutrientes.R
```

Depois mude o `status` da ferramenta para `pronta` em `src/data/ferramentas.yaml`.
