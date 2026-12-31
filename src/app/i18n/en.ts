import { plural } from './plural';
import { bullets, questions } from './rich';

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
    title: 'Living Horizon – Minecraft mod for distant mobs and players',
    description:
      'Living Horizon is a Minecraft mod that keeps mobs, villagers, birds and other players alive on the horizon, past your render distance and on the far terrain of Distant Horizons and Voxy. In single player, on LAN and on servers. Fabric, Quilt, NeoForge and Forge. Now in beta.',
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
    mods: {
      title: 'Compatible mods',
      description:
        'How Living Horizon runs with other Minecraft mods: far terrain, shaders, performance and creature mods. What works, what has a known issue, and what waits for a tester.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'The Minecraft modpacks that ship Living Horizon, with their download links on CurseForge and Modrinth.',
    },
    changelog: {
      title: 'Changelog',
      description: 'Every version of Living Horizon and what changed in it.',
    },
    testing: {
      title: 'Test builds',
      description:
        'The latest test build of Living Horizon, before its release: download it for your game version and loader, and see what it brings.',
    },
    support: {
      title: 'Support the project',
      description:
        'Ways to help Living Horizon: donate, star it on GitHub, test it on your setup, contribute or talk about it.',
    },
  },

  hero: {
    scene:
      'Illustration: a dusk horizon of blocky hills where villagers, animals, riders and other players are still alive far away, under a flight of geese.',
    news: 'Now on Lodistance, Far View and Ecstatic terrain',
    tagline: 'Gives life to',
    taglineAccent: 'the distance.',
    /** Around the name of a far-terrain mod and its logo (Voxy, Distant Horizons…, in turn). */
    lede: {
      before:
        'Animals, villagers, birds and other players keep living on the horizon, far past your render distance, right on the far terrain of',
      after: ', or in vanilla. In single player, on LAN, and on servers.',
    },
    facts: 'Project at a glance',
    latest: 'Latest',
    updated: 'Updated',
    downloads: 'Downloads',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    /** The hero's buttons, after Download: the GitHub repository and the changelog page. */
    sourceCode: 'Source code',
    whatsNew: "What's new",
    /** Beside the facts: the platforms the mod can be downloaded from. */
    platforms: 'Available on',
  },

  concept: {
    eyebrow: 'What it does',
    title: 'Break the render distance limit.',
    accent: 'Mobs as far as you want, light on your game.',
    text: 'Minecraft stops drawing mobs and players a few chunks away, and far-terrain mods leave the land past it empty. Living Horizon shows them as far as you choose, as simplified images that cost little.',
    diagram:
      'Diagram: without Living Horizon, mobs only exist within your render distance and the far terrain is empty. With it, mobs, players and birds live across the far terrain up to the horizon.',
    you: 'You',
    renderDistance: 'Render / simulation distance',
    farTerrain: 'Far terrain ·',
    horizon: 'Horizon',
    /** `mark` is highlighted. */
    without: { before: '', mark: 'Without', after: 'Living Horizon' },
    with: { before: '', mark: 'With', after: 'Living Horizon' },
    empty: 'empty',
  },

  features: {
    eyebrow: 'Features',
    title: 'Everything that lives',
    accent: 'past your render distance.',
    text: 'Mobs, players, offline players and birds, drawn by your own game and light enough to leave on.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      { value: '512', label: 'blocks by default, up to Unlimited' },
      { value: '5', label: 'far-terrain mods supported' },
      { value: '0', label: 'changes to your world' },
      { value: '14', label: 'languages' },
    ],
    near: 'Up close: the full mob',
    far: 'Far away: a simplified image',
    /** Each card: its title, short lines as the changelog writes them, and where it works. */
    items: {
      mobs: {
        title: 'Distant mobs',
        lines: bullets([
          [
            "Shows every mob past your render distance, other mods' mobs included: 512 blocks by default, up to ",
            { em: 'Unlimited' },
            ' with ',
            { em: 'Mob Render Distance' },
            '.',
          ],
          [
            'Shows each one where your game or the server last saw it; the real mob takes over as you come near.',
          ],
          [
            'Walks them on the ground of Voxy, Distant Horizons and other far-terrain mods, hidden behind their hills and in their fog (see ',
            { link: 'compatibilitySection', text: 'Compatibility' },
            ').',
          ],
          [
            'Fills land nobody has explored with guessed mobs, worked out from the seed: they may differ once you get there (',
            { em: 'Show Guessed Mobs' },
            ').',
          ],
          ['Only for show: farms, spawning and the mob cap work as without the mod.'],
        ]),
        where: 'Everywhere. On a server with the mod, even mobs you never met.',
      },
      players: {
        title: 'Distant players',
        lines: bullets([
          [
            'Shows every other player wherever they are, with their skin, gear and mount, moving smoothly.',
          ],
          ['Shows them riding a horse, sailing a boat or gliding with an elytra.'],
          [
            'Lets the server owner choose how far, teammates only, and which players or dimensions stay hidden (see the ',
            { link: 'serverSettings', text: 'server settings' },
            ').',
          ],
          [
            'Never shows players in spectator mode or invisible ones. Players without the mod can still join.',
          ],
        ]),
        where: 'On LAN, and on servers with the mod.',
      },
      offline: {
        title: 'Offline players',
        lines: bullets([
          [
            'Keeps a player who logs off where they left, with their name, ',
            { em: '(offline)' },
            ' and when they were last seen.',
          ],
          [
            'Lets them live their day: they stroll, sit, fish, shelter from the rain and sleep at night.',
          ],
          [
            'Makes them look at you, crouch when you crouch and raise their shield when monsters come near.',
          ],
          ['Only for show: mobs ignore them, and you can push them aside.'],
        ]),
        where: 'Everywhere. On a server with the mod, every player who ever played there.',
      },
      birds: {
        title: 'Birds',
        lines: bullets([
          [
            'Fills the sky with flocks, geese in a V, birds of prey, gulls and ducks, and bats at night.',
          ],
          [
            'Lands them on trees, roofs, fields, beaches and ponds; they scatter as you come close.',
          ],
          ['Draws them on your screen only: nothing is added to your world.'],
          ['Lets you choose which kinds fly in ', { em: 'Bird Types...' }, '.'],
        ]),
        where: 'Everywhere, nothing to set up.',
      },
      light: {
        title: 'Simplified images and performance',
        lines: bullets([
          [
            'Turns distant mobs, vehicles, players and birds into simplified images: they look the same far away, for a fraction of the cost.',
          ],
          [
            'Turns them smoothly as you walk round them, lit like the world by shader packs such as Photon.',
          ],
          [
            'Skips the mobs hidden behind hills, and plays simple animations instead of their AI: lower your simulation distance and keep a living world.',
          ],
          [
            'Sets everything at once with a ',
            { em: 'Preset' },
            ', from ',
            { em: 'Low' },
            ' to ',
            { em: 'Ultra' },
            '. Careful: ',
            { em: 'Max Mobs' },
            ' and ',
            { em: 'Mob Render Distance' },
            ' both on ',
            { em: 'Unlimited' },
            ' can crash the game.',
          ],
        ]),
        where: 'Everything runs on your game. The server only shares positions.',
      },
    },
  },

  compare: {
    eyebrow: 'Before / after',
    title: 'Same view.',
    accent: 'One mod.',
    text: 'Drag the handle: on the left the far terrain is empty, on the right Living Horizon fills it with life.',
    tabs: 'Scenes',
    /** The pairs of `SITE.screenshots`, by id: a tab's name, and what the picture shows. */
    shots: {
      valley: { title: 'Valley', text: 'Herds of sheep, cows and pigs fill the valley.' },
      village: {
        title: 'Village',
        text: 'A village 1,500 blocks away, with its villagers and their iron golem.',
      },
      pillagers: { title: 'Pillagers', text: 'A pillager patrol on a ridge, 250 blocks away.' },
      ghasts: {
        title: 'The Nether',
        text: 'Ghasts drift over the lava, far past your render distance.',
      },
      endermen: { title: 'The End', text: 'Endermen roam an island of the End.' },
      'offline-players': {
        title: 'Offline players',
        text: 'A camp whose players logged off: they live on where they left.',
      },
      birds: { title: 'Birds', text: 'Flocks of birds cross the sky.' },
      shaders: {
        title: 'Shaders',
        text: 'With a shader pack, render and simulation distance 12: the animals on the far hills are back.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'No shaders, render and simulation distance 12: herds of cows and horses fill the far plains.',
      },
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
      'Mobs live on past your render distance, on the terrain of Voxy or Distant Horizons.',
    'village-1500-blocks': 'A village and its villagers, 1,500 blocks away.',
    'pillager-patrol': 'See a pillager patrol before it sees you.',
    'wild-horses-spyglass': 'Find a wild horse with a spyglass, hundreds of blocks away.',
    'distance-is-yours': 'You choose how far you see mobs: 3,000 blocks, more, or no limit at all.',
    'nether-ghasts': 'Ghasts drift over the Nether, far past your render distance.',
    'nether-piglins': 'Every piglin, across the lava.',
    'endermen-islands': 'Endermen on every island of the End, guessed where no one has ever been.',
    'distant-players':
      'Your friends stay in sight at any distance, with the mod on the server too.',
    'offline-players': 'Players who logged off stay where they left, and live on.',
    birds: 'Flocks of birds cross the sky.',
    'works-with': 'Works with Voxy, Distant Horizons and shader packs.',
  },

  servers: {
    eyebrow: 'Multiplayer',
    title: 'Install it on your server',
    accent: 'to see every player, everywhere.',
    text: 'The same jar runs on the server. It shares every player, the mobs around them and the offline players with everyone who has the mod.',
    cover: 'The Living Horizon title in front of a crowd of player and mob heads.',
    matrixTitle: 'What you see, where you play',
    matrixText:
      'Everything works in single player. On a server, the mod on the server does the rest.',
    matrixLabel: 'Features by place of play',
    feature: 'Feature',
    places: ['Single player', 'LAN world', 'Server with the mod', 'Server without the mod'],
    rows: {
      mobs: 'Mobs on the horizon',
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
        text: 'Players without the mod can still join. The server sends them nothing.',
      },
      tell: {
        title: 'Tell your players',
        text: "The server shares every player's position with the players who have the mod.",
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibility',
    title: 'Made to work alongside',
    accent: 'your far-terrain mod.',
    text: 'Living Horizon complements the far-terrain mods below: mobs and players walk on their ground, hide behind their hills and take on their fog. It finds them on its own, and without one the world still lives past your render distance.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: { text: 'From 2.3 on. Mobs and players on its terrain, behind its hills.' },
      voxy: { text: 'Mobs and players on its terrain, shader packs included.' },
      lodistance: { text: 'Fabric, Minecraft 26.3, with OpenGL and without shaders.' },
      farView: { text: 'Forge and NeoForge, Minecraft 1.20.1 to 1.21.4. Mobs on its terrain.' },
      ecstatic: { text: 'NeoForge, Minecraft 1.21.1, single player. Mobs on its terrain.' },
      bobby: { text: "Mobs and players on the terrain it keeps past the server's view distance." },
      iris: { text: 'Shader packs work, such as Photon and Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'No far-terrain mod needed: lower your render and simulation distance and still see a living world.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'And your other mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod listed: shaders, performance, creature mods. What works, and what still waits for a tester.',
          other:
            '{n} mods listed: shaders, performance, creature mods. What works, and what still waits for a tester.',
        }),
      link: 'See compatible mods',
    },
    /** A card under the mods: an issue, ready to fill in, asking for a far-terrain mod's support. */
    request: {
      title: 'Want your far-terrain mod supported?',
      text: 'Open an issue with the mod and your game version: it is ready to fill in.',
      link: 'Ask for it',
    },
    matrixTitle: 'Minecraft versions and loaders',
    matrixText: 'One jar per game version and loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Tried one? Report it',
    builds: (builds: number, range: string) =>
      p(builds, { one: `{n} build, from ${range}.`, other: `{n} builds, from ${range}.` }),
    keyUntested: 'Starts, needs testers',
    table: 'Compatibility table',
    untested: 'Starts in the game, not yet seen drawing in a world',
    noBuild: 'No build',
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
    title: 'A beta,',
    accent: 'built with its players.',
    test: {
      title: 'Test it on your setup',
      text: 'Tell us how it runs on your game version, loader and mods, good or bad: every report helps.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} build still waits for a first tester',
          other: '{n} builds still wait for a first tester',
        }),
      report: 'Report compatibility',
      /** The link to the testing page. */
      builds: 'Get the test build',
    },
    code: {
      title: 'Contribute',
      text: 'Code, fixes and translations land as pull requests on GitHub. AI is welcome, as long as you read, understand and test what it writes.',
      guide: 'Contributing guide',
    },
    discord: {
      title: 'Join the Discord',
      text: 'Questions, news, screenshots and help, with the author and other players.',
      join: 'Join the Discord',
    },
  },

  changelog: {
    eyebrow: 'Latest updates',
    title: 'Shipping often,',
    accent: 'fixing fast.',
    text: "Straight from the project's changelog on GitHub.",
    /** Shown instead of `text` in a language the changelog is not written in. */
    textEnglish: "Straight from the project's changelog on GitHub, in English.",
    latest: 'Latest',
    release: 'Release',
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
    title: 'Questions?',
    accent: 'Answers.',
    text: 'What players ask most often. Anything else, ask on the Discord.',
    groups: {
      how: 'How it works',
      compatibility: 'Compatibility',
      performance: 'Performance and settings',
      multiplayer: 'Multiplayer',
      downloads: 'Downloads and license',
      ai: 'AI',
    },
    questions: questions({
      visual: {
        q: 'Is it only visual? Does it break mob farms?',
        a: [
          [
            'It is only visual, no AI. The real mobs work as without the mod, so farms, spawning and the mob cap do not change. You cannot hit a distant mob.',
          ],
        ],
      },
      real: {
        q: 'Are the distant mobs real, or placed at random?',
        a: [
          [
            'They are real mobs, where your game or the server last saw them. One that died or despawned since can still show until you come near it. Then it is forgotten.',
          ],
        ],
      },
      simulation: {
        q: 'How is it different from a higher simulation or entity distance?',
        a: [
          [
            'A higher simulation distance makes the server run more real mobs, which costs a lot, and it still only sends them so far. Living Horizon draws copies the server does not run: they play simple animations, and far away they become simplified images (',
            { em: 'Simplified Entities' },
            ').',
          ],
        ],
      },
      range: {
        q: 'How far does it show mobs and players?',
        a: [
          [
            'Mobs: 512 blocks by default, up to ',
            { em: 'Unlimited' },
            ' with ',
            { em: 'Mob Render Distance' },
            '. Players, boats and vehicles: any distance by default, which ',
            { em: 'Player Render Distance' },
            ' and ',
            { em: 'Entity Render Distance' },
            ' can limit. A mob only shows once your game or the server has seen it.',
          ],
        ],
      },
      mods: {
        q: 'Does it work with my mod?',
        a: [
          [
            'Most likely. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris and shader packs work with it (see ',
            { link: 'compatibilitySection', text: 'Compatibility' },
            '). Living Horizon only adds its own figures: it does not change how other mods draw the world. Mods not tested yet are listed under the ',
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
            "Yes, as long as they use Minecraft's own entity system. If a mod's entities work too differently, ask for support for it in an ",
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
            "No. Without them, distant mobs and players show on the game's own terrain, out to your render distance. With one of them, they also show on its far terrain.",
          ],
        ],
      },
      frameRate: {
        q: 'Will it lower my frame rate?',
        a: [
          [
            'A little: drawing more mobs costs frames. If your game slows down, keep ',
            { em: 'Simplified Mobs' },
            ' and ',
            { em: 'Simplified Entities' },
            ' on and pick a lower ',
            { em: 'Preset' },
            '. ',
            { em: 'Max Mobs' },
            ' and ',
            { em: 'Mob Render Distance' },
            ' both on ',
            { em: 'Unlimited' },
            ' can crash the game.',
          ],
        ],
      },
      choose: {
        q: 'Can I choose what is shown?',
        a: [
          [
            'Yes. ',
            { em: 'Show Mobs' },
            ', ',
            { em: 'Show Players' },
            ', ',
            { em: 'Offline Players' },
            ' and ',
            { em: 'Show Birds' },
            ' turn each part on or off. ',
            { em: 'Mobs & Entities...' },
            ' chooses mob by mob.',
          ],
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
            'No. Almost everything works in single player, and you can join any server with it. But players at any distance need the mod on the server, and the server then shares more mobs and players who logged off. See ',
            { link: 'serversSection', text: 'Multiplayer' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Does it work on Paper or Spigot servers?',
        a: [
          [
            'You can play on them with the mod, as on any server without it. The server side runs on Fabric, Quilt, NeoForge and Forge only, so a Paper or Spigot server shares nothing. A plugin for Paper is discussed in ',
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
                'Distant players need the mod on the server. Its owner may also limit who is shared (see the ',
                { link: 'serverSettings', text: 'server settings' },
                ').',
              ],
              ['On a server without the mod, only the mobs you met show.'],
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
        q: 'Why is it no longer on Modrinth?',
        a: [
          [
            'Living Horizon was on Modrinth, unlisted. I asked for it to be made public again, and after this second request Modrinth rejected the project: it can no longer be reached there at all. I am talking with them to try to bring it back.',
          ],
          [
            'In the meantime, the same files are on ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' and the ',
            { link: 'releases', text: 'GitHub releases page' },
            '. Sorry to everyone who got it from Modrinth: I should not have asked them again.',
          ],
          [
            'Rejected does not mean unsafe. The code is public in its ',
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
      before:
        'Free, one jar per game version and loader, for your game and your server. Drop it in the',
      after: 'folder and the horizon comes alive.',
    },
    latest: 'Latest release',
    version: 'Minecraft version',
    loader: 'Loader',
    /** Around the link to the Fabric API. */
    needs: { before: '· needs the', after: '' },
    untested: 'This build starts in the game but nobody has reported it drawing in a world yet',
    jar: 'Download the jar',
    releasePage: 'Get it from the release page',
    sameJar: 'The same jar goes on your server',
    pick: 'Pick your file on the release page or on CurseForge.',
    total: 'Downloads, all platforms',
    count: (n: number) => p(n, { one: '{n} download', other: '{n} downloads' }),
    noCount: 'Downloads not available',
    soon: 'Coming soon',
    checking: 'Checking…',
    everyFile: 'every file',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { one: '{n} modpack', other: '{n} modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Already in',
    accent: 'modpacks.',
    text: 'Packs that ship Living Horizon. Made one with it? It shows up here on its own.',
    by: (authors: string) => `by ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Download on ${platform}`,
    none: 'No modpack ships Living Horizon yet. Yours could be the first.',
    loading: 'The modpacks show up here in a moment.',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { one: 'See the modpacks page', other: 'See all {n} modpacks' }),
  },

  mods: {
    eyebrow: 'Compatibility',
    title: 'Plays well',
    accent: 'with your mods.',
    text: 'Straight from the project on GitHub, updated as tests come in: what works, what has a known issue, and what still waits for someone to try it. Notes are in English.',
    search: 'Search a mod',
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
      link: 'Report a mod',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: "The list couldn't be loaded right now. It's always on GitHub.",
    failedLink: 'Open the list on GitHub',
  },

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Testing',
    title: 'Try the next version',
    accent: 'before its release.',
    text: 'Test builds come out as soon as a change is ready, for every game version and loader. Tell us what you find: it decides when the release comes.',
    latest: 'Latest test build',
    badge: 'Test build',
    warning: 'Not a release: it may break things. Back up your worlds before you try it.',
    version: 'Minecraft version',
    loader: 'Loader',
    download: 'Download the jar',
    allFiles: 'All files on GitHub',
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
    title: 'Help Living Horizon',
    accent: 'keep growing.',
    text: 'Living Horizon is free and made in spare time. Every bit of help, a donation or a few minutes, keeps it going.',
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
      link: 'Report compatibility',
    },
    contribute: {
      title: 'Translate or contribute',
      text: 'Code, fixes and translations land as pull requests on GitHub.',
      link: 'Contributing guide',
    },
    share: {
      title: 'Talk about it',
      text: 'Share your screenshots, tell your friends, and say what you would like next on the Discord.',
      link: 'Join the Discord',
    },
    thanks: 'Thank you for playing with Living Horizon.',
  },

  footer: {
    tagline:
      'Gives life to the distance. A mod for Minecraft Java Edition, for your game and your server.',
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
