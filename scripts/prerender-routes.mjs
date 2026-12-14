import fs from 'node:fs/promises';
import path from 'node:path';
import { prerenderPages, SITE_URL, excludedSitemapRoutes, canonicalRouteAliases, isAppLinkRoute } from './seo-routes.mjs';
import { smartAppBannerMeta } from './smart-app-banner.mjs';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const baseTemplatePath = path.join(distDir, 'index.html');
const baseTemplate = await fs.readFile(baseTemplatePath, 'utf8');
const familyAnswersPath = path.join(root, 'src', 'data', 'familyAddictionAnswers.ts');
const blogPostsPath = path.join(root, 'src', 'data', 'blogPosts.ts');
const appPath = path.join(root, 'src', 'App.tsx');
const routeMetadataPath = path.join(root, 'src', 'data', 'routeMetadata.ts');
const pagesDir = path.join(root, 'src', 'pages');
const distAssetsDir = path.join(distDir, 'assets');

const escapeHtml = (value) => String(value || '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const decodeStringLiteral = (value = '') => value
  .replace(/\\"/g, '"')
  .replace(/\\'/g, "'")
  .replace(/\\n/g, ' ')
  .replace(/\\u2019/g, '\u2019')
  .replace(/\\u201c/g, '\u201c')
  .replace(/\\u201d/g, '\u201d');

const getStringField = (block, field) => {
  const match = block.match(new RegExp(`${field}\\s*[:=]\\s*"((?:\\\\.|[^"\\\\])*)"`))
    || block.match(new RegExp(`${field}\\s*[:=]\\s*'((?:\\\\.|[^'\\\\])*)'`));
  return match ? decodeStringLiteral(match[1]) : '';
};

const getIdentifierField = (block, field) => {
  const match = block.match(new RegExp(`${field}:\\s*([A-Za-z0-9_]+)`));
  return match ? match[1] : '';
};

// Keep in step with src/lib/seoTitle.ts: cut at a word boundary, never
// mid-word, and drop the " | Sober Helpline" suffix before cutting words.
const cutAtWord = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = (lastSpace > maxLength * 0.5 ? slice.slice(0, lastSpace) : slice).replace(/[\s,:;|&\-\u2013\u2014]+$/, '');
  return `${cut}\u2026`;
};

const truncateDescription = (value) => cutAtWord(String(value || '').replace(/\s+/g, ' ').trim(), 160);

const fitSeoTitle = (value, maxLength = 60) => {
  const cleaned = String(value || '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  const suffix = ' | Sober Helpline';
  const base = cleaned.endsWith(suffix) ? cleaned.slice(0, -suffix.length).trim() : cleaned;
  return cutAtWord(base, maxLength);
};

const buildSeoTitle = (value) => {
  const cleaned = String(value || '').replace(/\s+/g, ' ').trim();
  const suffix = ' | Sober Helpline';
  return fitSeoTitle(cleaned.includes('Sober Helpline') ? cleaned : `${cleaned}${suffix}`);
};

const readDistAssets = async () => {
  try {
    return await fs.readdir(distAssetsDir);
  } catch {
    return [];
  }
};

const resolveBlogImageUrl = (assetFile, emittedAssets) => {
  if (!assetFile) return `${SITE_URL}/favicon.png`;

  const parsed = path.parse(assetFile);
  const emitted = emittedAssets.find((file) => file.startsWith(`${parsed.name}-`) && file.endsWith(parsed.ext))
    || emittedAssets.find((file) => file === `${parsed.name}${parsed.ext}`);

  return emitted ? `${SITE_URL}/assets/${emitted}` : `${SITE_URL}/favicon.png`;
};

const getBlogPostPages = async () => {
  let source = '';
  try {
    source = await fs.readFile(blogPostsPath, 'utf8');
  } catch {
    return [];
  }

  const emittedAssets = await readDistAssets();
  const assetImports = new Map(
    [...source.matchAll(/import\s+([A-Za-z0-9_]+)\s+from\s+["']@\/assets\/([^"']+)["']/g)]
      .map(([, identifier, assetFile]) => [identifier, assetFile])
  );

  const slugMatches = [...source.matchAll(/\bslug:\s*"((?:\\.|[^"\\])*)"/g)];

  return slugMatches.map((match, index) => {
    const slug = decodeStringLiteral(match[1]);
    const nextMatch = slugMatches[index + 1];
    const block = source.slice(match.index, nextMatch?.index ?? source.length);
    const title = getStringField(block, 'seoTitle') || getStringField(block, 'title');
    const description = truncateDescription(getStringField(block, 'metaDescription') || getStringField(block, 'excerpt'));
    const category = getStringField(block, 'category');
    const author = getStringField(block, 'author') || 'Matt Brown';
    const date = getStringField(block, 'date');
    const imageIdentifier = getIdentifierField(block, 'image');
    const image = resolveBlogImageUrl(assetImports.get(imageIdentifier), emittedAssets);
    const route = `/blog/${slug}`;
    const canonicalPath = canonicalRouteAliases.get(route);
    const canonical = `${SITE_URL}${canonicalPath ?? route}`;

    if (!slug || !title || !description) return null;

    return {
      route,
      canonicalPath,
      title: buildSeoTitle(title),
      description,
      image,
      ogType: 'article',
      publishedTime: date,
      modifiedTime: date,
      section: category,
      author,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        image,
        author: {
          "@type": "Person",
          name: author,
          url: "https://freedominterventions.com/interventionist",
        },
        publisher: {
          "@type": "Organization",
          name: "Sober Helpline",
          url: SITE_URL,
        },
        datePublished: date,
        dateModified: date,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
        articleSection: category,
        isAccessibleForFree: true,
      },
      noscriptHtml: `<main><h1>${escapeHtml(title)}</h1><img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" style="max-width:100%;height:auto;"><p>${escapeHtml(description)}</p><p><a href="${canonical}">Read this article on Sober Helpline</a></p><p><a href="https://soberhelpline.com/book-consultation">Book a consultation</a> <a href="https://soberhelpline.com/family-squares">Join Family Squares</a></p></main>`,
    };
  }).filter(Boolean);
};

const familyAnswersSource = await fs.readFile(familyAnswersPath, 'utf8');
const familyAnswerPages = [...familyAnswersSource.matchAll(/slug:\s*"([^"]+)"[\s\S]*?question:\s*"([^"]+)"[\s\S]*?shortAnswer:\s*\n?\s*"([^"]+)"/g)]
  .map(([, slug, question, shortAnswer]) => {
    const title = `${question} | Sober Helpline`;
    const description = shortAnswer;
    const escapedQuestion = escapeHtml(question);
    const escapedAnswer = escapeHtml(shortAnswer);

    return {
      route: `/family-addiction-answers/${slug}`,
      pageFile: 'FamilyAddictionAnswerDetail',
      routePattern: '/family-addiction-answers/:answerSlug',
      title,
      description,
      noscriptHtml: `<main><h1>${escapedQuestion}</h1><p>${escapedAnswer}</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> <a href="https://soberhelpline.com/book-consultation">Book a private session</a> <a href="https://soberhelpline.com/intervention-help">Check intervention readiness</a></p></main>`,
    };
  });

// BlogArticle and the static body use the first record for an explicit slug.
// Do not let a later duplicate overwrite that article's head on disk.
const seenBlogRoutes = new Set();
const blogPostPages = (await getBlogPostPages()).filter(({ route }) => {
  if (seenBlogRoutes.has(route)) return false;
  seenBlogRoutes.add(route);
  return true;
});
// Compile the exact public React content renderer through Vite. No application,
// auth, network data, or private routes enter this build-only module graph.
const { createServer } = await import('vite');
// react-helmet-async ships CommonJS; bundling it into the SSR graph lets the
// page renderer below import its named exports.
const articleCompiler = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, logLevel: 'error', ssr: { noExternal: ['react-helmet-async'] } });
try {
  const { staticArticleSlugs } = await articleCompiler.ssrLoadModule('/src/lib/articlePilot.tsx');
  // Legacy records without explicit slugs are still served by BlogArticle's
  // numeric fallback. Give those existing URLs article head tags rather than
  // the homepage SPA shell; retain the renderer's image-derived canonical.
  const { blogPosts } = await articleCompiler.ssrLoadModule('/src/data/blogPosts.ts');
  const { fitSeoDescription } = await articleCompiler.ssrLoadModule('/src/lib/seoTitle.ts');
  const emittedAssets = await readDistAssets();
  const builtPosts = blogPosts.map((post) => ({
    ...post,
    image: post.image?.startsWith('http') ? post.image : resolveBlogImageUrl((post.image || '').split('/').pop(), emittedAssets),
  }));
  const titleSlug = (title) => (title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const imageSlug = (image) => {
    const fileName = (image || '').split('/').pop()?.toLowerCase() || '';
    if (!fileName.startsWith('blog-')) return '';
    const segments = fileName.replace(/\.[a-z0-9]+$/i, '').replace(/^blog-/, '').split('-');
    const lastSegment = segments[segments.length - 1];
    if (lastSegment && lastSegment.length >= 8 && /\d/.test(lastSegment)) segments.pop();
    return segments.join('-');
  };
  // The blog hub links some legacy records by image/title, not by numeric ID.
  // Resolve those real destinations too; never generate a page for an unknown slug.
  const { blogPostSlug } = await articleCompiler.ssrLoadModule('/src/lib/blogPaths.ts');
  const legacyParams = new Set();
  for (const legacy of builtPosts.filter((post) => !post.slug)) {
    if (legacy.id != null) legacyParams.add(String(legacy.id));
    const slug = blogPostSlug(legacy);
    if (legacy.content && slug && !blogPostPages.some((page) => page.route === `/blog/${slug}`)) legacyParams.add(slug);
  }
  for (const id of legacyParams) {
    // Match the existing renderer's priority, including image-prefix matches
    // before numeric IDs. Do not change which article an established URL serves.
    const post = builtPosts.find((post) =>
      [post.slug?.toLowerCase(), titleSlug(post.title), imageSlug(post.image)].filter(Boolean).includes(id)
      || (post.image || '').toLowerCase().includes(`blog-${id}`)
    ) || builtPosts.find((post) => post.id != null && String(post.id) === id);
    const route = `/blog/${id}`;
    if (post.slug) {
      const primary = blogPostPages.find((page) => page.route === `/blog/${post.slug}`);
      if (!primary) throw new Error(`Missing numeric fallback metadata: ${route}`);
      blogPostPages.push({ ...primary, route, canonicalPath: primary.canonicalPath ?? primary.route });
      continue;
    }
    const slug = imageSlug(post.image) || titleSlug(post.title) || id;
    const canonicalPath = canonicalRouteAliases.get(`/blog/${slug}`) ?? `/blog/${slug}`;
    const title = post.seoTitle || post.title;
    const description = fitSeoDescription(post.metaDescription || post.excerpt || (post.content ? post.content.substring(0, 155) + '...' : ''));
    const image = resolveBlogImageUrl((post.image || '').split('/').pop(), emittedAssets);
    const canonical = `${SITE_URL}${canonicalPath}`;
    blogPostPages.push({
      route, canonicalPath, title: buildSeoTitle(title), description, image,
      ogType: 'article', publishedTime: post.date, modifiedTime: post.date,
      section: post.category, author: post.author || 'Matt Brown',
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'Article', headline: title,
        description, image,
        author: { '@type': 'Person', name: post.author || 'Matt Brown', url: 'https://freedominterventions.com/interventionist' },
        publisher: { '@type': 'Organization', name: 'Sober Helpline', url: SITE_URL },
        datePublished: post.date, dateModified: post.date,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        articleSection: post.category, isAccessibleForFree: true,
      },
      noscriptHtml: `<main><h1>${escapeHtml(title)}</h1><img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" style="max-width:100%;height:auto;"><p>${escapeHtml(description)}</p><p><a href="${canonical}">Read this article on Sober Helpline</a></p><p><a href="https://soberhelpline.com/book-consultation">Book a consultation</a> <a href="https://soberhelpline.com/family-squares">Join Family Squares</a></p></main>`,
      ...(post.content && post.author ? { staticArticle: builtPosts.indexOf(post) } : {}),
    });
  }
  // Every article with its own slug, body and author is rendered into the first
  // HTML response below (inside the site layout), not only the original pilot.
  for (const slug of staticArticleSlugs()) {
    const page = blogPostPages.find(page => page.route === `/blog/${slug}`);
    if (page) page.staticArticle = slug;
  }
} catch (error) {
  await articleCompiler.close();
  throw error;
}

