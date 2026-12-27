# Mapa de Nutrientes: balanço de N, P e K da porteira e mapa de fluxos.
# Portal Criação Animal Agroecológica. Código sob GPL-3.0-or-later.
# As contas estão em R/contas.R; os valores de tabela, em coeficientes.csv.
library(shiny)
source("R/contas.R", encoding = "UTF-8", local = TRUE)

tabela_coef <- read.csv("coeficientes.csv", encoding = "UTF-8")
coef <- setNames(tabela_coef$valor, tabela_coef$id)

ENTRADAS <- list(
  racao1 = list("Ração ou concentrado", "racao", "Os teores estão no rótulo. No fósforo e no potássio, 5.000 mg por kg são 5 g por kg."),
  racao2 = list("Outro alimento concentrado", "racao", "Milho, farelo, polpa, resíduo e outros."),
  volumoso = list("Silagem, feno ou outro volumoso de fora", "volumoso", "Os teores vêm da análise do alimento."),
  sal = list("Sal mineral ou proteinado", "racao", "Sal sem proteína e sem potássio: escreva 0 nesses campos."),
  adubo1 = list("Adubo mineral", "adubo", "Use os três números da fórmula. No 04-14-08: 4, 14 e 8."),
  adubo2 = list("Outro adubo mineral", "adubo", "Ureia, superfosfato, cloreto e outros. Escreva 0 no que o adubo não tem."),
  esterco = list("Esterco, cama ou composto de fora", "esterco", "Os teores vêm da análise."),
  animais = list("Animais comprados", "animais", "Some o peso vivo de todos.")
)
SAIDAS <- list(
  leite = list("Leite vendido", "leite", "A proteína está na análise do laticínio."),
  vendidos = list("Animais vendidos", "animais", "Some o peso vivo de todos, incluindo descarte e bezerros."),
  volumoso_v = list("Silagem ou feno vendido", "volumoso", "Os teores vêm da análise do alimento."),
  graos_v = list("Grãos ou outro produto vendido", "racao", "Informe os teores do produto."),
  esterco_v = list("Esterco ou composto vendido ou doado", "esterco", "Só o que saiu da propriedade.")
)
CATEGORIAS <- list(
  lactacao = list("Vacas em lactação", "leite"), secas = list("Vacas secas", "leite"),
  novilhas = list("Novilhas de leite", "leite"), bezerras = list("Bezerras de leite", "leite"),
  matrizes = list("Vacas de cria", "corte"), touros = list("Touros", "corte"),
  bezerros = list("Bezerros de corte", "corte"), recria = list("Recria", "corte"), engorda = list("Engorda", "corte")
)
LUGARES <- list(
  corredor = "Corredor", ordenha = "Sala de ordenha e espera", curral = "Curral",
  cocho = "Cocho de comida", sombra = "Sombra e descanso", agua = "Bebedouro", sal_h = "Cocho de sal"
)
PASSOS <- c("Propriedade" = "1", "O que entra" = "2", "O que sai" = "3", "Pastoreio" = "4", "Resultado" = "5")

# Peças das telas -------------------------------------------------------------
campo <- function(id, rotulo, unidade = NULL) {
  div(class = "campo",
    tags$label(`for` = id, rotulo, if (!is.null(unidade)) span(class = "un", unidade)),
    tags$input(id = id, type = "text", inputmode = "decimal", autocomplete = "off", class = "shiny-input-text", value = ""))
}
escolha <- function(id, rotulo, opcoes) radioButtons(id, rotulo, opcoes, selected = character(0), inline = TRUE)

