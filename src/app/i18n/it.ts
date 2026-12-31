import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('it');

export const it: Messages = {
  meta: {
    title: 'Living Horizon – Mod di Minecraft per creature e giocatori lontani',
    description:
      'Living Horizon è una mod per Minecraft che mostra creature, giocatori e uccelli ben oltre la tua distanza di visibilità, anche sul terreno di Distant Horizons e Voxy. In giocatore singolo, in LAN e sui server. Per Fabric, Quilt, NeoForge e Forge. Ora in beta.',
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
    mods: {
      title: 'Mod compatibili',
      description:
        'Le mod di Minecraft che funzionano con Living Horizon, quelle con un problema noto e quelle che nessuno ha ancora testato: terreno lontano, shader, prestazioni e nuove creature.',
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
        "Prova la prossima versione di Living Horizon prima del rilascio: scarica l'ultima versione di test per la tua versione del gioco e il tuo loader, e scopri cosa porta.",
    },
    support: {
      title: 'Supporta il progetto',
      description:
        'Modi per aiutare Living Horizon: fare una donazione, dargli una stella su GitHub, provarlo sulla tua configurazione, contribuire o parlarne.',
    },
  },

  hero: {
    scene:
      'Illustrazione: colline al tramonto, con villici, animali, cavalieri e altri giocatori in lontananza, e oche nel cielo.',
    news: 'Ora sul terreno di Lodistance, Far View ed Ecstatic',
    tagline: 'Dà vita',
    taglineAccent: "all'orizzonte.",
    lede: {
      before:
        'Vedi creature, uccelli e altri giocatori in lontananza, sul terreno del gioco stesso o sul terreno lontano di',
      after:
        ', ben oltre la tua distanza di visibilità. In giocatore singolo, in LAN e sui server.',
    },
    facts: 'Il progetto in breve',
    latest: 'Ultima versione',
    updated: 'Aggiornato',
    downloads: 'Download',
    minecraft: 'Minecraft',
    loaders: 'Loader',
    sourceCode: 'Codice sorgente',
    whatsNew: 'Novità',
    platforms: 'Disponibile su',
  },

  concept: {
    eyebrow: 'Cosa fa',
    title: 'Vedi le creature oltre la tua distanza di visibilità,',
    accent: 'fin dove vuoi.',
    text: 'Minecraft smette di mostrare creature e giocatori a pochi chunk da te, e le mod di terreno lontano lasciano vuota la terra più in là. Living Horizon li mostra fin dove scegli tu, come immagini semplificate leggere per il tuo gioco.',
    diagram:
      "Diagramma: senza Living Horizon, vedi le creature solo entro la tua distanza di visibilità, e il terreno lontano è vuoto. Con la mod, vedi creature, giocatori e uccelli su tutto il terreno lontano, fino all'orizzonte.",
    you: 'Tu',
    renderDistance: 'Distanza di visibilità / simulazione',
    farTerrain: 'Terreno lontano ·',
    horizon: 'Orizzonte',
    without: { before: '', mark: 'Senza', after: 'Living Horizon' },
    with: { before: '', mark: 'Con', after: 'Living Horizon' },
    empty: 'vuoto',
  },

  features: {
    eyebrow: 'Funzionalità',
    title: 'Tutto ciò che vive',
    accent: 'oltre la tua distanza di visibilità.',
    text: 'Creature, giocatori, giocatori disconnessi e uccelli, abbastanza leggeri da lasciarli sempre attivi.',
    stats: [
      { value: '512', label: 'blocchi di default per le creature, fino a Illimitata' },
      { value: '6', label: 'mod di terreno lontano supportate' },
      { value: '0', label: 'modifiche al tuo mondo' },
      { value: '14', label: 'lingue' },
    ],
    near: 'Da vicino: la creatura completa',
    far: "Da lontano: un'immagine semplificata",
    items: {
      mobs: {
        title: 'Creature lontane',
        lines: bullets([
          [
            'Vedi le creature ben oltre la tua distanza di visibilità, comprese quelle di altre mod: 512 blocchi per impostazione predefinita, fino a ',
            { em: 'Illimitata' },
            ' con ',
            { em: 'Visibilità creature' },
            '.',
          ],
          [
            "Ognuna sta dove il tuo gioco o il server l'ha vista l'ultima volta. La creatura vera prende il suo posto quando ti avvicini.",
          ],
          [
            'Camminano sul terreno di Voxy, Distant Horizons e altre mod di terreno lontano (vedi ',
            { link: 'compatibilitySection', text: 'Compatibilità' },
            ').',
          ],
          [
            'Anche le terre che nessuno ha esplorato hanno creature, indovinate dal seme (',
            { em: 'Creature indovinate' },
            '). Potrebbero essere diverse, o non esserci, quando arrivi.',
          ],
          [
            'Sono solo visive: le farm, la generazione delle creature e il limite di creature funzionano come senza la mod.',
          ],
        ]),
        where: 'Ovunque. Su un server con la mod, anche le creature che non hai mai incontrato.',
      },
      players: {
        title: 'Giocatori lontani',
        lines: bullets([
          [
            'Vedi gli altri giocatori da lontano, con skin, equipaggiamento e cavalcatura: 4000 blocchi per impostazione predefinita, fino a ',
            { em: 'Illimitata' },
            ' con ',
            { em: 'Visibilità giocatori' },
            '.',
          ],
          ['Li vedi andare a cavallo, navigare in barca o planare con le elitre.'],
          [
            'Il gestore del server sceglie cosa condividere: fino a che distanza, solo con i compagni di squadra, e quali giocatori e dimensioni restano nascosti (vedi le ',
            { link: 'serverSettings', text: 'impostazioni del server' },
            ').',
          ],
          [
            'I giocatori in modalità spettatore e quelli invisibili non compaiono mai. I giocatori senza la mod possono comunque entrare.',
          ],
        ]),
        where: 'In LAN e sui server con la mod.',
      },
      offline: {
        title: 'Giocatori disconnessi',
        lines: bullets([
          [
            'I giocatori che si disconnettono restano dove se ne sono andati, con il loro nome, ',
            { em: '(non in linea)' },
            " e quando sono stati visti l'ultima volta.",
          ],
          ['Passeggiano, si siedono, pescano, si riparano dalla pioggia e dormono di notte.'],
          [
            'Ricambiano il tuo sguardo, si accovacciano quando ti accovacci e alzano lo scudo quando si avvicinano i mostri.',
          ],
          [
            'Sono solo visivi: le creature li ignorano, e se ci cammini contro li sposti dalla tua strada.',
          ],
        ]),
        where: 'Ovunque. Su un server con la mod, anche chi è uscito prima che tu entrassi.',
      },
      birds: {
        title: 'Uccelli',
        lines: bullets([
          [
            'Uccelli di ogni tipo sorvolano le terre, dalle oche in formazione a V ai gabbiani sulla costa. Di notte escono i pipistrelli.',
          ],
          [
            'Si posano su alberi, tetti, campi, spiagge e stagni, e si disperdono quando ti avvicini.',
          ],
          ['Li vedi solo tu: al tuo mondo non viene aggiunto nulla.'],
          ['In ', { em: 'Tipi di uccelli...' }, ', scegli tu quali specie volano.'],
        ]),
        where: 'Ovunque, niente da configurare.',
      },
      light: {
        title: 'Immagini semplificate e prestazioni',
        lines: bullets([
          [
            'Da lontano, creature, veicoli, giocatori e uccelli diventano immagini semplificate. Disegnarle costa molto meno, così puoi vederne molte di più.',
          ],
          [
            'Le immagini ruotano in modo fluido mentre ci giri intorno, e i pacchetti di shader come Photon le illuminano come il resto del mondo.',
          ],
          [
            'Le creature lontane non hanno IA, solo animazioni semplici: puoi abbassare la distanza di simulazione e vedere comunque un mondo vivo.',
          ],
          [
            'Un livello di ',
            { em: 'Qualità' },
            ', da ',
            { em: 'Patata' },
            ' a ',
            { em: 'Ultra' },
            ', imposta tutto insieme. Attenzione: con ',
            { em: 'Limite creature' },
            ' e ',
            { em: 'Visibilità creature' },
            ' entrambi su ',
            { em: 'Illimitato' },
            ', il gioco può andare in crash.',
          ],
        ]),
        where: 'Tutto gira nel tuo gioco. Il server condivide solo le posizioni.',
      },
    },
  },

  compare: {
    eyebrow: 'Prima / dopo',
    title: 'La stessa vista,',
    accent: 'senza e con la mod.',
    text: "Trascina il cursore: a sinistra l'orizzonte è vuoto, a destra è pieno di creature, giocatori e uccelli.",
    tabs: 'Scene',
    shots: {
      valley: { title: 'Valle', text: 'Greggi di pecore, mucche e maiali riempiono la valle.' },
      village: {
        title: 'Villaggio',
        text: 'Un villaggio a 1500 blocchi, con i suoi villici e il loro golem di ferro.',
      },
      pillagers: {
        title: 'Predoni',
        text: 'Una pattuglia di predoni su una cresta, a 250 blocchi.',
      },
      ghasts: {
        title: 'Nether',
        text: 'I ghast fluttuano sopra la lava, ben oltre la tua distanza di visibilità.',
      },
      endermen: { title: 'End', text: "Gli enderman si aggirano su un'isola dell'End." },
      'offline-players': {
        title: 'Giocatori disconnessi',
        text: 'Un accampamento i cui giocatori si sono disconnessi: continuano a vivere dove se ne sono andati.',
      },
      birds: { title: 'Uccelli', text: 'Stormi di uccelli attraversano il cielo.' },
      shaders: {
        title: 'Shader',
        text: 'Con un pacchetto di shader e una distanza di visibilità e di simulazione di 12: si vedono animali sulle colline lontane.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Senza shader, con una distanza di visibilità e di simulazione di 12: mandrie di mucche e cavalli riempiono le pianure lontane.',
      },
    },
    shotWithout: (text: string) => `Schermata di gioco senza Living Horizon. ${text}`,
    shotWith: (text: string) => `Schermata di gioco con Living Horizon. ${text}`,
    badgeWithout: 'Senza la mod',
    badgeWith: 'Con Living Horizon',
    slider: 'Sposta per confrontare la vista senza e con Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'Le creature continuano a vivere oltre la tua distanza di visibilità, sul terreno di Voxy o Distant Horizons.',
    'village-1500-blocks': 'Un villaggio e i suoi villici, a 1500 blocchi.',
    'pillager-patrol': 'Scopri una pattuglia di predoni prima che ti veda.',
    'wild-horses-spyglass':
      'Trova un cavallo selvatico con il cannocchiale, a centinaia di blocchi.',
    'distance-is-yours':
      'Scegli tu fin dove vedere le creature: 3000 blocchi, di più o senza alcun limite.',
    'nether-ghasts': 'I ghast fluttuano nel Nether, ben oltre la tua distanza di visibilità.',
    'nether-piglins': "Piglin dall'altra parte della lava.",
    'endermen-islands':
      "Enderman sulle isole lontane dell'End: un'ipotesi, non la loro posizione reale.",
    'distant-players':
      'I tuoi amici restano in vista a qualsiasi distanza, se anche il server ha la mod.',
    'offline-players':
      'I giocatori disconnessi restano dove se ne sono andati e continuano a vivere.',
    birds: 'Stormi di uccelli attraversano il cielo.',
    'works-with': 'Funziona con Voxy, Distant Horizons e i pacchetti di shader.',
  },

  servers: {
    eyebrow: 'Multigiocatore',
    title: 'Installala sul tuo server',
    accent: 'per vedere gli altri giocatori da lontano.',
    text: 'Lo stesso file va sul server. A quel punto il server condivide ogni giocatore, le creature intorno a lui e i giocatori disconnessi con chiunque abbia la mod.',
    cover: 'Il titolo di Living Horizon davanti a una folla di teste di giocatori e creature.',
    matrixTitle: 'Quello che vedi dipende da dove giochi',
    matrixText:
      'In giocatore singolo funziona tutto. Su un server, alcune funzionalità richiedono la mod sul server.',
    matrixLabel: 'Funzionalità per modalità di gioco',
    feature: 'Funzionalità',
    places: ['Giocatore singolo', 'Mondo in LAN', 'Server con la mod', 'Server senza la mod'],
    rows: {
      mobs: "Creature all'orizzonte",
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
    accent: 'queste mod di terreno lontano.',
    text: "Vedi creature e giocatori sul terreno lontano delle mod qui sotto, e non c'è niente da configurare. Senza nessuna di esse, li vedi sul terreno del gioco stesso, fino alla tua distanza di visibilità.",
    cards: {
      dh: {
        text: 'Versione 2.3 e successive. Creature e giocatori sul suo terreno.',
      },
      voxy: { text: 'Creature e giocatori sul suo terreno, anche con i pacchetti di shader.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Creature e giocatori sul suo terreno, con OpenGL e senza shader.',
      },
      farView: {
        text: 'Forge e NeoForge, Minecraft dalla 1.20.1 alla 1.21.4. Creature sul suo terreno.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, giocatore singolo. Creature sul suo terreno, senza shader.',
      },
      bobby: {
        text: 'Creature e giocatori sul terreno che conserva oltre la distanza visiva del server.',
      },
      iris: { text: 'I pacchetti di shader funzionano, come Photon e Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Non serve una mod di terreno lontano: abbassa la distanza di simulazione e vedi comunque un mondo vivo, fino alla tua distanza di visibilità.',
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
      title: 'Vuoi che la tua mod di terreno lontano sia supportata?',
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
    title: 'Una beta,',
    accent: 'costruita con i suoi giocatori.',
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
      text: "Domande, novità, schermate e aiuto, con l'autore e gli altri giocatori.",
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
    title: 'Domande?',
    accent: 'Risposte.',
    text: 'Le domande più frequenti dei giocatori. Per tutto il resto, chiedi su Discord.',
    groups: {
      how: 'Come funziona',
      compatibility: 'Compatibilità',
      performance: 'Prestazioni e impostazioni',
      multiplayer: 'Multigiocatore',
      downloads: 'Download e licenza',
      ai: 'IA',
    },
    questions: questions({
      visual: {
        q: 'È solo visiva? Rompe le farm di creature?',
        a: [
          [
            'È solo visiva: le creature lontane non hanno IA e non puoi colpirle. Le farm, la generazione delle creature e il limite di creature funzionano come senza la mod.',
          ],
        ],
      },
      real: {
        q: 'Le creature lontane sono vere o messe a caso?',
        a: [
          [
            "Sono creature vere, dove il tuo gioco o il server le ha viste l'ultima volta. Una che nel frattempo è morta o sparita può ancora comparire finché non ti avvicini. Nelle terre che nessuno ha esplorato, le creature sono indovinate dal seme: potrebbero essere diverse, o non esserci, quando arrivi.",
          ],
        ],
      },
      simulation: {
        q: 'In cosa è diversa da una distanza di simulazione o delle entità più alta?',
        a: [
          [
            'La mod non fa girare nessuna creatura vera. Una distanza di simulazione più alta ne fa girare di più al server, il che costa molto, e il server le invia comunque solo fino a una certa distanza. Living Horizon mostra invece delle copie: riproducono semplici animazioni e, da lontano, diventano immagini semplificate (',
            { em: 'Entità semplificate' },
            ').',
          ],
        ],
      },
      range: {
        q: 'Fino a che distanza mostra creature e giocatori?',
        a: [
          [
            'Creature: 512 blocchi per impostazione predefinita, fino a ',
            { em: 'Illimitata' },
            ' con ',
            { em: 'Visibilità creature' },
            '. Giocatori, barche e veicoli: 4000 blocchi per impostazione predefinita, che puoi cambiare con ',
            { em: 'Visibilità giocatori' },
            ' e ',
            { em: 'Visibilità entità' },
            ". Una creatura compare solo dopo che il tuo gioco o il server l'ha vista, o come ipotesi nelle terre che nessuno ha esplorato.",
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
            'No. Senza, vedi creature e giocatori lontani sul terreno del gioco stesso, fino alla tua distanza di visibilità. Con una di queste mod, li vedi anche sul suo terreno lontano.',
          ],
        ],
      },
      frameRate: {
        q: 'Abbasserà i miei FPS?',
        a: [
          [
            "Un po': disegnare più creature costa FPS. Se il gioco rallenta, lascia ",
            { em: 'Creature semplificate' },
            ' e ',
            { em: 'Entità semplificate' },
            ' su Sì e abbassa la ',
            { em: 'Qualità' },
            '. Con ',
            { em: 'Limite creature' },
            ' e ',
            { em: 'Visibilità creature' },
            ' entrambi su ',
            { em: 'Illimitato' },
            ', il gioco può andare in crash.',
          ],
        ],
      },
      choose: {
        q: 'Posso scegliere cosa mostrare?',
        a: [
          [
            'Sì. ',
            { em: 'Mostra creature' },
            ', ',
            { em: 'Mostra giocatori' },
            ', ',
            { em: 'Giocatori disconnessi' },
            ' e ',
            { em: 'Mostra uccelli' },
            ' attivano o disattivano ogni parte. Con ',
            { em: 'Creature ed entità...' },
            ' scegli creatura per creatura.',
          ],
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
        q: 'Perché non è più su Modrinth?',
        a: [
          [
            'Living Horizon era su Modrinth, non in elenco. Ho chiesto che tornasse pubblico e, dopo questa seconda richiesta, Modrinth ha rifiutato il progetto: lì non è più raggiungibile in alcun modo. Sto parlando con loro per provare a riportarlo.',
          ],
          [
            'Nel frattempo, gli stessi file sono su ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' e nella ',
            { link: 'releases', text: 'pagina delle release su GitHub' },
            ". Scusate, tutti voi che l'avevate presa da Modrinth: non avrei dovuto chiedere di nuovo.",
          ],
          [
            'Rifiutata non vuol dire non sicura. Il codice è pubblico nel suo ',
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
    title: 'Già in alcuni',
    accent: 'modpack.',
    text: 'Questi pack includono Living Horizon. Ne hai creato uno con la mod? Comparirà qui da solo.',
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

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Test',
    title: 'Prova la prossima versione',
    accent: 'prima del rilascio.',
    text: 'Le versioni di test escono appena una modifica è pronta, per ogni versione del gioco e ogni loader. Dicci cosa trovi: le tue segnalazioni decidono quando esce la versione definitiva.',
    latest: 'Ultima versione di test',
    badge: 'Versione di test',
    warning:
      'Questa versione non è finita: può rompere qualcosa. Fai un backup dei tuoi mondi prima di provarla.',
    version: 'Versione di Minecraft',
    loader: 'Loader',
    download: 'Scarica il jar',
    allFiles: 'Tutti i file su GitHub',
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
    title: 'Aiuta Living Horizon',
    accent: 'a crescere.',
    text: 'Living Horizon è gratuito ed è fatto nel tempo libero. Ogni aiuto, una donazione o qualche minuto, lo fa andare avanti.',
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

  footer: {
    tagline:
      "Dà vita all'orizzonte. Una mod per Minecraft Java Edition, per il tuo gioco e il tuo server.",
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
