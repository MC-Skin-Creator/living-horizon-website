import {
  ChangeGroup,
  ChangeSide,
  ChangelogVersion,
  ChangeEntry,
  TestBuild,
  GhRelease,
  Inline,
  Jar,
  LOADERS,
  Loader,
  OpenPull,
  PullBuild,
  Release,
  TargetRow,
  TargetStatus,
} from './models';
import { BUILT_ON, isDevTag, isOfficialTag, jarPrefix, pullOfTag, splitRefs } from './sources';

/** Official releases, newest first: never a build for testing. */
export function parseReleases(releases: GhRelease[] | undefined): Release[] {
  if (!releases) return [];
  return releases
    .filter((r) => !r.draft && isOfficialTag(r.tag_name))
    .map((r) => ({
      version: r.tag_name.replace(/^v/i, ''),
      tag: r.tag_name,
      title: r.name ?? r.tag_name,
      url: r.html_url,
      date: r.published_at,
      jars: parseJars(r),
    }))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

/** A release's files. Their addresses follow from its page's and their names. */
function parseJars(r: GhRelease): Jar[] {
  const folder = r.html_url.replace('/releases/tag/', '/releases/download/');
  return (r.files ?? []).map((file) => {
    const [, minecraft, loader] = /^(.+?)(?:-(quilt|neoforge|forge))?$/.exec(file)!;
    const name = `${jarPrefix(r.tag_name)}${file}.jar`;
    return {
      minecraft,
      loader: (loader as Loader) ?? 'fabric',
      url: `${folder}/${encodeURIComponent(name)}`,
      name,
    };
  });
}

/**
 * A test build. Its notes open with what the page says itself, a warning or what it was built
 * on, then hold the next version's changelog in the mod's layout.
 */
function parseTestBuild(r: GhRelease): TestBuild {
  const version = r.tag_name.replace(/^v/i, '');
  const changes = r.body?.replace(/^A build of [\s\S]*?\n\s*\n/, '').replace(BUILT_ON, '');
  return {
    version,
    url: r.html_url,
    date: r.published_at,
    downloads: r.downloads ?? 0,
    jars: parseJars(r),
    notes: changes ? (parseChangelog(`## ${version}\n\n${changes}`)[0] ?? null) : null,
  };
}

const newestFirst = (a: TestBuild, b: TestBuild) => (b.date ?? '').localeCompare(a.date ?? '');

/**
 * The builds of develop published for the testers (`vX.Y.Z-dev.N` pre-releases), newest
 * first, with the files and notes of those the source kept them for. Only those of a version
 * that is not released yet: once 0.24.0 is out, its test builds have nothing left to try.
 */
export function parseTestBuilds(releases: GhRelease[] | undefined): TestBuild[] {
  if (!releases) return [];
  const latest = parseReleases(releases)[0]?.version;
  return releases
    .filter((r) => !r.draft && isDevTag(r.tag_name))
    .map(parseTestBuild)
    .filter((b) => !latest || compareVersions(b.version.split('-')[0], latest) > 0)
    .sort(newestFirst);
}

/**
 * The latest build of each pull request still open (`vX.Y.Z-pr.<number>.<B>` pre-releases),
 * newest first. Its notes hold its own changes only (`ownNotes` in sources.ts), after a line
 * that says what it was built on: "**title** (link), on top of `develop`."
 */
export function parsePullBuilds(
  releases: GhRelease[] | undefined,
  pulls: OpenPull[] | undefined,
): PullBuild[] {
  const latest = new Map<number, PullBuild>();
  for (const r of releases ?? []) {
    const number = pullOfTag(r.tag_name);
    const pull = pulls?.find((p) => p.number === number);
    if (r.draft || !number || !pull) continue;
    const build = parseTestBuild(r);
    const known = latest.get(number);
    if (known && newestFirst(build, known) >= 0) continue;
    const compat = build.notes?.groups.filter((g) => g.kind === 'compat') ?? [];
    const mods = compat.flatMap((g) => g.entries.map((e) => e.subject.map((s) => s.text).join('')));
    const title = pull.title.replace(/^\w+(?:\([^)]*\))?!?:\s*/, '');
    latest.set(number, {
      ...build,
      number,
      title: title.charAt(0).toUpperCase() + title.slice(1),
      base: BUILT_ON.exec(r.body ?? '')?.[1] ?? null,
      mods: [...new Set(mods.filter(Boolean))],
    });
  }
  return [...latest.values()].sort(newestFirst);
}

