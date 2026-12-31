import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('fr');

export const fr: Messages = {
  meta: {
    title: 'Living Horizon – Mod Minecraft pour les créatures et joueurs lointains',
    description:
      "Living Horizon est un mod Minecraft qui affiche les créatures, les joueurs et les oiseaux bien au-delà de ta distance d'affichage, aussi sur le terrain de Distant Horizons et de Voxy. En solo, en LAN et sur serveur. Pour Fabric, Quilt, NeoForge et Forge. En bêta.",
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
    mods: {
      title: 'Mods compatibles',
      description:
        "Les mods Minecraft qui marchent avec Living Horizon, ceux qui ont un problème connu et ceux que personne n'a encore testés : terrain lointain, shaders, performances et nouvelles créatures.",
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
        "Essaie la prochaine version de Living Horizon avant sa sortie : télécharge la dernière version de test pour ta version du jeu et ton loader, et vois ce qu'elle apporte.",
    },
    support: {
      title: 'Soutenir le projet',
      description:
        "Les façons d'aider Living Horizon : faire un don, lui donner une étoile sur GitHub, le tester sur ta config, contribuer ou en parler.",
    },
  },

  hero: {
    scene:
      "Illustration : des collines au crépuscule, avec des villageois, des animaux, des cavaliers et d'autres joueurs au loin, et des oies dans le ciel.",
    news: 'Désormais sur le terrain de Lodistance, Far View et Ecstatic',
    tagline: 'Donne vie',
    taglineAccent: 'au lointain.',
    lede: {
      before:
        'Tu vois les créatures, les oiseaux et les autres joueurs de loin, sur le terrain du jeu ou sur le terrain lointain de',
      after: ", bien au-delà de ta distance d'affichage. En solo, en LAN et sur serveur.",
    },
    facts: 'Le projet en bref',
    latest: 'Dernière version',
    updated: 'Mis à jour',
    downloads: 'Téléchargements',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    sourceCode: 'Code source',
    whatsNew: 'Nouveautés',
    platforms: 'Disponible sur',
  },

  concept: {
    eyebrow: 'Le principe',
    // \u2060 keeps "au-delà" on one line.
    title: "Des créatures au-\u2060delà de ta distance d'affichage,",
    accent: 'aussi loin que tu veux.',
    text: "Minecraft arrête d'afficher les créatures et les joueurs à quelques chunks de toi, et les mods de terrain lointain laissent le paysage vide au-delà. Living Horizon les affiche aussi loin que tu le choisis, en images simplifiées, légères pour ton jeu.",
    diagram:
      "Schéma : sans Living Horizon, tu ne vois les créatures que dans ta distance d'affichage, et le terrain lointain est vide. Avec, tu vois les créatures, les joueurs et les oiseaux sur tout le terrain lointain, jusqu'à l'horizon.",
    you: 'Toi',
    renderDistance: "Distance d'affichage / de simulation",
    farTerrain: 'Terrain lointain ·',
    horizon: 'Horizon',
    without: { before: '', mark: 'Sans', after: 'Living Horizon' },
    with: { before: '', mark: 'Avec', after: 'Living Horizon' },
    empty: 'vide',
  },

  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Tout ce qui vit',
    accent: "au-\u2060delà de ta distance d'affichage.",
    text: 'Les créatures, les joueurs, les joueurs déconnectés et les oiseaux, assez légers pour tout laisser activé en permanence.',
    stats: [
      { value: '512', label: 'blocs par défaut pour les créatures, ou sans limite' },
      { value: '6', label: 'mods de terrain lointain pris en charge' },
      { value: '0', label: 'modification de ton monde' },
      { value: '14', label: 'langues' },
    ],
    near: 'De près : la créature complète',
    far: 'De loin : une image simplifiée',
    items: {
      mobs: {
        title: 'Créatures lointaines',
        lines: bullets([
          [
            "Tu vois les créatures bien au-delà de ta distance d'affichage, celles des autres mods aussi : 512 blocs par défaut, jusqu'à ",
            { em: 'Illimitée' },
            ' avec ',
            { em: "Distance d'affichage des créatures" },
            '.',
          ],
          [
            "Chacune s'affiche là où ton jeu ou le serveur l'a vue pour la dernière fois. La vraie créature prend le relais quand tu t'approches.",
          ],
          [
            "Elles marchent sur le terrain de Voxy, de Distant Horizons et d'autres mods de terrain lointain (voir ",
            { link: 'compatibilitySection', text: 'Compatibilité' },
            ').',
          ],
          [
            "Les terres que personne n'a explorées ont aussi leurs créatures, devinées à partir de la seed (",
            { em: 'Créatures devinées' },
            '). Elles peuvent être différentes, ou absentes, une fois sur place.',
          ],
          [
            "Elles sont seulement visuelles : les fermes, l'apparition des créatures et leur limite fonctionnent comme sans le mod.",
          ],
        ]),
        where:
          "Partout. Sur un serveur avec le mod, même les créatures que tu n'as jamais croisées.",
      },
      players: {
        title: 'Joueurs lointains',
        lines: bullets([
          [
            "Tu vois les autres joueurs de loin, avec leur skin, leur équipement et leur monture : 4 000 blocs par défaut, jusqu'à ",
            { em: 'Illimitée' },
            ' avec ',
            { em: "Distance d'affichage des joueurs" },
            '.',
          ],
          ['Tu les vois à cheval, en bateau ou en plein vol avec des élytres.'],
          [
            "Le propriétaire du serveur choisit ce qui est partagé : jusqu'où, avec les coéquipiers seulement, et quels joueurs et dimensions restent cachés (voir les ",
            { link: 'serverSettings', text: 'réglages du serveur' },
            ').',
          ],
          [
            "Les joueurs en mode spectateur et les joueurs invisibles ne s'affichent jamais. Les joueurs sans le mod peuvent quand même rejoindre.",
          ],
        ]),
        where: 'En LAN, et sur les serveurs avec le mod.',
      },
      offline: {
        title: 'Joueurs déconnectés',
        lines: bullets([
          [
            'Les joueurs qui se déconnectent restent là où ils sont partis, avec leur pseudo, ',
            { em: '(hors ligne)' },
            ' et la date de leur dernier passage.',
          ],
          ["Ils se promènent, s'assoient, pêchent, s'abritent de la pluie et dorment la nuit."],
          [
            "Ils te regardent quand tu les regardes, s'accroupissent quand tu t'accroupis et lèvent leur bouclier quand des monstres approchent.",
          ],
          [
            'Ils sont seulement visuels : les créatures les ignorent, et tu peux les bousculer pour les écarter.',
          ],
        ]),
        where: 'Partout. Sur un serveur avec le mod, même ceux partis avant ton arrivée.',
      },
      birds: {
        title: 'Oiseaux',
        lines: bullets([
          [
            'Des oiseaux de toutes sortes survolent les terres, des oies en V aux mouettes sur la côte. La nuit, les chauves-souris sortent.',
          ],
          [
            "Ils se posent sur les arbres, les toits, les champs, les plages et les mares, et s'éparpillent quand tu t'approches.",
          ],
          ["Personne d'autre ne les voit : rien n'est ajouté à ton monde."],
          ['Dans ', { em: "Types d'oiseaux..." }, ', tu choisis quelles espèces volent.'],
        ]),
        where: 'Partout, rien à régler.',
      },
      light: {
        title: 'Images simplifiées et performances',
        lines: bullets([
          [
            'De loin, les créatures, les véhicules, les joueurs et les oiseaux deviennent des images simplifiées. Elles coûtent bien moins à afficher, donc tu peux en voir beaucoup plus.',
          ],
          [
            'Les images pivotent en douceur quand tu en fais le tour, et les packs de shaders comme Photon les éclairent comme le reste du monde.',
          ],
          [
            "Les créatures lointaines n'ont pas d'IA, seulement des animations simples : tu peux baisser ta distance de simulation et voir quand même un monde vivant.",
          ],
          [
            'Un ',
            { em: 'Préréglage' },
            ', de ',
            { em: 'Patate' },
            ' à ',
            { em: 'Ultra' },
            ", règle tout d'un coup. Attention : ",
            { em: 'Créatures max' },
            ' et ',
            { em: "Distance d'affichage des créatures" },
            ' toutes deux sur ',
            { em: 'Illimité' },
            ' peuvent faire planter le jeu.',
          ],
        ]),
        where: 'Tout tourne dans ton jeu. Le serveur ne partage que des positions.',
      },
    },
  },

  compare: {
    eyebrow: 'Avant / après',
    title: 'La même vue,',
    accent: 'sans et avec le mod.',
    text: "Fais glisser la poignée : à gauche, le lointain est vide. À droite, il est plein de créatures, de joueurs et d'oiseaux.",
    tabs: 'Scènes',
    shots: {
      valley: {
        title: 'Vallée',
        text: 'Des troupeaux de moutons, de vaches et de cochons remplissent la vallée.',
      },
      village: {
        title: 'Village',
        text: 'Un village à 1 500 blocs, avec ses villageois et leur golem de fer.',
      },
      pillagers: {
        title: 'Pillards',
        text: 'Une patrouille de pillards sur une crête, à 250 blocs.',
      },
      ghasts: {
        title: 'Nether',
        text: "Des ghasts dérivent au-dessus de la lave, bien au-delà de ta distance d'affichage.",
      },
      endermen: { title: 'End', text: "Des endermen parcourent une île de l'End." },
      'offline-players': {
        title: 'Joueurs déconnectés',
        text: 'Un camp dont les joueurs se sont déconnectés : ils continuent de vivre là où ils sont partis.',
      },
      birds: { title: 'Oiseaux', text: "Des nuées d'oiseaux traversent le ciel." },
      shaders: {
        title: 'Shaders',
        text: "Avec un pack de shaders, distance d'affichage et de simulation à 12 : des animaux s'affichent sur les collines lointaines.",
      },
      vanilla: {
        title: 'Vanilla',
        text: "Sans shaders, distance d'affichage et de simulation à 12 : des troupeaux de vaches et de chevaux remplissent les plaines lointaines.",
      },
    },
    shotWithout: (text: string) => `Capture d'écran en jeu sans Living Horizon. ${text}`,
    shotWith: (text: string) => `Capture d'écran en jeu avec Living Horizon. ${text}`,
    badgeWithout: 'Sans le mod',
    badgeWith: 'Avec Living Horizon',
    slider: 'Déplace pour comparer la vue sans et avec Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      "Les créatures vivent au-delà de ta distance d'affichage, sur le terrain de Voxy ou de Distant Horizons.",
    'village-1500-blocks': 'Un village et ses villageois, à 1 500 blocs.',
    'pillager-patrol': "Repère une patrouille de pillards avant qu'elle ne te voie.",
    'wild-horses-spyglass': 'Trouve un cheval sauvage à la longue-vue, à des centaines de blocs.',
    'distance-is-yours':
      "Tu choisis jusqu'où tu vois les créatures : 3 000 blocs, plus, ou sans aucune limite.",
    'nether-ghasts': "Des ghasts dérivent dans le Nether, bien au-delà de ta distance d'affichage.",
    'nether-piglins': "Des piglins, de l'autre côté de la lave.",
    'endermen-islands':
      "Des endermen sur les îles lointaines de l'End : une supposition, pas leur position réelle.",
    'distant-players': 'Tes amis restent visibles à toute distance, si le serveur a aussi le mod.',
    'offline-players':
      'Les joueurs déconnectés restent là où ils sont partis, et continuent de vivre.',
    birds: "Des nuées d'oiseaux traversent le ciel.",
    'works-with': 'Marche avec Voxy, Distant Horizons et les packs de shaders.',
  },

  servers: {
    eyebrow: 'Multijoueur',
    title: 'Installe-le sur ton serveur',
    accent: 'pour voir les autres joueurs de loin.',
    text: 'Le même fichier va sur le serveur. Le serveur partage alors chaque joueur, les créatures autour de lui et les joueurs déconnectés avec tous ceux qui ont le mod.',
    cover: 'Le titre Living Horizon devant une foule de têtes de joueurs et de créatures.',
    matrixTitle: 'Ce que tu vois dépend de là où tu joues',
    matrixText:
      'Tout marche en solo. Sur un serveur, certaines fonctionnalités demandent le mod sur le serveur.',
    matrixLabel: 'Fonctionnalités selon le mode de jeu',
    feature: 'Fonctionnalité',
    places: ['Solo', 'Monde LAN', 'Serveur avec le mod', 'Serveur sans le mod'],
    rows: {
      mobs: "Créatures à l'horizon",
      players: 'Joueurs à toute distance',
      offline: 'Joueurs déconnectés',
      unexplored: 'Créatures devinées à partir de la seed',
      birds: 'Oiseaux',
    },
    cells: {
      mobsMet: 'Seulement les créatures croisées',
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
    title: 'Marche avec',
    accent: 'ces mods de terrain lointain.',
    text: "Tu vois les créatures et les joueurs sur le terrain lointain des mods ci-dessous, sans rien régler. Sans eux, tu les vois sur le terrain du jeu, jusqu'à ta distance d'affichage.",
    cards: {
      dh: {
        text: 'Version 2.3 et plus. Les créatures et les joueurs sur son terrain.',
      },
      voxy: { text: 'Les créatures et les joueurs sur son terrain, même avec un pack de shaders.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Les créatures et les joueurs sur son terrain, avec OpenGL et sans shaders.',
      },
      farView: {
        text: 'Forge et NeoForge, Minecraft 1.20.1 à 1.21.4. Les créatures sur son terrain.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, en solo. Les créatures sur son terrain, sans shaders.',
      },
      bobby: {
        text: "Les créatures et les joueurs sur le terrain qu'il garde au-delà de la distance d'affichage du serveur.",
      },
      iris: { text: 'Les packs de shaders marchent, comme Photon et Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: "Pas besoin de mod de terrain lointain : baisse ta distance de simulation et vois quand même un monde vivant, jusqu'à ta distance d'affichage.",
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Et tes autres mods ?',
      text: (n: number) =>
        p(n, {
          one: "{n} mod listé : shaders, performances, nouvelles créatures. Vois ce qui marche et ce que personne n'a encore testé.",
          many: "{n} de mods listés : shaders, performances, nouvelles créatures. Vois ce qui marche et ce que personne n'a encore testé.",
          other:
            "{n} mods listés : shaders, performances, nouvelles créatures. Vois ce qui marche et ce que personne n'a encore testé.",
        }),
      link: 'Voir les mods compatibles',
    },
    request: {
      title: 'Tu veux que ton mod de terrain lointain soit pris en charge ?',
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
    title: 'Une bêta,',
    accent: 'construite avec ses joueurs.',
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
      text: "Questions, nouveautés, captures d'écran et entraide, avec l'auteur et d'autres joueurs.",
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
    title: 'Des questions ?',
    accent: 'Des réponses.',
    text: 'Ce que les joueurs demandent le plus souvent. Pour le reste, demande sur le Discord.',
    groups: {
      how: 'Comment ça marche',
      compatibility: 'Compatibilité',
      performance: 'Performances et réglages',
      multiplayer: 'Multijoueur',
      downloads: 'Téléchargements et licence',
      ai: 'IA',
    },
    questions: questions({
      visual: {
        q: "C'est seulement visuel ? Ça casse les fermes à créatures ?",
        a: [
          [
            "Seulement visuel : les créatures lointaines n'ont pas d'IA, et tu ne peux pas les frapper. Les fermes, l'apparition des créatures et leur limite fonctionnent comme sans le mod.",
          ],
        ],
      },
      real: {
        q: 'Les créatures lointaines sont-elles de vraies créatures, ou placées au hasard ?',
        a: [
          [
            "Ce sont de vraies créatures, là où ton jeu ou le serveur les a vues pour la dernière fois. Une créature morte ou disparue depuis peut encore s'afficher jusqu'à ce que tu t'en approches. Dans les terres que personne n'a explorées, elles sont devinées à partir de la seed : elles peuvent être différentes, ou absentes, une fois sur place.",
          ],
        ],
      },
      simulation: {
        q: "Quelle différence avec une distance de simulation ou d'entités plus grande ?",
        a: [
          [
            "Living Horizon ne fait tourner aucune vraie créature. Une distance de simulation plus grande en ajoute au serveur, ce qui coûte cher, et il ne les envoie quand même que jusqu'à une certaine distance. Living Horizon affiche des copies à la place : elles jouent des animations simples, et de loin elles deviennent des images simplifiées (",
            { em: 'Entités simplifiées' },
            ').',
          ],
        ],
      },
      range: {
        q: "Jusqu'où il affiche les créatures et les joueurs ?",
        a: [
          [
            "Les créatures : 512 blocs par défaut, jusqu'à ",
            { em: 'Illimitée' },
            ' avec ',
            { em: "Distance d'affichage des créatures" },
            '. Les joueurs, les bateaux et les véhicules : 4 000 blocs par défaut, ce que ',
            { em: "Distance d'affichage des joueurs" },
            ' et ',
            { em: "Distance d'affichage des entités" },
            " peuvent changer. Une créature ne s'affiche qu'une fois que ton jeu ou le serveur l'a vue, ou comme une supposition dans les terres que personne n'a explorées.",
          ],
        ],
      },
      mods: {
        q: 'Ça marche avec mon mod ?',
        a: [
          [
            'Très probablement. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris et les packs de shaders marchent avec (voir ',
            { link: 'compatibilitySection', text: 'Compatibilité' },
            "). Living Horizon ajoute seulement ses créatures, ses joueurs et ses oiseaux lointains : il ne change pas la façon dont les autres mods affichent le monde. Les mods pas encore testés sont listés sous l'étiquette ",
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' sur GitHub. Si quelque chose casse, ouvre une ',
            { link: 'issues', text: 'issue' },
            ' avec le nom du mod et sa version.',
          ],
        ],
      },
      modMobs: {
        q: "Les créatures des autres mods s'affichent-elles de loin ?",
        a: [
          [
            "Oui, sauf si leur mod les fait d'une façon trop différente de Minecraft. Si l'une d'elles ne s'affiche pas, demande que son mod soit pris en charge dans une ",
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
            "Non. Sans eux, tu vois les créatures et les joueurs lointains sur le terrain du jeu, jusqu'à ta distance d'affichage. Avec l'un d'eux, tu les vois aussi sur son terrain lointain.",
          ],
        ],
      },
      frameRate: {
        q: 'Ça va baisser mes FPS ?',
        a: [
          [
            'Un peu : afficher plus de créatures coûte des FPS. Si ton jeu ralentit, garde ',
            { em: 'Créatures simplifiées' },
            ' et ',
            { em: 'Entités simplifiées' },
            ' activés et choisis un ',
            { em: 'Préréglage' },
            ' plus bas. ',
            { em: 'Créatures max' },
            ' et ',
            { em: "Distance d'affichage des créatures" },
            ' toutes deux sur ',
            { em: 'Illimité' },
            ' peuvent faire planter le jeu.',
          ],
        ],
      },
      choose: {
        q: "Je peux choisir ce qui s'affiche ?",
        a: [
          [
            'Oui. ',
            { em: 'Afficher les créatures' },
            ', ',
            { em: 'Afficher les joueurs' },
            ', ',
            { em: 'Joueurs déconnectés' },
            ' et ',
            { em: 'Afficher les oiseaux' },
            ' activent ou désactivent chaque partie. ',
            { em: 'Créatures et entités...' },
            ' permet de choisir créature par créature.',
          ],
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
            "Non : presque tout marche en solo, et tu peux rejoindre n'importe quel serveur avec. Mais pour voir les autres joueurs de loin, le serveur doit aussi avoir le mod. Il partage alors aussi plus de créatures et les joueurs déconnectés. Voir ",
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
        q: 'Je ne vois aucune créature ni aucun joueur au loin. Pourquoi ?',
        a: [
          {
            list: [
              [
                'Pour voir les joueurs lointains, le serveur doit aussi avoir le mod. Son propriétaire peut aussi limiter qui est partagé (voir les ',
                { link: 'serverSettings', text: 'réglages du serveur' },
                ').',
              ],
              [
                'Sur un serveur sans le mod, tu ne vois que les créatures que tu as croisées. Avec Voxy ou Distant Horizons, tu en vois aussi des devinées.',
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
        q: "Pourquoi il n'est plus sur Modrinth ?",
        a: [
          [
            "Living Horizon était sur Modrinth, non listé. J'ai demandé qu'il redevienne public, et après cette deuxième demande, Modrinth a rejeté le projet : on ne peut plus du tout l'y trouver. Je suis en discussion avec eux pour essayer de le faire revenir.",
          ],
          [
            'En attendant, les mêmes fichiers sont sur ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' et la ',
            { link: 'releases', text: 'page des versions sur GitHub' },
            ". Désolé pour tous ceux qui le récupéraient sur Modrinth : je n'aurais pas dû leur redemander.",
          ],
          [
            'Rejeté ne veut pas dire dangereux. Le code est public dans son ',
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
    title: 'Déjà dans des',
    accent: 'modpacks.',
    text: 'Ces packs contiennent Living Horizon. Tu en as fait un avec ? Il apparaîtra ici tout seul.',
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

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Tests',
    title: 'Essaie la prochaine version',
    accent: 'avant sa sortie.',
    text: "Les versions de test sortent dès qu'un changement est prêt, pour chaque version du jeu et chaque loader. Dis-nous ce que tu trouves : ce sont tes retours qui décident de la sortie.",
    latest: 'Dernière version de test',
    badge: 'Version de test',
    warning:
      "Cette version n'est pas finie : elle peut casser des choses. Sauvegarde tes mondes avant de l'essayer.",
    version: 'Version de Minecraft',
    loader: 'Loader',
    download: 'Télécharger le jar',
    allFiles: 'Tous les fichiers sur GitHub',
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
    title: 'Aide Living Horizon',
    accent: 'à grandir.',
    text: 'Living Horizon est gratuit et fait sur du temps libre. Chaque coup de main, un don ou quelques minutes, le fait avancer.',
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

  footer: {
    tagline:
      'Donne vie au lointain. Un mod pour Minecraft Java Edition, pour ton jeu et ton serveur.',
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
