import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/fr.json';

const p = plural('fr');

export const fr: Messages = {
  meta: {
    title: "Living Horizon – Distance d'affichage des mobs illimitée pour Minecraft",
    description:
      "Living Horizon est un mod Minecraft qui rend la distance d'affichage des mobs illimitée : tous les mobs et tous les joueurs rendus à n'importe quelle distance, de manière optimisée, en dehors de ta distance d'affichage et de simulation. Fonctionne avec Voxy et Distant Horizons, en solo et sur serveur. Pour Fabric, Quilt, NeoForge et Forge. En bêta.",
  },

  language: {
    label: 'Langue',
  },

  common: {
    download: 'Télécharger',
    becomeTester: 'Devenir testeur',
    needsTesters: 'Testeurs recherchés',
    tested: 'Testé',
    seenWorking: 'Vu fonctionner dans un monde',
    new: 'Nouveau',
    beta: 'Bêta',
    changelog: 'Mises à jour',
    logo: (name: string) => `Logo ${name}`,
  },

  nav: {
    label: 'Principal',
    tag: 'bêta',
    menu: 'Menu',
    features: 'Fonctionnalités',
    mods: 'Mods',
    modpacks: 'Modpacks',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Tests',
    support: 'Soutenir',
    download: (version: string) => `Télécharger v${version}`,
  },

  pages: {
    download: {
      title: 'Télécharger',
      description:
        'Télécharge Living Horizon pour Fabric, Quilt, NeoForge ou Forge : choisis ta version de Minecraft et prends le fichier.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Vois les mobs et les joueurs sur les blocs rendus par Voxy, au-delà de ta distance de simulation, avec le mod Living Horizon pour Minecraft.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Vois les mobs et les joueurs sur les blocs rendus par Distant Horizons, au-delà de ta distance de simulation, avec le mod Living Horizon pour Minecraft.',
    },
    mods: {
      title: 'Mods compatibles',
      description:
        "Les mods Minecraft qui marchent avec Living Horizon, ceux qui ont un problème connu et ceux que personne n'a encore testés : blocs lointains, shaders, performances et nouveaux mobs.",
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Les modpacks Minecraft qui contiennent Living Horizon, avec leurs liens de téléchargement sur CurseForge et Modrinth.',
    },
    changelog: {
      title: 'Mises à jour',
      description: 'Chaque version de Living Horizon et ce qui a changé.',
    },
    testing: {
      title: 'Versions de test',
      description:
        'Les versions de test de Living Horizon : la prochaine version avant sa sortie, et des versions qui ajoutent un seul changement, comme la compatibilité avec un autre mod.',
    },
    support: {
      title: 'Soutenir le projet',
      description:
        "Les façons d'aider Living Horizon : faire un don, lui donner une étoile sur GitHub, le tester sur ta config, contribuer ou en parler.",
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Les mobs et les joueurs sur les blocs rendus par Farfield, sans shaders.',
    platform: {
      title: (n: string) => `Télécharger sur ${n}`,
      text: (n: string) =>
        `Living Horizon est sur ${n}. Choisis-y ta version de Minecraft et ton loader.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Compatibilité',
        title: 'Les mobs et les joueurs',
        accent: 'sur les blocs rendus par Voxy.',
        text: 'Living Horizon affiche les mobs et les joueurs au-delà de ta distance de simulation, sur les blocs rendus par Voxy.',
        lines: [
          'Shaders compris.',
          'Fonctionne en solo et sur les serveurs.',
          'Sur un serveur sans le mod, Voxy permet à ton jeu d’afficher des mobs devinés. Ils peuvent être différents, ou absents, une fois sur place.',
          'Plus tu affiches de mobs, plus ça coûte de FPS.',
          'Voxy est facultatif : Living Horizon fonctionne aussi sans.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Compatibilité',
        title: 'Les mobs et les joueurs',
        accent: 'sur les blocs rendus par Distant Horizons.',
        text: 'Living Horizon affiche les mobs et les joueurs au-delà de ta distance de simulation, sur les blocs rendus par Distant Horizons.',
        lines: [
          'Distant Horizons 2.3 et plus.',
          'Fonctionne en solo et sur les serveurs.',
          'Sur un serveur sans le mod, Distant Horizons permet à ton jeu d’afficher des mobs devinés. Ils peuvent être différents, ou absents, une fois sur place.',
          'Plus tu affiches de mobs, plus ça coûte de FPS.',
          'Distant Horizons est facultatif : Living Horizon fonctionne aussi sans.',
        ],
      },
    },
  },

  hero: {
    scene:
      "Illustration : des collines au crépuscule, avec des villageois, des animaux, des cavaliers et d'autres joueurs au loin, et des oies dans le ciel.",
    news: 'Fonctionne désormais avec Lodistance, Far View et Ecstatic',
    tagline: "Distance d'affichage des mobs",
    taglineAccent: 'illimitée.',
    lede: "Tous les mobs et tous les joueurs peuvent maintenant être rendus à n'importe quelle distance, de manière optimisée, en dehors de ta distance d'affichage et de simulation.",
    works: {
      before: 'Fonctionne avec',
      after: ',',
      more: 'y compris sur les blocs rendus par ce mod.',
    },
    facts: 'Le projet en bref',
    latest: 'Dernière version',
    updated: 'Mis à jour',
    downloads: 'Téléchargements',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    whatsNew: 'Nouveautés',
    platforms: 'Disponible sur',
  },

  concept: {
    eyebrow: 'Le principe',
    title: "Dépasse la limite de la distance d'affichage des entités.",
    accent: 'Mobs et joueurs aussi loin que tu veux.',
    text: 'Living Horizon affiche les entités au-delà de la distance de simulation du jeu, de manière optimisée.',
    note: {
      mark: "Attention, ce n'est pas de la simulation en plus.",
      text: "Les mobs lointains sont des copies des vrais mobs : pas d'IA, des animations simples, et des images simplifiées de loin.",
    },
    diagram:
      'Schéma : sans Living Horizon, tu ne vois les mobs que dans ta distance de simulation, et le terrain lointain est vide. Avec, tu vois les mobs, les joueurs et les oiseaux sur tout le terrain lointain.',
    you: 'Toi',
    simulationDistance: 'Distance de simulation',
    farTerrain: 'Terrain lointain ·',
    without: { before: '', mark: 'Sans', after: 'Living Horizon' },
    with: { before: '', mark: 'Avec', after: 'Living Horizon' },
    empty: 'vide',
  },

  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Des entités affichées',
    accent: "au-\u2060delà de ta distance d'affichage.",
    text: 'Les mobs, les joueurs et même des oiseaux peuvent être affichés sur ton monde, de manière optimisée.',
    stats: [
      {
        value: '∞',
        label: "distance d'affichage des mobs : ça dépend juste de la puissance de ta machine",
      },
      { value: '6', label: 'mods comme Voxy et Distant Horizons pris en charge' },
      { value: '0', label: 'modification de ton monde' },
      { value: '14', label: 'langues' },
    ],
    near: 'De près : le mob en 3D',
    far: 'De loin : une image simplifiée',
    items: {
      mobs: {
        title: 'Mobs lointains',
        lines: bullets([
          [
            "Tous les mobs sont rendus en dehors de ta distance de simulation, même ceux des autres mods. C'est illimité : jusqu'où tu peux aller dépend de la puissance de ta machine.",
            { settings: ['mobMaxDistance'] },
          ],
          [
            "Les mobs lointains sont des faux mobs : des copies non simulées des vrais. Chacun s'affiche là où ton jeu ou le serveur a simulé ou chargé le vrai mob pour la dernière fois. Quand tu t'approches, le vrai mob le remplace.",
          ],
          [
            'Fonctionne aussi sur les blocs rendus par Voxy, Distant Horizons et les mods du même genre (voir ',
            { link: 'compatibilitySection', text: 'Compatibilité' },
            ').',
          ],
          [
            "Les chunks que personne n'a explorés ont aussi des mobs, devinés à partir de la seed. Ils peuvent être différents, ou absents, une fois sur place.",
          ],
          [
            { strong: 'Seulement visuel' },
            ' : les fermes à mobs, le spawn et la limite de mobs ne changent pas. ',
            { link: 'faqSimulated', text: 'Les mobs lointains sont-ils simulés ?' },
          ],
        ]),
        where: 'En solo et sur tous les serveurs.',
      },
      players: {
        title: 'Joueurs lointains',
        lines: bullets([
          ["Les joueurs sont rendus à n'importe quelle distance."],
          [
            "Le propriétaire du serveur choisit ce qui est partagé : jusqu'où, avec les coéquipiers seulement, et quels joueurs et dimensions restent cachés (voir les ",
            { link: 'serverSettings', text: 'réglages du serveur' },
            ').',
          ],
          ['Les joueurs en mode spectateur et les joueurs invisibles ne sont jamais affichés.'],
          ['Les joueurs sans le mod peuvent quand même rejoindre le serveur.'],
        ]),
        where: 'En LAN, et sur les serveurs avec le mod.',
      },
      offline: {
        title: 'Joueurs déconnectés',
        lines: bullets([
          [
            "Les joueurs qui se déconnectent restent sur ton monde et flânent jusqu'au retour du vrai joueur.",
          ],
          ['Ils ont des comportements divers et variés, à toi de les découvrir.'],
          [
            { strong: 'Seulement visuel' },
            ' : ils ne sont simulés que dans ton jeu, et les mobs les ignorent.',
          ],
        ]),
        where: 'En solo et sur tous les serveurs.',
      },
      birds: {
        title: 'Oiseaux',
        lines: bullets([
          [
            'Ajoute des oiseaux dans le ciel : volées, oies, rapaces, mouettes, canards, et chauves-souris la nuit.',
          ],
          [
            "Tu choisis jusqu'où ils volent, et lesquels s'affichent.",
            { settings: ['birdMaxDistance'] },
          ],
          [
            { strong: 'Seulement visuel' },
            " : personne d'autre ne les voit, et rien n'est ajouté à ton monde.",
          ],
        ]),
        where: 'En solo et sur tous les serveurs.',
      },
      light: {
        title: 'Rendu optimisé',
        lines: bullets([
          [
            'De loin, les mobs, les joueurs, les véhicules et les oiseaux sont rendus en images simplifiées au lieu de modèles 3D. Ça coûte beaucoup moins, donc tu peux en afficher bien plus.',
          ],
          [
            "Les mobs lointains n'ont pas d'IA, seulement des animations simples : tu peux baisser ta distance de simulation et voir quand même des mobs au loin.",
          ],
          [
            "Plus tu affiches de mobs, plus ça coûte de FPS. Un préréglage règle tout d'un coup.",
            { settings: ['preset'] },
          ],
        ]),
        where: 'Tout tourne dans ton jeu. Le serveur ne partage que des positions.',
      },
    },
  },

  compare: {
    title: 'Avant / après',
    tabs: 'Scènes',
    shots: {
      valley: {
        title: 'Vallée',
        text: 'Des moutons, des vaches et des cochons dans toute la vallée.',
      },
      village: {
        title: 'Village',
        text: 'Un village à 1 500 blocs, avec ses villageois et leur golem de fer.',
      },
      pillagers: {
        title: 'Pillards',
        text: 'Une patrouille de pillards, à 250 blocs.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Des ghasts au-dessus de la lave, en dehors de la distance de simulation.',
      },
      endermen: { title: 'End', text: "Des endermen sur une île de l'End." },
      'offline-players': {
        title: 'Joueurs déconnectés',
        text: "Un camp dont les joueurs se sont déconnectés : ils s'affichent toujours là où ils sont partis.",
      },
      birds: { title: 'Oiseaux', text: "Des volées d'oiseaux dans le ciel." },
    },
    shotWithout: (text: string) => `Capture d'écran en jeu sans Living Horizon. ${text}`,
    shotWith: (text: string) => `Capture d'écran en jeu avec Living Horizon. ${text}`,
    badgeWithout: 'Sans le mod',
    badgeWith: 'Avec Living Horizon',
    slider: 'Déplace pour comparer la vue sans et avec Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'Des mobs en dehors de la distance de simulation, sur les blocs rendus par Voxy ou Distant Horizons.',
    'village-1500-blocks': 'Un village et ses villageois, à 1 500 blocs.',
    'pillager-patrol': "Repère une patrouille de pillards avant qu'elle ne te voie.",
    'wild-horses-spyglass': 'Un cheval sauvage, trouvé à la longue-vue à 345 blocs.',
    'distance-is-yours':
      "Tu choisis la distance d'affichage des mobs : 3 000 blocs, plus, ou sans limite.",
    'nether-ghasts': 'Des ghasts dans le Nether, en dehors de la distance de simulation.',
    'nether-piglins': "Des piglins, de l'autre côté de la lave.",
    'endermen-islands':
      "Des endermen sur les îles lointaines de l'End : une supposition, pas leur position réelle.",
    'distant-players':
      "Tes amis affichés à n'importe quelle distance, si le serveur a aussi le mod.",
    'offline-players':
      "Les joueurs déconnectés restent là où ils sont partis : ils marchent, s'assoient et dorment.",
    birds: "Des volées d'oiseaux dans le ciel.",
    'works-with': 'Fonctionne avec Voxy, Distant Horizons et les packs de shaders.',
  },

  servers: {
    eyebrow: 'Multijoueur',
    title: 'Installe-le sur ton serveur',
    accent: "pour voir les joueurs à n'importe quelle distance.",
    text: 'Mets le même fichier sur le serveur. Il partage alors chaque joueur, les mobs autour de lui et les joueurs déconnectés avec tous ceux qui ont le mod.',
    cover: 'Le titre Living Horizon devant une foule de têtes de joueurs et de mobs.',
    matrixTitle: 'Ce qui marche, selon où tu joues',
    matrixText:
      'Tout marche en solo. Sur un serveur, certaines fonctionnalités demandent le mod sur le serveur.',
    matrixLabel: 'Fonctionnalités selon le mode de jeu',
    feature: 'Fonctionnalité',
    places: ['Solo', 'Monde LAN', 'Serveur avec le mod', 'Serveur sans le mod'],
    rows: {
      mobs: 'Mobs lointains',
      players: 'Joueurs à toute distance',
      offline: 'Joueurs déconnectés',
      unexplored: 'Mobs devinés à partir de la seed',
      birds: 'Oiseaux',
    },
    cells: {
      mobsMet: 'Seulement les mobs croisés',
      offlineEven: 'Même ceux partis avant ton arrivée',
      offlineSeen: 'Seulement ceux que tu as vus partir',
    },
    yes: 'Oui',
    no: 'Non',
    noOthers: "Pas d'autres joueurs",
    notApplicable: 'Sans objet',
    notes: {
      install: {
        title: 'Mets le jar dans le dossier mods du serveur',
        text: 'Le même fichier que pour ton jeu, plus la Fabric API sur Fabric et Quilt. Rien à régler.',
      },
      lan: {
        title: 'LAN : rien à installer',
        text: "Un monde ouvert au LAN partage tout via le jeu de l'hôte.",
      },
      join: {
        title: 'Tout le monde peut rejoindre',
        text: 'Les joueurs sans le mod peuvent quand même rejoindre. Le mod ne leur envoie rien.',
      },
      tell: {
        title: 'Préviens tes joueurs',
        text: 'Le serveur partage la position de chaque joueur avec les joueurs qui ont le mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilité',
    title: 'Fonctionne avec',
    accent: "Voxy, Distant Horizons et d'autres.",
    text: "Tu vois les mobs et les joueurs sur les blocs rendus par les mods ci-dessous, sans rien régler. Sans eux, tu les vois sur les blocs du jeu, jusqu'à ta distance d'affichage.",
    cards: {
      dh: {
        text: 'Mobs et joueurs dessinés sur les blocs rendus par Distant Horizons. Version 2.3 et plus.',
      },
      voxy: {
        text: 'Mobs et joueurs dessinés sur les blocs rendus par Voxy, même avec un pack de shaders.',
      },
      lodistance: {
        text: 'Mobs et joueurs dessinés sur les blocs rendus par Lodistance. Fabric, Minecraft 26.3, avec OpenGL et sans shaders.',
      },
      farView: {
        text: 'Mobs dessinés sur les blocs rendus par Far View. Forge et NeoForge, Minecraft 1.20.1 à 1.21.4.',
      },
      ecstatic: {
        text: 'Mobs dessinés sur les blocs rendus par Ecstatic. NeoForge, Minecraft 1.21.1, en solo, sans shaders.',
      },
      bobby: {
        text: "Mobs et joueurs dessinés sur les blocs qu'il garde au-delà de la distance d'affichage du serveur.",
      },
      iris: { text: 'Les packs de shaders marchent, comme Photon et Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: "Pas besoin d'un autre mod : baisse ta distance de simulation et vois quand même les mobs et les joueurs jusqu'à ta distance d'affichage.",
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Et tes autres mods ?',
      text: (n: number) =>
        p(n, {
          one: "{n} mod listé : shaders, performances, nouveaux mobs. Vois ce qui marche et ce que personne n'a encore testé.",
          many: "{n} de mods listés : shaders, performances, nouveaux mobs. Vois ce qui marche et ce que personne n'a encore testé.",
          other:
            "{n} mods listés : shaders, performances, nouveaux mobs. Vois ce qui marche et ce que personne n'a encore testé.",
        }),
      link: 'Voir les mods compatibles',
    },
    request: {
      title: "Tu veux qu'un autre mod de ce genre soit pris en charge ?",
      text: 'Dis-nous quel mod et quelle version du jeu tu utilises, dans une issue GitHub prête à remplir.',
      link: 'Le demander',
    },
    matrixTitle: 'Versions de Minecraft et loaders',
    matrixText: 'Un jar par version du jeu et par loader.',
    report: 'Tu en as testé un ? Dis-le-nous',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} fichier, pour Minecraft ${range}.`,
        many: `{n} de fichiers, pour Minecraft ${range}.`,
        other: `{n} fichiers, pour Minecraft ${range}.`,
      }),
    keyUntested: 'Se lance, testeurs recherchés',
    table: 'Tableau de compatibilité',
    untested: "Le jeu se lance avec, mais personne ne nous a encore dit s'il marche dans un monde",
    noBuild: 'Pas de fichier pour cette version',
    notAvailable: 'Non disponible',
    fallback: (range: string) =>
      `Minecraft ${range} sur Fabric, Quilt, NeoForge (1.20.6 et plus) et Forge.`,
    fullTable: 'Tableau complet sur GitHub',
    loaders: {
      fabric: 'Avec la Fabric API. Mod Menu en option.',
      quilt: 'Avec la Fabric API (QFAPI).',
      neoforge: "À partir de Minecraft 1.20.6, rien d'autre à installer.",
      forge: "Rien d'autre à installer.",
    },
  },

  help: {
    eyebrow: 'Participer',
    title: 'Le mod est en bêta :',
    accent: 'aide à le tester.',
    test: {
      title: 'Teste-le sur ta config',
      text: 'Dis-nous comment il tourne sur ta version du jeu, ton loader et tes mods, en bien comme en mal : chaque retour aide.',
      untested: (n: number) =>
        p(n, {
          one: '{n} fichier attend encore un premier testeur',
          many: '{n} de fichiers attendent encore un premier testeur',
          other: '{n} fichiers attendent encore un premier testeur',
        }),
      report: 'Envoyer un retour',
      /** The link to the testing page. */
      builds: 'Récupérer la version de test',
    },
    code: {
      title: 'Contribuer',
      text: "Envoie ton code, tes corrections et tes traductions en pull requests sur GitHub. L'IA est la bienvenue, tant que tu lis, comprends et testes ce qu'elle écrit.",
      guide: 'Guide de contribution',
    },
    discord: {
      title: 'Rejoins le Discord',
      text: "Pose une question, demande de l'aide et suis les nouveautés.",
      join: 'Rejoindre le Discord',
    },
  },

  changelog: {
    eyebrow: 'Dernières mises à jour',
    title: 'Ce qui a changé',
    accent: 'dans chaque version.',
    text: 'Le journal des modifications du mod, comme sur GitHub.',
    textEnglish: 'Le journal des modifications du mod, comme sur GitHub, en anglais.',
    latest: 'Dernière',
    release: 'Page de la version',
    sides: { server: 'Serveur', client: 'Client' },
    kinds: {
      added: 'Ajouts',
      changed: 'Changements',
      fixed: 'Corrections',
      compat: 'Compatibilité',
    },
    more: (n: number) =>
      p(n, {
        one: 'Voir {n} autre changement',
        many: "Voir {n} d'autres changements",
        other: 'Voir {n} autres changements',
      }),
    failed:
      "Impossible de charger le journal des modifications pour l'instant. Il est toujours sur GitHub.",
    full: 'Journal complet sur GitHub',
    releases: 'Toutes les versions sur GitHub',
    /** The link to the changelog page, on the home page. */
    every: 'Voir toutes les versions',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Les questions',
    accent: 'que les joueurs posent le plus.',
    text: 'Une autre question ? Pose-la sur le Discord.',
    groups: {
      how: 'Comment ça marche',
      compatibility: 'Compatibilité',
      performance: 'Performances et réglages',
      multiplayer: 'Multijoueur',
      downloads: 'Téléchargements et licence',
      ai: 'IA',
    },
    questions: questions({
      simulated: {
        q: 'Les mobs lointains sont-ils simulés ?',
        a: [
          [
            "Non, et c'est fait exprès : c'est ce qui rend le mod optimisé. Minecraft arrête de simuler les entités à une certaine distance, la distance de simulation. Living Horizon va au-delà de cette distance, mais il ne simule pas : il affiche des copies des mobs, qui imitent ce qui pourrait s'y passer.",
          ],
          [
            'Le mod ne change pas ta distance de simulation. Les fermes à mobs, le spawn et la limite de mobs ne changent pas non plus.',
          ],
        ],
      },
      visual: {
        q: "C'est seulement visuel ? Ça casse les fermes à mobs ?",
        a: [
          [
            { strong: 'Seulement visuel' },
            " : les mobs lointains n'ont pas d'IA, et tu ne peux pas les frapper. Les fermes à mobs, le spawn et la limite de mobs ne changent pas.",
          ],
        ],
      },
      real: {
        q: 'Les mobs lointains sont de vrais mobs, ou placés au hasard ?',
        a: [
          [
            "Ce sont des copies de vrais mobs, là où ton jeu ou le serveur les a simulés ou chargés pour la dernière fois. Un mob mort ou disparu depuis peut encore s'afficher jusqu'à ce que tu t'en approches. Là où personne n'a exploré, les mobs sont devinés à partir de la seed : ils peuvent être différents, ou absents, une fois sur place.",
          ],
        ],
      },
      simulation: {
        q: "Quelle différence avec une distance de simulation ou d'entités plus grande ?",
        a: [
          [
            "Une distance de simulation plus grande fait tourner plus de vrais mobs au serveur, ce qui coûte cher, et il ne les envoie quand même que jusqu'à une certaine distance. Living Horizon ne fait tourner aucun vrai mob : il affiche des copies, avec des animations simples, puis en images simplifiées de loin.",
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: "Jusqu'où il affiche les mobs et les joueurs ?",
        a: [
          [
            "Aussi loin que tu veux. C'est illimité, et ça dépend de la puissance de ta machine.",
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            "Un mob ne s'affiche qu'une fois simulé ou chargé par ton jeu ou le serveur, ou deviné là où personne n'a exploré.",
          ],
        ],
      },
      mods: {
        q: 'Ça marche avec mon mod ?',
        a: [
          [
            'Très probablement. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris et les packs de shaders marchent avec (voir ',
            { link: 'compatibilitySection', text: 'Compatibilité' },
            "). Living Horizon ajoute seulement ses mobs, ses joueurs et ses oiseaux lointains : il ne change pas la façon dont les autres mods affichent le monde. Les mods pas encore testés sont listés sous l'étiquette ",
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' sur GitHub. Si quelque chose casse, ouvre une ',
            { link: 'issues', text: 'issue' },
            ' avec le nom du mod et sa version.',
          ],
        ],
      },
      modMobs: {
        q: "Les mobs des autres mods s'affichent de loin ?",
        a: [
          [
            "Oui, sauf si leur mod les fait d'une façon trop différente de Minecraft. Si l'un d'eux ne s'affiche pas, demande que son mod soit pris en charge dans une ",
            { link: 'issues', text: 'issue' },
            ' ou sur le ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: "J'ai besoin de Voxy, de Distant Horizons, de Lodistance ou d'Ecstatic ?",
        a: [
          [
            "Non. Sans eux, tu vois les mobs et les joueurs lointains sur les blocs du jeu, jusqu'à ta distance d'affichage. Avec l'un d'eux, tu les vois aussi sur les blocs qu'il affiche.",
          ],
        ],
      },
      frameRate: {
        q: 'Ça va baisser mes FPS ?',
        a: [
          [
            'Un peu : afficher plus de mobs coûte des FPS. Si ton jeu ralentit, garde les images simplifiées et prends un préréglage plus bas.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'Ces deux réglages sur illimité en même temps peuvent faire planter le jeu.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: "Je peux choisir ce qui s'affiche ?",
        a: [
          [
            "Oui. Chaque partie s'active ou se désactive.",
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['Tu peux aussi choisir mob par mob.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: 'Ça modifie mon monde ou ça charge des chunks ?',
        a: [
          [
            'Non. Il ne change rien à ton monde et ne charge aucun chunk. Il garde ce dont il se souvient dans ses propres fichiers : dans le dossier ',
            { code: 'config' },
            ', et dans ',
            { code: 'livinghorizon-positions.dat' },
            ' dans le dossier du monde pour ce que partage le serveur. Retirer le mod laisse ton monde tel quel.',
          ],
          ["Sur un serveur, le mod n'envoie les positions qu'aux joueurs qui l'ont."],
        ],
      },
      server: {
        q: 'Le serveur a besoin du mod ?',
        a: [
          [
            "Non : presque tout marche en solo, et tu peux rejoindre n'importe quel serveur avec. Mais pour voir les autres joueurs de loin, le serveur doit aussi avoir le mod. Il partage alors aussi plus de mobs et les joueurs déconnectés. Voir ",
            { link: 'serversSection', text: 'Multijoueur' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Ça marche sur les serveurs Paper ou Spigot ?',
        a: [
          [
            "Tu peux y jouer avec le mod, comme sur n'importe quel serveur sans lui. Mais le mod lui-même ne va que sur les serveurs Fabric, Quilt, NeoForge et Forge : un serveur Paper ou Spigot ne partage donc rien. Un plugin pour Paper est en discussion dans ",
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Je ne vois aucun mob ni aucun joueur au loin. Pourquoi ?',
        a: [
          {
            list: [
              [
                'Pour voir les joueurs lointains, le serveur doit aussi avoir le mod. Son propriétaire peut aussi limiter qui est partagé (voir les ',
                { link: 'serverSettings', text: 'réglages du serveur' },
                ').',
              ],
              [
                'Sur un serveur sans le mod, tu ne vois que les mobs que tu as croisés. Avec Voxy ou Distant Horizons, tu en vois aussi des devinés.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Ça peut servir à tricher ? Est-ce autorisé sur les serveurs ?',
        a: [
          [
            "Il ne montre les autres joueurs que là où le serveur le permet. Les joueurs lointains ne s'affichent que sur un serveur qui a le mod, et son propriétaire choisit ce qu'il partage : jusqu'où, avec les coéquipiers seulement, et quels joueurs et dimensions restent cachés. ",
            { code: '"sharePlayers": false' },
            ' le désactive (voir les ',
            { link: 'serverSettings', text: 'réglages du serveur' },
            '). Les joueurs invisibles et en mode spectateur ne sont jamais partagés. Les joueurs accroupis le sont, pour le moment (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            "Sur les autres serveurs, tu ne vois que ce que ton propre jeu a vu. Le mod n'envoie rien au serveur. Chaque serveur a quand même ses propres règles sur les mods : demande à son équipe.",
          ],
        ],
      },
      bedrock: {
        q: 'Il existe une version Bedrock ?',
        a: [['Non. Living Horizon est un mod pour Minecraft Java Edition.']],
      },
      version: {
        q: "Ma version du jeu n'est pas prise en charge. Elle le sera ?",
        a: [
          [
            'Dis sur le ',
            { link: 'discord', text: 'Discord' },
            ' quelle version et quel loader tu joues. Ça aide à choisir la suite.',
          ],
        ],
      },
      modpack: {
        q: 'Je peux le mettre dans un modpack ?',
        a: [['Oui. Utilise le fichier officiel et crédite-le.']],
      },
      abandoned: {
        q: 'Et si le projet est abandonné ?',
        a: [
          [
            "La licence le prévoit. Une fois le projet déclaré abandonné (son dépôt archivé, ou son README qui le dit), sa licence devient la GPL : n'importe qui peut reprendre le projet, en le créditant. Voir la section 5 de la ",
            { link: 'license', text: 'licence' },
            '.',
          ],
        ],
      },
      ai: {
        q: "Il a été fait avec de l'IA ?",
        a: [
          [
            "Oui, et c'est voulu. Living Horizon est avant tout un terrain de jeu pour moi : j'y développe mes compétences en orchestration d'IA. L'IA fait désormais partie du développement logiciel, et elle sera un jour disponible en local pour tous : il faut s'y préparer, et j'ai choisi de le faire avec ce projet. Je l'ai aussi fait parce que ce mod n'existait pas et que j'en avais besoin.",
          ],
          [
            "L'IA écrit une grande partie du code. Moi, je décide comment le mod fonctionne, je teste chaque changement en jeu et je corrige ce qui ne va pas. Je sais comment il marche : ses techniques, comme les impostors, les LOD ou les animations toutes prêtes, sont courantes dans le jeu vidéo, mon métier de base. Sans l'IA, ce projet n'aurait pas pu exister : il tourne sur quatre loaders et une quinzaine de versions de Minecraft, avec de nombreux autres mods, et à chaque version il y a beaucoup à adapter et à corriger.",
          ],
          [
            "Ce projet m'a surtout appris l'automatisation : ce qu'on peut automatiser, comment organiser le projet, ce que l'IA sait faire ou non. Je comprends tout ce qui a été mis en place, et j'en remets la structure en question en permanence. Demander à l'IA de tout faire ne marche pas : il faut s'y connaître et la guider. Ce projet n'est pas à la portée de tout le monde, pas encore. Il me prend du temps : des tests, de la lecture, comprendre ce que font les automatisations, toute une réflexion.",
          ],
          [
            "Je comprends que ça puisse rebuter. Mais le développement d'avant, c'est fini. J'ai moi-même été moddeur sur Call of Duty: Black Ops III, à partir de 2017 : mes mods ont été téléchargés plus d'un million de fois sur le Steam Workshop (voir mon ",
            { link: 'portfolio', text: 'portfolio' },
            '). Malheureusement, il faut suivre le progrès.',
          ],
        ],
      },
      modrinth: {
        q: "Est-ce qu'il est sur Modrinth ?",
        a: [
          [
            'Oui, sur ',
            { link: 'modrinth', text: 'sa page Modrinth' },
            ". Modrinth avait rejeté le projet, et il est maintenant de retour, mais non listé : il n'apparaît pas dans la recherche de Modrinth, il faut passer par le lien. ",
            { link: 'modrinthRules', text: 'Les règles de Modrinth' },
            " ne permettent pas à un projet fait principalement avec l'IA d'être public.",
          ],
          [
            'Les mêmes fichiers sont sur ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' et la ',
            { link: 'releases', text: 'page des versions sur GitHub' },
            '.',
          ],
          [
            'Non listé ne veut pas dire dangereux. Le code est public dans son ',
            { link: 'github', text: 'dépôt GitHub' },
            ", GitHub compile chaque version à partir de ce code avec des journaux de compilation publics, et le mod n'a aucun code à lui qui se connecte à internet.",
          ],
        ],
      },
    }),
    ask: 'Demander sur Discord',
    copyLink: 'Copier le lien',
    copied: 'Lien copié',
    issue: 'Ouvrir une issue',
  },

  download: {
    eyebrow: 'Téléchargement',
    title: 'Télécharge',
    accent: 'Living Horizon',
    text: {
      before: "C'est gratuit. Mets dans ton dossier",
      after: 'le fichier de ta version du jeu et de ton loader.',
    },
    latest: 'Dernière version',
    version: 'Version de Minecraft',
    loader: 'Loader',
    needs: { before: '· nécessite la', after: '' },
    untested:
      "Le jeu se lance avec ce fichier, mais personne ne nous a encore dit s'il marche dans un monde",
    jar: 'Télécharger le jar',
    allFiles: 'Tous les fichiers sur GitHub',
    releasePage: 'Le prendre sur la page de la version',
    sameJar: 'Le même jar va sur ton serveur',
    pick: 'Choisis ton fichier sur la page de la version ou sur CurseForge.',
    total: 'Téléchargements, toutes plateformes',
    count: (n: number) =>
      p(n, {
        one: '{n} téléchargement',
        many: '{n} de téléchargements',
        other: '{n} téléchargements',
      }),
    noCount: 'Nombre de téléchargements indisponible',
    soon: 'Bientôt',
    checking: 'Vérification…',
    everyFile: 'tous les fichiers',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) =>
      p(n, { one: '{n} modpack', many: '{n} de modpacks', other: '{n} modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Les modpacks',
    accent: 'avec Living Horizon.',
    text: 'Tu en as fait un avec ? Il apparaîtra ici tout seul.',
    by: (authors: string) => `par ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Télécharger sur ${platform}`,
    none: 'Aucun modpack ne contient encore Living Horizon. Le tien pourrait être le premier.',
    loading: 'Chargement des modpacks…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, {
        one: 'Voir la page des modpacks',
        many: 'Voir les {n} de modpacks',
        other: 'Voir les {n} modpacks',
      }),
  },

  mods: {
    eyebrow: 'Compatibilité',
    title: 'Ça marche',
    accent: 'avec tes mods ?',
    text: "Les mods qui marchent, ceux qui ont un problème connu et ceux que personne n'a encore testés. La liste s'allonge à chaque test. Les notes sont en anglais.",
    search: 'Chercher un mod',
    filter: 'Filtrer par statut',
    all: 'Tous',
    status: { works: 'Fonctionne', issue: 'Problème connu', untested: 'Pas encore testé' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Packs de shaders',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `Page ${platform}`,
    none: 'Aucun mod ne correspond à ta recherche.',
    missing: {
      title: 'Un mod manque à la liste ?',
      text: 'Dis-nous comment Living Horizon tourne avec, en bien ou en mal : chaque retour aide.',
      link: "Nous parler d'un mod",
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: "La liste n'a pas pu être chargée pour l'instant. Elle est toujours sur GitHub.",
    failedLink: 'Voir la liste sur GitHub',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Tests',
    title: 'Essaie la prochaine version',
    accent: 'avant sa sortie.',
    text: "Les versions de test sortent dès qu'un changement est prêt, pour chaque version du jeu et chaque loader. Dis-nous ce que tu trouves : ce sont tes retours qui décident de la sortie.",
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'La prochaine version',
      text: 'Cette version contient tous les changements prêts pour la prochaine sortie.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'Un changement à la fois',
      text: "Chacune de ces versions ajoute un changement qui n'est pas encore dans le mod, comme la compatibilité avec un autre mod.",
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `Compatibilité avec ${mods}`,
    pull: (n: number) => `Pull request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Basée sur la prochaine version, encore en développement',
      main: 'Basée sur une version déjà sortie',
      other: (branch: string) => `Basée sur la branche ${branch}`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `Faite avant la v${version} : il peut lui manquer des changements de cette version.`,
    latest: 'Dernière version de test',
    badge: 'Version de test',
    warning:
      "Cette version n'est pas finie : elle peut casser des choses. Sauvegarde tes mondes avant de l'essayer.",
    notes: "Ce qu'elle apporte",
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Directement depuis la version sur GitHub, en anglais.',
    previous: 'Versions de test précédentes',
    none: "Aucune version de test pour l'instant. La prochaine apparaîtra ici dès sa publication.",
    report: {
      title: 'Un problème ?',
      text: 'Ouvre une issue avec ta version du jeu, ton loader, tes mods, et ce que tu as vu.',
      link: 'Ouvrir une issue',
    },
    discord: {
      title: 'Rejoins les testeurs',
      text: "Chaque version de test est annoncée sur le Discord, où les testeurs partagent ce qu'ils trouvent.",
      link: 'Rejoindre le Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Soutenir le projet',
    title: 'Soutiens',
    accent: 'Living Horizon.',
    text: 'Le mod est gratuit et fait sur du temps libre. Tu peux aider avec un don, ou gratuitement avec ce qui suit.',
    donate: {
      title: 'Faire un don',
      text: 'Un don paie le temps passé sur le mod : nouvelles fonctionnalités, corrections et prise en charge de plus de versions.',
    },
    others: "D'autres façons d'aider",
    star: {
      title: 'Une étoile sur GitHub',
      text: "Une étoile aide d'autres joueurs à trouver le projet.",
      link: 'Mettre une étoile sur GitHub',
    },
    test: {
      title: 'Teste-le sur ta config',
      text: 'Dis-nous comment il tourne avec ta version du jeu, ton loader et tes mods, en bien ou en mal.',
      link: 'Envoyer un retour',
    },
    contribute: {
      title: 'Traduire ou contribuer',
      text: 'Envoie ton code, tes corrections et tes traductions en pull requests sur GitHub.',
      link: 'Guide de contribution',
    },
    share: {
      title: 'Parles-en',
      text: "Partage tes captures d'écran, parles-en à tes amis, et dis sur le Discord ce que tu aimerais voir ensuite.",
      link: 'Rejoindre le Discord',
    },
    thanks: 'Merci de jouer avec Living Horizon.',
  },

  settings,

  footer: {
    tagline:
      "Distance d'affichage des mobs illimitée. Un mod pour Minecraft Java Edition, pour ton jeu et ton serveur.",
    beta: 'Bêta : attends-toi à des bugs, et parle-nous-en.',
    project: 'Projet',
    docs: 'Documentation',
    license: 'Licence',
    community: 'Communauté',
    bug: 'Signaler un bug',
    contribute: 'Contribuer',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Liste des modpacks fournie par', after: '' },
    official:
      'Pas un produit officiel de Minecraft. Non approuvé par Mojang ou Microsoft, ni associé à eux.',
  },
};
