/**
 * Everything about the project that is not fetched: links, platform ids, and the values
 * shown when no source answers. Edit this file to change a link.
 */

import type { Messages } from '../i18n/en';
import { LANGUAGES } from '../i18n/languages';

const REPO = 'https://github.com/MC-Skin-Creator/living-horizon';

/** The mod's changelog file name for a language of the site: `pt-BR` → `pt_br`. */
const changelogName = (code: string) => code.toLowerCase().replace('-', '_');

/**
 * The same view in the game without and with the mod, same framing. Its tab's name and
 * sentence are `compare.shots.<id>` in the dictionaries.
 */
export type Screenshot = keyof Messages['compare']['shots'];

/** Every link of the page. The dictionaries' rich texts name them by key. */
export const LINKS = {
  github: REPO,
  releases: `${REPO}/releases`,
  /** The latest official release: the list above opens on the test builds. */
  latestRelease: `${REPO}/releases/latest`,
  issues: `${REPO}/issues`,
  newIssue: `${REPO}/issues/new`,
  changelog: `${REPO}/blob/main/changelog/en.md`,
  readme: `${REPO}#readme`,
  license: `${REPO}/blob/main/LICENSE`,
  contributing: `${REPO}/blob/main/CONTRIBUTING.md`,
  curseforge: 'https://www.curseforge.com/minecraft/mc-mods/living-horizon',
  modrinth: 'https://modrinth.com/mod/living-horizon',
  nexus: 'https://www.nexusmods.com/minecraft/mods/1376',
  modpackIndex: 'https://www.modpackindex.com/modpacks?mods[]=209452',
  discord: 'https://discord.gg/THSV9dexNj',
  voxy: 'https://modrinth.com/mod/voxy',
  distantHorizons: 'https://modrinth.com/mod/distanthorizons',
  iris: 'https://modrinth.com/mod/iris',
  lodistance: 'https://www.curseforge.com/minecraft/mc-mods/lodistance',
  farView: 'https://www.curseforge.com/minecraft/mc-mods/far-view',
  ecstatic: 'https://modrinth.com/mod/ecstatic',
  bobby: 'https://modrinth.com/mod/bobby',
  fabricApi: 'https://modrinth.com/mod/fabric-api',
  fabricLoader: 'https://fabricmc.net/use/',
  /** Linked from the FAQ. */
  compatibilitySection: '#compatibility',
  serversSection: '#servers',
  /** The questions a section sends to: `#faq-` and the question's name (`faqSlug`). */
  faqSimulated: '#faq-simulated',
  serverSettings: `${REPO}#server-settings`,
  modCompatibility: `${REPO}/labels/mod%20compatibility`,
  paperPlugin: `${REPO}/issues/156`,
  sneaking: `${REPO}/issues/269`,
  /** A new issue asking for a far-terrain mod's support, its fields ready to fill in. */
  requestFarTerrain:
    `${REPO}/issues/new?labels=mod%20compatibility&title=` +
    encodeURIComponent('Far-terrain mod support: <mod name>') +
    '&body=' +
    encodeURIComponent(
      [
        '**Mod:** <name, and a link to its page>',
        '**Minecraft version and loader:** <for example 1.21.1, NeoForge>',
        '**What happens with Living Horizon:** <distant mobs missing, shown through its hills, fine...>',
        '',
        '<Anything else: shader pack, other mods, screenshots>',
      ].join('\n'),
    ),
  modrinthRules: 'https://modrinth.com/legal/rules',
  portfolio: 'https://clixmods.github.io/',
  nuketown: 'https://steamcommunity.com/sharedfiles/filedetails/?id=2180904327',
};

/**
 * Short addresses of the site that send straight to a page of the mod: `…/curseforge` opens
 * its CurseForge page. `scripts/pages.mts` writes one small page for each at build time;
 * share them anywhere. A name here must not be a page of the app (`app.routes.ts`).
 */
export const SHORT_LINKS: Record<string, string> = {
  curseforge: LINKS.curseforge,
  modrinth: LINKS.modrinth,
  nexus: LINKS.nexus,
  nexusmods: LINKS.nexus,
  github: LINKS.github,
  source: LINKS.github,
  releases: LINKS.releases,
  issues: LINKS.issues,
  report: LINKS.newIssue,
  discord: LINKS.discord,
  wiki: LINKS.readme,
  license: LINKS.license,
};

/**
 * Where to give money to the project, shown on the support page in this order, each a button
 * with its logo (a file of `public/img/logos/`, or none). The page leaves the block out while
 * the list is empty: add a platform here, never a link nobody gave.
 */
export const DONATIONS: {
  name: string;
  url: string;
  logo: string | null;
  /** A button class of `styles.scss` in the platform's own colours. */
  tone: 'bmc' | 'patreon' | 'primary';
}[] = [
  // The links of the mod's CurseForge page ("socialLinks" of its project).
  {
    name: 'Buy Me a Coffee',
    url: 'https://buymeacoffee.com/clixmods',
    logo: 'buymeacoffee.svg',
    tone: 'bmc',
  },
  {
    name: 'Patreon',
    url: 'https://www.patreon.com/cw/clixmods',
    logo: 'patreon.svg',
    tone: 'patreon',
  },
];

export const SITE = {
  name: 'Living Horizon',
  tagline: 'Unlimited mob render distance.',
  author: 'clixmods',

  repo: { owner: 'MC-Skin-Creator', name: 'living-horizon', branch: 'main' },
  /** The mod's project id on CurseForge (its page's "Project ID"). */
  curseforgeId: 1730768,
  modrinthSlug: 'living-horizon',
  /** Nexus Mods ids: game 197 is Minecraft. */
  nexusMod: { gameId: 197, modId: 1376 },
  /** The mod's id on ModpackIndex, which lists the modpacks that ship it. */
  modpackIndexModId: 209452,

  links: LINKS,

  /** Shown until a source answers, or if none does. */
  fallback: {
    version: '0.10.0',
    date: '2026-10-20',
    mcRange: '1.20 – 26.3',
  },

  /**
   * The languages the mod's changelog is written in (`changelog/languages.json` of the mod):
   * all of the site's. The page shows the visitor's when there is one, else the English one.
   */
  changelogLanguages: LANGUAGES.map((l) => l.code) as string[],
  changelogName,
  changelogFile: (code: string) => `${REPO}/blob/main/changelog/${changelogName(code)}.md`,

  /** The before / after slider, one tab each: `public/img/compare/<id>-before.webp`, `-after`. */
  screenshots: [
    'valley',
    'village',
    'pillagers',
    'ghasts',
    'endermen',
    'offline-players',
    'birds',
  ] as Screenshot[],
};