cartao <- function(id, item) {
  tipo <- item[[2]]
  leite <- tipo == "leite"
  div(class = "cartao",
    escolha(paste0(id, "_tem"), item[[1]], c("Sim" = "sim", "Não" = "nao")),
    conditionalPanel(sprintf("input['%s_tem'] == 'sim'", id),
      p(class = "ajuda", item[[3]]),
      div(class = "grade",
        campo(paste0(id, "_qtd"), if (tipo == "animais") "Peso vivo" else "Quantidade", if (leite) "litros" else "kg"),
        div(class = "campo", selectInput(paste0(id, "_per"), "Por", selectize = FALSE,
          if (leite) c("dia" = "dia", "mês" = "mes", "ano" = "ano") else c("ano" = "ano", "mês" = "mes"))),
        lapply(names(CAMPOS[[tipo]]), function(k) campo(paste0(id, "_", k), CAMPOS[[tipo]][[k]][[1]], CAMPOS[[tipo]][[k]][[2]])))))
}
navega <- function(n) div(class = "navega",
  if (n > 1) actionButton(paste0("volta", n), "Voltar", class = "sec"),
  if (n < 5) actionButton(paste0("vai", n), if (n == 4) "Ver o resultado" else "Continuar"))
tela <- function(n, titulo, ...) conditionalPanel(sprintf("input.passo == '%d'", n),
  tags$section(h2(titulo), ..., uiOutput(paste0("avisos", n), class = "avisos", `aria-live` = "polite"), navega(n)))

