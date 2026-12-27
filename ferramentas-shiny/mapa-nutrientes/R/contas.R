# Contas do Mapa de Nutrientes, sem nada de tela.
# Testes: Rscript ferramentas-shiny/testes/mapa-nutrientes.R

NUTRIENTES <- c("N", "P", "K")
POR_ANO <- c(dia = 365, mes = 12, ano = 1)

# Campos de cada tipo de item: rótulo, unidade e maior valor possível
CAMPOS <- list(
  racao = list(
    pb = list("Proteína bruta", "%", 100),
    p = list("Fósforo", "g por kg", 1000),
    k = list("Potássio", "g por kg", 1000)
  ),
  volumoso = list(
    ms = list("Matéria seca", "%", 100),
    pb = list("Proteína bruta, na matéria seca", "%", 100),
    p = list("Fósforo, na matéria seca", "g por kg", 1000),
    k = list("Potássio, na matéria seca", "g por kg", 1000)
  ),
  adubo = list(
    n = list("N", "%", 100),
    p2o5 = list("P2O5", "%", 100),
    k2o = list("K2O", "%", 100)
  ),
  esterco = list(
    ms = list("Matéria seca", "%", 100),
    n = list("N, na matéria seca", "%", 100),
    p2o5 = list("P2O5, na matéria seca", "%", 100),
    k2o = list("K2O, na matéria seca", "%", 100)
  ),
  leite = list(pb = list("Proteína do leite", "%", 100)),
  animais = list()
)

# Lê um número escrito à brasileira. Vazio = NA; inválido = NaN.
ler_numero <- function(x, maximo = Inf) {
  x <- gsub("[[:space:]]", "", if (is.null(x)) "" else as.character(x))
  if (!nzchar(x)) return(NA_real_)
  if (grepl(",", x, fixed = TRUE)) {
    if (!grepl("^([0-9]+|[0-9]{1,3}(\\.[0-9]{3})+),[0-9]+$", x)) return(NaN)
    x <- sub(",", ".", gsub(".", "", x, fixed = TRUE), fixed = TRUE)
  } else if (grepl("^[1-9][0-9]{0,2}(\\.[0-9]{3})+$", x)) {
    x <- gsub(".", "", x, fixed = TRUE)
  }
  if (!grepl("^[0-9]+(\\.[0-9]+)?$", x)) return(NaN)
  v <- as.numeric(x)
  if (v > maximo) NaN else v
}

fmt <- function(x, casas = 0) {
  if (length(x) != 1 || !is.finite(x)) return("sem dado")
  x <- round(x, casas)
  if (x == 0) x <- 0
  format(x, nsmall = casas, big.mark = ".", decimal.mark = ",", scientific = FALSE, trim = TRUE)
}

# kg de N, P e K por ano num item. `coef` é um vetor com nomes; `t`, os teores.
npk_do_item <- function(tipo, kg, t, coef) {
  if (is.finite(kg) && kg == 0) return(c(N = 0, P = 0, K = 0))
  v <- function(campo) { x <- t[[campo]]; if (is.null(x) || !is.finite(x)) NA_real_ else x }
  r <- switch(tipo,
    racao = c(v("pb") / 100 * coef[["racao_n"]], v("p") / 1000, v("k") / 1000),
    volumoso = v("ms") / 100 * c(v("pb") / 100 * coef[["racao_n"]], v("p") / 1000, v("k") / 1000),
    adubo = c(v("n"), v("p2o5") * coef[["p2o5_p"]], v("k2o") * coef[["k2o_k"]]) / 100,
    esterco = v("ms") / 100 * c(v("n"), v("p2o5") * coef[["p2o5_p"]], v("k2o") * coef[["k2o_k"]]) / 100,
    leite = c(v("pb") / 100 / coef[["leite_proteina_n"]], coef[["leite_p"]] / 1000, coef[["leite_k"]] / 1000),
    animais = c(coef[["animal_n"]], coef[["animal_p"]], coef[["animal_k"]]) / 1000,
    stop("tipo desconhecido: ", tipo)
  )
  setNames((if (is.finite(kg)) kg else NA_real_) * r, NUTRIENTES)
}

# itens: lista de list(nome, lado = "entra"/"sai", resposta = "sim"/"nao"/"", npk)
# O que falta nunca vira zero calado: sai em `faltas`, e a eficiência não é mostrada.
balanco <- function(itens, area, leguminosas = "") {
  lapply(setNames(NUTRIENTES, NUTRIENTES), function(n) {
    soma <- function(lado) sum(vapply(itens, function(i)
      if (i$lado == lado && i$resposta == "sim" && is.finite(i$npk[[n]])) i$npk[[n]] else 0, 0))
    falta <- vapply(itens, function(i)
      i$resposta == "" || (i$resposta == "sim" && !is.finite(i$npk[[n]])), TRUE)
    entra <- soma("entra"); sai <- soma("sai")
    faltas <- vapply(itens[falta], function(i) i$nome, "")
    fixacao <- n == "N" && !identical(leguminosas, "nao")
    list(entra = entra, sai = sai, sobra = entra - sai,
         sobra_ha = if (is.finite(area) && area > 0) (entra - sai) / area else NA_real_,
         faltas = unname(faltas), fixacao = fixacao,
         eficiencia = if (!length(faltas) && !fixacao && entra > 0) 100 * sai / entra else NA_real_)
  })
}

# Os dois métodos com o mesmo rebanho, a mesma área e um lote só
comparar_pastoreio <- function(cabecas, peso_total, pasto_ha, piquetes, ocupacao, ua = 450) {
  ok <- function(...) all(vapply(list(...), function(x) is.finite(x) && x > 0, TRUE))
  if (!ok(cabecas, peso_total, pasto_ha)) return(NULL)
  lot <- peso_total / ua / pasto_ha
  area <- pasto_ha * 10000 / cabecas
  r <- list(lotacao = lot, area_continua = area)
  if (ok(piquetes, ocupacao) && piquetes >= 2 && piquetes == round(piquetes)) {
    r$lotacao_piquete <- lot * piquetes
    r$area_piquete <- area / piquetes
    r$tamanho_piquete <- pasto_ha / piquetes
    r$ocupacao <- ocupacao
    r$descanso <- (piquetes - 1) * ocupacao
    r$voltas <- 365 / (piquetes * ocupacao)
  }
  r
}

# Horas por dia em cada lugar; o que sobra das 24 h é pasto
tempo_por_lugar <- function(horas) {
  if (any(is.nan(horas))) return(NULL)
  fora <- horas[is.finite(horas) & horas > 0]
  if (!length(fora) || sum(fora) > 24) return(NULL)
  sort(c(fora, "No resto do pasto" = 24 - sum(fora)), decreasing = TRUE)
}
