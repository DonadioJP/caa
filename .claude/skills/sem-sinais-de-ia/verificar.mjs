#!/usr/bin/env node
// Aponta trechos com sinais de texto gerado por IA em arquivos .md, .mdx ou .txt.
//
// Uso:
//   node .claude/skills/sem-sinais-de-ia/verificar.mjs <arquivo> [<arquivo>...]
//   node .claude/skills/sem-sinais-de-ia/verificar.mjs --resumo <arquivo>
//
// O resultado é uma lista de lugares para reler, e não um veredito.
// Base: Wikipédia, "Sinais de texto gerado por inteligência artificial" (CC BY-SA 4.0).
// Ignora comentários {/* */} e <!-- -->, citações [@chave], endereços, blocos de código
// e linhas de import/export.

import { readFileSync } from 'node:fs';

const LETRA = '[\\p{L}\\p{N}]';
const INICIO = `(?<!${LETRA})`;
const FIM = `(?!${LETRA})`;

// Cada regra tem um tipo, um peso e padrões (regex sem as bordas de palavra).
const regras = [
  {
    tipo: 'importância inflada',
    padroes: [
      '(desempenh|exerc|assum|cumpr)\\p{L}*\\s+(um\\s+)?papel\\s+(\\p{L}+\\s+)?(crucial|fundamental|vital|decisivo|central|essencial|chave|primordial|importante|significativo|estratégico)',
      'papel\\s+(crucial|fundamental|vital|decisivo|primordial|chave)',
      '(marc|represent)\\p{L}*\\s+(um|uma)\\s+(marco|virada|mudança|ruptura|novo capítulo)',
      'ponto de virada', 'divisor de águas', 'pedra angular', 'legado duradouro', 'marca indelével',
      'abr\\p{L}*\\s+(o\\s+)?caminho\\s+para', 'abrindo\\s+(o\\s+)?caminho', 'paviment\\p{L}*\\s+(o\\s+)?caminho', 'prepar\\p{L}*\\s+o terreno',
      'tendências mais amplas', '(debate|discussão|movimento|cenário|panorama)s?\\s+mais\\s+amplos?',
      'lanç\\p{L}*\\s+luz',
      '(sublinh|ressalt|destac|evidenci|reforç|enfatiz|realç)\\p{L}*\\s+(a|sua|seu|o)\\s+(importância|relevância|necessidade|papel|valor)',
      'testemunho\\s+d[eoa]s?', 'profundamente enraizad\\p{L}*', '(cenário|panorama) em (constante )?evolução', 'em constante evolução',
      'no cerne d[eoa]s?', 'no coração d[eoa]s?',
    ],
  },
  {
    tipo: '"é" evitado',
    padroes: [
      '(serve|servem|servindo|serviu|serviram|atua|atuam|atuando|atuou|funciona|funcionam|funcionando|opera|operam)\\s+como',
      'configur\\p{L}*-se\\s+como', 'se\\s+configur\\p{L}*\\s+como', 'ergu\\p{L}*-se\\s+como', 'ostent\\p{L}*',
    ],
  },
  {
    tipo: 'gerúndio de análise',
    semBordaInicial: true,
    padroes: [
      ',\\s+(contribuindo|garantindo|assegurando|destacando|ressaltando|sublinhando|enfatizando|evidenciando|refletindo|simbolizando|reforçando|promovendo|fomentando|consolidando|potencializando|demonstrando|ilustrando|abrindo|pavimentando|preparando|marcando|moldando|realçando|culminando)',
    ],
  },
  {
    tipo: 'contraste de fórmula',
    padroes: [
      'não\\s+(apenas|só|somente|simplesmente)\\s[^.;:]{1,90}?,?\\s+(mas|como)\\s+também',
      'não\\s+se\\s+trata\\s+(apenas\\s+|só\\s+|somente\\s+)?de',
      'mais\\s+do\\s+que\\s+(um|uma|apenas|simplesmente|só)',
      'em\\s+vez\\s+de', 'ao\\s+invés\\s+de',
    ],
  },
  {
    tipo: 'atribuição vaga',
    padroes: [
      '(estudos|pesquisas|especialistas|autores|pesquisadores|críticos|observadores|analistas|evidências)\\s+(mostram|indicam|apontam|sugerem|afirmam|argumentam|defendem|destacam|ressaltam|concordam|revelam)',
      'a\\s+literatura\\s+(mostra|indica|aponta|sugere|revela|destaca)',
      '(diversos|vários|muitos|numerosos|inúmeros|diferentes)\\s+(estudos|autores|trabalhos|pesquisadores|especialistas|críticos)',
      'há\\s+(um\\s+)?consenso', 'é\\s+amplamente\\s+(reconhecid|aceit|sabid|difundid)\\p{L}*', 'sabe-se\\s+que', 'acredita-se\\s+que',
    ],
  },
  {
    tipo: 'desafios e futuro',
    padroes: [
      'apesar\\s+(dos|desses|destes|de\\s+seus|de\\s+suas|das|dessas|destas)\\s+(desafios|avanços|limitações|dificuldades|obstáculos)',
      'o\\s+futuro\\s+(é|parece|se\\s+mostra)\\s+promissor', 'perspectivas\\s+(futuras|promissoras)',
      'mais\\s+(pesquisas|estudos)\\s+(são|serão|seriam)\\s+necessári\\p{L}*', 'longo\\s+caminho', 'ainda\\s+há\\s+muito\\s+(a|por)\\s+fazer',
    ],
  },
  {
    tipo: 'ressalva de fórmula',
    padroes: [
      '(informações|evidências|fontes|dados)\\s+disponíveis',
      'não\\s+(está|estão|é|são)\\s+amplamente\\s+(documentad|disponíve|divulgad|conhecid)\\p{L}*',
      'é\\s+importante\\s+(notar|ressaltar|destacar|lembrar|observar|mencionar|salientar)',
      '(vale|cabe|convém)\\s+(ressaltar|destacar|lembrar|notar|mencionar|salientar|observar)',
      'dev\\p{L}*\\s+ser\\s+(entendid|interpretad|lid|tratad|vist)\\p{L}*\\s+como\\s[^.;]{1,80}?\\s+e\\s+não\\s+como',
      'por\\s+si\\s+sós?',
      'não\\s+deve\\s+ser\\s+confundid\\p{L}*',
    ],
  },
  {
    tipo: 'resumo de fecho',
    padroes: ['em\\s+suma', 'em\\s+resumo', 'em\\s+síntese', 'em\\s+última\\s+análise', 'de\\s+modo\\s+geral', 'em\\s+conclusão', 'conclui-se\\s+que'],
  },
  {
    tipo: 'vocabulário de IA',
    padroes: [
      'crucia(l|is)', 'fundamenta(l|is)', 'essencia(l|is)', 'vita(l|is)', 'decisiv[oa]s?', 'primordia(l|is)', 'pila(r|res)', 'marcos?',
      'robust[oa]s?', 'valios[oa]s?', 'vibrantes?', 'inovador(a|es|as)?', 'notáve(l|is)', 'renomad[oa]s?', 'abrangentes?',
      'multifacetad[oa]s?', 'intrincad[oa]s?', 'sem\\s+precedentes', 'transformador(a|es|as)?',
      'potencializ\\p{L}*', 'alavanc\\p{L}*', 'impulsion\\p{L}*', 'catalis\\p{L}*', 'foment\\p{L}*', 'aprimor\\p{L}*', 'otimiz\\p{L}*',
      'cenários?', 'panoramas?', 'jornadas?', 'tapeçarias?', 'mergulh\\p{L}*', 'aprofund\\p{L}*-se', 'se\\s+aprofund\\p{L}*',
      'destac\\p{L}*', 'ressalt\\p{L}*', 'sublinh\\p{L}*', 'enfatiz\\p{L}*', 'evidenci\\p{L}*',
      'notadamente', 'sobremaneira', 'inegavelmente', 'indubitavelmente', 'inquestionavelmente',
    ],
  },
  {
    tipo: 'resto de conversa',
    padroes: [
      'claro!', 'certamente!', 'espero\\s+que\\s+(isso|isto|este\\s+texto)\\s+(ajude|seja\\s+útil)', 'aqui\\s+(está|estão)',
      'se\\s+(quiser|preferir|desejar),?\\s+posso', 'me\\s+(avise|diga)\\s+se', 'posso\\s+(ajudar|ajustar|expandir|reescrever)',
      'como\\s+(um\\s+)?modelo\\s+de\\s+linguagem', 'até\\s+minha\\s+última\\s+atualização', 'você\\s+tem\\s+(toda\\s+a\\s+)?razão',
      '\\[(inserir|insira|adicione|preencha|preencher|nome\\s+d[oa]|xx+)[^\\]]*\\]', '20\\d\\d-xx-xx',
    ],
  },
];

