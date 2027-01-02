/*
 * Writes the static pages GitHub Pages serves, after `ng build` (`npm run build` does).
 *
 * Each page of the site gets an `index.html` of its own in every language, `mods/`, `fr/mods/`:
 * the built home page with its title, description and addresses in that language, its base
 * pointing back to the root. The app reads the language from the folder and the page from the
 * rest of the address.
 *
 * Each question of the FAQ also gets a page in every language, `faq/fr/frame-rate/`: the link
 * its "Copy link" button gives. It reads without any script, for search engines and link
 * previews (Discord…): the question, its answer and the other questions.
 *
 * Each short link of `SHORT_LINKS` (`src/app/config/site.ts`) gets a page that sends the
 * visitor straight on: `…/curseforge` opens the mod's CurseForge page.
 *
 * `SITE_URL` (the deploy workflow sets it from GitHub Pages) gives the full addresses that
 * search engines and previews want: pictures, canonical, `sitemap.xml` and `robots.txt`.
 */
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { Messages } from '../src/app/i18n/en.ts';
import type { Block, Segment } from '../src/app/i18n/rich.ts';

/** The pages of `src/app/app.routes.ts` named in `pages` of a dictionary, by their path. */
const NAMED = {
  download: 'download',
  mods: 'mods',
  modpacks: 'modpacks',
  changelog: 'changelog',
  testing: 'testing',
  support: 'support',
} as const;

const OUT = new URL('../dist/living-horizon-website/browser/', import.meta.url);
const ROOT = fileURLToPath(new URL('..', import.meta.url));
// GitHub Pages says `http:` until it holds the domain's certificate, never the case behind a proxy.
const SITE_URL = process.env['SITE_URL']?.replace(/^http:/, 'https:').replace(/\/?$/, '/');

// The dictionaries, bundled the way the app is: their imports carry no file extension.
const bundle = await build({
  stdin: {
    contents: `
      export { LANGUAGES, langFolder } from './src/app/i18n/languages';
      export { LINKS } from './src/app/config/site';
      export { GUIDES, PLATFORMS, listedMeta } from './src/app/pages/page-list';
      export { FAQ_GROUPS, faqPage, faqSlug } from './src/app/sections/faq-groups';
      export { SHORT_LINKS } from './src/app/config/site';
      import { en } from './src/app/i18n/en';
      import { fr } from './src/app/i18n/fr';
      import { de } from './src/app/i18n/de';
      import { es } from './src/app/i18n/es';
      import { it } from './src/app/i18n/it';
      import { ptBR } from './src/app/i18n/pt-br';
      import { pl } from './src/app/i18n/pl';
      import { tr } from './src/app/i18n/tr';
      import { ru } from './src/app/i18n/ru';
      import { uk } from './src/app/i18n/uk';
      import { zhCN } from './src/app/i18n/zh-cn';
      import { zhTW } from './src/app/i18n/zh-tw';
      import { ja } from './src/app/i18n/ja';
      import { ko } from './src/app/i18n/ko';
      export const DICTIONARIES = {
        en, fr, de, es, it, 'pt-BR': ptBR, pl, tr, ru, uk,
        'zh-CN': zhCN, 'zh-TW': zhTW, ja, ko,
      };
    `,
    resolveDir: ROOT,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  logLevel: 'error',
});
const i18n = (await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64')
)) as {
  LANGUAGES: readonly { code: string; mod: string; spaceless?: boolean }[];
  langFolder: (code: string) => string;
  LINKS: Record<string, string>;
  GUIDES: Record<string, string>;
  PLATFORMS: Record<string, unknown>;
  listedMeta: (t: Messages, path: string) => { title: string; description: string };
  FAQ_GROUPS: { questions: string[] }[];
  faqPage: (lang: string, key: string) => string;
  faqSlug: (key: string) => string;
  DICTIONARIES: Record<string, Messages>;
  SHORT_LINKS: Record<string, string>;
};

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** A setting drawn on the page is its name here. */
const segment = (s: Segment, t: Messages) =>
  typeof s === 'string'
    ? s
    : 'strong' in s
      ? s.strong
      : 'code' in s
        ? s.code
        : 'settings' in s
          ? ` (${s.settings.map((key) => t.settings.items[key].name).join(', ')}) `
          : s.text;

