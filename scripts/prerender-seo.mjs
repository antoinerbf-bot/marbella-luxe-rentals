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
} finally {
  await server.close();
}

function escapeAttribute(value) {
  return escapeText(value).replace(/"/g, '&quot;');
}
function escapeText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
