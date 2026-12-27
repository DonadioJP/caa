# Exporta uma ferramenta Shiny para rodar no navegador, sem servidor. Na raiz do projeto:
#   Rscript ferramentas-shiny/exportar.R mapa-nutrientes "Mapa de Nutrientes"
# Precisa do pacote shinylive (MIT): install.packages("shinylive")
arg <- commandArgs(trailingOnly = TRUE)
stopifnot(length(arg) == 2)
destino <- file.path("public/ferramentas", arg[1])
shinylive::export(file.path("ferramentas-shiny", arg[1]), destino, quiet = TRUE,
  template_params = list(title = arg[2],
    include_before_body = '<noscript>Esta ferramenta precisa de JavaScript.</noscript>'))
index <- file.path(destino, "index.html")
html <- readLines(index, encoding = "UTF-8", warn = FALSE)
html <- sub('<html lang="en">', '<html lang="pt-BR">', html, fixed = TRUE)
writeLines(html, index, useBytes = TRUE)
arquivos <- list.files(destino, recursive = TRUE, full.names = TRUE)
cat(length(arquivos), "arquivos,", round(sum(file.size(arquivos)) / 1e6), "MB em", destino, "\n")