/** Downloads of every file attached to a GitHub release, development builds included. */
export function githubDownloads(releases: GhRelease[] | undefined): number | null {
  if (!releases?.length) return null;
  return releases.reduce((sum, r) => sum + (r.downloads ?? 0), 0);
}

/** Splits a version like `1.21.11` or `26.1.2` into numbers, for sorting. */
export function versionParts(v: string): number[] {
  return v.split(/[.-]/).map((p) => (/^\d+$/.test(p) ? Number(p) : 0));
}

export function compareVersions(a: string, b: string): number {
  const pa = versionParts(a);
  const pb = versionParts(b);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

/** The Java a game version runs on: 17 up to 1.20.4, 21 from 1.20.5, 25 on 26.x. */
export function javaFor(release: string): number {
  const [major, minor = 0, patch = 0] = versionParts(release);
  if (major >= 26) return 25;
  if (minor > 20 || (minor === 20 && patch >= 5)) return 21;
  return 17;
}

/**
 * Reads the Stonecutter targets of the mod: one table per game version and loader, named
 * `<version>`, `<version>-quilt`, `<version>-neoforge` or `<version>-forge`. A table marked
 * `mod.release_type = "alpha"` starts in the game but has not been seen drawing yet.
 */
export function parseTargets(toml: string | undefined): TargetRow[] {
  if (!toml) return [];
  const rows = new Map<string, TargetRow>();
  const tables = toml.split(/^\[\s*"([^"]+)"\s*\]\s*$/m);
  // split() with a capture group: [preamble, name1, body1, name2, body2, ...]
  for (let i = 1; i < tables.length; i += 2) {
    const node = tables[i];
    const body = tables[i + 1] ?? '';
    const match = /^(.+?)(?:-(quilt|neoforge|forge))?$/.exec(node);
    if (!match) continue;
    const key = match[1];
    const loader = (match[2] ?? 'fabric') as Loader;
    const releases = readArray(body, 'mod.mc_releases');
    if (!releases.length) continue;
    const status: TargetStatus = /^mod\.release_type\s*=\s*"alpha"/m.test(body)
      ? 'untested'
      : 'tested';
    let row = rows.get(key);
    if (!row) {
      const sorted = [...releases].sort(compareVersions);
      row = {
        key,
        releases: sorted,
        label: sorted.length > 1 ? `${sorted[0]} – ${sorted[sorted.length - 1]}` : sorted[0],
        java: javaFor(sorted[0]),
        fileVersion: sorted[sorted.length - 1],
        loaders: {},
      };
      rows.set(key, row);
    }
    row.loaders[loader] = status;
  }
  return [...rows.values()].sort((a, b) => compareVersions(b.fileVersion, a.fileVersion));
}

function readArray(body: string, key: string): string[] {
  const escaped = key.replace(/\./g, '\\.');
  const m = new RegExp(`^${escaped}\\s*=\\s*(\\[[^\\]]*\\])`, 'm').exec(body);
  if (!m) return [];
  try {
    const value = JSON.parse(m[1]);
    return Array.isArray(value) ? value.map(String) : [];
  } catch {
    return [];
  }
}

export function targetStats(rows: TargetRow[]) {
  let builds = 0;
  let untested = 0;
  for (const row of rows) {
    for (const loader of LOADERS) {
      const status = row.loaders[loader];
      if (!status) continue;
      builds++;
      if (status === 'untested') untested++;
    }
  }
  return { builds, untested, tested: builds - untested };
}

/** File name of a jar on the GitHub release, as the release workflow names it. */
export function jarName(version: string, row: TargetRow, loader: Loader): string {
  return `livinghorizon-${version}+mc${row.fileVersion}${loader === 'fabric' ? '' : '-' + loader}.jar`;
}

/**
 * Group and part headings of every language the changelog is written in, as the mod's
 * `changelog/languages.json` names them (`kinds` and `parts`).
 */
const GROUP_KINDS: Record<string, ChangeGroup['kind']> = {
  // The headings of today, `kinds` in the mod's languages.json: Added, Changed, Fixed, Compatibility.
  added: 'added',
  changed: 'changed',
  fixed: 'fixed',
  compatibility: 'compat',
  ajouts: 'added',
  changements: 'changed',
  corrections: 'fixed',
  compatibilité: 'compat',
  hinzugefügt: 'added',
  geändert: 'changed',
  behoben: 'fixed',
  kompatibilität: 'compat',
  añadido: 'added',
  cambios: 'changed',
  correcciones: 'fixed',
  compatibilidad: 'compat',
  aggiunte: 'added',
  modifiche: 'changed',
  correzioni: 'fixed',
  compatibilità: 'compat',
  adições: 'added',
  mudanças: 'changed',
  correções: 'fixed',
  compatibilidade: 'compat',
  dodano: 'added',
  zmiany: 'changed',
  poprawki: 'fixed',
  zgodność: 'compat',
  eklenenler: 'added',
  değişiklikler: 'changed',
  düzeltmeler: 'fixed',
  uyumluluk: 'compat',
  добавлено: 'added',
  изменено: 'changed',
  исправлено: 'fixed',
  совместимость: 'compat',
  додано: 'added',
  змінено: 'changed',
  виправлено: 'fixed',
  сумісність: 'compat',
  新增: 'added',
  变更: 'changed',
  修复: 'fixed',
  兼容性: 'compat',
  變更: 'changed',
  修正: 'fixed',
  相容性: 'compat',
  追加: 'added',
  変更: 'changed',
  互換性: 'compat',
  추가: 'added',
  변경: 'changed',
  수정: 'fixed',
  호환성: 'compat',
  // The headings of the changelog before December 2026: New, Improved, Fixed.
  new: 'added',
  improved: 'changed',
  nouveautés: 'added',
  améliorations: 'changed',
  neu: 'added',
  verbessert: 'changed',
  novedades: 'added',
  mejoras: 'changed',
  novità: 'added',
  miglioramenti: 'changed',
  novidades: 'added',
  melhorias: 'changed',
  nowości: 'added',
  ulepszenia: 'changed',
  yenilikler: 'added',
  i̇yileştirmeler: 'changed',
  новое: 'added',
  улучшения: 'changed',
  исправления: 'fixed',
  нове: 'added',
  покращення: 'changed',
  виправлення: 'fixed',
  新内容: 'added',
  改进: 'changed',
  新內容: 'added',
  改進: 'changed',
  新機能: 'added',
  改善: 'changed',
  '새로운 기능': 'added',
  개선: 'changed',
};

const SIDES: Record<string, ChangeSide> = {
  server: 'server',
  client: 'client',
  serveur: 'server',
  servidor: 'server',
  cliente: 'client',
  serwer: 'server',
  klient: 'client',
  sunucu: 'server',
  i̇stemci: 'client',
  сервер: 'server',
  клиент: 'client',
  клієнт: 'client',
  服务器: 'server',
  客户端: 'client',
  伺服器: 'server',
  用戶端: 'client',
  サーバー: 'server',
  クライアント: 'client',
  서버: 'server',
  클라이언트: 'client',
};

/** `## Unreleased`, `## Prochaine version`…: a heading that is not a version number. */
export function isUpcoming(v: ChangelogVersion): boolean {
  return !/^v?\d/i.test(v.version);
}

/**
 * Reads `changelog/<lang>.md`: `## 0.5.0 — 2026-10-13` sections (and `## Unreleased`), each
 * with an optional summary sentence, then `### Server` and `### Client` parts holding
 * `#### Added`, `#### Changed`, `#### Fixed` and `#### Compatibility` groups of bullets:
 * `- Fixed ... (#512)`, `- **Mod**: Fixed ... (#514)`, or `- **Subject** — text` in the
 * changelog before December 2026. Older versions have the groups straight under the
 * version, as `### Added`… A group named twice in a part is merged.
 */
export function parseChangelog(md: string | undefined): ChangelogVersion[] {
  if (!md) return [];
  const versions: ChangelogVersion[] = [];
  let current: ChangelogVersion | null = null;
  let side: ChangeSide | null = null;
  let group: ChangeGroup | null = null;
  let bullet: string | null = null;

  const flush = () => {
    if (bullet !== null && group) group.entries.push(parseEntry(bullet));
    bullet = null;
  };

  const openGroup = (title: string) => {
    const kind = GROUP_KINDS[title.toLowerCase()] ?? 'other';
    const same = current!.groups.find(
      (g) => g.side === side && g.title.toLowerCase() === title.toLowerCase(),
    );
    group = same ?? { title, kind, side, entries: [] };
    if (!same) current!.groups.push(group);
  };

  for (const line of md.split(/\r?\n/)) {
    const heading = /^(#{2,4})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      flush();
      const level = heading[1].length;
      const title = heading[2];
      if (level === 2) {
        const [name, date] = title.split(/\s+[—–-]\s+/);
        current = { version: name.trim(), date: date?.trim() ?? null, summary: [], groups: [] };
        versions.push(current);
        side = null;
        group = null;
      } else if (!current) {
        continue;
      } else if (level === 3 && SIDES[title.toLowerCase()]) {
        side = SIDES[title.toLowerCase()];
        group = null;
      } else {
        // `### New` in older versions, `#### New` under a part.
        if (level === 3) side = null;
        openGroup(title);
      }
      continue;
    }
    if (!group) {
      // A paragraph right under the version's title: its summary.
      if (current && side === null && line.trim() && !/^\s*[-*]\s/.test(line)) {
        current.summary.push(...parseInline((current.summary.length ? ' ' : '') + line.trim()));
      }
      continue;
    }
    const item = /^\s*[-*]\s+(.*)$/.exec(line);
    if (item) {
      flush();
      bullet = item[1];
    } else if (bullet !== null && line.trim()) {
      bullet += ' ' + line.trim();
    } else {
      flush();
    }
  }
  flush();
  for (const v of versions) v.groups = v.groups.filter((g) => g.entries.length);
  return versions.filter((v) => v.groups.length);
}

function parseEntry(line: string): ChangeEntry {
  const { text, refs } = splitRefs(line);
  // `**Title** — text` before December 2026; `**Mod**: text` on a Compatibility line.
  const m = /^\*\*(.+?)\*\*\s*(?:[—–-]|:)\s*(.*)$/.exec(text);
  if (m) return { subject: parseInline(m[1]), body: parseInline(m[2]), refs };
  return { subject: [], body: parseInline(text), refs };
}

/** Bold, italic and code spans; links keep their text. Never produces HTML. */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const clean = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|_([^_]+)_|`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) {
    if (m.index > last) out.push({ kind: 'text', text: clean.slice(last, m.index) });
    if (m[2]) out.push({ kind: 'strong', text: m[2] });
    else if (m[3] ?? m[4]) out.push({ kind: 'em', text: (m[3] ?? m[4])! });
    else out.push({ kind: 'code', text: m[5] });
    last = m.index + m[0].length;
  }
  if (last < clean.length) out.push({ kind: 'text', text: clean.slice(last) });
  return out;
}
