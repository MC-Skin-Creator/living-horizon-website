import { effect, inject } from '@angular/core';
import { Messages } from '../i18n/en';
import { I18n } from '../i18n/i18n';
import { LANGUAGES, Lang, addressLang, langFolder, siteRoot } from '../i18n/languages';

export type PageKey = keyof Messages['pages'];
type Meta = { title: string; description: string };

/**
 * Gives the page its title and description, in the page's language: the site's own for the
 * home page (`null`), "<page> · Living Horizon" for the others. Call it from a page's
 * constructor.
 */
export function pageMeta(page: PageKey | ((t: Messages) => Meta) | null) {
  const i18n = inject(I18n);
  effect(() => {
    const t = i18n.t();
    const own = page && (typeof page === 'function' ? page(t) : t.pages[page]);
    const title = own ? `${own.title} · Living Horizon` : t.meta.title;
    const description = own ? own.description : t.meta.description;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    // The page's own address in the language shown, and in the others: each language has its
    // own folder (`/fr/mods/`), as in the HTML and the sitemap (scripts/pages.mts).
    const lang = i18n.lang();
    const inPath = addressLang();
    const route = location.pathname
      .slice(siteRoot().length + (inPath ? langFolder(inPath).length : 0))
      .replace(/\/?$/, '/')
      .replace(/^\/$/, '');
    const address = (code: Lang) => location.origin + siteRoot() + langFolder(code) + route;
    setLink('canonical', null, address(lang));
    for (const { code } of LANGUAGES) setLink('alternate', code, address(code));
    setLink('alternate', 'x-default', address('en'));
  });
}

/** A `<link>` of the head, made the first time. */
function setLink(rel: string, hreflang: string | null, href: string) {
  const selector = `link[rel="${rel}"]` + (hreflang ? `[hreflang="${hreflang}"]` : '');
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    document.head.append(link);
  }
  link.href = href;
}
