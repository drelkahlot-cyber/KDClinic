// Build step 3 of 3: write the fully rendered pages.
//
// The site is a React app, so without this the HTML that search engines and
// link-preview bots download has an empty <div id="root">. Here we render the
// app at build time (using the SSR bundle from `vite build --ssr`) for each
// language, inject the HTML, the services list and the FAQPage structured data,
// and write:
//   dist/index.html     Arabic page (/)
//   dist/en/index.html  English page (/en/)
// The browser still mounts the app normally with createRoot (src/main.tsx).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE = 'https://www.kahlotdental.com';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const htmlPath = path.join(distDir, 'index.html');
const ssrDir = path.join(root, 'dist-ssr');

const ssrEntry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!ssrEntry) throw new Error('prerender: SSR bundle not found in dist-ssr/');

const { render, SERVICES_LIST, FAQ_LIST, LANDING_PAGES, GUIDE_PAGES, GUIDE_TOPICS, GUIDE_INDEX_SLUG, FEATURED_GUIDES, translate } = await import(
  pathToFileURL(path.join(ssrDir, ssrEntry)).href
);

// Every article in exactly one topic, every linked article real, every slug unique.
{
  const guides = GUIDE_PAGES.map((p) => p.slug).filter((s) => s !== GUIDE_INDEX_SLUG);
  const listed = GUIDE_TOPICS.flatMap((t) => t.slugs);
  const bad = [
    ...guides.filter((s) => listed.filter((l) => l === s).length !== 1),
    ...listed.filter((s) => !guides.includes(s)),
    ...Object.values(FEATURED_GUIDES).flat().map((g) => g.slug).filter((s) => !guides.includes(s)),
    ...LANDING_PAGES.map((p) => p.slug).filter((s, i, all) => all.indexOf(s) !== i),
  ];
  if (bad.length) throw new Error(`prerender: check guideTopics.ts / slugs: ${[...new Set(bad)].join(', ')}`);
}

const template = fs.readFileSync(htmlPath, 'utf8');
for (const marker of ['<div id="root"></div>', '__SERVICES_JSON__', '</head>']) {
  if (!template.includes(marker)) throw new Error(`prerender: ${marker} missing in dist/index.html`);
}

const hreflang = [
  `<link rel="alternate" hreflang="ar" href="${SITE}/" />`,
  `<link rel="alternate" hreflang="en" href="${SITE}/en/" />`,
  `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
].join('\n  ');

function buildPage(lang) {
  const t = (s) => translate(lang, s);
  let html = template;

  html = html.replace('<div id="root"></div>', `<div id="root">${render(lang)}</div>`);

  const services = SERVICES_LIST.map((s) => ({
    '@type': 'MedicalProcedure',
    name: t(s.title),
    description: t(s.subtitle),
  }));
  html = html.replace('__SERVICES_JSON__', JSON.stringify(services));

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: FAQ_LIST.map((f) => ({
      '@type': 'Question',
      name: t(f.question),
      acceptedAnswer: { '@type': 'Answer', text: t(f.answer) },
    })),
  };
  html = html.replace(
    '</head>',
    `  ${hreflang}\n  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>\n</head>`
  );

  if (lang === 'en') html = toEnglishHead(html);
  return finishLd(html, lang);
}


// Structured data: the clinic (Dentist) and WebSite blocks in index.html are
// written in Arabic. On English pages swap the visible names, address and
// description to English, and minify every JSON-LD block on every page.
const EN_CLINIC = {
  name: 'El Kahlot Dental Clinic (KDC)',
  alternateName: ['KDCLINIC', 'عيادة الكحلوت للأسنان'],
  description:
    'Dental clinic of Dr. Abdelrahman El Kahlot in Gesr El Suez, Cairo: oral surgery, dental implants and cosmetic dentistry. All major medical insurance, government syndicates and the petroleum sector accepted.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '64 Abdel Aziz Hegazy St., El Togareen, Gesr El Suez, next to Haykestep Metro Station',
    addressLocality: 'Gesr El Suez',
    addressRegion: 'Cairo',
    addressCountry: 'EG',
  },
  founder: {
    '@type': 'Person',
    name: 'Dr. Abdelrahman El Kahlot',
    jobTitle: 'Specialist in oral surgery, dental implants and cosmetic dentistry',
    memberOf: { '@type': 'Organization', name: 'Egyptian Society of Dental Implants' },
  },
};

// Preload the main text font of the page language (file names are hashed by Vite).
const assetNames = fs.readdirSync(path.join(distDir, 'assets'));
function fontPreload(lang) {
  const name = assetNames.find((f) => f.startsWith(`cairo-${lang === 'en' ? 'latin' : 'arabic'}-wght-normal`) && f.endsWith('.woff2'));
  if (!name) throw new Error(`prerender: Cairo font file for "${lang}" not found in dist/assets`);
  return `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`;
}

function finishLd(html, lang) {
  html = html.replace('<meta name="viewport"', `${fontPreload(lang)}\n  <meta name="viewport"`);
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, body) => {
    const ld = JSON.parse(body);
    if (lang === 'en' && ld['@type'] === 'Dentist') {
      Object.assign(ld, EN_CLINIC);
      if (Array.isArray(ld.areaServed)) {
        ld.areaServed = ld.areaServed.map((a) => ({ ...a, name: a.name === 'مصر' ? 'Egypt' : a.name === 'القاهرة' ? 'Cairo' : translate('en', a.name) }));
      }
    }
    if (lang === 'en' && ld['@type'] === 'WebSite') {
      ld.name = 'El Kahlot Dental Clinic';
      ld.alternateName = ['KDC El Kahlot Dental Clinic', 'KDCLINIC', 'عيادة الكحلوت للأسنان'];
    }
    return `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
  });
}

