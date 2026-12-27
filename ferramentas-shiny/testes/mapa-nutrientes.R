# Testes das contas do Mapa de Nutrientes. Na raiz do projeto:
#   Rscript ferramentas-shiny/testes/mapa-nutrientes.R
app <- "ferramentas-shiny/mapa-nutrientes"
source(file.path(app, "R/contas.R"), encoding = "UTF-8")
tab <- read.csv(file.path(app, "coeficientes.csv"), encoding = "UTF-8")
coef <- setNames(tab$valor, tab$id)
perto <- function(a, b, tol = 1e-6) stopifnot(all(abs(a - b) <= tol))

# Leitura de números
perto(ler_numero("1.234,5"), 1234.5); perto(ler_numero("12.000"), 12000)
perto(ler_numero("0.125"), 0.125); perto(ler_numero("3,2"), 3.2); perto(ler_numero("2.5"), 2.5)
perto(ler_numero("1.000.000"), 1e6); perto(ler_numero("0"), 0)
stopifnot(is.na(ler_numero("")), !is.nan(ler_numero("")), !is.nan(ler_numero(NULL)))
for (x in c("-3", "abc", "1,2,3", "12.00,5", "1e5", "3%")) stopifnot(is.nan(ler_numero(x)))
stopifnot(is.nan(ler_numero("120", 100)), fmt(1234.56, 1) == "1.234,6", fmt(-0.01) == "0", fmt(1e6) == "1.000.000")

# Itens, com a conta feita à mão
perto(npk_do_item("racao", 1000, list(pb = 20, p = 5, k = 10), coef), c(32, 5, 10))
perto(npk_do_item("volumoso", 1000, list(ms = 30, pb = 8, p = 2, k = 15), coef), c(3.84, 0.6, 4.5))
perto(npk_do_item("adubo", 1000, list(n = 4, p2o5 = 14, k2o = 8), coef), c(40, 61.096, 66.408))
perto(npk_do_item("esterco", 1000, list(ms = 50, n = 2, p2o5 = 2, k2o = 2), coef), c(10, 4.364, 8.301))
perto(npk_do_item("leite", 63800, list(pb = 3), coef), c(300, 52.316, 84.854))
perto(npk_do_item("animais", 1000, list(), coef), c(28, 7.2, 2))
r <- npk_do_item("racao", 1000, list(pb = 20, p = NA, k = NaN), coef)
stopifnot(r[["N"]] == 32, is.na(r[["P"]]), is.na(r[["K"]]))
stopifnot(all(is.na(npk_do_item("racao", NA, list(pb = 20, p = 1, k = 1), coef))),
          all(npk_do_item("racao", 0, list(), coef) == 0))

# Balanço publicado: média de 319 propriedades leiteiras da Finlândia
# (Virtanen e Nousiainen, 2005, tabelas 2 e 3), em kg por propriedade por ano.
item <- function(nome, lado, n, p) list(nome = nome, lado = lado, resposta = "sim", npk = c(N = n, P = p, K = 0))
fin <- list(
  item("Adubos", "entra", 4707.8, 426.9), item("Sementes", "entra", 36.0, 6.1),
  item("Animais", "entra", 13.4, 4.1), item("Forragens", "entra", 101.3, 12.6),
  item("Minerais", "entra", 10.2, 80.3), item("Concentrados", "entra", 1673.8, 310.1),
  item("Cama", "entra", 27.0, 1.9),
  item("Esterco", "sai", 165.7, 34.1), item("Lavoura", "sai", 362.8, 71.7),
  item("Animais vendidos", "sai", 132.7, 40.7), item("Leite", "sai", 1003.7, 170.2))
b <- balanco(fin, 45.8, "nao")
# No artigo, as parcelas impressas das entradas de N somam 73 kg a menos que o total impresso,
# sem explicação; por isso o teste confere o P inteiro e só as saídas do N.
cat("Finlândia N: entra", b$N$entra, "(6642,3) sai", b$N$sai, "(1664,9) sobra", b$N$sobra, "(4977,4)\n")
cat("Finlândia P: entra", b$P$entra, "(842,0) sai", b$P$sai, "(316,7) sobra", b$P$sobra, "(525,3)\n")
perto(b$P$entra, 842.0, 0.2); perto(b$P$sai, 316.7, 0.2); perto(b$P$sobra, 525.3, 0.2)
perto(b$N$sai, 1664.9, 0.2)

# O que falta aparece, e a eficiência some
f <- fin; f[[1]]$npk[["P"]] <- NA; f[[2]]$resposta <- ""
b2 <- balanco(f, 45.8, "nao")
stopifnot(identical(b2$P$faltas, c("Adubos", "Sementes")), is.na(b2$P$eficiencia), identical(b2$N$faltas, "Sementes"))
stopifnot(is.na(balanco(fin, 45.8, "sim")$N$eficiencia), is.na(balanco(fin, 45.8, "")$N$eficiencia),
          is.finite(balanco(fin, 45.8, "sim")$P$eficiencia), is.na(balanco(fin, NA, "nao")$N$sobra_ha))

# Pastoreio: 40 vacas de 450 kg em 20 ha, 40 piquetes, 1 dia
p <- comparar_pastoreio(40, 18000, 20, 40, 1)
perto(c(p$lotacao, p$lotacao_piquete, p$area_continua, p$area_piquete, p$descanso, p$voltas), c(2, 80, 5000, 125, 39, 9.125))
stopifnot(is.null(comparar_pastoreio(0, 0, 20, 40, 1)), is.null(comparar_pastoreio(40, 18000, 20, 1, 1)$descanso))
t <- tempo_por_lugar(c(Curral = 3, Sombra = 5, Sal = NA))
perto(sum(t), 24); stopifnot(names(t)[1] == "No resto do pasto", is.null(tempo_por_lugar(c(A = 20, B = 5))), is.null(tempo_por_lugar(c(A = NA_real_))))
cat("Todos os testes passaram.\n")
