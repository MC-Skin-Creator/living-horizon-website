import { Routes } from '@angular/router';
import { ChangelogPage } from './pages/changelog-page';
import { DownloadPage } from './pages/download-page';
import { GuidePage } from './pages/guide-page';
import { Home } from './pages/home';
import { ModpacksPage } from './pages/modpacks-page';
import { ModsPage } from './pages/mods-page';
import { GUIDES, PLATFORMS } from './pages/page-list';
import { PlatformPage } from './pages/platform-page';
import { SupportPage } from './pages/support-page';
import { TestingPage } from './pages/testing-page';

/**
 * The site's pages. Each path other than the home page gets an `index.html` of its own at
 * build time (`scripts/pages.mts`), so GitHub Pages serves it when opened directly: keep
 * `PAGES` there in step with this list.
 */
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'download', component: DownloadPage },
  ...Object.keys(PLATFORMS).map((platform) => ({
    path: `download/${platform}`,
    component: PlatformPage,
    data: { platform },
  })),
  ...Object.keys(GUIDES).map((guide) => ({ path: guide, component: GuidePage, data: { guide } })),
  { path: 'mods', component: ModsPage },
  { path: 'modpacks', component: ModpacksPage },
  { path: 'changelog', component: ChangelogPage },
  { path: 'support', component: SupportPage },
  { path: 'testing', component: TestingPage },
  { path: '**', redirectTo: '' },
];
