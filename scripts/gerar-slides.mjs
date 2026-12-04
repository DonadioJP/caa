/**
 * GERA OS SLIDES PARA BAIXAR — roda depois do `astro build` (veja "build" no package.json).
 *
 * Para cada apresentação em dist/aulas/<guia>/index.html, salva:
 *   dist/aulas/<guia>.pdf   → os slides como estão no site (modo de impressão do Reveal.js)
 *   dist/aulas/<guia>.pptx  → os mesmos slides em PowerPoint editável: títulos, textos,
 *                             listas, tabelas, figuras e notas do apresentador
 *
 * Mesmo modelo visual para todas as apresentações, sem marca d'água.
 * Para com erro se uma apresentação passar de 50 slides.
 */
import { writeFile, stat } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { chromium } from 'playwright';
import PptxGenJS from 'pptxgenjs';
import { DIST, servirDist, pastasComPagina } from './servidor-dist.mjs';

const MAX_SLIDES = 50;
// Mesmas proporções dos slides do site (960 × 700 px)
const LARGURA = 10;
const ALTURA = (10 * 700) / 960;
const COR = { texto: '1B2318', pasto: '3B6B2A', ceu: '1F6596', terra: '7A3F22', cinza: '4E5A4A', fundo: 'F7F9F5' };
const FONTE_TITULO = 'Alegreya';
const FONTE_TEXTO = 'Alegreya Sans';

const { endereco, fechar } = await servirDist();
const pastas = await pastasComPagina(join(DIST, 'aulas'));
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
await pagina.emulateMedia({ colorScheme: 'light' });
const erros = [];

/** Lê cada slide da apresentação aberta e devolve o conteúdo, com as figuras em PNG. */
function lerSlides() {
  const paraPng = (src, largura) => new Promise((ok) => {
    const img = new Image();
    img.onload = () => {
      // Esquemas (SVG) são ampliados e vão em PNG; fotos ficam no tamanho original, em JPEG,
      // para o PowerPoint não passar de dezenas de MB.
      const vetor = /\.svg|image\/svg/.test(src);
      const escala = vetor ? Math.max(1, largura / (img.naturalWidth || largura)) : 1;
      const c = document.createElement('canvas');
      c.width = Math.round((img.naturalWidth || largura) * escala);
      c.height = Math.round((img.naturalHeight || largura * 0.6) * escala);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      ok({ dados: vetor ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85), w: c.width, h: c.height });
    };
    img.onerror = () => ok(null);
    img.src = src;
  });
  const trechos = (no, estilo = {}) => {
    const saida = [];
    for (const filho of no.childNodes) {
      if (filho.nodeType === Node.TEXT_NODE) {
        const texto = filho.textContent.replace(/\s+/g, ' ');
        if (texto.trim() || (saida.length && texto === ' ')) saida.push({ texto, ...estilo });
      } else if (filho.nodeType === Node.ELEMENT_NODE) {
        const tag = filho.tagName;
        if (tag === 'BR') saida.push({ texto: '\n', ...estilo });
        else if (['UL', 'OL', 'ASIDE', 'SVG', 'IMG'].includes(tag)) continue;
        else saida.push(...trechos(filho, {
          ...estilo,
          negrito: estilo.negrito || tag === 'STRONG' || tag === 'B',
          italico: estilo.italico || tag === 'EM' || tag === 'I',
        }));
      }
    }
    return saida;
  };
  const limpar = (runs) => {
    while (runs.length && !runs[0].texto.trim()) runs.shift();
    while (runs.length && !runs.at(-1).texto.trim()) runs.pop();
    if (runs.length) { runs[0].texto = runs[0].texto.trimStart(); runs.at(-1).texto = runs.at(-1).texto.trimEnd(); }
    return runs;
  };

  return (async () => {
    const folhas = [...document.querySelectorAll('.reveal .slides section')].filter((s) => !s.querySelector('section'));
    const paisagem = await paraPng(document.querySelector('.reveal .slides section.capa')?.getAttribute('data-background-image') ?? '', 1920);
    const slides = [];
    for (const s of folhas) {
      const slide = { tipo: s.classList.contains('capa') ? 'capa' : s.classList.contains('fim') ? 'fim' : 'normal', blocos: [], notas: '' };
      slide.notas = [...s.querySelectorAll('aside.notes')].map((n) => n.innerText.trim()).join('\n\n');
      const rotulo = s.querySelector('.rotulo, .secao');
      if (rotulo) slide.rotulo = rotulo.innerText.trim();
      const titulo = s.querySelector('h1, h2, h3');
      if (titulo) slide.titulo = titulo.innerText.trim();
      const percorrer = async (no) => {
        for (const el of no.children) {
          if (el === rotulo || el === titulo || el.tagName === 'ASIDE' || el.classList.contains('marca-capa')) continue;
          const tag = el.tagName;
          if (tag === 'P' && el.querySelector('img') && !el.innerText.trim()) { await percorrer(el); continue; }
          if (tag === 'IMG') {
            const png = await paraPng(el.src, 1600);
            if (png) slide.blocos.push({ t: 'img', ...png, legenda: el.alt });
          } else if (tag === 'UL' || tag === 'OL') {
            const itens = (lista, nivel) => {
              for (const li of lista.children) {
                slide.blocos.push({ t: 'li', ordenada: lista.tagName === 'OL', nivel, runs: limpar(trechos(li)) });
                for (const sub of li.querySelectorAll(':scope > ul, :scope > ol')) itens(sub, nivel + 1);
              }
            };
            itens(el, 0);
          } else if (tag === 'TABLE') {
            slide.blocos.push({ t: 'tabela', linhas: [...el.rows].map((r) => [...r.cells].map((c) => ({ texto: c.innerText.trim(), cabecalho: c.tagName === 'TH' }))) });
          } else if (['P', 'BLOCKQUOTE', 'H3', 'H4', 'SMALL', 'DIV'].includes(tag)) {
            if (tag === 'DIV' && el.children.length) { await percorrer(el); continue; }
            const runs = limpar(trechos(el));
            if (runs.length) slide.blocos.push({ t: 'p', runs, citacao: tag === 'BLOCKQUOTE', subtitulo: tag === 'H3' || tag === 'H4', pequeno: !!el.querySelector('small') || tag === 'SMALL' });
          }
        }
      };
      await percorrer(s);
      slides.push(slide);
    }
    return { slides, paisagem };
  })();
}