const titleCaseFromRoute = (route) => route
  .replace(/^\//, '')
  .split('/')
  .pop()
  ?.split('-')
  .filter(Boolean)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ') || 'Sober Helpline';

const getComponentFiles = (appSource) => {
  const componentFiles = new Map();

  for (const [, component, pageFile] of appSource.matchAll(/import\s+([A-Za-z0-9_]+)\s+from\s+["']\.\/pages\/([^"']+)["']/g)) {
    componentFiles.set(component, pageFile);
  }

  for (const [, component, pageFile] of appSource.matchAll(/const\s+([A-Za-z0-9_]+)\s*=\s*React\.lazy\(\(\)\s*=>\s*import\(["']\.\/pages\/([^"']+)["']\)\)/g)) {
    componentFiles.set(component, pageFile);
  }

  for (const [, alias, target] of appSource.matchAll(/const\s+([A-Za-z0-9_]+)\s*=\s*([A-Za-z0-9_]+);/g)) {
    if (componentFiles.has(target)) {
      componentFiles.set(alias, componentFiles.get(target));
    }
  }
  return componentFiles;
};

const getRouteMetadataPages = async () => {
  let appSource = '';
  let metadataSource = '';

  try {
    appSource = await fs.readFile(appPath, 'utf8');
    metadataSource = await fs.readFile(routeMetadataPath, 'utf8');
  } catch {
    return [];
  }

  const componentFiles = getComponentFiles(appSource);

  const metadataByRoute = new Map();
  for (const [, route, block] of metadataSource.matchAll(/['"]([^'"]+)['"]:\s*\{([\s\S]*?)\n\s*\}/g)) {
    const title = getStringField(block, 'title');
    const description = getStringField(block, 'description');
    if (title && description) {
      metadataByRoute.set(route, { title, description });
    }
  }

  const pages = [];
  const seen = new Set();

  for (const [, route, component] of appSource.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<([A-Za-z0-9_]+)/g)) {
    if (!route.startsWith('/') || route.includes(':') || component === 'BlogArticle') continue;
    // Wildcard routes have no single URL, and /app/* is the app's universal-link
    // fallback (noindex, client-rendered): neither gets a prerendered shell.
    if (route.includes('*') || isAppLinkRoute(route)) continue;
    if (seen.has(route)) continue;
    seen.add(route);

    const pageFile = componentFiles.get(component);
    const pagePath = pageFile ? path.join(pagesDir, `${pageFile}.tsx`) : '';
    let pageSource = '';
    try {
      pageSource = pagePath ? await fs.readFile(pagePath, 'utf8') : '';
    } catch {
      pageSource = '';
    }

    const seoBlock = pageSource.match(/<SEOHead\b([\s\S]*?)(?:\/?>)/)?.[1] || '';
    const helmetTitle = pageSource.match(/<title>\s*([^<]+?)\s*<\/title>/)?.[1] || '';
    const h1 = pageSource.match(/<h1[^>]*>\s*([^<]+?)\s*<\/h1>/)?.[1] || '';
    const title = getStringField(seoBlock, 'title')
      || helmetTitle
      || metadataByRoute.get(route)?.title
      || `${titleCaseFromRoute(route)} | Sober Helpline`;
    const description = getStringField(seoBlock, 'description')
      || metadataByRoute.get(route)?.description
      || `Sober Helpline resources and family addiction support for ${titleCaseFromRoute(route)}.`;
    const heading = h1 || title.replace(/\s*\|\s*Sober Helpline\s*$/i, '');

    pages.push({
      route,
      pageFile,
      canonicalPath: canonicalRouteAliases.get(route),
      noIndex: excludedSitemapRoutes.has(route) || route.startsWith('/subscription/'),
      title,
      description: truncateDescription(description),
      noscriptHtml: `<main><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description)}</p><p><a href="${SITE_URL}${route === '/' ? '/' : route}">Open this Sober Helpline page</a></p></main>`,
    });
  }

  return pages;
};

