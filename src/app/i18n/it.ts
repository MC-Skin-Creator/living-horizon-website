import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('it');

export const it: Messages = {
  meta: {
    title: 'Living Horizon – Mod di Minecraft per creature e giocatori lontani',
    description:
      "Living Horizon è una mod per Minecraft che tiene in vita creature, villici, uccelli e altri giocatori all'orizzonte, oltre la tua distanza visiva e sul terreno lontano di Distant Horizons e Voxy. In giocatore singolo, in LAN e sui server. Fabric, Quilt, NeoForge e Forge. Ora in beta.",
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
        'Come funziona Living Horizon con altre mod di Minecraft: terreno lontano, shader, prestazioni e mod di creature. Cosa funziona, cosa ha un problema noto e cosa aspetta un tester.',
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
        "L'ultima versione di test di Living Horizon, prima del rilascio: scaricala per la tua versione del gioco e il tuo loader, e scopri cosa porta.",
    },
    support: {
      title: 'Supporta il progetto',
      description:
        'Modi per aiutare Living Horizon: fare una donazione, dargli una stella su GitHub, provarlo sulla tua configurazione, contribuire o parlarne.',
    },
  },

  hero: {
    scene:
      'Illustrazione: un orizzonte al tramonto, fatto di colline a blocchi dove villici, animali, cavalieri e altri giocatori sono ancora vivi in lontananza, sotto uno stormo di oche in volo.',
    news: 'Ora sul terreno di Lodistance, Far View ed Ecstatic',
    tagline: 'Dà vita',
    taglineAccent: "all'orizzonte.",
    lede: {
      before:
        "Animali, villici, uccelli e altri giocatori continuano a vivere all'orizzonte, ben oltre la tua distanza visiva, direttamente sul terreno lontano di",
      after: ', o nel gioco vanilla. In giocatore singolo, in LAN e sui server.',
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
    title: 'Supera il limite della distanza visiva.',
    accent: 'Creature fin dove vuoi, leggere per il tuo gioco.',
    text: 'Minecraft smette di disegnare creature e giocatori a pochi chunk da te, e le mod per il terreno lontano lasciano vuota la terra più in là. Living Horizon le mostra fin dove scegli, come immagini semplificate che costano poco.',
    diagram:
      "Diagramma: senza Living Horizon, le creature esistono solo entro la tua distanza visiva e il terreno lontano è vuoto. Con la mod, creature, giocatori e uccelli vivono su tutto il terreno lontano, fino all'orizzonte.",
    you: 'Tu',
    renderDistance: 'Distanza visiva / di simulazione',
    farTerrain: 'Terreno lontano ·',
    horizon: 'Orizzonte',
    without: { before: '', mark: 'Senza', after: 'Living Horizon' },
    with: { before: '', mark: 'Con', after: 'Living Horizon' },
    empty: 'vuoto',
  },

  features: {
    eyebrow: 'Funzionalità',
    title: 'Tutto ciò che vive',
    accent: 'oltre la tua distanza visiva.',
    text: 'Creature, giocatori, giocatori disconnessi e uccelli, disegnati dal tuo stesso gioco e abbastanza leggeri da lasciarli attivi.',
    stats: [
      { value: '512', label: 'blocchi per impostazione predefinita, fino a Illimitata' },
      { value: '5', label: 'mod per il terreno lontano supportate' },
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
            'Mostra ogni creatura oltre la tua distanza visiva, comprese quelle di altre mod: 512 blocchi per impostazione predefinita, fino a ',
            { em: 'Illimitata' },
            ' con ',
            { em: 'Visibilità creature' },
            '.',
          ],
          [
            "Mostra ognuna dove il tuo gioco o il server l'ha vista l'ultima volta; la creatura vera prende il suo posto quando ti avvicini.",
          ],
          [
            'Le fa camminare sul suolo di Voxy, Distant Horizons e altre mod per il terreno lontano, nascoste dietro le loro colline e nella loro nebbia (vedi ',
            { link: 'compatibilitySection', text: 'Compatibilità' },
            ').',
          ],
          [
            'Riempie le terre che nessuno ha esplorato di creature indovinate, ricavate dal seme: potrebbero essere diverse quando arrivi (',
            { em: 'Creature indovinate' },
            ').',
          ],
          [
            'Solo scenografia: le farm, la generazione delle creature e il limite di creature funzionano come senza la mod.',
          ],
        ]),
        where: 'Ovunque. Su un server con la mod, anche le creature che non hai mai incontrato.',
      },
      players: {
        title: 'Giocatori lontani',
        lines: bullets([
          [
            'Mostra ogni altro giocatore ovunque si trovi, con skin, equipaggiamento e cavalcatura, in movimento fluido.',
          ],
          ['Li mostra a cavallo, in barca o in volo con le elitre.'],
          [
            'Lascia scegliere al gestore del server fino a che distanza, solo i compagni di squadra e quali giocatori o dimensioni restano nascosti (vedi le ',
            { link: 'serverSettings', text: 'impostazioni del server' },
            ').',
          ],
          [
            'Non mostra mai i giocatori in modalità spettatore né quelli invisibili. I giocatori senza la mod possono comunque entrare.',
          ],
        ]),
        where: 'In LAN e sui server con la mod.',
      },
      offline: {
        title: 'Giocatori disconnessi',
        lines: bullets([
          [
            'Tiene un giocatore che si disconnette dove se ne è andato, con il suo nome, ',
            { em: '(non in linea)' },
            " e quando è stato visto l'ultima volta.",
          ],
          [
            'Lascia che vivano la loro giornata: passeggiano, si siedono, pescano, si riparano dalla pioggia e dormono di notte.',
          ],
          [
            'Fa sì che ti guardino, si accovaccino quando ti accovacci e alzino lo scudo quando arrivano i mostri.',
          ],
          ['Solo scenografia: le creature li ignorano e puoi spingerli da parte.'],
        ]),
        where: 'Ovunque. Su un server con la mod, ogni giocatore che ci abbia mai giocato.',
      },
      birds: {
        title: 'Uccelli',
        lines: bullets([
          [
            'Riempie il cielo di stormi, oche in formazione a V, rapaci, gabbiani e anatre, e di pipistrelli di notte.',
          ],
          [
            'Li fa posare su alberi, tetti, campi, spiagge e stagni; si disperdono quando ti avvicini.',
          ],
          ['Li disegna solo sul tuo schermo: al tuo mondo non viene aggiunto nulla.'],
          ['Ti lascia scegliere quali specie volano in ', { em: 'Tipi di uccelli...' }, '.'],
        ]),
        where: 'Ovunque, niente da configurare.',
      },
      light: {
        title: 'Immagini semplificate e prestazioni',
        lines: bullets([
          [
            'Trasforma creature, veicoli, giocatori e uccelli lontani in immagini semplificate: da lontano sembrano uguali, per una frazione del costo.',
          ],
          [
            'Le fa girare in modo fluido mentre ci giri intorno, illuminate come il mondo dai pacchetti di shader come Photon.',
          ],
          [
            'Salta le creature nascoste dietro le colline e riproduce animazioni semplici al posto della loro IA: abbassa la distanza di simulazione e tieni un mondo vivo.',
          ],
          [
            'Imposta tutto in un colpo con un livello di ',
            { em: 'Qualità' },
            ', da ',
            { em: 'Bassa' },
            ' a ',
            { em: 'Ultra' },
            '. Attenzione: con ',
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
    title: 'Stessa vista.',
    accent: 'Una mod.',
    text: 'Trascina il cursore: a sinistra il terreno lontano è vuoto, a destra Living Horizon lo riempie di vita.',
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
        text: 'I ghast fluttuano sopra la lava, ben oltre la tua distanza visiva.',
      },
      endermen: { title: 'End', text: "Gli enderman si aggirano su un'isola dell'End." },
      'offline-players': {
        title: 'Giocatori disconnessi',
        text: 'Un accampamento i cui giocatori si sono disconnessi: continuano a vivere dove se ne sono andati.',
      },
      birds: { title: 'Uccelli', text: 'Stormi di uccelli attraversano il cielo.' },
      shaders: {
        title: 'Shader',
        text: 'Con un pacchetto di shader, distanza visiva e di simulazione a 12: gli animali sulle colline lontane sono tornati.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Senza shader, distanza visiva e di simulazione a 12: mandrie di mucche e cavalli riempiono le pianure lontane.',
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
      'Le creature continuano a vivere oltre la tua distanza visiva, sul terreno di Voxy o Distant Horizons.',
    'village-1500-blocks': 'Un villaggio e i suoi villici, a 1500 blocchi.',
    'pillager-patrol': 'Scopri una pattuglia di predoni prima che ti veda.',
    'wild-horses-spyglass':
      'Trova un cavallo selvatico con il cannocchiale, a centinaia di blocchi.',
    'distance-is-yours':
      'Scegli tu fin dove vedere le creature: 3000 blocchi, di più o senza alcun limite.',
    'nether-ghasts': 'I ghast fluttuano nel Nether, ben oltre la tua distanza visiva.',
    'nether-piglins': "Ogni piglin, dall'altra parte della lava.",
    'endermen-islands': "Enderman su ogni isola dell'End, indovinati dove nessuno è mai stato.",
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
    accent: 'per vedere ogni giocatore, ovunque.',
    text: 'Lo stesso jar funziona sul server. Condivide ogni giocatore, le creature intorno a lui e i giocatori disconnessi con chiunque abbia la mod.',
    cover: 'Il titolo di Living Horizon davanti a una folla di teste di giocatori e creature.',
    matrixTitle: 'Cosa vedi, in base a dove giochi',
    matrixText:
      'In giocatore singolo funziona tutto. Su un server, la mod installata sul server fa il resto.',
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
        text: 'Chi non ha la mod può comunque entrare. Il server non gli invia nulla.',
      },
      tell: {
        title: 'Avvisa i tuoi giocatori',
        text: 'Il server condivide la posizione di ogni giocatore con chi ha la mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilità',
    title: 'Fatta per lavorare insieme',
    accent: 'alla tua mod per il terreno lontano.',
    text: 'Living Horizon completa le mod per il terreno lontano qui sotto: creature e giocatori camminano sul loro suolo, si nascondono dietro le loro colline e prendono la loro nebbia. Le trova da sola, e senza nessuna di esse il mondo vive comunque oltre la tua distanza visiva.',
    cards: {
      dh: {
        text: 'Dalla 2.3 in poi. Creature e giocatori sul suo terreno, dietro le sue colline.',
      },
      voxy: { text: 'Creature e giocatori sul suo terreno, anche con i pacchetti di shader.' },
      lodistance: { text: 'Fabric, Minecraft 26.3, con OpenGL e senza shader.' },
      farView: {
        text: 'Forge e NeoForge, Minecraft dalla 1.20.1 alla 1.21.4. Creature sul suo terreno.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, giocatore singolo. Creature sul suo terreno.',
      },
      bobby: {
        text: 'Creature e giocatori sul terreno che conserva oltre la distanza visiva del server.',
      },
      iris: { text: 'I pacchetti di shader funzionano, come Photon e Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Nessuna mod per il terreno lontano necessaria: abbassa la distanza visiva e di simulazione e vedi comunque un mondo vivo.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'E le tue altre mod?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod in elenco: shader, prestazioni, mod di creature. Cosa funziona e cosa aspetta ancora un tester.',
          many: '{n} di mod in elenco: shader, prestazioni, mod di creature. Cosa funziona e cosa aspetta ancora un tester.',
          other:
            '{n} mod in elenco: shader, prestazioni, mod di creature. Cosa funziona e cosa aspetta ancora un tester.',
        }),
      link: 'Vedi le mod compatibili',
    },
    request: {
      title: 'Vuoi che la tua mod per il terreno lontano sia supportata?',
      text: 'Apri una segnalazione con la mod e la tua versione del gioco: è già pronta da compilare.',
      link: 'Richiedila',
    },

    matrixTitle: 'Versioni di Minecraft e loader',
    matrixText: 'Un jar per ogni versione del gioco e loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Ne hai provata una? Segnalala',
    builds: (builds: number, range: string) =>
      p(builds, { one: `{n} build, per ${range}.`, other: `{n} build, per ${range}.` }),
    keyUntested: 'Si avvia, servono tester',
    table: 'Tabella di compatibilità',
    untested: 'Si avvia nel gioco, ma non è ancora stata vista disegnare in un mondo',
    noBuild: 'Nessuna build',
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
          one: '{n} build aspetta ancora un primo tester',
          other: '{n} build aspettano ancora un primo tester',
        }),
      report: 'Segnala compatibilità',
      /** The link to the testing page. */
      builds: 'Prendi la versione di test',
    },
    code: {
      title: 'Contribuisci',
      text: "Codice, correzioni e traduzioni arrivano come pull request su GitHub. L'IA è benvenuta, purché tu legga, capisca e testi ciò che scrive.",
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
    title: 'Rilasci frequenti,',
    accent: 'correzioni rapide.',
    text: 'Direttamente dal changelog del progetto su GitHub.',
    textEnglish: 'Direttamente dal changelog del progetto su GitHub, in inglese.',
    latest: 'Ultima',
    release: 'Release',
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
            'È solo visiva, nessuna IA. Le creature vere funzionano come senza la mod, quindi farm, generazione delle creature e limite di creature non cambiano. Non puoi colpire una creatura lontana.',
          ],
        ],
      },
      real: {
        q: 'Le creature lontane sono vere o messe a caso?',
        a: [
          [
            "Sono creature vere, dove il tuo gioco o il server le ha viste l'ultima volta. Una che nel frattempo è morta o sparita può ancora comparire finché non ti avvicini. A quel punto viene dimenticata.",
          ],
        ],
      },
      simulation: {
        q: 'In cosa è diversa da una distanza di simulazione o delle entità più alta?',
        a: [
          [
            'Una distanza di simulazione più alta fa gestire al server più creature vere, il che costa molto, e le invia comunque solo fino a una certa distanza. Living Horizon disegna copie che il server non gestisce: riproducono semplici animazioni e, da lontano, diventano immagini semplificate (',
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
            '. Giocatori, barche e veicoli: a qualsiasi distanza per impostazione predefinita, che ',
            { em: 'Visibilità giocatori' },
            ' e ',
            { em: 'Visibilità entità' },
            " possono limitare. Una creatura compare solo dopo che il tuo gioco o il server l'ha vista.",
          ],
        ],
      },
      mods: {
        q: 'Funziona con la mia mod?',
        a: [
          [
            'Molto probabilmente. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris e i pacchetti di shader funzionano con essa (vedi ',
            { link: 'compatibilitySection', text: 'Compatibilità' },
            "). Living Horizon aggiunge solo le sue figure: non cambia il modo in cui le altre mod disegnano il mondo. Le mod non ancora testate sono elencate con l'etichetta ",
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
            'Sì, purché usino il sistema di entità di Minecraft. Se le entità di una mod funzionano in modo troppo diverso, chiedi di supportarle in una ',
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
            'No. Senza, creature e giocatori lontani compaiono sul terreno del gioco stesso, fino alla tua distanza visiva. Con uno dei due, compaiono anche sul suo terreno lontano.',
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
            'No. Quasi tutto funziona in giocatore singolo, e con la mod puoi entrare in qualsiasi server. Ma per i giocatori a qualsiasi distanza serve la mod sul server, che così condivide anche più creature e i giocatori disconnessi. Vedi ',
            { link: 'serversSection', text: 'Multigiocatore' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Funziona sui server Paper o Spigot?',
        a: [
          [
            'Puoi giocarci con la mod, come su qualsiasi server senza di essa. La parte server gira solo su Fabric, Quilt, NeoForge e Forge, quindi un server Paper o Spigot non condivide nulla. Un plugin per Paper è in discussione in ',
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
                'I giocatori lontani richiedono la mod sul server. Il suo gestore può anche limitare chi viene condiviso (vedi le ',
                { link: 'serverSettings', text: 'impostazioni del server' },
                ').',
              ],
              ['Su un server senza la mod compaiono solo le creature che hai incontrato.'],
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
        'Gratis, un jar per ogni versione del gioco e loader, per il tuo gioco e il tuo server. Mettilo nella cartella',
      after: "e l'orizzonte prende vita.",
    },
    latest: 'Ultima release',
    version: 'Versione di Minecraft',
    loader: 'Loader',
    needs: { before: '· richiede la', after: '' },
    untested:
      'Questa build si avvia nel gioco, ma nessuno ha ancora segnalato di averla vista disegnare in un mondo',
    jar: 'Scarica il jar',
    releasePage: 'Prendilo dalla pagina della release',
    sameJar: 'Lo stesso jar va sul tuo server',
    pick: 'Scegli il tuo file sulla pagina della release o su CurseForge.',
    total: 'Download, tutte le piattaforme',
    count: (n: number) => p(n, { one: '{n} download', other: '{n} download' }),
    noCount: 'Download non disponibili',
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
    text: 'I pack che includono Living Horizon. Ne hai creato uno? Comparirà qui da solo.',
    by: (authors: string) => `di ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Scarica su ${platform}`,
    none: 'Nessun modpack include ancora Living Horizon. Il tuo potrebbe essere il primo.',
    loading: 'I modpack compaiono qui tra un attimo.',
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
    title: "Va d'accordo",
    accent: 'con le tue mod.',
    text: 'Direttamente dal progetto su GitHub, aggiornato a ogni test: cosa funziona, cosa ha un problema noto e cosa aspetta ancora qualcuno che la provi. Le note sono in inglese.',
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
      link: 'Segnala una mod',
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
    text: 'Le versioni di test escono appena una modifica è pronta, per ogni versione del gioco e ogni loader. Dicci cosa trovi: è questo a decidere quando arriva il rilascio.',
    latest: 'Ultima versione di test',
    badge: 'Versione di test',
    warning:
      'Non è una versione definitiva: può rompere qualcosa. Fai un backup dei tuoi mondi prima di provarla.',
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
      link: 'Segnala compatibilità',
    },
    contribute: {
      title: 'Traduci o contribuisci',
      text: 'Codice, correzioni e traduzioni arrivano come pull request su GitHub.',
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
