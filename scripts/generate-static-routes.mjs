/**
 * Post-build step: gives every route its own HTML file and writes sitemap.xml.
 *
 * GitHub Pages has no SPA fallback other than 404.html, which it serves with a 404 status, so
 * search engines refuse to index deep links. A copy of index.html at <route>.html makes GitHub
 * Pages answer /<route> with a 200 instead; the Angular router then renders the page as usual.
 *
 * Usage: node scripts/generate-static-routes.mjs [build output folder, default "docs"]
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import ts from 'typescript';

const SITE_URL = 'https://aryobarzan.com';
const APP_DIR = resolve(import.meta.dirname, '../src/app');
const ARTICLES_MODULE = './core/services/article/articles';

/** Routes that get a file but stay out of the sitemap: /home shows the same page as /. */
const NOT_IN_SITEMAP = new Set(['home']);

/** Transpiles a TypeScript module to CommonJS and evaluates it, resolving imports with `load`. */
function evaluate(file, load) {
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function('exports', 'require', outputText)(exports, load);
  return exports;
}

/**
 * Reads the paths from the real route config, so new pages and articles are picked up by
 * themselves. Only the paths matter here: component imports are stubbed with an empty module.
 */
function readRoutePaths() {
  const { routes } = evaluate(join(APP_DIR, 'app.routes.ts'), (specifier) =>
    specifier === ARTICLES_MODULE ? evaluate(join(APP_DIR, `${specifier}.ts`), () => ({})) : {},
  );

  return routes.map((route) => {
    // Fail the build rather than silently skip a route this script can't turn into a file.
    if (typeof route.path !== 'string' || /[:*]/.test(route.path) || route.children) {
      throw new Error(`Unsupported route (parameter, wildcard or children): ${route.path}`);
    }
    return route.path;
  });
}

const outputDir = resolve(process.argv[2] ?? 'docs');
const indexFile = join(outputDir, 'index.html');
if (!existsSync(indexFile)) {
  throw new Error(`${indexFile} not found: run "ng build" first.`);
}

const paths = readRoutePaths();

for (const path of paths.filter(Boolean)) {
  const file = join(outputDir, `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync(indexFile, file);
}

const sitemapUrls = paths
  .filter((path) => !NOT_IN_SITEMAP.has(path))
  .map((path) => `  <url><loc>${new URL(path, SITE_URL)}</loc></url>`);

writeFileSync(
  join(outputDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`,
);

console.log(
  `Wrote ${paths.length - 1} route files and a sitemap with ${sitemapUrls.length} URLs to ${outputDir}`,
);
