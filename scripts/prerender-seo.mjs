import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const rootDir = process.cwd();
const server = await createServer({
  configFile: path.join(rootDir, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});
try {
  const { SeoLandingPage, seoPages } = await server.ssrLoadModule('/src/components/SeoPages.tsx');
  const template = await readFile(path.join(rootDir, 'dist/index.html'), 'utf8');
  for (const page of seoPages) {
    const markup = renderToString(React.createElement(SeoLandingPage, { page }));
    const descriptionTag = `<meta name="description" content="${escapeAttribute(page.description)}" />`;
    const titleTag = `<title>${escapeText(page.title)}</title>`;
    const canonicalUrl = `https://solveigconciergerie.com${page.path}`;
    const ogImage = `https://solveigconciergerie.com${page.image}`;
    const html = template
      .replace(/<title>[\s\S]*?<\/title>/, titleTag)
      .replace(
        /<meta name="description"[^>]*>/,
        `${descriptionTag}\n    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n    <meta property="og:title" content="${escapeAttribute(page.title)}" />\n    <meta property="og:description" content="${escapeAttribute(page.description)}" />\n    <meta property="og:type" content="website" />\n    <meta property="og:image" content="${ogImage}" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${escapeAttribute(page.title)}" />\n    <meta name="twitter:description" content="${escapeAttribute(page.description)}" />`
      )
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const routeDir = path.join(rootDir, 'dist', page.path.slice(1));
    await mkdir(routeDir, { recursive: true });
    await writeFile(path.join(routeDir, 'index.html'), html, 'utf8');
  }
  console.log(`Pre-rendered ${seoPages.length} SEO pages into dist/.`);

  // Homepage: inject the real homepage markup + SEO head tags so crawlers get full content
  // without waiting for JavaScript. On the client, main.tsx replaces this markup with a fresh
  // render (data-prerender="replace"), so the visual result is strictly identical to before.
  const { AlmarisHome } = await server.ssrLoadModule('/src/components/AlmarisHome.tsx');
  const noop = () => {};
  const homeMarkup = renderToString(React.createElement(AlmarisHome, { onSelectService: noop, onOpenMorocco: noop }));
  const homeTitle = template.match(/<title>([\s\S]*?)<\/title>/)[1];
  const homeDescription = template.match(/<meta name="description" content="([^"]*)"/)[1];
  const homeUrl = 'https://solveigconciergerie.com/';
  const homeImage = 'https://solveigconciergerie.com/hero-marbella-coast.jpg';
  const homeSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${homeUrl}#website`,
      url: homeUrl,
      name: 'Solveig’s Prestige Services',
      inLanguage: 'fr',
      publisher: { '@id': 'https://solveigconciergerie.com/#organization' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://solveigconciergerie.com/#organization',
      name: 'Solveig’s Prestige Services',
      url: homeUrl,
      image: homeImage,
      logo: 'https://solveigconciergerie.com/favicon.svg',
      description: homeDescription,
      email: 'solveighybord@gmail.com',
      telephone: '+34 623 626 724',
      priceRange: '€€€',
      address: { '@type': 'PostalAddress', addressLocality: 'Mijas', addressRegion: 'Málaga', addressCountry: 'ES' },
      founders: [
        { '@type': 'Person', name: 'Solveig Hybord' },
        { '@type': 'Person', name: 'Dominique Hybord', jobTitle: 'Chef à domicile' },
      ],
      knowsLanguage: ['fr', 'en', 'es', 'ar'],
      areaServed: [
        { '@type': 'City', name: 'Mijas' },
        { '@type': 'Place', name: 'Mijas Pueblo' },
        { '@type': 'Place', name: 'La Cala de Mijas' },
        { '@type': 'Place', name: 'Mijas Costa' },
        { '@type': 'Place', name: 'Calahonda' },
        { '@type': 'Place', name: 'Riviera del Sol' },
        { '@type': 'City', name: 'Marbella' },
        { '@type': 'Place', name: 'Puerto Banús' },
        { '@type': 'Place', name: 'Nueva Andalucía' },
        { '@type': 'Place', name: 'Costa del Sol' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Conciergerie privée, gestion de propriété et chef à domicile à Mijas et Marbella',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conciergerie privée à Mijas', url: 'https://solveigconciergerie.com/conciergerie-mijas' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gestion de propriété à Mijas et Marbella' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gestion locative et location saisonnière à Mijas' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Chef à domicile à Mijas', url: 'https://solveigconciergerie.com/chef-a-domicile-mijas' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conciergerie privée à Marbella', url: 'https://solveigconciergerie.com/conciergerie-marbella' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Chef à domicile à Marbella', url: 'https://solveigconciergerie.com/chef-a-domicile-marbella' } },
        ],
      },
    },
  ];
  const homeHead = [
    `<meta name="description" content="${homeDescription}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${homeUrl}" />`,
    `<link rel="alternate" hreflang="fr" href="${homeUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${homeUrl}" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:site_name" content="Solveig’s Prestige Services" />`,
    `<meta property="og:url" content="${homeUrl}" />`,
    `<meta property="og:title" content="${homeTitle.replace(/"/g, '&quot;')}" />`,
    `<meta property="og:description" content="${homeDescription}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:image" content="${homeImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${homeTitle.replace(/"/g, '&quot;')}" />`,
    `<meta name="twitter:description" content="${homeDescription}" />`,
    `<meta name="twitter:image" content="${homeImage}" />`,
    `<script type="application/ld+json">${JSON.stringify(homeSchema).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  const homeHtml = template
    .replace(/<meta name="description"[^>]*>/, homeHead)
    .replace('<div id="root"></div>', `<div id="root" data-prerender="replace">${homeMarkup}</div>`);
  await writeFile(path.join(rootDir, 'dist/index.html'), homeHtml, 'utf8');
  console.log('Pre-rendered homepage into dist/index.html.');
} finally {
  await server.close();
}

function escapeAttribute(value) {
  return escapeText(value).replace(/"/g, '&quot;');
}
function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
