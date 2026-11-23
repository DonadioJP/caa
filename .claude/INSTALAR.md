# Instalação da linha de produção de guias

Descompacte este arquivo na raiz da pasta `caa` (os arquivos vão para `caa/.claude/`). Depois, peça ao Claude Code:

> leia .claude/INSTALAR.md e faça a instalação

## O que o Claude Code deve fazer

1. **.gitignore**: acrescentar
   ```
   pesquisa/
   videos/
   ```
   (planilhas de trabalho, PDFs e vídeos brutos nunca vão para o repositório público).
2. **Ferramentas** (confirmar a licença com o JP antes de instalar, todas de código aberto):
   - `poppler` (pdftotext, pdftoppm) — leitura de PDFs;
   - `ffmpeg`, `auto-editor`, `whisper.cpp` + um modelo em português (medium ou maior) — vídeo. No Windows: `uv tool install auto-editor`; o `whisper-bin-x64.zip` de uma versão do whisper.cpp que traga binários (hoje a v1.9.2) e o modelo `ggml-large-v3-turbo.bin` ficam em `%LOCALAPPDATA%\Programs\whisper.cpp\`, com um atalho `whisper-cli` em `~/.local/bin`. Confira o SHA-256 de cada download.
3. **Zotero (o JP faz)**: criar a coleção CAA com uma subcoleção por guia. As pastas são criadas com `node scripts/gerar-colecoes-zotero.mjs` (o script gerado é colado no Zotero). O extrator lê PDFs e notas com `scripts/zotero.mjs`, pela API local do Zotero (Configurações → Avançado → permitir outros aplicativos). Sem isso, os PDFs podem ser salvos em `pesquisa/<caminho do guia>/pdfs/<chave>.pdf`.
4. Conferir que o hook funciona: `echo '{"tool_input":{"command":"git status"}}' | node .claude/hooks/bloquear-guia-nao-aprovado.mjs` deve sair sem erro. Ele só vale para os commits feitos pelo Claude Code, não para os feitos direto no terminal.
