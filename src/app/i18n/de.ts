import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/de.json';

const p = plural('de');

export const de: Messages = {
  meta: {
    title: 'Living Horizon – Unbegrenzte Sichtweite für Kreaturen in Minecraft',
    description:
      'Living Horizon ist eine Minecraft-Mod für unbegrenzte Kreaturen-Sichtweite: alle Kreaturen und Spieler in jeder Entfernung gerendert, optimiert, außerhalb deiner Sichtweite und Simulationsdistanz. Funktioniert mit Voxy und Distant Horizons, im Einzelspieler und auf Servern. Für Fabric, Quilt, NeoForge und Forge. Jetzt als Beta.',
  },

  language: {
    label: 'Sprache',
  },

  common: {
    download: 'Download',
    becomeTester: 'Tester werden',
    needsTesters: 'Tester gesucht',
    tested: 'Getestet',
    seenWorking: 'Läuft nachweislich in einer Welt',
    new: 'Neu',
    beta: 'Beta',
    changelog: 'Changelog',
    logo: (name: string) => `Logo von ${name}`,
  },

  nav: {
    label: 'Hauptnavigation',
    tag: 'beta',
    menu: 'Menü',
    features: 'Funktionen',
    mods: 'Mods',
    modpacks: 'Modpacks',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Testen',
    support: 'Unterstützen',
    download: (version: string) => `Download v${version}`,
  },

  pages: {
    download: {
      title: 'Herunterladen',
      description:
        'Lade Living Horizon für Fabric, Quilt, NeoForge oder Forge herunter: Wähle deine Minecraft-Version und hol dir die Datei.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Sieh Kreaturen und Spieler auf den von Voxy dargestellten Blöcken, jenseits deiner Simulationsweite, mit der Minecraft-Mod Living Horizon.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Sieh Kreaturen und Spieler auf den von Distant Horizons dargestellten Blöcken, jenseits deiner Simulationsweite, mit der Minecraft-Mod Living Horizon.',
    },
    mods: {
      title: 'Kompatible Mods',
      description:
        'Die Minecraft-Mods, die mit Living Horizon funktionieren, die mit einem bekannten Problem und die, die noch niemand getestet hat: ferne Blöcke, Shader, Leistung und neue Kreaturen.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Die Minecraft-Modpacks, die Living Horizon enthalten, mit ihren Download-Links auf CurseForge und Modrinth.',
    },
    changelog: {
      title: 'Changelog',
      description: 'Jede Version von Living Horizon und was sich darin geändert hat.',
    },
    testing: {
      title: 'Testversionen',
      description:
        'Testversionen von Living Horizon: die nächste Version vor ihrer Veröffentlichung und Versionen mit einer einzigen Änderung, etwa der Unterstützung für eine andere Mod.',
    },
    support: {
      title: 'Projekt unterstützen',
      description:
        'Wege, Living Horizon zu helfen: spenden, auf GitHub einen Stern geben, es mit deinem Setup testen, mitwirken oder davon erzählen.',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Kreaturen und Spieler auf den von Farfield dargestellten Blöcken, ohne Shader.',
    platform: {
      title: (n: string) => `Bei ${n} herunterladen`,
      text: (n: string) =>
        `Living Horizon ist bei ${n}. Wähle dort deine Minecraft-Version und deinen Loader.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Mod-Kompatibilität',
        title: 'Kreaturen und Spieler',
        accent: 'auf den Blöcken von Voxy.',
        text: 'Living Horizon zeigt Kreaturen und Spieler jenseits deiner Simulationsweite, auf den von Voxy dargestellten Blöcken.',
        lines: [
          'Auch mit Shaderpaketen.',
          'Funktioniert im Einzelspieler und auf Servern.',
          'Auf einem Server ohne die Mod kann dein Spiel mit Voxy erratene Kreaturen zeigen. Vor Ort können sie anders sein oder fehlen.',
          'Je mehr Kreaturen du darstellst, desto mehr FPS kostet es.',
          'Voxy ist optional: Living Horizon funktioniert auch ohne.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Mod-Kompatibilität',
        title: 'Kreaturen und Spieler',
        accent: 'auf den Blöcken von Distant Horizons.',
        text: 'Living Horizon zeigt Kreaturen und Spieler jenseits deiner Simulationsweite, auf den von Distant Horizons dargestellten Blöcken.',
        lines: [
          'Distant Horizons 2.3 und neuer.',
          'Funktioniert im Einzelspieler und auf Servern.',
          'Auf einem Server ohne die Mod kann dein Spiel mit Distant Horizons erratene Kreaturen zeigen. Vor Ort können sie anders sein oder fehlen.',
          'Je mehr Kreaturen du darstellst, desto mehr FPS kostet es.',
          'Distant Horizons ist optional: Living Horizon funktioniert auch ohne.',
        ],
      },
    },
  },

  hero: {
    scene:
      'Illustration: Hügel in der Abenddämmerung, mit Dorfbewohnern, Tieren, Reitern und anderen Spielern in der Ferne und Gänsen am Himmel.',
    news: 'Funktioniert jetzt mit Lodistance, Far View und Ecstatic',
    tagline: 'Unbegrenzte Sichtweite',
    taglineAccent: 'für Kreaturen.',
    lede: 'Alle Kreaturen und alle Spieler können jetzt in jeder Entfernung gerendert werden, optimiert und außerhalb deiner Sichtweite und Simulationsdistanz.',
    works: {
      before: 'Funktioniert mit',
      after: ',',
      more: 'auch auf den Blöcken, die diese Mod rendert.',
    },
    facts: 'Das Projekt auf einen Blick',
    latest: 'Aktuell',
    updated: 'Aktualisiert',
    downloads: 'Downloads',
    minecraft: 'Minecraft',
    loaders: 'Loader',
    whatsNew: 'Was ist neu',
    platforms: 'Erhältlich auf',
  },

  concept: {
    eyebrow: 'Worum es geht',
    title: 'Sprenge die Grenze der Objekt-Sichtweite.',
    accent: 'Kreaturen und Spieler, so weit du willst.',
    text: 'Living Horizon rendert Objekte jenseits der Simulationsdistanz des Spiels, und das optimiert.',
    note: {
      mark: 'Achtung, das ist keine zusätzliche Simulation.',
      text: 'Ferne Kreaturen sind Kopien der echten: keine KI, einfache Animationen und in der Ferne vereinfachte Bilder.',
    },
    diagram:
      'Diagramm: Ohne Living Horizon siehst du Kreaturen nur innerhalb deiner Simulationsdistanz, und das ferne Gelände ist leer. Mit der Mod siehst du Kreaturen, Spieler und Vögel auf dem ganzen fernen Gelände.',
    you: 'Du',
    simulationDistance: 'Simulationsdistanz',
    farTerrain: 'Fernes Gelände ·',
    without: { before: '', mark: 'Ohne', after: 'Living Horizon' },
    with: { before: '', mark: 'Mit', after: 'Living Horizon' },
    empty: 'leer',
  },

  features: {
    eyebrow: 'Funktionen',
    title: 'Objekte gerendert',
    accent: 'jenseits deiner Sichtweite.',
    text: 'Kreaturen, Spieler und sogar Vögel können in deiner Welt gerendert werden, und das optimiert.',
    stats: [
      {
        value: '∞',
        label: 'Sichtweite für Kreaturen: Sie hängt nur davon ab, wie stark dein PC ist',
      },
      { value: '6', label: 'unterstützte Mods wie Voxy und Distant Horizons' },
      { value: '0', label: 'Änderungen an deiner Welt' },
      { value: '14', label: 'Sprachen' },
    ],
    near: 'Aus der Nähe: die Kreatur in 3D',
    far: 'Aus der Ferne: ein vereinfachtes Bild',
    items: {
      mobs: {
        title: 'Ferne Kreaturen',
        lines: bullets([
          [
            'Alle Kreaturen werden außerhalb deiner Simulationsdistanz gerendert, auch die aus anderen Mods. Das geht unbegrenzt: Wie weit du kommst, hängt davon ab, wie stark dein PC ist.',
            { settings: ['mobMaxDistance'] },
          ],
          [
            'Ferne Kreaturen sind keine echten Kreaturen, sondern nicht simulierte Kopien davon. Jede erscheint dort, wo dein Spiel oder der Server die echte zuletzt simuliert oder geladen hat. Kommst du näher, nimmt die echte ihren Platz ein.',
          ],
          [
            'Funktioniert auch auf den Blöcken, die Voxy, Distant Horizons und ähnliche Mods rendern (siehe ',
            { link: 'compatibilitySection', text: 'Kompatibilität' },
            ').',
          ],
          [
            'Auch Chunks, die noch niemand erkundet hat, haben Kreaturen, erraten aus dem Startwert. Sie können abweichen oder verschwunden sein, sobald du dort ankommst.',
          ],
          [
            { strong: 'Nur optisch' },
            ': Kreaturenfarmen, Spawnen und das Kreaturenlimit ändern sich nicht. ',
            { link: 'faqSimulated', text: 'Werden ferne Kreaturen simuliert?' },
          ],
        ]),
        where: 'Im Einzelspieler und auf jedem Server.',
      },
      players: {
        title: 'Ferne Spieler',
        lines: bullets([
          ['Spieler werden in jeder Entfernung gerendert.'],
          [
            'Der Serverbetreiber wählt, was geteilt wird: wie weit, ob nur mit Teamkameraden und welche Spieler und Dimensionen verborgen bleiben (siehe die ',
            { link: 'serverSettings', text: 'Servereinstellungen' },
            ').',
          ],
          ['Spieler im Zuschauermodus und unsichtbare Spieler werden nie gerendert.'],
          ['Spieler ohne die Mod können dem Server trotzdem beitreten.'],
        ]),
        where: 'Im LAN und auf Servern mit der Mod.',
      },
      offline: {
        title: 'Offline‐Spieler',
        lines: bullets([
          [
            'Spieler, die sich abmelden, bleiben in deiner Welt und schlendern umher, bis der echte Spieler zurückkommt.',
          ],
          ['Sie verhalten sich ganz unterschiedlich: Wie, das entdeckst du selbst.'],
          [
            { strong: 'Nur optisch' },
            ': Sie werden nur in deinem Spiel simuliert, und Kreaturen ignorieren sie.',
          ],
        ]),
        where: 'Im Einzelspieler und auf jedem Server.',
      },
      birds: {
        title: 'Vögel',
        lines: bullets([
          [
            'Fügt Vögel am Himmel hinzu: Schwärme, Gänse, Greifvögel, Möwen, Enten und nachts Fledermäuse.',
          ],
          [
            'Du wählst, wie weit sie fliegen und welche erscheinen.',
            { settings: ['birdMaxDistance'] },
          ],
          [
            { strong: 'Nur optisch' },
            ': Niemand sonst sieht sie, und deiner Welt wird nichts hinzugefügt.',
          ],
        ]),
        where: 'Im Einzelspieler und auf jedem Server.',
      },
      light: {
        title: 'Optimiertes Rendern',
        lines: bullets([
          [
            'In der Ferne werden Kreaturen, Spieler, Fahrzeuge und Vögel als vereinfachte Bilder statt als 3D-Modelle gerendert. Das kostet viel weniger, darum kannst du viel mehr davon sehen.',
          ],
          [
            'Ferne Kreaturen haben keine KI, nur einfache Animationen: Du kannst deine Simulationsdistanz senken und siehst trotzdem Kreaturen in der Ferne.',
          ],
          [
            'Je mehr Kreaturen du renderst, desto mehr FPS kostet es. Eine Voreinstellung stellt alles auf einmal ein.',
            { settings: ['preset'] },
          ],
        ]),
        where: 'Alles läuft in deinem Spiel. Der Server teilt nur Positionen.',
      },
    },
  },

  compare: {
    title: 'Vorher / nachher',
    tabs: 'Szenen',
    shots: {
      valley: { title: 'Tal', text: 'Schafe, Kühe und Schweine im ganzen Tal.' },
      village: {
        title: 'Dorf',
        text: 'Ein Dorf in 1.500 Blöcken Entfernung, mit seinen Dorfbewohnern und ihrem Eisengolem.',
      },
      pillagers: {
        title: 'Plünderer',
        text: 'Eine Plünderer-Patrouille, 250 Blöcke entfernt.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Ghasts über der Lava, außerhalb der Simulationsdistanz.',
      },
      endermen: { title: 'Ende', text: 'Endermen auf einer Insel des Endes.' },
      'offline-players': {
        title: 'Offline‐Spieler',
        text: 'Ein Lager, dessen Spieler sich abgemeldet haben: Sie sind weiter dort zu sehen, wo sie gegangen sind.',
      },
      birds: { title: 'Vögel', text: 'Vogelschwärme am Himmel.' },
    },
    shotWithout: (text: string) => `Screenshot aus dem Spiel ohne Living Horizon. ${text}`,
    shotWith: (text: string) => `Screenshot aus dem Spiel mit Living Horizon. ${text}`,
    badgeWithout: 'Ohne die Mod',
    badgeWith: 'Mit Living Horizon',
    slider: 'Verschieben, um die Ansicht ohne und mit Living Horizon zu vergleichen',
  },

  clips: {
    'distance-comes-alive':
      'Kreaturen jenseits deiner Simulationsdistanz, auf den Blöcken, die Voxy oder Distant Horizons rendert.',
    'village-1500-blocks': 'Ein Dorf und seine Dorfbewohner, 1.500 Blöcke entfernt.',
    'pillager-patrol': 'Entdecke eine Plünderer-Patrouille, bevor sie dich sieht.',
    'wild-horses-spyglass': 'Ein Wildpferd, mit dem Fernrohr gefunden, 345 Blöcke entfernt.',
    'distance-is-yours':
      'Du wählst die Sichtweite für Kreaturen: 3.000 Blöcke, mehr oder ohne Grenze.',
    'nether-ghasts': 'Ghasts im Nether, außerhalb der Simulationsdistanz.',
    'nether-piglins': 'Piglins auf der anderen Seite der Lava.',
    'endermen-islands':
      'Endermen auf den fernen Inseln des Endes: eine Vermutung, nicht ihr tatsächlicher Ort.',
    'distant-players':
      'Deine Freunde in jeder Entfernung gerendert, wenn auch der Server die Mod hat.',
    'offline-players':
      'Spieler, die sich abgemeldet haben, bleiben, wo sie gegangen sind: Sie laufen, sitzen und schlafen.',
    birds: 'Vogelschwärme am Himmel.',
    'works-with': 'Funktioniert mit Voxy, Distant Horizons und Shaderpaketen.',
  },

  servers: {
    eyebrow: 'Mehrspieler',
    title: 'Installiere sie auf deinem Server,',
    accent: 'um Spieler in jeder Entfernung zu sehen.',
    text: 'Leg dieselbe Datei auf den Server. Er teilt dann jeden Spieler, die Kreaturen um ihn herum und die abgemeldeten Spieler mit allen, die die Mod haben.',
    cover: 'Der Schriftzug von Living Horizon vor einer Menge von Spieler- und Kreaturenköpfen.',
    matrixTitle: 'Was funktioniert, je nachdem, wo du spielst',
    matrixText:
      'Im Einzelspieler funktioniert alles. Auf einem Server brauchen einige Funktionen die Mod auf dem Server.',
    matrixLabel: 'Funktionen nach Spielart',
    feature: 'Funktion',
    places: ['Einzelspieler', 'LAN-Welt', 'Server mit der Mod', 'Server ohne die Mod'],
    rows: {
      mobs: 'Ferne Kreaturen',
      players: 'Spieler in jeder Entfernung',
      offline: 'Abgemeldete Spieler',
      unexplored: 'Aus dem Startwert erratene Kreaturen',
      birds: 'Vögel',
    },
    cells: {
      mobsMet: 'Nur Kreaturen, denen du begegnet bist',
      offlineEven: 'Auch wer ging, bevor du kamst',
      offlineSeen: 'Nur wen du gehen gesehen hast',
    },
    yes: 'Ja',
    no: 'Nein',
    noOthers: 'Keine anderen Spieler',
    notApplicable: 'Nicht zutreffend',
    notes: {
      install: {
        title: 'Leg die JAR in den mods-Ordner des Servers',
        text: 'Dieselbe Datei wie für dein Spiel, auf Fabric und Quilt dazu die Fabric API. Nichts einzurichten.',
      },
      lan: {
        title: 'LAN: nichts zu installieren',
        text: 'Eine im LAN geöffnete Welt teilt alles über das Spiel des Hosts.',
      },
      join: {
        title: 'Jeder kann beitreten',
        text: 'Spieler ohne die Mod können trotzdem beitreten. Die Mod schickt ihnen nichts.',
      },
      tell: {
        title: 'Sag es deinen Spielern',
        text: 'Der Server teilt die Position jedes Spielers mit den Spielern, die die Mod haben.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Kompatibilität',
    title: 'Funktioniert mit',
    accent: 'Voxy, Distant Horizons und mehr.',
    text: 'Auf den Blöcken, die die Mods unten rendern, siehst du Kreaturen und Spieler, ohne etwas einzurichten. Ohne eine solche Mod siehst du sie auf den Blöcken des Spiels selbst, bis zu deiner Sichtweite.',
    cards: {
      dh: {
        text: 'Kreaturen und Spieler auf den Blöcken, die Distant Horizons rendert. Ab Version 2.3.',
      },
      voxy: {
        text: 'Kreaturen und Spieler auf den Blöcken, die Voxy rendert, auch mit Shaderpaketen.',
      },
      lodistance: {
        text: 'Kreaturen und Spieler auf den Blöcken, die Lodistance rendert. Fabric, Minecraft 26.3, mit OpenGL und ohne Shader.',
      },
      farView: {
        text: 'Kreaturen auf den Blöcken, die Far View rendert. Forge und NeoForge, Minecraft 1.20.1 bis 1.21.4.',
      },
      ecstatic: {
        text: 'Kreaturen auf den Blöcken, die Ecstatic rendert. NeoForge, Minecraft 1.21.1, Einzelspieler, ohne Shader.',
      },
      bobby: {
        text: 'Kreaturen und Spieler auf den Blöcken, die es über die Sichtweite des Servers hinaus behält.',
      },
      iris: { text: 'Shaderpakete funktionieren, etwa Photon und Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Keine andere Mod nötig: Senk deine Simulationsdistanz und sieh trotzdem Kreaturen und Spieler bis zu deiner Sichtweite.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Und deine anderen Mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} Mod gelistet: Shader, Leistung, neue Kreaturen. Sieh, was funktioniert und was noch niemand getestet hat.',
          other:
            '{n} Mods gelistet: Shader, Leistung, neue Kreaturen. Sieh, was funktioniert und was noch niemand getestet hat.',
        }),
      link: 'Kompatible Mods ansehen',
    },
    request: {
      title: 'Soll noch eine Mod dieser Art unterstützt werden?',
      text: 'Nenn uns die Mod und deine Spielversion in einem GitHub-Issue, das schon zum Ausfüllen vorbereitet ist.',
      link: 'Anfragen',
    },

    matrixTitle: 'Minecraft-Versionen und Loader',
    matrixText: 'Eine JAR pro Spielversion und Loader.',
    report: 'Schon ausprobiert? Melde es',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} Datei, für Minecraft ${range}.`,
        other: `{n} Dateien, für Minecraft ${range}.`,
      }),
    keyUntested: 'Startet, Tester gesucht',
    table: 'Kompatibilitätstabelle',
    untested:
      'Das Spiel startet damit, aber noch niemand hat uns gesagt, ob die Datei in einer Welt funktioniert',
    noBuild: 'Keine Datei für diese Version',
    notAvailable: 'Nicht verfügbar',
    fallback: (range: string) =>
      `Minecraft ${range} auf Fabric, Quilt, NeoForge (ab 1.20.6) und Forge.`,
    fullTable: 'Ganze Tabelle auf GitHub',
    loaders: {
      fabric: 'Mit der Fabric API. Mod Menu optional.',
      quilt: 'Mit der Fabric API (QFAPI).',
      neoforge: 'Ab Minecraft 1.20.6, sonst nichts nötig.',
      forge: 'Sonst nichts nötig.',
    },
  },

  help: {
    eyebrow: 'Mitmachen',
    title: 'Die Mod ist in der Beta:',
    accent: 'Hilf beim Testen.',
    test: {
      title: 'Teste es auf deinem Setup',
      text: 'Sag uns, wie es auf deiner Spielversion, deinem Loader und mit deinen Mods läuft, gut oder schlecht: Jeder Bericht hilft.',
      untested: (n: number) =>
        p(n, {
          one: '{n} Datei wartet noch auf einen ersten Tester',
          other: '{n} Dateien warten noch auf einen ersten Tester',
        }),
      report: 'Bericht senden',
      /** The link to the testing page. */
      builds: 'Testversion holen',
    },
    code: {
      title: 'Beitragen',
      text: 'Schick deinen Code, deine Fehlerbehebungen und Übersetzungen als Pull Requests auf GitHub. KI ist willkommen, solange du liest, verstehst und testest, was sie schreibt.',
      guide: 'Beitragsleitfaden',
    },
    discord: {
      title: 'Discord beitreten',
      text: 'Stell eine Frage, hol dir Hilfe und verfolge die Neuigkeiten.',
      join: 'Discord beitreten',
    },
  },

  changelog: {
    eyebrow: 'Neueste Updates',
    title: 'Sieh, was sich geändert hat,',
    accent: 'Version für Version.',
    text: 'Das Changelog der Mod, wie auf GitHub.',
    textEnglish: 'Das Changelog der Mod, wie auf GitHub, auf Englisch.',
    latest: 'Neueste',
    release: 'Release-Seite',
    sides: { server: 'Server', client: 'Client' },
    kinds: {
      added: 'Hinzugefügt',
      changed: 'Geändert',
      fixed: 'Behoben',
      compat: 'Kompatibilität',
    },
    more: (n: number) =>
      p(n, { one: '{n} weitere Änderung zeigen', other: '{n} weitere Änderungen zeigen' }),
    failed: 'Das Changelog konnte gerade nicht geladen werden. Auf GitHub findest du es immer.',
    full: 'Ganzes Changelog auf GitHub',
    releases: 'Alle Releases',
    /** The link to the changelog page, on the home page. */
    every: 'Alle Versionen ansehen',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Die Fragen,',
    accent: 'die Spieler am häufigsten stellen.',
    text: 'Noch eine Frage? Stell sie auf dem Discord.',
    groups: {
      how: 'So funktioniert es',
      compatibility: 'Kompatibilität',
      performance: 'Leistung und Einstellungen',
      multiplayer: 'Mehrspieler',
      downloads: 'Downloads und Lizenz',
      ai: 'KI',
    },
    questions: questions({
      simulated: {
        q: 'Werden ferne Kreaturen simuliert?',
        a: [
          [
            'Nein, und das ist Absicht: Genau das macht die Mod so optimiert. Minecraft simuliert Objekte nur bis zu einer bestimmten Entfernung, der Simulationsdistanz. Living Horizon geht darüber hinaus, simuliert aber nicht: Die Mod rendert Kopien der Kreaturen, die nachahmen, was dort passieren könnte.',
          ],
          [
            'Die Mod ändert deine Simulationsdistanz nicht. Auch Kreaturenfarmen, Spawnen und das Kreaturenlimit ändern sich nicht.',
          ],
        ],
      },
      visual: {
        q: 'Ist es nur optisch? Macht es Kreaturenfarmen kaputt?',
        a: [
          [
            { strong: 'Nur optisch' },
            ': Ferne Kreaturen haben keine KI, und du kannst sie nicht schlagen. Kreaturenfarmen, Spawnen und das Kreaturenlimit ändern sich nicht.',
          ],
        ],
      },
      real: {
        q: 'Sind die fernen Kreaturen echt oder zufällig platziert?',
        a: [
          [
            'Es sind Kopien echter Kreaturen, dort, wo dein Spiel oder der Server sie zuletzt simuliert oder geladen hat. Eine, die seitdem gestorben oder verschwunden ist, kann noch zu sehen sein, bis du in ihre Nähe kommst. In Land, das noch niemand erkundet hat, sind die Kreaturen aus dem Startwert erraten: Sie können abweichen oder verschwunden sein, sobald du dort ankommst.',
          ],
        ],
      },
      simulation: {
        q: 'Was ist der Unterschied zu einer höheren Simulationsdistanz oder Objektweite?',
        a: [
          [
            'Bei einer höheren Simulationsdistanz berechnet der Server mehr echte Kreaturen, was viel Leistung kostet, und trotzdem schickt er sie nur bis zu einer gewissen Entfernung. Living Horizon berechnet keine echten Kreaturen: Es rendert Kopien mit einfachen Animationen, in der Ferne als vereinfachte Bilder.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: 'Wie weit zeigt es Kreaturen und Spieler?',
        a: [
          [
            'So weit du willst. Es geht unbegrenzt und hängt davon ab, wie stark dein PC ist.',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            'Eine Kreatur erscheint erst, wenn dein Spiel oder der Server sie simuliert oder geladen hat, oder als Vermutung in Land, das noch niemand erkundet hat.',
          ],
        ],
      },
      mods: {
        q: 'Funktioniert es mit meiner Mod?',
        a: [
          [
            'Sehr wahrscheinlich. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris und Shaderpakete funktionieren damit (siehe ',
            { link: 'compatibilitySection', text: 'Kompatibilität' },
            '). Living Horizon fügt nur seine fernen Kreaturen, Spieler und Vögel hinzu: Es ändert nicht, wie andere Mods die Welt zeigen. Noch nicht getestete Mods stehen auf GitHub unter dem Label ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            '. Wenn etwas kaputtgeht, eröffne ein ',
            { link: 'issues', text: 'Issue' },
            ' mit dem Namen und der Version der Mod.',
          ],
        ],
      },
      modMobs: {
        q: 'Erscheinen Kreaturen aus anderen Mods auch in der Ferne?',
        a: [
          [
            'Ja, außer ihre Mod setzt sie auf eine Art um, die zu sehr von Minecraft abweicht. Wenn eine nicht erscheint, frag in einem ',
            { link: 'issues', text: 'Issue' },
            ' oder auf dem ',
            { link: 'discord', text: 'Discord' },
            ' nach Unterstützung für ihre Mod.',
          ],
        ],
      },
      farTerrain: {
        q: 'Brauche ich Voxy, Distant Horizons, Lodistance oder Ecstatic?',
        a: [
          [
            'Nein. Ohne sie siehst du ferne Kreaturen und Spieler auf den Blöcken des Spiels selbst, bis zu deiner Sichtweite. Mit einer davon siehst du sie auch auf den Blöcken, die sie rendert.',
          ],
        ],
      },
      frameRate: {
        q: 'Kostet es mich FPS?',
        a: [
          [
            'Ein wenig: Mehr Kreaturen zu zeichnen kostet FPS. Wird dein Spiel langsamer, lass die vereinfachten Bilder an und wähl eine niedrigere Voreinstellung.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'Sind diese beiden Einstellungen gleichzeitig unbegrenzt, kann das Spiel abstürzen.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: 'Kann ich wählen, was angezeigt wird?',
        a: [
          [
            'Ja. Jeder Teil lässt sich ein- oder ausschalten.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['Du kannst auch Kreatur für Kreatur wählen.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: 'Verändert es meine Welt oder lädt es Chunks?',
        a: [
          [
            'Nein. Es ändert nichts an deiner Welt und lädt keinen Chunk. Was es sich merkt, speichert es in eigenen Dateien: im Ordner ',
            { code: 'config' },
            ' und, für das, was der Server teilt, in ',
            { code: 'livinghorizon-positions.dat' },
            ' im Weltordner. Entfernst du die Mod, bleibt deine Welt, wie sie war.',
          ],
          ['Auf einem Server schickt die Mod Positionen nur an die Spieler, die sie haben.'],
        ],
      },
      server: {
        q: 'Braucht der Server die Mod?',
        a: [
          [
            'Nein: Fast alles funktioniert im Einzelspieler, und du kannst damit jedem Server beitreten. Aber damit du die anderen Spieler aus der Ferne siehst, braucht auch der Server die Mod. Dann teilt er auch mehr Kreaturen und abgemeldete Spieler. Siehe ',
            { link: 'serversSection', text: 'Mehrspieler' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Funktioniert es auf Paper- oder Spigot-Servern?',
        a: [
          [
            'Du kannst mit der Mod darauf spielen, wie auf jedem Server ohne sie. Die Mod selbst läuft aber nur auf Servern mit Fabric, Quilt, NeoForge und Forge, ein Paper- oder Spigot-Server teilt also nichts. Ein Plugin für Paper wird in ',
            { link: 'paperPlugin', text: '#156' },
            ' besprochen.',
          ],
        ],
      },
      nothing: {
        q: 'Ich sehe keine fernen Kreaturen oder Spieler. Warum?',
        a: [
          {
            list: [
              [
                'Damit du ferne Spieler siehst, braucht auch der Server die Mod. Sein Betreiber kann außerdem einschränken, wer geteilt wird (siehe die ',
                { link: 'serverSettings', text: 'Servereinstellungen' },
                ').',
              ],
              [
                'Auf einem Server ohne die Mod siehst du nur die Kreaturen, denen du begegnet bist. Mit Voxy oder Distant Horizons siehst du auch erratene.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Kann man damit cheaten? Ist es auf Servern erlaubt?',
        a: [
          [
            'Es zeigt andere Spieler nur, wo der Server es erlaubt. Ferne Spieler erscheinen nur auf einem Server mit der Mod, und sein Betreiber wählt, was er teilt: wie weit, nur mit Teamkameraden, und welche Spieler und Dimensionen verborgen bleiben. ',
            { code: '"sharePlayers": false' },
            ' schaltet es ab (siehe die ',
            { link: 'serverSettings', text: 'Servereinstellungen' },
            '). Unsichtbare Spieler und Spieler im Zuschauermodus werden nie geteilt. Schleichende Spieler vorerst schon (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'Auf anderen Servern siehst du nur, was dein eigenes Spiel gesehen hat. Die Mod schickt nichts an den Server. Jeder Server hat aber seine eigenen Regeln zu Mods: Frag sein Team.',
          ],
        ],
      },
      bedrock: {
        q: 'Gibt es eine Bedrock-Version?',
        a: [['Nein. Living Horizon ist eine Mod für Minecraft Java Edition.']],
      },
      version: {
        q: 'Meine Spielversion wird nicht unterstützt. Kommt sie noch?',
        a: [
          [
            'Sag auf dem ',
            { link: 'discord', text: 'Discord' },
            ', welche Version und welchen Loader du spielst. Das hilft bei der Wahl, was als Nächstes kommt.',
          ],
        ],
      },
      modpack: {
        q: 'Darf ich es in ein Modpack packen?',
        a: [['Ja. Nimm die offizielle Datei und nenne den Urheber.']],
      },
      abandoned: {
        q: 'Was, wenn das Projekt aufgegeben wird?',
        a: [
          [
            'Die Lizenz sieht das vor. Sobald das Projekt für aufgegeben erklärt ist (sein Repository archiviert oder seine README sagt es), wird seine Lizenz zur GPL: Jeder darf das Projekt mit Namensnennung weiterführen. Siehe Abschnitt 5 der ',
            { link: 'license', text: 'Lizenz' },
            '.',
          ],
        ],
      },
      ai: {
        q: 'Wurde es mit KI gemacht?',
        a: [
          [
            'Ja, mit Absicht. Living Horizon ist vor allem eine Spielwiese für mich, auf der ich meine Fähigkeiten in der Orchestrierung von KI ausbaue. KI gehört heute zur Softwareentwicklung, und eines Tages wird sie für alle lokal laufen: Darauf muss man sich vorbereiten, und ich habe mich entschieden, es mit diesem Projekt zu tun. Ich habe es auch gemacht, weil es diese Mod nicht gab und ich sie brauchte.',
          ],
          [
            'KI schreibt einen Großteil des Codes. Ich entscheide, wie die Mod funktioniert, teste jede Änderung im Spiel und behebe, was schiefgeht. Ich weiß, wie sie funktioniert: Ihre Techniken, etwa Impostors, LODs oder fertige Animationen, sind in der Spieleentwicklung üblich, meinem Beruf. Ohne KI könnte es dieses Projekt nicht geben: Es läuft auf vier Loadern und rund fünfzehn Minecraft-Versionen, mit vielen anderen Mods, und jede Version bringt viel anzupassen und zu beheben.',
          ],
          [
            'Am meisten habe ich bei diesem Projekt über Automatisierung gelernt: was sich automatisieren lässt, wie man das Projekt aufbaut, was KI kann und was nicht. Ich verstehe alles, was eingerichtet wurde, und stelle seine Struktur ständig infrage. Der KI zu sagen, sie solle alles machen, funktioniert nicht: Man muss sich auskennen und sie führen. Ein solches Projekt ist nicht für jeden machbar, noch nicht. Es kostet mich trotzdem Zeit: Tests, Lesen, verstehen, was die Automatisierungen tun, viel Nachdenken.',
          ],
          [
            'Ich verstehe, dass dich das abschrecken kann. Aber die Softwareentwicklung von früher ist vorbei. Ich war selbst Modder bei Call of Duty: Black Ops III, ab 2017: Meine Mods wurden im Steam Workshop über eine Million Mal heruntergeladen (siehe mein ',
            { link: 'portfolio', text: 'Portfolio' },
            '). Leider muss man mit dem Fortschritt gehen.',
          ],
        ],
      },
      modrinth: {
        q: 'Ist es auf Modrinth?',
        a: [
          [
            'Ja, auf ',
            { link: 'modrinth', text: 'seiner Modrinth-Seite' },
            '. Modrinth hatte das Projekt abgelehnt, und jetzt ist es wieder da, aber nicht gelistet: In der Suche von Modrinth erscheint es nicht, du brauchst den Link. ',
            { link: 'modrinthRules', text: 'Die Regeln von Modrinth' },
            ' erlauben nicht, dass ein hauptsächlich mit KI erstelltes Projekt öffentlich ist.',
          ],
          [
            'Dieselben Dateien gibt es auf ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' und der ',
            { link: 'releases', text: 'Release-Seite auf GitHub' },
            '.',
          ],
          [
            'Nicht gelistet heißt nicht unsicher. Der Code ist öffentlich in seinem ',
            { link: 'github', text: 'GitHub-Repository' },
            ', GitHub baut jedes Release daraus mit öffentlichen Build-Logs, und die Mod hat keinen eigenen Code, der sich mit dem Internet verbindet.',
          ],
        ],
      },
    }),
    ask: 'Auf Discord fragen',
    copyLink: 'Link kopieren',
    copied: 'Link kopiert',
    issue: 'Issue eröffnen',
  },

  download: {
    eyebrow: 'Download',
    title: 'Hol dir',
    accent: 'Living Horizon',
    text: {
      before:
        'Es ist kostenlos. Wähle deine Spielversion und deinen Loader und leg die Datei dann in deinem Ordner',
      after: 'ab.',
    },
    latest: 'Neuestes Release',
    version: 'Minecraft-Version',
    loader: 'Loader',
    needs: { before: '· benötigt die', after: '' },
    untested:
      'Das Spiel startet mit dieser Datei, aber noch niemand hat uns gesagt, ob sie in einer Welt funktioniert',
    jar: 'JAR herunterladen',
    allFiles: 'Alle Dateien auf GitHub',
    releasePage: 'Von der Release-Seite holen',
    sameJar: 'Dieselbe JAR kommt auf deinen Server',
    pick: 'Wähle deine Datei auf der Release-Seite oder auf CurseForge.',
    total: 'Downloads, alle Plattformen',
    count: (n: number) => p(n, { one: '{n} Download', other: '{n} Downloads' }),
    noCount: 'Downloadzahl nicht verfügbar',
    soon: 'Bald verfügbar',
    checking: 'Wird geprüft…',
    everyFile: 'alle Dateien',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { one: '{n} Modpack', other: '{n} Modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Modpacks',
    accent: 'mit Living Horizon.',
    text: 'Du hast eins damit gebaut? Es erscheint hier von selbst.',
    by: (authors: string) => `von ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Auf ${platform} herunterladen`,
    none: 'Noch kein Modpack enthält Living Horizon. Deins könnte das erste sein.',
    loading: 'Modpacks werden geladen…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { one: 'Zur Modpack-Seite', other: 'Alle {n} Modpacks ansehen' }),
  },

  mods: {
    eyebrow: 'Kompatibilität',
    title: 'Funktioniert es',
    accent: 'mit deinen Mods?',
    text: 'Sieh, welche Mods funktionieren, welche ein bekanntes Problem haben und welche noch niemand getestet hat. Die Liste wächst mit jedem Test. Die Notizen sind auf Englisch.',
    search: 'Mod suchen',
    filter: 'Nach Status filtern',
    all: 'Alle',
    status: { works: 'Funktioniert', issue: 'Bekanntes Problem', untested: 'Noch nicht getestet' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Shaderpakete',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform}-Seite`,
    none: 'Keine Mod passt zu deiner Suche.',
    missing: {
      title: 'Fehlt eine Mod?',
      text: 'Sag uns, wie Living Horizon damit läuft, gut oder schlecht: Jeder Bericht hilft.',
      link: 'Von einer Mod berichten',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: 'Die Liste konnte gerade nicht geladen werden. Sie ist immer auf GitHub.',
    failedLink: 'Liste auf GitHub ansehen',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Testen',
    title: 'Probier die nächste Version',
    accent: 'vor ihrer Veröffentlichung.',
    text: 'Testversionen erscheinen, sobald eine Änderung fertig ist, für jede Spielversion und jeden Loader. Sag uns, was du findest: Deine Berichte entscheiden, wann die Version veröffentlicht wird.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'Die nächste Version',
      text: 'Diese Version enthält alle Änderungen, die für die nächste Veröffentlichung fertig sind.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'Eine Änderung nach der anderen',
      text: 'Jede dieser Versionen bringt eine Änderung, die noch nicht in der Mod ist, etwa die Unterstützung für eine andere Mod.',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `Kompatibilität mit ${mods}`,
    pull: (n: number) => `Pull Request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Baut auf der nächsten Version auf, die noch in Entwicklung ist',
      main: 'Baut auf einer veröffentlichten Version auf',
      other: (branch: string) => `Baut auf dem Branch ${branch} auf`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `Vor v${version} erstellt: Änderungen aus dieser Version können fehlen.`,
    latest: 'Neueste Testversion',
    badge: 'Testversion',
    warning:
      'Diese Version ist nicht fertig: Sie kann Dinge kaputt machen. Sichere deine Welten, bevor du sie ausprobierst.',
    notes: 'Was sie bringt',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Direkt von der Version auf GitHub, auf Englisch.',
    previous: 'Frühere Testversionen',
    none: 'Gerade gibt es keine Testversion. Die nächste erscheint hier, sobald sie veröffentlicht ist.',
    report: {
      title: 'Ein Problem gefunden?',
      text: 'Eröffne ein Issue mit deiner Spielversion, deinem Loader, deinen Mods und dem, was du gesehen hast.',
      link: 'Issue eröffnen',
    },
    discord: {
      title: 'Werde Tester',
      text: 'Jede Testversion wird auf dem Discord angekündigt, wo Tester teilen, was sie finden.',
      link: 'Discord beitreten',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Projekt unterstützen',
    title: 'Unterstütze',
    accent: 'Living Horizon.',
    text: 'Die Mod ist kostenlos und entsteht in der Freizeit. Du kannst mit einer Spende helfen, oder kostenlos auf den Wegen unten.',
    donate: {
      title: 'Spenden',
      text: 'Eine Spende bezahlt die Zeit für die Mod: neue Funktionen, Fehlerbehebungen und Unterstützung für mehr Versionen.',
    },
    others: 'Weitere Wege zu helfen',
    star: {
      title: 'Gib einen Stern auf GitHub',
      text: 'Ein Stern hilft anderen Spielern, das Projekt zu finden.',
      link: 'Stern auf GitHub geben',
    },
    test: {
      title: 'Teste es mit deinem Setup',
      text: 'Sag uns, wie es mit deiner Spielversion, deinem Loader und deinen Mods läuft, gut oder schlecht.',
      link: 'Bericht senden',
    },
    contribute: {
      title: 'Übersetzen oder mitwirken',
      text: 'Schick deinen Code, deine Fehlerbehebungen und Übersetzungen als Pull Requests auf GitHub.',
      link: 'Beitragsleitfaden',
    },
    share: {
      title: 'Erzähl davon',
      text: 'Teile deine Screenshots, erzähl deinen Freunden davon und sag auf dem Discord, was du dir als Nächstes wünschst.',
      link: 'Discord beitreten',
    },
    thanks: 'Danke, dass du mit Living Horizon spielst.',
  },

  settings,

  footer: {
    tagline:
      'Unbegrenzte Sichtweite für Kreaturen. Eine Mod für Minecraft Java Edition, für dein Spiel und deinen Server.',
    beta: 'Beta: Rechne mit Bugs und erzähl uns davon.',
    project: 'Projekt',
    docs: 'Dokumentation',
    license: 'Lizenz',
    community: 'Community',
    bug: 'Bug melden',
    contribute: 'Mitmachen',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Modpack-Liste von', after: '' },
    official:
      'Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.',
  },
};
