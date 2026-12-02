// Membaca artikel dan halaman markdown dari folder content/ saat build (static export).
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = path.join(process.cwd(), 'content');

export type Article = { slug: string; title: string; description: string; date: string; html: string; minutes: number; toc: TocItem[] };

function toDate(v: unknown): string {
  const d = v instanceof Date ? v : new Date(String(v ?? ''));
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}

export type TocItem = { id: string; text: string };

// Beri id pada setiap <h2> supaya bisa ditautkan dari daftar isi
function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
    let id = text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bagian';
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function readMd(file: string) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const { html, toc } = withHeadingIds(marked.parse(content, { async: false }) as string);
  const words = content.split(/\s+/).filter(Boolean).length;
  return { data, html, toc, minutes: Math.max(1, Math.round(words / 200)) };
}

export function getArticles(): Article[] {
  const dir = path.join(ROOT, 'articles');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, html, minutes, toc } = readMd(path.join(dir, f));
      if (data.draft) return null;
      return {
        slug: f.replace(/\.md$/, ''),
        title: String(data.title ?? ''),
        description: String(data.description ?? ''),
        date: toDate(data.date),
        html,
        minutes,
        toc,
      };
    })
    .filter((a): a is Article => !!a && !!a.title)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string) {
  return getArticles().find((a) => a.slug === slug);
}

export type Service = {
  slug: string; order: number; title: string; short: string; icon: string; seoTitle: string; description: string; lead: string;
  rates: string[]; plans: string[]; related: string[]; facts: { label: string; value: string }[]; html: string;
};

/** Halaman per layanan (content/layanan/*.md): judul, ringkasan, paket yang ditampilkan, artikel terkait */
export function getServices(): Service[] {
  const dir = path.join(ROOT, 'layanan');
  if (!fs.existsSync(dir)) return [];
  const list = (v: unknown) => (Array.isArray(v) ? v.map(String).filter(Boolean) : []);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, html } = readMd(path.join(dir, f));
      if (data.draft) return null;
      return {
        slug: f.replace(/\.md$/, ''),
        order: Number(data.order ?? 99),
        title: String(data.title ?? ''),
        short: String(data.short || data.title || ''),
        icon: String(data.icon || 'page'),
        facts: Array.isArray(data.facts) ? (data.facts as { label: string; value: string }[]).filter((x) => x && x.label && x.value) : [],
        seoTitle: String(data.seoTitle || data.title || ''),
        description: String(data.description ?? ''),
        lead: String(data.lead ?? ''),
        rates: list(data.rates),
        plans: list(data.plans),
        related: list(data.related),
        html,
      };
    })
    .filter((x): x is Service => !!x && !!x.title)
    .sort((a, b) => a.order - b.order);
}

export function getService(slug: string) {
  return getServices().find((x) => x.slug === slug);
}

export function getPage(name: string) {
  const { data, html, toc } = readMd(path.join(ROOT, 'pages', `${name}.md`));
  return { title: String(data.title ?? ''), description: String(data.description ?? ''), updated: toDate(data.updated), html, toc, data };
}

export function formatDate(iso: string) {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
