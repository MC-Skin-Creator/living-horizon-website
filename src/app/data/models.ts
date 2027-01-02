/** Raw answers of each source, trimmed to what the page reads. Also the snapshot format. */
export interface RawData {
  fetchedAt?: string;
  github?: GhRelease[];
  /** The mod's open pull requests: one that closes takes its test builds with it. */
  pulls?: OpenPull[];
  changelog?: string;
  targetsToml?: string;
  curseforge?: CfProject;
  /** `null` when the platform answered that the project does not exist (yet). */
  modrinth?: MrProject | null;
  nexus?: NxMod;
  /** Modpacks that ship the mod, as ModpackIndex lists them. */
  modpacks?: Modpack[];
  /** The mods Living Horizon was checked with, from the mod's README and issues. */
  compat?: CompatMod[];
}

/** `works`: seen working. `issue`: a known problem. `untested`: waits for a tester. */
export type CompatStatus = 'works' | 'issue' | 'untested';

export interface CompatMod {
  name: string;
  /** A shader pack has a section of its own: its Modrinth or CurseForge page says it is one. */
  kind: 'mod' | 'shader';
  status: CompatStatus;
  /** What the README or the issue says, in English; `null` for a mod waiting for a tester. */
  note: string | null;
  /** Its issue in the mod's repository. */
  issue: number | null;
  icon: string | null;
  /** Its own pages, when Modrinth and CurseForge know it. */
  modrinth: string | null;
  curseforge: string | null;
}

export interface GhRelease {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  prerelease: boolean;
  draft: boolean;
  /** Downloads of every file of the release. */
  downloads: number;
  /**
   * Its jars, each by what its name ends with: `1.21.11-neoforge` for
   * `livinghorizon-0.22.0+mc1.21.11-neoforge.jar`. Empty for the builds the page does not offer.
   */
  files: string[];
  /**
   * Its notes, kept for the test builds the page offers: the changelog they bring, or for a
   * pull request's build, only what the pull request changes.
   */
  body?: string;
}

export interface OpenPull {
  number: number;
  title: string;
}

export interface CfFile {
  id: number;
  url: string;
  display: string;
  name: string;
  type: string;
  versions: string[];
  downloads: number;
  uploaded_at: string;
}

export interface CfProject {
  title: string;
  urls: { curseforge?: string; project?: string };
  downloads: { total: number; monthly?: number };
  files?: CfFile[];
}

export interface MrProject {
  slug: string;
  downloads: number;
  followers: number;
  updated: string;
  game_versions: string[];
  loaders: string[];
}

export interface NxMod {
  downloads: number;
}

export interface Modpack {
  /** Its id on ModpackIndex. */
  id: number;
  name: string;
  summary: string;
  /** Where it is downloaded: its own pages on CurseForge and Modrinth, straight. */
  links: ModpackLink[];
  thumbnail: string | null;
  downloads: number;
  /** Empty when ModpackIndex was not asked, or did not answer. */
  authors: string[];
  /** Minecraft versions, oldest first; empty like `authors`. */
  versions: string[];
  updated: string | null;
}

export interface ModpackLink {
  platform: 'curseforge' | 'modrinth';
  url: string;
}

export type Loader = 'fabric' | 'quilt' | 'neoforge' | 'forge';

export const LOADERS: readonly Loader[] = ['fabric', 'quilt', 'neoforge', 'forge'];

export const LOADER_NAMES: Record<Loader, string> = {
  fabric: 'Fabric',
  quilt: 'Quilt',
  neoforge: 'NeoForge',
  forge: 'Forge',
};

/** `tested`: seen drawing in a world. `untested`: builds and starts, waiting for testers. */
export type TargetStatus = 'tested' | 'untested';

export interface TargetRow {
  /** The Stonecutter node without its loader suffix, e.g. `1.21.8` or `26.1.x`. */
  key: string;
  /** Every Minecraft release the jar covers. */
  releases: string[];
  label: string;
  java: number;
  /** The game version in the jar's file name: the last release. */
  fileVersion: string;
  loaders: Partial<Record<Loader, TargetStatus>>;
}

export interface Release {
  version: string;
  tag: string;
  title: string;
  url: string;
  date: string | null;
  /** Its files, by game version and loader. */
  jars: Jar[];
}

/** A build of develop for the testers: a GitHub pre-release `vX.Y.Z-dev.N`. */
export interface TestBuild {
  version: string;
  url: string;
  date: string | null;
  downloads: number;
  /** Its files, by game version and loader; empty for the older builds. */
  jars: Jar[];
  /** What it brings, from its notes; null for the older builds. */
  notes: ChangelogVersion | null;
}

/** The latest build of a pull request still open: a GitHub pre-release `vX.Y.Z-pr.<number>.<B>`. */
export interface PullBuild extends TestBuild {
  number: number;
  /** The pull request's title, without its `feat(compat):`. */
  title: string;
  /** The branch it was built on top of: `develop`, or `main` for a hotfix. */
  base: string | null;
  /** The mods its own changes under Compatibility name. */
  mods: string[];
}

export interface Jar {
  /** The game version the file names, `1.21.11` or `26.4`. */
  minecraft: string;
  loader: Loader;
  url: string;
  name: string;
}

export type Inline = { kind: 'text' | 'strong' | 'em' | 'code'; text: string };

export interface ChangeEntry {
  /** The bold title of an older entry, or the mod a Compatibility line is about. */
  subject: Inline[];
  body: Inline[];
  /** The pull requests or issues it ends with, `(#512, #514)`: 512, 514. */
  refs: number[];
}

export type ChangeSide = 'server' | 'client';

export interface ChangeGroup {
  title: string;
  /** Added, Changed, Fixed or Compatibility (the older New and Improved read as the first two). */
  kind: 'added' | 'changed' | 'fixed' | 'compat' | 'other';
  /** The `### Server` or `### Client` part it sits under; null in older versions. */
  side: ChangeSide | null;
  entries: ChangeEntry[];
}

export interface ChangelogVersion {
  version: string;
  date: string | null;
  /** The sentence under the version's title that says what it is about; empty when it has none. */
  summary: Inline[];
  groups: ChangeGroup[];
}

export type SourceState = 'live' | 'snapshot' | 'none';
