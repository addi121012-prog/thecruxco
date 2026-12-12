import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET() {
  const articles = await getCollection('articles', (e) => !e.data.draft);
  const lifestyle = await getCollection('lifestyle', (e) => !e.data.draft);

  const staticPages = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/career/', priority: '1.0', changefreq: 'weekly' },
    { url: '/terms/', priority: '0.3', changefreq: 'yearly' },
    { url: '/refund-policy/', priority: '0.3', changefreq: 'yearly' },
    { url: '/articles/', priority: '0.9', changefreq: 'daily' },
    { url: '/lifestyle/', priority: '0.8', changefreq: 'weekly' },
    { url: '/about/', priority: '0.6', changefreq: 'monthly' },
    { url: '/contact/', priority: '0.4', changefreq: 'monthly' },
    { url: '/privacy/', priority: '0.3', changefreq: 'yearly' },
  ];
  const day = (d) => d.toISOString().split('T')[0];
  const articleUrls = articles.sort((a, b) => +b.data.pubDate - +a.data.pubDate).map((e) => ({ url: `/articles/${e.slug}/`, priority: '0.8', changefreq: 'monthly', lastmod: day(e.data.pubDate) }));
  const lifeUrls = lifestyle.sort((a, b) => +b.data.pubDate - +a.data.pubDate).map((e) => ({ url: `/lifestyle/${e.slug}/`, priority: '0.7', changefreq: 'monthly', lastmod: day(e.data.pubDate) }));

  const allUrls = [...staticPages, ...articleUrls, ...lifeUrls];
  const today = new Date().toISOString().split('T')[0];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url>
    <loc>${SITE.url}${u.url}</loc>
    <lastmod>${u.lastmod ?? today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
