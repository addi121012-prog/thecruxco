import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET(context) {
  const articles = await getCollection('articles', (e) => !e.data.draft);
  const lifestyle = await getCollection('lifestyle', (e) => !e.data.draft);
  const items = [
    ...articles.map((e) => ({ title: e.data.title, pubDate: e.data.pubDate, description: e.data.dek, link: `/articles/${e.slug}/` })),
    ...lifestyle.map((e) => ({ title: e.data.title, pubDate: e.data.pubDate, description: e.data.dek, link: `/lifestyle/${e.slug}/` })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items,
    // Renders the feed as a readable page in a browser instead of raw XML.
    stylesheet: '/rss-styles.xsl',
    customData: `<language>en-in</language>`,
  });
}
