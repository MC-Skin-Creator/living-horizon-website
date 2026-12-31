import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('pl');

export const pl: Messages = {
  meta: {
    title: 'Living Horizon – Mod do Minecrafta dla odległych stworzeń i graczy',
    description:
      'Living Horizon to mod do gry Minecraft, dzięki któremu stworzenia, osadnicy, ptaki i inni gracze żyją na horyzoncie, poza twoim zasięgiem renderowania i na dalekim terenie Distant Horizons i Voxy. W grze jednoosobowej, w sieci LAN i na serwerach. Fabric, Quilt, NeoForge i Forge. Teraz w fazie beta.',
  },

  language: {
    label: 'Język',
  },

  common: {
    download: 'Pobierz',
    becomeTester: 'Zostań testerem',
    needsTesters: 'Potrzebni testerzy',
    tested: 'Przetestowane',
    seenWorking: 'Widziany w działaniu w świecie',
    new: 'Nowość',
    beta: 'Beta',
    changelog: 'Lista zmian',
    logo: (name: string) => `Logo ${name}`,
  },

  nav: {
    label: 'Główna',
    tag: 'beta',
    menu: 'Menu',
    features: 'Funkcje',
    mods: 'Mody',
    modpacks: 'Modpacki',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Testy',
    support: 'Wsparcie',
    download: (version: string) => `Pobierz v${version}`,
  },

  pages: {
    mods: {
      title: 'Kompatybilne mody',
      description:
        'Jak Living Horizon działa z innymi modami do Minecrafta: daleki teren, shadery, wydajność i mody ze stworzeniami. Co działa, co ma znany problem, a co czeka na testera.',
    },
    modpacks: {
      title: 'Modpacki',
      description:
        'Modpacki do Minecrafta, które zawierają Living Horizon, z linkami do pobrania na CurseForge i Modrinth.',
    },
    changelog: {
      title: 'Lista zmian',
      description: 'Każda wersja Living Horizon i co się w niej zmieniło.',
    },
    testing: {
      title: 'Wersje testowe',
      description:
        'Najnowsza wersja testowa Living Horizon, przed wydaniem: pobierz ją na swoją wersję gry i loader i zobacz, co wnosi.',
    },
    support: {
      title: 'Wesprzyj projekt',
      description:
        'Sposoby, by pomóc Living Horizon: wpłać darowiznę, daj gwiazdkę na GitHubie, przetestuj na swoim zestawie, pomóż w rozwoju lub opowiedz o nim.',
    },
  },

  hero: {
    scene:
      'Ilustracja: horyzont o zmierzchu, kanciaste wzgórza, a na nich, daleko, wciąż żyją osadnicy, zwierzęta, jeźdźcy i inni gracze, a nad nimi leci klucz gęsi.',
    news: 'Teraz na terenie Lodistance, Far View i Ecstatic',
    tagline: 'Ożywia',
    taglineAccent: 'dal.',
    lede: {
      before:
        'Zwierzęta, osadnicy, ptaki i inni gracze żyją dalej na horyzoncie, daleko poza twoim zasięgiem renderowania, prosto na dalekim terenie',
      after: ', albo w samej grze. W grze jednoosobowej, w sieci LAN i na serwerach.',
    },
    facts: 'Projekt w skrócie',
    latest: 'Najnowsza',
    updated: 'Aktualizacja',
    downloads: 'Pobrania',
    minecraft: 'Minecraft',
    loaders: 'Loadery',
    sourceCode: 'Kod źródłowy',
    whatsNew: 'Co nowego',
    platforms: 'Dostępny na',
  },

  concept: {
    eyebrow: 'Co robi',
    title: 'Przełam limit zasięgu renderowania.',
    accent: 'Stworzenia tak daleko, jak chcesz, bez obciążania gry.',
    text: 'Minecraft przestaje rysować stworzenia i graczy już kilka chunków dalej, a mody dalekiego terenu zostawiają ląd za tą granicą pusty. Living Horizon pokazuje je tak daleko, jak wybierzesz, jako uproszczone obrazy, które mało kosztują.',
    diagram:
      'Schemat: bez Living Horizon stworzenia istnieją tylko w twoim zasięgu renderowania, a daleki teren jest pusty. Z nim stworzenia, gracze i ptaki żyją na całym dalekim terenie, aż po horyzont.',
    you: 'Ty',
    renderDistance: 'Zasięg renderowania / symulacji',
    farTerrain: 'Daleki teren ·',
    horizon: 'Horyzont',
    without: { before: '', mark: 'Bez', after: 'Living Horizon' },
    with: { before: '', mark: 'Z', after: 'Living Horizon' },
    empty: 'pusty',
  },

  features: {
    eyebrow: 'Funkcje',
    title: 'Wszystko, co żyje',
    accent: 'poza twoim zasięgiem renderowania.',
    text: 'Stworzenia, gracze, wylogowani gracze i ptaki, rysowane przez twoją własną grę i na tyle lekkie, że możesz je zostawić włączone.',
    stats: [
      { value: '512', label: 'bloków domyślnie, aż do Bez limitu' },
      { value: '5', label: 'obsługiwanych modów dalekiego terenu' },
      { value: '0', label: 'zmian w twoim świecie' },
      { value: '14', label: 'języków' },
    ],
    near: 'Z bliska: pełne stworzenie',
    far: 'Z daleka: uproszczony obraz',
    items: {
      mobs: {
        title: 'Odległe stworzenia',
        lines: bullets([
          [
            'Pokazuje każde stworzenie poza twoim zasięgiem renderowania, także te z innych modów: domyślnie 512 bloków, aż do ',
            { em: 'Bez limitu' },
            ' w opcji ',
            { em: 'Zasięg render. stworzeń' },
            '.',
          ],
          [
            'Pokazuje każde tam, gdzie twoja gra lub serwer ostatnio je widziały; gdy podchodzisz bliżej, zastępuje je prawdziwe stworzenie.',
          ],
          [
            'Prowadzi je po gruncie Voxy, Distant Horizons i innych modów dalekiego terenu, za ich wzgórzami i w ich mgle (zobacz ',
            { link: 'compatibilitySection', text: 'Kompatybilność' },
            ').',
          ],
          [
            'Wypełnia niezbadane ziemie zgadniętymi stworzeniami, wyliczonymi z ziarna: gdy tam dotrzesz, mogą wyglądać inaczej (',
            { em: 'Zgadnięte stworzenia' },
            ').',
          ],
          ['Tylko na pokaz: farmy, pojawianie się stworzeń i ich limit działają tak jak bez moda.'],
        ]),
        where: 'Wszędzie. Na serwerze z modem nawet stworzenia, których nigdy nie spotkałeś.',
      },
      players: {
        title: 'Odlegli gracze',
        lines: bullets([
          [
            'Pokazuje każdego innego gracza, gdziekolwiek jest, z jego skórką, wyposażeniem i wierzchowcem, w płynnym ruchu.',
          ],
          ['Pokazuje ich na koniu, w łódce albo szybujących na elytrze.'],
          [
            'Pozwala właścicielowi serwera wybrać, jak daleko, czy tylko dla drużyny i którzy gracze lub wymiary pozostają ukryci (zobacz ',
            { link: 'serverSettings', text: 'ustawienia serwera' },
            ').',
          ],
          [
            'Nigdy nie pokazuje graczy w trybie obserwatora ani niewidzialnych. Gracze bez moda nadal mogą dołączyć.',
          ],
        ]),
        where: 'W sieci LAN i na serwerach z modem.',
      },
      offline: {
        title: 'Gracze offline',
        lines: bullets([
          [
            'Zostawia wylogowanego gracza tam, gdzie skończył grę, z jego nazwą, dopiskiem ',
            { em: '(offline)' },
            ' i tym, kiedy był ostatnio widziany.',
          ],
          [
            'Pozwala im żyć własnym życiem: spacerują, siadają, łowią ryby, chowają się przed deszczem i śpią nocą.',
          ],
          [
            'Sprawia, że patrzą na ciebie, kucają, gdy ty kucasz, i unoszą tarczę, gdy zbliżają się potwory.',
          ],
          ['Tylko na pokaz: stworzenia ich ignorują, a ty możesz ich odsunąć.'],
        ]),
        where: 'Wszędzie. Na serwerze z modem każdy gracz, który kiedykolwiek tam grał.',
      },
      birds: {
        title: 'Ptaki',
        lines: bullets([
          [
            'Wypełnia niebo stadami, gęsiami w kluczu, ptakami drapieżnymi, mewami i kaczkami, a nocą nietoperzami.',
          ],
          [
            'Sadza je na drzewach, dachach, polach, plażach i stawach; rozpraszają się, gdy podchodzisz bliżej.',
          ],
          ['Rysuje je tylko na twoim ekranie: nic nie trafia do twojego świata.'],
          ['Pozwala wybrać w ', { em: 'Rodzaje ptaków…' }, ', które rodzaje latają.'],
        ]),
        where: 'Wszędzie, bez żadnej konfiguracji.',
      },
      light: {
        title: 'Uproszczone obrazy i wydajność',
        lines: bullets([
          [
            'Zmienia dalekie stworzenia, pojazdy, graczy i ptaki w uproszczone obrazy: z daleka wyglądają tak samo, a kosztują ułamek tego.',
          ],
          [
            'Obraca je płynnie, gdy je obchodzisz, a paczki shaderów, takie jak Photon, oświetlają je jak resztę świata.',
          ],
          [
            'Pomija stworzenia ukryte za wzgórzami i zamiast ich AI odtwarza proste animacje: zmniejsz zasięg symulacji i zachowaj żywy świat.',
          ],
          [
            'Ustawia wszystko naraz opcją ',
            { em: 'Domyślne' },
            ', od ',
            { em: 'Niski' },
            ' do ',
            { em: 'Ultra' },
            '. Uwaga: ',
            { em: 'Maks. stworzeń' },
            ' i ',
            { em: 'Zasięg render. stworzeń' },
            ' ustawione naraz na ',
            { em: 'Bez limitu' },
            ' mogą spowodować awarię gry.',
          ],
        ]),
        where: 'Wszystko działa w twojej grze. Serwer tylko udostępnia pozycje.',
      },
    },
  },

  compare: {
    eyebrow: 'Przed / po',
    title: 'Ten sam widok.',
    accent: 'Jeden mod.',
    text: 'Przeciągnij uchwyt: po lewej daleki teren jest pusty, po prawej Living Horizon wypełnia go życiem.',
    tabs: 'Sceny',
    shots: {
      valley: { title: 'Dolina', text: 'Stada owiec, krów i świń wypełniają dolinę.' },
      village: {
        title: 'Wioska',
        text: 'Wioska 1500 bloków dalej, z osadnikami i ich żelaznym golemem.',
      },
      pillagers: { title: 'Rozbójnicy', text: 'Patrol rozbójników na grani, 250 bloków dalej.' },
      ghasts: {
        title: 'Nether',
        text: 'Ghasty unoszą się nad lawą, daleko poza twoim zasięgiem renderowania.',
      },
      endermen: { title: 'End', text: 'Endermany krążą po wyspie Endu.' },
      'offline-players': {
        title: 'Gracze offline',
        text: 'Obóz, którego gracze się wylogowali: żyją dalej tam, gdzie skończyli grę.',
      },
      birds: { title: 'Ptaki', text: 'Stada ptaków przelatują po niebie.' },
      shaders: {
        title: 'Shadery',
        text: 'Z paczką shaderów, zasięg renderowania i symulacji 12: zwierzęta na dalekich wzgórzach wróciły.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Bez shaderów, zasięg renderowania i symulacji 12: stada krów i koni wypełniają dalekie równiny.',
      },
    },
    shotWithout: (text: string) => `Zrzut ekranu z gry bez Living Horizon. ${text}`,
    shotWith: (text: string) => `Zrzut ekranu z gry z Living Horizon. ${text}`,
    badgeWithout: 'Bez moda',
    badgeWith: 'Z Living Horizon',
    slider: 'Przesuń, aby porównać widok bez Living Horizon i z nim',
  },

  clips: {
    'distance-comes-alive':
      'Stworzenia żyją dalej poza twoim zasięgiem renderowania, na terenie Voxy lub Distant Horizons.',
    'village-1500-blocks': 'Wioska i jej osadnicy, 1500 bloków dalej.',
    'pillager-patrol': 'Zobacz patrol rozbójników, zanim on zobaczy ciebie.',
    'wild-horses-spyglass': 'Znajdź dzikiego konia przez lunetę, setki bloków dalej.',
    'distance-is-yours':
      'To ty wybierasz, jak daleko widzisz stworzenia: 3000 bloków, więcej albo bez żadnego limitu.',
    'nether-ghasts': 'Ghasty unoszą się nad Netherem, daleko poza twoim zasięgiem renderowania.',
    'nether-piglins': 'Każdy piglin, po drugiej stronie lawy.',
    'endermen-islands':
      'Endermany na każdej wyspie Endu, zgadnięte tam, gdzie nikt jeszcze nie był.',
    'distant-players': 'Twoi znajomi są widoczni z każdej odległości, jeśli serwer też ma moda.',
    'offline-players': 'Wylogowani gracze zostają tam, gdzie skończyli grę, i żyją dalej.',
    birds: 'Stada ptaków przelatują po niebie.',
    'works-with': 'Działa z Voxy, Distant Horizons i paczkami shaderów.',
  },

  servers: {
    eyebrow: 'Gra wieloosobowa',
    title: 'Zainstaluj go na swoim serwerze',
    accent: 'i widź każdego gracza, wszędzie.',
    text: 'Ten sam jar działa na serwerze. Udostępnia każdego gracza, stworzenia wokół niego i wylogowanych graczy wszystkim, którzy mają moda.',
    cover: 'Napis Living Horizon na tle tłumu głów graczy i stworzeń.',
    matrixTitle: 'Co widzisz, zależnie od miejsca gry',
    matrixText:
      'W grze jednoosobowej działa wszystko. Na serwerze resztę robi mod zainstalowany na serwerze.',
    matrixLabel: 'Funkcje według miejsca gry',
    feature: 'Funkcja',
    places: ['Gra jednoosobowa', 'Świat w sieci LAN', 'Serwer z modem', 'Serwer bez moda'],
    rows: {
      mobs: 'Stworzenia na horyzoncie',
      players: 'Gracze w każdej odległości',
      offline: 'Wylogowani gracze',
      unexplored: 'Stworzenia zgadnięte z ziarna',
      birds: 'Ptaki',
    },
    cells: {
      mobsMet: 'Tylko spotkane stworzenia',
      offlineEven: 'Nawet ci, którzy wyszli przed twoim dołączeniem',
      offlineSeen: 'Tylko ci, którzy wyszli na twoich oczach',
    },
    yes: 'Tak',
    no: 'Nie',
    noOthers: 'Brak innych graczy',
    notApplicable: 'Nie dotyczy',
    notes: {
      install: {
        title: 'Wrzuć jar do folderu mods serwera',
        text: 'Ten sam plik co do twojej gry, a przy Fabric i Quilt także Fabric API. Nic do ustawiania.',
      },
      lan: {
        title: 'LAN: nic do instalowania',
        text: 'Świat otwarty w sieci LAN udostępnia wszystko przez grę hosta.',
      },
      join: {
        title: 'Każdy może dołączyć',
        text: 'Gracze bez moda nadal mogą dołączyć. Serwer nic im nie wysyła.',
      },
      tell: {
        title: 'Uprzedź graczy',
        text: 'Serwer udostępnia pozycję każdego gracza tym graczom, którzy mają moda.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Kompatybilność',
    title: 'Stworzony do pracy razem',
    accent: 'z twoim modem dalekiego terenu.',
    text: 'Living Horizon uzupełnia poniższe mody dalekiego terenu: stworzenia i gracze chodzą po ich gruncie, chowają się za ich wzgórzami i spowija je ich mgła. Sam je wykrywa, a bez żadnego z nich świat i tak żyje poza twoim zasięgiem renderowania.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: { text: 'Od wersji 2.3. Stworzenia i gracze na jego terenie, za jego wzgórzami.' },
      voxy: { text: 'Stworzenia i gracze na jego terenie, także z paczkami shaderów.' },
      lodistance: { text: 'Fabric, Minecraft 26.3, z OpenGL i bez shaderów.' },
      farView: {
        text: 'Forge i NeoForge, Minecraft od 1.20.1 do 1.21.4. Stworzenia na jego terenie.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, gra jednoosobowa. Stworzenia na jego terenie.',
      },
      bobby: {
        text: 'Stworzenia i gracze na terenie, który przechowuje poza zasięgiem widzenia serwera.',
      },
      iris: { text: 'Paczki shaderów działają, np. Photon i Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Mod dalekiego terenu nie jest potrzebny: zmniejsz zasięg renderowania i symulacji, a i tak zobaczysz żywy świat.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'A twoje inne mody?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod na liście: shadery, wydajność, mody ze stworzeniami. Co działa, a co wciąż czeka na testera.',
          few: '{n} mody na liście: shadery, wydajność, mody ze stworzeniami. Co działa, a co wciąż czeka na testera.',
          many: '{n} modów na liście: shadery, wydajność, mody ze stworzeniami. Co działa, a co wciąż czeka na testera.',
          other:
            '{n} moda na liście: shadery, wydajność, mody ze stworzeniami. Co działa, a co wciąż czeka na testera.',
        }),
      link: 'Zobacz kompatybilne mody',
    },
    request: {
      title: 'Chcesz, by twój mod dalekiego terenu był obsługiwany?',
      text: 'Otwórz zgłoszenie z nazwą moda i wersją gry: jest gotowe do wypełnienia.',
      link: 'Poproś o to',
    },
    matrixTitle: 'Wersje gry i loadery',
    matrixText: 'Jeden jar na wersję gry i loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Sprawdziłeś któryś? Zgłoś to',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} build, dla wersji ${range}.`,
        few: `{n} buildy, dla wersji ${range}.`,
        many: `{n} buildów, dla wersji ${range}.`,
        other: `{n} buildu, dla wersji ${range}.`,
      }),
    keyUntested: 'Uruchamia się, potrzebni testerzy',
    table: 'Tabela kompatybilności',
    untested: 'Uruchamia się w grze, ale nikt jeszcze nie widział, jak rysuje w świecie',
    noBuild: 'Brak buildu',
    notAvailable: 'Niedostępne',
    fallback: (range: string) =>
      `Minecraft ${range} na Fabric, Quilt, NeoForge (1.20.6 i nowsze) i Forge.`,
    fullTable: 'Pełna tabela na GitHubie',
    loaders: {
      fabric: 'Z Fabric API. Mod Menu opcjonalnie.',
      quilt: 'Z Fabric API (QFAPI).',
      neoforge: 'Od Minecraft 1.20.6, nic więcej nie trzeba.',
      forge: 'Nic więcej nie trzeba.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: 'Dołącz',
    title: 'Beta,',
    accent: 'tworzona razem z graczami.',
    test: {
      title: 'Przetestuj u siebie',
      text: 'Daj znać, jak działa z twoją wersją gry, loaderem i modami, dobrze czy źle: każde zgłoszenie pomaga.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} build wciąż czeka na pierwszego testera',
          few: '{n} buildy wciąż czekają na pierwszego testera',
          many: '{n} buildów wciąż czeka na pierwszego testera',
          other: '{n} buildu wciąż czeka na pierwszego testera',
        }),
      report: 'Zgłoś kompatybilność',
      /** The link to the testing page. */
      builds: 'Pobierz wersję testową',
    },
    code: {
      title: 'Współtwórz',
      text: 'Kod, poprawki i tłumaczenia trafiają na GitHuba jako pull requesty. AI jest mile widziane, o ile przeczytasz, zrozumiesz i przetestujesz to, co napisze.',
      guide: 'Przewodnik dla współtwórców',
    },
    discord: {
      title: 'Dołącz do Discorda',
      text: 'Pytania, nowości, zrzuty ekranu i pomoc, razem z autorem i innymi graczami.',
      join: 'Dołącz do Discorda',
    },
  },

  changelog: {
    eyebrow: 'Najnowsze zmiany',
    title: 'Często wydajemy,',
    accent: 'szybko poprawiamy.',
    text: 'Prosto z listy zmian projektu na GitHubie.',
    textEnglish: 'Prosto z listy zmian projektu na GitHubie, po angielsku.',
    latest: 'Najnowsza',
    release: 'Wydanie',
    sides: { server: 'Serwer', client: 'Klient' },
    kinds: { added: 'Dodano', changed: 'Zmiany', fixed: 'Poprawki', compat: 'Zgodność' },
    more: (n: number) =>
      p(n, {
        one: 'Pokaż jeszcze {n} zmianę',
        few: 'Pokaż jeszcze {n} zmiany',
        many: 'Pokaż jeszcze {n} zmian',
        other: 'Pokaż jeszcze {n} zmiany',
      }),
    failed: 'Nie udało się teraz wczytać listy zmian. Zawsze jest dostępna na GitHubie.',
    full: 'Zobacz pełną listę zmian na GitHubie',
    releases: 'Wszystkie wydania',
    /** The link to the changelog page, on the home page. */
    every: 'Zobacz wszystkie wersje',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Pytania?',
    accent: 'Odpowiedzi.',
    text: 'O to gracze pytają najczęściej. O wszystko inne zapytaj na Discordzie.',
    groups: {
      how: 'Jak to działa',
      compatibility: 'Kompatybilność',
      performance: 'Wydajność i ustawienia',
      multiplayer: 'Gra wieloosobowa',
      downloads: 'Pobieranie i licencja',
      ai: 'AI',
    },
    questions: questions({
      visual: {
        q: 'Czy to tylko efekt wizualny? Czy psuje farmy stworzeń?',
        a: [
          [
            'To tylko efekt wizualny, bez AI. Prawdziwe stworzenia działają tak jak bez moda, więc farmy, pojawianie się stworzeń i ich limit się nie zmieniają. Dalekiego stworzenia nie da się uderzyć.',
          ],
        ],
      },
      real: {
        q: 'Czy dalekie stworzenia są prawdziwe, czy rozmieszczone losowo?',
        a: [
          [
            'To prawdziwe stworzenia, tam, gdzie twoja gra lub serwer ostatnio je widziały. Takie, które od tego czasu zginęło lub zniknęło, może być nadal widoczne, dopóki się do niego nie zbliżysz. Wtedy zostaje zapomniane.',
          ],
        ],
      },
      simulation: {
        q: 'Czym to się różni od większego zasięgu symulacji lub odległości renderowania bytów?',
        a: [
          [
            'Przy większym zasięgu symulacji serwer obsługuje więcej prawdziwych stworzeń, co dużo kosztuje, a i tak wysyła je tylko do pewnej odległości. Living Horizon rysuje kopie, których serwer nie obsługuje: odtwarzają proste animacje, a z daleka zmieniają się w uproszczone obrazy (',
            { em: 'Uproszczone byty' },
            ').',
          ],
        ],
      },
      range: {
        q: 'Jak daleko widać stworzenia i graczy?',
        a: [
          [
            'Stworzenia: domyślnie 512 bloków, a ',
            { em: 'Zasięg render. stworzeń' },
            ' można ustawić aż na ',
            { em: 'Bez limitu' },
            '. Gracze, łódki i pojazdy: domyślnie w każdej odległości, którą mogą ograniczyć ',
            { em: 'Zasięg render. graczy' },
            ' i ',
            { em: 'Zasięg render. bytów' },
            '. Stworzenie pojawia się dopiero wtedy, gdy twoja gra lub serwer je zobaczy.',
          ],
        ],
      },
      mods: {
        q: 'Czy działa z moim modem?',
        a: [
          [
            'Najpewniej tak. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris i paczki shaderów z nim działają (zobacz ',
            { link: 'compatibilitySection', text: 'Kompatybilność' },
            '). Living Horizon dodaje tylko własne figury: nie zmienia tego, jak inne mody rysują świat. Mody jeszcze nieprzetestowane są na GitHubie oznaczone etykietą ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            '. Jeśli coś się psuje, otwórz ',
            { link: 'issues', text: 'zgłoszenie' },
            ' z nazwą i wersją moda.',
          ],
        ],
      },
      modMobs: {
        q: 'Czy stworzenia z innych modów są widoczne z daleka?',
        a: [
          [
            'Tak, o ile korzystają z systemu bytów samego Minecrafta. Jeśli byty jakiegoś moda działają zbyt inaczej, poproś o ich obsługę w ',
            { link: 'issues', text: 'zgłoszeniu' },
            ' lub na serwerze ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: 'Czy potrzebuję Voxy, Distant Horizons, Lodistance albo Ecstatic?',
        a: [
          [
            'Nie. Bez nich dalekie stworzenia i gracze są widoczni na terenie samej gry, aż do granicy twojego zasięgu renderowania. Z jednym z nich widać ich także na jego dalekim terenie.',
          ],
        ],
      },
      frameRate: {
        q: 'Czy obniży mi liczbę FPS?',
        a: [
          [
            'Trochę: rysowanie większej liczby stworzeń kosztuje klatki. Jeśli gra zwalnia, zostaw włączone ',
            { em: 'Uproszczone stworzenia' },
            ' oraz ',
            { em: 'Uproszczone byty' },
            ' i wybierz niższą jakość w opcji ',
            { em: 'Domyślne' },
            '. Ustawienie zarówno ',
            { em: 'Maks. stworzeń' },
            ', jak i ',
            { em: 'Zasięg render. stworzeń' },
            ' na ',
            { em: 'Bez limitu' },
            ' może spowodować awarię gry.',
          ],
        ],
      },
      choose: {
        q: 'Czy mogę wybrać, co jest pokazywane?',
        a: [
          [
            'Tak. ',
            { em: 'Pokazuj stworzenia' },
            ', ',
            { em: 'Pokazuj graczy' },
            ', ',
            { em: 'Gracze offline' },
            ' i ',
            { em: 'Pokazuj ptaki' },
            ' włączają lub wyłączają każdą z części. W ',
            { em: 'Stworzenia i byty…' },
            ' wybierasz stworzenie po stworzeniu.',
          ],
        ],
      },
      world: {
        q: 'Czy zmienia mój świat albo wczytuje chunki?',
        a: [
          [
            'Nie. Niczego w twoim świecie nie zmienia i nie wczytuje żadnego chunka. To, co zapamiętuje, trzyma we własnych plikach: w folderze ',
            { code: 'config' },
            ', a to, co udostępnia serwer, w ',
            { code: 'livinghorizon-positions.dat' },
            ' w folderze świata. Po usunięciu moda twój świat zostaje taki, jaki był.',
          ],
          ['Na serwerze mod wysyła pozycje tylko graczom, którzy go mają.'],
        ],
      },
      server: {
        q: 'Czy serwer potrzebuje moda?',
        a: [
          [
            'Nie. Prawie wszystko działa w grze jednoosobowej, a z modem możesz dołączyć do każdego serwera. Ale gracze w każdej odległości wymagają moda na serwerze, a serwer udostępnia wtedy też więcej stworzeń i wylogowanych graczy. Zobacz ',
            { link: 'serversSection', text: 'Gra wieloosobowa' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Czy działa na serwerach Paper lub Spigot?',
        a: [
          [
            'Możesz na nich grać z modem, jak na każdym serwerze bez niego. Część serwerowa działa tylko na Fabric, Quilt, NeoForge i Forge, więc serwer Paper lub Spigot niczego nie udostępnia. Plugin dla Paper jest omawiany w ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Nie widzę dalekich stworzeń ani graczy. Dlaczego?',
        a: [
          {
            list: [
              [
                'Dalecy gracze wymagają moda na serwerze. Jego właściciel może też ograniczyć, kto jest udostępniany (zobacz ',
                { link: 'serverSettings', text: 'ustawienia serwera' },
                ').',
              ],
              ['Na serwerze bez moda widać tylko spotkane przez ciebie stworzenia.'],
            ],
          },
        ],
      },
      cheat: {
        q: 'Czy można nim oszukiwać? Czy jest dozwolony na serwerach?',
        a: [
          [
            'Pokazuje innych graczy tylko tam, gdzie pozwala na to serwer. Dalecy gracze są widoczni tylko na serwerze z modem, a jego właściciel wybiera, co udostępnia: jak daleko, czy tylko członkom drużyny oraz którzy gracze i które wymiary pozostają ukryte. ',
            { code: '"sharePlayers": false' },
            ' wyłącza udostępnianie (zobacz ',
            { link: 'serverSettings', text: 'ustawienia serwera' },
            '). Niewidzialni gracze i gracze w trybie obserwatora nigdy nie są udostępniani. Skradający się gracze na razie tak (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'Na innych serwerach widzisz tylko to, co zobaczyła twoja własna gra. Mod niczego nie wysyła do serwera. Każdy serwer ma jednak własne zasady dotyczące modów: zapytaj jego administrację.',
          ],
        ],
      },
      bedrock: {
        q: 'Czy jest wersja na Bedrock?',
        a: [['Nie. Living Horizon to mod do Minecraft Java Edition.']],
      },
      version: {
        q: 'Moja wersja gry nie jest obsługiwana. Czy będzie?',
        a: [
          [
            'Napisz na serwerze ',
            { link: 'discord', text: 'Discord' },
            ', na jakiej wersji i jakim loaderze grasz. To pomaga wybrać, co będzie następne.',
          ],
        ],
      },
      modpack: {
        q: 'Czy mogę dodać go do modpacka?',
        a: [['Tak. Użyj oficjalnego pliku i podaj autora.']],
      },
      abandoned: {
        q: 'Co, jeśli projekt zostanie porzucony?',
        a: [
          [
            'Licencja to przewiduje. Gdy projekt zostanie uznany za porzucony (jego repozytorium zostanie zarchiwizowane albo jego README tak powie), jego licencja zmienia się w GPL: każdy może kontynuować projekt, podając autorów. Zobacz punkt 5 ',
            { link: 'license', text: 'licencji' },
            '.',
          ],
        ],
      },
      ai: {
        q: 'Czy powstał z pomocą AI?',
        a: [
          [
            'Tak, celowo. Living Horizon to przede wszystkim mój poligon, na którym rozwijam umiejętności orkiestracji AI. AI jest już częścią tworzenia oprogramowania, a kiedyś będzie dostępna lokalnie dla każdego: trzeba się na to przygotować, a ja postanowiłem zrobić to z tym projektem. Zrobiłem go też dlatego, że takiego moda nie było, a był mi potrzebny.',
          ],
          [
            'AI pisze dużą część kodu. Ja decyduję, jak działa mod, testuję każdą zmianę w grze i poprawiam to, co nie działa. Wiem, jak działa: jego techniki, takie jak impostory, LOD-y czy gotowe animacje, są powszechne w tworzeniu gier, czym zajmuję się zawodowo. Bez AI ten projekt nie mógłby istnieć: działa na czterech loaderach i około piętnastu wersjach Minecrafta, razem z wieloma innymi modami, a każda wersja przynosi wiele do dostosowania i poprawienia.',
          ],
          [
            'Najwięcej nauczyłem się przy tym projekcie o automatyzacji: co da się zautomatyzować, jak zorganizować projekt, co AI potrafi, a czego nie. Rozumiem wszystko, co zostało wdrożone, i stale kwestionuję jego strukturę. Poproszenie AI, żeby zrobiła wszystko, nie działa: trzeba się na tym znać i ją prowadzić. Taki projekt nie jest w zasięgu każdego, jeszcze nie. Wciąż zajmuje mi czas: testy, czytanie, zrozumienie, co robią automatyzacje, dużo przemyśleń.',
          ],
          [
            'Rozumiem, że może cię to zniechęcać. Ale dawne tworzenie oprogramowania się skończyło. Sam byłem modderem Call of Duty: Black Ops III, od 2017 roku: moje mody pobrano ponad milion razy w Steam Workshop (zobacz moje ',
            { link: 'portfolio', text: 'portfolio' },
            '). Niestety, trzeba iść z postępem.',
          ],
        ],
      },
      modrinth: {
        q: 'Dlaczego nie ma go już na Modrinth?',
        a: [
          [
            'Living Horizon był na Modrinth jako ukryty. Po mojej drugiej prośbie o ponowne upublicznienie go Modrinth odrzucił projekt: nie da się go już tam w ogóle znaleźć. Rozmawiam z nimi, żeby spróbować go przywrócić.',
          ],
          [
            'Do tego czasu te same pliki są na ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' i na ',
            { link: 'releases', text: 'stronie wydań na GitHubie' },
            '. Przepraszam wszystkich, którzy pobierali go z Modrinth: ta druga prośba była błędem.',
          ],
          [
            'Odrzucony nie znaczy niebezpieczny. Kod jest publiczny w jego ',
            { link: 'github', text: 'repozytorium na GitHubie' },
            ', GitHub buduje z niego każde wydanie z publicznymi logami budowania, a mod nie ma własnego kodu, który łączy się z internetem.',
          ],
        ],
      },
    }),
    ask: 'Zapytaj na Discordzie',
    copyLink: 'Kopiuj link',
    copied: 'Skopiowano link',
    issue: 'Otwórz zgłoszenie',
  },

  download: {
    eyebrow: 'Pobieranie',
    title: 'Pobierz',
    accent: 'Living Horizon',
    text: {
      before:
        'Za darmo, jeden jar na wersję gry i loader, do twojej gry i na twój serwer. Wrzuć go do folderu',
      after: 'i horyzont ożyje.',
    },
    latest: 'Najnowsze wydanie',
    version: 'Wersja Minecrafta',
    loader: 'Loader',
    needs: { before: '· wymaga', after: '' },
    untested: 'Ten build uruchamia się w grze, ale nikt jeszcze nie zgłosił, że rysuje w świecie',
    jar: 'Pobierz jar',
    releasePage: 'Pobierz ze strony wydania',
    sameJar: 'Ten sam jar trafia na twój serwer',
    pick: 'Wybierz plik na stronie wydania lub na CurseForge.',
    total: 'Pobrania, wszystkie platformy',
    count: (n: number) =>
      p(n, {
        one: '{n} pobranie',
        few: '{n} pobrania',
        many: '{n} pobrań',
        other: '{n} pobrania',
      }),
    noCount: 'Liczba pobrań niedostępna',
    soon: 'Wkrótce',
    checking: 'Sprawdzanie…',
    everyFile: 'każdy plik',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) =>
      p(n, {
        one: '{n} modpack',
        few: '{n} modpacki',
        many: '{n} modpacków',
        other: '{n} modpacka',
      }),
  },

  modpacks: {
    eyebrow: 'Modpacki',
    title: 'Już w',
    accent: 'modpackach.',
    text: 'Paczki zawierające Living Horizon. Zrobiłeś własną? Pojawi się tutaj sama.',
    by: (authors: string) => `autor: ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Pobierz z ${platform}`,
    none: 'Żaden modpack nie zawiera jeszcze Living Horizon. Twój może być pierwszy.',
    loading: 'Modpacki pojawią się tu za chwilę.',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, {
        one: 'Przejdź do strony modpacków',
        few: 'Zobacz wszystkie {n} modpacki',
        many: 'Zobacz wszystkie {n} modpacków',
        other: 'Zobacz wszystkie {n} modpacka',
      }),
  },

  mods: {
    eyebrow: 'Kompatybilność',
    title: 'Dogaduje się',
    accent: 'z twoimi modami.',
    text: 'Prosto z projektu na GitHubie, aktualne po każdym teście: co działa, co ma znany problem, a co wciąż czeka, aż ktoś to wypróbuje. Notatki są po angielsku.',
    search: 'Szukaj moda',
    filter: 'Filtruj według stanu',
    all: 'Wszystkie',
    status: { works: 'Działa', issue: 'Znany problem', untested: 'Jeszcze nietestowany' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Paczki shaderów',
    issue: (n: number) => `Zgłoszenie #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `Strona na ${platform}`,
    none: 'Żaden mod nie pasuje do wyszukiwania.',
    missing: {
      title: 'Brakuje moda?',
      text: 'Napisz nam, jak Living Horizon z nim działa, dobrze czy źle: każde zgłoszenie pomaga.',
      link: 'Zgłoś moda',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: 'Nie udało się teraz wczytać listy. Zawsze jest na GitHubie.',
    failedLink: 'Zobacz listę na GitHubie',
  },

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Testy',
    title: 'Wypróbuj następną wersję',
    accent: 'przed jej wydaniem.',
    text: 'Wersje testowe pojawiają się, gdy tylko zmiana jest gotowa, na każdą wersję gry i każdy loader. Powiedz nam, co znajdziesz: od tego zależy, kiedy nastąpi wydanie.',
    latest: 'Najnowsza wersja testowa',
    badge: 'Wersja testowa',
    warning:
      'To nie jest wydanie: może coś zepsuć. Zrób kopię zapasową swoich światów, zanim ją wypróbujesz.',
    version: 'Wersja Minecrafta',
    loader: 'Loader',
    download: 'Pobierz jar',
    allFiles: 'Wszystkie pliki na GitHubie',
    notes: 'Co wnosi',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Prosto z wersji na GitHubie, po angielsku.',
    previous: 'Wcześniejsze wersje testowe',
    none: 'Teraz nie ma żadnej wersji testowej. Następna pojawi się tutaj, gdy tylko zostanie opublikowana.',
    report: {
      title: 'Znalazłeś problem?',
      text: 'Otwórz zgłoszenie z wersją gry, loaderem, modami i tym, co zobaczyłeś.',
      link: 'Otwórz zgłoszenie',
    },
    discord: {
      title: 'Dołącz do testerów',
      text: 'Każda wersja testowa jest ogłaszana na Discordzie, gdzie testerzy dzielą się tym, co znajdą.',
      link: 'Dołącz do Discorda',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Wesprzyj projekt',
    title: 'Pomóż Living Horizon',
    accent: 'dalej rosnąć.',
    text: 'Living Horizon jest darmowy i powstaje w wolnym czasie. Każda pomoc, darowizna czy kilka minut, pozwala mu się rozwijać.',
    donate: {
      title: 'Wpłać darowiznę',
      text: 'Darowizna opłaca czas poświęcony modowi: nowe funkcje, poprawki i obsługę kolejnych wersji.',
    },
    others: 'Inne sposoby, by pomóc',
    star: {
      title: 'Daj gwiazdkę na GitHubie',
      text: 'Gwiazdka pomaga innym graczom znaleźć projekt.',
      link: 'Daj gwiazdkę na GitHubie',
    },
    test: {
      title: 'Przetestuj na swoim zestawie',
      text: 'Napisz, jak działa z twoją wersją gry, loaderem i modami, dobrze czy źle.',
      link: 'Zgłoś kompatybilność',
    },
    contribute: {
      title: 'Tłumacz lub współtwórz',
      text: 'Kod, poprawki i tłumaczenia trafiają na GitHuba jako pull requesty.',
      link: 'Przewodnik dla współtwórców',
    },
    share: {
      title: 'Opowiedz o nim',
      text: 'Dziel się zrzutami ekranu, powiedz znajomym i napisz na Discordzie, co chcesz zobaczyć dalej.',
      link: 'Dołącz do Discorda',
    },
    thanks: 'Dziękujemy, że grasz z Living Horizon.',
  },

  footer: {
    tagline: 'Ożywia dal. Mod do Minecraft Java Edition, do twojej gry i na twój serwer.',
    beta: 'Beta: spodziewaj się błędów i daj nam o nich znać.',
    project: 'Projekt',
    docs: 'Dokumentacja',
    license: 'Licencja',
    community: 'Społeczność',
    bug: 'Zgłoś błąd',
    contribute: 'Współtwórz',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Lista modpacków z', after: '' },
    official:
      'Nie jest oficjalnym produktem Minecraft. Niezatwierdzony przez Mojang ani Microsoft i niepowiązany z nimi.',
  },
};
