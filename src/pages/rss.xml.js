import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

// Each item carries its photo as an <enclosure>, which is where Pinterest's RSS auto-publish
// takes the Pin image from. It points at the JPEG copy made by integrations/pin-images.mjs.
function pin(hero, site) {
  const m = hero?.src?.match(/^\/images\/(daily|lifestyle)\/(.+)\.webp$/);
  if (!m) return undefined;
  return { url: new URL(`/pins/${m[1]}/${m[2]}.jpg`, site).toString(), length: 0, type: 'image/jpeg' };
}

export async function GET(context) {
  const articles = await getCollection('articles', (e) => !e.data.draft);
  const lifestyle = await getCollection('lifestyle', (e) => !e.data.draft);
  const items = [
    ...articles.map((e) => ({ title: e.data.title, pubDate: e.data.pubDate, description: e.data.dek, link: `/articles/${e.slug}/`, enclosure: pin(e.data.hero, context.site) })),
    ...lifestyle.map((e) => ({ title: e.data.title, pubDate: e.data.pubDate, description: e.data.dek, link: `/lifestyle/${e.slug}/`, enclosure: pin(e.data.hero, context.site) })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);
  return rss({ title: SITE.name, description: SITE.description, site: context.site, items, customData: `<language>en-in</language>` });
}