/** Monta um arquivo PowerPoint com o mesmo modelo para todas as apresentações. */
function montarPptx({ slides, paisagem }, titulo) {
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: 'CAA', width: LARGURA, height: ALTURA });
  pptx.layout = 'CAA';
  pptx.title = titulo;
  pptx.subject = 'Criação Animal Agroecológica';
  pptx.author = 'Criação Animal Agroecológica';
  pptx.theme = { headFontFace: FONTE_TITULO, bodyFontFace: FONTE_TEXTO };

  const margem = 0.6;
  for (const s of slides) {
    const slide = pptx.addSlide();
    slide.background = { color: COR.fundo };
    if ((s.tipo === 'capa' || s.tipo === 'fim') && paisagem) {
      const h = (LARGURA * paisagem.h) / paisagem.w;
      slide.addImage({ data: paisagem.dados, x: 0, y: ALTURA - h, w: LARGURA, h });
    }
    let y = s.tipo === 'normal' ? 0.45 : 0.9;
    if (s.rotulo) {
      slide.addText(s.rotulo.toUpperCase(), { x: margem, y, w: LARGURA - 2 * margem, h: 0.3, fontFace: FONTE_TEXTO, fontSize: 11, bold: true, color: s.tipo === 'capa' ? COR.terra : COR.pasto, charSpacing: 2, margin: 0 });
      y += 0.35;
    }
    if (s.titulo) {
      const grande = s.tipo === 'capa';
      const h = grande ? 1.6 : 1.0;
      slide.addText(s.titulo, { x: margem, y, w: LARGURA - 2 * margem, h, fontFace: FONTE_TITULO, fontSize: grande ? 40 : s.tipo === 'fim' ? 34 : 26, bold: true, color: COR.texto, valign: 'top', fit: 'shrink', margin: 0 });
      y += h + 0.15;
    }

    const imagens = s.blocos.filter((b) => b.t === 'img');
    const tabelas = s.blocos.filter((b) => b.t === 'tabela');
    const textos = s.blocos.filter((b) => b.t === 'p' || b.t === 'li');
    const base = s.tipo === 'normal' ? ALTURA - 0.45 : ALTURA * 0.62;
    const altura = Math.max(0.8, base - y);
    const larguraTexto = imagens.length && textos.length ? (LARGURA - 2 * margem) * 0.52 : LARGURA - 2 * margem;

    if (textos.length) {
      const caracteres = textos.reduce((n, b) => n + b.runs.reduce((m, r) => m + r.texto.length, 0), 0);
      const tamanho = s.tipo !== 'normal' ? 18 : caracteres > 600 ? 13 : caracteres > 380 ? 15 : caracteres > 220 ? 17 : 20;
      const linhas = [];
      for (const b of textos) {
        b.runs.forEach((r, i) => {
          const opcoes = { bold: r.negrito, italic: r.italico || b.citacao, color: r.negrito ? COR.pasto : b.pequeno ? COR.cinza : COR.texto };
          if (b.subtitulo) Object.assign(opcoes, { bold: true, fontFace: FONTE_TITULO });
          if (b.pequeno) opcoes.fontSize = Math.round(tamanho * 0.75);
          if (i === 0 && b.t === 'li') Object.assign(opcoes, { bullet: b.ordenada ? { type: 'number' } : { code: '2022' }, indentLevel: b.nivel });
          if (i === b.runs.length - 1) Object.assign(opcoes, { breakLine: true, paraSpaceAfter: 6 });
          linhas.push({ text: r.texto, options: opcoes });
        });
      }
      slide.addText(linhas, { x: margem, y, w: larguraTexto, h: tabelas.length ? altura / 2 : altura, fontFace: FONTE_TEXTO, fontSize: tamanho, color: COR.texto, valign: 'top', fit: 'shrink', margin: 0 });
    }
    if (imagens.length) {
      const x0 = textos.length ? margem + larguraTexto + 0.3 : margem;
      const w0 = textos.length ? LARGURA - margem - x0 : LARGURA - 2 * margem;
      const hCada = altura / imagens.length;
      imagens.forEach((img, i) => {
        const proporcao = img.w / img.h;
        let w = w0, h = w / proporcao;
        if (h > hCada - 0.1) { h = hCada - 0.1; w = h * proporcao; }
        slide.addImage({ data: img.dados, x: x0 + (w0 - w) / 2, y: y + i * hCada, w, h, altText: img.legenda || '' });
      });
    }
    if (tabelas.length) {
      const yTabela = textos.length ? y + altura / 2 + 0.1 : y;
      for (const t of tabelas) {
        const linhas = t.linhas.map((l) => l.map((c) => ({ text: c.texto, options: c.cabecalho ? { bold: true, color: COR.pasto } : {} })));
        slide.addTable(linhas, { x: margem, y: yTabela, w: LARGURA - 2 * margem, fontFace: FONTE_TEXTO, fontSize: 12, color: COR.texto, border: { type: 'solid', pt: 0.5, color: 'C9D3C2' }, autoPage: false });
      }
    }
    if (s.notas) slide.addNotes(s.notas);
  }
  return pptx;
}