ui <- tagList(
  tags$head(
    tags$meta(name = "viewport", content = "width=device-width, initial-scale=1"),
    tags$title("Mapa de Nutrientes"),
    tags$link(rel = "stylesheet", href = "estilo.css"),
    tags$script(HTML("document.documentElement.lang='pt-BR';
      document.addEventListener('DOMContentLoaded',function(){Shiny.addCustomMessageHandler('topo',function(m){
        window.scrollTo(0,0);var h=[...document.querySelectorAll('main h2')].find(e=>e.offsetParent);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}})});"))
  ),
  tags$main(
    tags$header(h1("Mapa de Nutrientes"),
      p("Quanto nitrogênio, fósforo e potássio entra e sai da sua propriedade num ano.")),
    div(class = "passos", radioButtons("passo", "Etapa", PASSOS, inline = TRUE)),

    tela(1, "A propriedade",
      p(class = "nota", "Os dados ficam no seu aparelho e somem ao fechar a página. Deixe em branco o que não souber: o resultado diz o que ficou de fora."),
      p(actionButton("exemplo", "Preencher com um exemplo", class = "sec")),
      radioButtons("sistema", "O que você cria a pasto?", c("Leite" = "leite", "Corte" = "corte", "Os dois" = "dois"), inline = TRUE),
      div(class = "grade", campo("area", "Área total", "ha"), campo("pasto", "Área de pasto", "ha")),
      escolha("leguminosas", "Há leguminosas no pasto ou na lavoura?", c("Sim" = "sim", "Não" = "nao", "Não sei" = "ns")),
      h3("O rebanho a pasto"),
      lapply(names(CATEGORIAS), function(k) conditionalPanel(
        sprintf("input.sistema == 'dois' || input.sistema == '%s'", CATEGORIAS[[k]][[2]]),
        tags$fieldset(class = "linha", tags$legend(CATEGORIAS[[k]][[1]]),
          campo(paste0(k, "_n"), "Cabeças"), campo(paste0(k, "_kg"), "Peso médio", "kg"))))),

    tela(2, "O que entra num ano",
      p("Marque só o que vem de fora da porteira. O pasto, a silagem e o esterco da própria propriedade circulam dentro e não contam aqui."),
      lapply(names(ENTRADAS), function(k) cartao(k, ENTRADAS[[k]]))),

    tela(3, "O que sai num ano",
      p("Marque o que foi vendido ou levado para fora da porteira."),
      lapply(names(SAIDAS), function(k) if (k == "leite")
        conditionalPanel("input.sistema != 'corte'", cartao(k, SAIDAS[[k]])) else cartao(k, SAIDAS[[k]]))),

    tela(4, "O pastoreio",
      escolha("metodo", "Como o rebanho usa o pasto?",
        c("Lotação contínua" = "continua", "Piquetes rotacionados" = "piquetes")),
      conditionalPanel("input.metodo == 'continua'",
        p(class = "ajuda", "Para comparar, imagine o mesmo pasto dividido em piquetes.")),
      div(class = "grade", campo("piquetes", "Número de piquetes"), campo("ocupacao", "Dias em cada piquete")),
      h3("Onde o gado passa o dia"),
      p("Escreva as horas por dia em cada lugar. O que sobrar das 24 horas conta como pasto."),
      div(class = "grade", lapply(names(LUGARES), function(k) if (k == "ordenha")
        conditionalPanel("input.sistema != 'corte'", campo("h_ordenha", LUGARES[[k]], "h")) else campo(paste0("h_", k), LUGARES[[k]], "h")))),

    tela(5, "O resultado",
      uiOutput("exemplo_aviso"),
      radioButtons("nutriente", "Nutriente no mapa", c("Nitrogênio" = "N", "Fósforo" = "P", "Potássio" = "K"), inline = TRUE),
      uiOutput("mapa"), uiOutput("leitura"), uiOutput("tabela"), uiOutput("lugares"), uiOutput("comparacao"),
      tags$details(tags$summary("Os dados que você informou"), uiOutput("informado")),
      tags$details(tags$summary("Como a conta é feita"),
        p("A sobra é o que entra menos o que sai pela porteira. A eficiência é o que sai dividido pelo que entra. O app não conta a fixação das leguminosas, a deposição da atmosfera nem as perdas por gases, lixiviação e enxurrada."),
        p("Um litro de leite conta como 1 kg. Os teores dos animais valem para todas as categorias."),
        p("A conta da sobra e da eficiência é a de ",
          tags$a(href = "https://doi.org/10.1016/j.scitotenv.2024.172835", target = "_blank", rel = "noopener", "Palhares et al. (2024)"),
          ", mas lá o pasto da propriedade conta como entrada. Por isso, não compare os resultados com os desse estudo."),
        uiOutput("coeficientes")),
      p(class = "nota", "O resultado serve para conversar com a assistência técnica. Ele não recomenda dose de adubo nem substitui a análise de solo."),
      div(class = "navega", tags$button(type = "button", class = "sec", onclick = "document.querySelectorAll('details').forEach(d=>d.open=true);window.print()", "Imprimir ou salvar em PDF")))
  )
)

# Mapa em SVG, na vertical, para caber no celular --------------------------------
esc <- function(x) htmltools::htmlEscape(x)
mapa_svg <- function(itens, n, b) {
  ver <- function(lado) Filter(function(i) i$lado == lado && i$resposta != "nao" &&
    !(is.finite(i$npk[[n]]) && i$npk[[n]] == 0), itens)
  ent <- ver("entra"); sai <- ver("sai")
  maior <- max(1e-9, vapply(c(ent, sai), function(i) if (is.finite(i$npk[[n]])) i$npk[[n]] else 0, 0))
  y <- 34; s <- character(0)
  linha <- function(nome, valor, entra, classe) {
    grossura <- if (is.finite(valor)) max(2, 22 * valor / maior) else 2
    if (nchar(nome) > 25) nome <- paste0(substr(nome, 1, 24), "…")
    ponta <- grossura / 2 + 5
    corpo <- if (entra) sprintf('<line x1="196" x2="238" y1="%g" y2="%g"/><path d="M238 %g L252 %g L238 %g Z"/>', y, y, y - ponta, y, y + ponta)
      else sprintf('<line x1="254" x2="210" y1="%g" y2="%g"/><path d="M210 %g L196 %g L210 %g Z"/>', y, y, y - ponta, y, y + ponta)
    s <<- c(s, sprintf('<text x="4" y="%g">%s</text><text x="4" y="%g" class="v">%s</text><g class="%s%s" stroke-width="%.1f">%s</g>',
      y - 3, esc(nome), y + 15, if (is.finite(valor)) paste(fmt(valor, if (valor < 10) 1 else 0), "kg por ano") else "sem dado",
      classe, if (is.finite(valor)) "" else " trac", grossura, corpo))
    y <<- y + 46
  }
  titulo <- function(t) { s <<- c(s, sprintf('<text x="4" y="%g" class="t">%s</text>', y - 8, t)); y <<- y + 22 }
  titulo("Entra")
  for (i in ent) linha(i$nome, i$npk[[n]], TRUE, "entra")
  if (n == "N") linha("Leguminosas e atmosfera", NA, TRUE, "fora")
  y <- y + 8; titulo("Sai")
  for (i in sai) linha(i$nome, i$npk[[n]], FALSE, "sai")
  linha(if (n == "N") "Gases, água e enxurrada" else "Água e enxurrada", NA, FALSE, "fora")
  h <- max(y - 14, 330); m <- h / 2
  caixa <- function(yy, t) sprintf('<rect x="278" y="%g" width="104" height="34" rx="8" class="cx"/><text x="330" y="%g" text-anchor="middle">%s</text>', yy, yy + 22, t)
  seta <- function(yy) sprintf('<path class="ciclo" d="M330 %g V%g"/><path class="ciclo p" d="M324 %g L330 %g L336 %g Z"/>', yy, yy + 20, yy + 18, yy + 27, yy + 18)
  dentro <- c(sprintf('<rect x="258" y="10" width="138" height="%g" rx="8" class="faz"/>', h - 20),
    sprintf('<text x="327" y="%g" text-anchor="middle" class="t">Dentro</text>', m - 112),
    caixa(m - 98, "Pasto"), seta(m - 62), caixa(m - 33, "Rebanho"), seta(m + 3), caixa(m + 32, "Esterco, urina"),
    sprintf('<path class="ciclo" d="M276 %g H268 V%g H270"/><path class="ciclo p" d="M269 %g L278 %g L269 %g Z"/>', m + 49, m - 81, m - 87, m - 81, m - 75))
  nome <- c(N = "nitrogênio", P = "fósforo", K = "potássio")[[n]]
  HTML(sprintf('<svg class="mapa" viewBox="0 0 400 %g" role="img" aria-label="Mapa de fluxos de %s. Entram %s kg e saem %s kg por ano. Os valores de cada seta estão na tabela.">%s</svg>',
    h, nome, fmt(b[[n]]$entra), fmt(b[[n]]$sai), paste(c(dentro, s), collapse = "")))
}

server <- function(input, output, session) {
  num <- function(id, maximo = Inf) ler_numero(input[[id]], maximo)
  tem_leite <- reactive(!identical(input$sistema, "corte"))

  observeEvent(input$passo, session$sendCustomMessage("topo", list()), ignoreInit = TRUE)
  for (n in 1:5) local({ k <- n
    observeEvent(input[[paste0("vai", k)]], updateRadioButtons(session, "passo", selected = as.character(k + 1)))
    observeEvent(input[[paste0("volta", k)]], updateRadioButtons(session, "passo", selected = as.character(k - 1)))
  })

  colher <- function(lista, lado) lapply(names(lista), function(k) {
    tipo <- lista[[k]][[2]]
    resposta <- input[[paste0(k, "_tem")]]; if (is.null(resposta)) resposta <- ""
    per <- input[[paste0(k, "_per")]]; if (is.null(per)) per <- "ano"
    teores <- lapply(setNames(names(CAMPOS[[tipo]]), names(CAMPOS[[tipo]])),
      function(cp) num(paste0(k, "_", cp), CAMPOS[[tipo]][[cp]][[3]]))
    kg <- num(paste0(k, "_qtd")) * POR_ANO[[per]]
    list(id = k, nome = lista[[k]][[1]], tipo = tipo, lado = lado, resposta = resposta, kg = kg, teores = teores,
         npk = npk_do_item(tipo, kg, teores, coef))
  })
  itens <- reactive({
    s <- SAIDAS; if (!tem_leite()) s$leite <- NULL
    c(colher(ENTRADAS, "entra"), colher(s, "sai"))
  })
  legum <- reactive(if (is.null(input$leguminosas)) "" else input$leguminosas)
  bal <- reactive(balanco(itens(), num("area"), legum()))
  rebanho <- reactive({
    ks <- Filter(function(k) identical(input$sistema, "dois") || identical(input$sistema, CATEGORIAS[[k]][[2]]), names(CATEGORIAS))
    cab <- vapply(ks, function(k) num(paste0(k, "_n")), 0); kg <- vapply(ks, function(k) num(paste0(k, "_kg")), 0)
    usa <- is.finite(cab) & cab > 0
    list(cab = sum(cab[usa]), peso = if (any(usa) && all(is.finite(kg[usa]))) sum(cab[usa] * kg[usa]) else NA_real_,
         sem_peso = vapply(ks[usa & !is.finite(kg)], function(k) CATEGORIAS[[k]][[1]], ""))
  })
  comp <- reactive(comparar_pastoreio(rebanho()$cab, rebanho()$peso, num("pasto"), num("piquetes"), num("ocupacao"), coef[["ua"]]))
  horas <- reactive({
    ks <- names(LUGARES); if (!tem_leite()) ks <- setdiff(ks, "ordenha")
    setNames(vapply(ks, function(k) num(paste0("h_", k), 24), 0), unlist(LUGARES[ks]))
  })

  # Avisos de número que não dá para ler ------------------------------------------
  ruim <- function(ids, nomes, maximos) {
    r <- nomes[mapply(function(i, m) is.nan(num(i, m)), ids, maximos)]
    if (length(r)) p(class = "erro", paste0("Confira o número em: ", paste(r, collapse = "; "), ". Use só algarismos e vírgula."))
  }
  avisos_itens <- function(lista, lado) renderUI({
    x <- Filter(function(i) i$lado == lado && i$resposta == "sim", itens())
    r <- unlist(lapply(x, function(i) if (is.nan(i$kg) || any(vapply(i$teores, is.nan, TRUE))) i$nome))
    if (length(r)) p(class = "erro", paste0("Confira os números em: ", paste(r, collapse = "; "), ". Use só algarismos e vírgula; porcentagem vai até 100."))
  })
  output$avisos1 <- renderUI({
    ks <- names(CATEGORIAS); nm <- vapply(CATEGORIAS, `[[`, "", 1)
    a <- num("area"); q <- num("pasto")
    tagList(ruim(c("area", "pasto", paste0(ks, "_n"), paste0(ks, "_kg")), c("área total", "área de pasto", nm, nm), Inf),
      if (is.finite(a) && is.finite(q) && q > a) p(class = "erro", "A área de pasto está maior que a área total."))
  })
  output$avisos2 <- avisos_itens(ENTRADAS, "entra")
  output$avisos3 <- avisos_itens(SAIDAS, "sai")
  output$avisos4 <- renderUI({
    h <- horas(); np <- num("piquetes")
    tagList(ruim(c("piquetes", "ocupacao"), c("número de piquetes", "dias em cada piquete"), Inf),
      if (is.finite(np) && (np < 2 || np != round(np))) p(class = "erro", "O número de piquetes precisa ser inteiro, a partir de 2."),
      if (any(is.nan(h))) p(class = "erro", "Confira as horas: cada lugar vai de 0 a 24.")
      else if (sum(h, na.rm = TRUE) > 24) p(class = "erro", paste0("As horas somam ", fmt(sum(h, na.rm = TRUE), 1), ". O dia tem 24.")))
  })

  # Resultado ------------------------------------------------------------------------
  output$mapa <- renderUI({ req(input$nutriente); mapa_svg(itens(), input$nutriente, bal()) })
  output$leitura <- renderUI({
    n <- input$nutriente; b <- bal()[[n]]
    nome <- c(N = "nitrogênio", P = "fósforo", K = "potássio")[[n]]
    x <- Filter(function(i) i$lado == "entra" && i$resposta == "sim" && is.finite(i$npk[[n]]) && i$npk[[n]] > 0, itens())
    if (b$entra == 0 && b$sai == 0) return(p(class = "destaque", paste0("Ainda não há dados de ", nome, ". Preencha o que entra e o que sai.")))
    maior <- if (length(x)) x[[which.max(vapply(x, function(i) i$npk[[n]], 0))]]
    parcial <- length(b$faltas) > 0
    tagList(div(class = "destaque",
      p(tags$strong(paste0(if (parcial) "Conta parcial. ", if (b$sobra >= 0) "Sobra: " else "Falta: ", fmt(abs(b$sobra)), " kg de ", nome, " por ano",
        if (is.finite(b$sobra_ha)) paste0(", ou ", fmt(abs(b$sobra_ha), 1), " kg por hectare"), "."))),
      if (!is.null(maior)) p(paste0("A maior entrada informada é ", tolower(maior$nome), ", com ", fmt(100 * maior$npk[[n]] / b$entra), "% do que foi informado.")),
      if (parcial) p("Com dados faltando, este número ainda não mostra se sobra ou se falta. Complete o que está na lista abaixo.")
      else if (b$sobra >= 0) p("A sobra não é o mesmo que perda: parte fica no solo, no pasto e no esterco.")
      else p("Pelo que foi informado, sai mais do que entra. A diferença pode estar vindo da reserva do solo: confira na análise de solo."),
      if (is.finite(b$eficiencia)) p(paste0("Eficiência: de cada 100 kg que entram, ", fmt(b$eficiencia), " saem no produto. Uma eficiência alta pode ser só entrada baixa, com o solo se esgotando."))),
      if (b$fixacao) p(class = "nota", if (legum() == "sim")
        "Você tem leguminosas. O nitrogênio que elas fixam é uma entrada que o app não calcula: a sobra real é maior, e por isso a eficiência não aparece."
        else "Sem saber se há leguminosas, o app não mostra a eficiência do nitrogênio: elas são uma entrada que ele não calcula."),
      if (parcial) div(class = "nota", p(paste0("Ficou fora da conta de ", nome, ", por falta de resposta ou de número:")), tags$ul(lapply(b$faltas, tags$li))))
  })
  cel <- function(x, d = 0) tags$td(fmt(x, d))
  output$tabela <- renderUI({
    b <- bal(); x <- Filter(function(i) i$resposta == "sim", itens())
    linha <- function(i) tags$tr(tags$th(scope = "row", i$nome), lapply(NUTRIENTES, function(n) cel(i$npk[[n]], 1)))
    bloco <- function(lado) lapply(Filter(function(i) i$lado == lado, x), linha)
    total <- function(t, campo, d = 0) tags$tr(class = "total", tags$th(scope = "row", t), lapply(NUTRIENTES, function(n) cel(b[[n]][[campo]], d)))
    marca <- any(vapply(b, function(z) length(z$faltas) > 0, TRUE))
    tagList(h3("O balanço, em kg por ano"), div(class = "rola", tabindex = "0", role = "region", `aria-label` = "Tabela do balanço",
      tags$table(tags$thead(tags$tr(tags$th(scope = "col", "Item"), lapply(NUTRIENTES, function(n) tags$th(scope = "col", n)))),
        tags$tbody(bloco("entra"), total("Total que entra", "entra"), bloco("sai"), total("Total que sai", "sai"),
          total("Sobra (entra menos sai)", "sobra"), total("Sobra por hectare", "sobra_ha", 1)))),
      if (marca) p(class = "nota", "Os totais somam só o que tem dado. \"Sem dado\" não conta como zero."))
  })
  output$lugares <- renderUI({
    t <- tempo_por_lugar(horas())
    if (is.null(t)) return(tagList(h3("Onde o esterco e a urina se juntam"), p("Preencha as horas por dia, na etapa Pastoreio, para ver a ordem dos lugares.")))
    fora <- intersect(names(t), unlist(LUGARES[c("corredor", "ordenha", "curral")]))
    tagList(h3("Onde o esterco e a urina se juntam"),
      p("Os lugares, pelo tempo que o gado passa em cada um:"),
      tags$ol(class = "barras", lapply(names(t), function(k) tags$li(span(k), span(class = "h", paste(fmt(t[[k]], 1), "h")),
        div(class = "barra", style = sprintf("width:%.0f%%", 100 * t[[k]] / 24))))),
      if (length(fora)) p(paste0("Em corredor, sala de ordenha e curral, o gado passa ", fmt(sum(t[fora]), 1), " h por dia. O esterco que cai ali só volta ao pasto se alguém o levar.")),
      p(class = "nota", "A ordem supõe que o esterco e a urina acompanham o tempo. Foi o que se viu com vacas leiteiras em piquetes nos Estados Unidos (", tags$a(href = "https://doi.org/10.2134/jeq2001.2180", target = "_blank", rel = "noopener", "White et al., 2001", .noWS = "outside"), "). O app não calcula kg por lugar. Um lugar pequeno com muitas horas junta mais por metro que o pasto."))
  })
  output$comparacao <- renderUI({
    r <- comp(); titulo <- h3("Lotação contínua e piquetes rotacionados")
    if (is.null(r) || is.null(r$descanso)) return(tagList(titulo, p("Para comparar, faltam dados: área de pasto, cabeças com peso médio, número de piquetes e dias em cada um."),
      if (length(rebanho()$sem_peso)) p(paste0("Sem peso médio: ", paste(rebanho()$sem_peso, collapse = "; "), "."))))
    uso <- if (is.null(input$metodo)) "" else input$metodo
    cab <- function(t, m) tags$th(scope = "col", t, if (uso == m) span(class = "un", "seu"))
    l <- function(t, a, b) tags$tr(tags$th(scope = "row", t), tags$td(a), tags$td(b))
    dias <- function(x) paste(fmt(x, if (x == round(x)) 0 else 1), if (x == 1) "dia" else "dias")
    m2 <- function(x) paste(fmt(x), "m²")
    tagList(titulo, p("O mesmo rebanho e a mesma área de pasto, num lote só:"),
      div(class = "rola", tabindex = "0", role = "region", `aria-label` = "Comparação dos métodos", tags$table(
        tags$thead(tags$tr(tags$th(scope = "col", ""), cab("Contínua", "continua"), cab("Piquetes", "piquetes"))),
        tags$tbody(
          l("Lotação na área toda", paste(fmt(r$lotacao, 1), "UA/ha"), paste(fmt(r$lotacao, 1), "UA/ha")),
          l("Lotação onde o gado está", paste(fmt(r$lotacao, 1), "UA/ha"), paste(fmt(r$lotacao_piquete, 1), "UA/ha")),
          l("Área por animal a cada momento", m2(r$area_continua), m2(r$area_piquete)),
          l("Tamanho do piquete", "não há", paste(fmt(r$tamanho_piquete, 2), "ha")),
          l("Ocupação seguida", "o tempo todo", dias(r$ocupacao)),
          l("Descanso do pasto", "sem descanso definido", dias(r$descanso)),
          l("Voltas ao mesmo piquete", "não há", paste(fmt(r$voltas, 1), "por ano"))))),
      p("Se as entradas e as saídas são as mesmas, o balanço também é: trocar o método não cria nutriente. O que pode mudar é onde e quando o esterco e a urina voltam ao pasto."),
      p("Num estudo de três anos na Flórida, com novilhas de corte e a mesma lotação, o esterco ficou mais bem espalhado nos piquetes trocados todo dia do que nos de 7 dias ou na lotação contínua. Em todos os métodos, o solo perto da sombra e da água juntou mais nutrientes (", tags$a(href = "https://doi.org/10.2135/cropsci2014.01.0076", target = "_blank", rel = "noopener", "Dubeux et al., 2014", .noWS = "outside"), ")."),
      p("Para os autores, no calor, o lugar da sombra e da água pesa mais do que a disputa pelo pasto. Veja onde elas ficam na sua área."),
      p(class = "nota", "É um estudo só, com duas repetições e em clima subtropical. O app não calcula quanto o esterco se espalha na sua propriedade."))
  })
  output$informado <- renderUI({
    x <- Filter(function(i) i$resposta == "sim", itens()); r <- rebanho()
    tags$ul(
      tags$li(paste0("Área total: ", fmt(num("area"), 1), " ha; área de pasto: ", fmt(num("pasto"), 1), " ha.")),
      tags$li(paste0("Rebanho: ", fmt(r$cab), " cabeças; peso total: ", fmt(r$peso), " kg.")),
      lapply(x, function(i) tags$li(paste0(i$nome, ": ", fmt(i$kg), if (i$tipo == "leite") " litros" else " kg", " por ano",
        if (length(i$teores)) paste0(" (", paste(vapply(names(i$teores), function(k)
          paste0(CAMPOS[[i$tipo]][[k]][[1]], ": ", fmt(i$teores[[k]], 1), if (is.finite(i$teores[[k]])) paste0(" ", CAMPOS[[i$tipo]][[k]][[2]])), ""), collapse = "; "), ")"), "."))))
  })
  output$coeficientes <- renderUI(div(class = "rola", tabindex = "0", role = "region", `aria-label` = "Valores de tabela", tags$table(
    tags$thead(tags$tr(lapply(c("Dado", "Valor", "Fonte"), function(z) tags$th(scope = "col", z)))),
    tags$tbody(lapply(seq_len(nrow(tabela_coef)), function(i) with(tabela_coef[i, ], tags$tr(tags$th(scope = "row", dado),
      tags$td(paste(format(valor, decimal.mark = ","), unidade)),
      tags$td(if (nzchar(link)) tags$a(href = link, target = "_blank", rel = "noopener", fonte) else fonte, paste0(" (", onde, ")")))))))))

  # Exemplo inventado, para conhecer o app --------------------------------------------
  usa_exemplo <- reactiveVal(FALSE)
  observeEvent(input$exemplo, {
    updateRadioButtons(session, "sistema", selected = "leite")
    updateRadioButtons(session, "leguminosas", selected = "nao")
    updateRadioButtons(session, "metodo", selected = "piquetes")
    for (k in c(names(ENTRADAS), names(SAIDAS)))
      updateRadioButtons(session, paste0(k, "_tem"), selected = if (k %in% c("racao1", "sal", "adubo1", "leite", "vendidos")) "sim" else "nao")
    v <- c(area = "25", pasto = "20", lactacao_n = "20", lactacao_kg = "450", secas_n = "5", secas_kg = "450", novilhas_n = "8", novilhas_kg = "300",
      racao1_qtd = "20.000", racao1_pb = "20", racao1_p = "5", racao1_k = "10", sal_qtd = "600", sal_pb = "0", sal_p = "60", sal_k = "0",
      adubo1_qtd = "2.000", adubo1_n = "20", adubo1_p2o5 = "5", adubo1_k2o = "20", leite_qtd = "250", leite_pb = "3,2", vendidos_qtd = "2.500",
      piquetes = "30", ocupacao = "1", h_ordenha = "3", h_corredor = "1", h_sombra = "4", h_agua = "1", h_sal_h = "0,5")
    for (k in names(v)) updateTextInput(session, k, value = v[[k]])
    updateSelectInput(session, "leite_per", selected = "dia")
    usa_exemplo(TRUE)
  })
  output$exemplo_aviso <- renderUI(if (usa_exemplo()) p(class = "nota", "O botão de exemplo preencheu a página com números inventados. Troque-os pelos seus."))
}

shinyApp(ui, server)