const regrasCompiladas = regras.map((r) => ({
  tipo: r.tipo,
  re: new RegExp(r.padroes.map((p) => `${r.semBordaInicial ? '' : INICIO}(?:${p})${FIM}`).join('|'), 'giu'),
}));

// Conectivo no início da frase: sinal fraco.
const reConectivo = /(?:^|[.?;:]\s+)(Além disso|Ademais|Adicionalmente|Outrossim|Nesse sentido|Neste sentido|Nesse contexto|Neste contexto|Dessa forma|Desta forma|Desse modo|Deste modo|Assim sendo|Notavelmente)(?![\p{L}\p{N}])/gu;
const reTravessao = /—|\s–\s/g;
const reEmoji = /\p{Extended_Pictographic}/gu;
const reExclamacao = /(?<=[\p{L}\p{N})"'»])!(?=\s|$)/gu;
const reNegrito = /\*\*[^*\n]+\*\*/g;
const reItemComTitulo = /^\s*(?:[-*+]|\d+[.)])\s+(?:\*\*[^*]+\*\*\s*[:—–]|\*\*[^*]+:\*\*)/;
const reTitulo = /^(#{1,6})\s+(.+)$/;
// Marcas que os chatbots deixam em endereços e citações (procuradas no texto original).
const reMarcaDeChatbot = /utm_source=(?:openai|chatgpt\.com|copilot\.com)|referrer=grok\.com|oaicite|oai_citation|contentReference|turn0search|grok_card/g;

// Troca por espaços, mantendo as quebras de linha (e os números de linha).
const apagar = (m) => m.replace(/[^\n]/g, ' ');

function limpar(texto) {
  let t = texto
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, apagar)
    .replace(/<!--[\s\S]*?-->/g, apagar)
    .replace(/\[-?@[^\]]+\]/g, apagar)
    .replace(/https?:\/\/\S+/g, apagar);
  let emCodigo = false;
  // Frontmatter: lê só os valores (Em 1 minuto, descrição, achados), sem os nomes dos campos.
  let emFrontmatter = t.startsWith('---');
  return t.split('\n').map((linha, i) => {
    if (/^---\s*$/.test(linha)) { if (i > 0) emFrontmatter = false; return ''; }
    if (emFrontmatter) return linha.replace(/^(\s*-?\s*)[\p{L}\p{N}_.-]+:(\s|$)/u, apagar);
    if (/^\s*```/.test(linha)) { emCodigo = !emCodigo; return ''; }
    if (emCodigo) return '';
    if (/^\s*(import|export)\s/.test(linha)) return '';
    return linha;
  });
}

function trecho(linha, inicio, fim) {
  const a = Math.max(0, inicio - 35);
  const b = Math.min(linha.length, fim + 35);
  return ((a > 0 ? '…' : '') + linha.slice(a, b) + (b < linha.length ? '…' : '')).replace(/\s+/g, ' ').trim();
}

function verificar(caminho, soResumo) {
  const original = readFileSync(caminho, 'utf8');
  const linhasOriginais = original.split('\n');
  const linhas = limpar(original);
  const palavras = linhas.join(' ').match(/\p{L}+/gu)?.length ?? 0;
  const achados = [];
  const contagem = {};
  let negritos = 0;
  const conta = (tipo) => { contagem[tipo] = (contagem[tipo] ?? 0) + 1; };

  linhas.forEach((linha, i) => {
    const n = i + 1;
    for (const { tipo, re } of regrasCompiladas) {
      for (const m of linha.matchAll(re)) {
        achados.push({ n, tipo, texto: trecho(linha, m.index, m.index + m[0].length) });
        conta(tipo);
      }
    }
    for (const m of linha.matchAll(reConectivo)) {
      achados.push({ n, tipo: 'conectivo de abertura (fraco)', texto: trecho(linha, m.index, m.index + m[0].length) });
      conta('conectivo de abertura (fraco)');
    }
    for (const [re, tipo] of [[reTravessao, 'travessão'], [reEmoji, 'emoji'], [reExclamacao, 'exclamação']]) {
      for (const m of linha.matchAll(re)) {
        achados.push({ n, tipo, texto: trecho(linha, m.index, m.index + m[0].length) });
        conta(tipo);
      }
    }
    for (const m of (linhasOriginais[i] ?? '').matchAll(reMarcaDeChatbot)) {
      achados.push({ n, tipo: 'resto de conversa', texto: m[0] });
      conta('resto de conversa');
    }
    const nNegrito = (linha.match(reNegrito) ?? []).length;
    negritos += nNegrito;
    if (reItemComTitulo.test(linha)) {
      achados.push({ n, tipo: 'item de lista com título em negrito', texto: trecho(linha, 0, 40) });
      conta('item de lista com título em negrito');
    } else if (nNegrito >= 3) {
      achados.push({ n, tipo: 'negrito em excesso', texto: `${nNegrito} trechos em negrito na linha` });
      conta('negrito em excesso');
    }
    const titulo = linha.match(reTitulo);
    if (titulo) {
      const maiusculas = titulo[2].split(/\s+/).slice(1)
        .filter((p) => p.length >= 4 && /^\p{Lu}/u.test(p) && !/^[\p{Lu}\p{N}]+$/u.test(p));
      if (maiusculas.length >= 2) {
        achados.push({ n, tipo: 'título com maiúsculas', texto: titulo[2].trim() });
        conta('título com maiúsculas');
      }
    }
  });

  console.log(`\n${caminho}: ${palavras} palavras`);
  if (!soResumo) {
    for (const a of achados) console.log(`  L${a.n}  [${a.tipo}] ${a.texto}`);
  }
  const vocab = contagem['vocabulário de IA'] ?? 0;
  const porMil = palavras ? ((vocab / palavras) * 1000).toFixed(1).replace('.', ',') : '0';
  console.log('\n  Resumo:');
  const tipos = Object.entries(contagem).sort((a, b) => b[1] - a[1]);
  if (!tipos.length) console.log('    nada apontado (releia mesmo assim: fecho genérico, trio e troca de sinônimos só a leitura acha)');
  for (const [tipo, qtd] of tipos) console.log(`    ${tipo}: ${qtd}`);
  console.log(`    vocabulário de IA por mil palavras: ${porMil}`);
  console.log(`    trechos em negrito no arquivo: ${negritos}`);
}

const args = process.argv.slice(2);
const soResumo = args.includes('--resumo');
const arquivos = args.filter((a) => a !== '--resumo');
if (!arquivos.length) {
  console.error('Uso: node .claude/skills/sem-sinais-de-ia/verificar.mjs [--resumo] <arquivo> [<arquivo>...]');
  process.exit(1);
}
for (const arquivo of arquivos) verificar(arquivo, soResumo);
