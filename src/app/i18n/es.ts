import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/es.json';

const p = plural('es');

export const es: Messages = {
  meta: {
    title: 'Living Horizon – Distancia de renderizado de criaturas ilimitada para Minecraft',
    description:
      'Living Horizon es un mod de Minecraft con distancia de renderizado de criaturas ilimitada: todas las criaturas y todos los jugadores renderizados a cualquier distancia, de forma optimizada, fuera de tu distancia de renderizado y de simulación. Funciona con Voxy y Distant Horizons, en un jugador y en servidores. Para Fabric, Quilt, NeoForge y Forge. Ya en beta.',
  },

  language: {
    label: 'Idioma',
  },

  common: {
    download: 'Descargar',
    becomeTester: 'Hazte tester',
    needsTesters: 'Faltan testers',
    tested: 'Probado',
    seenWorking: 'Visto funcionando en un mundo',
    new: 'Nuevo',
    beta: 'Beta',
    changelog: 'Cambios',
    logo: (name: string) => `Logo de ${name}`,
  },

  nav: {
    label: 'Principal',
    tag: 'beta',
    menu: 'Menú',
    features: 'Funciones',
    mods: 'Mods',
    modpacks: 'Modpacks',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Pruebas',
    support: 'Apoyar',
    download: (version: string) => `Descargar v${version}`,
  },

  pages: {
    download: {
      title: 'Descargar',
      description:
        'Descarga Living Horizon para Fabric, Quilt, NeoForge o Forge: elige tu versión de Minecraft y llévate el archivo.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Ve criaturas y jugadores sobre los bloques renderizados por Voxy, más allá de tu distancia de simulación, con el mod Living Horizon para Minecraft.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Ve criaturas y jugadores sobre los bloques renderizados por Distant Horizons, más allá de tu distancia de simulación, con el mod Living Horizon para Minecraft.',
    },
    mods: {
      title: 'Mods compatibles',
      description:
        'Los mods de Minecraft que funcionan con Living Horizon, los que tienen un problema conocido y los que nadie ha probado todavía: bloques lejanos, shaders, rendimiento y nuevas criaturas.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Los modpacks de Minecraft que incluyen Living Horizon, con sus enlaces de descarga en CurseForge y Modrinth.',
    },
    changelog: {
      title: 'Cambios',
      description: 'Cada versión de Living Horizon y lo que cambió en ella.',
    },
    testing: {
      title: 'Versiones de prueba',
      description:
        'Versiones de prueba de Living Horizon: la próxima versión antes de su lanzamiento y versiones que añaden un solo cambio, como la compatibilidad con otro mod.',
    },
    support: {
      title: 'Apoya el proyecto',
      description:
        'Formas de ayudar a Living Horizon: donar, darle una estrella en GitHub, probarlo en tu configuración, contribuir o hablar de él.',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Criaturas y jugadores sobre los bloques renderizados por Farfield, sin shaders.',
    platform: {
      title: (n: string) => `Descargar en ${n}`,
      text: (n: string) =>
        `Living Horizon está en ${n}. Elige allí tu versión de Minecraft y tu loader.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Compatibilidad',
        title: 'Criaturas y jugadores',
        accent: 'sobre los bloques de Voxy.',
        text: 'Living Horizon muestra criaturas y jugadores más allá de tu distancia de simulación, sobre los bloques renderizados por Voxy.',
        lines: [
          'Shaders incluidos.',
          'Funciona en un jugador y en servidores.',
          'En un servidor sin el mod, Voxy permite que tu juego muestre criaturas estimadas. Al llegar pueden ser distintas o no estar.',
          'Cuantas más criaturas muestres, más FPS cuesta.',
          'Voxy es opcional: Living Horizon también funciona sin él.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Compatibilidad',
        title: 'Criaturas y jugadores',
        accent: 'sobre los bloques de Distant Horizons.',
        text: 'Living Horizon muestra criaturas y jugadores más allá de tu distancia de simulación, sobre los bloques renderizados por Distant Horizons.',
        lines: [
          'Distant Horizons 2.3 y posteriores.',
          'Funciona en un jugador y en servidores.',
          'En un servidor sin el mod, Distant Horizons permite que tu juego muestre criaturas estimadas. Al llegar pueden ser distintas o no estar.',
          'Cuantas más criaturas muestres, más FPS cuesta.',
          'Distant Horizons es opcional: Living Horizon también funciona sin él.',
        ],
      },
    },
  },

  hero: {
    scene:
      'Ilustración: colinas al atardecer, con aldeanos, animales, jinetes y otros jugadores a lo lejos, y gansos en el cielo.',
    news: 'Ahora funciona con Lodistance, Far View y Ecstatic',
    tagline: 'Distancia de renderizado',
    taglineAccent: 'de criaturas ilimitada.',
    lede: 'Ahora todas las criaturas y todos los jugadores se pueden renderizar a cualquier distancia, de forma optimizada, fuera de tu distancia de renderizado y de simulación.',
    works: {
      before: 'Funciona con',
      after: ',',
      more: 'también sobre los bloques que renderiza ese mod.',
    },
    facts: 'El proyecto de un vistazo',
    latest: 'Última',
    updated: 'Actualizado',
    downloads: 'Descargas',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    /** The hero's buttons, after Download: the GitHub repository and the changelog page. */
    whatsNew: 'Novedades',
    /** Beside the facts: the platforms the mod can be downloaded from. */
    platforms: 'Disponible en',
  },

  concept: {
    eyebrow: 'Qué hace',
    title: 'Supera el límite de la distancia de renderizado de entidades.',
    accent: 'Criaturas y jugadores hasta donde quieras.',
    text: 'Living Horizon renderiza las entidades más allá de la distancia de simulación del juego, de forma optimizada.',
    note: {
      mark: 'Ojo, no es simulación adicional.',
      text: 'Las criaturas lejanas son copias de las reales: sin IA, con animaciones simples y, a lo lejos, como imágenes simplificadas.',
    },
    diagram:
      'Diagrama: sin Living Horizon, solo ves criaturas dentro de tu distancia de simulación, y el terreno lejano está vacío. Con él, ves criaturas, jugadores y pájaros por todo el terreno lejano.',
    you: 'Tú',
    simulationDistance: 'Distancia de simulación',
    farTerrain: 'Terreno lejano ·',
    without: { before: '', mark: 'Sin', after: 'Living Horizon' },
    with: { before: '', mark: 'Con', after: 'Living Horizon' },
    empty: 'vacío',
  },

  features: {
    eyebrow: 'Funciones',
    title: 'Entidades renderizadas',
    accent: 'más allá de tu distancia de renderizado.',
    text: 'Las criaturas, los jugadores e incluso los pájaros se pueden renderizar en tu mundo, de forma optimizada.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      {
        value: '∞',
        label:
          'distancia de renderizado de las criaturas: solo depende de la potencia de tu equipo',
      },
      { value: '6', label: 'mods como Voxy y Distant Horizons compatibles' },
      { value: '0', label: 'cambios en tu mundo' },
      { value: '14', label: 'idiomas' },
    ],
    near: 'De cerca: la criatura en 3D',
    far: 'De lejos: una imagen simplificada',
    /** Each card: its title, short lines as the changelog writes them, and where it works. */
    items: {
      mobs: {
        title: 'Criaturas lejanas',
        lines: bullets([
          [
            'Todas las criaturas se renderizan fuera de tu distancia de simulación, también las de otros mods. No hay límite: hasta dónde puedes llegar depende de la potencia de tu equipo.',
            { settings: ['mobMaxDistance'] },
          ],
          [
            'Las criaturas lejanas son falsas: copias no simuladas de las reales. Cada una aparece donde tu juego o el servidor simuló o cargó la real por última vez. Cuando te acercas, la real la sustituye.',
          ],
          [
            'También funciona sobre los bloques que renderizan Voxy, Distant Horizons y otros mods similares (ver ',
            { link: 'compatibilitySection', text: 'Compatibilidad' },
            ').',
          ],
          [
            'Los chunks que nadie ha explorado también tienen criaturas, adivinadas a partir de la semilla. Pueden ser distintas, o no estar, cuando llegues.',
          ],
          [
            { strong: 'Solo visual' },
            ': las granjas de criaturas, su aparición y su límite no cambian. ',
            { link: 'faqSimulated', text: '¿Se simulan las criaturas lejanas?' },
          ],
        ]),
        where: 'En un jugador y en cualquier servidor.',
      },
      players: {
        title: 'Jugadores lejanos',
        lines: bullets([
          ['Los jugadores se renderizan a cualquier distancia.'],
          [
            'El dueño del servidor elige qué se comparte: hasta qué distancia, solo con los compañeros de equipo, y qué jugadores y dimensiones quedan ocultos (ver los ',
            { link: 'serverSettings', text: 'ajustes del servidor' },
            ').',
          ],
          ['Los jugadores en modo espectador y los invisibles nunca se renderizan.'],
          ['Los jugadores sin el mod también pueden entrar en el servidor.'],
        ]),
        where: 'En LAN y en servidores con el mod.',
      },
      offline: {
        title: 'Jugadores desconectados',
        lines: bullets([
          [
            'Los jugadores que se desconectan se quedan en tu mundo y pasean por él hasta que vuelve el jugador real.',
          ],
          ['Tienen comportamientos muy variados: descúbrelos tú mismo.'],
          [
            { strong: 'Solo visual' },
            ': solo se simulan en tu juego, y las criaturas los ignoran.',
          ],
        ]),
        where: 'En un jugador y en cualquier servidor.',
      },
      birds: {
        title: 'Pájaros',
        lines: bullets([
          [
            'Añade pájaros al cielo: bandadas, gansos, rapaces, gaviotas, patos, y murciélagos por la noche.',
          ],
          ['Tú eliges hasta dónde vuelan y cuáles aparecen.', { settings: ['birdMaxDistance'] }],
          [{ strong: 'Solo visual' }, ': nadie más los ve, y no se añade nada a tu mundo.'],
        ]),
        where: 'En un jugador y en cualquier servidor.',
      },
      light: {
        title: 'Renderizado optimizado',
        lines: bullets([
          [
            'A lo lejos, las criaturas, los jugadores, los vehículos y los pájaros se renderizan como imágenes simplificadas en vez de modelos 3D. Cuesta mucho menos, así que puedes ver muchos más.',
          ],
          [
            'Las criaturas lejanas no tienen IA, solo animaciones sencillas: puedes bajar tu distancia de simulación y seguir viendo criaturas a lo lejos.',
          ],
          [
            'Cuantas más criaturas renderizas, más FPS cuesta. Una plantilla lo ajusta todo de una vez.',
            { settings: ['preset'] },
          ],
        ]),
        where: 'Todo se ejecuta en tu juego. El servidor solo comparte posiciones.',
      },
    },
  },

  compare: {
    title: 'Antes / después',
    tabs: 'Escenas',
    shots: {
      valley: { title: 'Valle', text: 'Ovejas, vacas y cerdos por todo el valle.' },
      village: {
        title: 'Aldea',
        text: 'Una aldea a 1500 bloques, con sus aldeanos y su gólem de hierro.',
      },
      pillagers: {
        title: 'Saqueadores',
        text: 'Una patrulla de saqueadores, a 250 bloques.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Ghasts sobre la lava, fuera de la distancia de simulación.',
      },
      endermen: { title: 'End', text: 'Endermans en una isla del End.' },
      'offline-players': {
        title: 'Jugadores desconectados',
        text: 'Un campamento cuyos jugadores se desconectaron: se siguen viendo donde estaban.',
      },
      birds: { title: 'Pájaros', text: 'Bandadas de pájaros en el cielo.' },
    },
    shotWithout: (text: string) => `Captura del juego sin Living Horizon. ${text}`,
    shotWith: (text: string) => `Captura del juego con Living Horizon. ${text}`,
    badgeWithout: 'Sin el mod',
    badgeWith: 'Con Living Horizon',
    slider: 'Desliza para comparar la vista sin y con Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'Criaturas más allá de tu distancia de simulación, sobre los bloques que renderiza Voxy o Distant Horizons.',
    'village-1500-blocks': 'Una aldea y sus aldeanos, a 1500 bloques.',
    'pillager-patrol': 'Descubre una patrulla de saqueadores antes de que te vea.',
    'wild-horses-spyglass': 'Un caballo salvaje, encontrado con el catalejo a 345 bloques.',
    'distance-is-yours':
      'Tú eliges la distancia de renderizado de criaturas: 3000 bloques, más, o sin límite.',
    'nether-ghasts': 'Ghasts en el Nether, fuera de la distancia de simulación.',
    'nether-piglins': 'Piglins al otro lado de la lava.',
    'endermen-islands':
      'Endermans en las islas lejanas del End: una suposición, no su posición real.',
    'distant-players':
      'Tus amigos renderizados a cualquier distancia, si el servidor también tiene el mod.',
    'offline-players':
      'Los jugadores que se desconectaron se quedan donde estaban: caminan, se sientan y duermen.',
    birds: 'Bandadas de pájaros en el cielo.',
    'works-with': 'Funciona con Voxy, Distant Horizons y paquetes de shaders.',
  },

  servers: {
    eyebrow: 'Multijugador',
    title: 'Instálalo en tu servidor',
    accent: 'para ver a los jugadores a cualquier distancia.',
    text: 'Pon el mismo archivo en el servidor. Entonces comparte a cada jugador, las criaturas a su alrededor y los jugadores desconectados con todos los que tienen el mod.',
    cover:
      'El título de Living Horizon delante de una multitud de cabezas de jugadores y criaturas.',
    matrixTitle: 'Qué funciona, según dónde juegas',
    matrixText:
      'Todo funciona en un jugador. En un servidor, algunas funciones necesitan el mod en el servidor.',
    matrixLabel: 'Funciones según dónde se juega',
    feature: 'Función',
    places: ['Un jugador', 'Mundo en LAN', 'Servidor con el mod', 'Servidor sin el mod'],
    rows: {
      mobs: 'Criaturas lejanas',
      players: 'Jugadores a cualquier distancia',
      offline: 'Jugadores desconectados',
      unexplored: 'Criaturas adivinadas a partir de la semilla',
      birds: 'Pájaros',
    },
    cells: {
      mobsMet: 'Solo las criaturas que has visto',
      offlineEven: 'Incluso los que se fueron antes de que entraras',
      offlineSeen: 'Solo los que has visto irse',
    },
    yes: 'Sí',
    no: 'No',
    noOthers: 'No hay otros jugadores',
    notApplicable: 'No aplicable',
    notes: {
      install: {
        title: 'Pon el jar en la carpeta mods del servidor',
        text: 'El mismo archivo que para tu juego, más Fabric API en Fabric y Quilt. Nada que configurar.',
      },
      lan: {
        title: 'LAN: nada que instalar',
        text: 'Un mundo abierto en LAN lo comparte todo a través del juego del anfitrión.',
      },
      join: {
        title: 'Cualquiera puede entrar',
        text: 'Los jugadores sin el mod también pueden entrar. El mod no les envía nada.',
      },
      tell: {
        title: 'Avisa a tus jugadores',
        text: 'El servidor comparte la posición de cada jugador con los jugadores que tienen el mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilidad',
    title: 'Funciona con',
    accent: 'Voxy, Distant Horizons y más.',
    text: 'Ves criaturas y jugadores sobre los bloques que renderizan los mods de abajo, sin nada que configurar. Sin ninguno de ellos, los ves sobre los bloques del propio juego, hasta tu distancia de renderizado.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'Criaturas y jugadores dibujados sobre los bloques que renderiza Distant Horizons. Versión 2.3 y posteriores.',
      },
      voxy: {
        text: 'Criaturas y jugadores dibujados sobre los bloques que renderiza Voxy, también con paquetes de shaders.',
      },
      lodistance: {
        text: 'Criaturas y jugadores dibujados sobre los bloques que renderiza Lodistance. Fabric, Minecraft 26.3, con OpenGL y sin shaders.',
      },
      farView: {
        text: 'Criaturas dibujadas sobre los bloques que renderiza Far View. Forge y NeoForge, Minecraft 1.20.1 a 1.21.4.',
      },
      ecstatic: {
        text: 'Criaturas dibujadas sobre los bloques que renderiza Ecstatic. NeoForge, Minecraft 1.21.1, un jugador, sin shaders.',
      },
      bobby: {
        text: 'Criaturas y jugadores sobre los bloques que guarda más allá de la distancia de visión del servidor.',
      },
      iris: { text: 'Los paquetes de shaders funcionan, como Photon y Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'No hace falta ningún otro mod: baja tu distancia de simulación y sigue viendo criaturas y jugadores hasta tu distancia de renderizado.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: '¿Y tus otros mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod en la lista: shaders, rendimiento, nuevas criaturas. Mira qué funciona y qué no ha probado nadie todavía.',
          many: '{n} de mods en la lista: shaders, rendimiento, nuevas criaturas. Mira qué funciona y qué no ha probado nadie todavía.',
          other:
            '{n} mods en la lista: shaders, rendimiento, nuevas criaturas. Mira qué funciona y qué no ha probado nadie todavía.',
        }),
      link: 'Ver los mods compatibles',
    },
    /** A card under the mods: an issue, ready to fill in, asking for a far-terrain mod's support. */
    request: {
      title: '¿Quieres que otro mod de este tipo sea compatible?',
      text: 'Dinos qué mod usas y en qué versión del juego, en una issue de GitHub lista para rellenar.',
      link: 'Pídelo',
    },
    matrixTitle: 'Versiones de Minecraft y loaders',
    matrixText: 'Un jar por versión del juego y loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: '¿Has probado una? Cuéntanoslo',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} archivo, para Minecraft ${range}.`,
        many: `{n} archivos, para Minecraft ${range}.`,
        other: `{n} archivos, para Minecraft ${range}.`,
      }),
    keyUntested: 'Arranca, faltan testers',
    table: 'Tabla de compatibilidad',
    untested:
      'El juego arranca con este archivo, pero nadie nos ha dicho todavía si funciona en un mundo',
    noBuild: 'No hay archivo para esta versión',
    notAvailable: 'No disponible',
    fallback: (range: string) =>
      `Minecraft ${range} en Fabric, Quilt, NeoForge (1.20.6 y posteriores) y Forge.`,
    fullTable: 'Tabla completa en GitHub',
    loaders: {
      fabric: 'Con Fabric API. Mod Menu opcional.',
      quilt: 'Con Fabric API (QFAPI).',
      neoforge: 'Desde Minecraft 1.20.6, no hace falta nada más.',
      forge: 'No hace falta nada más.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: 'Participa',
    title: 'El mod está en beta:',
    accent: 'ayuda a probarlo.',
    test: {
      title: 'Pruébalo en tu configuración',
      text: 'Cuéntanos cómo va con tu versión del juego, tu loader y tus mods, bien o mal: cada informe ayuda.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} archivo aún espera a su primer tester',
          many: '{n} de archivos aún esperan a su primer tester',
          other: '{n} archivos aún esperan a su primer tester',
        }),
      report: 'Enviar un informe',
      /** The link to the testing page. */
      builds: 'Consigue la versión de prueba',
    },
    code: {
      title: 'Contribuir',
      text: 'Envía tu código, tus correcciones y tus traducciones como pull requests en GitHub. La IA es bienvenida, siempre que leas, entiendas y pruebes lo que escribe.',
      guide: 'Guía de contribución',
    },
    discord: {
      title: 'Únete al Discord',
      text: 'Haz una pregunta, pide ayuda y sigue las novedades.',
      join: 'Únete al Discord',
    },
  },

  changelog: {
    eyebrow: 'Últimas novedades',
    title: 'Mira qué cambió',
    accent: 'en cada versión.',
    text: 'El registro de cambios del mod, tal como está en GitHub.',
    textEnglish: 'El registro de cambios del mod, tal como está en GitHub, en inglés.',
    latest: 'Última',
    release: 'Página de la versión',
    sides: { server: 'Servidor', client: 'Cliente' },
    kinds: {
      added: 'Añadido',
      changed: 'Cambios',
      fixed: 'Correcciones',
      compat: 'Compatibilidad',
    },
    more: (n: number) =>
      p(n, {
        one: 'Mostrar {n} cambio más',
        many: 'Mostrar {n} cambios más',
        other: 'Mostrar {n} cambios más',
      }),
    failed: 'No se ha podido cargar el registro de cambios ahora mismo. Siempre está en GitHub.',
    full: 'Ver el registro de cambios completo en GitHub',
    releases: 'Todas las versiones',
    /** The link to the changelog page, on the home page. */
    every: 'Ver todas las versiones',
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Las preguntas',
    accent: 'que más hacen los jugadores.',
    text: '¿Otra pregunta? Hazla en el Discord.',
    groups: {
      how: 'Cómo funciona',
      compatibility: 'Compatibilidad',
      performance: 'Rendimiento y ajustes',
      multiplayer: 'Multijugador',
      downloads: 'Descargas y licencia',
      ai: 'IA',
    },
    questions: questions({
      simulated: {
        q: '¿Se simulan las criaturas lejanas?',
        a: [
          [
            'No, y es a propósito: eso es lo que hace que el mod esté optimizado. Minecraft deja de simular las entidades a partir de cierta distancia, la distancia de simulación. Living Horizon va más allá de esa distancia, pero no simula: renderiza copias de las criaturas, que imitan lo que podría pasar allí.',
          ],
          [
            'El mod no cambia tu distancia de simulación. Las granjas de criaturas, su aparición y su límite tampoco cambian.',
          ],
        ],
      },
      visual: {
        q: '¿Es solo visual? ¿Rompe las granjas de criaturas?',
        a: [
          [
            { strong: 'Solo visual' },
            ': las criaturas lejanas no tienen IA y no puedes golpearlas. Las granjas de criaturas, su aparición y su límite no cambian.',
          ],
        ],
      },
      real: {
        q: '¿Las criaturas lejanas son reales o están puestas al azar?',
        a: [
          [
            'Son copias de criaturas reales, donde tu juego o el servidor las simuló o cargó por última vez. Una que haya muerto o desaparecido desde entonces puede seguir viéndose hasta que te acerques a ella. En las tierras que nadie ha explorado, las criaturas se adivinan a partir de la semilla: pueden ser distintas, o no estar, cuando llegues.',
          ],
        ],
      },
      simulation: {
        q: '¿En qué se diferencia de subir la distancia de simulación o de entidades?',
        a: [
          [
            'Subir la distancia de simulación hace que el servidor simule más criaturas reales, lo que cuesta mucho, y aun así solo las envía hasta cierta distancia. Living Horizon no simula ninguna criatura real: renderiza copias con animaciones sencillas y, a lo lejos, como imágenes simplificadas.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: '¿Hasta dónde muestra criaturas y jugadores?',
        a: [
          [
            'Hasta donde quieras. No hay límite, y depende de la potencia de tu equipo.',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            'Una criatura solo aparece cuando tu juego o el servidor ya la ha simulado o cargado, o como suposición en las tierras que nadie ha explorado.',
          ],
        ],
      },
      mods: {
        q: '¿Funciona con mi mod?',
        a: [
          [
            'Lo más probable es que sí. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris y los paquetes de shaders funcionan con él (consulta ',
            { link: 'compatibilitySection', text: 'Compatibilidad' },
            '). Living Horizon solo añade sus criaturas, jugadores y pájaros lejanos: no cambia cómo muestran el mundo otros mods. Los mods que aún no se han probado están en la etiqueta ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' de GitHub. Si algo falla, abre una ',
            { link: 'issues', text: 'issue' },
            ' con el nombre y la versión del mod.',
          ],
        ],
      },
      modMobs: {
        q: '¿Las criaturas de otros mods se ven a lo lejos?',
        a: [
          [
            'Sí, salvo que su mod las haga de una forma demasiado distinta a la de Minecraft. Si alguna no se ve, pide que su mod sea compatible en una ',
            { link: 'issues', text: 'issue' },
            ' o en el ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: '¿Necesito Voxy, Distant Horizons, Lodistance o Ecstatic?',
        a: [
          [
            'No. Sin ellos, ves las criaturas y los jugadores lejanos sobre los bloques del propio juego, hasta tu distancia de renderizado. Con uno de ellos, también los ves sobre los bloques que renderiza.',
          ],
        ],
      },
      frameRate: {
        q: '¿Me bajará los FPS?',
        a: [
          [
            'Un poco: dibujar más criaturas cuesta FPS. Si tu juego va lento, deja activadas las imágenes simplificadas y elige una plantilla más baja.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'Estos dos ajustes sin límite a la vez pueden hacer que el juego se cierre de golpe.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: '¿Puedo elegir qué se muestra?',
        a: [
          [
            'Sí. Cada parte se puede activar o desactivar.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['También puedes elegir criatura por criatura.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: '¿Cambia mi mundo o carga chunks?',
        a: [
          [
            'No. No cambia nada de tu mundo y no carga ningún chunk. Guarda lo que recuerda en archivos propios: en la carpeta ',
            { code: 'config' },
            ' y, para lo que comparte el servidor, en ',
            { code: 'livinghorizon-positions.dat' },
            ' dentro de la carpeta del mundo. Si quitas el mod, tu mundo queda como estaba.',
          ],
          ['En un servidor, el mod solo envía posiciones a los jugadores que lo tienen.'],
        ],
      },
      server: {
        q: '¿El servidor necesita el mod?',
        a: [
          [
            'No: casi todo funciona en un jugador, y con el mod puedes entrar en cualquier servidor. Pero para ver a los demás jugadores a lo lejos, el servidor también necesita el mod. Entonces comparte además más criaturas y los jugadores desconectados. Consulta ',
            { link: 'serversSection', text: 'Multijugador' },
            '.',
          ],
        ],
      },
      paper: {
        q: '¿Funciona en servidores Paper o Spigot?',
        a: [
          [
            'Puedes jugar en ellos con el mod, como en cualquier servidor sin él. Pero el mod en sí solo se instala en servidores Fabric, Quilt, NeoForge y Forge, así que un servidor Paper o Spigot no comparte nada. Un plugin para Paper se está discutiendo en ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'No veo criaturas ni jugadores lejanos. ¿Por qué?',
        a: [
          {
            list: [
              [
                'Para ver a los jugadores lejanos, el servidor también necesita el mod. Además, su dueño puede limitar a quién se comparte (consulta los ',
                { link: 'serverSettings', text: 'ajustes del servidor' },
                ').',
              ],
              [
                'En un servidor sin el mod, solo ves las criaturas con las que te has cruzado. Con Voxy o Distant Horizons, también ves criaturas adivinadas.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: '¿Se puede usar para hacer trampas? ¿Está permitido en los servidores?',
        a: [
          [
            'Solo muestra a otros jugadores donde el servidor lo permite. Los jugadores lejanos solo se ven en un servidor que tiene el mod, y su dueño elige qué comparte: hasta qué distancia, solo con los compañeros de equipo, y qué jugadores y dimensiones quedan ocultos. ',
            { code: '"sharePlayers": false' },
            ' lo desactiva (consulta los ',
            { link: 'serverSettings', text: 'ajustes del servidor' },
            '). Los jugadores invisibles y los que están en modo espectador nunca se comparten. Los que van agachados sí, por ahora (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'En otros servidores, solo ves lo que tu propio juego ha visto. El mod no envía nada al servidor. Aun así, cada servidor tiene sus propias normas sobre los mods: pregunta a sus administradores.',
          ],
        ],
      },
      bedrock: {
        q: '¿Hay una versión para Bedrock?',
        a: [['No. Living Horizon es un mod para Minecraft Java Edition.']],
      },
      version: {
        q: 'Mi versión del juego no es compatible. ¿Lo será?',
        a: [
          [
            'Di en el ',
            { link: 'discord', text: 'Discord' },
            ' con qué versión y qué loader juegas. Ayuda a decidir qué viene después.',
          ],
        ],
      },
      modpack: {
        q: '¿Puedo ponerlo en un modpack?',
        a: [['Sí. Usa el archivo oficial y da el crédito correspondiente.']],
      },
      abandoned: {
        q: '¿Y si el proyecto se abandona?',
        a: [
          [
            'La licencia lo tiene previsto. En cuanto el proyecto se declare abandonado (con su repositorio archivado, o su README indicándolo), su licencia pasa a ser la GPL: cualquiera puede continuar el proyecto, dando el crédito. Consulta la sección 5 de la ',
            { link: 'license', text: 'licencia' },
            '.',
          ],
        ],
      },
      ai: {
        q: '¿Está hecho con IA?',
        a: [
          [
            'Sí, a propósito. Living Horizon es ante todo un terreno de juego para mí, donde desarrollo mis habilidades en orquestación de IA. La IA ya forma parte del desarrollo de software, y algún día estará disponible en local para todos: hay que prepararse, y yo decidí hacerlo con este proyecto. También lo hice porque este mod no existía y lo necesitaba.',
          ],
          [
            'La IA escribe gran parte del código. Yo decido cómo funciona el mod, pruebo cada cambio en el juego y arreglo lo que sale mal. Sé cómo funciona: sus técnicas, como los impostores, los LOD o las animaciones ya hechas, son habituales en el desarrollo de videojuegos, mi oficio. Sin IA, este proyecto no podría existir: funciona en cuatro loaders y unas quince versiones de Minecraft, junto a muchos otros mods, y cada versión trae mucho que adaptar y arreglar.',
          ],
          [
            'Lo que más me ha enseñado este proyecto es la automatización: qué se puede automatizar, cómo organizar el proyecto, qué sabe hacer la IA y qué no. Entiendo todo lo que se ha puesto en marcha, y cuestiono su estructura constantemente. Pedirle a la IA que lo haga todo no funciona: hay que saber del tema y guiarla. Un proyecto así no está al alcance de todos, todavía no. Me sigue llevando tiempo: pruebas, lectura, entender lo que hacen las automatizaciones, mucha reflexión.',
          ],
          [
            'Entiendo que esto pueda echarte para atrás. Pero el desarrollo de software de antes se acabó. Yo mismo fui modder en Call of Duty: Black Ops III, desde 2017: mis mods se descargaron más de un millón de veces en el Steam Workshop (consulta mi ',
            { link: 'portfolio', text: 'portafolio' },
            '). Por desgracia, hay que seguir el progreso.',
          ],
        ],
      },
      modrinth: {
        q: '¿Está en Modrinth?',
        a: [
          [
            'Sí, en ',
            { link: 'modrinth', text: 'su página de Modrinth' },
            '. Modrinth había rechazado el proyecto y ahora ha vuelto, pero sin listar: no aparece en el buscador de Modrinth, hace falta el enlace. ',
            { link: 'modrinthRules', text: 'Las reglas de Modrinth' },
            ' no permiten que un proyecto hecho principalmente con IA sea público.',
          ],
          [
            'Los mismos archivos están en ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' y en la ',
            { link: 'releases', text: 'página de versiones de GitHub' },
            '.',
          ],
          [
            'Sin listar no significa inseguro. El código es público en su ',
            { link: 'github', text: 'repositorio de GitHub' },
            ', GitHub compila cada versión a partir de él con registros de compilación públicos, y el mod no tiene código propio que se conecte a internet.',
          ],
        ],
      },
    }),
    ask: 'Pregunta en Discord',
    copyLink: 'Copiar enlace',
    copied: 'Enlace copiado',
    issue: 'Abrir una issue',
  },

  download: {
    eyebrow: 'Descargar',
    title: 'Consigue',
    accent: 'Living Horizon',
    text: {
      before: 'Es gratis. Elige tu versión del juego y tu loader, y pon el archivo en la carpeta',
      after: 'de tu juego.',
    },
    latest: 'Última versión',
    version: 'Versión de Minecraft',
    loader: 'Loader',
    needs: { before: '· necesita', after: '' },
    untested:
      'El juego arranca con este archivo, pero nadie nos ha dicho todavía si funciona en un mundo',
    jar: 'Descargar el jar',
    allFiles: 'Todos los archivos en GitHub',
    releasePage: 'Descárgalo desde la página de la versión',
    sameJar: 'El mismo jar va en tu servidor',
    pick: 'Elige tu archivo en la página de la versión o en CurseForge.',
    total: 'Descargas, todas las plataformas',
    count: (n: number) =>
      p(n, { one: '{n} descarga', many: '{n} descargas', other: '{n} descargas' }),
    noCount: 'Número de descargas no disponible',
    soon: 'Próximamente',
    checking: 'Comprobando…',
    everyFile: 'todos los archivos',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) =>
      p(n, { one: '{n} modpack', many: '{n} de modpacks', other: '{n} modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Modpacks',
    accent: 'con Living Horizon.',
    text: '¿Has hecho uno con él? Aparecerá aquí solo.',
    by: (authors: string) => `por ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Descargar en ${platform}`,
    none: 'Ningún modpack incluye Living Horizon todavía. El tuyo podría ser el primero.',
    loading: 'Cargando los modpacks…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, {
        one: 'Ver la página de modpacks',
        many: 'Ver los {n} de modpacks',
        other: 'Ver los {n} modpacks',
      }),
  },

  mods: {
    eyebrow: 'Compatibilidad',
    title: '¿Funciona',
    accent: 'con tus mods?',
    text: 'Mira qué mods funcionan, cuáles tienen un problema conocido y cuáles no ha probado nadie todavía. La lista crece con cada prueba. Las notas están en inglés.',
    search: 'Buscar un mod',
    filter: 'Filtrar por estado',
    all: 'Todos',
    status: { works: 'Funciona', issue: 'Problema conocido', untested: 'Sin probar todavía' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Paquetes de shaders',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `Página en ${platform}`,
    none: 'Ningún mod coincide con tu búsqueda.',
    missing: {
      title: '¿Falta un mod?',
      text: 'Cuéntanos cómo funciona Living Horizon con él, bien o mal: cada informe ayuda.',
      link: 'Háblanos de un mod',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: 'La lista no se ha podido cargar ahora. Siempre está en GitHub.',
    failedLink: 'Ver la lista en GitHub',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Pruebas',
    title: 'Prueba la próxima versión',
    accent: 'antes de su lanzamiento.',
    text: 'Las versiones de prueba salen en cuanto un cambio está listo, para cada versión del juego y cada loader. Cuéntanos lo que encuentres: tus informes deciden cuándo se publica la versión definitiva.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'La próxima versión',
      text: 'Esta versión tiene todos los cambios listos para el próximo lanzamiento.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'Un cambio cada vez',
      text: 'Cada una de estas versiones añade un cambio que aún no está en el mod, como la compatibilidad con otro mod.',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `Compatibilidad con ${mods}`,
    pull: (n: number) => `Pull request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Basada en la próxima versión, aún en desarrollo',
      main: 'Basada en una versión ya publicada',
      other: (branch: string) => `Basada en la rama ${branch}`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `Hecha antes de la v${version}: pueden faltarle cambios de esa versión.`,
    latest: 'Última versión de prueba',
    badge: 'Versión de prueba',
    warning:
      'Esta versión no está terminada: puede romper cosas. Haz una copia de tus mundos antes de probarla.',
    notes: 'Lo que trae',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Directamente de la versión en GitHub, en inglés.',
    previous: 'Versiones de prueba anteriores',
    none: 'Ahora mismo no hay ninguna versión de prueba. La próxima aparecerá aquí en cuanto se publique.',
    report: {
      title: '¿Has encontrado un problema?',
      text: 'Abre una issue con tu versión del juego, tu loader, tus mods y lo que viste.',
      link: 'Abrir una issue',
    },
    discord: {
      title: 'Únete a los testers',
      text: 'Cada versión de prueba se anuncia en el Discord, donde los testers comparten lo que encuentran.',
      link: 'Únete al Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Apoya el proyecto',
    title: 'Apoya',
    accent: 'Living Horizon.',
    text: 'El mod es gratis y se hace en el tiempo libre. Puedes ayudar con una donación, o gratis de las formas de abajo.',
    donate: {
      title: 'Haz una donación',
      text: 'Una donación paga el tiempo dedicado al mod: nuevas funciones, correcciones y soporte para más versiones.',
    },
    others: 'Otras formas de ayudar',
    star: {
      title: 'Dale una estrella en GitHub',
      text: 'Una estrella ayuda a otros jugadores a encontrar el proyecto.',
      link: 'Dar una estrella en GitHub',
    },
    test: {
      title: 'Pruébalo en tu configuración',
      text: 'Cuéntanos cómo funciona con tu versión del juego, tu loader y tus mods, bien o mal.',
      link: 'Enviar un informe',
    },
    contribute: {
      title: 'Traduce o contribuye',
      text: 'Envía tu código, tus correcciones y tus traducciones como pull requests en GitHub.',
      link: 'Guía de contribución',
    },
    share: {
      title: 'Habla de él',
      text: 'Comparte tus capturas, cuéntaselo a tus amigos y di en el Discord qué te gustaría ver después.',
      link: 'Únete al Discord',
    },
    thanks: 'Gracias por jugar con Living Horizon.',
  },

  settings,

  footer: {
    tagline:
      'Distancia de renderizado de criaturas ilimitada. Un mod para Minecraft Java Edition, para tu juego y tu servidor.',
    beta: 'Beta: habrá errores; cuéntanoslos.',
    project: 'Proyecto',
    docs: 'Documentación',
    license: 'Licencia',
    community: 'Comunidad',
    bug: 'Informar de un error',
    contribute: 'Contribuir',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Lista de modpacks de', after: '' },
    official:
      'No es un producto oficial de Minecraft. No está aprobado por Mojang ni Microsoft ni asociado a ellos.',
  },
};
