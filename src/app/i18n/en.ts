import type { SettingTexts } from '../config/settings';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/en.json';

const p = plural('en');

/**
 * Every text of the site, in English: the source the other languages translate. Its shape
 * is the type of every other dictionary, so a text added here and missing in one of them
 * fails the build.
 *
 * - `{ before, …, after }` objects are a sentence around a link, a logo or a highlighted
 *   word: each language orders its own sentence around them, and may leave a part empty.
 * - Functions fill in numbers and names; plurals go through `plural()`.
 * - Names of the mod's settings are the mod's own words (its `lang/` files), names of the
 *   game's the game's.
 */
export const en = {
  meta: {
    title: 'Living Horizon – Unlimited mob render distance for Minecraft',
    description:
      'Living Horizon is a Minecraft mod for unlimited mob render distance: all mobs and players rendered at any distance, in an optimized way, beyond your render and simulation distance. Works with Voxy and Distant Horizons, in single player and on servers. For Fabric, Quilt, NeoForge and Forge. Now in beta.',
  },

  language: {
    label: 'Language',
  },

  common: {
    download: 'Download',
    becomeTester: 'Become a tester',
    needsTesters: 'Needs testers',
    tested: 'Tested',
    seenWorking: 'Seen working in a world',
    new: 'New',
    beta: 'Beta',
    changelog: 'Changelog',
    logo: (name: string) => `${name} logo`,
  },

  nav: {
    label: 'Main',
    tag: 'beta',
    menu: 'Menu',
    features: 'Features',
    mods: 'Mods',
    modpacks: 'Modpacks',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Testing',
    support: 'Support',
    download: (version: string) => `Download v${version}`,
  },

  pages: {
    download: {
      title: 'Download',
      description:
        'Download Living Horizon for Fabric, Quilt, NeoForge or Forge: pick your Minecraft version and get the file.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'See mobs and players on the blocks rendered by Voxy, beyond your simulation distance, with the Living Horizon mod for Minecraft.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'See mobs and players on the blocks rendered by Distant Horizons, beyond your simulation distance, with the Living Horizon mod for Minecraft.',
    },
    mods: {
      title: 'Compatible mods',
      description:
        'The Minecraft mods that work with Living Horizon, those with a known issue, and those nobody has tested yet: distant blocks, shaders, performance and new mobs.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'The Minecraft modpacks that include Living Horizon, with their download links on CurseForge and Modrinth.',
    },
    changelog: {
      title: 'Changelog',
      description: 'Every version of Living Horizon and what changed in it.',
    },
    testing: {
      title: 'Test builds',
      description:
        'Test builds of Living Horizon: the next version before its release, and versions that add a single change, such as support for another mod.',
    },
    support: {
      title: 'Support the project',
      description:
        'Ways to help Living Horizon: donate, star it on GitHub, test it on your setup, contribute or talk about it.',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Mobs and players drawn on the blocks rendered by Farfield, without shaders.',
    platform: {
      title: (n: string) => `Download on ${n}`,
      text: (n: string) =>
        `Living Horizon is on ${n}. Pick your Minecraft version and loader there.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Mod compatibility',
        title: 'Mobs and players',
        accent: 'on the blocks rendered by Voxy.',
        text: 'Living Horizon renders mobs and players beyond your simulation distance, on the blocks rendered by Voxy.',
        lines: [
          'Shader packs included.',
          'Works in single player and on servers.',
          'On a server without the mod, Voxy lets your game show guessed mobs. They may differ, or be gone, once you get there.',
          'The more mobs you render, the more FPS it costs.',
          'Voxy is optional: Living Horizon also works without it.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Mod compatibility',
        title: 'Mobs and players',
        accent: 'on the blocks rendered by Distant Horizons.',
        text: 'Living Horizon renders mobs and players beyond your simulation distance, on the blocks rendered by Distant Horizons.',
        lines: [
          'Distant Horizons 2.3 and later.',
          'Works in single player and on servers.',
          'On a server without the mod, Distant Horizons lets your game show guessed mobs. They may differ, or be gone, once you get there.',
          'The more mobs you render, the more FPS it costs.',
          'Distant Horizons is optional: Living Horizon also works without it.',
        ],
      },
    },
  },

  hero: {
    scene:
      'Illustration: hills at dusk, with villagers, animals, riders and other players far away, and geese in the sky.',
    news: 'Now works with Lodistance, Far View and Ecstatic',
    tagline: 'Unlimited',
    taglineAccent: 'mob render distance.',
    /** Around the name of a far-terrain mod and its logo (Voxy, Distant Horizons…, in turn). */
    lede: 'All mobs and all players can now be rendered at any distance, in an optimized way, beyond your render and simulation distance.',
    works: { before: 'Works with', after: ',', more: 'including on the blocks it renders.' },
    facts: 'Project at a glance',
    latest: 'Latest',
    updated: 'Updated',
    downloads: 'Downloads',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    /** The hero's buttons, after Download: the GitHub repository and the changelog page. */
    whatsNew: "What's new",
    /** Beside the facts: the platforms the mod can be downloaded from. */
    platforms: 'Available on',
  },

  concept: {
    eyebrow: 'What it does',
    title: 'Break the entity render distance limit.',
    accent: 'Mobs and players as far as you want.',
    text: 'Living Horizon renders entities beyond the simulation distance of the game, in an optimized way.',
    note: {
      mark: 'This is not extra simulation.',
      text: 'Distant mobs are copies of the real mobs: no AI, simple animations, and simplified images far away.',
    },
    diagram:
      'Diagram: without Living Horizon, you only see mobs within your simulation distance, and the far terrain is empty. With it, you see mobs, players and birds all over the far terrain.',
    you: 'You',
    simulationDistance: 'Simulation distance',
    farTerrain: 'Far terrain ·',
    /** `mark` is highlighted. */
    without: { before: '', mark: 'Without', after: 'Living Horizon' },
    with: { before: '', mark: 'With', after: 'Living Horizon' },
    empty: 'empty',
  },

  features: {
    eyebrow: 'Features',
    title: 'Entities rendered',
    accent: 'past your render distance.',
    text: 'Mobs, players and even birds can be rendered in your world, in an optimized way.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      {
        value: '∞',
        label: 'mob render distance: it only depends on how powerful your computer is',
      },
      { value: '6', label: 'mods like Voxy and Distant Horizons supported' },
      { value: '0', label: 'changes to your world' },
      { value: '14', label: 'languages' },
    ],
    near: 'Up close: the mob in 3D',
    far: 'Far away: a simplified image',
    /** Each card: its title, short lines as the changelog writes them, and where it works. */
    items: {
      mobs: {
        title: 'Distant mobs',
        lines: bullets([
          [
            "All mobs are rendered beyond your simulation distance, other mods' mobs included. It is unlimited: how far you can go depends on how powerful your computer is.",
            { settings: ['mobMaxDistance'] },
          ],
          [
            'Distant mobs are fake mobs: copies of the real ones, not simulated. Each shows where your game or the server last simulated or loaded the real mob, which takes its place when you come near.',
          ],
          [
            'Also works on the blocks rendered by Voxy, Distant Horizons and similar mods (see ',
            { link: 'compatibilitySection', text: 'Compatibility' },
            ').',
          ],
          [
            'Chunks nobody has explored have mobs too, guessed from the seed. They may differ, or be gone, once you get there.',
          ],
          [
            { strong: 'Only visual' },
            ': mob farms, spawning and the mob cap do not change. ',
            { link: 'faqSimulated', text: 'Are distant mobs simulated?' },
          ],
        ]),
        where: 'In single player and on any server.',
      },
      players: {
        title: 'Distant players',
        lines: bullets([
          ['Players are rendered at any distance.'],
          [
            'The server owner chooses what is shared: how far, with teammates only, and which players and dimensions stay hidden (see the ',
            { link: 'serverSettings', text: 'server settings' },
            ').',
          ],
          ['Players in spectator mode and invisible players are never rendered.'],
          ['Players without the mod can still join the server.'],
        ]),
        where: 'On LAN, and on servers with the mod.',
      },
      offline: {
        title: 'Offline players',
        lines: bullets([
          [
            'Players who log off stay in your world and wander around until the real player comes back.',
          ],
          ['They have all kinds of behaviours, for you to discover.'],
          [
            { strong: 'Only visual' },
            ': they are simulated in your game only, and mobs ignore them.',
          ],
        ]),
        where: 'In single player and on any server.',
      },
      birds: {
        title: 'Birds',
        lines: bullets([
          ['Adds birds to the sky: flocks, geese, birds of prey, gulls, ducks, and bats at night.'],
          ['You choose how far they fly, and which ones show.', { settings: ['birdMaxDistance'] }],
          [
            { strong: 'Only visual' },
            ': nobody else sees them, and nothing is added to your world.',
          ],
        ]),
        where: 'In single player and on any server.',
      },
      light: {
        title: 'Optimized rendering',
        lines: bullets([
          [
            'Far away, mobs, players, vehicles and birds are rendered as simplified images instead of 3D models. They cost much less, so you can see many more.',
          ],
          [
            'Distant mobs have no AI, only simple animations: you can lower your simulation distance and still see mobs far away.',
          ],
          [
            'The more mobs you render, the more FPS it costs. A preset sets everything at once.',
            { settings: ['preset'] },
          ],
        ]),
        where: 'Everything runs in your game. The server only shares positions.',
      },
    },
  },

  compare: {
    title: 'Before / after',
    tabs: 'Scenes',
    /** The pairs of `SITE.screenshots`, by id: a tab's name, and what the picture shows. */
    shots: {
      valley: { title: 'Valley', text: 'Sheep, cows and pigs across the whole valley.' },
      village: {
        title: 'Village',
        text: 'A village 1,500 blocks away, with its villagers and their iron golem.',
      },
      pillagers: { title: 'Pillagers', text: 'A pillager patrol, 250 blocks away.' },
      ghasts: {
        title: 'The Nether',
        text: 'Ghasts over the lava, beyond the simulation distance.',
      },
      endermen: { title: 'The End', text: 'Endermen on an island of the End.' },
      'offline-players': {
        title: 'Offline players',
        text: 'A camp whose players logged off: they still show where they left.',
      },
      birds: { title: 'Birds', text: 'Flocks of birds in the sky.' },
    },
    shotWithout: (text: string) => `In-game screenshot without Living Horizon. ${text}`,
    shotWith: (text: string) => `In-game screenshot with Living Horizon. ${text}`,
    badgeWithout: 'Without the mod',
    badgeWith: 'With Living Horizon',
    slider: 'Move to compare the view without and with Living Horizon',
  },

  /** The clips of `public/media/`, by file name: what each one shows. */
  clips: {
    'distance-comes-alive':
      'Mobs past your simulation distance, on the blocks rendered by Voxy or Distant Horizons.',
    'village-1500-blocks': 'A village and its villagers, 1,500 blocks away.',
    'pillager-patrol': 'See a pillager patrol before it sees you.',
    'wild-horses-spyglass': 'A wild horse, found with a spyglass 345 blocks away.',
    'distance-is-yours': 'You choose the mob render distance: 3,000 blocks, more, or no limit.',
    'nether-ghasts': 'Ghasts in the Nether, beyond the simulation distance.',
    'nether-piglins': 'Piglins on the other side of the lava.',
    'endermen-islands':
      'Endermen on the far islands of the End: a guess, not where they really are.',
    'distant-players': 'Your friends rendered at any distance, if the server has the mod too.',
    'offline-players': 'Players who logged off stay where they left: they walk, sit and sleep.',
    birds: 'Flocks of birds in the sky.',
    'works-with': 'Works with Voxy, Distant Horizons and shader packs.',
  },

  servers: {
    eyebrow: 'Multiplayer',
    title: 'Install it on your server',
    accent: 'to see players at any distance.',
    text: 'Put the same file on the server. It then shares every player, the mobs around them and the offline players with everyone who has the mod.',
    cover: 'The Living Horizon title in front of a crowd of player and mob heads.',
    matrixTitle: 'What works, depending on where you play',
    matrixText:
      'Everything works in single player. On a server, some features need the mod on the server.',
    matrixLabel: 'Features by place of play',
    feature: 'Feature',
    places: ['Single player', 'LAN world', 'Server with the mod', 'Server without the mod'],
    rows: {
      mobs: 'Distant mobs',
      players: 'Players at any distance',
      offline: 'Players who logged off',
      unexplored: 'Mobs guessed from the seed',
      birds: 'Birds',
    },
    /** Cells of the table that say more than yes or no. */
    cells: {
      mobsMet: 'Only the mobs you met',
      offlineEven: 'Even those who left before you joined',
      offlineSeen: 'Only those you saw leave',
    },
    yes: 'Yes',
    no: 'No',
    noOthers: 'No other players',
    notApplicable: 'Not applicable',
    notes: {
      install: {
        title: "Drop the jar in the server's mods folder",
        text: 'The same file as for your game, plus the Fabric API on Fabric and Quilt. Nothing to set up.',
      },
      lan: {
        title: 'LAN: nothing to install',
        text: "A world opened to LAN shares everything through the host's game.",
      },
      join: {
        title: 'Anyone can join',
        text: 'Players without the mod can still join. The mod sends them nothing.',
      },
      tell: {
        title: 'Tell your players',
        text: "The server shares every player's position with the players who have the mod.",
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Works with',
    accent: 'Voxy, Distant Horizons and more.',
    text: "You see mobs and players on the blocks rendered by the mods below, with nothing to set up. Without one, you see them on the game's own blocks, out to your render distance.",
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'Mobs and players drawn on the blocks rendered by Distant Horizons. Version 2.3 and later.',
      },
      voxy: {
        text: 'Mobs and players drawn on the blocks rendered by Voxy, shader packs included.',
      },
      lodistance: {
        text: 'Mobs and players drawn on the blocks rendered by Lodistance. Fabric, Minecraft 26.3, with OpenGL and without shaders.',
      },
      farView: {
        text: 'Mobs drawn on the blocks rendered by Far View. Forge and NeoForge, Minecraft 1.20.1 to 1.21.4.',
      },
      ecstatic: {
        text: 'Mobs drawn on the blocks rendered by Ecstatic. NeoForge, Minecraft 1.21.1, single player, without shaders.',
      },
      bobby: { text: "Mobs and players on the blocks it keeps past the server's view distance." },
      iris: { text: 'Shader packs work, such as Photon and Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'No other mod needed: lower your simulation distance and still see mobs and players out to your render distance.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'And your other mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod listed: shaders, performance, new mobs. See what works and what nobody has tested yet.',
          other:
            '{n} mods listed: shaders, performance, new mobs. See what works and what nobody has tested yet.',
        }),
      link: 'See compatible mods',
    },
    /** A card under the mods: an issue, ready to fill in, asking for a far-terrain mod's support. */
    request: {
      title: 'Want another mod like these supported?',
      text: 'Tell us which mod and which game version you play, in a GitHub issue ready to fill in.',
      link: 'Ask for it',
    },
    matrixTitle: 'Minecraft versions and loaders',
    matrixText: 'One jar per game version and loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Tried one? Report it',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} file, for Minecraft ${range}.`,
        other: `{n} files, for Minecraft ${range}.`,
      }),
    keyUntested: 'Starts, needs testers',
    table: 'Compatibility table',
    untested: 'The game starts with it, but nobody has told us yet if it works in a world',
    noBuild: 'No file for this version',
    notAvailable: 'Not available',
    fallback: (range: string) =>
      `Minecraft ${range} on Fabric, Quilt, NeoForge (1.20.6 and later) and Forge.`,
    fullTable: 'Full table on GitHub',
    loaders: {
      fabric: 'With the Fabric API. Mod Menu optional.',
      quilt: 'With the Fabric API (QFAPI).',
      neoforge: 'From Minecraft 1.20.6, nothing else needed.',
      forge: 'Nothing else needed.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: 'Get involved',
    title: 'The mod is in beta:',
    accent: 'help test it.',
    test: {
      title: 'Test it on your setup',
      text: 'Tell us how it runs on your game version, loader and mods, good or bad: every report helps.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} file still waits for a first tester',
          other: '{n} files still wait for a first tester',
        }),
      report: 'Send a report',
      /** The link to the testing page. */
      builds: 'Get the test build',
    },
    code: {
      title: 'Contribute',
      text: 'Send your code, fixes and translations as pull requests on GitHub. AI is welcome, as long as you read, understand and test what it writes.',
      guide: 'Contributing guide',
    },
    discord: {
      title: 'Join the Discord',
      text: 'Ask a question, get help and follow the news.',
      join: 'Join the Discord',
    },
  },

  changelog: {
    eyebrow: 'Latest updates',
    title: 'See what changed',
    accent: 'in each version.',
    text: "The mod's changelog, as on GitHub.",
    /** Shown instead of `text` in a language the changelog is not written in. */
    textEnglish: "The mod's changelog, as on GitHub, in English.",
    latest: 'Latest',
    release: 'Release page',
    sides: { server: 'Server', client: 'Client' },
    kinds: { added: 'Added', changed: 'Changed', fixed: 'Fixed', compat: 'Compatibility' },
    more: (n: number) => p(n, { one: 'Show {n} more change', other: 'Show {n} more changes' }),
    failed: "The changelog couldn't be loaded right now. It's always on GitHub.",
    full: 'View full changelog on GitHub',
    releases: 'All releases',
    /** The link to the changelog page, on the home page. */
    every: 'See every version',
  },

  /**
   * The questions of the mod's README. An answer is a list of blocks (`rich.ts`): pieces of
   * text, `em` for a setting's name, `code`, and links to `SITE.links`.
   */
  faq: {
    eyebrow: 'FAQ',
    title: 'The questions',
    accent: 'players ask the most.',
    text: 'Another question? Ask on the Discord.',
    groups: {
      how: 'How it works',
      compatibility: 'Compatibility',
      performance: 'Performance and settings',
      multiplayer: 'Multiplayer',
      downloads: 'Downloads and license',
      ai: 'AI',
    },
    questions: questions({
      simulated: {
        q: 'Are distant mobs simulated?',
        a: [
          [
            'No, and it is on purpose: that is what makes the mod optimized. Minecraft stops simulating entities past a certain distance, the simulation distance. Living Horizon goes beyond that distance, but it does not simulate: it renders copies of the mobs, which imitate what could happen there.',
          ],
          [
            'The mod does not change your simulation distance. Mob farms, spawning and the mob cap do not change either.',
          ],
        ],
      },
      visual: {
        q: 'Is it only visual? Does it break mob farms?',
        a: [
          [
            { strong: 'Only visual' },
            ': distant mobs have no AI, and you cannot hit them. Mob farms, spawning and the mob cap do not change.',
          ],
        ],
      },
      real: {
        q: 'Are the distant mobs real, or placed at random?',
        a: [
          [
            'They are copies of real mobs, where your game or the server last simulated or loaded them. One that died or despawned since can still show until you come near it. In land nobody has explored, the mobs are guessed from the seed: they may differ, or be gone, once you get there.',
          ],
        ],
      },
      simulation: {
        q: 'How is it different from a higher simulation or entity distance?',
        a: [
          [
            'A higher simulation distance makes the server run more real mobs, which costs a lot, and it still only sends them so far. Living Horizon runs no real mob: it renders copies, with simple animations, then as simplified images far away.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: 'How far does it show mobs and players?',
        a: [
          [
            'As far as you want. It is unlimited, and depends on how powerful your computer is.',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            'A mob only shows once your game or the server has simulated or loaded it, or as a guess in land nobody has explored.',
          ],
        ],
      },
      mods: {
        q: 'Does it work with my mod?',
        a: [
          [
            'Most likely. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris and shader packs work with it (see ',
            { link: 'compatibilitySection', text: 'Compatibility' },
            '). Living Horizon only adds its distant mobs, players and birds: it does not change how other mods show the world. Mods not tested yet are listed under the ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' label on GitHub. If something breaks, open an ',
            { link: 'issues', text: 'issue' },
            " with the mod's name and version.",
          ],
        ],
      },
      modMobs: {
        q: 'Do mobs from other mods show far away?',
        a: [
          [
            'Yes, unless their mod makes them in a way too different from Minecraft. If one does not show, ask for support for its mod in an ',
            { link: 'issues', text: 'issue' },
            ' or on the ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: 'Do I need Voxy, Distant Horizons, Lodistance or Ecstatic?',
        a: [
          [
            "No. Without them, you see distant mobs and players on the game's own blocks, out to your render distance. With one of them, you also see them on the blocks it renders.",
          ],
        ],
      },
      frameRate: {
        q: 'Will it lower my frame rate?',
        a: [
          [
            'A little: drawing more mobs costs frames. If your game slows down, keep the simplified images on and pick a lower preset.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'With no limit on both of these settings, the game can crash.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: 'Can I choose what is shown?',
        a: [
          [
            'Yes. Each part can be turned on or off.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['You can also choose mob by mob.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: 'Does it change my world or load chunks?',
        a: [
          [
            'No. It changes nothing in your world and loads no chunk. It keeps what it remembers in files of its own: in the ',
            { code: 'config' },
            ' folder, and in ',
            { code: 'livinghorizon-positions.dat' },
            ' in the world folder for what the server shares. Removing the mod leaves your world as it was.',
          ],
          ['On a server, the mod only sends positions to the players who have it.'],
        ],
      },
      server: {
        q: 'Does the server need the mod?',
        a: [
          [
            'No: almost everything works in single player, and you can join any server with it. But to see the other players from afar, the server needs the mod too. It then also shares more mobs and players who logged off. See ',
            { link: 'serversSection', text: 'Multiplayer' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Does it work on Paper or Spigot servers?',
        a: [
          [
            'You can play on them with the mod, as on any server without it. But the mod itself only goes on Fabric, Quilt, NeoForge and Forge servers, so a Paper or Spigot server shares nothing. A plugin for Paper is discussed in ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'I see no distant mobs or players. Why?',
        a: [
          {
            list: [
              [
                'To see distant players, the server needs the mod too. Its owner may also limit who is shared (see the ',
                { link: 'serverSettings', text: 'server settings' },
                ').',
              ],
              [
                'On a server without the mod, you only see the mobs you met. With Voxy or Distant Horizons, you also see guessed ones.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Can it be used to cheat? Is it allowed on servers?',
        a: [
          [
            'It only shows other players where the server allows it. Distant players only show on a server that has the mod, and its owner chooses what it shares: how far, with teammates only, and which players and dimensions stay hidden. ',
            { code: '"sharePlayers": false' },
            ' turns it off (see the ',
            { link: 'serverSettings', text: 'server settings' },
            '). Invisible players and players in spectator mode are never shared. Sneaking players are, for now (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'On other servers, you only see what your own game saw. The mod sends nothing to the server. Each server has its own rules about mods, though: ask its staff.',
          ],
        ],
      },
      bedrock: {
        q: 'Is there a Bedrock version?',
        a: [['No. Living Horizon is a mod for Minecraft Java Edition.']],
      },
      version: {
        q: 'My game version is not supported. Will it be?',
        a: [
          [
            'Say on the ',
            { link: 'discord', text: 'Discord' },
            ' which version and loader you play. It helps choose what comes next.',
          ],
        ],
      },
      modpack: {
        q: 'Can I put it in a modpack?',
        a: [['Yes. Use the official file and credit it.']],
      },
      abandoned: {
        q: 'What if the project is abandoned?',
        a: [
          [
            'The license plans for it. Once the project is declared abandoned (its repository archived, or its README saying so), its license turns into the GPL: anyone may carry the project on, with credit. See section 5 of the ',
            { link: 'license', text: 'license' },
            '.',
          ],
        ],
      },
      ai: {
        q: 'Was it made with AI?',
        a: [
          [
            'Yes, on purpose. Living Horizon is first of all a playground for me, where I build my skills in orchestrating AI. AI is now part of how software is made, and one day it will run locally for everyone: we need to get ready for it, and I chose to do it with this project. I also made it because this mod did not exist and I needed it.',
          ],
          [
            'AI writes much of the code. I decide how the mod works, test every change in the game and fix what goes wrong. I know how it works: its techniques, such as impostors, LODs and ready-made animations, are common in game development, my job. Without AI, this project could not exist: it runs on four loaders and about fifteen Minecraft versions, alongside many other mods, and every version brings a lot to adapt and fix.',
          ],
          [
            "What this project taught me most is automation: what can be automated, how to organise the project, what AI can and cannot do. I understand everything that has been set up, and I keep challenging its structure. Asking AI to do everything does not work: you need to know the craft and guide it. A project like this is not within everyone's reach, not yet. It still takes me time: tests, reading, understanding what the automations do, a lot of thinking.",
          ],
          [
            'I understand that this can put you off. But software development as it used to be is over. I was a modder myself on Call of Duty: Black Ops III, starting in 2017: my mods were downloaded over a million times on the Steam Workshop (see my ',
            { link: 'portfolio', text: 'portfolio' },
            '). Sadly, you have to keep up with progress.',
          ],
        ],
      },
      modrinth: {
        q: 'Is it on Modrinth?',
        a: [
          [
            'Yes, on ',
            { link: 'modrinth', text: 'its Modrinth page' },
            ". Modrinth had rejected the project, and it is now back, but unlisted: it does not show in Modrinth's search, you need the link. ",
            { link: 'modrinthRules', text: "Modrinth's rules" },
            ' do not allow a project made mainly with AI to be public.',
          ],
          [
            'The same files are on ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' and the ',
            { link: 'releases', text: 'GitHub releases page' },
            '.',
          ],
          [
            'Unlisted does not mean unsafe. The code is public in its ',
            { link: 'github', text: 'GitHub repository' },
            ', GitHub builds every release from it with public build logs, and the mod has no code of its own that connects to the internet.',
          ],
        ],
      },
    }),
    ask: 'Ask on Discord',
    /** Under an open answer: copies the link that opens this question. */
    copyLink: 'Copy link',
    copied: 'Link copied',
    issue: 'Open an issue',
  },

  download: {
    eyebrow: 'Download',
    title: 'Get',
    accent: 'Living Horizon',
    /** Around the `mods` folder's name. */
    text: {
      before: 'It is free. Pick your game version and loader, then put the file in your',
      after: 'folder.',
    },
    latest: 'Latest release',
    version: 'Minecraft version',
    loader: 'Loader',
    /** Around the link to the Fabric API. */
    needs: { before: '· needs the', after: '' },
    untested: 'The game starts with this file, but nobody has told us yet if it works in a world',
    jar: 'Download the jar',
    allFiles: 'All files on GitHub',
    releasePage: 'Get it from the release page',
    sameJar: 'The same jar goes on your server',
    pick: 'Pick your file on the release page or on CurseForge.',
    total: 'Downloads, all platforms',
    count: (n: number) => p(n, { one: '{n} download', other: '{n} downloads' }),
    noCount: 'Download count not available',
    soon: 'Coming soon',
    checking: 'Checking…',
    everyFile: 'every file',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { one: '{n} modpack', other: '{n} modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Modpacks',
    accent: 'with Living Horizon.',
    text: 'Made one with it? It will show up here on its own.',
    by: (authors: string) => `by ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Download on ${platform}`,
    none: 'No modpack includes Living Horizon yet. Yours could be the first.',
    loading: 'Loading the modpacks…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { one: 'See the modpacks page', other: 'See all {n} modpacks' }),
  },

  mods: {
    eyebrow: 'Compatibility',
    title: 'Does it work',
    accent: 'with your mods?',
    text: 'See which mods work, which have a known issue and which nobody has tested yet. The list grows with each test.',
    search: 'Search for a mod',
    filter: 'Filter by status',
    all: 'All',
    status: { works: 'Works', issue: 'Known issue', untested: 'Not tested yet' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Shader packs',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform} page`,
    none: 'No mod matches your search.',
    missing: {
      title: 'A mod missing from the list?',
      text: 'Tell us how Living Horizon runs with it, good or bad: every report helps.',
      link: 'Tell us about a mod',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: "The list couldn't be loaded right now. It's always on GitHub.",
    failedLink: 'Open the list on GitHub',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Testing',
    title: 'Try the next version',
    accent: 'before its release.',
    text: 'Test builds come out as soon as a change is ready, for every game version and loader. Tell us what you find: your reports decide when the version is released.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'The next version',
      text: 'This version has all the changes ready for the next release.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'One change at a time',
      text: 'Each of these versions adds one change that is not in the mod yet, such as support for another mod.',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `Compatibility with ${mods}`,
    pull: (n: number) => `Pull request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Built on the next version, still in development',
      main: 'Built on a released version',
      other: (branch: string) => `Built on the ${branch} branch`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `Made before v${version}: some of that version's changes may be missing.`,
    latest: 'Latest test build',
    badge: 'Test build',
    warning:
      'This version is not finished: it may break things. Back up your worlds before you try it.',
    notes: 'What it brings',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Straight from the build on GitHub, in English.',
    previous: 'Earlier test builds',
    none: 'No test build right now. The next one shows up here as soon as it is published.',
    report: {
      title: 'Found a problem?',
      text: 'Open an issue with your game version, loader and mods, and what you saw.',
      link: 'Open an issue',
    },
    discord: {
      title: 'Join the testers',
      text: 'Each test build is announced on the Discord, where testers share what they find.',
      link: 'Join the Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Support the project',
    title: 'Support',
    accent: 'Living Horizon.',
    text: 'The mod is free and made in spare time. You can help with a donation, or for free in the ways below.',
    donate: {
      title: 'Make a donation',
      text: 'A donation pays for the time spent on the mod: new features, fixes and support for more versions.',
    },
    others: 'Other ways to help',
    star: {
      title: 'Star it on GitHub',
      text: 'A star helps other players find the project.',
      link: 'Star on GitHub',
    },
    test: {
      title: 'Test it on your setup',
      text: 'Tell us how it runs with your game version, loader and mods, good or bad.',
      link: 'Send a report',
    },
    contribute: {
      title: 'Translate or contribute',
      text: 'Send your code, fixes and translations as pull requests on GitHub.',
      link: 'Contributing guide',
    },
    share: {
      title: 'Talk about it',
      text: 'Share your screenshots, tell your friends, and say what you would like next on the Discord.',
      link: 'Join the Discord',
    },
    thanks: 'Thank you for playing with Living Horizon.',
  },

  /**
   * The settings drawn as in the game, with their tooltips: the words of the mod and of the game,
   * written by `npm run settings`.
   */
  settings: settings as SettingTexts,

  footer: {
    tagline:
      'Unlimited mob render distance. A mod for Minecraft Java Edition, for your game and your server.',
    beta: 'Beta: expect bugs, and tell us about them.',
    project: 'Project',
    docs: 'Documentation',
    license: 'License',
    community: 'Community',
    bug: 'Report a bug',
    contribute: 'Contribute',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Modpack list from', after: '' },
    official:
      'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
  },
};

export type Messages = typeof en;
