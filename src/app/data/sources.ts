/*
 * Where each piece of data comes from, and how an answer is trimmed to what the page needs.
 * Shared by the page and by `scripts/snapshot.ts`, which runs it under Node: keep this file
 * free of value imports and of TypeScript-only syntax (enums, namespaces).
 */
import type {
  CfProject,
  CompatMod,
  GhRelease,
  Modpack,
  ModpackLink,
  MrProject,
  NxMod,
  OpenPull,
  RawData,
} from './models';

/** CurseForge's API, served without a key (https://api.curse.tools). */
const CURSE_TOOLS = 'https://api.curse.tools/v1';

/** CurseForge's file release types, as its API numbers them. */
const RELEASE_TYPES: Record<number, string> = { 1: 'release', 2: 'beta', 3: 'alpha' };

/** CurseForge's classes of Minecraft projects, by the section of their page's address. */
const CF_CLASSES: Record<string, number> = { 'mc-mods': 6, shaders: 6552, 'texture-packs': 12 };

/**
 * A project of CurseForge by the address of its page (`minecraft/mc-mods/<slug>`): its name,
 * icon and page; null when CurseForge has none there.
 */
async function curseforgeProject(
  path: string,
): Promise<{ title: string; thumbnail: string | null; url: string } | null> {
  const [, section, slug] = path.split('/');
  const classId = CF_CLASSES[section];
  if (!classId || !slug) return null;
  const d = await getJson(
    `${CURSE_TOOLS}/mods/search?gameId=432&classId=${classId}&slug=${encodeURIComponent(slug)}`,
  );
  const m = d?.data?.[0];
  return m
    ? { title: m.name, thumbnail: m.logo?.thumbnailUrl ?? null, url: m.links?.websiteUrl }
    : null;
}

/**
 * An official release has a plain version tag, `v0.22.0`. Any suffix is a build for testing:
 * `v0.22.0-dev.1435` (develop), `v0.22.1-pr.545.1` (a pull request). GitHub's pre-release flag
 * does not tell them apart: the releases up to 0.10.0 carry it too.
 */
export function isOfficialTag(tag: string): boolean {
  return /^v?\d+(\.\d+)*$/i.test(tag);
}

/** Development builds (`v0.5.0-dev.43`) are published for testing, not announced. */
export function isDevTag(tag: string): boolean {
  return /-dev\.\d+$/i.test(tag);
}

/** The pull request a build is made for: 548 for `v0.24.0-pr.548.2`, null for any other tag. */
export function pullOfTag(tag: string): number | null {
  const m = /-pr\.(\d+)\.\d+$/i.exec(tag);
  return m ? Number(m[1]) : null;
}

/** The start of a jar's name, up to its game version: `livinghorizon-0.22.0+mc`. */
export function jarPrefix(tag: string): string {
  return `livinghorizon-${tag.replace(/^v/i, '')}+mc`;
}

/**
 * A change and the pull requests or issues it ends with, `(#512, #514)`. Each is a link in the
 * notes of a build, `([#512](https://…))`, and plain text in the changelog.
 */
