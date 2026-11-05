---
name: resumo-uma-pagina
description: Como montar o resumo em PDF de uma página de um guia do portal CAA. Use ao preparar os campos do resumo e ao conferir o PDF gerado no build.
---

# Resumo de uma página

Um A4, tema claro, identidade do portal. Feito para ser impresso, colado no curral ou enviado pelo WhatsApp. Gerado no build a partir do guia; este agente prepara os campos e confere o resultado.

## Fonte do conteúdo

Só o `guia.mdx` aprovado. Nada novo, nenhuma informação do dossiê que não esteja no guia.

## Blocos e limites

| Bloco | Conteúdo | Limite |
|---|---|---|
| Cabeçalho | Assinatura do portal, seção, título do guia | Título como no guia |
| Mensagem principal | A conclusão científica central, em linguagem simples | 1–2 frases, até 40 palavras |
| O que fazer | Os pontos práticos essenciais (pode partir do Em 1 minuto e do Protocolo) | 3–6 itens, até 20 palavras cada |
| Como saber se deu certo | Um indicador simples, se o guia trouxer | 1 frase |
| Diagrama ou imagem | Uma figura que já está no guia, ou um esquema simples redesenhado | Opcional; só com licença aberta |
| Evidência | Selo do guia e "Baseado em N fontes científicas" | 1 linha |
| Rodapé | Link do guia, QR code, licença CC BY-SA 4.0, data | Fixo |

Total do texto: até 250 palavras.

## Regras

- Frases curtas, imperativo nos pontos práticos, sem citações no corpo (as referências estão no guia, pelo QR code).
- Números exatamente como no guia, com unidade.
- Se uma simplificação mudar a força de uma afirmação, não simplifique: mantenha "pode", "em geral", "estudos indicam".
- Contraste de texto AA, texto mínimo de 10 pt, legível impresso em preto e branco.

## Conferência depois do build

- [ ] O PDF tem exatamente 1 página.
- [ ] Nada cortado na borda, nada sobreposto.
- [ ] O QR code abre o endereço do guia.
- [ ] Arquivo leve (mire em menos de 500 kB) para circular no WhatsApp.
- [ ] O verificador aprovou o conteúdo (etapa 3 de verificacao-de-citacoes).

Se o texto não couber, corte itens do "O que fazer" de menor impacto, nunca reduza a fonte abaixo de 10 pt.