for (const pasta of pastas) {
  const id = relative(join(DIST, 'aulas'), pasta).split(sep).join('/');

  // PowerPoint: lê o conteúdo de cada slide no modo normal
  await pagina.goto(`${endereco}/aulas/${id}/`, { waitUntil: 'networkidle' });
  await pagina.waitForSelector('.reveal.ready');
  await pagina.evaluate(() => document.fonts.ready);
  const conteudo = await pagina.evaluate(lerSlides);
  if (conteudo.slides.length > MAX_SLIDES) {
    erros.push(`${id}: ${conteudo.slides.length} slides, o limite é ${MAX_SLIDES}.`);
    continue;
  }
  const titulo = await pagina.title();
  const pptx = montarPptx(conteudo, titulo.replace(/^Slides: /, '').replace(/ · .*$/, ''));
  await writeFile(`${pasta}.pptx`, await pptx.write({ outputType: 'nodebuffer' }));

  // PDF: o modo de impressão do Reveal.js, um slide por página
  await pagina.goto(`${endereco}/aulas/${id}/?print-pdf`, { waitUntil: 'networkidle' });
  await pagina.waitForSelector('.reveal.ready');
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.emulateMedia({ media: 'print', colorScheme: 'light' });
  await writeFile(`${pasta}.pdf`, await pagina.pdf({ preferCSSPageSize: true, printBackground: true }));
  await pagina.emulateMedia({ media: 'screen', colorScheme: 'light' });

  const kb = async (f) => Math.round((await stat(f)).size / 1024);
  console.log(`[slides] ${id}: ${conteudo.slides.length} slides, PDF ${await kb(`${pasta}.pdf`)} KB, PowerPoint ${await kb(`${pasta}.pptx`)} KB`);
}

await navegador.close();
fechar();

if (erros.length) {
  console.error(`\n[slides] Não foi possível gerar ${erros.length} apresentação(ões):\n- ${erros.join('\n- ')}`);
  process.exit(1);
}
