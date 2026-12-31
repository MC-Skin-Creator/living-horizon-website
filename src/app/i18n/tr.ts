import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('tr');

export const tr: Messages = {
  meta: {
    title: 'Living Horizon – Uzaktaki canlılar ve oyuncular için Minecraft modu',
    description:
      "Living Horizon; canlıları, oyuncuları ve kuşları görüş mesafenizin çok ötesinde, Distant Horizons ve Voxy arazisinde de gösteren bir Minecraft modudur. Tek oyunculuda, LAN'da ve sunucularda. Fabric, Quilt, NeoForge ve Forge için. Şu anda beta aşamasında.",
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
    mods: {
      title: 'Uyumlu modlar',
      description:
        'Living Horizon ile çalışan, bilinen bir sorunu olan ve henüz kimsenin test etmediği Minecraft modları: uzak arazi, gölgelendiriciler, performans ve yeni canlılar.',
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
        "Living Horizon'ın bir sonraki sürümünü çıkmadan önce deneyin: oyun sürümünüz ve yükleyiciniz için en son test sürümünü indirin, neler getirdiğine bakın.",
    },
    support: {
      title: 'Projeyi destekleyin',
      description:
        "Living Horizon'a yardım etmenin yolları: bağış yapın, GitHub'da yıldız verin, kendi sisteminizde test edin, katkıda bulunun ya da ondan bahsedin.",
    },
  },

  hero: {
    scene:
      'Çizim: alacakaranlıkta tepeler; uzakta köylüler, hayvanlar, biniciler ve diğer oyuncular, gökyüzünde kazlar.',
    news: 'Artık Lodistance, Far View ve Ecstatic arazisinde',
    tagline: 'Uzaklara',
    taglineAccent: 'hayat verir.',
    lede: {
      before:
        'Canlıları, kuşları ve diğer oyuncuları uzaktan görün: oyunun kendi arazisinde ya da görüş mesafenizin çok ötesinde,',
      after: " ile gelen uzak arazide. Tek oyunculuda, LAN'da ve sunucularda.",
    },
    facts: 'Bir bakışta proje',
    latest: 'Son sürüm',
    updated: 'Güncelleme',
    downloads: 'İndirmeler',
    minecraft: 'Minecraft',
    loaders: 'Yükleyiciler',
    sourceCode: 'Kaynak kodu',
    whatsNew: 'Yenilikler',
    platforms: 'Şuralarda mevcut',
  },

  concept: {
    eyebrow: 'Ne yapar',
    title: 'Canlıları görüş mesafenizin ötesinde,',
    accent: 'istediğiniz kadar uzakta görün.',
    text: 'Minecraft, canlıları ve oyuncuları birkaç yığın öteden sonra göstermez; uzak arazi modları da daha ötedeki araziyi boş bırakır. Living Horizon onları seçtiğiniz mesafeye kadar, oyununuzu yormayan basit resimler olarak gösterir.',
    diagram:
      'Şema: Living Horizon olmadan canlıları yalnızca görüş mesafeniz içinde görürsünüz ve uzak arazi boştur. Onunla canlıları, oyuncuları ve kuşları ufka kadar tüm uzak arazide görürsünüz.',
    you: 'Siz',
    renderDistance: 'Görüş / Simülasyon Mesafesi',
    farTerrain: 'Uzak arazi ·',
    horizon: 'Ufuk',
    without: { before: 'Living Horizon', mark: 'olmadan', after: '' },
    with: { before: 'Living Horizon', mark: 'ile', after: '' },
    empty: 'boş',
  },

  features: {
    eyebrow: 'Özellikler',
    title: 'Görüş mesafenizin ötesinde',
    accent: 'yaşayan her şey.',
    text: 'Canlılar, oyuncular, çevrim dışı oyuncular ve kuşlar: hepsi sürekli açık bırakabileceğiniz kadar hafif.',
    stats: [
      { value: '512', label: "blok, canlılar için varsayılan; Sınırsız'a kadar" },
      { value: '6', label: 'desteklenen uzak arazi modu' },
      { value: '0', label: 'dünyanızda değişiklik' },
      { value: '14', label: 'dil' },
    ],
    near: 'Yakında: canlının tamamı',
    far: 'Uzakta: basit bir resim',
    items: {
      mobs: {
        title: 'Uzaktaki canlılar',
        lines: bullets([
          [
            'Görüş mesafenizin çok ötesindeki canlıları, diğer modlarınkiler de dahil, görürsünüz: varsayılan olarak 512 blok, ',
            { em: 'Canlı Görüş Mesafesi' },
            ' ile ',
            { em: 'Sınırsız' },
            ' seçeneğine kadar.',
          ],
          [
            'Her biri, oyununuzun ya da sunucunun onu en son gördüğü yerde görünür. Yaklaştığınızda yerini gerçek canlı alır.',
          ],
          [
            'Voxy, Distant Horizons ve diğer uzak arazi modlarının arazisinde yürürler (bkz. ',
            { link: 'compatibilitySection', text: 'Uyumluluk' },
            ').',
          ],
          [
            'Kimsenin keşfetmediği topraklarda da tohumdan tahmin edilen canlılar vardır (',
            { em: 'Tahmini Canlılar' },
            '). Oraya vardığınızda farklı olabilir ya da orada olmayabilirler.',
          ],
          [
            'Yalnızca görseldirler: çiftlikler, canlıların doğması ve canlı sınırı mod yokmuş gibi çalışır.',
          ],
        ]),
        where: 'Her yerde. Modlu bir sunucuda, hiç karşılaşmadığınız canlılar bile.',
      },
      players: {
        title: 'Uzaktaki oyuncular',
        lines: bullets([
          [
            'Diğer oyuncuları uzaktan, görünümleri, teçhizatları ve binekleriyle görürsünüz: varsayılan olarak 4.000 blok, ',
            { em: 'Oyuncu Görüş Mesafesi' },
            ' ile ',
            { em: 'Sınırsız' },
            ' seçeneğine kadar.',
          ],
          ['Onları at sürerken, tekneyle giderken ya da elitrayla süzülürken görürsünüz.'],
          [
            'Neyin paylaşılacağını sunucunun sahibi seçer: ne kadar uzağa kadar, yalnızca takım arkadaşlarıyla mı, hangi oyuncuların ve boyutların gizli kalacağı (bkz. ',
            { link: 'serverSettings', text: 'sunucu ayarları' },
            ').',
          ],
          [
            'İzleyici modundaki oyuncular ve görünmez oyuncular asla gösterilmez. Modu olmayan oyuncular yine de katılabilir.',
          ],
        ]),
        where: 'LAN üzerinde ve modlu sunucularda.',
      },
      offline: {
        title: 'Çevrim dışı oyuncular',
        lines: bullets([
          [
            'Oyundan çıkan oyuncular adları, ',
            { em: '(çevrim dışı)' },
            ' işareti ve en son ne zaman görüldükleriyle birlikte ayrıldıkları yerde kalır.',
          ],
          ['Dolaşır, oturur, balık tutar, yağmurdan korunur ve gece uyurlar.'],
          [
            'Dönüp size bakar, siz eğildiğinizde eğilir ve canavarlar yaklaştığında kalkanlarını kaldırırlar.',
          ],
          [
            'Yalnızca görseldirler: canlılar onları yok sayar, siz de üzerlerine yürüyerek onları yolunuzdan itersiniz.',
          ],
        ]),
        where: 'Her yerde. Modlu bir sunucuda, siz katılmadan önce ayrılanlar bile.',
      },
      birds: {
        title: 'Kuşlar',
        lines: bullets([
          [
            'V şeklinde uçan kazlardan kıyıdaki martılara, arazinin üzerinde her türden kuş uçar. Geceleri yarasalar ortaya çıkar.',
          ],
          [
            'Ağaçlara, çatılara, tarlalara, kumsallara ve göletlere konar, yaklaştığınızda dağılırlar.',
          ],
          ['Onları yalnızca siz görürsünüz: dünyanıza hiçbir şey eklenmez.'],
          ['Hangi türlerin uçacağını ', { em: 'Kuş Türleri...' }, ' içinde seçersiniz.'],
        ]),
        where: 'Her yerde, hiçbir ayar gerekmez.',
      },
      light: {
        title: 'Basit resimler ve performans',
        lines: bullets([
          [
            'Uzakta canlılar, araçlar, oyuncular ve kuşlar basit resimlere dönüşür. Bunları çizmek oyunu çok daha az yorar, böylece çok daha fazlasını görebilirsiniz.',
          ],
          [
            'Etraflarında yürüdükçe resimler akıcı biçimde döner; Photon gibi gölgelendirici paketleri de onları dünyanın geri kalanı gibi aydınlatır.',
          ],
          [
            'Uzaktaki canlıların yapay zekâsı yoktur, yalnızca basit animasyonları vardır: simülasyon mesafenizi düşürebilir ve yine de yaşayan bir dünya görebilirsiniz.',
          ],
          [
            { em: 'Patates' },
            ' ile ',
            { em: 'Ultra' },
            ' arasından seçtiğiniz bir ',
            { em: 'Hazır Ayar' },
            ' her şeyi tek seferde ayarlar. Dikkat: ',
            { em: 'En Fazla Canlı' },
            ' ve ',
            { em: 'Canlı Görüş Mesafesi' },
            ' ikisi birden ',
            { em: 'Sınırsız' },
            ' olursa oyun çökebilir.',
          ],
        ]),
        where: 'Her şey oyununuzda çalışır. Sunucu yalnızca konumları paylaşır.',
      },
    },
  },

  compare: {
    eyebrow: 'Önce / sonra',
    title: 'Aynı manzara,',
    accent: 'mod olmadan ve modla.',
    text: 'Tutamacı sürükleyin: uzaklar solda boş, sağda canlılar, oyuncular ve kuşlarla dolu.',
    tabs: 'Sahneler',
    shots: {
      valley: { title: 'Vadi', text: 'Koyun, inek ve domuz sürüleri vadiyi dolduruyor.' },
      village: {
        title: 'Köy',
        text: '1.500 blok uzakta bir köy, köylüleri ve demir golemiyle birlikte.',
      },
      pillagers: { title: 'Yağmacılar', text: '250 blok uzakta, sırtta bir yağmacı devriyesi.' },
      ghasts: {
        title: 'Nether',
        text: 'Ghastlar lavın üzerinde, görüş mesafenizin çok ötesinde süzülüyor.',
      },
      endermen: { title: 'End', text: "Endermanler End'in bir adasında dolaşıyor." },
      'offline-players': {
        title: 'Çevrim dışı oyuncular',
        text: 'Oyuncuları oyundan çıkmış bir kamp: ayrıldıkları yerde yaşamaya devam ediyorlar.',
      },
      birds: { title: 'Kuşlar', text: 'Kuş sürüleri gökyüzünü boydan boya geçiyor.' },
      shaders: {
        title: 'Gölgelendiriciler',
        text: 'Bir gölgelendirici paketiyle, görüş ve simülasyon mesafesi 12 iken: uzak tepelerde hayvanlar görünüyor.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Gölgelendiriciler olmadan, görüş ve simülasyon mesafesi 12 iken: inek ve at sürüleri uzak ovaları dolduruyor.',
      },
    },
    shotWithout: (text: string) => `Living Horizon olmadan oyun içi ekran görüntüsü. ${text}`,
    shotWith: (text: string) => `Living Horizon ile oyun içi ekran görüntüsü. ${text}`,
    badgeWithout: 'Mod olmadan',
    badgeWith: 'Living Horizon ile',
    slider: 'Görünümü Living Horizon olmadan ve onunla karşılaştırmak için kaydırın',
  },

  clips: {
    'distance-comes-alive':
      'Canlılar, görüş mesafenizin ötesinde, Voxy veya Distant Horizons arazisinde yaşamaya devam eder.',
    'village-1500-blocks': '1.500 blok uzakta bir köy ve köylüleri.',
    'pillager-patrol': 'Bir yağmacı devriyesini, o sizi görmeden görün.',
    'wild-horses-spyglass': 'Dürbünle yüzlerce blok uzakta yabani bir at bulun.',
    'distance-is-yours':
      'Canlıları ne kadar uzaktan göreceğinizi siz seçersiniz: 3.000 blok, daha fazlası ya da tamamen sınırsız.',
    'nether-ghasts': "Ghastlar Nether'da, görüş mesafenizin çok ötesinde süzülür.",
    'nether-piglins': 'Lavın öte yanındaki piglinler.',
    'endermen-islands': "End'in uzak adalarında endermanler: gerçek yerleri değil, bir tahmin.",
    'distant-players': 'Sunucuda da mod varsa arkadaşlarınız her mesafeden görünür.',
    'offline-players': 'Oyundan çıkan oyuncular ayrıldıkları yerde kalır ve yaşamaya devam eder.',
    birds: 'Kuş sürüleri gökyüzünü boydan boya geçer.',
    'works-with': 'Voxy, Distant Horizons ve gölgelendirici paketleriyle çalışır.',
  },

  servers: {
    eyebrow: 'Çok oyunculu',
    title: 'Sunucunuza kurun,',
    accent: 'diğer oyuncuları uzaktan görün.',
    text: 'Aynı dosya sunucuya da kurulur. Böylece sunucu her oyuncuyu, çevrelerindeki canlıları ve çevrim dışı oyuncuları modu olan herkesle paylaşır.',
    cover: 'Oyuncu ve canlı kafalarından oluşan bir kalabalığın önünde Living Horizon başlığı.',
    matrixTitle: 'Ne gördüğünüz, nerede oynadığınıza bağlıdır',
    matrixText:
      'Tek oyunculuda her şey çalışır. Bir sunucuda bazı özellikler için sunucuda da mod gerekir.',
    matrixLabel: 'Oynanan yere göre özellikler',
    feature: 'Özellik',
    places: ['Tek oyunculu', 'LAN dünyası', 'Modlu sunucu', 'Modsuz sunucu'],
    rows: {
      mobs: 'Ufuktaki canlılar',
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
    title: 'Bu uzak arazi modlarıyla',
    accent: 'birlikte çalışır.',
    text: 'Canlıları ve oyuncuları aşağıdaki modların uzak arazisinde görürsünüz; ayarlanacak bir şey yok. Bu modlardan hiçbiri yoksa onları oyunun kendi arazisinde, görüş mesafenize kadar görürsünüz.',
    cards: {
      dh: { text: '2.3 sürümü ve sonrası. Canlılar ve oyuncular onun arazisinde.' },
      voxy: { text: 'Canlılar ve oyuncular onun arazisinde, gölgelendirici paketleriyle de.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Canlılar ve oyuncular onun arazisinde; OpenGL ile ve gölgelendiriciler olmadan.',
      },
      farView: {
        text: 'Forge ve NeoForge, Minecraft 1.20.1 ile 1.21.4 arası. Canlılar onun arazisinde.',
      },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, tek oyunculu. Canlılar onun arazisinde, gölgelendiriciler olmadan.',
      },
      bobby: {
        text: 'Canlılar ve oyuncular, onun sunucunun görüş mesafesinin ötesinde sakladığı arazide.',
      },
      iris: { text: 'Photon ve Complementary Unbound gibi gölgelendirici paketleri çalışır.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Uzak arazi modu gerekmez: simülasyon mesafenizi düşürün, yine de görüş mesafenize kadar yaşayan bir dünya görün.',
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
      title: 'Uzak arazi modunuzun desteklenmesini mi istiyorsunuz?',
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
    title: 'Bir beta,',
    accent: 'oyuncularıyla birlikte geliştiriliyor.',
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
      text: 'Modun yapımcısı ve diğer oyuncularla sorular, haberler, ekran görüntüleri ve yardım.',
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
    title: 'Sorularınız mı var?',
    accent: 'Yanıtlar burada.',
    text: "Oyuncuların en sık sorduğu sorular. Başka bir şey için Discord'da sorun.",
    groups: {
      how: 'Nasıl çalışır',
      compatibility: 'Uyumluluk',
      performance: 'Performans ve ayarlar',
      multiplayer: 'Çok oyunculu',
      downloads: 'İndirmeler ve lisans',
      ai: 'Yapay zekâ',
    },
    questions: questions({
      visual: {
        q: 'Yalnızca görsel mi? Canlı çiftliklerini bozar mı?',
        a: [
          [
            'Yalnızca görsel: uzaktaki canlıların yapay zekâsı yoktur ve onlara vuramazsınız. Çiftlikler, canlıların doğması ve canlı sınırı mod yokmuş gibi çalışır.',
          ],
        ],
      },
      real: {
        q: 'Uzaktaki canlılar gerçek mi, yoksa rastgele mi yerleştiriliyor?',
        a: [
          [
            'Gerçek canlılardır; oyununuzun ya da sunucunun onları en son gördüğü yerdedirler. O zamandan beri ölen ya da kaybolan bir canlı, siz yanına gelene kadar görünmeye devam edebilir. Kimsenin keşfetmediği topraklarda canlılar tohumdan tahmin edilir: oraya vardığınızda farklı olabilir ya da orada olmayabilirler.',
          ],
        ],
      },
      simulation: {
        q: 'Simülasyon ya da varlık mesafesini artırmaktan farkı ne?',
        a: [
          [
            'Mod hiçbir gerçek canlı çalıştırmaz. Daha yüksek bir simülasyon mesafesinde sunucu daha fazla gerçek canlı çalıştırır; bu onu çok yorar ve sunucu onları yine de ancak belli bir mesafeye kadar gönderir. Living Horizon bunun yerine kopyalar gösterir: bunlar basit animasyonlar oynatır ve uzakta basit resimlere dönüşür (',
            { em: 'Basit Varlıklar' },
            ').',
          ],
        ],
      },
      range: {
        q: 'Canlıları ve oyuncuları ne kadar uzağa kadar gösterir?',
        a: [
          [
            'Canlılar: varsayılan olarak 512 blok; ',
            { em: 'Canlı Görüş Mesafesi' },
            ' ile ',
            { em: 'Sınırsız' },
            ' seçeneğine kadar çıkabilir. Oyuncular, tekneler ve araçlar: varsayılan olarak 4.000 blok; ',
            { em: 'Oyuncu Görüş Mesafesi' },
            ' ve ',
            { em: 'Varlık Görüş Mesafesi' },
            ' bunu değiştirebilir. Bir canlı ancak oyununuz ya da sunucu onu gördükten sonra veya kimsenin keşfetmediği topraklarda bir tahmin olarak görünür.',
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
            'Hayır. Onlar olmadan, uzaktaki canlıları ve oyuncuları oyunun kendi arazisinde, görüş mesafenize kadar görürsünüz. Biri yüklüyse, onları onun uzak arazisinde de görürsünüz.',
          ],
        ],
      },
      frameRate: {
        q: "FPS'imi düşürür mü?",
        a: [
          [
            'Biraz: daha fazla canlı çizmek kare kaybettirir. Oyununuz yavaşlarsa ',
            { em: 'Basit Canlılar' },
            ' ve ',
            { em: 'Basit Varlıklar' },
            ' ayarlarını açık tutun ve daha düşük bir ',
            { em: 'Hazır Ayar' },
            ' seçin. ',
            { em: 'En Fazla Canlı' },
            ' ve ',
            { em: 'Canlı Görüş Mesafesi' },
            ' ikisi birden ',
            { em: 'Sınırsız' },
            ' olursa oyun çökebilir.',
          ],
        ],
      },
      choose: {
        q: 'Neyin gösterileceğini seçebilir miyim?',
        a: [
          [
            'Evet. ',
            { em: 'Canlıları Göster' },
            ', ',
            { em: 'Oyuncuları Göster' },
            ', ',
            { em: 'Çevrim Dışı Oyuncu' },
            ' ve ',
            { em: 'Kuşları Göster' },
            ' her bir parçayı açar ya da kapatır. ',
            { em: 'Canlılar ve Varlıklar...' },
            ' ile canlıları tek tek seçebilirsiniz.',
          ],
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
        q: "Neden artık Modrinth'te yok?",
        a: [
          [
            "Living Horizon Modrinth'te listelenmemiş olarak duruyordu. Yeniden herkese açık yapılmasını istedim ve bu ikinci talebimden sonra Modrinth projeyi reddetti: artık orada hiçbir şekilde erişilemiyor. Geri getirmeyi denemek için onlarla konuşuyorum.",
          ],
          [
            'Bu arada aynı dosyalar ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' ve ',
            { link: 'releases', text: 'GitHub sürümler sayfası' },
            "'nda bulunuyor. Modu Modrinth'ten edinen herkesten özür dilerim: onlara yeniden başvurmamalıydım.",
          ],
          [
            'Reddedilmiş olması güvensiz olduğu anlamına gelmez. Kod ',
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
    title: 'Şimdiden',
    accent: 'mod paketlerinde.',
    text: 'Bu paketler Living Horizon içerir. Onunla bir paket mi yaptınız? Kendiliğinden burada görünecek.',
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

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Test',
    title: 'Bir sonraki sürümü deneyin',
    accent: 'çıkmadan önce.',
    text: 'Test sürümleri bir değişiklik hazır olur olmaz, her oyun sürümü ve her yükleyici için çıkar. Bulduklarınızı bize söyleyin: sürümün ne zaman çıkacağına raporlarınız karar verir.',
    latest: 'En son test sürümü',
    badge: 'Test sürümü',
    warning:
      'Bu sürüm henüz tamamlanmadı: bazı şeyleri bozabilir. Denemeden önce dünyalarınızı yedekleyin.',
    version: 'Minecraft sürümü',
    loader: 'Yükleyici',
    download: "Jar'ı indirin",
    allFiles: "GitHub'daki tüm dosyalar",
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
    title: "Living Horizon'ın",
    accent: 'büyümesine yardım edin.',
    text: 'Living Horizon ücretsizdir ve boş zamanlarda yapılır. Her yardım, bir bağış ya da birkaç dakika, onu ileri taşır.',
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

  footer: {
    tagline:
      'Uzaklara hayat verir. Minecraft Java Edition için, oyununuz ve sunucunuz için bir mod.',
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