// Data-driven location pages (src/data/locationPages.ts). One component serves
// every path, so the title and description come from the data, not from a
// string literal in the page file.
const locationPagesSource = await fs.readFile(path.join(root, 'src', 'data', 'locationPages.ts'), 'utf8');
const locationPrerenderPages = [...locationPagesSource.matchAll(/\n\s*path:\s*"([^"]+)",\s*\n\s*seoTitle:\s*"([^"]+)",\s*\n\s*metaDescription:\s*"([^"]+)"/g)]
  .map(([, route, seoTitle, description]) => ({
    route,
    pageFile: 'LocationSupportPage',
    title: buildSeoTitle(decodeStringLiteral(seoTitle)),
    description: truncateDescription(decodeStringLiteral(description)),
    noscriptHtml: `<main><h1>${escapeHtml(decodeStringLiteral(seoTitle))}</h1><p>${escapeHtml(decodeStringLiteral(description))}</p><p><a href="https://soberhelpline.com/family-squares">Join Family Squares</a> <a href="https://soberhelpline.com/family-readiness-intensive">Plan an intervention</a> <a href="https://soberhelpline.com/addiction-intervention-by-city">Family support by city</a></p></main>`,
  }));
if (locationPrerenderPages.length === 0) throw new Error('No location pages parsed from src/data/locationPages.ts');