const escAttr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// One Arabic landing page per service at /services/<slug>/. Own title,
// description, canonical and social cards, plus FAQPage and BreadcrumbList
// structured data built from src/data/servicePages.ts.
function buildServicePage(p) {
  const url = `${SITE}/${p.section ?? 'services'}/${p.slug}/`;
  const lang = p.lang ?? 'ar';
  const t = (s) => translate(lang, s);
  let html = template;
  html = html.replace('<div id="root"></div>', `<div id="root">${render(lang, p.slug)}</div>`);
  const services = SERVICES_LIST.map((s) => ({ '@type': 'MedicalProcedure', name: t(s.title), description: t(s.subtitle) }));
  html = html.replace('__SERVICES_JSON__', JSON.stringify(services));

  const set = (re, value) => {
    if (!re.test(html)) throw new Error(`prerender(${p.slug}): head tag not found: ${re}`);
    html = html.replace(re, (m, before) => `${before}${escAttr(value)}"`);
  };
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escAttr(p.metaTitle)}</title>`);
  set(/(<meta name="description"\s+content=")[^"]*"/, p.metaDescription);
  set(/(<link rel="canonical" href=")[^"]*"/, url);
  set(/(<meta property="og:url" content=")[^"]*"/, url);
  set(/(<meta property="og:title" content=")[^"]*"/, p.metaTitle);
  set(/(<meta property="og:description"\s+content=")[^"]*"/, p.metaDescription);
  set(/(<meta name="twitter:title" content=")[^"]*"/, p.metaTitle);
  set(/(<meta name="twitter:description"\s+content=")[^"]*"/, p.metaDescription);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const crumbsLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      lang === 'en'
        ? { '@type': 'ListItem', position: 1, name: 'El Kahlot Dental Clinic', item: `${SITE}/en/` }
        : { '@type': 'ListItem', position: 1, name: 'عيادة الكحلوت للأسنان', item: `${SITE}/` },
      ...(p.section === 'guide' && p.slug !== GUIDE_INDEX_SLUG
        ? [
            { '@type': 'ListItem', position: 2, name: 'دليل الأسنان', item: `${SITE}/guide/${GUIDE_INDEX_SLUG}/` },
            { '@type': 'ListItem', position: 3, name: p.h1, item: url },
          ]
        : [{ '@type': 'ListItem', position: 2, name: p.h1, item: url }]),
    ],
  };
  // Articles (/guide/) also get Article structured data.
  const articleLd = p.section === 'guide' && p.slug !== GUIDE_INDEX_SLUG
    ? `\n  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: p.h1, description: p.metaDescription, inLanguage: 'ar', mainEntityOfPage: url, image: `${SITE}/og-image.jpg`, datePublished: p.updated ?? '2026-11-29', dateModified: p.updated ?? '2026-11-29', author: { '@type': 'Organization', name: 'عيادة الكحلوت للأسنان', url: `${SITE}/` }, publisher: { '@id': `${SITE}/#clinic` } })}</script>`
    : '';
  // hreflang pair when the page exists in both languages (src/data/intlPages.ts).
  const alt = p.alternate
    ? `\n  <link rel="alternate" hreflang="${lang}" href="${url}" />\n  <link rel="alternate" hreflang="${lang === 'en' ? 'ar' : 'en'}" href="${SITE}${p.alternate}" />\n  <link rel="alternate" hreflang="x-default" href="${lang === 'en' ? url : SITE + p.alternate}" />`
    : '';
  html = html.replace(
    '</head>',
    `  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>\n  <script type="application/ld+json">${JSON.stringify(crumbsLd)}</script>${articleLd}${alt}\n</head>`
  );
  if (lang === 'en') {
    html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
    html = html.replace(/(<meta property="og:locale" content=")[^"]*"/, '$1en_US"');
    assertNoArabic(html, `/en/${p.slug}/`);
  }
  return finishLd(html, lang);
}

// Swap the Arabic <head> (title, description, social cards, canonical) for
// English and make the document left-to-right.
function toEnglishHead(html) {
  const title =
    'Dentist in Cairo, Egypt | El Kahlot Clinic - Dental Implants';
  const desc =
    'Dental clinic in Gesr El Suez, Cairo, next to Haykestep Metro: dental implants, veneers, root canal and orthodontics with Dr. Abdelrahman El Kahlot. Open until 10 pm.';
  const replaceAttr = (re, value) => {
    if (!re.test(html)) throw new Error(`prerender(en): head tag not found: ${re}`);
    html = html.replace(re, (m, before) => `${before}${value}"`);
  };
  html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  replaceAttr(/(<meta name="description"\s+content=")[^"]*"/, desc);
  replaceAttr(/(<meta name="keywords"\s+content=")[^"]*"/,
    'dentist Cairo, dental clinic Gesr El Suez, dental implants Cairo, Hollywood smile Egypt, cosmetic dentist Cairo, root canal Cairo, El Kahlot Dental Clinic, KDC Dental');
  replaceAttr(/(<link rel="canonical" href=")[^"]*"/, `${SITE}/en/`);
  replaceAttr(/(<meta property="og:url" content=")[^"]*"/, `${SITE}/en/`);
  replaceAttr(/(<meta property="og:locale" content=")[^"]*"/, 'en_US');
  replaceAttr(/(<meta property="og:title" content=")[^"]*"/, 'El Kahlot Dental Clinic | Dr. Abdelrahman El Kahlot - KDC');
  replaceAttr(/(<meta property="og:description"\s+content=")[^"]*"/, desc);
  replaceAttr(/(<meta name="twitter:title" content=")[^"]*"/, 'El Kahlot Dental Clinic | Dr. Abdelrahman El Kahlot - KDC');
  replaceAttr(/(<meta name="twitter:description"\s+content=")[^"]*"/, desc);
  return html;
}

// Guard: every visible string on an English page must be translated. Arabic
// is allowed only in the language switch ("عربي") and in data that stays
// Arabic on purpose (structured-data address, WhatsApp default message URL).
function assertNoArabic(html, where) {
  const body = html.split('<div id="root">')[1].split('</body>')[0]
    .replace(/<script[\s\S]*?<\/script>/g, '')
    // Patient reviews are quoted in their original Arabic on purpose.
    .replace(/<blockquote[^>]*lang="ar"[\s\S]*?<\/blockquote>/g, '')
    .replace(/href="[^"]*"/g, '');
  const leftovers = [...new Set(body.match(/[^<>"]*[؀-ۿ][^<>"]*/g) || [])]
    .map((s) => s.trim())
    .filter((s) => s && s !== 'عربي' && s !== 'عرض الصفحة بالعربية');
  if (leftovers.length) {
    throw new Error(`prerender(${where}): untranslated Arabic text, add it to src/i18n-en.ts:\n- ${leftovers.join('\n- ')}`);
  }
}

const arHtml = buildPage('ar');
const enHtml = buildPage('en');

assertNoArabic(enHtml, '/en/');

fs.writeFileSync(htmlPath, arHtml);
fs.mkdirSync(path.join(distDir, 'en'), { recursive: true });
fs.writeFileSync(path.join(distDir, 'en', 'index.html'), enHtml);
for (const p of LANDING_PAGES) {
  const dir = path.join(distDir, p.section ?? 'services', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildServicePage(p));
}
console.log(`prerender: wrote ${LANDING_PAGES.length} landing pages under dist/services/, dist/areas/, dist/guide/, dist/insurance/ and dist/en/`);

// sitemap.xml, built from the same page list so a new page is never missing.
// <lastmod> is the date the page content last changed: bump SITE_UPDATED when
// you change content that shows on every page, or set `updated` on one page.
const SITE_UPDATED = '2026-12-19';
const homeAlternates = [
  `    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}/" />`,
  `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/" />`,
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
].join('\n');
const sitemapEntries = [
  { loc: `${SITE}/`, priority: '1.0', extra: homeAlternates },
  { loc: `${SITE}/en/`, priority: '0.9', extra: homeAlternates },
  ...LANDING_PAGES.map((p) => ({
    loc: `${SITE}/${p.section ?? 'services'}/${p.slug}/`,
    lastmod: p.updated,
    priority: p.section === 'areas' || p.section === 'abroad' ? '0.7' : p.section === 'guide' ? '0.6' : '0.8',
  })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries
  .map((e) =>
    [
      '  <url>',
      `    <loc>${e.loc}</loc>`,
      `    <lastmod>${e.lastmod ?? SITE_UPDATED}</lastmod>`,
      `    <priority>${e.priority}</priority>`,
      e.extra,
      '  </url>',
    ].filter(Boolean).join('\n')
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`prerender: wrote dist/sitemap.xml (${sitemapEntries.length} URLs)`);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('prerender: wrote dist/index.html (ar) and dist/en/index.html (en)');
