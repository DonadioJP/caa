import { getCollection, type CollectionEntry } from 'astro:content';
import { taxonomia, type No } from '../data/taxonomia';

export type Guia = CollectionEntry<'guias'>;

/** Rascunhos aparecem só em desenvolvimento. */
const visivel = (e: { data: { rascunho?: boolean } }) => import.meta.env.DEV || !e.data.rascunho;

export async function guiasPublicos() {
  const todos = await getCollection('guias', visivel);
  return todos.sort((a, b) => a.data.ordem - b.data.ordem || a.data.titulo.localeCompare(b.data.titulo, 'pt-BR'));
}

/* ---------- Taxonomia ---------- */

export interface NoComCaminho extends No {
  caminho: string; // "producao/bovinocultura-leite/bezerras"
  ancestrais: { nome: string; caminho: string }[];
}

/** Lista plana de todos os nós da taxonomia, com caminho completo. */
export function nosDaTaxonomia(): NoComCaminho[] {
  const saida: NoComCaminho[] = [];
  const percorrer = (nos: No[], pai: NoComCaminho | null) => {
    for (const no of nos) {
      const caminho = pai ? `${pai.caminho}/${no.slug}` : no.slug;
      const ancestrais = pai ? [...pai.ancestrais, { nome: pai.nome, caminho: pai.caminho }] : [];
      const item = { ...no, caminho, ancestrais };
      saida.push(item);
      if (no.filhos) percorrer(no.filhos, item);
    }
  };
  percorrer(taxonomia, null);
  return saida;
}

/** Nó da taxonomia que contém o guia (a pasta-mãe do guia). */
export function secaoDoGuia(id: string) {
  const pasta = id.split('/').slice(0, -1).join('/');
  return nosDaTaxonomia().find((n) => n.caminho === pasta);
}

/* ---------- Completude ---------- */

export interface Completude {
  /** Minutos de leitura do texto do guia */
  leitura: number;
  video: boolean;
}

/** Palavras por minuto: leitura atenta de texto técnico, no celular. */
const PALAVRAS_POR_MINUTO = 200;

/**
 * Minutos de leitura do texto do guia (o corpo do guia.mdx), arredondados
 * para cima. Não conta as marcas de achado, as citações [@chave], as
 * imagens, os endereços dos links nem as tags dos componentes.
 */
export function minutosDeLeitura(corpo: string): number {
  const texto = corpo
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ') // {/* A07 */}
    .replace(/^(import|export)\s.*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // imagens
    .replace(/\[(?:[^\]]*@[^\]]*)\]/g, ' ') // citações
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links: fica o texto
    .replace(/<[^>]*>/g, ' '); // tags de componentes e HTML
  const palavras = texto.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(palavras / PALAVRAS_POR_MINUTO));
}

export function completudeDoGuia(guia: Guia): Completude {
  return {
    leitura: minutosDeLeitura(guia.body ?? ''),
    video: guia.data.video?.status === 'publicado',
  };
}

export const rotulos = {
  evidencia: {
    forte: 'Evidência forte',
    moderada: 'Evidência moderada',
    limitada: 'Evidência limitada',
    posicionamento: 'Texto de posicionamento',
  },
  nivel: {
    introdutorio: 'Introdutório',
    intermediario: 'Intermediário',
    avancado: 'Avançado',
  },
} as const;

/** Endereço interno com o prefixo do site (base), ex.: url('busca/') → '/caa/busca/' no GitHub Pages. */
export const url = (caminho: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + caminho.replace(/^\//, '');

export const urlDoGuia = (id: string) => url(`${id}/`);

/** Planilha pública de achados do guia (achados.csv, na pasta do guia), se existir. */
const planilhas = import.meta.glob<string>('../content/guias/**/achados.csv', { query: '?raw', import: 'default', eager: true });
export const achadosDoGuia = (id: string): string | undefined => planilhas[`../content/guias/${id}/achados.csv`];
export const urlDosAchados = (id: string) => url(`achados/${id}.csv`);
export const slugTag = (t: string) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '-');