/** An answer as plain text, its paragraphs and list items one after the other. */
function plain(blocks: Block[], t: Messages, spaceless: boolean): string[] {
  const text = (parts: Segment[]) => parts.map((part) => segment(part, t)).join('');
  return blocks
    .flatMap((b) => (Array.isArray(b) ? [text(b)] : b.list.map(text)))
    .map((t) => t.replace(/\s+/g, spaceless ? '' : ' ').trim());
}

/** At most `max` characters, cut between two words (anywhere in Chinese and Japanese). */
function cut(text: string, max: number, spaceless: boolean): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max - 1);
  const end = spaceless ? head.length : head.lastIndexOf(' ');
  return head.slice(0, end > max / 2 ? end : head.length).replace(/[\s,.;:،、，。]+$/, '') + '…';
}

const en = i18n.DICTIONARIES['en'];
// Every path of the app but the home page.
const PAGES = [
  ...Object.keys(NAMED),
  ...Object.keys(i18n.PLATFORMS).map((p) => `download/${p}`),
  ...Object.keys(i18n.GUIDES),
];
const folder = i18n.langFolder;
const full = (path: string) => (SITE_URL ?? '') + path;
const locale = (mod: string) => mod.replace(/_(.*)/, (_, region) => `_${region.toUpperCase()}`);

