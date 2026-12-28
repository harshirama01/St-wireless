import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { siteUrl } from '@/lib/url';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, { url: `${siteUrl}/blog` }, ...posts().map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date }))];
}