const appRoutePages = await getRouteMetadataPages();
const appSourceForAliases = await fs.readFile(appPath, 'utf8');
const canonicalBlogPages = new Map(blogPostPages.map((page) => [page.route.replace(/^\/blog\//, ''), page]));
const legacyBlogAliasPages = [...appSourceForAliases.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<BlogArticle\s*\/>\}/g)]
  .map(([, route]) => {
    if (route.startsWith('/blog/') || route.includes(':')) return null;
    const canonicalPage = canonicalBlogPages.get(route.replace(/^\//, ''));
    return canonicalPage ? {
      ...canonicalPage,
      route,
      canonicalPath: canonicalPage.canonicalPath ?? canonicalPage.route,
    } : null;
  })
  .filter(Boolean);
const explicitPrerenderRoutes = new Set([...prerenderPages, ...blogPostPages, ...familyAnswerPages, ...legacyBlogAliasPages, ...locationPrerenderPages].map((page) => page.route));
const allPrerenderPages = [
  ...prerenderPages,
  ...appRoutePages.filter((page) => !explicitPrerenderRoutes.has(page.route)),
  ...blogPostPages,
  ...familyAnswerPages,
  ...legacyBlogAliasPages,
  ...locationPrerenderPages,
];

// ---------------------------------------------------------------------------
// Full page text in the first HTML response.
// Search and AI crawlers that do not run JavaScript (GPTBot, ClaudeBot,
// PerplexityBot, and Google's first pass) otherwise see only a short noscript
// summary. Each public, indexable page is rendered once here as a signed-out
// visitor sees it, inside the site layout. React's createRoot replaces it when
// the app starts (no hydration), and the app shows this same markup while the
// page's code loads (src/lib/prerenderedMain.ts), so the swap is quiet.
// Anything that fails, renders too little, or asks for noindex keeps the old
// noscript shell. Only routes listed in the sitemap (plus articles) qualify.
// ---------------------------------------------------------------------------
const STATIC_BODY_MIN_WORDS = 80;
const STATIC_BODY_EXCLUDED_ROUTES = new Set(['/next-step']);
const sitemapPaths = new Set(
  [...(await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8').catch(() => '')).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, loc]) => { try { return new URL(loc.trim()).pathname.replace(/\/+$/, '') || '/'; } catch { return ''; } })
    .filter(Boolean),
);
const routeComponentFiles = new Map();
for (const [, route, component] of appSourceForAliases.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<([A-Za-z0-9_]+)/g)) {
  const pageFile = getComponentFiles(appSourceForAliases).get(component);
  if (pageFile && !routeComponentFiles.has(route)) routeComponentFiles.set(route, pageFile);
}
const builtAssets = await readDistAssets();
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const builtChunkFor = (pageFile) => {
  const name = path.basename(pageFile || '');
  const pattern = new RegExp(`^${escapeRegExp(name)}-[A-Za-z0-9_-]{8}\\.js$`);
  return name ? builtAssets.find((file) => pattern.test(file)) : undefined;
};
const resolveSourceAsset = async (assetPath) => {
  const sourceFile = assetPath.startsWith('/@fs/') ? assetPath.slice(4) : path.join(root, assetPath);
  const { name, ext } = path.parse(sourceFile);
  const pattern = new RegExp(`^${escapeRegExp(name)}-[A-Za-z0-9_-]{8}${escapeRegExp(ext)}$`);
  const emitted = builtAssets.find((file) => pattern.test(file));
  if (emitted) return `/assets/${emitted}`;
  // Vite inlines assets under 4 KB into the bundle; do the same here.
  const bytes = await fs.readFile(sourceFile);
  if (bytes.length > 4096) throw new Error(`Built asset not found for ${assetPath}`);
  const mime = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' }[ext.toLowerCase()];
  if (!mime) throw new Error(`Unsupported inline asset ${assetPath}`);
  return `data:${mime};base64,${bytes.toString('base64')}`;
};
const withBuiltAssetUrls = async (html) => {
  const found = [...new Set([...html.matchAll(/\/(?:src|@fs)\/[^"'\s(),?#]+\.[A-Za-z0-9]+/g)].map(([match]) => match))];
  let output = html;
  for (const assetPath of found) {
    const builtUrl = await resolveSourceAsset(assetPath);
    output = output.split(assetPath).join(builtUrl);
  }
  return output;
};
const visibleWordCount = (html) => html
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z#0-9]+;/gi, ' ')
  .split(/\s+/)
  .filter((word) => /[A-Za-z0-9]/.test(word)).length;

try {
  const { renderPublicPage, renderArticlePage } = await articleCompiler.ssrLoadModule('/src/lib/publicPagePrerender.tsx');
  let rendered = 0;
  for (const page of allPrerenderPages) {
    if (page.noIndex || page.initialHtml || STATIC_BODY_EXCLUDED_ROUTES.has(page.route)) continue;
    const pageFile = page.staticArticle !== undefined ? 'BlogArticle' : (page.pageFile ?? routeComponentFiles.get(page.route));
    const isArticle = page.staticArticle !== undefined;
    if (!isArticle && (!pageFile || !sitemapPaths.has(page.route))) continue;
    const quietConsoleError = console.error;
    // Server rendering warns about layout effects and similar browser-only
    // hooks; those warnings are expected here and would bury real output.
    console.error = () => {};
    let result;
    try {
      result = isArticle
        ? renderArticlePage(page.route, page.staticArticle)
        : renderPublicPage(page.route, (await articleCompiler.ssrLoadModule(`/src/pages/${pageFile}.tsx`)).default, page.routePattern);
    } catch (error) {
      console.error = quietConsoleError;
      console.warn(`Static body skipped for ${page.route}: ${String(error?.message || error).split('\n')[0]}`);
      continue;
    } finally {
      console.error = quietConsoleError;
    }
    if (/name="robots"[^>]*noindex|noindex[^>]*name="robots"/i.test(result.meta)) continue;
    const mainHtml = result.html.match(/<main id="main-content"[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '';
    const words = visibleWordCount(mainHtml);
    if (words < STATIC_BODY_MIN_WORDS) {
      console.warn(`Static body skipped for ${page.route}: only ${words} words before data loads`);
      continue;
    }
    try {
      page.initialHtml = await withBuiltAssetUrls(result.html);
    } catch (error) {
      console.warn(`Static body skipped for ${page.route}: ${error.message}`);
      continue;
    }
    page.helmetScripts = result.scripts;
    page.pageChunk = builtChunkFor(pageFile);
    rendered += 1;
  }
  console.log(`Rendered full page text for ${rendered} public pages`);
} finally {
  await articleCompiler.close();
}

// Helmet's JSON-LD for the page (FAQ, Person, Service, breadcrumbs). Marked
// data-rh so the live app replaces rather than duplicates it. A static schema
// of the same type from seo-routes is dropped in favour of the page's own.
const jsonLdTypes = (json) => {
  try {
    const parsed = JSON.parse(json);
    const nodes = [parsed, ...(Array.isArray(parsed?.['@graph']) ? parsed['@graph'] : [])];
    return nodes.flatMap((node) => [].concat(node?.['@type'] ?? []));
  } catch {
    return [];
  }
};
const helmetJsonLd = (page) => [...(page.helmetScripts || '').matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];

const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;

const socialImageTags = (page) => {
  const image = page.image || DEFAULT_SOCIAL_IMAGE;
  return `
    <meta property="og:image" content="${escapeHtml(image)}" data-rh="true">
    <meta property="og:image:secure_url" content="${escapeHtml(image)}" data-rh="true">
    <meta property="og:image:width" content="1200" data-rh="true">
    <meta property="og:image:height" content="630" data-rh="true">
    <meta property="og:image:alt" content="${escapeHtml(page.title)}" data-rh="true">
    <meta name="twitter:image" content="${escapeHtml(image)}" data-rh="true">
    <meta name="twitter:image:alt" content="${escapeHtml(page.title)}" data-rh="true">`;
};

const articleTags = (page) => page.ogType === 'article' ? `
    ${page.publishedTime ? `<meta property="article:published_time" content="${escapeHtml(page.publishedTime)}" data-rh="true">` : ''}
    ${page.modifiedTime ? `<meta property="article:modified_time" content="${escapeHtml(page.modifiedTime)}" data-rh="true">` : ''}
    ${page.author ? `<meta property="article:author" content="${escapeHtml(page.author)}" data-rh="true">` : ''}
    ${page.section ? `<meta property="article:section" content="${escapeHtml(page.section)}" data-rh="true">` : ''}` : '';

const jsonLdTags = (page) => {
  const helmetScripts = helmetJsonLd(page);
  const helmetTypes = new Set(helmetScripts.flatMap(([, json]) => jsonLdTypes(json)));
  const ownTag = page.jsonLd && !helmetTypes.has(page.jsonLd['@type']) ? staticJsonLdTag(page) : '';
  const pageTags = helmetScripts.map(([tag]) => `\n    ${tag.replace(/<\/script>$/, '').replace(/<(?=\/script)/gi, '\\u003c')}</script>`).join('');
  return `${ownTag}${pageTags}`;
};
const pageChunkPreload = (page) => page.pageChunk ? `\n    <link rel="modulepreload" crossorigin href="/assets/${page.pageChunk}">` : '';

const staticJsonLdTag = (page) => page.jsonLd
  ? `\n    <script type="application/ld+json"${page.jsonLd['@type'] === 'Article' ? ' data-schema="article"' : ''}${page.jsonLd['@type'] === 'Service' && /^\/(?:oregon|washington|idaho|california|nevada|arizona|utah)-family-support$/.test(page.route) ? ' data-rh="true"' : ''}>${JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c')}</script>`
  : '';

const replaceOrInsertHeadTag = (html, pattern, replacement) => pattern.test(html)
  ? html.replace(pattern, replacement)
  : html.replace('</head>', `    ${replacement}\n</head>`);

// Smart App Banner (Safari on iPhone and iPad: Open/Get for the Sober Helpline
// app). index.html carries the plain one; this keeps every generated shell,
// including the preserved static ones that don't start from index.html, in
// step, and adds the matching app screen where a page has one
// (see smart-app-banner.mjs).
const APPLE_ITUNES_APP_PATTERN = /<meta\s+name=["']apple-itunes-app["'][^>]*>/i;
const withSmartAppBanner = (html, route) => replaceOrInsertHeadTag(html, APPLE_ITUNES_APP_PATTERN, smartAppBannerMeta(route));

const HELMET_META_KEYS = new Set([
  'description', 'robots', 'ai:description', 'llm:description',
  'og:type', 'og:url', 'og:title', 'og:description', 'og:image', 'og:image:secure_url',
  'og:image:width', 'og:image:height', 'og:image:alt', 'og:site_name',
  'twitter:card', 'twitter:site', 'twitter:url', 'twitter:title', 'twitter:description',
  'twitter:image', 'twitter:image:alt', 'article:published_time', 'article:modified_time',
  'article:author', 'article:section',
]);
const markHelmetManagedTags = (html) => html
  .replace(/<title(?![^>]*\bdata-rh=)([^>]*)>/gi, '<title$1 data-rh="true">')
  .replace(/<meta\b([^>]*)>/gi, (tag, attributes) => {
    if (/\bdata-rh=/i.test(attributes)) return tag;
    const key = attributes.match(/\b(?:name|property)=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    return key && HELMET_META_KEYS.has(key) ? `<meta${attributes} data-rh="true">` : tag;
  })
  .replace(/<link\b([^>]*)>/gi, (tag, attributes) => {
    if (/\bdata-rh=/i.test(attributes)) return tag;
    const rel = attributes.match(/\brel=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    return rel && ['canonical', 'ai-context', 'ai-context-full'].includes(rel)
      ? `<link${attributes} data-rh="true">`
      : tag;
  });

for (const page of allPrerenderPages) {
  const canonicalRoute = page.canonicalPath ?? page.route;
  const canonicalUrl = `${SITE_URL}${canonicalRoute === '/' ? '/' : canonicalRoute}`;
  const robotsContent = page.noIndex ? 'noindex, nofollow' : 'index, follow';
  const renderedTitle = fitSeoTitle(page.title);
  const renderedDescription = truncateDescription(page.description);
  const renderedOgType = page.ogType ?? 'website';
  const targetDir = page.route === '/' ? distDir : path.join(distDir, page.route.replace(/^\//, ''));
  const targetPath = path.join(targetDir, 'index.html');
  const cleanUrlPath = page.route === '/' ? null : `${targetDir}.html`;

  try {
    const existingHtml = await fs.readFile(targetPath, 'utf8');
    if (existingHtml.includes('data-preserve-static-route="true"')) {
      let normalizedHtml = existingHtml.replace(/\s*<link\s+rel=["']canonical["'][^>]*>\s*/gi, '\n');
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapeHtml(renderedTitle)}</title>`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+name=["']description["'][\s\S]*?>/i, `<meta name="description" content="${escapeHtml(renderedDescription)}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+name=["']robots["'][^>]*>/i, `<meta name="robots" content="${robotsContent}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+property=["']og:type["'][^>]*>/i, `<meta property="og:type" content="${renderedOgType}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeHtml(renderedTitle)}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeHtml(renderedDescription)}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeHtml(renderedTitle)}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeHtml(renderedDescription)}" data-rh="true">`);
      normalizedHtml = replaceOrInsertHeadTag(normalizedHtml, /<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" data-rh="true">`);
      normalizedHtml = withSmartAppBanner(normalizedHtml, page.route);
      normalizedHtml = markHelmetManagedTags(normalizedHtml);
      await fs.writeFile(targetPath, normalizedHtml);
      if (cleanUrlPath) {
        await fs.mkdir(path.dirname(cleanUrlPath), { recursive: true });
        await fs.writeFile(cleanUrlPath, normalizedHtml);
      }
      console.log(`Preserved static HTML shell for ${page.route} with canonical ${canonicalUrl}`);
      continue;
    }
  } catch {
    // No existing static page for this route; generate the normal crawlable shell.
  }

  let html = baseTemplate
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>(?![\s\S]*<link rel="canonical")/g, '')
    .replace(/\s*<meta property="og:image[^>]*>\n?/g, '')
    .replace(/\s*<meta name="twitter:image[^>]*>\n?/g, '')
    .replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title data-rh="true">${escapeHtml(renderedTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>(?![\s\S]*<meta name="description")/, `<meta name="description" content="${escapeHtml(renderedDescription)}" data-rh="true">`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robotsContent}" data-rh="true">`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${renderedOgType}" data-rh="true">`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>(?![\s\S]*<meta property="og:url")/, `<meta property="og:url" content="${canonicalUrl}" data-rh="true">`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>(?![\s\S]*<meta property="og:title")/, `<meta property="og:title" content="${escapeHtml(renderedTitle)}" data-rh="true">`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>(?![\s\S]*<meta property="og:description")/, `<meta property="og:description" content="${escapeHtml(renderedDescription)}" data-rh="true">`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>(?![\s\S]*<meta name="twitter:title")/, `<meta name="twitter:title" content="${escapeHtml(renderedTitle)}" data-rh="true">`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>(?![\s\S]*<meta name="twitter:description")/, `<meta name="twitter:description" content="${escapeHtml(renderedDescription)}" data-rh="true">`)
    .replace('</head>', `    <link rel="canonical" href="${canonicalUrl}" data-rh="true">${socialImageTags(page)}${articleTags(page)}${jsonLdTags(page)}${pageChunkPreload(page)}\n</head>`)
    .replace('</body>', page.initialHtml ? '</body>' : `<noscript>${page.noscriptHtml}</noscript></body>`);
  if (page.initialHtml) {
    if (!html.includes('<div id="root"></div>')) throw new Error(`Missing empty root for ${page.route}`);
    // React's existing createRoot replaces this public initial content on mount;
    // do not append a second article or a hidden/noscript duplicate.
    html = html.replace('<div id="root"></div>', `<div id="root">${page.initialHtml}</div>`);
  }
  html = withSmartAppBanner(html, page.route);
  html = markHelmetManagedTags(html);

  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(targetPath, html);
  if (cleanUrlPath) {
    await fs.mkdir(path.dirname(cleanUrlPath), { recursive: true });
    await fs.writeFile(cleanUrlPath, html);
  }
  console.log(`Generated crawlable HTML shell for ${page.route}`);
}
