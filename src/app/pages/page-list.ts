import type { Messages } from '../i18n/en';

/*
 * The pages that are built from a list: one per mod that renders blocks past the render
 * distance, and one per platform the mod is downloaded from. Read by the app and by
 * `scripts/pages.mts`, so it imports nothing that runs.
 */

/** Each mod with a page of its own (`/voxy/`), for those who search by its name. */
export const GUIDES = {
  voxy: 'Voxy',
  'distant-horizons': 'Distant Horizons',
  lodistance: 'Lodistance',
  farfield: 'Farfield',
  'far-view': 'Far View',
  ecstatic: 'Ecstatic',
  bobby: 'Bobby',
} as const;

/** Each platform with a download page (`/download/modrinth/`), `link` being its key in `LINKS`. */
export const PLATFORMS = {
  modrinth: { name: 'Modrinth', link: 'modrinth' },
  curseforge: { name: 'CurseForge', link: 'curseforge' },
  nexusmods: { name: 'Nexus Mods', link: 'nexus' },
  github: { name: 'GitHub', link: 'releases' },
} as const;

export type GuideSlug = keyof typeof GUIDES;
export type PlatformSlug = keyof typeof PLATFORMS;

/** The heading, sentence and list of a mod's page. */
export function guideTexts(t: Messages, slug: GuideSlug) {
  if (slug === 'voxy') return t.guides.mods.voxy;
  if (slug === 'distant-horizons') return t.guides.mods.distantHorizons;
  const cards = t.compatibility.cards;
  const text = {
    lodistance: cards.lodistance.text,
    farfield: t.guides.farfield,
    'far-view': cards.farView.text,
    ecstatic: cards.ecstatic.text,
    bobby: cards.bobby.text,
  }[slug];
  // Voxy's list ends with what the FPS cost and with the mod being optional.
  const [cost, optional] = t.guides.mods.voxy.lines.slice(-2);
  return {
    eyebrow: t.compatibility.eyebrow,
    title: 'Living Horizon',
    accent: `+ ${GUIDES[slug]}`,
    text,
    lines: [cost, optional.replaceAll('Voxy', GUIDES[slug])],
  };
}

/** The title and description of a mod's or a platform's page. */
export function listedMeta(t: Messages, path: GuideSlug | `download/${PlatformSlug}`) {
  if (path.startsWith('download/')) {
    const { name } = PLATFORMS[path.slice('download/'.length) as PlatformSlug];
    return { title: t.guides.platform.title(name), description: t.guides.platform.text(name) };
  }
  const slug = path as GuideSlug;
  if (slug === 'voxy') return t.pages.voxy;
  if (slug === 'distant-horizons') return t.pages.distantHorizons;
  return { title: GUIDES[slug], description: `${GUIDES[slug]}: ${guideTexts(t, slug).text}` };
}
