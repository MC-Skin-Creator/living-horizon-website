import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('de');

export const de: Messages = {
  meta: {
    title: 'Living Horizon – Minecraft-Mod für ferne Kreaturen und Spieler',
    description:
      'Living Horizon ist eine Minecraft-Mod, die Kreaturen, Spieler und Vögel weit über deine Sichtweite hinaus zeigt, auch auf dem Gelände von Distant Horizons und Voxy. Im Einzelspieler, im LAN und auf Servern. Für Fabric, Quilt, NeoForge und Forge. Jetzt als Beta.',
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
    mods: {
      title: 'Kompatible Mods',
      description:
        'Die Minecraft-Mods, die mit Living Horizon funktionieren, die mit einem bekannten Problem und die, die noch niemand getestet hat: fernes Gelände, Shader, Leistung und neue Kreaturen.',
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
        'Probier die nächste Version von Living Horizon vor ihrer Veröffentlichung: Lade die neueste Testversion für deine Spielversion und deinen Loader herunter und sieh, was sie bringt.',
    },
    support: {
      title: 'Projekt unterstützen',
      description:
        'Wege, Living Horizon zu helfen: spenden, auf GitHub einen Stern geben, es mit deinem Setup testen, mitwirken oder davon erzählen.',
    },
  },

  hero: {
    scene:
      'Illustration: Hügel in der Abenddämmerung, mit Dorfbewohnern, Tieren, Reitern und anderen Spielern in der Ferne und Gänsen am Himmel.',
    news: 'Jetzt auf dem Gelände von Lodistance, Far View und Ecstatic',
    tagline: 'Bringt Leben',
    taglineAccent: 'in die Ferne.',
    lede: {
      before:
        'Sieh Kreaturen, Vögel und andere Spieler aus der Ferne, auf dem Gelände des Spiels selbst oder auf dem fernen Gelände von',
      after: ', weit über deine Sichtweite hinaus. Im Einzelspieler, im LAN und auf Servern.',
    },
    facts: 'Das Projekt auf einen Blick',
    latest: 'Aktuell',
    updated: 'Aktualisiert',
    downloads: 'Downloads',
    minecraft: 'Minecraft',
    loaders: 'Loader',
    sourceCode: 'Quellcode',
    whatsNew: 'Was ist neu',
    platforms: 'Erhältlich auf',
  },

  concept: {
    eyebrow: 'Worum es geht',
    title: 'Sieh Kreaturen jenseits deiner Sichtweite,',
    accent: 'so weit du willst.',
    text: 'Minecraft zeigt Kreaturen und Spieler schon nach wenigen Chunks nicht mehr, und Mods für fernes Gelände lassen das Land dahinter leer. Living Horizon zeigt sie so weit, wie du willst, als vereinfachte Bilder, die dein Spiel wenig belasten.',
    diagram:
      'Diagramm: Ohne Living Horizon siehst du Kreaturen nur innerhalb deiner Sichtweite, und das ferne Gelände ist leer. Mit der Mod siehst du Kreaturen, Spieler und Vögel auf dem ganzen fernen Gelände, bis zum Horizont.',
    you: 'Du',
    renderDistance: 'Sichtweite / Simulationsdistanz',
    farTerrain: 'Fernes Gelände ·',
    horizon: 'Horizont',
    without: { before: '', mark: 'Ohne', after: 'Living Horizon' },
    with: { before: '', mark: 'Mit', after: 'Living Horizon' },
    empty: 'leer',
  },

  features: {
    eyebrow: 'Funktionen',
    title: 'Alles, was lebt,',
    accent: 'auch jenseits deiner Sichtweite.',
    text: 'Kreaturen, Spieler, abgemeldete Spieler und Vögel. Sie belasten dein Spiel so wenig, dass du sie immer anlassen kannst.',
    stats: [
      { value: '512', label: 'Blöcke für Kreaturen als Standard, bis Unbegrenzt' },
      { value: '6', label: 'unterstützte Mods für fernes Gelände' },
      { value: '0', label: 'Änderungen an deiner Welt' },
      { value: '14', label: 'Sprachen' },
    ],
    near: 'Aus der Nähe: die ganze Kreatur',
    far: 'Aus der Ferne: ein vereinfachtes Bild',
    items: {
      mobs: {
        title: 'Ferne Kreaturen',
        lines: bullets([
          [
            'Du siehst Kreaturen weit über deine Sichtweite hinaus, auch die aus anderen Mods: standardmäßig 512 Blöcke weit, mit ',
            { em: 'Kreaturen‐Sichtweite' },
            ' bis ',
            { em: 'Unbegrenzt' },
            '.',
          ],
          [
            'Jede erscheint dort, wo dein Spiel oder der Server sie zuletzt gesehen hat. Kommst du näher, übernimmt die echte Kreatur.',
          ],
          [
            'Sie laufen auf dem Gelände von Voxy, Distant Horizons und anderen Mods für fernes Gelände (siehe ',
            { link: 'compatibilitySection', text: 'Kompatibilität' },
            ').',
          ],
          [
            'Auch in Land, das noch niemand erkundet hat, gibt es Kreaturen, erraten aus dem Startwert (',
            { em: 'Erratene Kreaturen' },
            '). Sie können abweichen oder verschwunden sein, sobald du dort ankommst.',
          ],
          [
            'Das ist nur optisch: Farmen, Spawnen und das Kreaturenlimit funktionieren wie ohne die Mod.',
          ],
        ]),
        where: 'Überall. Auf einem Server mit der Mod sogar Kreaturen, denen du nie begegnet bist.',
      },
      players: {
        title: 'Ferne Spieler',
        lines: bullets([
          [
            'Du siehst die anderen Spieler aus der Ferne, mit Skin, Ausrüstung und Reittier: standardmäßig 4.000 Blöcke weit, mit ',
            { em: 'Spieler‐Sichtweite' },
            ' bis ',
            { em: 'Unbegrenzt' },
            '.',
          ],
          ['Du siehst, wie sie auf einem Pferd reiten, Boot fahren oder mit Elytren gleiten.'],
          [
            'Der Serverbetreiber wählt, was geteilt wird: wie weit, ob nur mit Teamkameraden und welche Spieler und Dimensionen verborgen bleiben (siehe die ',
            { link: 'serverSettings', text: 'Servereinstellungen' },
            ').',
          ],
          [
            'Spieler im Zuschauermodus und unsichtbare Spieler siehst du nie. Spieler ohne die Mod können trotzdem beitreten.',
          ],
        ]),
        where: 'Im LAN und auf Servern mit der Mod.',
      },
      offline: {
        title: 'Offline‐Spieler',
        lines: bullets([
          [
            'Spieler, die sich abmelden, bleiben dort, wo sie gegangen sind, mit ihrem Namen, ',
            { em: '(offline)' },
            ' und der Angabe, wann sie zuletzt gesehen wurden.',
          ],
          ['Sie spazieren, sitzen, angeln, stellen sich bei Regen unter und schlafen nachts.'],
          [
            'Sie erwidern deinen Blick, gehen in die Hocke, wenn du es tust, und heben ihren Schild, wenn Monster näher kommen.',
          ],
          [
            'Das ist nur optisch: Kreaturen ignorieren sie, und du schiebst sie beiseite, wenn du in sie hineinläufst.',
          ],
        ]),
        where:
          'Überall. Auf einem Server mit der Mod auch die, die vor deinem Beitritt gegangen sind.',
      },
      birds: {
        title: 'Vögel',
        lines: bullets([
          [
            'Vögel aller Art fliegen über das Land, von Gänsen in V-Formation bis zu Möwen an der Küste. Nachts kommen Fledermäuse heraus.',
          ],
          [
            'Sie landen auf Bäumen, Dächern, Feldern, Stränden und Teichen und fliegen auseinander, wenn du näher kommst.',
          ],
          ['Nur du siehst sie: Deiner Welt wird nichts hinzugefügt.'],
          ['In ', { em: 'Vogelarten …' }, ' wählst du, welche Arten fliegen.'],
        ]),
        where: 'Überall, nichts einzurichten.',
      },
      light: {
        title: 'Vereinfachte Bilder und Leistung',
        lines: bullets([
          [
            'In der Ferne werden Kreaturen, Fahrzeuge, Spieler und Vögel zu vereinfachten Bildern. Sie kosten viel weniger Leistung, darum kannst du viel mehr davon sehen.',
          ],
          [
            'Die Bilder drehen sich flüssig, wenn du um sie herumgehst, und Shaderpakete wie Photon beleuchten sie wie den Rest der Welt.',
          ],
          [
            'Ferne Kreaturen haben keine KI, nur einfache Animationen: Du kannst deine Simulationsdistanz senken und siehst trotzdem eine lebendige Welt.',
          ],
          [
            'Eine ',
            { em: 'Voreinstellung' },
            ', von ',
            { em: 'Kartoffel' },
            ' bis ',
            { em: 'Ultra' },
            ', stellt alles auf einmal ein. Vorsicht: Stehen ',
            { em: 'Max. Kreaturen' },
            ' und ',
            { em: 'Kreaturen‐Sichtweite' },
            ' beide auf ',
            { em: 'Unbegrenzt' },
            ', kann das Spiel abstürzen.',
          ],
        ]),
        where: 'Alles läuft in deinem Spiel. Der Server teilt nur Positionen.',
      },
    },
  },

  compare: {
    eyebrow: 'Vorher / nachher',
    title: 'Dieselbe Aussicht,',
    accent: 'ohne und mit der Mod.',
    text: 'Zieh am Regler: Links ist die Ferne leer, rechts ist sie voller Kreaturen, Spieler und Vögel.',
    tabs: 'Szenen',
    shots: {
      valley: { title: 'Tal', text: 'Herden von Schafen, Kühen und Schweinen füllen das Tal.' },
      village: {
        title: 'Dorf',
        text: 'Ein Dorf in 1.500 Blöcken Entfernung, mit seinen Dorfbewohnern und ihrem Eisengolem.',
      },
      pillagers: {
        title: 'Plünderer',
        text: 'Eine Plünderer-Patrouille auf einem Kamm, 250 Blöcke entfernt.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Ghasts schweben über der Lava, weit jenseits deiner Sichtweite.',
      },
      endermen: { title: 'Ende', text: 'Endermen streifen über eine Insel des Endes.' },
      'offline-players': {
        title: 'Offline‐Spieler',
        text: 'Ein Lager, dessen Spieler sich abgemeldet haben: Sie leben weiter, wo sie gegangen sind.',
      },
      birds: { title: 'Vögel', text: 'Vogelschwärme ziehen über den Himmel.' },
      shaders: {
        title: 'Shader',
        text: 'Mit Shaderpaket, bei Sichtweite und Simulationsdistanz 12: Auf den fernen Hügeln sind Tiere zu sehen.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Ohne Shader, bei Sichtweite und Simulationsdistanz 12: Herden von Kühen und Pferden füllen die fernen Ebenen.',
      },
    },
    shotWithout: (text: string) => `Screenshot aus dem Spiel ohne Living Horizon. ${text}`,
    shotWith: (text: string) => `Screenshot aus dem Spiel mit Living Horizon. ${text}`,
    badgeWithout: 'Ohne die Mod',
    badgeWith: 'Mit Living Horizon',
    slider: 'Verschieben, um die Ansicht ohne und mit Living Horizon zu vergleichen',
  },

  clips: {
    'distance-comes-alive':
      'Kreaturen leben auch jenseits deiner Sichtweite, auf dem Gelände von Voxy oder Distant Horizons.',
    'village-1500-blocks': 'Ein Dorf und seine Dorfbewohner, 1.500 Blöcke entfernt.',
    'pillager-patrol': 'Entdecke eine Plünderer-Patrouille, bevor sie dich sieht.',
    'wild-horses-spyglass': 'Finde mit dem Fernrohr ein wildes Pferd, Hunderte Blöcke entfernt.',
    'distance-is-yours':
      'Du bestimmst, wie weit du Kreaturen siehst: 3.000 Blöcke, mehr oder ganz ohne Grenze.',
    'nether-ghasts': 'Ghasts schweben durch den Nether, weit jenseits deiner Sichtweite.',
    'nether-piglins': 'Piglins auf der anderen Seite der Lava.',
    'endermen-islands':
      'Endermen auf den fernen Inseln des Endes: eine Vermutung, nicht ihr tatsächlicher Ort.',
    'distant-players':
      'Deine Freunde bleiben auf jede Entfernung sichtbar, wenn auch der Server die Mod hat.',
    'offline-players':
      'Spieler, die sich abgemeldet haben, bleiben, wo sie gegangen sind, und leben weiter.',
    birds: 'Vogelschwärme ziehen über den Himmel.',
    'works-with': 'Funktioniert mit Voxy, Distant Horizons und Shaderpaketen.',
  },

  servers: {
    eyebrow: 'Mehrspieler',
    title: 'Installiere sie auf deinem Server,',
    accent: 'um die anderen Spieler aus der Ferne zu sehen.',
    text: 'Dieselbe Datei kommt auf den Server. Er teilt dann jeden Spieler, die Kreaturen um ihn herum und die abgemeldeten Spieler mit allen, die die Mod haben.',
    cover: 'Der Schriftzug von Living Horizon vor einer Menge von Spieler- und Kreaturenköpfen.',
    matrixTitle: 'Was du siehst, hängt davon ab, wo du spielst',
    matrixText:
      'Im Einzelspieler funktioniert alles. Auf einem Server brauchen einige Funktionen die Mod auf dem Server.',
    matrixLabel: 'Funktionen nach Spielart',
    feature: 'Funktion',
    places: ['Einzelspieler', 'LAN-Welt', 'Server mit der Mod', 'Server ohne die Mod'],
    rows: {
      mobs: 'Kreaturen am Horizont',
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
    accent: 'diesen Mods für fernes Gelände.',
    text: 'Auf dem fernen Gelände der Mods unten siehst du Kreaturen und Spieler, ohne etwas einzurichten. Ohne eine solche Mod siehst du sie auf dem Gelände des Spiels selbst, bis zu deiner Sichtweite.',
    cards: {
      dh: { text: 'Ab Version 2.3. Kreaturen und Spieler auf seinem Gelände.' },
      voxy: { text: 'Kreaturen und Spieler auf seinem Gelände, auch mit Shaderpaketen.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Kreaturen und Spieler auf seinem Gelände, mit OpenGL und ohne Shader.',
      },
      farView: {
        text: 'Forge und NeoForge, Minecraft 1.20.1 bis 1.21.4. Kreaturen auf seinem Gelände.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, Einzelspieler. Kreaturen auf seinem Gelände, ohne Shader.',
      },
      bobby: {
        text: 'Kreaturen und Spieler auf dem Gelände, das es über die Sichtweite des Servers hinaus behält.',
      },
      iris: { text: 'Shaderpakete funktionieren, etwa Photon und Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Keine Mod für fernes Gelände nötig: Senk deine Simulationsdistanz und sieh trotzdem eine lebendige Welt, bis zu deiner Sichtweite.',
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
      title: 'Soll deine Mod für fernes Gelände unterstützt werden?',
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
    title: 'Eine Beta,',
    accent: 'gebaut mit ihren Spielern.',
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
      text: 'Fragen, Neuigkeiten, Screenshots und Hilfe, mit dem Autor und anderen Spielern.',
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
    title: 'Fragen?',
    accent: 'Antworten.',
    text: 'Was Spieler am häufigsten fragen. Alles andere frag einfach auf dem Discord.',
    groups: {
      how: 'So funktioniert es',
      compatibility: 'Kompatibilität',
      performance: 'Leistung und Einstellungen',
      multiplayer: 'Mehrspieler',
      downloads: 'Downloads und Lizenz',
      ai: 'KI',
    },
    questions: questions({
      visual: {
        q: 'Ist es nur optisch? Macht es Kreaturenfarmen kaputt?',
        a: [
          [
            'Nur optisch: Ferne Kreaturen haben keine KI, und du kannst sie nicht schlagen. Farmen, Spawnen und das Kreaturenlimit funktionieren wie ohne die Mod.',
          ],
        ],
      },
      real: {
        q: 'Sind die fernen Kreaturen echt oder zufällig platziert?',
        a: [
          [
            'Es sind echte Kreaturen, dort, wo dein Spiel oder der Server sie zuletzt gesehen hat. Eine, die seitdem gestorben oder verschwunden ist, kann noch zu sehen sein, bis du in ihre Nähe kommst. In Land, das noch niemand erkundet hat, sind die Kreaturen aus dem Startwert erraten: Sie können abweichen oder verschwunden sein, sobald du dort ankommst.',
          ],
        ],
      },
      simulation: {
        q: 'Was ist der Unterschied zu einer höheren Simulationsdistanz oder Objektweite?',
        a: [
          [
            'Es berechnet keine echten Kreaturen. Bei einer höheren Simulationsdistanz berechnet der Server mehr davon, was viel Leistung kostet, und trotzdem schickt er sie nur bis zu einer gewissen Entfernung. Living Horizon zeigt stattdessen Kopien: Sie spielen einfache Animationen ab und werden in der Ferne zu vereinfachten Bildern (',
            { em: 'Vereinfachte Objekte' },
            ').',
          ],
        ],
      },
      range: {
        q: 'Wie weit zeigt es Kreaturen und Spieler?',
        a: [
          [
            'Kreaturen: standardmäßig 512 Blöcke, mit ',
            { em: 'Kreaturen‐Sichtweite' },
            ' bis zu ',
            { em: 'Unbegrenzt' },
            '. Spieler, Boote und Fahrzeuge: standardmäßig 4.000 Blöcke, was ',
            { em: 'Spieler‐Sichtweite' },
            ' und ',
            { em: 'Objekt‐Sichtweite' },
            ' ändern können. Eine Kreatur erscheint erst, wenn dein Spiel oder der Server sie gesehen hat, oder als Vermutung in Land, das noch niemand erkundet hat.',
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
            'Nein. Ohne sie siehst du ferne Kreaturen und Spieler auf dem Gelände des Spiels selbst, bis zu deiner Sichtweite. Mit einer davon siehst du sie auch auf deren fernem Gelände.',
          ],
        ],
      },
      frameRate: {
        q: 'Kostet es mich FPS?',
        a: [
          [
            'Ein wenig: Mehr Kreaturen zu zeichnen kostet FPS. Wird dein Spiel langsamer, lass ',
            { em: 'Vereinfachte Kreaturen' },
            ' und ',
            { em: 'Vereinfachte Objekte' },
            ' an und wähl eine niedrigere ',
            { em: 'Voreinstellung' },
            '. Stehen ',
            { em: 'Max. Kreaturen' },
            ' und ',
            { em: 'Kreaturen‐Sichtweite' },
            ' beide auf ',
            { em: 'Unbegrenzt' },
            ', kann das Spiel abstürzen.',
          ],
        ],
      },
      choose: {
        q: 'Kann ich wählen, was angezeigt wird?',
        a: [
          [
            'Ja. ',
            { em: 'Kreaturen anzeigen' },
            ', ',
            { em: 'Spieler anzeigen' },
            ', ',
            { em: 'Offline‐Spieler' },
            ' und ',
            { em: 'Vögel anzeigen' },
            ' schalten jeden Teil ein oder aus. Mit ',
            { em: 'Kreaturen & Objekte …' },
            ' wählst du Kreatur für Kreatur.',
          ],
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
        q: 'Warum ist es nicht mehr auf Modrinth?',
        a: [
          [
            'Living Horizon war auf Modrinth, nicht gelistet. Ich habe darum gebeten, es wieder öffentlich zu machen, und nach dieser zweiten Anfrage hat Modrinth das Projekt abgelehnt: Dort ist es überhaupt nicht mehr erreichbar. Ich spreche mit ihnen, um zu versuchen, es zurückzubringen.',
          ],
          [
            'Bis dahin gibt es dieselben Dateien auf ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' und der ',
            { link: 'releases', text: 'Release-Seite auf GitHub' },
            '. Es tut mir leid für alle, die es von Modrinth hatten: Ich hätte sie nicht noch einmal fragen sollen.',
          ],
          [
            'Abgelehnt heißt nicht unsicher. Der Code ist öffentlich in seinem ',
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
    title: 'Schon in',
    accent: 'Modpacks.',
    text: 'Diese Packs enthalten Living Horizon. Du hast eins damit gebaut? Es erscheint hier von selbst.',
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

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Testen',
    title: 'Probier die nächste Version',
    accent: 'vor ihrer Veröffentlichung.',
    text: 'Testversionen erscheinen, sobald eine Änderung fertig ist, für jede Spielversion und jeden Loader. Sag uns, was du findest: Deine Berichte entscheiden, wann die Version veröffentlicht wird.',
    latest: 'Neueste Testversion',
    badge: 'Testversion',
    warning:
      'Diese Version ist nicht fertig: Sie kann Dinge kaputt machen. Sichere deine Welten, bevor du sie ausprobierst.',
    version: 'Minecraft-Version',
    loader: 'Loader',
    download: 'JAR herunterladen',
    allFiles: 'Alle Dateien auf GitHub',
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
    title: 'Hilf Living Horizon',
    accent: 'beim Wachsen.',
    text: 'Living Horizon ist kostenlos und entsteht in der Freizeit. Jede Hilfe, eine Spende oder ein paar Minuten, bringt es weiter.',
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

  footer: {
    tagline:
      'Bringt Leben in die Ferne. Eine Mod für Minecraft Java Edition, für dein Spiel und deinen Server.',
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
