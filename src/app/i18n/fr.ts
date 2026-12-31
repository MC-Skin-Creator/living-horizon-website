import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('fr');

export const fr: Messages = {
  meta: {
    title: 'Living Horizon – Mod Minecraft pour les créatures et joueurs lointains',
    description:
      "Living Horizon est un mod Minecraft qui garde les mobs, les villageois, les oiseaux et les autres joueurs en vie à l'horizon, au-delà de ta distance d'affichage et sur le terrain lointain de Distant Horizons et Voxy. En solo, en LAN et sur serveur. Fabric, Quilt, NeoForge et Forge. En bêta.",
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
        'Comment Living Horizon fonctionne avec les autres mods Minecraft : terrain lointain, shaders, performances et mods de créatures. Ce qui marche, ce qui a un problème connu, et ce qui attend un testeur.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Les modpacks Minecraft qui embarquent Living Horizon, avec leurs liens de téléchargement sur CurseForge et Modrinth.',
    },
    changelog: {
      title: 'Mises à jour',
      description: 'Chaque version de Living Horizon et ce qui a changé.',
    },
    testing: {
      title: 'Versions de test',
      description:
        "La dernière version de test de Living Horizon, avant sa sortie : télécharge-la pour ta version du jeu et ton loader, et vois ce qu'elle apporte.",
    },
    support: {
      title: 'Soutenir le projet',
      description:
        "Les façons d'aider Living Horizon : faire un don, lui donner une étoile sur GitHub, le tester sur ta config, contribuer ou en parler.",
    },
  },

  hero: {
    scene:
      "Illustration : un horizon au crépuscule, fait de collines en blocs où villageois, animaux, cavaliers et autres joueurs sont toujours en vie au loin, sous un vol d'oies.",
    news: 'Désormais sur le terrain de Lodistance, Far View et Ecstatic',
    tagline: 'Donne vie',
    taglineAccent: 'au lointain.',
    lede: {
      before:
        "Animaux, villageois, oiseaux et autres joueurs continuent de vivre à l'horizon, bien au-delà de ta distance d'affichage, directement sur le terrain lointain de",
      after: ', ou en vanilla. En solo, en LAN et sur serveur.',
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
    title: "Dépasse la limite de la distance d'affichage.",
    accent: 'Des créatures aussi loin que tu veux, sans alourdir ton jeu.',
    text: "Minecraft arrête d'afficher les mobs et les joueurs à quelques chunks de toi, et les mods de terrain lointain laissent le paysage vide au-delà. Living Horizon les affiche aussi loin que tu le choisis, en images simplifiées qui coûtent peu.",
    diagram:
      "Schéma : sans Living Horizon, les mobs n'existent que dans ta distance d'affichage et le terrain lointain est vide. Avec, les mobs, les joueurs et les oiseaux vivent sur tout le terrain lointain, jusqu'à l'horizon.",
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
    accent: "au-delà de ta distance d'affichage.",
    text: 'Les mobs, les joueurs, les joueurs déconnectés et les oiseaux, dessinés par ton propre jeu et assez légers pour tout laisser activé.',
    stats: [
      { value: '512', label: "blocs par défaut, jusqu'à Illimité" },
      { value: '5', label: 'mods de terrain lointain pris en charge' },
      { value: '0', label: 'modification de ton monde' },
      { value: '14', label: 'langues' },
    ],
    near: 'De près : le mob complet',
    far: 'De loin : une image simplifiée',
    items: {
      mobs: {
        title: 'Créatures lointaines',
        lines: bullets([
          [
            "Affiche toutes les créatures au-delà de ta distance d'affichage, même celles des autres mods : 512 blocs par défaut, jusqu'à ",
            { em: 'Illimité' },
            ' avec ',
            { em: "Distance d'affichage des créatures" },
            '.',
          ],
          [
            "Affiche chacune là où ton jeu ou le serveur l'a vue pour la dernière fois ; la vraie créature prend le relais quand tu t'approches.",
          ],
          [
            "Les fait marcher sur le sol de Voxy, de Distant Horizons et d'autres mods de terrain lointain, cachées derrière leurs collines et dans leur brouillard (voir ",
            { link: 'compatibilitySection', text: 'Compatibilité' },
            ').',
          ],
          [
            "Peuple les terres que personne n'a explorées de créatures devinées, calculées à partir de la seed : elles peuvent être différentes une fois sur place (",
            { em: 'Créatures devinées' },
            ').',
          ],
          [
            "Juste pour le décor : les fermes, l'apparition des créatures et leur limite fonctionnent comme sans le mod.",
          ],
        ]),
        where:
          "Partout. Sur un serveur avec le mod, même les créatures que tu n'as jamais croisées.",
      },
      players: {
        title: 'Joueurs lointains',
        lines: bullets([
          [
            "Affiche tous les autres joueurs où qu'ils soient, avec leur skin, leur équipement et leur monture, et les fait se déplacer avec fluidité.",
          ],
          ['Les montre à cheval, en bateau ou en plein vol avec des élytres.'],
          [
            "Laisse le propriétaire du serveur choisir jusqu'où, seulement entre coéquipiers, et quels joueurs ou dimensions restent cachés (voir les ",
            { link: 'serverSettings', text: 'réglages du serveur' },
            ').',
          ],
          [
            "N'affiche jamais les joueurs en mode spectateur ni les joueurs invisibles. Les joueurs qui n'ont pas le mod peuvent quand même se connecter.",
          ],
        ]),
        where: 'En LAN, et sur les serveurs avec le mod.',
      },
      offline: {
        title: 'Joueurs déconnectés',
        lines: bullets([
          [
            'Garde un joueur qui se déconnecte là où il est parti, avec son pseudo, ',
            { em: '(hors ligne)' },
            ' et la date de son dernier passage.',
          ],
          [
            "Le laisse vivre sa journée : il se promène, s'assoit, pêche, s'abrite de la pluie et dort la nuit.",
          ],
          [
            "Le fait te regarder, s'accroupir quand tu t'accroupis et lever son bouclier quand des monstres approchent.",
          ],
          [
            'Juste pour le décor : les créatures les ignorent, et tu peux les bousculer pour les écarter.',
          ],
        ]),
        where: 'Partout. Sur un serveur avec le mod, tous les joueurs qui y ont déjà joué.',
      },
      birds: {
        title: 'Oiseaux',
        lines: bullets([
          [
            "Remplit le ciel de volées, d'oies en V, de rapaces, de mouettes et de canards, et de chauves-souris la nuit.",
          ],
          [
            "Les pose sur les arbres, les toits, les champs, les plages et les mares ; ils s'éparpillent quand tu t'approches.",
          ],
          ["Les dessine seulement sur ton écran : rien n'est ajouté à ton monde."],
          ['Te laisse choisir quelles espèces volent dans ', { em: "Types d'oiseaux..." }, '.'],
        ]),
        where: 'Partout, rien à régler.',
      },
      light: {
        title: 'Images simplifiées et performances',
        lines: bullets([
          [
            'Change les créatures, les véhicules, les joueurs et les oiseaux lointains en images simplifiées : de loin, on ne voit pas la différence, pour une fraction du coût.',
          ],
          [
            'Les fait pivoter en douceur quand tu en fais le tour, éclairées comme le monde par les packs de shaders comme Photon.',
          ],
          [
            'Saute les créatures cachées derrière les collines, et joue des animations simples au lieu de leur IA : baisse ta distance de simulation et garde un monde vivant.',
          ],
          [
            "Règle tout d'un coup avec un ",
            { em: 'Préréglage' },
            ', de ',
            { em: 'Bas' },
            ' à ',
            { em: 'Ultra' },
            '. Attention : mettre ',
            { em: 'Créatures max' },
            ' et ',
            { em: "Distance d'affichage des créatures" },
            ' sur ',
            { em: 'Illimité' },
            ' en même temps peut faire planter le jeu.',
          ],
        ]),
        where: 'Tout tourne sur ton jeu. Le serveur ne fait que partager des positions.',
      },
    },
  },

  compare: {
    eyebrow: 'Avant / après',
    title: 'Même vue.',
    accent: 'Un seul mod.',
    text: 'Fais glisser la poignée : à gauche le terrain lointain est vide, à droite Living Horizon le remplit de vie.',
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
        text: "Avec un pack de shaders, distance d'affichage et de simulation à 12 : les animaux sont de retour sur les collines lointaines.",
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
    'nether-piglins': "Chaque piglin, de l'autre côté de la lave.",
    'endermen-islands':
      "Des endermen sur chaque île de l'End, devinés là où personne n'est jamais allé.",
    'distant-players': 'Tes amis restent visibles à toute distance, si le serveur a aussi le mod.',
    'offline-players':
      'Les joueurs déconnectés restent là où ils sont partis, et continuent de vivre.',
    birds: "Des nuées d'oiseaux traversent le ciel.",
    'works-with': 'Marche avec Voxy, Distant Horizons et les packs de shaders.',
  },

  servers: {
    eyebrow: 'Multijoueur',
    title: 'Installe-le sur ton serveur',
    accent: 'pour voir tous les joueurs, partout.',
    text: 'Le même jar tourne sur le serveur. Il partage chaque joueur, les mobs autour de lui et les joueurs déconnectés avec tous ceux qui ont le mod.',
    cover: 'Le titre Living Horizon devant une foule de têtes de joueurs et de mobs.',
    matrixTitle: 'Ce que tu vois, selon où tu joues',
    matrixText: "Tout marche en solo. Sur un serveur, c'est le mod côté serveur qui fait le reste.",
    matrixLabel: 'Fonctionnalités selon le mode de jeu',
    feature: 'Fonctionnalité',
    places: ['Solo', 'Monde LAN', 'Serveur avec le mod', 'Serveur sans le mod'],
    rows: {
      mobs: "Mobs à l'horizon",
      players: 'Joueurs à toute distance',
      offline: 'Joueurs déconnectés',
      unexplored: 'Mobs devinés à partir de la graine',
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
        text: 'Les joueurs sans le mod peuvent toujours rejoindre. Le serveur ne leur envoie rien.',
      },
      tell: {
        title: 'Préviens tes joueurs',
        text: 'Le serveur partage la position de chaque joueur avec les joueurs qui ont le mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilité',
    title: 'Fait pour aller avec',
    accent: 'ton mod de terrain lointain.',
    text: "Living Horizon complète les mods de terrain lointain ci-dessous : les mobs et les joueurs marchent sur leur sol, se cachent derrière leurs collines et baignent dans leur brouillard. Il les détecte tout seul, et sans eux le monde reste vivant au-delà de ta distance d'affichage.",
    cards: {
      dh: {
        text: 'À partir de la 2.3. Les mobs et les joueurs sur son terrain, derrière ses collines.',
      },
      voxy: { text: 'Les mobs et les joueurs sur son terrain, même avec un pack de shaders.' },
      lodistance: { text: 'Fabric, Minecraft 26.3, avec OpenGL et sans shaders.' },
      farView: { text: 'Forge et NeoForge, Minecraft 1.20.1 à 1.21.4. Les mobs sur son terrain.' },
      ecstatic: { text: 'NeoForge, Minecraft 1.21.1, en solo. Les mobs sur son terrain.' },
      bobby: {
        text: "Les mobs et les joueurs sur le terrain qu'il garde au-delà de la distance d'affichage du serveur.",
      },
      iris: { text: 'Les packs de shaders marchent, comme Photon et Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: "Pas besoin de mod de terrain lointain : baisse ta distance d'affichage et de simulation, et vois quand même un monde vivant.",
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Et tes autres mods ?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod listé : shaders, performances, mods de créatures. Ce qui marche, et ce qui attend encore un testeur.',
          many: '{n} de mods listés : shaders, performances, mods de créatures. Ce qui marche, et ce qui attend encore un testeur.',
          other:
            '{n} mods listés : shaders, performances, mods de créatures. Ce qui marche, et ce qui attend encore un testeur.',
        }),
      link: 'Voir les mods compatibles',
    },
    request: {
      title: 'Tu veux que ton mod de terrain lointain soit pris en charge ?',
      text: 'Ouvre une issue avec le mod et ta version du jeu : elle est prête à remplir.',
      link: 'Le demander',
    },
    matrixTitle: 'Versions de Minecraft et loaders',
    matrixText: 'Un jar par version du jeu et par loader.',
    report: 'Tu en as testé un ? Dis-le-nous',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} build, pour ${range}.`,
        many: `{n} de builds, pour ${range}.`,
        other: `{n} builds, pour ${range}.`,
      }),
    keyUntested: 'Se lance, testeurs recherchés',
    table: 'Tableau de compatibilité',
    untested: 'Se lance dans le jeu, pas encore vu fonctionner dans un monde',
    noBuild: 'Pas de build',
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
          one: '{n} build attend encore un premier testeur',
          many: '{n} de builds attendent encore un premier testeur',
          other: '{n} builds attendent encore un premier testeur',
        }),
      report: 'Faire un retour',
      /** The link to the testing page. */
      builds: 'Récupérer la version de test',
    },
    code: {
      title: 'Contribuer',
      text: "Le code, les corrections et les traductions arrivent sous forme de pull requests sur GitHub. L'IA est la bienvenue, tant que tu lis, comprends et testes ce qu'elle écrit.",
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
    title: 'Des sorties fréquentes,',
    accent: 'des correctifs rapides.',
    text: 'Directement tiré du journal des modifications du projet, sur GitHub.',
    textEnglish: 'Directement tiré du journal des modifications du projet, sur GitHub, en anglais.',
    latest: 'Dernière',
    release: 'Release',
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
    releases: 'Toutes les releases',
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
        q: "C'est seulement visuel ? Ça casse les fermes à mobs ?",
        a: [
          [
            "C'est seulement visuel, sans IA. Les vrais mobs marchent comme sans le mod : les fermes, l'apparition des mobs et leur limite ne changent pas. Tu ne peux pas frapper un mob lointain.",
          ],
        ],
      },
      real: {
        q: 'Les mobs lointains sont-ils de vrais mobs, ou placés au hasard ?',
        a: [
          [
            "Ce sont de vrais mobs, là où ton jeu ou le serveur les a vus pour la dernière fois. Un mob mort ou disparu depuis peut encore s'afficher jusqu'à ce que tu t'en approches. Il est alors oublié.",
          ],
        ],
      },
      simulation: {
        q: "Quelle différence avec une distance de simulation ou d'entités plus grande ?",
        a: [
          [
            "Une distance de simulation plus grande fait tourner plus de vrais mobs au serveur, ce qui coûte cher, et il ne les envoie quand même que jusqu'à une certaine distance. Living Horizon dessine des copies que le serveur ne fait pas tourner : elles jouent des animations simples, et de loin elles deviennent des images simplifiées (",
            { em: 'Entités simplifiées' },
            ').',
          ],
        ],
      },
      range: {
        q: "Jusqu'où il affiche les mobs et les joueurs ?",
        a: [
          [
            "Les mobs : 512 blocs par défaut, jusqu'à ",
            { em: 'Illimitée' },
            ' avec ',
            { em: "Distance d'affichage des créatures" },
            ". Les joueurs, les bateaux et les véhicules : à n'importe quelle distance par défaut, ce que ",
            { em: "Distance d'affichage des joueurs" },
            ' et ',
            { em: "Distance d'affichage des entités" },
            " peuvent limiter. Un mob ne s'affiche qu'une fois que ton jeu ou le serveur l'a vu.",
          ],
        ],
      },
      mods: {
        q: 'Ça marche avec mon mod ?',
        a: [
          [
            'Très probablement. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris et les packs de shaders marchent avec (voir ',
            { link: 'compatibilitySection', text: 'Compatibilité' },
            "). Living Horizon ajoute seulement ses propres silhouettes : il ne change pas la façon dont les autres mods dessinent le monde. Les mods pas encore testés sont listés sous l'étiquette ",
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' sur GitHub. Si quelque chose casse, ouvre une ',
            { link: 'issues', text: 'issue' },
            ' avec le nom du mod et sa version.',
          ],
        ],
      },
      modMobs: {
        q: "Les mobs des autres mods s'affichent-ils de loin ?",
        a: [
          [
            "Oui, tant qu'ils utilisent le système d'entités de Minecraft. Si les entités d'un mod marchent trop différemment, demande qu'il soit pris en charge dans une ",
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
            "Non. Sans eux, les mobs et les joueurs lointains s'affichent sur le terrain du jeu, jusqu'à ta distance d'affichage. Avec l'un d'eux, ils s'affichent aussi sur son terrain lointain.",
          ],
        ],
      },
      frameRate: {
        q: 'Ça va baisser mes FPS ?',
        a: [
          [
            'Un peu : dessiner plus de mobs coûte des FPS. Si ton jeu ralentit, garde ',
            { em: 'Créatures simplifiées' },
            ' et ',
            { em: 'Entités simplifiées' },
            ' activés et choisis un ',
            { em: 'Préréglage' },
            ' plus bas. ',
            { em: 'Créatures max' },
            ' et ',
            { em: "Distance d'affichage des créatures" },
            ' tous les deux sur ',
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
            ' permet de choisir mob par mob.',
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
            "Non. Presque tout marche en solo, et tu peux rejoindre n'importe quel serveur avec. Mais les joueurs à n'importe quelle distance demandent le mod sur le serveur, qui partage alors plus de mobs et les joueurs déconnectés. Voir ",
            { link: 'serversSection', text: 'Multijoueur' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Ça marche sur les serveurs Paper ou Spigot ?',
        a: [
          [
            "Tu peux y jouer avec le mod, comme sur n'importe quel serveur sans lui. Le côté serveur ne tourne que sur Fabric, Quilt, NeoForge et Forge : un serveur Paper ou Spigot ne partage donc rien. Un plugin pour Paper est en discussion dans ",
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Je ne vois aucun mob ni joueur lointain. Pourquoi ?',
        a: [
          {
            list: [
              [
                'Les joueurs lointains demandent le mod sur le serveur. Son propriétaire peut aussi limiter qui est partagé (voir les ',
                { link: 'serverSettings', text: 'réglages du serveur' },
                ').',
              ],
              ["Sur un serveur sans le mod, seuls les mobs que tu as croisés s'affichent."],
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
      before:
        'Gratuit, un jar par version du jeu et par loader, pour ton jeu et ton serveur. Mets-le dans le dossier',
      after: "et l'horizon prend vie.",
    },
    latest: 'Dernière version',
    version: 'Version de Minecraft',
    loader: 'Loader',
    needs: { before: '· nécessite la', after: '' },
    untested:
      "Ce build se lance dans le jeu, mais personne n'a encore signalé l'avoir vu fonctionner dans un monde",
    jar: 'Télécharger le jar',
    releasePage: 'Voir la page de la release',
    sameJar: 'Le même jar va sur ton serveur',
    pick: 'Choisis ton fichier sur la page de la release ou sur CurseForge.',
    total: 'Téléchargements, toutes plateformes',
    count: (n: number) =>
      p(n, {
        one: '{n} téléchargement',
        many: '{n} de téléchargements',
        other: '{n} téléchargements',
      }),
    noCount: 'Téléchargements indisponibles',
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
    text: 'Les packs qui embarquent Living Horizon. Tu en as fait un avec ? Il apparaîtra ici tout seul.',
    by: (authors: string) => `par ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Télécharger sur ${platform}`,
    none: "Aucun modpack n'embarque encore Living Horizon. Le tien pourrait être le premier.",
    loading: 'Les modpacks apparaissent ici dans un instant.',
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
    title: 'Va bien',
    accent: 'avec tes mods.',
    text: "Tiré directement du projet sur GitHub, à jour au fil des tests : ce qui marche, ce qui a un problème connu, et ce qui attend encore quelqu'un pour l'essayer. Les notes sont en anglais.",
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
      link: 'Signaler un mod',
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
    text: "Les versions de test sortent dès qu'un changement est prêt, pour chaque version du jeu et chaque loader. Dis-nous ce que tu trouves : c'est ce qui décide de la date de sortie.",
    latest: 'Dernière version de test',
    badge: 'Version de test',
    warning:
      "Ce n'est pas une version finale : elle peut casser des choses. Sauvegarde tes mondes avant de l'essayer.",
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
      link: 'Signaler la compatibilité',
    },
    contribute: {
      title: 'Traduire ou contribuer',
      text: 'Le code, les corrections et les traductions arrivent sous forme de pull requests sur GitHub.',
      link: 'Guide de contribution',
    },
    share: {
      title: 'Parles-en',
      text: "Partage tes captures d'écran, parles-en à tes amis, et dis sur le Discord ce que tu aimerais voir ensuite.",
      link: 'Rejoindre le Discord',
    },
    thanks: 'Merci de jouer avec Living Horizon !',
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
