// Articles are the .md files in /content/blog. The file name becomes the web address.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { asset } from './site';

export type Post = {
  slug: string; title: string; date: string; summary: string;
  cover: string; alt: string; tint: string; products: string[]; html: string; minutes: number;
};

const dir = path.join(process.cwd(), 'content/blog');

function read(file: string): Post {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${file} needs a settings block between two --- lines at the top`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':');
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  for (const need of ['title', 'date', 'summary', 'cover']) {
    if (!meta[need]) throw new Error(`content/blog/${file} is missing "${need}"`);
  }
  const html = (marked.parse(match[2], { async: false }) as string)
    .replace(/<table>/g, '<div class="table-box"><table>').replace(/<\/table>/g, '</table></div>');
  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title, date: meta.date, summary: meta.summary,
    cover: asset(meta.cover), alt: meta.alt ?? '', tint: meta.tint ?? '#bfe6f7',
    products: (meta.products ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    html, minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / 220)),
  };
}

export const posts = (): Post[] =>
  fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map(read).sort((a, b) => b.date.localeCompare(a.date));

export const showDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
