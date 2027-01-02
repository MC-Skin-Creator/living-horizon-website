import { APP_BASE_HREF } from '@angular/common';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';
import { addressLang, langFolder, siteRoot } from './i18n/languages';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // A new page opens at its top; a link to a section of the home page scrolls to it.
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // A link to the section already in the address scrolls back to it.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
    // The site's folder, as the browser resolved the page's base. Angular would resolve a
    // relative base once more: `../` on `…/mods/` would then point above the site. On a page
    // of a language (`/fr/mods/`), its folder too, so that links stay in that language.
    {
      provide: APP_BASE_HREF,
      useFactory: () => {
        const lang = addressLang();
        return siteRoot() + (lang ? langFolder(lang) : '');
      },
    },
  ],
};
