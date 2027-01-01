import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('pl');

export const pl: Messages = {
  meta: {
    title: 'Living Horizon – Nieograniczony zasięg renderowania stworzeń w Minecrafcie',
    description:
      'Living Horizon to mod do gry Minecraft z nieograniczonym zasięgiem renderowania stworzeń: wszystkie stworzenia i wszyscy gracze renderowani z dowolnej odległości, w zoptymalizowany sposób, poza twoim zasięgiem renderowania i symulacji. Działa z Voxy i Distant Horizons, w grze jednoosobowej i na serwerach. Dla Fabric, Quilt, NeoForge i Forge. Teraz w fazie beta.',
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
        'Mody do Minecrafta, które działają z Living Horizon, te ze znanym problemem i te, których nikt jeszcze nie przetestował: dalekie bloki, shadery, wydajność i nowe stworzenia.',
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
        'Wypróbuj następną wersję Living Horizon przed jej wydaniem: pobierz najnowszą wersję testową na swoją wersję gry i loader i zobacz, co wnosi.',
    },
    support: {
      title: 'Wesprzyj projekt',
      description:
        'Sposoby, by pomóc Living Horizon: wpłać darowiznę, daj gwiazdkę na GitHubie, przetestuj na swoim zestawie, pomóż w rozwoju lub opowiedz o nim.',
    },
  },

  hero: {
    scene:
      'Ilustracja: wzgórza o zmierzchu, z osadnikami, zwierzętami, jeźdźcami i innymi graczami w oddali oraz gęsiami na niebie.',
    news: 'Działa już z Lodistance, Far View i Ecstatic',
    tagline: 'Nieograniczony zasięg',
    taglineAccent: 'renderowania stworzeń.',
    lede: {
      before:
        'Wszystkie stworzenia i wszyscy gracze mogą być teraz renderowani z dowolnej odległości, w zoptymalizowany sposób, poza twoim zasięgiem renderowania i symulacji. Działa z',
      after: ', także na blokach renderowanych przez ten mod.',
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
    title: 'Przekrocz limit zasięgu renderowania bytów.',
    accent: 'Stworzenia i gracze tak daleko, jak chcesz.',
    text: 'Minecraft przestaje renderować byty (stworzenia i graczy) już kilka chunków dalej, a mody takie jak Voxy i Distant Horizons renderują za tą granicą tylko bloki. Living Horizon renderuje byty tak daleko, jak wybierzesz, w zoptymalizowany sposób: z daleka zmieniają się w uproszczone obrazy.',
    diagram:
      'Schemat: bez Living Horizon widzisz stworzenia tylko w swoim zasięgu renderowania, a daleki teren jest pusty. Z nim widzisz stworzenia, graczy i ptaki na całym dalekim terenie.',
    you: 'Ty',
    renderDistance: 'Zasięg renderowania / symulacji',
    farTerrain: 'Daleki teren ·',
    without: { before: '', mark: 'Bez', after: 'Living Horizon' },
    with: { before: '', mark: 'Z', after: 'Living Horizon' },
    empty: 'pusty',
  },

  features: {
    eyebrow: 'Funkcje',
    title: 'Byty renderowane',
    accent: 'poza twoim zasięgiem renderowania.',
    text: 'Stworzenia, gracze, wylogowani gracze i ptaki, renderowani w zoptymalizowany sposób.',
    stats: [
      { value: '512', label: 'bloków dla stworzeń domyślnie, aż do Bez limitu' },
      { value: '6', label: 'obsługiwanych modów takich jak Voxy i Distant Horizons' },
      { value: '0', label: 'zmian w twoim świecie' },
      { value: '14', label: 'języków' },
    ],
    near: 'Z bliska: stworzenie w 3D',
    far: 'Z daleka: uproszczony obraz',
    items: {
      mobs: {
        title: 'Odległe stworzenia',
        lines: bullets([
          [
            'Wszystkie stworzenia są renderowane poza twoim zasięgiem renderowania, także te z innych modów: domyślnie na 512 bloków, a z opcją ',
            { em: 'Zasięg render. stworzeń' },
            ' aż do ',
            { em: 'Bez limitu' },
            '.',
          ],
          [
            'Każde stworzenie widać tam, gdzie twoja gra lub serwer ostatnio je widziały. Gdy podchodzisz bliżej, zastępuje je prawdziwe.',
          ],
          [
            'Działa też na blokach renderowanych przez Voxy, Distant Horizons i podobne mody (zobacz ',
            { link: 'compatibilitySection', text: 'Kompatybilność' },
            ').',
          ],
          [
            'Chunki, których nikt jeszcze nie zbadał, też mają stworzenia, zgadnięte z ziarna (',
            { em: 'Zgadnięte stworzenia' },
            '). Gdy tam dotrzesz, mogą być inne albo może ich nie być.',
          ],
          ['Tylko efekt wizualny: farmy stworzeń, ich pojawianie się i limit się nie zmieniają.'],
        ]),
        where:
          'W grze jednoosobowej i na każdym serwerze. Z modem na serwerze nawet stworzenia, których nigdy nie spotkałeś.',
      },
      players: {
        title: 'Odlegli gracze',
        lines: bullets([
          [
            'Gracze są renderowani domyślnie do 4000 bloków albo z dowolnej odległości, gdy ',
            { em: 'Zasięg render. graczy' },
            ' jest ustawiony na ',
            { em: 'Bez limitu' },
            '.',
          ],
          [
            'Właściciel serwera wybiera, co jest udostępniane: jak daleko, czy tylko członkom drużyny oraz którzy gracze i które wymiary pozostają ukryte (zobacz ',
            { link: 'serverSettings', text: 'ustawienia serwera' },
            ').',
          ],
          ['Gracze w trybie obserwatora i niewidzialni gracze nigdy nie są renderowani.'],
          ['Gracze bez moda nadal mogą dołączyć do serwera.'],
        ]),
        where: 'W sieci LAN i na serwerach z modem.',
      },
      offline: {
        title: 'Gracze offline',
        lines: bullets([
          [
            'Gracze, którzy się wylogują, są nadal renderowani tam, gdzie skończyli grę, ze swoją nazwą, dopiskiem ',
            { em: '(offline)' },
            ' i informacją, kiedy ostatnio ich widziano.',
          ],
          ['Blisko ciebie chodzą, siadają, łowią ryby i śpią nocą.'],
          [
            'Reagują: patrzą na ciebie, kucają, gdy ty kucasz, i unoszą tarczę, gdy zbliżają się potwory.',
          ],
          ['Tylko efekt wizualny: stworzenia ich ignorują, a ty możesz ich popychać.'],
        ]),
        where:
          'W grze jednoosobowej i na każdym serwerze. Z modem na serwerze nawet ci, którzy wyszli przed twoim dołączeniem.',
      },
      birds: {
        title: 'Ptaki',
        lines: bullets([
          [
            'Dodaje ptaki na niebie: stada, gęsi, ptaki drapieżne, mewy, kaczki, a nocą nietoperze.',
          ],
          ['Renderowane domyślnie do 800 bloków. Zmienia to ', { em: 'Zasięg ptaków' }, '.'],
          ['W ', { em: 'Rodzaje ptaków…' }, ' wybierasz, które się pojawiają.'],
          [
            'Tylko efekt wizualny: nikt inny ich nie widzi, a do twojego świata nic nie jest dodawane.',
          ],
        ]),
        where: 'W grze jednoosobowej i na każdym serwerze.',
      },
      light: {
        title: 'Zoptymalizowane renderowanie',
        lines: bullets([
          [
            'Z daleka stworzenia, gracze, pojazdy i ptaki są renderowane jako uproszczone obrazy zamiast modeli 3D. Kosztuje to znacznie mniej, więc możesz widzieć ich o wiele więcej.',
          ],
          [
            'Odległe stworzenia nie mają AI, tylko proste animacje: możesz zmniejszyć zasięg symulacji i nadal widzieć stworzenia w oddali.',
          ],
          [
            'Z opcją ',
            { em: 'Docelowe FPS' },
            ', domyślnie wyłączoną, wybierasz liczbę FPS: mod renderuje więcej stworzeń, dopóki gra nadąża, a mniej, gdy zwalnia.',
          ],
          [
            'Im więcej stworzeń renderujesz, tym więcej FPS to kosztuje. Opcja ',
            { em: 'Domyślne' },
            ', od ',
            { em: 'Ziemniak' },
            ' do ',
            { em: 'Ultra' },
            ', ustawia wszystko naraz.',
          ],
          [
            'Uwaga: ',
            { em: 'Maks. stworzeń' },
            ' i ',
            { em: 'Zasięg render. stworzeń' },
            ' ustawione naraz na ',
            { em: 'Bez limitu' },
            ' mogą spowodować awarię gry.',
          ],
        ]),
        where: 'Wszystko działa w twojej grze. Serwer udostępnia tylko pozycje.',
      },
    },
  },

  compare: {
    title: 'Przed / po',
    tabs: 'Sceny',
    shots: {
      valley: { title: 'Dolina', text: 'Owce, krowy i świnie w całej dolinie.' },
      village: {
        title: 'Wioska',
        text: 'Wioska 1500 bloków dalej, z osadnikami i ich żelaznym golemem.',
      },
      pillagers: { title: 'Rozbójnicy', text: 'Patrol rozbójników, 250 bloków stąd.' },
      ghasts: {
        title: 'Nether',
        text: 'Ghasty nad lawą, poza zasięgiem renderowania.',
      },
      endermen: { title: 'End', text: 'Endermany na wyspie Endu.' },
      'offline-players': {
        title: 'Gracze offline',
        text: 'Obóz, którego gracze się wylogowali: nadal widać ich tam, gdzie skończyli grę.',
      },
      birds: { title: 'Ptaki', text: 'Stada ptaków na niebie.' },
      shaders: {
        title: 'Shadery',
        text: 'Zwierzęta na dalekich wzgórzach, z paczką shaderów. Zasięg renderowania i symulacji: 12.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Krowy i konie na dalekich równinach, bez shaderów. Zasięg renderowania i symulacji: 12.',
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
      'Stworzenia poza twoim zasięgiem renderowania, na blokach renderowanych przez Voxy lub Distant Horizons.',
    'village-1500-blocks': 'Wioska i jej osadnicy, 1500 bloków dalej.',
    'pillager-patrol': 'Zobacz patrol rozbójników, zanim on zobaczy ciebie.',
    'wild-horses-spyglass': 'Dziki koń, znaleziony przez lunetę 345 bloków dalej.',
    'distance-is-yours':
      'Ty wybierasz zasięg renderowania stworzeń: 3000 bloków, więcej albo bez limitu.',
    'nether-ghasts': 'Ghasty w Netherze, poza zasięgiem renderowania.',
    'nether-piglins': 'Pigliny po drugiej stronie lawy.',
    'endermen-islands':
      'Endermany na odległych wyspach Endu: to przypuszczenie, a nie ich prawdziwe położenie.',
    'distant-players': 'Twoi znajomi renderowani z dowolnej odległości, jeśli serwer też ma moda.',
    'offline-players':
      'Wylogowani gracze zostają tam, gdzie skończyli grę: chodzą, siadają i śpią.',
    birds: 'Stada ptaków na niebie.',
    'works-with': 'Działa z Voxy, Distant Horizons i paczkami shaderów.',
  },

  servers: {
    eyebrow: 'Gra wieloosobowa',
    title: 'Zainstaluj go na swoim serwerze',
    accent: 'i zobacz graczy z dowolnej odległości.',
    text: 'Umieść ten sam plik na serwerze. Serwer udostępnia wtedy każdego gracza, stworzenia wokół niego i wylogowanych graczy wszystkim, którzy mają moda.',
    cover: 'Napis Living Horizon na tle tłumu głów graczy i stworzeń.',
    matrixTitle: 'Co działa, zależnie od miejsca gry',
    matrixText:
      'W grze jednoosobowej działa wszystko. Na serwerze niektóre funkcje wymagają moda na serwerze.',
    matrixLabel: 'Funkcje według miejsca gry',
    feature: 'Funkcja',
    places: ['Gra jednoosobowa', 'Świat w sieci LAN', 'Serwer z modem', 'Serwer bez moda'],
    rows: {
      mobs: 'Odległe stworzenia',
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
        text: 'Gracze bez moda nadal mogą dołączyć. Mod nic im nie wysyła.',
      },
      tell: {
        title: 'Uprzedź graczy',
        text: 'Serwer udostępnia pozycję każdego gracza tym graczom, którzy mają moda.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Kompatybilność',
    title: 'Działa z',
    accent: 'Voxy, Distant Horizons i innymi.',
    text: 'Widzisz stworzenia i graczy na blokach renderowanych przez poniższe mody, bez żadnej konfiguracji. Bez takiego moda widzisz ich na blokach samej gry, aż do granicy twojego zasięgu renderowania.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'Stworzenia i gracze rysowani na blokach renderowanych przez Distant Horizons. Wersja 2.3 i nowsze.',
      },
      voxy: {
        text: 'Stworzenia i gracze rysowani na blokach renderowanych przez Voxy, także z paczkami shaderów.',
      },
      lodistance: {
        text: 'Stworzenia i gracze rysowani na blokach renderowanych przez Lodistance. Fabric, Minecraft 26.3, z OpenGL i bez shaderów.',
      },
      farView: {
        text: 'Stworzenia rysowane na blokach renderowanych przez Far View. Forge i NeoForge, Minecraft od 1.20.1 do 1.21.4.',
      },
      ecstatic: {
        text: 'Stworzenia rysowane na blokach renderowanych przez Ecstatic. NeoForge, Minecraft 1.21.1, gra jednoosobowa, bez shaderów.',
      },
      bobby: {
        text: 'Stworzenia i gracze na blokach, które przechowuje poza zasięgiem widzenia serwera.',
      },
      iris: { text: 'Paczki shaderów działają, np. Photon i Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Żaden inny mod nie jest potrzebny: zmniejsz zasięg symulacji, a i tak zobaczysz stworzenia i graczy aż do granicy zasięgu renderowania.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'A twoje inne mody?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod na liście: shadery, wydajność, nowe stworzenia. Zobacz, co działa, a czego nikt jeszcze nie przetestował.',
          few: '{n} mody na liście: shadery, wydajność, nowe stworzenia. Zobacz, co działa, a czego nikt jeszcze nie przetestował.',
          many: '{n} modów na liście: shadery, wydajność, nowe stworzenia. Zobacz, co działa, a czego nikt jeszcze nie przetestował.',
          other:
            '{n} moda na liście: shadery, wydajność, nowe stworzenia. Zobacz, co działa, a czego nikt jeszcze nie przetestował.',
        }),
      link: 'Zobacz kompatybilne mody',
    },
    request: {
      title: 'Chcesz, by kolejny taki mod był obsługiwany?',
      text: 'Napisz nam, jaki to mod i na jakiej wersji gry grasz, w gotowym do wypełnienia zgłoszeniu na GitHubie.',
      link: 'Poproś o to',
    },
    matrixTitle: 'Wersje gry i loadery',
    matrixText: 'Jeden jar na wersję gry i loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Sprawdziłeś któryś? Zgłoś to',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} plik, dla Minecrafta ${range}.`,
        few: `{n} pliki, dla Minecrafta ${range}.`,
        many: `{n} plików, dla Minecrafta ${range}.`,
        other: `{n} pliku, dla Minecrafta ${range}.`,
      }),
    keyUntested: 'Uruchamia się, potrzebni testerzy',
    table: 'Tabela kompatybilności',
    untested: 'Gra się z nim uruchamia, ale nikt jeszcze nie dał nam znać, czy działa w świecie',
    noBuild: 'Brak pliku dla tej wersji',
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
    title: 'Mod jest w fazie beta:',
    accent: 'pomóż go testować.',
    test: {
      title: 'Przetestuj u siebie',
      text: 'Daj znać, jak działa z twoją wersją gry, loaderem i modami, dobrze czy źle: każde zgłoszenie pomaga.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} plik wciąż czeka na pierwszego testera',
          few: '{n} pliki wciąż czekają na pierwszego testera',
          many: '{n} plików wciąż czeka na pierwszego testera',
          other: '{n} pliku wciąż czeka na pierwszego testera',
        }),
      report: 'Wyślij zgłoszenie',
      /** The link to the testing page. */
      builds: 'Pobierz wersję testową',
    },
    code: {
      title: 'Współtwórz',
      text: 'Wysyłaj swój kod, poprawki i tłumaczenia jako pull requesty na GitHubie. AI jest mile widziane, o ile przeczytasz, zrozumiesz i przetestujesz to, co napisze.',
      guide: 'Przewodnik dla współtwórców',
    },
    discord: {
      title: 'Dołącz do Discorda',
      text: 'Zadaj pytanie, poproś o pomoc i śledź nowości.',
      join: 'Dołącz do Discorda',
    },
  },

  changelog: {
    eyebrow: 'Najnowsze zmiany',
    title: 'Zobacz, co się zmieniło',
    accent: 'w każdej wersji.',
    text: 'Lista zmian moda, taka jak na GitHubie.',
    textEnglish: 'Lista zmian moda, taka jak na GitHubie, po angielsku.',
    latest: 'Najnowsza',
    release: 'Strona wydania',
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
    title: 'Pytania,',
    accent: 'które gracze zadają najczęściej.',
    text: 'Masz inne pytanie? Zadaj je na Discordzie.',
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
            'Tylko efekt wizualny: odległe stworzenia nie mają AI i nie da się ich uderzyć. Farmy stworzeń, ich pojawianie się i limit się nie zmieniają.',
          ],
        ],
      },
      real: {
        q: 'Czy odległe stworzenia są prawdziwe, czy rozmieszczone losowo?',
        a: [
          [
            'To prawdziwe stworzenia, tam, gdzie twoja gra lub serwer ostatnio je widziały. Takie, które od tego czasu zginęło lub zniknęło, może być nadal widoczne, dopóki się do niego nie zbliżysz. Na ziemiach, których nikt jeszcze nie zbadał, stworzenia są zgadnięte z ziarna: gdy tam dotrzesz, mogą być inne albo może ich nie być.',
          ],
        ],
      },
      simulation: {
        q: 'Czym to się różni od większego zasięgu symulacji lub odległości renderowania bytów?',
        a: [
          [
            'Przy większym zasięgu symulacji serwer symuluje więcej prawdziwych stworzeń, co mocno go obciąża, a i tak wysyła je tylko do pewnej odległości. Living Horizon nie symuluje żadnych prawdziwych stworzeń: renderuje kopie z prostymi animacjami, a z daleka jako uproszczone obrazy (',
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
            '. Gracze, łódki i pojazdy: domyślnie 4000 bloków, co mogą zmienić ',
            { em: 'Zasięg render. graczy' },
            ' i ',
            { em: 'Zasięg render. bytów' },
            '. Stworzenie pojawia się dopiero wtedy, gdy twoja gra lub serwer je zobaczy, albo jako zgadnięte na ziemiach, których nikt jeszcze nie zbadał.',
          ],
        ],
      },
      mods: {
        q: 'Czy działa z moim modem?',
        a: [
          [
            'Najpewniej tak. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris i paczki shaderów z nim działają (zobacz ',
            { link: 'compatibilitySection', text: 'Kompatybilność' },
            '). Living Horizon dodaje tylko swoje odległe stworzenia, graczy i ptaki: nie zmienia tego, jak inne mody pokazują świat. Mody jeszcze nieprzetestowane są na GitHubie oznaczone etykietą ',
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
            'Tak, chyba że ich mod tworzy je w sposób zbyt odmienny od Minecrafta. Jeśli któreś się nie pojawia, poproś o obsługę jego moda w ',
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
            'Nie. Bez nich widzisz odległe stworzenia i graczy na blokach samej gry, aż do granicy twojego zasięgu renderowania. Z jednym z nich widzisz ich także na blokach, które renderuje.',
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
            'Nie: prawie wszystko działa w grze jednoosobowej, a z modem możesz dołączyć do każdego serwera. Ale aby inni gracze byli widoczni z daleka, serwer też musi mieć moda. Udostępnia wtedy także więcej stworzeń i wylogowanych graczy. Zobacz ',
            { link: 'serversSection', text: 'Gra wieloosobowa' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Czy działa na serwerach Paper lub Spigot?',
        a: [
          [
            'Możesz na nich grać z modem, jak na każdym serwerze bez niego. Ale samego moda można zainstalować tylko na serwerach Fabric, Quilt, NeoForge i Forge, więc serwer Paper lub Spigot niczego nie udostępnia. Plugin dla Paper jest omawiany w ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Nie widzę odległych stworzeń ani graczy. Dlaczego?',
        a: [
          {
            list: [
              [
                'Aby odlegli gracze byli widoczni, serwer też musi mieć moda. Właściciel serwera może też ograniczyć, kto jest udostępniany (zobacz ',
                { link: 'serverSettings', text: 'ustawienia serwera' },
                ').',
              ],
              [
                'Na serwerze bez moda widzisz tylko stworzenia, które już spotkałeś. Z Voxy lub Distant Horizons widzisz też zgadnięte.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Czy można nim oszukiwać? Czy jest dozwolony na serwerach?',
        a: [
          [
            'Pokazuje innych graczy tylko tam, gdzie pozwala na to serwer. Odlegli gracze są widoczni tylko na serwerze z modem, a jego właściciel wybiera, co udostępnia: jak daleko, czy tylko członkom drużyny oraz którzy gracze i które wymiary pozostają ukryte. ',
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
      before: 'Jest za darmo. Wybierz swoją wersję gry i loader, a potem umieść plik w folderze',
      after: 'swojej gry.',
    },
    latest: 'Najnowsze wydanie',
    version: 'Wersja Minecrafta',
    loader: 'Loader',
    needs: { before: '· wymaga', after: '' },
    untested:
      'Gra uruchamia się z tym plikiem, ale nikt jeszcze nie dał nam znać, czy działa w świecie',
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
    title: 'Modpacki',
    accent: 'z Living Horizon.',
    text: 'Zrobiłeś własny? Pojawi się tutaj sam.',
    by: (authors: string) => `autor: ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Pobierz z ${platform}`,
    none: 'Żaden modpack nie zawiera jeszcze Living Horizon. Twój może być pierwszy.',
    loading: 'Wczytywanie modpacków…',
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
    title: 'Czy działa',
    accent: 'z twoimi modami?',
    text: 'Zobacz, które mody działają, które mają znany problem, a których nikt jeszcze nie przetestował. Lista rośnie z każdym testem. Notatki są po angielsku.',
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
      link: 'Napisz nam o modzie',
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
    text: 'Wersje testowe pojawiają się, gdy tylko zmiana jest gotowa, na każdą wersję gry i każdy loader. Powiedz nam, co znajdziesz: od twoich zgłoszeń zależy, kiedy wersja zostanie wydana.',
    latest: 'Najnowsza wersja testowa',
    badge: 'Wersja testowa',
    warning:
      'Ta wersja nie jest skończona: może coś zepsuć. Zrób kopię zapasową swoich światów, zanim ją wypróbujesz.',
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
    title: 'Wesprzyj',
    accent: 'Living Horizon.',
    text: 'Mod jest darmowy i powstaje w wolnym czasie. Możesz pomóc darowizną albo za darmo na sposoby poniżej.',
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
      link: 'Wyślij zgłoszenie',
    },
    contribute: {
      title: 'Tłumacz lub współtwórz',
      text: 'Wysyłaj swój kod, poprawki i tłumaczenia jako pull requesty na GitHubie.',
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
    tagline:
      'Nieograniczony zasięg renderowania stworzeń. Mod do Minecraft Java Edition, do twojej gry i na twój serwer.',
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
