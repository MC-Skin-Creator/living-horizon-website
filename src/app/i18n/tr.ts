import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/tr.json';

const p = plural('tr');

export const tr: Messages = {
  meta: {
    title: 'Living Horizon – Minecraft için sınırsız canlı görüş mesafesi',
    description:
      'Living Horizon, canlılar için sınırsız görüş mesafesi sunan bir Minecraft modudur: tüm canlılar ve tüm oyuncular görüş ve simülasyon mesafenizin dışında, her uzaklıkta, optimize edilmiş şekilde çizilir. Voxy ve Distant Horizons ile, tek oyunculuda ve sunucularda çalışır. Fabric, Quilt, NeoForge ve Forge için. Şu anda beta aşamasında.',
  },

  language: {
    label: 'Dil',
  },

  common: {
    download: 'İndir',
    becomeTester: 'Testçi olun',
    needsTesters: 'Testçi aranıyor',
    tested: 'Test edildi',
    seenWorking: 'Bir dünyada çalışırken görüldü',
    new: 'Yeni',
    beta: 'Beta',
    changelog: 'Değişiklikler',
    logo: (name: string) => `${name} logosu`,
  },

  nav: {
    label: 'Ana menü',
    tag: 'beta',
    menu: 'Menü',
    features: 'Özellikler',
    mods: 'Modlar',
    modpacks: 'Mod paketleri',
    faq: 'SSS',
    /** The links to the testing and support pages. */
    testing: 'Test',
    support: 'Destek',
    download: (version: string) => `v${version} İndir`,
  },

  pages: {
    download: {
      title: 'İndir',
      description:
        'Living Horizon’ı Fabric, Quilt, NeoForge veya Forge için indir: Minecraft sürümünü seç ve dosyayı al.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Minecraft modu Living Horizon ile yaratıkları ve oyuncuları, simülasyon mesafenin ötesinde, Voxy’nin çizdiği bloklarda gör.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Minecraft modu Living Horizon ile yaratıkları ve oyuncuları, simülasyon mesafenin ötesinde, Distant Horizons’ın çizdiği bloklarda gör.',
    },
    mods: {
      title: 'Uyumlu modlar',
      description:
        'Living Horizon ile çalışan, bilinen bir sorunu olan ve henüz kimsenin test etmediği Minecraft modları: uzak bloklar, gölgelendiriciler, performans ve yeni canlılar.',
    },
    modpacks: {
      title: 'Mod paketleri',
      description:
        'Living Horizon içeren Minecraft mod paketleri, CurseForge ve Modrinth indirme bağlantılarıyla.',
    },
    changelog: {
      title: 'Değişiklikler',
      description: "Living Horizon'ın her sürümü ve neyin değiştiği.",
    },
    testing: {
      title: 'Test sürümleri',
      description:
        "Living Horizon'ın test sürümleri: çıkmadan önce bir sonraki sürüm ve başka bir modun desteği gibi tek bir değişiklik ekleyen sürümler.",
    },
    support: {
      title: 'Projeyi destekleyin',
      description:
        "Living Horizon'a yardım etmenin yolları: bağış yapın, GitHub'da yıldız verin, kendi sisteminizde test edin, katkıda bulunun ya da ondan bahsedin.",
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Farfield’in çizdiği bloklarda yaratıklar ve oyuncular, gölgelendiriciler olmadan.',
    platform: {
      title: (n: string) => `${n} üzerinden indir`,
      text: (n: string) =>
        `Living Horizon ${n} üzerinde. Minecraft sürümünü ve yükleyicini orada seç.`,
    },
    mods: {
      voxy: {
        eyebrow: 'Mod uyumluluğu',
        title: 'Yaratıklar ve oyuncular',
        accent: 'Voxy bloklarının üzerinde.',
        text: 'Living Horizon, yaratıkları ve oyuncuları simülasyon mesafenin ötesinde, Voxy’nin çizdiği bloklarda gösterir.',
        lines: [
          'Gölgelendirici paketleri dahil.',
          'Tek oyunculu modda ve sunucularda çalışır.',
          'Modu olmayan bir sunucuda Voxy, oyununun tahmini yaratıkları göstermesini sağlar. Oraya vardığında farklı olabilir veya bulunmayabilirler.',
          'Ne kadar çok yaratık gösterirsen o kadar çok FPS harcanır.',
          'Voxy isteğe bağlıdır: Living Horizon onsuz da çalışır.',
        ],
      },
      distantHorizons: {
        eyebrow: 'Mod uyumluluğu',
        title: 'Yaratıklar ve oyuncular',
        accent: 'Distant Horizons bloklarının üzerinde.',
        text: 'Living Horizon, yaratıkları ve oyuncuları simülasyon mesafenin ötesinde, Distant Horizons’ın çizdiği bloklarda gösterir.',
        lines: [
          'Distant Horizons 2.3 ve sonrası.',
          'Tek oyunculu modda ve sunucularda çalışır.',
          'Modu olmayan bir sunucuda Distant Horizons, oyununun tahmini yaratıkları göstermesini sağlar. Oraya vardığında farklı olabilir veya bulunmayabilirler.',
          'Ne kadar çok yaratık gösterirsen o kadar çok FPS harcanır.',
          'Distant Horizons isteğe bağlıdır: Living Horizon onsuz da çalışır.',
        ],
      },
    },
  },

  hero: {
    scene:
      'Çizim: alacakaranlıkta tepeler; uzakta köylüler, hayvanlar, biniciler ve diğer oyuncular, gökyüzünde kazlar.',
    news: 'Artık Lodistance, Far View ve Ecstatic ile çalışır',
    tagline: 'Canlılar için sınırsız',
    taglineAccent: 'görüş mesafesi.',
    lede: 'Artık tüm canlılar ve tüm oyuncular görüş ve simülasyon mesafenizin dışında, her uzaklıkta, optimize edilmiş şekilde çizilebilir.',
    works: { before: '', after: ' ile çalışır;', more: 'o modun çizdiği blokların üzerinde de.' },
    facts: 'Bir bakışta proje',
    latest: 'Son sürüm',
    updated: 'Güncelleme',
    downloads: 'İndirmeler',
    minecraft: 'Minecraft',
    loaders: 'Yükleyiciler',
    whatsNew: 'Yenilikler',
    platforms: 'Şuralarda mevcut',
  },

  concept: {
    eyebrow: 'Ne yapar',
    title: 'Varlık görüş mesafesi sınırını aşın.',
    accent: 'Canlılar ve oyuncular, istediğiniz kadar uzakta.',
    text: 'Living Horizon, varlıkları oyunun simülasyon mesafesinin ötesinde, optimize edilmiş şekilde çizer.',
    note: {
      mark: 'Dikkat, bu fazladan simülasyon değildir.',
      text: 'Uzaktaki canlılar gerçeklerinin kopyasıdır: yapay zekâları yoktur, animasyonları basittir ve uzakta basit resimler olarak çizilirler.',
    },
    diagram:
      'Şema: Living Horizon olmadan canlıları yalnızca simülasyon mesafeniz içinde görürsünüz ve uzak arazi boştur. Onunla canlıları, oyuncuları ve kuşları tüm uzak arazide görürsünüz.',
    you: 'Siz',
    simulationDistance: 'Simülasyon mesafesi',
    farTerrain: 'Uzak arazi ·',
    without: { before: 'Living Horizon', mark: 'olmadan', after: '' },
    with: { before: 'Living Horizon', mark: 'ile', after: '' },
    empty: 'boş',
  },

  features: {
    eyebrow: 'Özellikler',
    title: 'Görüş mesafenizin ötesinde',
    accent: 'çizilen varlıklar.',
    text: 'Canlılar, oyuncular ve hatta kuşlar dünyanızda optimize edilmiş şekilde çizilebilir.',
    stats: [
      { value: '∞', label: 'canlı görüş mesafesi: yalnızca bilgisayarınızın gücüne bağlıdır' },
      { value: '6', label: 'desteklenen, Voxy ve Distant Horizons gibi mod' },
      { value: '0', label: 'dünyanızda değişiklik' },
      { value: '14', label: 'dil' },
    ],
    near: 'Yakında: 3B canlı',
    far: 'Uzakta: basit bir resim',
    items: {
      mobs: {
        title: 'Uzaktaki canlılar',
        lines: bullets([
          [
            'Tüm canlılar, diğer modlarınkiler de dahil, simülasyon mesafenizin dışında çizilir. Sınırı yoktur: ne kadar uzağa gidebileceğiniz bilgisayarınızın gücüne bağlıdır.',
            { settings: ['mobMaxDistance'] },
          ],
          [
            'Uzaktaki canlılar sahtedir: gerçeklerinin simüle edilmeyen kopyalarıdır. Her biri, oyununuzun ya da sunucunun gerçeğini en son simüle ettiği ya da yüklediği yerde görünür. Yaklaştığınızda yerini gerçeği alır.',
          ],
          [
            'Voxy, Distant Horizons ve benzeri modların çizdiği blokların üzerinde de çalışır (bkz. ',
            { link: 'compatibilitySection', text: 'Uyumluluk' },
            ').',
          ],
          [
            'Kimsenin keşfetmediği yığınlarda da tohumdan tahmin edilen canlılar vardır. Oraya vardığınızda farklı olabilir ya da orada olmayabilirler.',
          ],
          [
            { strong: 'Yalnızca görsel' },
            ': canlı çiftlikleri, canlıların doğması ve canlı sınırı değişmez. ',
            { link: 'faqSimulated', text: 'Uzaktaki canlılar simüle ediliyor mu?' },
          ],
        ]),
        where: 'Tek oyunculuda ve her sunucuda.',
      },
      players: {
        title: 'Uzaktaki oyuncular',
        lines: bullets([
          ['Oyuncular her uzaklıkta çizilir.'],
          [
            'Neyin paylaşılacağını sunucunun sahibi seçer: ne kadar uzağa kadar, yalnızca takım arkadaşlarıyla mı, hangi oyuncuların ve boyutların gizli kalacağı (bkz. ',
            { link: 'serverSettings', text: 'sunucu ayarları' },
            ').',
          ],
          ['İzleyici modundaki oyuncular ve görünmez oyuncular asla çizilmez.'],
          ['Modu olmayan oyuncular yine de sunucuya katılabilir.'],
        ]),
        where: "LAN'da ve modlu sunucularda.",
      },
      offline: {
        title: 'Çevrim dışı oyuncular',
        lines: bullets([
          [
            'Oyundan çıkan oyuncular dünyanızda kalır ve gerçek oyuncu dönene kadar etrafta gezinir.',
          ],
          ['Çok çeşitli davranışları vardır; onları keşfetmek size kalmış.'],
          [
            { strong: 'Yalnızca görsel' },
            ': yalnızca sizin oyununuzda simüle edilirler ve canlılar onları yok sayar.',
          ],
        ]),
        where: 'Tek oyunculuda ve her sunucuda.',
      },
      birds: {
        title: 'Kuşlar',
        lines: bullets([
          [
            'Gökyüzüne kuşlar ekler: sürüler, kazlar, yırtıcı kuşlar, martılar, ördekler ve geceleri yarasalar.',
          ],
          [
            'Ne kadar uzağa uçacaklarını ve hangilerinin görüneceğini siz seçersiniz.',
            { settings: ['birdMaxDistance'] },
          ],
          [
            { strong: 'Yalnızca görsel' },
            ': onları başka kimse görmez ve dünyanıza hiçbir şey eklenmez.',
          ],
        ]),
        where: 'Tek oyunculuda ve her sunucuda.',
      },
      light: {
        title: 'Optimize çizim',
        lines: bullets([
          [
            'Uzakta canlılar, oyuncular, araçlar ve kuşlar 3B model yerine basit resimler olarak çizilir. Bu çok daha az yorar, böylece çok daha fazlasını görebilirsiniz.',
          ],
          [
            'Uzaktaki canlıların yapay zekâsı yoktur, yalnızca basit animasyonları vardır: simülasyon mesafenizi düşürebilir ve yine de uzaktaki canlıları görebilirsiniz.',
          ],
          [
            'Ne kadar çok canlı çizilirse o kadar çok FPS harcanır. Bir hazır ayar her şeyi tek seferde ayarlar.',
            { settings: ['preset'] },
          ],
        ]),
        where: 'Her şey sizin oyununuzda çalışır. Sunucu yalnızca konumları paylaşır.',
      },
    },
  },

  compare: {
    title: 'Önce / sonra',
    tabs: 'Sahneler',
    shots: {
      valley: { title: 'Vadi', text: 'Bütün vadide koyunlar, inekler ve domuzlar.' },
      village: {
        title: 'Köy',
        text: '1.500 blok uzakta bir köy, köylüleri ve demir golemiyle birlikte.',
      },
      pillagers: { title: 'Yağmacılar', text: '250 blok uzakta bir yağmacı devriyesi.' },
      ghasts: {
        title: 'Nether',
        text: 'Lavın üzerinde, simülasyon mesafesinin dışında ghastlar.',
      },
      endermen: { title: 'End', text: "End'in bir adasında endermanler." },
      'offline-players': {
        title: 'Çevrim dışı oyuncular',
        text: 'Oyuncuları oyundan çıkmış bir kamp: ayrıldıkları yerde görünmeye devam ediyorlar.',
      },
      birds: { title: 'Kuşlar', text: 'Gökyüzünde kuş sürüleri.' },
    },
    shotWithout: (text: string) => `Living Horizon olmadan oyun içi ekran görüntüsü. ${text}`,
    shotWith: (text: string) => `Living Horizon ile oyun içi ekran görüntüsü. ${text}`,
    badgeWithout: 'Mod olmadan',
    badgeWith: 'Living Horizon ile',
    slider: 'Görünümü Living Horizon olmadan ve onunla karşılaştırmak için kaydırın',
  },

  clips: {
    'distance-comes-alive':
      "Simülasyon mesafenizin ötesindeki canlılar, Voxy ya da Distant Horizons'ın çizdiği blokların üzerinde.",
    'village-1500-blocks': '1.500 blok uzakta bir köy ve köylüleri.',
    'pillager-patrol': 'Bir yağmacı devriyesini, o sizi görmeden görün.',
    'wild-horses-spyglass': 'Dürbünle 345 blok uzakta bulunan yabani bir at.',
    'distance-is-yours':
      'Canlıların görüş mesafesini siz seçersiniz: 3.000 blok, daha fazlası ya da sınırsız.',
    'nether-ghasts': "Nether'da, simülasyon mesafesinin dışında ghastlar.",
    'nether-piglins': 'Lavın öte yanındaki piglinler.',
    'endermen-islands': "End'in uzak adalarında endermanler: gerçek yerleri değil, bir tahmin.",
    'distant-players': 'Sunucuda da mod varsa arkadaşlarınız her uzaklıkta çizilir.',
    'offline-players':
      'Oyundan çıkan oyuncular ayrıldıkları yerde kalır: yürür, oturur ve uyurlar.',
    birds: 'Gökyüzünde kuş sürüleri.',
    'works-with': 'Voxy, Distant Horizons ve gölgelendirici paketleriyle çalışır.',
  },

  servers: {
    eyebrow: 'Çok oyunculu',
    title: 'Sunucunuza kurun,',
    accent: 'oyuncuları her mesafeden görün.',
    text: 'Aynı dosyayı sunucuya koyun. Sunucu o zaman her oyuncuyu, çevrelerindeki canlıları ve çevrim dışı oyuncuları modu olan herkesle paylaşır.',
    cover: 'Oyuncu ve canlı kafalarından oluşan bir kalabalığın önünde Living Horizon başlığı.',
    matrixTitle: 'Nerede oynadığınıza göre neler çalışır',
    matrixText:
      'Tek oyunculuda her şey çalışır. Bir sunucuda bazı özellikler için sunucuda da mod gerekir.',
    matrixLabel: 'Oynanan yere göre özellikler',
    feature: 'Özellik',
    places: ['Tek oyunculu', 'LAN dünyası', 'Modlu sunucu', 'Modsuz sunucu'],
    rows: {
      mobs: 'Uzaktaki canlılar',
      players: 'Her mesafede oyuncular',
      offline: 'Oyundan çıkan oyuncular',
      unexplored: 'Tohumdan tahmin edilen canlılar',
      birds: 'Kuşlar',
    },
    cells: {
      mobsMet: 'Yalnızca karşılaştığınız canlılar',
      offlineEven: 'Siz katılmadan önce ayrılanlar bile',
      offlineSeen: 'Yalnızca ayrılırken gördükleriniz',
    },
    yes: 'Evet',
    no: 'Hayır',
    noOthers: 'Başka oyuncu yok',
    notApplicable: 'Geçerli değil',
    notes: {
      install: {
        title: 'Jar dosyasını sunucunun mods klasörüne atın',
        text: "Oyununuz için olanla aynı dosya; Fabric ve Quilt'te ayrıca Fabric API. Ayarlanacak bir şey yok.",
      },
      lan: {
        title: 'LAN: kurulacak bir şey yok',
        text: "LAN'a açılmış bir dünya her şeyi ev sahibinin oyunu üzerinden paylaşır.",
      },
      join: {
        title: 'Herkes katılabilir',
        text: 'Modu olmayan oyuncular yine de katılabilir. Mod onlara hiçbir şey göndermez.',
      },
      tell: {
        title: 'Oyuncularınıza haber verin',
        text: 'Sunucu her oyuncunun konumunu, modu olan oyuncularla paylaşır.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Uyumluluk',
    title: 'Voxy, Distant Horizons ve daha fazlasıyla',
    accent: 'çalışır.',
    text: 'Canlıları ve oyuncuları aşağıdaki modların çizdiği blokların üzerinde görürsünüz; ayarlanacak bir şey yok. Bu modlardan hiçbiri yoksa onları oyunun kendi bloklarının üzerinde, görüş mesafenize kadar görürsünüz.',
    cards: {
      dh: {
        text: 'Canlılar ve oyuncular, Distant Horizons modunun çizdiği blokların üzerinde. 2.3 sürümü ve sonrası.',
      },
      voxy: {
        text: 'Canlılar ve oyuncular, Voxy modunun çizdiği blokların üzerinde, gölgelendirici paketleriyle de.',
      },
      lodistance: {
        text: 'Canlılar ve oyuncular, Lodistance modunun çizdiği blokların üzerinde. Fabric, Minecraft 26.3; OpenGL ile ve gölgelendiriciler olmadan.',
      },
      farView: {
        text: 'Canlılar, Far View modunun çizdiği blokların üzerinde. Forge ve NeoForge, Minecraft 1.20.1 ile 1.21.4 arası.',
      },
      ecstatic: {
        text: 'Canlılar, Ecstatic modunun çizdiği blokların üzerinde. NeoForge, Minecraft 1.21.1, tek oyunculu, gölgelendiriciler olmadan.',
      },
      bobby: {
        text: 'Canlılar ve oyuncular, onun sunucunun görüş mesafesinin ötesinde sakladığı blokların üzerinde.',
      },
      iris: { text: 'Photon ve Complementary Unbound gibi gölgelendirici paketleri çalışır.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Başka bir mod gerekmez: simülasyon mesafenizi düşürün, canlıları ve oyuncuları yine de görüş mesafenize kadar görün.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Peki diğer modlarınız?',
      text: (n: number) =>
        p(n, {
          other:
            'Listede {n} mod: gölgelendiriciler, performans, yeni canlılar. Neyin çalıştığını ve neyi henüz kimsenin test etmediğini görün.',
        }),
      link: 'Uyumlu modları görün',
    },
    request: {
      title: 'Bu tür başka bir modun desteklenmesini mi istiyorsunuz?',
      text: "Hangi mod olduğunu ve hangi oyun sürümünde oynadığınızı, GitHub'da doldurulmaya hazır bir sorun kaydıyla bize söyleyin.",
      link: 'Talep edin',
    },
    matrixTitle: 'Minecraft sürümleri ve yükleyiciler',
    matrixText: 'Her oyun sürümü ve yükleyici için bir jar.',
    report: 'Birini denediniz mi? Bildirin',
    builds: (builds: number, range: string) =>
      p(builds, { other: `Minecraft ${range} için {n} dosya.` }),
    keyUntested: 'Açılıyor, testçi gerekli',
    table: 'Uyumluluk tablosu',
    untested:
      'Oyun bu dosyayla açılıyor, ama bir dünyada çalışıp çalışmadığını henüz kimse bize söylemedi',
    noBuild: 'Bu sürüm için dosya yok',
    notAvailable: 'Mevcut değil',
    fallback: (range: string) =>
      `Fabric, Quilt, NeoForge (1.20.6 ve sonrası) ve Forge üzerinde Minecraft ${range}.`,
    fullTable: "GitHub'da tam tablo",
    loaders: {
      fabric: 'Fabric API ile. Mod Menu isteğe bağlı.',
      quilt: 'Fabric API (QFAPI) ile.',
      neoforge: 'Minecraft 1.20.6 ve sonrası, başka bir şey gerekmez.',
      forge: 'Başka bir şey gerekmez.',
    },
  },

  help: {
    eyebrow: 'Siz de katılın',
    title: 'Mod beta aşamasında:',
    accent: 'test etmeye yardım edin.',
    test: {
      title: 'Kendi sisteminizde test edin',
      text: 'Oyun sürümünüzde, yükleyicinizde ve modlarınızla nasıl çalıştığını, iyi ya da kötü, bize anlatın: her rapor yardımcı olur.',
      untested: (n: number) => p(n, { other: '{n} dosya hâlâ ilk testçisini bekliyor' }),
      report: 'Rapor gönderin',
      /** The link to the testing page. */
      builds: 'Test sürümünü alın',
    },
    code: {
      title: 'Katkıda bulunun',
      text: "Kodunuzu, düzeltmelerinizi ve çevirilerinizi GitHub'da pull request olarak gönderin. Yapay zekâya açığız; yeter ki yazdığını okuyun, anlayın ve test edin.",
      guide: 'Katkı rehberi',
    },
    discord: {
      title: "Discord'a katılın",
      text: 'Soru sorun, yardım isteyin ve yenilikleri takip edin.',
      join: "Discord'a katılın",
    },
  },

  changelog: {
    eyebrow: 'Son güncellemeler',
    title: 'Her sürümde',
    accent: 'nelerin değiştiğini görün.',
    text: "Modun değişiklik günlüğü, GitHub'daki hâliyle.",
    textEnglish: "Modun değişiklik günlüğü, GitHub'daki hâliyle, İngilizce olarak.",
    latest: 'Son',
    release: 'Sürüm sayfası',
    sides: { server: 'Sunucu', client: 'İstemci' },
    kinds: {
      added: 'Eklenenler',
      changed: 'Değişiklikler',
      fixed: 'Düzeltmeler',
      compat: 'Uyumluluk',
    },
    more: (n: number) => p(n, { other: '{n} değişiklik daha göster' }),
    failed: "Değişiklik günlüğü şu anda yüklenemedi. GitHub'da her zaman bulabilirsiniz.",
    full: "Tüm değişiklik günlüğünü GitHub'da görün",
    releases: 'Tüm sürümler',
    /** The link to the changelog page, on the home page. */
    every: 'Tüm sürümleri görün',
  },

  faq: {
    eyebrow: 'Sık sorulan sorular',
    title: 'Oyuncuların',
    accent: 'en çok sorduğu sorular.',
    text: "Başka bir sorunuz mu var? Discord'da sorun.",
    groups: {
      how: 'Nasıl çalışır',
      compatibility: 'Uyumluluk',
      performance: 'Performans ve ayarlar',
      multiplayer: 'Çok oyunculu',
      downloads: 'İndirmeler ve lisans',
      ai: 'Yapay zekâ',
    },
    questions: questions({
      simulated: {
        q: 'Uzaktaki canlılar simüle ediliyor mu?',
        a: [
          [
            'Hayır, bu bilerek böyle: modu optimize yapan da budur. Minecraft belirli bir mesafeden, yani simülasyon mesafesinden sonra varlıkları simüle etmeyi bırakır. Living Horizon bu mesafenin ötesine geçer ama simüle etmez: orada olabilecekleri taklit eden canlı kopyaları çizer.',
          ],
          [
            'Mod, simülasyon mesafenizi değiştirmez. Canlı çiftlikleri, canlıların doğması ve canlı sınırı da değişmez.',
          ],
        ],
      },
      visual: {
        q: 'Yalnızca görsel mi? Canlı çiftliklerini bozar mı?',
        a: [
          [
            { strong: 'Yalnızca görsel' },
            ': uzaktaki canlıların yapay zekâsı yoktur ve onlara vuramazsınız. Canlı çiftlikleri, canlıların doğması ve canlı sınırı değişmez.',
          ],
        ],
      },
      real: {
        q: 'Uzaktaki canlılar gerçek mi, yoksa rastgele mi yerleştiriliyor?',
        a: [
          [
            'Gerçek canlıların kopyalarıdır; oyununuzun ya da sunucunun onları en son simüle ettiği ya da yüklediği yerdedirler. O zamandan beri ölen ya da kaybolan bir canlı, siz yanına gelene kadar görünmeye devam edebilir. Kimsenin keşfetmediği topraklarda canlılar tohumdan tahmin edilir: oraya vardığınızda farklı olabilir ya da orada olmayabilirler.',
          ],
        ],
      },
      simulation: {
        q: 'Simülasyon ya da varlık mesafesini artırmaktan farkı ne?',
        a: [
          [
            'Daha yüksek bir simülasyon mesafesinde sunucu daha fazla gerçek canlı çalıştırır; bu onu çok yorar ve sunucu onları yine de ancak belli bir mesafeye kadar gönderir. Living Horizon hiçbir gerçek canlı çalıştırmaz: basit animasyonlu, uzakta ise basit resim olan kopyalar çizer.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: 'Canlıları ve oyuncuları ne kadar uzağa kadar gösterir?',
        a: [
          [
            'İstediğiniz kadar uzağa. Sınırı yoktur; bilgisayarınızın gücüne bağlıdır.',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            'Bir canlı ancak oyununuz ya da sunucu onu simüle ettikten ya da yükledikten sonra veya kimsenin keşfetmediği topraklarda bir tahmin olarak görünür.',
          ],
        ],
      },
      mods: {
        q: 'Kullandığım modla çalışır mı?',
        a: [
          [
            'Büyük olasılıkla evet. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris ve gölgelendirici paketleri onunla çalışır (bkz. ',
            { link: 'compatibilitySection', text: 'Uyumluluk' },
            "). Living Horizon yalnızca kendi uzak canlılarını, oyuncularını ve kuşlarını ekler: diğer modların dünyayı nasıl gösterdiğini değiştirmez. Henüz test edilmemiş modlar GitHub'da ",
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' etiketi altında listelenir. Bir şey bozulursa, modun adı ve sürümüyle bir ',
            { link: 'issues', text: 'sorun kaydı' },
            ' açın.',
          ],
        ],
      },
      modMobs: {
        q: 'Diğer modların canlıları uzaktan görünür mü?',
        a: [
          [
            "Evet, modları onları Minecraft'tan çok farklı bir şekilde yapmadığı sürece. Biri görünmüyorsa, modu için bir ",
            { link: 'issues', text: 'sorun kaydında' },
            ' ya da ',
            { link: 'discord', text: 'Discord' },
            "'da destek isteyin.",
          ],
        ],
      },
      farTerrain: {
        q: 'Voxy, Distant Horizons, Lodistance ya da Ecstatic gerekli mi?',
        a: [
          [
            'Hayır. Onlar olmadan, uzaktaki canlıları ve oyuncuları oyunun kendi bloklarının üzerinde, görüş mesafenize kadar görürsünüz. Biri yüklüyse, onları onun çizdiği blokların üzerinde de görürsünüz.',
          ],
        ],
      },
      frameRate: {
        q: "FPS'imi düşürür mü?",
        a: [
          [
            'Biraz: daha fazla canlı çizmek kare kaybettirir. Oyununuz yavaşlarsa basit resimleri açık tutun ve daha düşük bir hazır ayar seçin.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            'Bu iki ayar aynı anda sınırsız olursa oyun çökebilir.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: 'Neyin gösterileceğini seçebilir miyim?',
        a: [
          [
            'Evet. Her parça açılıp kapatılabilir.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['Canlıları tek tek de seçebilirsiniz.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: 'Dünyamı değiştirir mi, yığın yükler mi?',
        a: [
          [
            'Hayır. Dünyanızda hiçbir şeyi değiştirmez ve hiçbir yığın yüklemez. Hatırladıklarını kendi dosyalarında saklar: ',
            { code: 'config' },
            ' klasöründe ve sunucunun paylaştıkları için dünya klasöründeki ',
            { code: 'livinghorizon-positions.dat' },
            ' dosyasında. Modu kaldırmak dünyanızı olduğu gibi bırakır.',
          ],
          ['Sunucuda mod, konumları yalnızca modu olan oyunculara gönderir.'],
        ],
      },
      server: {
        q: 'Sunucuda da mod olması gerekir mi?',
        a: [
          [
            'Hayır: tek oyunculuda neredeyse her şey çalışır ve modla herhangi bir sunucuya katılabilirsiniz. Ama diğer oyuncuları uzaktan görmek için sunucuda da mod gerekir. Sunucu o zaman daha fazla canlıyı ve oyundan çıkan oyuncuları da paylaşır. ',
            { link: 'serversSection', text: 'Çok oyunculu' },
            ' bölümüne bakın.',
          ],
        ],
      },
      paper: {
        q: 'Paper ya da Spigot sunucularında çalışır mı?',
        a: [
          [
            'Modsuz herhangi bir sunucuda olduğu gibi, bu sunucularda da modla oynayabilirsiniz. Ama modun kendisi yalnızca Fabric, Quilt, NeoForge ve Forge sunucularına kurulur, bu yüzden bir Paper ya da Spigot sunucusu hiçbir şey paylaşmaz. Paper için bir eklenti ',
            { link: 'paperPlugin', text: '#156' },
            "'da tartışılıyor.",
          ],
        ],
      },
      nothing: {
        q: 'Uzakta hiç canlı ya da oyuncu görmüyorum. Neden?',
        a: [
          {
            list: [
              [
                'Uzaktaki oyuncuları görmek için sunucuda da mod gerekir. Sunucunun sahibi kimlerin paylaşılacağını da sınırlayabilir (bkz. ',
                { link: 'serverSettings', text: 'sunucu ayarları' },
                ').',
              ],
              [
                'Modsuz bir sunucuda yalnızca karşılaştığınız canlıları görürsünüz. Voxy ya da Distant Horizons ile tahmini canlıları da görürsünüz.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Hile yapmak için kullanılabilir mi? Sunucularda izin veriliyor mu?',
        a: [
          [
            'Diğer oyuncuları yalnızca sunucunun izin verdiği yerde gösterir. Uzaktaki oyuncular yalnızca modu olan bir sunucuda görünür ve neyin paylaşılacağını sunucunun sahibi seçer: ne kadar uzağa kadar, yalnızca takım arkadaşlarıyla mı, hangi oyuncuların ve boyutların gizli kalacağı. ',
            { code: '"sharePlayers": false' },
            ' bunu kapatır (bkz. ',
            { link: 'serverSettings', text: 'sunucu ayarları' },
            '). Görünmez oyuncular ve izleyici modundaki oyuncular asla paylaşılmaz. Eğilen oyuncular ise şimdilik paylaşılıyor (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'Diğer sunucularda yalnızca kendi oyununuzun gördüğünü görürsünüz. Mod sunucuya hiçbir şey göndermez. Yine de her sunucunun modlarla ilgili kendi kuralları vardır: yetkililerine sorun.',
          ],
        ],
      },
      bedrock: {
        q: 'Bedrock sürümü var mı?',
        a: [['Hayır. Living Horizon, Minecraft Java Edition için bir moddur.']],
      },
      version: {
        q: 'Oyun sürümüm desteklenmiyor. Desteklenecek mi?',
        a: [
          [
            'Hangi sürümü ve yükleyiciyi oynadığınızı ',
            { link: 'discord', text: 'Discord' },
            "'da söyleyin. Bu, sırada ne olacağını seçmeye yardımcı olur.",
          ],
        ],
      },
      modpack: {
        q: 'Bir mod paketine koyabilir miyim?',
        a: [['Evet. Resmî dosyayı kullanın ve kaynak gösterin.']],
      },
      abandoned: {
        q: 'Proje terk edilirse ne olur?',
        a: [
          [
            "Lisans bunu öngörür. Proje terk edilmiş ilan edildiğinde (deposu arşivlendiğinde ya da README'si bunu söylediğinde), lisansı GPL'ye dönüşür: herkes kaynak göstererek projeyi sürdürebilir. ",
            { link: 'license', text: 'Lisansın' },
            ' 5. bölümüne bakın.',
          ],
        ],
      },
      ai: {
        q: 'Yapay zekâyla mı yapıldı?',
        a: [
          [
            'Evet, bilerek. Living Horizon her şeyden önce benim için bir deneme alanı; yapay zekâ orkestrasyonu becerilerimi burada geliştiriyorum. Yapay zekâ artık yazılım geliştirmenin bir parçası ve bir gün herkes için yerelde çalışacak: buna hazırlanmak gerekiyor, ben de bunu bu projeyle yapmayı seçtim. Bu modu ayrıca, böyle bir mod olmadığı ve ona ihtiyacım olduğu için yaptım.',
          ],
          [
            "Kodun büyük kısmını yapay zekâ yazıyor. Modun nasıl çalışacağına ben karar veriyorum, her değişikliği oyunda test ediyorum ve ters gideni düzeltiyorum. Nasıl çalıştığını biliyorum: impostor'lar, LOD'lar ve hazır animasyonlar gibi teknikleri, mesleğim olan oyun geliştirmede yaygındır. Yapay zekâ olmasaydı bu proje var olamazdı: dört loader'da ve on beş kadar Minecraft sürümünde, birçok başka modla birlikte çalışıyor ve her sürümde uyarlanacak, düzeltilecek çok şey çıkıyor.",
          ],
          [
            'Bu proje bana en çok otomasyonu öğretti: neyin otomatikleştirilebileceğini, projenin nasıl düzenleneceğini, yapay zekânın neyi yapıp neyi yapamadığını. Kurulan her şeyi anlıyorum ve yapısını sürekli sorguluyorum. Yapay zekâdan her şeyi yapmasını istemek işe yaramıyor: işi bilmek ve onu yönlendirmek gerekiyor. Böyle bir proje herkesin yapabileceği bir şey değil, henüz değil. Yine de zamanımı alıyor: testler, okumalar, otomasyonların ne yaptığını anlamak, uzun uzun düşünmek.',
          ],
          [
            "Bunun bazı kişileri soğutabileceğini anlıyorum. Ama eskiden bildiğimiz yazılım geliştirme bitti. Ben de 2017'den itibaren Call of Duty: Black Ops III için mod yapıyordum: modlarım Steam Atölyesi'nde bir milyondan fazla indirildi (bkz. ",
            { link: 'portfolio', text: 'portfolyom' },
            '). Ne yazık ki ilerlemeye ayak uydurmak gerekiyor.',
          ],
        ],
      },
      modrinth: {
        q: "Modrinth'te var mı?",
        a: [
          [
            'Evet, ',
            { link: 'modrinth', text: 'Modrinth sayfasında' },
            '. Modrinth projeyi reddetmişti, şimdi ise geri döndü ama listelenmemiş olarak: Modrinth aramasında çıkmaz, bağlantı gerekir. ',
            { link: 'modrinthRules', text: "Modrinth'in kuralları" },
            ' büyük ölçüde yapay zekâ ile yapılan bir projenin herkese açık olmasına izin vermiyor.',
          ],
          [
            'Aynı dosyalar ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' ve ',
            { link: 'releases', text: 'GitHub sürümler sayfası' },
            "'nda da bulunuyor.",
          ],
          [
            'Listelenmemiş olması güvensiz olduğu anlamına gelmez. Kod ',
            { link: 'github', text: 'GitHub deposunda' },
            ' herkese açıktır, GitHub her sürümü bu koddan herkese açık derleme kayıtlarıyla derler ve modun internete bağlanan kendine ait hiçbir kodu yoktur.',
          ],
        ],
      },
    }),
    ask: "Discord'da sorun",
    copyLink: 'Bağlantıyı kopyala',
    copied: 'Bağlantı kopyalandı',
    issue: 'Sorun kaydı açın',
  },

  download: {
    eyebrow: 'İndir',
    title: 'Hemen edinin:',
    accent: 'Living Horizon',
    text: {
      before: 'Ücretsizdir. Oyun sürümünüzü ve yükleyicinizi seçin, sonra dosyayı',
      after: 'klasörünüze koyun.',
    },
    latest: 'Son sürüm',
    version: 'Minecraft sürümü',
    loader: 'Yükleyici',
    needs: { before: '·', after: 'gerekir' },
    untested:
      'Oyun bu dosyayla açılıyor, ama bir dünyada çalışıp çalışmadığını henüz kimse bize söylemedi',
    jar: "Jar'ı indirin",
    allFiles: "GitHub'daki tüm dosyalar",
    releasePage: 'Sürüm sayfasından edinin',
    sameJar: 'Aynı jar sunucunuza da kurulur',
    pick: "Dosyanızı sürüm sayfasından ya da CurseForge'dan seçin.",
    total: 'İndirmeler, tüm platformlar',
    count: (n: number) => p(n, { other: '{n} indirme' }),
    noCount: 'İndirme sayısı mevcut değil',
    soon: 'Yakında',
    checking: 'Kontrol ediliyor…',
    everyFile: 'her dosya',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { other: '{n} mod paketi' }),
  },

  modpacks: {
    eyebrow: 'Mod paketleri',
    title: 'Living Horizon içeren',
    accent: 'mod paketleri.',
    text: 'Onunla bir paket mi yaptınız? Kendiliğinden burada görünecek.',
    by: (authors: string) => `${authors} tarafından`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `${platform} üzerinden indir`,
    none: 'Henüz hiçbir mod paketi Living Horizon içermiyor. İlki sizinki olabilir.',
    loading: 'Mod paketleri yükleniyor…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, { one: 'Mod paketleri sayfasına gidin', other: 'Tüm {n} mod paketini görün' }),
  },

  mods: {
    eyebrow: 'Uyumluluk',
    title: 'Modlarınızla',
    accent: 'çalışır mı?',
    text: 'Hangi modların çalıştığını, hangilerinin bilinen bir sorunu olduğunu ve hangilerini henüz kimsenin test etmediğini görün. Liste her testle büyür. Notlar İngilizcedir.',
    search: 'Mod arayın',
    filter: 'Duruma göre süzün',
    all: 'Tümü',
    status: { works: 'Çalışıyor', issue: 'Bilinen sorun', untested: 'Henüz test edilmedi' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Gölgelendirici paketleri',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform} sayfası`,
    none: 'Aramanızla eşleşen mod yok.',
    missing: {
      title: 'Listede olmayan bir mod mu var?',
      text: "Living Horizon'ın onunla nasıl çalıştığını, iyi ya da kötü, bize anlatın: her rapor yardımcı olur.",
      link: 'Bir moddan bahsedin',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: "Liste şu anda yüklenemedi. Her zaman GitHub'da.",
    failedLink: "Listeyi GitHub'da görün",
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: 'Test',
    title: 'Bir sonraki sürümü deneyin',
    accent: 'çıkmadan önce.',
    text: 'Test sürümleri bir değişiklik hazır olur olmaz, her oyun sürümü ve her yükleyici için çıkar. Bulduklarınızı bize söyleyin: sürümün ne zaman çıkacağına raporlarınız karar verir.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: 'Bir sonraki sürüm',
      text: 'Bu sürümde, bir sonraki çıkış için hazır olan tüm değişiklikler var.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: 'Her seferinde tek bir değişiklik',
      text: 'Bu sürümlerin her biri, başka bir modun desteği gibi, modda henüz olmayan bir değişiklik ekler.',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `${mods} uyumluluğu`,
    pull: (n: number) => `Pull request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: 'Hâlâ geliştirilen bir sonraki sürüme dayanıyor',
      main: 'Yayımlanmış bir sürüme dayanıyor',
      other: (branch: string) => `${branch} dalına dayanıyor`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `v${version} sürümünden önce yapıldı: o sürümün bazı değişiklikleri eksik olabilir.`,
    latest: 'En son test sürümü',
    badge: 'Test sürümü',
    warning:
      'Bu sürüm henüz tamamlanmadı: bazı şeyleri bozabilir. Denemeden önce dünyalarınızı yedekleyin.',
    notes: 'Neler getiriyor',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: "Doğrudan GitHub'daki sürümden, İngilizce.",
    previous: 'Önceki test sürümleri',
    none: 'Şu anda test sürümü yok. Bir sonraki, yayımlanır yayımlanmaz burada görünür.',
    report: {
      title: 'Bir sorun mu buldunuz?',
      text: 'Oyun sürümünüz, yükleyiciniz, modlarınız ve gördüklerinizle bir sorun kaydı açın.',
      link: 'Sorun kaydı açın',
    },
    discord: {
      title: 'Test edenlere katılın',
      text: "Her test sürümü Discord'da duyurulur; test edenler bulduklarını orada paylaşır.",
      link: "Discord'a katılın",
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Projeyi destekleyin',
    title: "Living Horizon'a",
    accent: 'destek olun.',
    text: 'Mod ücretsizdir ve boş zamanlarda yapılır. Bağışla ya da aşağıdaki yollarla ücretsiz olarak yardım edebilirsiniz.',
    donate: {
      title: 'Bağış yapın',
      text: 'Bağış, moda harcanan zamanı karşılar: yeni özellikler, düzeltmeler ve daha fazla sürüm desteği.',
    },
    others: 'Yardım etmenin diğer yolları',
    star: {
      title: "GitHub'da yıldız verin",
      text: 'Bir yıldız, diğer oyuncuların projeyi bulmasına yardım eder.',
      link: "GitHub'da yıldız verin",
    },
    test: {
      title: 'Kendi sisteminizde test edin',
      text: 'Oyun sürümünüz, yükleyiciniz ve modlarınızla nasıl çalıştığını, iyi ya da kötü, bize anlatın.',
      link: 'Rapor gönderin',
    },
    contribute: {
      title: 'Çevirin ya da katkıda bulunun',
      text: "Kodunuzu, düzeltmelerinizi ve çevirilerinizi GitHub'da pull request olarak gönderin.",
      link: 'Katkı rehberi',
    },
    share: {
      title: 'Ondan bahsedin',
      text: "Ekran görüntülerinizi paylaşın, arkadaşlarınıza anlatın ve sırada ne görmek istediğinizi Discord'da söyleyin.",
      link: "Discord'a katılın",
    },
    thanks: 'Living Horizon ile oynadığınız için teşekkürler.',
  },

  settings,

  footer: {
    tagline:
      'Canlılar için sınırsız görüş mesafesi. Minecraft Java Edition için, oyununuz ve sunucunuz için bir mod.',
    beta: 'Beta: hatalar olabilir, lütfen bize bildirin.',
    project: 'Proje',
    docs: 'Belgeler',
    license: 'Lisans',
    community: 'Topluluk',
    bug: 'Hata bildirin',
    contribute: 'Katkıda bulunun',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Mod paketi listesi:', after: '' },
    official:
      'Resmî bir Minecraft ürünü değildir. Mojang veya Microsoft tarafından onaylanmamıştır ve onlarla ilişkili değildir.',
  },
};
