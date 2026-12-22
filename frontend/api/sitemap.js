// Vercel serverless function — generates a dynamic sitemap that includes
// static pages, blog articles, and live property listings.
// Served at /sitemap.xml via the rewrite in vercel.json.

import { BLOG_POSTS } from './_blogPosts.js';

const SITE_URL = 'https://www.lqaly.com';
const BACKEND_URL = process.env.VITE_API_BASE_URL || 'https://api.lqaly.com';

const STATIC_PAGES = [
  { url: '/',               changefreq: 'weekly',  priority: '1.0' },
  { url: '/properties',     changefreq: 'daily',   priority: '0.9' },
  { url: '/outils',         changefreq: 'monthly', priority: '0.9' },
  { url: '/blog',           changefreq: 'weekly',  priority: '0.8' },
  { url: '/about',          changefreq: 'monthly', priority: '0.7' },
  { url: '/contact',        changefreq: 'monthly', priority: '0.7' },
  { url: '/careers',        changefreq: 'monthly', priority: '0.5' },
  { url: '/privacy-policy', changefreq: 'yearly',  priority: '0.3' },
  { url: '/terms',          changefreq: 'yearly',  priority: '0.3' },
  { url: '/cookie-policy',  changefreq: 'yearly',  priority: '0.3' },
];

function toXmlUrl({ loc, lastmod, changefreq, priority }) {
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    lastmod    ? `    <lastmod>${lastmod}</lastmod>` : '',
    changefreq ? `    <changefreq>${changefreq}</changefreq>` : '',
    priority   ? `    <priority>${priority}</priority>` : '',
    '  </url>',
  ].filter(Boolean).join('\n');
}

export default async function handler(req, res) {
  const today = new Date().toISOString().split('T')[0];

  // Fetch live property listings from the backend
  let propertyUrls = [];
  try {
    const response = await fetch(`${BACKEND_URL}/api/products/list`, {
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const data = await response.json();
      const properties = data.property || data.properties || data.Products || [];
      propertyUrls = properties
        .filter((p) => p._id && p.status !== 'rejected')
        .map((p) => ({
          loc: `${SITE_URL}/property/${p._id}`,
          lastmod: p.updatedAt ? p.updatedAt.split('T')[0] : today,
          changefreq: 'weekly',
          priority: '0.8',
        }));
    }
  } catch {
    // Backend unreachable — still serve static + blog sitemap cleanly
  }

  const staticEntries = STATIC_PAGES.map((p) =>
    toXmlUrl({ loc: `${SITE_URL}${p.url}`, lastmod: today, ...p })
  );

  const blogEntries = (BLOG_POSTS || []).map((post) =>
    toXmlUrl({
      loc: `${SITE_URL}/blog/${post.slug}`,
      lastmod: post.lastmod || today,
      changefreq: 'monthly',
      priority: '0.7',
    })
  );

  const propertyEntries = propertyUrls.map(toXmlUrl);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries,
    ...blogEntries,
    ...propertyEntries,
    '</urlset>',
  ].join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
