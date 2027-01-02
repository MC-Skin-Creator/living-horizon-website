import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/it.json';

const p = plural('it');

export const it: Messages = {
  meta: {
    title: 'Living Horizon – Distanza di visibilità illimitata per le creature di Minecraft',
    description:
      'Living Horizon è una mod per Minecraft con distanza di visibilità illimitata per le creature: tutte le creature e tutti i giocatori renderizzati a qualsiasi distanza, in modo ottimizzato, fuori dalla tua distanza di visibilità e di simulazione. Funziona con Voxy e Distant Horizons, in giocatore singolo e sui server. Per Fabric, Quilt, NeoForge e Forge. Ora in beta.',
  },

  language: {
    label: 'Lingua',
  },

  common: {
    download: 'Scarica',
    becomeTester: 'Diventa tester',
    needsTesters: 'Servono tester',
    tested: 'Testata',
    seenWorking: 'Vista funzionare in un mondo',
    new: 'Novità',
    beta: 'Beta',
    changelog: 'Changelog',
    logo: (name: string) => `Logo di ${name}`,
  },

  nav: {
    label: 'Principale',
    tag: 'beta',
    menu: 'Menu',
    features: 'Funzionalità',
    mods: 'Mod',
    modpacks: 'Modpack',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Test',
    support: 'Supporta',
    download: (version: string) => `Scarica v${version}`,
  },

  pages: {
    download: {
      title: 'Scarica',
      description:
        'Scarica Living Horizon per Fabric, Quilt, NeoForge o Forge: scegli la tua versione di Minecraft e prendi il file.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Vedi creature e giocatori sui blocchi renderizzati da Voxy, oltre la tua distanza di simulazione, con la mod Living Horizon per Minecraft.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Vedi creature e giocatori sui blocchi renderizzati da Distant Horizons, oltre la tua distanza di simulazione, con la mod Living Horizon per Minecraft.',
    },
    mods: {
      title: 'Mod compatibili',
      description:
        'Le mod di Minecraft che funzionano con Living Horizon, quelle con un problema noto e quelle che nessuno ha ancora testato: blocchi lontani, shader, prestazioni e nuove creature.',
    },
    modpacks: {
      title: 'Modpack',
      description:
        'I modpack di Minecraft che includono Living Horizon, con i link per scaricarli su CurseForge e Modrinth.',
    },
    changelog: {
      title: 'Changelog',
      description: 'Ogni versione di Living Horizon e cosa è cambiato.',
    },
    testing: {
      title: 'Versioni di test',
      description:
        "Versioni di test di Living Horizon: la prossima versione prima del rilascio e versioni che aggiungono una sola modifica, come la compatibilità con un'altra mod.",
    },
    support: {
      title: 'Supporta il progetto',
      description:
        'Modi per aiutare Living Horizon: fare una donazione, dargli una stella su GitHub, provarlo sulla tua configurazione, contribuire o parlarne.',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Creature e giocatori sui blocchi renderizzati da Farfield, senza shader.',
    platform: {
      title: (n: string) => `Scarica da ${n}`,
      text: (n: string) =>
        `Living Horizon è su ${n}. Scegli lì la tua versione di Minecraft e il tuo loader.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Compatibilità',
        title: 'Creature e giocatori',
        accent: 'sui blocchi di Voxy.',
        text: 'Living Horizon mostra creature e giocatori oltre la tua distanza di simulazione, sui blocchi renderizzati da Voxy.',
        lines: [
          'Shader compresi.',
          'Funziona in giocatore singolo e sui server.',
          'Su un server senza la mod, Voxy permette al tuo gioco di mostrare creature ipotizzate. Una volta lì possono essere diverse o non esserci.',
          'Più creature mostri, più FPS costa.',
          'Voxy è facoltativo: Living Horizon funziona anche senza.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Compatibilità',
        title: 'Creature e giocatori',
        accent: 'sui blocchi di Distant Horizons.',
        text: 'Living Horizon mostra creature e giocatori oltre la tua distanza di simulazione, sui blocchi renderizzati da Distant Horizons.',
        lines: [
          'Distant Horizons 2.3 e successive.',
          'Funziona in giocatore singolo e sui server.',
          'Su un server senza la mod, Distant Horizons permette al tuo gioco di mostrare creature ipotizzate. Una volta lì possono essere diverse o non esserci.',
          'Più creature mostri, più FPS costa.',
          'Distant Horizons è facoltativo: Living Horizon funziona anche senza.',
        ],
      },
    },
  },

  hero: {
    scene:
      'Illustrazione: colline al tramonto, con villici, animali, cavalieri e altri giocatori in lontananza, e oche nel cielo.',
    news: 'Ora funziona con Lodistance, Far View ed Ecstatic',
    tagline: 'Distanza di visibilità',
    taglineAccent: 'illimitata per le creature.',
    lede: 'Ora tutte le creature e tutti i giocatori possono essere renderizzati a qualsiasi distanza, in modo ottimizzato, fuori dalla tua distanza di visibilità e di simulazione.',
    works: {
      before: 'Funziona con',
      after: ',',
      more: 'anche sui blocchi renderizzati da quella mod.',
    },
    facts: 'Il progetto in breve',
    latest: 'Ultima versione',
    updated: 'Aggiornato',
    downloads: 'Download',
    minecraft: 'Minecraft',
    loaders: 'Loader',
    whatsNew: 'Novità',
    platforms: 'Disponibile su',
  },

  concept: {
    eyebrow: 'Cosa fa',
    title: 'Supera il limite della distanza di visibilità delle entità.',
    accent: 'Creature e giocatori fin dove vuoi.',
    text: 'Living Horizon renderizza le entità oltre la distanza di simulazione del gioco, in modo ottimizzato.',
    note: {
      mark: 'Attenzione, non è simulazione in più.',
      text: 'Le creature lontane sono copie di quelle vere: niente IA, animazioni semplici e, da lontano, immagini semplificate.',
    },
    diagram:
      'Diagramma: senza Living Horizon, vedi le creature solo entro la tua distanza di simulazione, e il terreno lontano è vuoto. Con la mod, vedi creature, giocatori e uccelli su tutto il terreno lontano.',
    you: 'Tu',
    simulationDistance: 'Distanza di simulazione',
    farTerrain: 'Terreno lontano ·',
    without: { before: '', mark: 'Senza', after: 'Living Horizon' },
    with: { before: '', mark: 'Con', after: 'Living Horizon' },
    empty: 'vuoto',
  },

  features: {
    eyebrow: 'Funzionalità',
    title: 'Entità renderizzate',
    accent: 'oltre la tua distanza di visibilità.',
    text: 'Creature, giocatori e perfino uccelli possono essere renderizzati nel tuo mondo, in modo ottimizzato.',
    stats: [
      {
        value: '∞',
        label: 'distanza di visibilità delle creature: dipende solo dalla potenza del tuo PC',
      },
      { value: '6', label: 'mod come Voxy e Distant Horizons supportate' },
      { value: '0', label: 'modifiche al tuo mondo' },
      { value: '14', label: 'lingue' },
    ],
    near: 'Da vicino: la creatura in 3D',
    far: "Da lontano: un'immagine semplificata",
    items: {
      mobs: {
        title: 'Creature lontane',
        lines: bullets([
          [
            "Tutte le creature sono renderizzate fuori dalla tua distanza di simulazione, anche quelle di altre mod. Non c'è limite: fin dove puoi arrivare dipende dalla potenza del tuo PC.",
            { settings: ['mobMaxDistance'] },
          ],
          [
            "Le creature lontane sono finte: copie non simulate di quelle vere. Ognuna compare dove il tuo gioco o il server ha simulato o caricato quella vera l'ultima volta. Quando ti avvicini, quella vera la sostituisce.",
          ],
          [
            'Funziona anche sui blocchi renderizzati da Voxy, Distant Horizons e mod simili (vedi ',
            { link: 'compatibilitySection', text: 'Compatibilità' },
            ').',
          ],
          [
            'Anche i chunk che nessuno ha esplorato hanno creature, indovinate dal seme. Potrebbero essere diverse, o non esserci, quando arrivi.',
          ],
          [
            { strong: 'Solo visivo' },
            ': le farm di creature, la loro generazione e il loro limite non cambiano. ',
            { link: 'faqSimulated', text: 'Le creature lontane sono simulate?' },
          ],
        ]),
        where: 'In giocatore singolo e su qualsiasi server.',
      },
      players: {
        title: 'Giocatori lontani',
        lines: bullets([
          ['I giocatori sono renderizzati a qualsiasi distanza.'],
          [
            'Il gestore del server sceglie cosa condividere: fino a che distanza, solo con i compagni di squadra, e quali giocatori e dimensioni restano nascosti (vedi le ',
            { link: 'serverSettings', text: 'impostazioni del server' },
            ').',
          ],
          ['I giocatori in modalità spettatore e quelli invisibili non sono mai renderizzati.'],
          ['I giocatori senza la mod possono comunque entrare nel server.'],
        ]),
        where: 'In LAN e sui server con la mod.',
      },
      offline: {
        title: 'Giocatori disconnessi',
        lines: bullets([
          [
            'I giocatori che si disconnettono restano nel tuo mondo e vanno a spasso finché il giocatore vero non torna.',
          ],
          ['Hanno comportamenti di ogni tipo, tutti da scoprire.'],
          [
            { strong: 'Solo visivo' },
            ': sono simulati solo nel tuo gioco, e le creature li ignorano.',
          ],
        ]),
        where: 'In giocatore singolo e su qualsiasi server.',
      },
      birds: {
        title: 'Uccelli',
        lines: bullets([
          [
            'Aggiunge uccelli in cielo: stormi, oche, rapaci, gabbiani, anatre, e pipistrelli di notte.',
          ],
          ['Scegli tu fin dove volano e quali compaiono.', { settings: ['birdMaxDistance'] }],
          [
            { strong: 'Solo visivo' },
            ': nessun altro li vede, e al tuo mondo non viene aggiunto nulla.',
          ],
        ]),
        where: 'In giocatore singolo e su qualsiasi server.',
      },
      light: {
        title: 'Rendering ottimizzato',
        lines: bullets([
          [
            'Da lontano, creature, giocatori, veicoli e uccelli sono renderizzati come immagini semplificate invece che come modelli 3D. Costa molto meno, così puoi vederne molti di più.',
          ],
          [
            'Le creature lontane non hanno IA, solo animazioni semplici: puoi abbassare la distanza di simulazione e vedere comunque le creature in lontananza.',
          ],
          [
            'Più creature renderizzi, più FPS costa. Un livello di qualità imposta tutto insieme.',
            { settings: ['preset'] },
          ],
        ]),
        where: 'Tutto gira nel tuo gioco. Il server condivide solo le posizioni.',
      },
    },
  },

  compare: {
    title: 'Prima / dopo',
    tabs: 'Scene',
    shots: {
      valley: { title: 'Valle', text: 'Pecore, mucche e maiali in tutta la valle.' },
      village: {
        title: 'Villaggio',
        text: 'Un villaggio a 1500 blocchi, con i suoi villici e il loro golem di ferro.',
      },
      pillagers: {
        title: 'Predoni',
        text: 'Una pattuglia di predoni, a 250 blocchi.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Ghast sopra la lava, fuori dalla distanza di simulazione.',
      },
      endermen: { title: 'End', text: "Enderman su un'isola dell'End." },
      'offline-players': {
        title: 'Giocatori disconnessi',
        text: 'Un accampamento i cui giocatori si sono disconnessi: si vedono ancora dove se ne sono andati.',
      },
      birds: { title: 'Uccelli', text: 'Stormi di uccelli in cielo.' },
    },
    shotWithout: (text: string) => `Schermata di gioco senza Living Horizon. ${text}`,
    shotWith: (text: string) => `Schermata di gioco con Living Horizon. ${text}`,
    badgeWithout: 'Senza la mod',
    badgeWith: 'Con Living Horizon',
    slider: 'Sposta per confrontare la vista senza e con Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'Creature oltre la tua distanza di simulazione, sui blocchi renderizzati da Voxy o Distant Horizons.',
    'village-1500-blocks': 'Un villaggio e i suoi villici, a 1500 blocchi.',
    'pillager-patrol': 'Scopri una pattuglia di predoni prima che ti veda.',
    'wild-horses-spyglass': 'Un cavallo selvatico, trovato con il cannocchiale a 345 blocchi.',
    'distance-is-yours':
      'Scegli tu la distanza di visibilità delle creature: 3000 blocchi, di più, o senza limite.',
    'nether-ghasts': 'Ghast nel Nether, fuori dalla distanza di simulazione.',
    'nether-piglins': "Piglin dall'altra parte della lava.",
    'endermen-islands':
      "Enderman sulle isole lontane dell'End: un'ipotesi, non la loro posizione reale.",
    'distant-players':
      'I tuoi amici renderizzati a qualsiasi distanza, se anche il server ha la mod.',
    'offline-players':
      'I giocatori disconnessi restano dove se ne sono andati: camminano, si siedono e dormono.',
    birds: 'Stormi di uccelli in cielo.',
    'works-with': 'Funziona con Voxy, Distant Horizons e i pacchetti di shader.',
  },

  servers: {
    eyebrow: 'Multigiocatore',
    title: 'Installala sul tuo server',
    accent: 'per vedere i giocatori a qualsiasi distanza.',
    text: 'Metti lo stesso file sul server. A quel punto condivide ogni giocatore, le creature intorno a lui e i giocatori disconnessi con chiunque abbia la mod.',
    cover: 'Il titolo di Living Horizon davanti a una folla di teste di giocatori e creature.',
    matrixTitle: 'Cosa funziona, a seconda di dove giochi',
    matrixText:
      'In giocatore singolo funziona tutto. Su un server, alcune funzionalità richiedono la mod sul server.',
    matrixLabel: 'Funzionalità per modalità di gioco',
    feature: 'Funzionalità',
    places: ['Giocatore singolo', 'Mondo in LAN', 'Server con la mod', 'Server senza la mod'],
    rows: {
      mobs: 'Creature lontane',
      players: 'Giocatori a qualsiasi distanza',
      offline: 'Giocatori disconnessi',
      unexplored: 'Creature indovinate dal seme',
      birds: 'Uccelli',
    },
    cells: {
      mobsMet: 'Solo le creature che hai incontrato',
      offlineEven: 'Anche chi è uscito prima che entrassi',
      offlineSeen: 'Solo chi hai visto uscire',
    },
    yes: 'Sì',
    no: 'No',
    noOthers: 'Nessun altro giocatore',
    notApplicable: 'Non applicabile',
    notes: {
      install: {
        title: 'Metti il jar nella cartella mods del server',
        text: 'Lo stesso file del tuo gioco, più la Fabric API su Fabric e Quilt. Niente da configurare.',
      },
      lan: {
        title: 'LAN: niente da installare',
        text: 'Un mondo aperto in LAN condivide tutto tramite il gioco di chi lo ospita.',
      },
      join: {
        title: 'Chiunque può entrare',
        text: 'Chi non ha la mod può comunque entrare. La mod non gli invia nulla.',
      },
      tell: {
        title: 'Avvisa i tuoi giocatori',
        text: 'Il server condivide la posizione di ogni giocatore con chi ha la mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilità',
    title: 'Funziona con',
    accent: 'Voxy, Distant Horizons e altre.',
    text: "Vedi creature e giocatori sui blocchi renderizzati dalle mod qui sotto, e non c'è niente da configurare. Senza nessuna di esse, li vedi sui blocchi del gioco stesso, fino alla tua distanza di visibilità.",
    cards: {
      dh: {
        text: 'Creature e giocatori disegnati sui blocchi renderizzati da Distant Horizons. Versione 2.3 e successive.',
      },
      voxy: {
        text: 'Creature e giocatori disegnati sui blocchi renderizzati da Voxy, anche con i pacchetti di shader.',
      },
      lodistance: {
        text: 'Creature e giocatori disegnati sui blocchi renderizzati da Lodistance. Fabric, Minecraft 26.3, con OpenGL e senza shader.',
      },
      farView: {
        text: 'Creature disegnate sui blocchi renderizzati da Far View. Forge e NeoForge, Minecraft dalla 1.20.1 alla 1.21.4.',
      },
      ecstatic: {
        text: 'Creature disegnate sui blocchi renderizzati da Ecstatic. NeoForge, Minecraft 1.21.1, giocatore singolo, senza shader.',
      },
      bobby: {
        text: 'Creature e giocatori sui blocchi che conserva oltre la distanza visiva del server.',
      },
      iris: { text: 'I pacchetti di shader funzionano, come Photon e Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: "Non serve nessun'altra mod: abbassa la distanza di simulazione e vedi comunque creature e giocatori fino alla tua distanza di visibilità.",
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'E le tue altre mod?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod in elenco: shader, prestazioni, nuove creature. Vedi cosa funziona e cosa nessuno ha ancora testato.',
          many: '{n} di mod in elenco: shader, prestazioni, nuove creature. Vedi cosa funziona e cosa nessuno ha ancora testato.',
          other:
            '{n} mod in elenco: shader, prestazioni, nuove creature. Vedi cosa funziona e cosa nessuno ha ancora testato.',
        }),
      link: 'Vedi le mod compatibili',
    },
    request: {
      title: "Vuoi che un'altra mod di questo tipo sia supportata?",
      text: 'Dicci quale mod usi e con quale versione del gioco, in una issue su GitHub pronta da compilare.',
      link: 'Richiedila',
    },

    matrixTitle: 'Versioni di Minecraft e loader',
    matrixText: 'Un jar per ogni versione del gioco e loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Ne hai provata una? Segnalala',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} file, per Minecraft ${range}.`,
        other: `{n} file, per Minecraft ${range}.`,
      }),
    keyUntested: 'Si avvia, servono tester',
    table: 'Tabella di compatibilità',
    untested:
      'Il gioco si avvia con questo file, ma nessuno ci ha ancora detto se funziona in un mondo',
    noBuild: 'Nessun file per questa versione',
    notAvailable: 'Non disponibile',
    fallback: (range: string) =>
      `Minecraft ${range} su Fabric, Quilt, NeoForge (dalla 1.20.6) e Forge.`,
    fullTable: 'Tabella completa su GitHub',
    loaders: {
      fabric: 'Con la Fabric API. Mod Menu facoltativo.',
      quilt: 'Con la Fabric API (QFAPI).',
      neoforge: 'Da Minecraft 1.20.6, non serve altro.',
      forge: 'Non serve altro.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: 'Partecipa',
    title: 'La mod è in beta:',
    accent: 'aiuta a testarla.',
    test: {
      title: 'Provala sulla tua configurazione',
      text: 'Dicci come gira con la tua versione del gioco, il tuo loader e le tue mod, bene o male: ogni segnalazione aiuta.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} file aspetta ancora un primo tester',
          other: '{n} file aspettano ancora un primo tester',
        }),
      report: 'Invia una segnalazione',
      /** The link to the testing page. */
      builds: 'Prendi la versione di test',
    },
    code: {
      title: 'Contribuisci',
      text: "Invia il tuo codice, le tue correzioni e le tue traduzioni come pull request su GitHub. L'IA è benvenuta, purché tu legga, capisca e testi ciò che scrive.",
      guide: 'Guida per contribuire',
    },
    discord: {
      title: 'Entra su Discord',
      text: 'Fai una domanda, chiedi aiuto e segui le novità.',
      join: 'Entra su Discord',
    },
  },

  changelog: {
    eyebrow: 'Ultimi aggiornamenti',
    title: 'Vedi cosa è cambiato',
    accent: 'in ogni versione.',
    text: 'Il changelog della mod, come su GitHub.',
    textEnglish: 'Il changelog della mod, come su GitHub, in inglese.',
    latest: 'Ultima',
    release: 'Pagina della release',
    sides: { server: 'Server', client: 'Client' },
    kinds: {
      added: 'Aggiunte',
      changed: 'Modifiche',
      fixed: 'Correzioni',
      compat: 'Compatibilità',
    },
    more: (n: number) =>
      p(n, { one: 'Mostra {n} altra modifica', other: 'Mostra altre {n} modifiche' }),
    failed: 'Al momento non è stato possibile caricare il changelog. Lo trovi sempre su GitHub.',
    full: 'Vedi il changelog completo su GitHub',
    releases: 'Tutte le release',
    /** The link to the changelog page, on the home page. */
    every: 'Vedi tutte le versioni',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Le domande',
    accent: 'che i giocatori fanno di più.',
    text: "Un'altra domanda? Falla sul Discord.",
    groups: {
      how: 'Come funziona',
      compatibility: 'Compatibilità',
      performance: 'Prestazioni e impostazioni',
      multiplayer: 'Multigiocatore',
      downloads: 'Download e licenza',
      ai: 'IA',
    },
    questions: questions({
      simulated: {
        q: 'Le creature lontane sono simulate?',
        a: [
          [
            'No, ed è voluto: è proprio questo che rende la mod ottimizzata. Minecraft smette di simulare le entità oltre una certa distanza, la distanza di simulazione. Living Horizon va oltre quella distanza, ma non simula: renderizza copie delle creature, che imitano quello che potrebbe succedere lì.',
          ],
          [
            'La mod non cambia la tua distanza di simulazione. Nemmeno le farm di creature, la loro generazione e il loro limite cambiano.',
          ],
        ],
      },
      visual: {
        q: 'È solo visiva? Rompe le farm di creature?',
        a: [
          [
            { strong: 'Solo visivo' },
            ': le creature lontane non hanno IA e non puoi colpirle. Le farm di creature, la loro generazione e il loro limite non cambiano.',
          ],
        ],
      },
      real: {
        q: 'Le creature lontane sono vere o messe a caso?',
        a: [
          [
            "Sono copie di creature vere, dove il tuo gioco o il server le ha simulate o caricate l'ultima volta. Una che nel frattempo è morta o sparita può ancora comparire finché non ti avvicini. Nelle terre che nessuno ha esplorato, le creature sono indovinate dal seme: potrebbero essere diverse, o non esserci, quando arrivi.",
          ],
        ],
      },
      simulation: {
        q: 'In cosa è diversa da una distanza di simulazione o delle entità più alta?',
        a: [
          [
            'Una distanza di simulazione più alta fa girare più creature vere al server, il che costa molto, e il server le invia comunque solo fino a una certa distanza. Living Horizon non fa girare nessuna creatura vera: renderizza copie con animazioni semplici e, da lontano, come immagini semplificate.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: 'Fino a che distanza mostra creature e giocatori?',
        a: [
          [
            "Fin dove vuoi. Non c'è limite, e dipende dalla potenza del tuo PC.",
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            "Una creatura compare solo dopo che il tuo gioco o il server l'ha simulata o caricata, o come ipotesi nelle terre che nessuno ha esplorato.",
          ],
        ],
      },
      mods: {
        q: 'Funziona con la mia mod?',
        a: [
          [
            'Molto probabilmente. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris e i pacchetti di shader funzionano con essa (vedi ',
            { link: 'compatibilitySection', text: 'Compatibilità' },
            "). Living Horizon aggiunge solo creature, giocatori e uccelli lontani: non cambia il modo in cui le altre mod mostrano il mondo. Le mod non ancora testate sono elencate con l'etichetta ",
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' su GitHub. Se qualcosa si rompe, apri una ',
            { link: 'issues', text: 'issue' },
            ' con il nome e la versione della mod.',
          ],
        ],
      },
      modMobs: {
        q: 'Le creature di altre mod si vedono da lontano?',
        a: [
          [
            'Sì, a meno che la loro mod non le crei in modo troppo diverso da Minecraft. Se una non si vede, chiedi di supportare la sua mod in una ',
            { link: 'issues', text: 'issue' },
            ' o su ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: 'Mi servono Voxy, Distant Horizons, Lodistance o Ecstatic?',
        a: [
          [
            'No. Senza, vedi creature e giocatori lontani sui blocchi del gioco stesso, fino alla tua distanza di visibilità. Con una di queste mod, li vedi anche sui blocchi che renderizza.',
          ],
        ],
      },
      frameRate: {
        q: 'Abbasserà i miei FPS?',
        a: [
          [
            "Un po': disegnare più creature costa FPS. Se il gioco rallenta, lascia attive le immagini semplificate e abbassa la qualità.",
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'Con queste due impostazioni entrambe senza limite, il gioco può andare in crash.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: 'Posso scegliere cosa mostrare?',
        a: [
          [
            'Sì. Ogni parte si può attivare o disattivare.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['Puoi anche scegliere creatura per creatura.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: 'Modifica il mio mondo o carica chunk?',
        a: [
          [
            'No. Non cambia nulla nel tuo mondo e non carica alcun chunk. Ciò che ricorda lo tiene in file suoi: nella cartella ',
            { code: 'config' },
            ' e, per ciò che il server condivide, in ',
            { code: 'livinghorizon-positions.dat' },
            " nella cartella del mondo. Se rimuovi la mod, il tuo mondo resta com'era.",
          ],
          ["Su un server, la mod invia le posizioni solo ai giocatori che ce l'hanno."],
        ],
      },
      server: {
        q: 'Il server ha bisogno della mod?',
        a: [
          [
            'No: quasi tutto funziona in giocatore singolo, e con la mod puoi entrare in qualsiasi server. Ma per vedere gli altri giocatori da lontano, serve la mod anche sul server. Così il server condivide anche più creature e i giocatori disconnessi. Vedi ',
            { link: 'serversSection', text: 'Multigiocatore' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Funziona sui server Paper o Spigot?',
        a: [
          [
            'Puoi giocarci con la mod, come su qualsiasi server senza di essa. Ma la mod si installa solo sui server Fabric, Quilt, NeoForge e Forge, quindi un server Paper o Spigot non condivide nulla. Un plugin per Paper è in discussione in ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Non vedo creature o giocatori lontani. Perché?',
        a: [
          {
            list: [
              [
                'Per vedere i giocatori lontani, serve la mod anche sul server. Il suo gestore può inoltre limitare chi viene condiviso (vedi le ',
                { link: 'serverSettings', text: 'impostazioni del server' },
                ').',
              ],
              [
                'Su un server senza la mod, vedi solo le creature che hai incontrato. Con Voxy o Distant Horizons, vedi anche creature indovinate.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Si può usare per barare? È permessa sui server?',
        a: [
          [
            'Mostra gli altri giocatori solo dove il server lo permette. I giocatori lontani compaiono solo su un server con la mod, e il suo gestore sceglie cosa condividere: fino a che distanza, solo con i compagni di squadra, e quali giocatori e dimensioni restano nascosti. ',
            { code: '"sharePlayers": false' },
            ' disattiva la condivisione (vedi le ',
            { link: 'serverSettings', text: 'impostazioni del server' },
            '). I giocatori invisibili e quelli in modalità spettatore non vengono mai condivisi. Quelli accovacciati sì, per ora (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'Sugli altri server vedi solo ciò che ha visto il tuo gioco. La mod non invia nulla al server. Ogni server ha però le sue regole sulle mod: chiedi al suo staff.',
          ],
        ],
      },
      bedrock: {
        q: 'Esiste una versione Bedrock?',
        a: [['No. Living Horizon è una mod per Minecraft Java Edition.']],
      },
      version: {
        q: 'La mia versione del gioco non è supportata. Lo sarà?',
        a: [
          [
            'Scrivi su ',
            { link: 'discord', text: 'Discord' },
            ' con quale versione e quale loader giochi. Aiuta a scegliere cosa arriverà dopo.',
          ],
        ],
      },
      modpack: {
        q: 'Posso metterla in un modpack?',
        a: [["Sì. Usa il file ufficiale e cita l'autore."]],
      },
      abandoned: {
        q: 'E se il progetto venisse abbandonato?',
        a: [
          [
            'La licenza lo prevede. Quando il progetto viene dichiarato abbandonato (il suo repository archiviato, o il suo README che lo dice), la sua licenza diventa la GPL: chiunque può portare avanti il progetto, citandone gli autori. Vedi la sezione 5 della ',
            { link: 'license', text: 'licenza' },
            '.',
          ],
        ],
      },
      ai: {
        q: "È stata fatta con l'IA?",
        a: [
          [
            "Sì, di proposito. Living Horizon è prima di tutto un terreno di gioco per me, dove sviluppo le mie competenze nell'orchestrazione dell'IA. L'IA ormai fa parte dello sviluppo software, e un giorno sarà disponibile in locale per tutti: bisogna prepararsi, e io ho scelto di farlo con questo progetto. L'ho fatta anche perché questa mod non esisteva e ne avevo bisogno.",
          ],
          [
            "L'IA scrive gran parte del codice. Io decido come funziona la mod, provo ogni modifica nel gioco e correggo ciò che va storto. So come funziona: le sue tecniche, come impostor, LOD o animazioni già pronte, sono comuni nello sviluppo di videogiochi, il mio lavoro. Senza l'IA, questo progetto non potrebbe esistere: funziona su quattro loader e una quindicina di versioni di Minecraft, insieme a molte altre mod, e ogni versione porta molto da adattare e correggere.",
          ],
          [
            "Ciò che questo progetto mi ha insegnato di più è l'automazione: cosa si può automatizzare, come organizzare il progetto, cosa l'IA sa fare e cosa no. Capisco tutto ciò che è stato messo in piedi, e ne metto continuamente in discussione la struttura. Chiedere all'IA di fare tutto non funziona: bisogna intendersene e guidarla. Un progetto così non è alla portata di tutti, non ancora. Mi richiede comunque tempo: test, letture, capire cosa fanno le automazioni, molta riflessione.",
          ],
          [
            "Capisco che possa scoraggiarti. Ma lo sviluppo software di una volta è finito. Anch'io sono stato modder su Call of Duty: Black Ops III, dal 2017: le mie mod sono state scaricate oltre un milione di volte sullo Steam Workshop (vedi il mio ",
            { link: 'portfolio', text: 'portfolio' },
            '). Purtroppo bisogna stare al passo con il progresso.',
          ],
        ],
      },
      modrinth: {
        q: 'È su Modrinth?',
        a: [
          [
            'Sì, sulla ',
            { link: 'modrinth', text: 'sua pagina Modrinth' },
            '. Modrinth aveva rifiutato il progetto e ora è tornato, ma non in elenco: non compare nella ricerca di Modrinth, serve il link. ',
            { link: 'modrinthRules', text: 'Le regole di Modrinth' },
            " non permettono che un progetto fatto principalmente con l'IA sia pubblico.",
          ],
          [
            'Gli stessi file sono su ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' e nella ',
            { link: 'releases', text: 'pagina delle release su GitHub' },
            '.',
          ],
          [
            'Non in elenco non vuol dire non sicura. Il codice è pubblico nel suo ',
            { link: 'github', text: 'repository GitHub' },
            ', GitHub compila ogni release da lì con log di compilazione pubblici, e la mod non ha codice suo che si connette a internet.',
          ],
        ],
      },
    }),
    ask: 'Chiedi su Discord',
    copyLink: 'Copia link',
    copied: 'Link copiato',
    issue: 'Apri una issue',
  },

  download: {
    eyebrow: 'Download',
    title: 'Scarica',
    accent: 'Living Horizon',
    text: {
      before:
        'È gratis. Scegli la tua versione del gioco e il tuo loader, poi metti il file nella cartella',
      after: 'del tuo gioco.',
    },
    latest: 'Ultima release',
    version: 'Versione di Minecraft',
    loader: 'Loader',
    needs: { before: '· richiede la', after: '' },
    untested:
      'Il gioco si avvia con questo file, ma nessuno ci ha ancora detto se funziona in un mondo',
    jar: 'Scarica il jar',
    allFiles: 'Tutti i file su GitHub',
    releasePage: 'Prendilo dalla pagina della release',
    sameJar: 'Lo stesso jar va sul tuo server',
    pick: 'Scegli il tuo file sulla pagina della release o su CurseForge.',
    total: 'Download, tutte le piattaforme',
    count: (n: number) => p(n, { one: '{n} download', other: '{n} download' }),
    noCount: 'Numero di download non disponibile',
    soon: 'In arrivo',
    checking: 'Verifica in corso…',
    everyFile: 'tutti i file',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) =>
      p(n, { one: '{n} modpack', many: '{n} di modpack', other: '{n} modpack' }),
  },

  modpacks: {
    eyebrow: 'Modpack',
    title: 'Modpack',
    accent: 'con Living Horizon.',
    text: 'Ne hai creato uno con la mod? Comparirà qui da solo.',
    by: (authors: string) => `di ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Scarica su ${platform}`,
    none: 'Nessun modpack include ancora Living Horizon. Il tuo potrebbe essere il primo.',
    loading: 'Caricamento dei modpack…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, {
        one: 'Vai alla pagina dei modpack',
        many: 'Vedi tutti i {n} di modpack',
        other: 'Vedi tutti i {n} modpack',
      }),
  },

  mods: {
    eyebrow: 'Compatibilità',
    title: 'Funziona',
    accent: 'con le tue mod?',
    text: "Vedi quali mod funzionano, quali hanno un problema noto e quali nessuno ha ancora testato. L'elenco cresce a ogni test. Le note sono in inglese.",
    search: 'Cerca una mod',
    filter: 'Filtra per stato',
    all: 'Tutte',
    status: { works: 'Funziona', issue: 'Problema noto', untested: 'Non ancora testata' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Pacchetti di shader',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `Pagina su ${platform}`,
    none: 'Nessuna mod corrisponde alla ricerca.',
    missing: {
      title: 'Manca una mod?',
      text: 'Dicci come gira Living Horizon con lei, bene o male: ogni segnalazione aiuta.',
      link: 'Parlaci di una mod',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: "Non è stato possibile caricare l'elenco. È sempre su GitHub.",
    failedLink: "Vedi l'elenco su GitHub",
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Test',
    title: 'Prova la prossima versione',
    accent: 'prima del rilascio.',
    text: 'Le versioni di test escono appena una modifica è pronta, per ogni versione del gioco e ogni loader. Dicci cosa trovi: le tue segnalazioni decidono quando esce la versione definitiva.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'La prossima versione',
      text: 'Questa versione contiene tutte le modifiche pronte per il prossimo rilascio.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'Una modifica alla volta',
      text: "Ognuna di queste versioni aggiunge una modifica che non è ancora nella mod, come la compatibilità con un'altra mod.",
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `Compatibilità con ${mods}`,
    pull: (n: number) => `Pull request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Basata sulla prossima versione, ancora in sviluppo',
      main: 'Basata su una versione già rilasciata',
      other: (branch: string) => `Basata sul branch ${branch}`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `Fatta prima della v${version}: possono mancare alcune modifiche di quella versione.`,
    latest: 'Ultima versione di test',
    badge: 'Versione di test',
    warning:
      'Questa versione non è finita: può rompere qualcosa. Fai un backup dei tuoi mondi prima di provarla.',
    notes: 'Cosa porta',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Direttamente dalla versione su GitHub, in inglese.',
    previous: 'Versioni di test precedenti',
    none: "Al momento non c'è nessuna versione di test. La prossima comparirà qui appena pubblicata.",
    report: {
      title: 'Hai trovato un problema?',
      text: 'Apri una issue con la tua versione del gioco, il loader, le mod e cosa hai visto.',
      link: 'Apri una issue',
    },
    discord: {
      title: 'Unisciti ai tester',
      text: 'Ogni versione di test viene annunciata sul Discord, dove i tester condividono cosa trovano.',
      link: 'Entra su Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Supporta il progetto',
    title: 'Sostieni',
    accent: 'Living Horizon.',
    text: 'La mod è gratuita e fatta nel tempo libero. Puoi aiutare con una donazione, o gratis nei modi qui sotto.',
    donate: {
      title: 'Fai una donazione',
      text: 'Una donazione ripaga il tempo dedicato alla mod: nuove funzionalità, correzioni e supporto per più versioni.',
    },
    others: 'Altri modi per aiutare',
    star: {
      title: 'Dagli una stella su GitHub',
      text: 'Una stella aiuta altri giocatori a trovare il progetto.',
      link: 'Metti una stella su GitHub',
    },
    test: {
      title: 'Provalo sulla tua configurazione',
      text: 'Dicci come funziona con la tua versione del gioco, il tuo loader e le tue mod, in bene o in male.',
      link: 'Invia una segnalazione',
    },
    contribute: {
      title: 'Traduci o contribuisci',
      text: 'Invia il tuo codice, le tue correzioni e le tue traduzioni come pull request su GitHub.',
      link: 'Guida per contribuire',
    },
    share: {
      title: 'Parlane',
      text: "Condividi i tuoi screenshot, parlane ai tuoi amici e di' sul Discord cosa vorresti vedere dopo.",
      link: 'Entra su Discord',
    },
    thanks: 'Grazie di giocare con Living Horizon.',
  },

  settings,

  footer: {
    tagline:
      'Distanza di visibilità illimitata per le creature. Una mod per Minecraft Java Edition, per il tuo gioco e il tuo server.',
    beta: 'Beta: aspettati dei bug, e segnalaceli.',
    project: 'Progetto',
    docs: 'Documentazione',
    license: 'Licenza',
    community: 'Community',
    bug: 'Segnala un bug',
    contribute: 'Contribuisci',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Elenco dei modpack da', after: '' },
    official:
      'Non è un prodotto ufficiale di Minecraft. Non approvato da Mojang o Microsoft né associato a loro.',
  },
};
