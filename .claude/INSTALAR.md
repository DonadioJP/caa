# Instalação da linha de produção de guias

Descompacte este arquivo na raiz da pasta `caa` (os arquivos vão para `caa/.claude/`). Depois, peça ao Claude Code:

> leia .claude/INSTALAR.md e faça a instalação

## O que o Claude Code deve fazer

1. **.gitignore**: acrescentar
   ```
   pesquisa/
   videos/
   ```
   (dossiês, PDFs e vídeos brutos nunca vão para o repositório público).
2. **Ferramentas** (confirmar a licença com o JP antes de instalar, todas de código aberto):
   - `poppler` (pdftotext, pdftoppm) — leitura de PDFs;
   - `ffmpeg`, `auto-editor`, `whisper.cpp` + um modelo em português (medium ou maior) — vídeo.
3. **Zotero (o JP faz)**: criar a coleção CAA com uma subcoleção por guia. As pastas são criadas com `node scripts/gerar-colecoes-zotero.mjs` (o script gerado é colado no Zotero). O pesquisador lê PDFs e notas com `scripts/zotero.mjs`, pela API local do Zotero (Configurações → Avançado → permitir outros aplicativos). Sem isso, os PDFs podem ser salvos em `pesquisa/<caminho do guia>/pdfs/<chave>.pdf`.
4. **CLAUDE.md**: acrescentar a seção abaixo.
5. Conferir que o hook funciona: `echo '{"tool_input":{"command":"git status"}}' | node .claude/hooks/bloquear-guia-nao-verificado.mjs` deve sair sem erro.

## Seção para o CLAUDE.md

```markdown
## Produção de guias (agentes)

Guias são produzidos por agentes em `.claude/agents/`, com skills em `.claude/skills/`:
`/pesquisar <guia>` → checagem 1 do JP (dossiê) → `/escrever <guia>` → checagem 2 do JP → `/publicar <guia>`. Vídeo: `/editar-video <guia>`.

- Todo conteúdo factual de um guia vem do dossiê aprovado em `pesquisa/<caminho>/dossie.md`. Nada de conhecimento próprio.
- Só o JP aprova dossiês e guias.
- `pesquisa/` e `videos/` são privados.
- Um hook bloqueia o commit de guias publicados sem verificação aprovada. Guias isentos: `.claude/hooks/isentos.txt`.
```
