#!/usr/bin/env node
/**
 * Hook PreToolUse (Bash): bloqueia `git commit` de guias publicados (sem `rascunho: true`)
 * cuja última verificação em pesquisa/<caminho>/verificacao.md não seja APROVADO.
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
const isentos = existsSync('.claude/hooks/isentos.txt')
  ? readFileSync('.claude/hooks/isentos.txt', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  : [];

// Considera o que já está no stage e, se o comando usa -a/--all, também o que foi modificado
const arquivos = new Set(sh('git diff --cached --name-only').split('\n').filter(Boolean));
if (/\s(-a|--all|-am)\b/.test(comando)) sh('git diff --name-only').split('\n').filter(Boolean).forEach((f) => arquivos.add(f));

const guias = new Set();
for (const f of arquivos) {
  const m = f.match(/^src\/content\/guias\/(.+)\/(guia\.mdx|aula\.md|caderno\.md)$/);
  if (m) guias.add(m[1]);
}

const problemas = [];
for (const caminho of guias) {
  if (isentos.includes(caminho)) continue;
  const arquivoGuia = `src/content/guias/${caminho}/guia.mdx`;
  const conteudo = sh(`git show :${arquivoGuia}`) || (existsSync(arquivoGuia) ? readFileSync(arquivoGuia, 'utf8') : '');
  if (/^rascunho:\s*true\s*$/m.test(conteudo)) continue; // rascunhos podem ser salvos
  const verif = `pesquisa/${caminho}/verificacao.md`;
  if (!existsSync(verif)) { problemas.push(`${caminho}: não há ${verif}`); continue; }
  const resultados = [...readFileSync(verif, 'utf8').matchAll(/^Resultado:\s*(\S+)/gm)].map((r) => r[1]);
  const ultimo = resultados.at(-1);
  if (ultimo !== 'APROVADO') problemas.push(`${caminho}: última verificação = ${ultimo ?? 'nenhuma'}`);
}

if (problemas.length) {
  console.error('Commit bloqueado: guia publicado sem verificação aprovada.\n- ' + problemas.join('\n- ') +
    '\nRode o verificador (ou mantenha `rascunho: true`) antes de fazer o commit.');
  process.exit(2);
}
process.exit(0);
