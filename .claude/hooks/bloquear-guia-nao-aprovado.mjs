#!/usr/bin/env node
/**
 * Hook PreToolUse (Bash e PowerShell): bloqueia `git commit` de guias publicados (sem `rascunho: true`)
 * sem a aprovação do JP: uma linha "Aprovado pelo JP", escrita por ele, em pesquisa/<caminho>/aprovacao.md.
 * Guias listados em .claude/hooks/isentos.txt são ignorados.
 * Código de saída 2 = bloqueia e mostra a mensagem ao Claude.
 */
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

let entrada = '';
for await (const pedaco of process.stdin) entrada += pedaco;
let comando = '';
try { comando = JSON.parse(entrada)?.tool_input?.command ?? ''; } catch { process.exit(0); }
if (!/\bgit\b[^;&|]*\bcommit\b/.test(comando)) process.exit(0);

const sh = (c) => { try { return execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return ''; } };
// O Git devolve caminhos a partir da raiz: trabalha sempre lá, mesmo se o comando vier de uma subpasta
const raiz = sh('git rev-parse --show-toplevel').trim();
if (raiz) process.chdir(raiz);
const isentos = existsSync('.claude/hooks/isentos.txt')
  ? readFileSync('.claude/hooks/isentos.txt', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  : [];

// O hook roda antes do comando. Com -a/--all, ou com `git add` na mesma linha, o que vai para o
// commit ainda não está no stage: nesses casos, considera também o que mudou na pasta de trabalho.
const linhas = (saida) => saida.split('\n').map((l) => l.trim()).filter(Boolean);
const arquivos = new Set(linhas(sh('git diff --cached --name-only')));
const comA = /\s(-a|--all|-am)\b/.test(comando);
const comAdd = /\bgit\b[^;&|]*\badd\b/.test(comando);
if (comA || comAdd) linhas(sh('git diff --name-only')).forEach((f) => arquivos.add(f));
if (comAdd) linhas(sh('git ls-files --others --exclude-standard')).forEach((f) => arquivos.add(f));

const guias = new Set();
for (const f of arquivos) {
  const m = f.match(/^src\/content\/guias\/(.+)\/(guia\.mdx|aula\.md|caderno\.md|achados\.csv)$/);
  if (m) guias.add(m[1]);
}

const problemas = [];
for (const caminho of guias) {
  if (isentos.includes(caminho)) continue;
  const arquivoGuia = `src/content/guias/${caminho}/guia.mdx`;
  // Lê a versão que vai para o commit: a da pasta de trabalho com -a ou `git add`, a do stage nos demais casos
  const daPasta = () => (existsSync(arquivoGuia) ? readFileSync(arquivoGuia, 'utf8') : '');
  const conteudo = comA || comAdd ? daPasta() : sh(`git show :${arquivoGuia}`) || daPasta();
  if (!conteudo) continue; // guia removido: não há o que verificar
  if (/^rascunho:\s*true\s*$/m.test(conteudo)) continue; // rascunhos podem ser salvos
  const aprovacao = `pesquisa/${caminho}/aprovacao.md`;
  if (!existsSync(aprovacao) || !/^aprovado pelo JP\b/im.test(readFileSync(aprovacao, 'utf8'))) problemas.push(`${caminho}: falta a linha "Aprovado pelo JP" em ${aprovacao}`);
}

if (problemas.length) {
  console.error('Commit bloqueado: guia publicado sem a aprovação do JP.\n- ' + problemas.join('\n- ') +
    '\nSó o JP escreve essa linha. Até lá, mantenha `rascunho: true`.');
  process.exit(2);
}
process.exit(0);