export function splitRefs(line: string): { text: string; refs: number[] } {
  const plain = line.replace(/\[(#\d+)\]\([^)]+\)/g, '$1');
  const m = /\s*\((#\d+(?:,\s*#\d+)*)\)\s*$/.exec(plain);
  if (!m) return { text: line, refs: [] };
  return {
    text: plain.slice(0, m.index),
    refs: m[1].split(',').map((n) => Number(n.trim().slice(1))),
  };
}

/** What a pull request's build was made on: "**title** (link), on top of `develop`." */
export const BUILT_ON = /^\*\*.*on top of `([^`]+)`.*$/m;

/**
 * The notes of a pull request's build, which list every change waiting for a release, cut down
 * to the line above and its own changes: the ones that end with its number.
 */
function ownNotes(body: string, pull: number): string {
  return body
    .replace(/\r?\n[ \t]+(?![-*]\s)(?=\S)/g, ' ') // An entry cut over several lines.
    .split(/\r?\n/)
    .filter((line) =>
      /^\s*[-*]\s/.test(line)
        ? splitRefs(line).refs.includes(pull)
        : !line.trim() || /^#/.test(line) || BUILT_ON.test(line),
    )
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

export interface ProjectRef {
  repo: { owner: string; name: string; branch: string };
  /** The mod's project id on CurseForge. */
  curseforgeId: number;
  modrinthSlug: string;
  nexusMod: { gameId: number; modId: number };
  modpackIndexModId: number;
}

export type SourceKey = Exclude<keyof RawData, 'fetchedAt'>;

export interface Source<K extends SourceKey> {
  key: K;
  url: (p: ProjectRef) => string;
  kind: 'json' | 'text';
  /** A JSON body to POST instead of a GET (GraphQL APIs). */
  body?: (p: ProjectRef) => unknown;
  /** A 404 that means "nothing there yet" rather than a failure. */
  notFoundValue?: RawData[K];
  trim: (body: any) => RawData[K];
  /** Further calls that fill in the trimmed answer; each one that fails leaves it as it is. */
  complete?: (value: RawData[K], project: ProjectRef, init: RequestInit) => Promise<RawData[K]>;
}

const MPI = 'https://www.modpackindex.com/api/v1';

/** Modpacks whose authors and game versions are asked for, the most downloaded first. */
const MODPACK_DETAILS = 30;

/** Builds of develop that keep their files and notes: the page offers the latest. */
const TEST_BUILDS = 3;

const raw = (p: ProjectRef, path: string) =>
  `https://raw.githubusercontent.com/${p.repo.owner}/${p.repo.name}/${p.repo.branch}/${path}`;

export const SOURCES: { [K in SourceKey]: Source<K> } = {
  github: {
    key: 'github',
    kind: 'json',
    url: (p) => `https://api.github.com/repos/${p.repo.owner}/${p.repo.name}/releases?per_page=100`,
    // Every release counts towards the downloads. The files are kept for the releases, which
    // the changelog offers one by one, and for the test builds the testing page may offer: the
    // latest of develop, and the latest of each pull request, with their notes.
    trim: (list: any[]): GhRelease[] => {
      const offered = new Set<any>();
      const pulls = new Set<number>();
      let dev = 0;
      const byDate = list
        .filter((r) => !r.draft)
        .sort((a, b) => (b.published_at ?? '').localeCompare(a.published_at ?? ''));
      for (const r of byDate) {
        const pull = pullOfTag(r.tag_name);
        if (pull ? !pulls.has(pull) : isDevTag(r.tag_name) && dev++ < TEST_BUILDS) offered.add(r);
        if (pull) pulls.add(pull);
      }
      return list.map((r) => {
        const assets: any[] = r.assets ?? [];
        const prefix = jarPrefix(r.tag_name);
        const pull = pullOfTag(r.tag_name);
        const notes = String(r.body ?? '').replace(/<!--[\s\S]*?-->/g, '');
        return {
          tag_name: r.tag_name,
          name: r.name,
          html_url: r.html_url,
          published_at: r.published_at,
          prerelease: !!r.prerelease,
          draft: !!r.draft,
          downloads: assets.reduce((sum, a) => sum + (a.download_count ?? 0), 0),
          files:
            offered.has(r) || (!r.draft && isOfficialTag(r.tag_name))
              ? assets
                  .map((a) => String(a.name))
                  .filter((name) => name.startsWith(prefix) && name.endsWith('.jar'))
                  .map((name) => name.slice(prefix.length, -'.jar'.length))
              : [],
          ...(offered.has(r) &&
            notes.trim() && { body: (pull ? ownNotes(notes, pull) : notes).trim() }),
        };
      });
    },
  },
  pulls: {
    key: 'pulls',
    kind: 'json',
    // One call: a build published for an open pull request is offered until it is merged or
    // closed. The latest touched first, should there be more than 100.
    url: (p) =>
      `https://api.github.com/repos/${p.repo.owner}/${p.repo.name}/pulls?state=open&sort=updated&direction=desc&per_page=100`,
    trim: (list: any[]): OpenPull[] => list.map((p) => ({ number: p.number, title: p.title })),
  },
  changelog: {
    key: 'changelog',
    kind: 'text',
    url: (p) => raw(p, 'changelog/en.md'),
    trim: (text: string) => text,
  },
  targetsToml: {
    key: 'targetsToml',
    kind: 'text',
    url: (p) => raw(p, 'stonecutter.properties.toml'),
    trim: (text: string) => text,
  },
  curseforge: {
    key: 'curseforge',
    kind: 'json',
    // CurseForge's own API wants a key; api.curse.tools serves it without one, CORS open.
    // api.cfwidget.com, used before, stopped answering (Cloudflare error 522).
    url: (p) => `${CURSE_TOOLS}/mods/${p.curseforgeId}`,
    trim: ({ data: d }: any): CfProject => ({
      title: d.name,
      urls: { curseforge: d.links?.websiteUrl, project: d.links?.websiteUrl },
      downloads: { total: d.downloadCount ?? 0 },
      // Newest first; only the latest few are needed for the last update date.
      files: [...(d.latestFiles ?? [])]
        .sort((a: any, b: any) => (b.fileDate ?? '').localeCompare(a.fileDate ?? ''))
        .slice(0, 8)
        .map((f: any) => ({
          id: f.id,
          url: `${d.links?.websiteUrl}/files/${f.id}`,
          display: f.displayName,
          name: f.fileName,
          type: RELEASE_TYPES[f.releaseType] ?? 'release',
          versions: f.gameVersions ?? [],
          downloads: f.downloadCount ?? 0,
          uploaded_at: f.fileDate,
        })),
    }),
  },
  modrinth: {
    key: 'modrinth',
    kind: 'json',
    url: (p) => `https://api.modrinth.com/v2/project/${p.modrinthSlug}`,
    notFoundValue: null,
    trim: (d: any): MrProject => ({
      slug: d.slug,
      downloads: d.downloads ?? 0,
      followers: d.followers ?? 0,
      updated: d.updated,
      game_versions: d.game_versions ?? [],
      loaders: d.loaders ?? [],
    }),
  },
  nexus: {
    key: 'nexus',
    kind: 'json',
    // The public GraphQL API: no key needed, and it answers browsers of any origin.
    url: () => 'https://api.nexusmods.com/v2/graphql',
    body: (p) => ({
      query: 'query ($ids: [CompositeIdInput!]!) { legacyMods(ids: $ids) { nodes { downloads } } }',
      variables: { ids: [p.nexusMod] },
    }),
    trim: (d: any): NxMod => {
      const mod = d.data?.legacyMods?.nodes?.[0];
      // GraphQL answers errors with a 200: treat a missing mod as a failure, not as 0.
      if (!mod) throw new Error('Nexus Mods: no such mod');
      return { downloads: mod.downloads ?? 0 };
    },
  },
  modpacks: {
    key: 'modpacks',
    kind: 'json',
    // ModpackIndex's public API, no key. Its filtered search (`modpacks?mods[]=`) refuses
    // other sites' pages; this list, and each modpack's own page, answer any origin. Up to
    // 100 modpacks, the most downloaded first.
    url: (p) => `${MPI}/mod/${p.modpackIndexModId}/modpacks?limit=100`,
    trim: (d: any): Modpack[] => {
      if (!Array.isArray(d.data)) throw new Error('ModpackIndex: unexpected answer');
      return d.data
        .map((m: any): Modpack => ({
          id: m.id,
          name: m.name,
          summary: m.summary ?? '',
          links: modpackLinks(m),
          thumbnail: m.thumbnail_url || null,
          downloads: m.download_count ?? 0,
          authors: [],
          versions: [],
          updated: m.latest_release_date ?? null,
        }))
        .sort((a: Modpack, b: Modpack) => b.downloads - a.downloads);
    },
    // The list has no authors nor game versions: ask the most downloaded modpacks for them.
    complete: async (packs) =>
      Promise.all(
        (packs ?? []).map(async (pack, i) => {
          if (i >= MODPACK_DETAILS) return pack;
          try {
            const res = await fetch(`${MPI}/modpack/${pack.id}`, {
              signal: AbortSignal.timeout(10_000),
            });
            if (!res.ok) return pack;
            const m = (await res.json()).data;
            return {
              ...pack,
              authors: (m.authors ?? []).map((a: any) => String(a.name)),
              versions: (m.minecraft_versions ?? [])
                .map((v: any) => String(v.name))
                .sort(byVersion),
            };
          } catch {
            return pack;
          }
        }),
      ),
  },
  compat: {
    key: 'compat',
    kind: 'text',
    // Nothing is written by hand: the mods that work come from the "Compatibility" table of
    // the mod's README, the others from its issues labelled `mod compatibility`. See
    // `compatFromGitHub` for the rules.
    url: (p) => raw(p, 'README.md'),
    trim: (readme: string): CompatMod[] => readmeCompat(readme),
    complete: async (rows, p, init) => {
      const res = await fetch(
        `https://api.github.com/repos/${p.repo.owner}/${p.repo.name}/issues?labels=${encodeURIComponent(COMPAT_LABEL)}&state=all&per_page=100`,
        { headers: init.headers, signal: AbortSignal.timeout(10_000) },
      );
      if (!res.ok) throw new Error(`GitHub issues: ${res.status}`);
      return compatFromGitHub(rows ?? [], await res.json());
    },
  },
};

/** The label of the mod repository's issues about other mods. */
const COMPAT_LABEL = 'mod compatibility';

/**
 * The rows of the "## Compatibility" table of the mod's README: a mod (a link, or plain
 * text) and a note. A row whose note points to an issue is settled once the issues are read:
 * an open one makes it a known issue.
 */
function readmeCompat(readme: string): CompatMod[] {
  const start = readme.search(/^## Compatibility\s*$/m);
  if (start < 0) throw new Error('README: no Compatibility section');
  const rows: CompatMod[] = [];
  let inTable = false;
  for (const line of readme.slice(start).split('\n').slice(1)) {
    if (!line.startsWith('|')) {
      if (inTable) break;
      continue;
    }
    inTable = true;
    const cells = line
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length < 2 || /^-+$/.test(cells[0].replace(/:/g, '')) || cells[0] === 'Mod') {
      continue;
    }
    const link = cells[0].match(/\[([^\]]+)\]\(([^)]+)\)/);
    const refs = [...cells[1].matchAll(/\/issues\/(\d+)|#(\d+)/g)].map((m) => +(m[1] ?? m[2]));
    rows.push({
      name: link ? link[1] : cells[0],
      kind: 'mod',
      status: 'works',
      note: plainText(cells[1]) || null,
      issue: refs[0] ?? null,
      icon: null,
      modrinth: link && /modrinth\.com/.test(link[2]) ? link[2] : null,
      curseforge: link && /curseforge\.com/.test(link[2]) ? link[2] : null,
    });
  }
  return rows;
}

/**
 * The compatible mods, from the README's rows and the labelled issues:
 * - a README row works, unless the issue its note points to is still open: a known issue;
 * - an open issue titled "Compatibility: <mods>" waits for a tester;
 * - any other open issue is a problem someone reported: a known issue, its title the note;
 * - a closed issue works if it was completed, and is left out otherwise.
 * An issue whose body lists `**Mods:**` names several mods: each gets its own card. Then each
 * mod is looked up on Modrinth and CurseForge for its icon and both links.
 */
async function compatFromGitHub(rows: CompatMod[], issues: any[]): Promise<CompatMod[]> {
  const list = issues.filter((i) => !i.pull_request);
  const open = new Set(list.filter((i) => i.state === 'open').map((i) => i.number));
  const fromReadme = new Set(rows.flatMap((r) => (r.issue ? [r.issue] : [])));
  const drafts: Draft[] = rows.map((r) => ({
    mod: { ...r, status: r.issue && open.has(r.issue) ? 'issue' : 'works' },
    names: [r.name],
    // "Iris and shader packs": the mods of a README cell without a link.
    split: r.modrinth || r.curseforge ? 'no' : 'maybe',
    fromReadme: true,
  }));
  for (const i of list) {
    if (fromReadme.has(i.number)) continue;
    if (i.state !== 'open' && i.state_reason !== 'completed') continue;
    const title = String(i.title ?? '').trim();
    const asked = title.match(/^compatibility\s*(?::|with)\s*(.+)$/i);
    const body = String(i.body ?? '');
    const status = i.state !== 'open' ? 'works' : asked ? 'untested' : 'issue';
    const names = asked ? cleanNames(asked[1]) : '';
    drafts.push({
      mod: {
        name: names,
        kind: 'mod',
        status,
        note: status === 'issue' && !asked ? capitalize(title) : null,
        issue: i.number,
        icon: null,
        modrinth:
          body.match(
            /https:\/\/modrinth\.com\/(?:mod|shader|resourcepack|datapack|plugin)\/[\w-]+/,
          )?.[0] ?? null,
        curseforge:
          body.match(
            /https:\/\/www\.curseforge\.com\/minecraft\/(?:mc-mods|shaders|texture-packs)\/[\w-]+/,
          )?.[0] ?? null,
      },
      names: names ? [names] : [],
      split: /\*\*Mods:\*\*/.test(body) || names.includes(', ') ? 'list' : 'no',
    });
  }
  const resolved = await pool(drafts, 4, resolveDraft);
  // A mod the README lists is settled there: a request to test it, or a closed issue about it,
  // would only show it a second time. A problem still open about it keeps its own card.
  const readme = resolved.filter((_, i) => drafts[i].fromReadme).flat();
  const others = resolved
    .filter((_, i) => !drafts[i].fromReadme)
    .flat()
    .filter((m) => m.status === 'issue' || !readme.some((r) => sameMod(r, m)));
  return [...readme, ...others]
    .map((m) => ({ ...m, kind: kindOf(m) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The same mod: the same name, or the same page on Modrinth or CurseForge. */
function sameMod(a: CompatMod, b: CompatMod): boolean {
  const page = (url: string | null) => url?.replace(/\/+$/, '').toLowerCase() || null;
  return (
    a.name.trim().toLowerCase() === b.name.trim().toLowerCase() ||
    (!!page(a.modrinth) && page(a.modrinth) === page(b.modrinth)) ||
    (!!page(a.curseforge) && page(a.curseforge) === page(b.curseforge))
  );
}

/** A shader pack, by where its pages are: `modrinth.com/shader/…`, `…/minecraft/shaders/…`. */
function kindOf(m: CompatMod): CompatMod['kind'] {
  return /modrinth\.com\/shader\//.test(m.modrinth ?? '') ||
    /curseforge\.com\/minecraft\/shaders\//.test(m.curseforge ?? '')
    ? 'shader'
    : 'mod';
}

interface Draft {
  mod: CompatMod;
  /** The names to look up; empty when only the issue's links say which mod it is. */
  names: string[];
  /**
   * `list`: the name lists several mods ("A, B and C"). `maybe`: it may, when it is not one
   * mod's name. `no`: one mod, even with "and" in its name ("Ice and Fire").
   */
  split: 'list' | 'maybe' | 'no';
  /** A row of the README: its link is the mod's, whatever its name there. */
  fromReadme?: boolean;
}

/** One draft, looked up: one card, or one per mod of a list. Never throws. */
async function resolveDraft(d: Draft): Promise<CompatMod[]> {
  const { mod } = d;
  const name = d.names[0];
  // A link in the README says which mod it is; one in an issue, if it is the mod it names
  // (an issue may link other mods).
  if (d.split !== 'list' && (mod.modrinth || mod.curseforge)) {
    const found = await lookupLinks(mod.modrinth, mod.curseforge);
    const named = !name || matches(found?.name ?? '', name) || matches(name, found?.name ?? '');
    if (found && (d.fromReadme || named)) {
      return [{ ...mod, ...found, name: name || found.name }];
    }
    if (!name) return [];
  }
  if (!name) return [];
  const whole = d.split === 'list' ? null : await lookupName(name);
  if (whole) return [{ ...mod, ...whole, name }];
  const parts = d.split === 'no' ? [] : splitNames(name);
  if (parts.length < 2) return [{ ...mod, modrinth: null, curseforge: null }];
  const found = await Promise.all(parts.map((n) => lookupName(n)));
  const cards = parts.flatMap((n, k) => (found[k] ? [{ ...mod, ...found[k]!, name: n }] : []));
  if (cards.length) return cards;
  // Nothing found: a list keeps its mods, anything else stays one card in its own words.
  return d.split === 'list'
    ? parts.map((n) => ({ ...mod, name: n, modrinth: null, curseforge: null }))
    : [{ ...mod, modrinth: null, curseforge: null }];
}

type Found = Pick<CompatMod, 'name' | 'icon' | 'modrinth' | 'curseforge'>;

/**
 * A mod by name. ModpackIndex first: one call gives its CurseForge and Modrinth pages and its
 * icon. A mod it does not know: Modrinth's search, then CurseForge through api.curse.tools, which
 * only finds a page by the slug it most likely has. `null` when nobody knows it.
 */
async function lookupName(name: string): Promise<Found | null> {
  const fromIndex = await modpackIndexMod(name);
  if (fromIndex) return fromIndex;
  const found = await getJson(
    `https://api.modrinth.com/v2/search?limit=8&query=${encodeURIComponent(name)}`,
  );
  const hit = bestMatch(found?.hits ?? [], name, (h: any) => h.title);
  if (hit) {
    const cf = await curseforgeFor(
      [hit.slug, slugify(hit.title), compact(hit.title)],
      name,
      hit.project_type,
    );
    return {
      name: cleanTitle(hit.title),
      icon: hit.icon_url || cf?.icon || null,
      modrinth: `https://modrinth.com/${hit.project_type}/${hit.slug}`,
      curseforge: cf?.url ?? null,
    };
  }
  const cf = await curseforgeFor([slugify(name), compact(name)], name, 'mod');
  return cf ? { name: cf.name, icon: cf.icon, modrinth: null, curseforge: cf.url } : null;
}

/**
 * A mod on ModpackIndex. It sometimes lists one mod twice, once per platform under two titles
 * ("Distant Horizons" and "Distant Horizons: A Level of Detail mod"): the most downloaded
 * page of each platform among those named so is kept. "Friends & Foes" is only found as
 * "Friends&Foes": a name with "&" is asked both ways.
 */
async function modpackIndexMod(name: string): Promise<Found | null> {
  const ask = async (q: string): Promise<any[]> =>
    (
      await getJson(
        `https://www.modpackindex.com/api/v1/mods?limit=10&name=${encodeURIComponent(q)}`,
      )
    )?.data ?? [];
  let hits = await ask(name);
  // The very name, or the name before a subtitle ("Distant Horizons: A Level of Detail mod").
  const exact = (h: any) => compact(cleanTitle(h.name)) === compact(name);
  const sameName = (list: any[]) =>
    list.filter((h) => exact(h) || baseName(h.name) === compact(name));
  let named = sameName(hits);
  const joined = name.replace(/\s*&\s*/g, '&');
  if (!named.length && joined !== name) {
    hits = [...hits, ...(await ask(joined))];
    named = sameName(hits);
  }
  // No mod of that very name: one whose name starts with it ("Iris" is "Iris Shaders").
  if (!named.length) named = hits.filter((h) => matches(h.name, name));
  // Each platform's page: the very name before a subtitled one ("Complementary Unbound -
  // edition HardRock TFC" is another pack), then the most downloaded.
  const best = (platform: 'modrinth' | 'curseforge') =>
    named
      .filter((h) => h.links?.[platform])
      .sort(
        (x, y) => +exact(y) - +exact(x) || (y.download_count ?? 0) - (x.download_count ?? 0),
      )[0];
  const modrinth = best('modrinth');
  const curseforge = best('curseforge');
  const top = [modrinth, curseforge]
    .filter(Boolean)
    .sort((x, y) => (y.download_count ?? 0) - (x.download_count ?? 0))[0];
  if (!top) return null;
  return {
    name: cleanTitle(top.name),
    icon: top.thumbnail_url || modrinth?.thumbnail_url || curseforge?.thumbnail_url || null,
    modrinth: modrinth?.links.modrinth ?? null,
    curseforge: curseforge?.links.curseforge ?? null,
  };
}

/** A title without its tags and subtitle: "[ETF] Entity Texture Features - [Fabric]" → "entitytexturefeatures". */
function baseName(title: string): string {
  return compact(cleanTitle(title).split(/\s*(?::|\s-\s|\|)\s*/)[0]);
}

/**
 * A mod from a link of the README or an issue: its name from that page, then the other
 * platform's page by that name, kept only if it is the same mod (same link).
 */
async function lookupLinks(
  modrinth: string | null,
  curseforge: string | null,
): Promise<Found | null> {
  const slug = lastSegment(modrinth);
  const project = slug ? await getJson(`https://api.modrinth.com/v2/project/${slug}`) : null;
  const cfPath = curseforge?.match(/curseforge\.com\/(minecraft\/[\w-]+\/[\w-]+)/)?.[1];
  const widget = !project && cfPath ? await curseforgeProject(cfPath) : null;
  const title: string | undefined = project?.title ?? widget?.title;
  if (!title) return null;
  const byName = await lookupName(cleanTitle(title));
  const same =
    !!byName &&
    ((!!slug && lastSegment(byName.modrinth) === slug) ||
      (!!cfPath && lastSegment(byName.curseforge) === lastSegment(curseforge)));
  return {
    name: cleanTitle(title),
    icon: project?.icon_url || widget?.thumbnail || (same ? byName!.icon : null),
    modrinth: modrinth ?? (same ? byName!.modrinth : null),
    curseforge: curseforge ?? (same ? byName!.curseforge : null),
  };
}

/** "https://modrinth.com/mod/voxy" → "voxy". */
function lastSegment(url: string | null | undefined): string | undefined {
  return (
    url
      ?.replace(/[?#].*$/, '')
      .replace(/\/+$/, '')
      .split('/')
      .pop() || undefined
  );
}

/** The mod's CurseForge page, from the slugs it most likely has there, checked by its title. */
async function curseforgeFor(
  slugs: string[],
  name: string,
  type: string,
): Promise<{ name: string; icon: string | null; url: string } | null> {
  const section =
    type === 'shader' ? 'shaders' : type === 'resourcepack' ? 'texture-packs' : 'mc-mods';
  for (const slug of [...new Set(slugs.filter(Boolean))]) {
    const d = await curseforgeProject(`minecraft/${section}/${slug}`);
    if (d?.title && matches(d.title, name)) {
      return {
        name: d.title,
        icon: d.thumbnail,
        url: d.url ?? `https://www.curseforge.com/minecraft/${section}/${slug}`,
      };
    }
  }
  return null;
}

/** The hit named like `name`: the same name first, else one that starts with it. */
function bestMatch<T>(hits: T[], name: string, title: (h: T) => string): T | null {
  return (
    hits.find((h) => compact(cleanTitle(title(h))) === compact(name)) ??
    hits.find((h) => matches(title(h), name)) ??
    null
  );
}

/** "Iris Shaders" is "Iris", "[EMF] Entity Model Features" is "Entity Model Features". */
function matches(title: string, name: string): boolean {
  const a = compact(cleanTitle(title));
  const b = compact(name);
  return !!b && (a === b || (b.length >= 4 && a.startsWith(b)));
}

/** "Oculus and Embeddium on Forge" → "Oculus and Embeddium"; "MCA Reborn (…)" → "MCA Reborn". */
function cleanNames(s: string): string {
  return s
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+on\s+(?:Forge|NeoForge|Fabric|Quilt)(?:\s+and\s+\w+)?\s*$/i, '')
    .replace(/[.:]+$/, '')
    .trim();
}

/** "A, B and C" → A, B, C. */
function splitNames(s: string): string[] {
  return s
    .split(/,\s*|\s+and\s+/i)
    .map((n) => n.trim())
    .filter(Boolean);
}

function cleanTitle(title: string): string {
  return title
    .replace(/\[[^\]]*\]|\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function compact(s: string): string {
  return s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function slugify(s: string): string {
  return s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Markdown to plain text: links keep their words, emphasis and code marks go. */
function plainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

/** A JSON answer, or `null` for anything else (missing, refused, slow, not JSON). */
async function getJson(url: string): Promise<any> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/** `work` on every item, `size` at a time, the answers in the items' order. */
async function pool<T, R>(items: T[], size: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const run = async () => {
    while (next < items.length) {
      const k = next++;
      out[k] = await work(items[k]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, run));
  return out;
}

/** A modpack's own pages on CurseForge and Modrinth, never ModpackIndex's. */
function modpackLinks(m: any): ModpackLink[] {
  const links: ModpackLink[] = [];
  const curseforge = m.links?.curseforge;
  const modrinth = m.links?.modrinth ?? m.modrinth_info?.url;
  if (curseforge) links.push({ platform: 'curseforge', url: curseforge });
  if (modrinth) links.push({ platform: 'modrinth', url: modrinth });
  return links;
}

/** "1.20.1" before "1.21" before "26.1.2". */
function byVersion(a: string, b: string): number {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

/** Fetches one source. Resolves to `undefined` when it cannot be reached. */
export async function fetchSource<K extends SourceKey>(
  source: Source<K>,
  project: ProjectRef,
  init: RequestInit = {},
): Promise<RawData[K] | undefined> {
  try {
    const payload = source.body?.(project);
    const headers = new Headers(init.headers);
    if (payload !== undefined) headers.set('Content-Type', 'application/json');
    const res = await fetch(source.url(project), {
      ...init,
      headers,
      ...(payload !== undefined && { method: 'POST', body: JSON.stringify(payload) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status === 404 && 'notFoundValue' in source) return source.notFoundValue;
    if (!res.ok) return undefined;
    const body = source.kind === 'json' ? await res.json() : await res.text();
    const value = source.trim(body);
    return source.complete ? await source.complete(value, project, init) : value;
  } catch {
    return undefined;
  }
}
