import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('es');

export const es: Messages = {
  meta: {
    title: 'Living Horizon – Mod de Minecraft para criaturas y jugadores lejanos',
    description:
      'Living Horizon es un mod de Minecraft que muestra criaturas, jugadores y pájaros mucho más allá de tu distancia de renderizado, también sobre el terreno de Distant Horizons y Voxy. En un jugador, en LAN y en servidores. Para Fabric, Quilt, NeoForge y Forge. Ya en beta.',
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
    mods: {
      title: 'Mods compatibles',
      description:
        'Los mods de Minecraft que funcionan con Living Horizon, los que tienen un problema conocido y los que nadie ha probado todavía: terreno lejano, shaders, rendimiento y nuevas criaturas.',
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
        'Prueba la próxima versión de Living Horizon antes de su lanzamiento: descarga la última versión de prueba para tu versión del juego y tu loader, y mira lo que trae.',
    },
    support: {
      title: 'Apoya el proyecto',
      description:
        'Formas de ayudar a Living Horizon: donar, darle una estrella en GitHub, probarlo en tu configuración, contribuir o hablar de él.',
    },
  },

  hero: {
    scene:
      'Ilustración: colinas al atardecer, con aldeanos, animales, jinetes y otros jugadores a lo lejos, y gansos en el cielo.',
    news: 'Ahora sobre el terreno de Lodistance, Far View y Ecstatic',
    tagline: 'Da vida a',
    taglineAccent: 'la distancia.',
    lede: {
      before:
        'Ves criaturas, pájaros y otros jugadores a lo lejos, sobre el terreno del propio juego o sobre el terreno lejano de',
      after:
        ', mucho más allá de tu distancia de renderizado. En un jugador, en LAN y en servidores.',
    },
    facts: 'El proyecto de un vistazo',
    latest: 'Última',
    updated: 'Actualizado',
    downloads: 'Descargas',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    /** The hero's buttons, after Download: the GitHub repository and the changelog page. */
    sourceCode: 'Código fuente',
    whatsNew: 'Novedades',
    /** Beside the facts: the platforms the mod can be downloaded from. */
    platforms: 'Disponible en',
  },

  concept: {
    eyebrow: 'Qué hace',
    title: 'Criaturas más allá de tu distancia de renderizado,',
    accent: 'hasta donde quieras.',
    text: 'Minecraft deja de mostrar criaturas y jugadores a pocos chunks de distancia, y los mods de terreno lejano dejan vacías las tierras que hay más allá. Living Horizon los muestra hasta donde tú elijas, como imágenes simplificadas ligeras para tu juego.',
    diagram:
      'Diagrama: sin Living Horizon, solo ves criaturas dentro de tu distancia de renderizado, y el terreno lejano está vacío. Con él, ves criaturas, jugadores y pájaros por todo el terreno lejano, hasta el horizonte.',
    you: 'Tú',
    renderDistance: 'Distancia de renderizado / de simulación',
    farTerrain: 'Terreno lejano ·',
    horizon: 'Horizonte',
    without: { before: '', mark: 'Sin', after: 'Living Horizon' },
    with: { before: '', mark: 'Con', after: 'Living Horizon' },
    empty: 'vacío',
  },

  features: {
    eyebrow: 'Funciones',
    title: 'Todo lo que vive',
    accent: 'más allá de tu distancia de renderizado.',
    text: 'Criaturas, jugadores, jugadores desconectados y pájaros, lo bastante ligeros como para dejarlos siempre activados.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      { value: '512', label: 'bloques por defecto para las criaturas, hasta Sin límite' },
      { value: '6', label: 'mods de terreno lejano compatibles' },
      { value: '0', label: 'cambios en tu mundo' },
      { value: '14', label: 'idiomas' },
    ],
    near: 'De cerca: la criatura completa',
    far: 'De lejos: una imagen simplificada',
    /** Each card: its title, short lines as the changelog writes them, and where it works. */
    items: {
      mobs: {
        title: 'Criaturas lejanas',
        lines: bullets([
          [
            'Ves criaturas mucho más allá de tu distancia de renderizado, también las de otros mods: 512 bloques por defecto, hasta ',
            { em: 'Sin límite' },
            ' con ',
            { em: 'Renderizado de criaturas' },
            '.',
          ],
          [
            'Cada una está donde tu juego o el servidor la vio por última vez. Al acercarte, la criatura real toma el relevo.',
          ],
          [
            'Caminan sobre el terreno de Voxy, Distant Horizons y otros mods de terreno lejano (ver ',
            { link: 'compatibilitySection', text: 'Compatibilidad' },
            ').',
          ],
          [
            'Las tierras que nadie ha explorado también tienen criaturas, adivinadas a partir de la semilla (',
            { em: 'Criaturas adivinadas' },
            '). Pueden ser distintas, o no estar, cuando llegues.',
          ],
          [
            'Son solo visuales: las granjas, la aparición de criaturas y su límite funcionan igual que sin el mod.',
          ],
        ]),
        where:
          'En todas partes. En un servidor con el mod, incluso las criaturas con las que nunca te has cruzado.',
      },
      players: {
        title: 'Jugadores lejanos',
        lines: bullets([
          [
            'Ves a los demás jugadores a lo lejos, con su aspecto, su equipo y su montura: 4000 bloques por defecto, hasta ',
            { em: 'Sin límite' },
            ' con ',
            { em: 'Renderizado de jugadores' },
            '.',
          ],
          ['Los ves montar a caballo, navegar en barca o planear con élitros.'],
          [
            'El dueño del servidor elige qué se comparte: hasta qué distancia, solo con los compañeros de equipo, y qué jugadores y dimensiones quedan ocultos (ver los ',
            { link: 'serverSettings', text: 'ajustes del servidor' },
            ').',
          ],
          [
            'Los jugadores en modo espectador y los invisibles nunca se muestran. Los jugadores sin el mod también pueden entrar.',
          ],
        ]),
        where: 'En LAN y en servidores con el mod.',
      },
      offline: {
        title: 'Jugadores desconectados',
        lines: bullets([
          [
            'Los jugadores que se desconectan se quedan donde estaban, con su nombre, ',
            { em: '(sin conexión)' },
            ' y cuándo se les vio por última vez.',
          ],
          ['Pasean, se sientan, pescan, se resguardan de la lluvia y duermen por la noche.'],
          [
            'Te devuelven la mirada, se agachan cuando te agachas y levantan el escudo cuando se acercan monstruos.',
          ],
          [
            'Son solo visuales: las criaturas los ignoran, y los apartas de tu camino si caminas contra ellos.',
          ],
        ]),
        where:
          'En todas partes. En un servidor con el mod, incluso los que se fueron antes de que entraras.',
      },
      birds: {
        title: 'Pájaros',
        lines: bullets([
          [
            'Pájaros de todo tipo sobrevuelan las tierras, desde gansos en V hasta gaviotas en la costa. De noche salen los murciélagos.',
          ],
          [
            'Se posan en árboles, tejados, campos, playas y estanques, y se dispersan cuando te acercas.',
          ],
          ['Solo los ves tú: no se añade nada a tu mundo.'],
          ['En ', { em: 'Tipos de aves...' }, ', tú eliges qué tipos vuelan.'],
        ]),
        where: 'En todas partes, sin nada que configurar.',
      },
      light: {
        title: 'Imágenes simplificadas y rendimiento',
        lines: bullets([
          [
            'A lo lejos, las criaturas, los vehículos, los jugadores y los pájaros se convierten en imágenes simplificadas. Dibujarlas cuesta mucho menos, así que puedes ver muchas más.',
          ],
          [
            'Las imágenes giran con suavidad mientras caminas a su alrededor, y los paquetes de shaders como Photon las iluminan como al resto del mundo.',
          ],
          [
            'Las criaturas lejanas no tienen IA, solo animaciones sencillas: puedes bajar tu distancia de simulación y seguir viendo un mundo vivo.',
          ],
          [
            'Una ',
            { em: 'Plantilla' },
            ', de ',
            { em: 'Patata' },
            ' a ',
            { em: 'Ultra' },
            ', lo ajusta todo de una vez. Cuidado: ',
            { em: 'Máx. de criaturas' },
            ' y ',
            { em: 'Renderizado de criaturas' },
            ' a la vez en ',
            { em: 'Sin límite' },
            ' pueden hacer que el juego se cierre de golpe.',
          ],
        ]),
        where: 'Todo funciona en tu juego. El servidor solo comparte posiciones.',
      },
    },
  },

  compare: {
    eyebrow: 'Antes / después',
    title: 'La misma vista,',
    accent: 'sin el mod y con él.',
    text: 'Arrastra el control: a la izquierda, el horizonte está vacío; a la derecha, lleno de criaturas, jugadores y pájaros.',
    tabs: 'Escenas',
    shots: {
      valley: { title: 'Valle', text: 'Rebaños de ovejas, vacas y cerdos llenan el valle.' },
      village: {
        title: 'Aldea',
        text: 'Una aldea a 1500 bloques, con sus aldeanos y su gólem de hierro.',
      },
      pillagers: {
        title: 'Saqueadores',
        text: 'Una patrulla de saqueadores en una cresta, a 250 bloques.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Los ghasts flotan sobre la lava, mucho más allá de tu distancia de renderizado.',
      },
      endermen: { title: 'End', text: 'Los endermans recorren una isla del End.' },
      'offline-players': {
        title: 'Jugadores desconectados',
        text: 'Un campamento cuyos jugadores se desconectaron: siguen viviendo donde estaban.',
      },
      birds: { title: 'Pájaros', text: 'Bandadas de pájaros cruzan el cielo.' },
      shaders: {
        title: 'Shaders',
        text: 'Con un paquete de shaders y una distancia de renderizado y de simulación de 12: se ven animales en las colinas lejanas.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Sin shaders, con una distancia de renderizado y de simulación de 12: manadas de vacas y caballos llenan las llanuras lejanas.',
      },
    },
    shotWithout: (text: string) => `Captura del juego sin Living Horizon. ${text}`,
    shotWith: (text: string) => `Captura del juego con Living Horizon. ${text}`,
    badgeWithout: 'Sin el mod',
    badgeWith: 'Con Living Horizon',
    slider: 'Desliza para comparar la vista sin y con Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'Las criaturas siguen viviendo más allá de tu distancia de renderizado, sobre el terreno de Voxy o Distant Horizons.',
    'village-1500-blocks': 'Una aldea y sus aldeanos, a 1500 bloques.',
    'pillager-patrol': 'Descubre una patrulla de saqueadores antes de que te vea.',
    'wild-horses-spyglass': 'Encuentra un caballo salvaje con el catalejo, a cientos de bloques.',
    'distance-is-yours':
      'Tú eliges hasta dónde ves las criaturas: 3000 bloques, más o sin ningún límite.',
    'nether-ghasts':
      'Los ghasts flotan por el Nether, mucho más allá de tu distancia de renderizado.',
    'nether-piglins': 'Piglins al otro lado de la lava.',
    'endermen-islands':
      'Endermans en las islas lejanas del End: una suposición, no su posición real.',
    'distant-players':
      'Tus amigos siguen a la vista a cualquier distancia, si el servidor también tiene el mod.',
    'offline-players':
      'Los jugadores que se desconectaron se quedan donde estaban y siguen viviendo.',
    birds: 'Bandadas de pájaros cruzan el cielo.',
    'works-with': 'Funciona con Voxy, Distant Horizons y paquetes de shaders.',
  },

  servers: {
    eyebrow: 'Multijugador',
    title: 'Instálalo en tu servidor',
    accent: 'para ver a los demás jugadores a lo lejos.',
    text: 'El mismo archivo va en el servidor. Entonces el servidor comparte a cada jugador, las criaturas a su alrededor y los jugadores desconectados con todos los que tienen el mod.',
    cover:
      'El título de Living Horizon delante de una multitud de cabezas de jugadores y criaturas.',
    matrixTitle: 'Lo que ves depende de dónde juegas',
    matrixText:
      'Todo funciona en un jugador. En un servidor, algunas funciones necesitan el mod en el servidor.',
    matrixLabel: 'Funciones según dónde se juega',
    feature: 'Función',
    places: ['Un jugador', 'Mundo en LAN', 'Servidor con el mod', 'Servidor sin el mod'],
    rows: {
      mobs: 'Criaturas en el horizonte',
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
    accent: 'estos mods de terreno lejano.',
    text: 'Ves criaturas y jugadores sobre el terreno lejano de los mods de abajo, sin nada que configurar. Sin ninguno de ellos, los ves sobre el terreno del propio juego, hasta tu distancia de renderizado.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: { text: 'Versión 2.3 y posteriores. Criaturas y jugadores sobre su terreno.' },
      voxy: { text: 'Criaturas y jugadores sobre su terreno, también con paquetes de shaders.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Criaturas y jugadores sobre su terreno, con OpenGL y sin shaders.',
      },
      farView: { text: 'Forge y NeoForge, Minecraft 1.20.1 a 1.21.4. Criaturas sobre su terreno.' },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, un jugador. Criaturas sobre su terreno, sin shaders.',
      },
      bobby: {
        text: 'Criaturas y jugadores sobre el terreno que guarda más allá de la distancia de visión del servidor.',
      },
      iris: { text: 'Los paquetes de shaders funcionan, como Photon y Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'No hace falta un mod de terreno lejano: baja tu distancia de simulación y sigue viendo un mundo vivo, hasta tu distancia de renderizado.',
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
      title: '¿Quieres que tu mod de terreno lejano sea compatible?',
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
    title: 'Una beta,',
    accent: 'hecha con sus jugadores.',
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
      text: 'Preguntas, novedades, capturas y ayuda, con el autor y otros jugadores.',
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
    title: '¿Preguntas?',
    accent: 'Respuestas.',
    text: 'Lo que más preguntan los jugadores. Para cualquier otra cosa, pregunta en el Discord.',
    groups: {
      how: 'Cómo funciona',
      compatibility: 'Compatibilidad',
      performance: 'Rendimiento y ajustes',
      multiplayer: 'Multijugador',
      downloads: 'Descargas y licencia',
      ai: 'IA',
    },
    questions: questions({
      visual: {
        q: '¿Es solo visual? ¿Rompe las granjas de criaturas?',
        a: [
          [
            'Es solo visual: las criaturas lejanas no tienen IA y no puedes golpearlas. Las granjas, la aparición de criaturas y su límite funcionan igual que sin el mod.',
          ],
        ],
      },
      real: {
        q: '¿Las criaturas lejanas son reales o están puestas al azar?',
        a: [
          [
            'Son criaturas reales, donde tu juego o el servidor las vio por última vez. Una que haya muerto o desaparecido desde entonces puede seguir viéndose hasta que te acerques a ella. En las tierras que nadie ha explorado, las criaturas se adivinan a partir de la semilla: pueden ser distintas, o no estar, cuando llegues.',
          ],
        ],
      },
      simulation: {
        q: '¿En qué se diferencia de subir la distancia de simulación o de entidades?',
        a: [
          [
            'El mod no simula ninguna criatura real. Subir la distancia de simulación hace que el servidor simule más, lo que cuesta mucho, y aun así solo las envía hasta cierta distancia. Living Horizon muestra copias en su lugar: reproducen animaciones sencillas y, a lo lejos, se convierten en imágenes simplificadas (',
            { em: 'Entidades simplificadas' },
            ').',
          ],
        ],
      },
      range: {
        q: '¿Hasta dónde muestra criaturas y jugadores?',
        a: [
          [
            'Criaturas: 512 bloques por defecto, y ',
            { em: 'Renderizado de criaturas' },
            ' llega hasta ',
            { em: 'Sin límite' },
            '. Jugadores, barcas y vehículos: 4000 bloques por defecto, que puedes cambiar con ',
            { em: 'Renderizado de jugadores' },
            ' y ',
            { em: 'Renderizado de entidades' },
            '. Una criatura solo aparece cuando tu juego o el servidor ya la ha visto, o como suposición en las tierras que nadie ha explorado.',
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
            'No. Sin ellos, ves las criaturas y los jugadores lejanos sobre el terreno del propio juego, hasta tu distancia de renderizado. Con uno de ellos, también los ves sobre su terreno lejano.',
          ],
        ],
      },
      frameRate: {
        q: '¿Me bajará los FPS?',
        a: [
          [
            'Un poco: dibujar más criaturas cuesta FPS. Si tu juego va lento, deja ',
            { em: 'Criaturas simplificadas' },
            ' y ',
            { em: 'Entidades simplificadas' },
            ' activados y elige una ',
            { em: 'Plantilla' },
            ' más baja. ',
            { em: 'Máx. de criaturas' },
            ' y ',
            { em: 'Renderizado de criaturas' },
            ' a la vez en ',
            { em: 'Sin límite' },
            ' pueden hacer que el juego se cierre de golpe.',
          ],
        ],
      },
      choose: {
        q: '¿Puedo elegir qué se muestra?',
        a: [
          [
            'Sí. ',
            { em: 'Mostrar criaturas' },
            ', ',
            { em: 'Mostrar jugadores' },
            ', ',
            { em: 'Mostrar desconectados' },
            ' y ',
            { em: 'Mostrar aves' },
            ' activan o desactivan cada parte. ',
            { em: 'Criaturas y entidades...' },
            ' permite elegir criatura por criatura.',
          ],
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
        q: '¿Por qué ya no está en Modrinth?',
        a: [
          [
            'Living Horizon estaba en Modrinth, sin listar. Pedí que volviera a ser público y, tras esta segunda solicitud, Modrinth rechazó el proyecto: ya no se puede acceder a él allí de ninguna forma. Estoy hablando con ellos para intentar recuperarlo.',
          ],
          [
            'Mientras tanto, los mismos archivos están en ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' y en la ',
            { link: 'releases', text: 'página de versiones de GitHub' },
            '. Lo siento por quienes lo descargaban de Modrinth: no debí volver a pedírselo.',
          ],
          [
            'Rechazado no significa inseguro. El código es público en su ',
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
    title: 'Ya está en',
    accent: 'modpacks.',
    text: 'Estos packs incluyen Living Horizon. ¿Has hecho uno con él? Aparecerá aquí solo.',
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

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Pruebas',
    title: 'Prueba la próxima versión',
    accent: 'antes de su lanzamiento.',
    text: 'Las versiones de prueba salen en cuanto un cambio está listo, para cada versión del juego y cada loader. Cuéntanos lo que encuentres: tus informes deciden cuándo se publica la versión definitiva.',
    latest: 'Última versión de prueba',
    badge: 'Versión de prueba',
    warning:
      'Esta versión no está terminada: puede romper cosas. Haz una copia de tus mundos antes de probarla.',
    version: 'Versión de Minecraft',
    loader: 'Loader',
    download: 'Descargar el jar',
    allFiles: 'Todos los archivos en GitHub',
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
    title: 'Ayuda a Living Horizon',
    accent: 'a seguir creciendo.',
    text: 'Living Horizon es gratis y se hace en el tiempo libre. Cada ayuda, una donación o unos minutos, lo mantiene en marcha.',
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

  footer: {
    tagline:
      'Da vida a la distancia. Un mod para Minecraft Java Edition, para tu juego y tu servidor.',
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
