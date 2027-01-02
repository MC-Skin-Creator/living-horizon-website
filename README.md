# Living Horizon — website

The website of [Living Horizon](https://github.com/MC-Skin-Creator/living-horizon), the
Minecraft mod that gives life to the distance. Angular, fully static, deployed to GitHub Pages.

## Pages

| Path | What it shows |
|---|---|
| `/` | The landing page: what the mod does, download, and a short look at the rest |
| `/mods` | Compatible mods: what works, what has a known issue, what waits for a tester |
| `/modpacks` | Every modpack that ships the mod |
| `/changelog` | Every version of the changelog, each with its files to download |
| `/testing` | The builds for the testers: the next version, and single changes |
| `/support` | Donations and the other ways to help |

The home page keeps what convinces a player to install the mod, read top to bottom, each
section short: the table of game versions is folded. What grows with time and is looked up (mods, modpacks, versions) has a page of its
own, with a preview and a "see all" link on the home page. The pages are routes of the app
(`src/app/app.routes.ts`); `npm run build` gives each one an `index.html` of its own
(`scripts/pages.mts`) so that GitHub Pages serves `…/mods/` opened directly. A new page: a
route, its path in `NAMED` of `scripts/pages.mts`, its title and description under `pages`
of every dictionary (`pageMeta()` in its constructor), and a link in the nav or the footer.
A link to a section of the home page from any page is a `routerLink="/"` with a `fragment`.

**Languages**: each page has an address per language (`/mods/`, `/fr/mods/`), written by
`scripts/pages.mts` with its title, description and `hreflang` links, and listed in
`sitemap.xml`. The FAQ's pages (`faq/fr/frame-rate/`) read without any script. A new page of
the app goes in `NAMED` of `scripts/pages.mts`; the pages of far-terrain mods (`/voxy/`) and of
download platforms (`/download/modrinth/`) come from the lists of `src/app/pages/page-list.ts`.

**Short links**: `…/curseforge`, `/modrinth`, `/nexus`, `/github`, `/releases`, `/issues`,
`/report`, `/discord`, `/wiki`, `/license` open the mod's own pages. They are `SHORT_LINKS`
in `src/app/config/site.ts`; `scripts/pages.mts` writes a page for each that sends the
visitor straight on (search engines read it as a redirect and do not list it).

## Run it

Node 24 (Angular 22 needs 22.22.3+ or 24.15+).

```bash
npm ci
npm start            # http://localhost:4200
npm run build        # dist/living-horizon-website/browser, relative base href
npm run snapshot     # refresh public/data/snapshot.json
npm run settings     # refresh the texts of the settings drawn on the site
```

## Where the data comes from

Nothing about the project is hardcoded that a source can answer. `src/app/data/sources.ts`
lists them:

| Data | Source |
|---|---|
| Every version, its date and files, GitHub downloads | GitHub releases API (plain `vX.Y.Z` tags). The files are kept as the end of their names (`1.21.11-neoforge`): their addresses follow from the tag |
| Test builds | The same answer: the `vX.Y.Z-dev.N` and `vX.Y.Z-pr.<number>.<B>` pre-releases and their notes, and the open pull requests (GitHub API) |
| Changelog | `changelog/en.md` of the mod repository, or the visitor's language (`changelog/<lang>.md`, `pt_br` for `pt-BR`: the mod writes it in all 14) |
| Minecraft versions, loaders, tested / needs testers | `stonecutter.properties.toml` of the mod (`mod.release_type = "alpha"` = needs testers) |
| CurseForge downloads | CurseForge's API through api.curse.tools (no key needed; api.cfwidget.com stopped answering) |
| Modrinth downloads | Modrinth API (shows "Coming soon" when the project cannot be reached there) |
| Nexus Mods downloads | Nexus Mods GraphQL API (`api.nexusmods.com/v2/graphql`, no key) |
| Modpacks that ship the mod | ModpackIndex API (`/mod/<id>/modpacks`, then `/modpack/<id>` for the authors and game versions of the 30 most downloaded; its filtered search refuses browsers), credited in the footer |
| Compatible mods | The mod's README ("Compatibility" table) and its issues labelled `mod compatibility` (GitHub API); icons and CurseForge / Modrinth links from ModpackIndex, else Modrinth's search and CurseForge's search through api.curse.tools |

The page first shows `public/data/snapshot.json`, then asks every source from the browser
(cached 30 minutes in `localStorage`, GitHub allows 60 anonymous calls an hour). A source
that fails keeps the snapshot; with neither, each section shows a fallback.
The deploy workflow refreshes the snapshot before every build and once a day.

## Languages

The site speaks the 14 languages of the mod; the visitor picks one in the nav (the browser's
is the default, `?lang=de` forces one). Every text lives in `src/app/i18n/`: `en.ts` is the
source, and its shape is the type of the 13 other dictionaries, so a text missing in one of them
fails the build. **Any text added or changed goes into every language in the same change** (see
`CLAUDE.md`). Each language other than English is its own small chunk, loaded before the page
starts so it never shows English first.

## Editing

- **Sections**: each section of `src/app/sections/` opens with `<header lhHead>`
  (`src/app/shared/section-head.ts`): its eyebrow, title and highlighted end from the
  dictionary, and a sentence. Rich paragraphs (the FAQ's answers, the features' details) go
  through `<lh-rich>` (`src/app/shared/rich-text.ts`). Shared pieces of style (buttons, cards,
  the ✓ / ✗ / ? cells of the tables) are in `src/styles.scss`.
- Links, platform ids, fallbacks: `src/app/config/site.ts`. Texts: `src/app/i18n/`, in every
  language.
- **FAQ**: the questions of the mod's README, in `faq.questions` of every dictionary, grouped
  and ordered by `FAQ_GROUPS` in `src/app/sections/faq-groups.ts`. An answer is a list of paragraphs and
  lists made of pieces (`src/app/i18n/rich.ts`): text, bold text, code, a link of `LINKS`, or
  settings of the mod. When the mod's README FAQ changes, change it here too.
  Each question has an id, `#faq-` and its key in kebab case (`frameRate` →
  `/#faq-frame-rate`): opened, the page scrolls to the question and opens it. Its *Copy link*
  button, under the answer, gives the question's own page in the visitor's language,
  `faq/fr/frame-rate/`, which `scripts/pages.mts` writes for every question and language at
  build time: the answer as a page of its own, for search engines and link previews. The order of the
  questions is `FAQ_GROUPS` there.
- **Rare figures**: on some visits (`EGG_CHANCE`), an illustration hides one figure of the
  mod's own surprises far off: Herobrine on a ridge, a ghost, Bigfoot, a saucer
  (`eggs` of the scene in `src/app/scene/scenes.ts`). The page never
  names them, as the mod never does.
- **Players**: the people in the illustrations are skins made with
  [MC Skin Creator](https://mcskincreator.app/) (sources in `art/skins/`), exported there as
  avatars (transparent, 512 px): *Mascot* (animated GIF) for players standing in the
  landscape, *Drops* for riders and boaters. They are packed into `public/img/figures/` one
  pixel per pixel of the avatar, so they stay sharp: `skin-N-mascot.png` (the 8 frames side
  by side, 27×27 each, from 15 px blocks) and `skin-N-drops.png` (22×23, from 17 px blocks).
  Steve (`skin-steve-*`, from `art/skins/steve.png`) is the player of the nearest plane;
  the others take turns behind him. To add one, export both, pack them the same way, run
  `python3 scripts/figures.py` for the half-size versions the far planes use, and add it to
  `SKINS` in `src/app/scene/figures.ts`.
- **Mobs**: cows, sheep, pigs, chickens, horses, villagers, iron golems, bees, creepers,
  zombies and skeletons are built by `scripts/mobs.py` from the game itself: it reads each
  model out of the method that builds it in the client (by replaying its bytecode, through
  `javap`), poses it, and draws it one pixel per pixel of its texture, with the players'
  black outline. It writes `public/img/mobs/` and `src/app/scene/mob-sheets.ts`. Run it with
  the official 26.3 client jar (from Mojang's launcher metadata), a JDK, Pillow and NumPy:
  `python3 scripts/mobs.py client.jar`. The models and textures belong to Mojang Studios.
  On a layer marked `silhouettes` in `src/app/scene/scenes.ts` (the hero's far mountains),
  the mobs are drawn as walking shapes in the colour of the mountain, 45 % of the size they
  have on the nearer hills.
- **Icon**: `scripts/logo.py` draws the mod's icon from the same figures: Steve in front
  (his skin in `art/skins/steve.png`, its Mascot avatar packed in `art/logo/steve-mascot.png`),
  a creeper, the horizon, hills and mountains behind him, each with a figure and birds. Run
  it like `scripts/mobs.py`, with the client jar. It writes the site's icons and
  `art/logo/icon.png`, which the mod ships as `assets/livinghorizon/icon.png`.
- **Title and cover**: `public/img/brand/` holds the 3D titles (*Minecraft* above *Living
  Horizon* for the hero, *Living Horizon* alone for the footer) and the cover with the crowd
  of heads, from the [media kit](https://github.com/MC-Skin-Creator/media-kit)
  (`out/media-kit/living-horizon-media-kit/`: `living-horizon_ruban_mix-couchant.png` for the hero,
  `living-horizon_seul_ligne-3D_mix-couchant.png` for the footer), trimmed and saved as
  WebP. `public/img/og-cover.jpg` is that cover cut to 1200×629 for link previews.
- **Compatible mods**: nothing to edit here. The list is read from the mod repository on
  every visit (`compat` in `src/app/data/sources.ts`): the rows of the README's
  "Compatibility" table work (a row pointing to an open issue is a known issue), an open
  issue labelled `mod compatibility` titled "Compatibility: <mods>" waits for a tester, any
  other open one is a known issue (its title is the note), a closed completed one works. An
  issue whose body lists `**Mods:**` names several mods. A shader pack (its Modrinth or
  CurseForge page says so) gets a section of its own, after the mods that work: list one
  as a row of the README's table. Each mod's icon and its CurseForge
  and Modrinth pages come from ModpackIndex (`/api/v1/mods?name=`), else Modrinth's search
  and api.curse.tools. Notes stay in English, as GitHub has them; to change what the page says,
  change the README or the issue.
- **Files of a version**: `<lh-jar-picker>` (`src/app/shared/jar-picker.ts`) lets the visitor pick
  a game version and a loader, and downloads the jar. The changelog opens it under each version's
  download button, and the testing page shows it on each build. A version GitHub has no release or
  no jar for has no button.
- **Test builds**: nothing to edit here (`parseTestBuilds` and `parsePullBuilds` in
  `src/app/data/parsers.ts`). The general build is the latest `-dev.` pre-release, shown while its
  version is newer than the latest release. Under it, the latest `-pr.` pre-release of each pull
  request still open on GitHub, with its title, its own changes (the entries of its notes that end
  with its number) and the mods they name under Compatibility. Merged or closed, it goes. With
  neither, the page says so, and the nav, the footer and the home page no longer link to it.
- **Modpacks**: `src/app/sections/modpacks.ts` lists the modpacks ModpackIndex finds with the
  mod (`SITE.modpackIndexModId`), how many there are, the most downloaded first: three on the
  home page, all of them on `/modpacks`. The download section has a row for them next to the platforms, with how many
  there are but not their downloads: a pack installed from CurseForge already counts there. Each one's
  buttons go straight to its own CurseForge and Modrinth pages; ModpackIndex is only named in
  the footer's credits. Nothing to edit when a pack is added: it shows up once ModpackIndex
  lists it.
- **Features and servers**: the feature cards are in `src/app/sections/features.ts`, the
  multiplayer section and its table (what works in single player, on LAN, on a server with or
  without the mod) in `src/app/sections/servers.ts`, their texts under `features` and `servers`
  in the dictionaries. The mobs' card is `wide`: it takes the whole row, its clip beside its
  text. The four others are all of one size, set by the longest. Keep them in step with the mod's README, changelog and `docs/technical.md`.
- **Settings**: a setting of the mod is never named in a sentence, it is drawn as in the game's
  menu, and the visitor can move it and read its tooltip: `{ settings: ['mobMaxDistance'] }` at
  the end of a rich sentence, or `<lh-setting key="mobMaxDistance" />`
  (`src/app/shared/setting.ts`). Their ranges are in `src/app/config/settings.ts`, from the
  mod's `FarConfigScreen.java`. Their names, tooltips and values, in every language, are word
  for word those of the mod and of the game: `npm run settings` writes them to
  `src/app/i18n/settings/` from the mod's `lang/` files and Minecraft's. Never edit them by
  hand; run it when the mod changes one. To draw one more: a line in `SETTINGS`, then
  `npm run settings`.
  Their letters are `src/fonts/pixel.woff2`, built by `scripts/pixel-font.py` from two free
  fonts in the shape of the game's (`src/fonts/OFL.txt`); it covers the Latin and Cyrillic
  languages.
- **The diagram** of the concept section (`src/app/sections/concept.ts`): the same land without
  and with the mod. *Mob Render Distance* under it brings the far mobs in one by one.
- **Get involved**: `src/app/sections/help.ts`, three cards (test, contribute, Discord) under
  `help` in the dictionaries. The compatibility report it opens is prefilled by
  `src/app/shared/report.ts`, also linked from the versions table.
- **Logos**: `public/img/logos/` holds the logos of the far-terrain mods the compatibility
  section names (Distant Horizons, Voxy, Lodistance, Far View, Ecstatic, Bobby) and Iris, from
  their Modrinth or CurseForge pages, 96 px WebP; each card takes the colours of its mod's logo
  (`compatibility.scss`). A new one: its logo here, its link in `LINKS`, a card in `works` of
  `src/app/sections/compatibility.ts` and its sentence in `compatibility.cards` of every
  dictionary. The CurseForge, Modrinth and GitHub marks
  come from [Simple Icons](https://simpleicons.org/) in their brand colours, the Nexus Mods
  one from its site's icon; they mark the download platforms. All belong to their owners.
- **Before / after**: the slider's tabs are `SITE.screenshots`, each a pair of in-game
  screenshots with the same framing, mod off then on: `<id>-before.webp` and `<id>-after.webp`
  in `public/img/compare/`, the tab's title and sentence in `compare.shots` of every
  dictionary. The pictures are taken with the simulation distance shown on them
  (`simulationDistance` in `SETTINGS`).
- **Clips**: the in-game videos are in `public/media/`, and `<lh-clip clip="birds" />`
  (`src/app/shared/clip.ts`) shows one like a moving picture: silent, looping, playing only
  while it is on screen, with no player to see or click. A visitor who asked for less motion
  or less data gets the still instead, and no video is loaded. The mobs' card plays several in
  turn (`<lh-clip-reel>`), the others one each (`clips` in `src/app/sections/features.ts`).
  What each clip shows is in `clips` of every dictionary, by file name.

  To add or change one, put its master in a folder (`<clip>.mp4` in 1080p, and `<clip>.jpg`,
  its best moment without text) and run `python3 scripts/clips.py <folder> [clip...]`, with
  ffmpeg and gifsicle installed. The masters stay out of the repository.

### The clips on other platforms

Every clip is also there to be shown elsewhere, at an address that does not change:

    https://mc-skin-creator.github.io/living-horizon-website/media/<clip>.mp4
    https://mc-skin-creator.github.io/living-horizon-website/media/<clip>.gif
    https://mc-skin-creator.github.io/living-horizon-website/media/<clip>-animated.avif

- The **MP4** is the lightest and the sharpest, for Discord, social networks or another site.
- The **GIF** (5 MB at most) is a picture: it plays by itself where videos are not taken, such
  as Nexus Mods or a GitHub README.
- The **animated AVIF** (4 MB at most) is a picture too, as sharp as the MP4. Only the clips of the mod's CurseForge page have one (`ANIMATED` in `scripts/clips.py`), as
  CurseForge drops the videos of a description. Each also has a `-animated.webp`, made before:
  blurrier, kept for the pages that already show it.

In a CurseForge description (HTML source):

```html
<img src="https://mc-skin-creator.github.io/living-horizon-website/media/wild-horses-spyglass-animated.avif" alt="A wild horse, found with a spyglass 345 blocks away." width="800">
```

GitHub Pages allows about 100 GB a month for the whole site, some 50,000 views of this one.

| Clip | What it shows |
|---|---|
| `distance-comes-alive` | Mobs past your simulation distance, on the blocks rendered by Voxy or Distant Horizons |
| `distance-is-yours` | How far mobs are drawn, up to no limit |
| `village-1500-blocks` | A village, 1,500 blocks away |
| `pillager-patrol` | A pillager patrol, seen first |
| `wild-horses-spyglass` | A wild horse, found with a spyglass |
| `nether-ghasts`, `nether-piglins` | The Nether |
| `endermen-islands` | The End |
| `distant-players`, `offline-players` | Players far away, players who logged off |
| `birds` | Birds |
| `works-with` | Voxy, Distant Horizons and shader packs |
| `versus-valley`, `versus-village`, `versus-pillagers`, `versus-ghasts`, `versus-endermen`, `versus-offline-players`, `versus-birds` | The same view without and with the mod. Not on the site, which has the slider |

## Deploy

`.github/workflows/deploy.yml` builds every pull request and deploys `main` to GitHub
Pages. In the repository settings, set **Pages → Source** to **GitHub Actions** once.
