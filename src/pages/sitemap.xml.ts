import { getCollection } from 'astro:content';

export async function GET() {
  const site = 'https://example.com';
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const staticPages = ['', '/about/', '/archive/', '/tags/'];
  const blogPages = posts.map((p) => `/blog/${p.slug}/`);

  const tagSet = new Set<string>();
  posts.forEach((p) => p.data.tags.forEach((t: string) => tagSet.add(t)));
  const tagPages = [...tagSet].map((t) => `/tags/${t}/`);

  const allUrls = [...staticPages, ...blogPages, ...tagPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (url) => `  <url>
    <loc>${site}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === '/' ? '1.0' : url.startsWith('/blog/') ? '0.8' : '0.5'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