/** `<link>`s naming a page (`mods/`) in every language, and the one shown. */
function addresses(page: string, lang: string): string {
  if (!SITE_URL) return '';
  const address = (code: string) => full(folder(code) + page);
  return [
    `<meta property="og:url" content="${address(lang)}" />`,
    // English at the root also answers `?lang=`: there the app writes the canonical address.
    ...(lang === 'en' ? [] : [`<link rel="canonical" href="${address(lang)}" />`]),
    ...i18n.LANGUAGES.map(
      (l) => `<link rel="alternate" hreflang="${l.code}" href="${address(l.code)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${address('en')}" />`,
  ].join('\n    ');
}

/** The page's head with its own title and description. */
function withHead(source: string, title: string, description: string, extra: string): string {
  return source
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(name="description"\s+content=")[^"]*"/, (_, a) => `${a}${escape(description)}"`)
    .replace(/(property="og:title"\s+content=")[^"]*"/, (_, a) => `${a}${escape(title)}"`)
    .replace(
      /(property="og:description"\s+content=")[^"]*"/,
      (_, a) => `${a}${escape(description)}"`,
    )
    .replace('</head>', () => (extra ? `  ${extra}\n  </head>` : '</head>'));
}

let html = await readFile(new URL('index.html', OUT), 'utf8');
if (!html.includes('<base href="./">')) {
  throw new Error('pages: index.html has no <base href="./">; build with --base-href ./');
}
if (SITE_URL) {
  html = html.replace('content="img/og-cover.jpg"', `content="${SITE_URL}img/og-cover.jpg"`);
}

// What the site is about, for search engines: the mod, and the answers of the FAQ.
const faqKeys = i18n.FAQ_GROUPS.flatMap(
  (g) => g.questions,
) as (keyof Messages['faq']['questions'])[];
const structured = SITE_URL
  ? [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Living Horizon',
        description: en.meta.description,
        url: SITE_URL,
        image: `${SITE_URL}img/og-cover.jpg`,
        applicationCategory: 'GameApplication',
        applicationSubCategory: 'Minecraft mod',
        operatingSystem: 'Windows, macOS, Linux',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        downloadUrl: `${SITE_URL}download/`,
        author: { '@type': 'Person', name: 'clixmods', url: 'https://clixmods.github.io/' },
        sameAs: [i18n.LINKS.github, i18n.LINKS.curseforge, i18n.LINKS.modrinth, i18n.LINKS.nexus],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqKeys.map((key) => ({
          '@type': 'Question',
          name: en.faq.questions[key].q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: plain(en.faq.questions[key].a, en, false).join(' '),
          },
        })),
      },
    ]
      .map(
        (d) =>
          `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
      )
      .join('\n    ')
  : '';

/** Every address search engines are given, with the same page in the other languages. */
const urls: { path: (code: string) => string }[] = [];

// The pages of the app, in every language. Each starts from the built home page's head.
for (const page of ['', ...PAGES.map((p) => `${p}/`)]) {
  urls.push({ path: (code) => folder(code) + page });
  for (const lang of i18n.LANGUAGES) {
    const t = i18n.DICTIONARIES[lang.code];
    const name = page.slice(0, -1);
    const own =
      name in NAMED ? t.pages[NAMED[name as keyof typeof NAMED]] : name && i18n.listedMeta(t, name);
    const meta = own
      ? { title: `${own.title} · Living Horizon`, description: own.description }
      : t.meta;
    const path = folder(lang.code) + page;
    const up = '../'.repeat(path.split('/').length - 1) || './';
    const source = html
      .replace('<base href="./">', `<base href="${up}">`)
      .replace('<html lang="en"', `<html lang="${lang.code}"`);
    const extra = [addresses(page, lang.code), path ? '' : structured].filter(Boolean);
    const dir = new URL(path, OUT);
    await mkdir(dir, { recursive: true });
    await writeFile(
      new URL('index.html', dir),
      withHead(source, meta.title, meta.description, extra.join('\n    ')),
    );
  }
}
console.log(`pages: ${urls.length} pages in ${i18n.LANGUAGES.length} languages`);

/** An answer as HTML. Links to a section of the home page go to it in the same language. */
function answer(blocks: Block[], t: Messages, home: string): string {
  const part = (s: Segment): string => {
    if (typeof s === 'object' && 'strong' in s) return `<strong>${escape(s.strong)}</strong>`;
    if (typeof s === 'object' && 'code' in s) return `<code>${escape(s.code)}</code>`;
    if (typeof s === 'object' && 'link' in s) {
      const target = i18n.LINKS[s.link];
      const href = target.startsWith('#') ? home + target : target;
      return `<a href="${escape(href)}">${escape(s.text)}</a>`;
    }
    return escape(segment(s, t));
  };
  const text = (parts: Segment[]) => parts.map(part).join('');
  return blocks
    .map((b) =>
      Array.isArray(b)
        ? `<p>${text(b)}</p>`
        : `<ul>${b.list.map((li) => `<li>${text(li)}</li>`).join('')}</ul>`,
    )
    .join('\n      ');
}

const FAQ_STYLE = `body{margin:0;background:#0a0d1c;color:#eef0f8;font:17px/1.6 system-ui,sans-serif}
main{max-width:720px;margin:0 auto;padding:32px 16px 64px}a{color:#ffb35e}h1{line-height:1.25}
p,li{color:#c3c8da}strong{color:#eef0f8}nav{margin-top:40px}
.btn{display:inline-block;margin-right:12px;padding:10px 18px;border-radius:12px;background:#ffb35e;color:#1d0f0c;font-weight:700;text-decoration:none}`;

// The FAQ: one page per question and language, readable as it is.
let count = 0;
for (const key of faqKeys) {
  urls.push({ path: (code) => i18n.faqPage(code, key) });
  for (const lang of i18n.LANGUAGES) {
    const t = i18n.DICTIONARIES[lang.code];
    const spaceless = !!lang.spaceless;
    const item = t.faq.questions[key];
    const path = i18n.faqPage(lang.code, key);
    const paragraphs = plain(item.a, t, spaceless);
    const description = cut(paragraphs.join(spaceless ? '' : ' '), 300, spaceless);
    // From `faq/<lang>/<question>/`, the root is three folders up.
    const home = `../../../${folder(lang.code)}`;
    const others = faqKeys
      .filter((other) => other !== key)
      .map(
        (other) =>
          `<li><a href="../${i18n.faqSlug(other)}/">${escape(t.faq.questions[other].q)}</a></li>`,
      )
      .join('');
    const alternates = SITE_URL
      ? [
          `<link rel="canonical" href="${full(path)}" />`,
          `<meta property="og:url" content="${full(path)}" />`,
          ...i18n.LANGUAGES.map(
            (l) =>
              `<link rel="alternate" hreflang="${l.code}" href="${full(i18n.faqPage(l.code, key))}" />`,
          ),
          `<link rel="alternate" hreflang="x-default" href="${full(i18n.faqPage('en', key))}" />`,
        ].join('\n    ')
      : '';
    const page = `<!doctype html>
<html lang="${lang.code}">
  <head>
    <meta charset="utf-8" />
    <title>${escape(item.q)} · Living Horizon</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${escape(description)}" />
    <meta name="theme-color" content="#ffb35e" />
    <meta name="color-scheme" content="dark" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Living Horizon · ${escape(t.faq.eyebrow)}" />
    <meta property="og:title" content="${escape(item.q)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:locale" content="${locale(lang.mod)}" />
    <meta property="og:image" content="${SITE_URL ?? '../../../'}img/icon-512.png" />
    <meta property="og:image:width" content="512" />
    <meta property="og:image:height" content="512" />
    <meta property="og:image:alt" content="Living Horizon" />
    <meta name="twitter:card" content="summary" />
    <link rel="icon" type="image/png" sizes="32x32" href="../../../favicon.png?v=2" />
    ${alternates}
    <style>${FAQ_STYLE}</style>
  </head>
  <body>
    <main>
      <p><a href="${home}">Living Horizon</a> · ${escape(t.faq.eyebrow)}</p>
      <h1>${escape(item.q)}</h1>
      ${answer(item.a, t, home)}
      <p><a class="btn" href="${home}download/">${escape(t.common.download)}</a></p>
      <nav><ul>${others}</ul></nav>
    </main>
  </body>
</html>
`;
    const dir = new URL(path, OUT);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), page);
    count++;
  }
}
console.log(`pages: ${count} FAQ pages (faq/<lang>/<question>/index.html)`);

// Short links: a page that sends on at once, which search engines read as a redirect.
for (const [name, target] of Object.entries(i18n.SHORT_LINKS)) {
  const folders = i18n.LANGUAGES.map((l) => folder(l.code).slice(0, -1));
  if (PAGES.includes(name) || folders.includes(name) || name === 'faq') {
    throw new Error(`pages: the short link "${name}" is a page of the site`);
  }
  const url = escape(target);
  const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Living Horizon · ${escape(name)}</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${url}" />
    <meta http-equiv="refresh" content="0; url=${url}" />
    <script>location.replace(${JSON.stringify(target)});</script>
  </head>
  <body>
    <p><a href="${url}">${url}</a></p>
  </body>
</html>
`;
  const dir = new URL(`${name}/`, OUT);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), page);
}
console.log(`pages: short links ${Object.keys(i18n.SHORT_LINKS).join(', ')}`);

// For search engines (Search Console reads the sitemap at its address).
let robots = 'User-agent: *\nAllow: /\n';
if (SITE_URL) {
  const entries = urls.flatMap(({ path }) => {
    const alternates = [
      ...i18n.LANGUAGES.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${escape(full(path(l.code)))}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(full(path('en')))}" />`,
    ].join('\n');
    return i18n.LANGUAGES.map(
      (l) => `  <url>\n    <loc>${escape(full(path(l.code)))}</loc>\n${alternates}\n  </url>`,
    );
  });
  await writeFile(
    new URL('sitemap.xml', OUT),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
  );
  robots += `\nSitemap: ${SITE_URL}sitemap.xml\n`;
  console.log(`pages: sitemap.xml, ${entries.length} addresses`);
}
await writeFile(new URL('robots.txt', OUT), robots);
