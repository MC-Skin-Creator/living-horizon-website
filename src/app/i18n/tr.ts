import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('tr');

export const tr: Messages = {
  meta: {
    title: 'Living Horizon – Uzaktaki canlılar ve oyuncular için Minecraft modu',
    description:
      "Living Horizon; canlıları, köylüleri, kuşları ve diğer oyuncuları ufukta, görüş mesafenizin ötesinde ve Distant Horizons ile Voxy'nin uzak arazisinde yaşatan bir Minecraft modudur. Tek oyunculu oyunda, LAN'da ve sunucularda. Fabric, Quilt, NeoForge ve Forge. Şu anda beta aşamasında.",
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
        'Living Horizon diğer Minecraft modlarıyla nasıl çalışır: uzak arazi, gölgelendiriciler, performans ve canlı modları. Neyin çalıştığı, neyin bilinen bir sorunu olduğu ve neyin bir testçi beklediği.',
    },
    modpacks: {
      title: 'Mod paketleri',
      description:
        'Living Horizon içeren Minecraft mod paketleri, CurseForge ve Modrinth indirme bağlantılarıyla.',
    },
    changelog: {
      title: 'Değişiklikler',
      description: "Living Horizon'un her sürümü ve neyin değiştiği.",
    },
    testing: {
      title: 'Test sürümleri',
      description:
        "Living Horizon'un çıkmadan önceki en son test sürümü: oyun sürümünüz ve yükleyiciniz için indirin, neler getirdiğine bakın.",
    },
    support: {
      title: 'Projeyi destekleyin',
      description:
        "Living Horizon'a yardım etmenin yolları: bağış yapın, GitHub'da yıldız verin, kendi sisteminizde test edin, katkıda bulunun ya da ondan bahsedin.",
    },
  },

  hero: {
    scene:
      'Çizim: köşeli tepelerle dolu, alacakaranlıkta bir ufuk; çok uzakta köylüler, hayvanlar, biniciler ve diğer oyuncular hâlâ yaşıyor, üstlerinden bir kaz sürüsü geçiyor.',
    news: 'Artık Lodistance, Far View ve Ecstatic arazisinde',
    tagline: 'Uzaklara',
    taglineAccent: 'hayat verir.',
    lede: {
      before:
        'Hayvanlar, köylüler, kuşlar ve diğer oyuncular, görüş mesafenizin çok ötesinde, ufukta yaşamaya devam eder:',
      after:
        " ile gelen uzak arazide de, vanilla oyunda da. Tek oyunculu oyunda, LAN'da ve sunucularda.",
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
    title: 'Görüş mesafesi sınırını aşın.',
    accent: 'Canlılar istediğiniz kadar uzakta, oyununuzu yormadan.',
    text: 'Minecraft, birkaç yığın ötedeki canlıları ve oyuncuları çizmeyi bırakır; uzak arazi modları da o sınırın ötesindeki araziyi boş bırakır. Living Horizon onları seçtiğiniz kadar uzakta, az maliyetli basitleştirilmiş resimler olarak gösterir.',
    diagram:
      'Şema: Living Horizon olmadan canlılar yalnızca görüş mesafeniz içinde vardır ve uzak arazi boştur. Onunla canlılar, oyuncular ve kuşlar ufka kadar tüm uzak arazide yaşar.',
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
    text: 'Canlılar, oyuncular, oyundan çıkmış oyuncular ve kuşlar; hepsini kendi oyununuz çizer ve açık bırakabileceğiniz kadar hafiftir.',
    stats: [
      { value: '512', label: "blok varsayılan olarak, Sınırsız'a kadar" },
      { value: '5', label: 'desteklenen uzak arazi modu' },
      { value: '0', label: 'dünyanızda değişiklik' },
      { value: '14', label: 'dil' },
    ],
    near: 'Yakında: canlının tamamı',
    far: 'Uzakta: basitleştirilmiş bir resim',
    items: {
      mobs: {
        title: 'Uzaktaki canlılar',
        lines: bullets([
          [
            'Görüş mesafenizin ötesindeki her canlıyı, diğer modların canlıları dahil gösterir: varsayılan olarak 512 blok, ',
            { em: 'Canlı Görüş Mesafesi' },
            ' ile ',
            { em: 'Sınırsız' },
            ' seçeneğine kadar.',
          ],
          [
            'Her birini oyununuzun ya da sunucunun onu en son gördüğü yerde gösterir; yaklaştığınızda yerini gerçek canlı alır.',
          ],
          [
            'Onları Voxy, Distant Horizons ve diğer uzak arazi modlarının zemininde yürütür, tepelerinin arkasında ve sislerinin içinde gizler (bkz. ',
            { link: 'compatibilitySection', text: 'Uyumluluk' },
            ').',
          ],
          [
            'Kimsenin keşfetmediği toprakları tohumdan hesaplanan tahmini canlılarla doldurur: oraya vardığınızda farklı olabilirler (',
            { em: 'Tahmini Canlılar' },
            ').',
          ],
          ['Yalnızca görüntüdür: çiftlikler, doğma ve canlı sınırı mod yokmuş gibi çalışır.'],
        ]),
        where: 'Her yerde. Modlu bir sunucuda, hiç karşılaşmadığınız canlılar bile.',
      },
      players: {
        title: 'Uzaktaki oyuncular',
        lines: bullets([
          [
            'Diğer her oyuncuyu nerede olursa olsun görünümü, teçhizatı ve bineğiyle, akıcı biçimde hareket ederken gösterir.',
          ],
          ['Onları at sürerken, teknede giderken ya da elitrayla süzülürken gösterir.'],
          [
            'Sunucu sahibi ne kadar uzağa, yalnızca takım arkadaşlarına mı ve hangi oyuncuların ya da boyutların gizli kalacağını seçer (bkz. ',
            { link: 'serverSettings', text: 'sunucu ayarları' },
            ').',
          ],
          [
            'İzleyici modundaki ve görünmez oyuncuları asla göstermez. Modu olmayan oyuncular yine de katılabilir.',
          ],
        ]),
        where: 'LAN üzerinde ve modlu sunucularda.',
      },
      offline: {
        title: 'Çevrim dışı oyuncular',
        lines: bullets([
          [
            'Oyundan çıkan bir oyuncuyu ayrıldığı yerde, adı, ',
            { em: '(çevrim dışı)' },
            ' ve en son ne zaman görüldüğüyle birlikte tutar.',
          ],
          [
            'Günlerini yaşamalarını sağlar: dolaşır, oturur, balık tutar, yağmurdan korunur ve gece uyurlar.',
          ],
          [
            'Size bakar, siz eğildiğinizde eğilir ve canavarlar yaklaştığında kalkanlarını kaldırırlar.',
          ],
          ['Yalnızca görüntüdür: canlılar onları yok sayar ve onları kenara itebilirsiniz.'],
        ]),
        where: 'Her yerde. Modlu bir sunucuda, orada oynamış her oyuncu.',
      },
      birds: {
        title: 'Kuşlar',
        lines: bullets([
          [
            'Gökyüzünü sürülerle, V şeklinde uçan kazlarla, yırtıcı kuşlarla, martılarla ve ördeklerle, geceleri de yarasalarla doldurur.',
          ],
          [
            'Onları ağaçlara, çatılara, tarlalara, kumsallara ve göletlere kondurur; yaklaştığınızda dağılırlar.',
          ],
          ['Onları yalnızca ekranınızda çizer: dünyanıza hiçbir şey eklenmez.'],
          ['Hangi türlerin uçacağını ', { em: 'Kuş Türleri...' }, ' içinde seçmenizi sağlar.'],
        ]),
        where: 'Her yerde, hiçbir ayar gerekmez.',
      },
      light: {
        title: 'Basitleştirilmiş resimler ve performans',
        lines: bullets([
          [
            'Uzaktaki canlıları, araçları, oyuncuları ve kuşları basitleştirilmiş resimlere dönüştürür: uzaktan aynı görünürler, maliyetin çok küçük bir kısmına.',
          ],
          [
            'Etraflarında yürüdükçe onları akıcı biçimde döndürür; Photon gibi gölgelendirici paketleri onları dünyanın geri kalanı gibi aydınlatır.',
          ],
          [
            'Tepelerin arkasında gizlenen canlıları atlar ve yapay zekâları yerine basit animasyonlar oynatır: simülasyon mesafenizi düşürün, dünya canlı kalsın.',
          ],
          [
            'Bir ',
            { em: 'Hazır Ayar' },
            ' ile, ',
            { em: 'Düşük' },
            ' ile ',
            { em: 'Ultra' },
            ' arasında, her şeyi tek seferde ayarlar. Dikkat: ',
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
    title: 'Aynı manzara.',
    accent: 'Tek bir mod.',
    text: 'Tutamacı sürükleyin: solda uzak arazi boş, sağda Living Horizon onu hayatla dolduruyor.',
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
        text: 'Gölgelendirici paketiyle, görüş ve simülasyon mesafesi 12: uzak tepelerdeki hayvanlar geri döndü.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Gölgelendirici yok, görüş ve simülasyon mesafesi 12: inek ve at sürüleri uzak ovaları dolduruyor.',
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
    'nether-piglins': 'Lavın öte yanındaki her piglin.',
    'endermen-islands':
      "End'in her adasında endermanler; kimsenin gitmediği yerlerde tahmin edilirler.",
    'distant-players': 'Sunucuda da mod varsa arkadaşlarınız her mesafeden görünür.',
    'offline-players': 'Oyundan çıkan oyuncular ayrıldıkları yerde kalır ve yaşamaya devam eder.',
    birds: 'Kuş sürüleri gökyüzünü boydan boya geçer.',
    'works-with': 'Voxy, Distant Horizons ve gölgelendirici paketleriyle çalışır.',
  },

  servers: {
    eyebrow: 'Çok oyunculu',
    title: 'Sunucunuza kurun,',
    accent: 'her oyuncuyu her yerde görün.',
    text: 'Aynı jar sunucuda da çalışır. Her oyuncuyu, çevrelerindeki canlıları ve oyundan çıkmış oyuncuları modu olan herkesle paylaşır.',
    cover: 'Oyuncu ve canlı kafalarından oluşan bir kalabalığın önünde Living Horizon başlığı.',
    matrixTitle: 'Nerede oynarsanız ne görürsünüz',
    matrixText: 'Tek oyunculu oyunda her şey çalışır. Sunucuda geri kalanını sunucudaki mod yapar.',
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
        text: 'Modu olmayan oyuncular yine de katılabilir. Sunucu onlara hiçbir şey göndermez.',
      },
      tell: {
        title: 'Oyuncularınıza haber verin',
        text: 'Sunucu her oyuncunun konumunu, modu olan oyuncularla paylaşır.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Uyumluluk',
    title: 'Uzak arazi modunuzla',
    accent: 'birlikte çalışmak için yapıldı.',
    text: 'Living Horizon aşağıdaki uzak arazi modlarını tamamlar: canlılar ve oyuncular onların zemininde yürür, tepelerinin arkasında gizlenir ve sislerine bürünür. Onları kendisi bulur; hiçbiri yoksa da dünya görüş mesafenizin ötesinde yaşamaya devam eder.',
    cards: {
      dh: { text: '2.3 ve sonrası. Canlılar ve oyuncular onun arazisinde, tepelerinin arkasında.' },
      voxy: { text: 'Canlılar ve oyuncular onun arazisinde, gölgelendirici paketleriyle de.' },
      lodistance: { text: 'Fabric, Minecraft 26.3; OpenGL ile ve gölgelendiriciler olmadan.' },
      farView: {
        text: 'Forge ve NeoForge, Minecraft 1.20.1 ile 1.21.4 arası. Canlılar onun arazisinde.',
      },
      ecstatic: { text: 'NeoForge, Minecraft 1.21.1, tek oyunculu. Canlılar onun arazisinde.' },
      bobby: {
        text: 'Canlılar ve oyuncular, onun sunucunun görüş mesafesinin ötesinde sakladığı arazide.',
      },
      iris: { text: 'Photon ve Complementary Unbound gibi gölgelendirici paketleri çalışır.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Uzak arazi modu gerekmez: görüş ve simülasyon mesafenizi düşürün, yine de yaşayan bir dünya görün.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'Peki diğer modlarınız?',
      text: (n: number) =>
        p(n, {
          other:
            'Listede {n} mod: gölgelendiriciler, performans, canlı modları. Neyin çalıştığı ve neyin hâlâ bir testçi beklediği.',
        }),
      link: 'Uyumlu modları görün',
    },
    request: {
      title: 'Uzak arazi modunuzun desteklenmesini mi istiyorsunuz?',
      text: 'Modun adı ve oyun sürümünüzle bir bildirim açın: doldurulmaya hazırdır.',
      link: 'Talep edin',
    },
    matrixTitle: 'Minecraft sürümleri ve yükleyiciler',
    matrixText: 'Her oyun sürümü ve yükleyici için bir jar.',
    report: 'Birini denediniz mi? Bildirin',
    builds: (builds: number, range: string) => p(builds, { other: `${range} için {n} derleme.` }),
    keyUntested: 'Açılıyor, testçi gerekli',
    table: 'Uyumluluk tablosu',
    untested: 'Oyunda açılıyor, ama henüz bir dünyada çizerken görülmedi',
    noBuild: 'Derleme yok',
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
      untested: (n: number) => p(n, { other: '{n} derleme hâlâ ilk testçisini bekliyor' }),
      report: 'Uyumluluk bildirin',
      /** The link to the testing page. */
      builds: 'Test sürümünü alın',
    },
    code: {
      title: 'Katkıda bulunun',
      text: "Kod, düzeltmeler ve çeviriler GitHub'a pull request olarak gelir. Yapay zekâya açığız; yeter ki yazdığını okuyun, anlayın ve test edin.",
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
    title: 'Sık sık yayınlıyoruz,',
    accent: 'hızla düzeltiyoruz.',
    text: "Doğrudan projenin GitHub'daki değişiklik günlüğünden.",
    textEnglish: "Doğrudan projenin GitHub'daki değişiklik günlüğünden, İngilizce olarak.",
    latest: 'Son',
    release: 'Sürüm',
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
            'Yalnızca görseldir, yapay zekâ yoktur. Gerçek canlılar mod yokmuş gibi çalışır; bu yüzden çiftlikler, canlıların doğması ve canlı sınırı değişmez. Uzaktaki bir canlıya vuramazsınız.',
          ],
        ],
      },
      real: {
        q: 'Uzaktaki canlılar gerçek mi, yoksa rastgele mi yerleştiriliyor?',
        a: [
          [
            'Gerçek canlılardır; oyununuzun ya da sunucunun onları en son gördüğü yerdedirler. O zamandan beri ölen ya da kaybolan bir canlı, siz yanına gelene kadar görünmeye devam edebilir. Sonra unutulur.',
          ],
        ],
      },
      simulation: {
        q: 'Simülasyon ya da varlık mesafesini artırmaktan farkı ne?',
        a: [
          [
            'Daha yüksek bir simülasyon mesafesi, sunucunun daha fazla gerçek canlı çalıştırmasını sağlar; bu çok pahalıdır ve sunucu onları yine de ancak belli bir mesafeye kadar gönderir. Living Horizon, sunucunun çalıştırmadığı kopyalar çizer: bunlar basit animasyonlar oynatır ve uzakta basitleştirilmiş resimlere dönüşür (',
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
            ' seçeneğine kadar çıkabilir. Oyuncular, tekneler ve araçlar: varsayılan olarak her mesafede; ',
            { em: 'Oyuncu Görüş Mesafesi' },
            ' ve ',
            { em: 'Varlık Görüş Mesafesi' },
            ' bunu sınırlayabilir. Bir canlı ancak oyununuz ya da sunucu onu gördükten sonra görünür.',
          ],
        ],
      },
      mods: {
        q: 'Kullandığım modla çalışır mı?',
        a: [
          [
            'Büyük olasılıkla evet. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris ve gölgelendirici paketleri onunla çalışır (bkz. ',
            { link: 'compatibilitySection', text: 'Uyumluluk' },
            "). Living Horizon yalnızca kendi figürlerini ekler: diğer modların dünyayı nasıl çizdiğini değiştirmez. Henüz test edilmemiş modlar GitHub'da ",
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
            "Evet, Minecraft'ın kendi varlık sistemini kullandıkları sürece. Bir modun varlıkları çok farklı çalışıyorsa, onun için bir ",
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
            'Hayır. Onlar olmadan, uzaktaki canlılar ve oyuncular oyunun kendi arazisinde, görüş mesafenize kadar görünür. Biri yüklüyse, onun uzak arazisinde de görünürler.',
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
            'Hayır. Tek oyunculu oyunda neredeyse her şey çalışır ve modla herhangi bir sunucuya katılabilirsiniz. Ama her mesafede oyuncuları görmek için sunucuda mod gerekir; sunucu o zaman daha fazla canlıyı ve oyundan çıkmış oyuncuları da paylaşır. ',
            { link: 'serversSection', text: 'Çok oyunculu' },
            ' bölümüne bakın.',
          ],
        ],
      },
      paper: {
        q: 'Paper ya da Spigot sunucularında çalışır mı?',
        a: [
          [
            'Modsuz herhangi bir sunucuda olduğu gibi, bu sunucularda da modla oynayabilirsiniz. Sunucu tarafı yalnızca Fabric, Quilt, NeoForge ve Forge üzerinde çalışır, bu yüzden bir Paper ya da Spigot sunucusu hiçbir şey paylaşmaz. Paper için bir eklenti ',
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
                'Uzaktaki oyuncular için sunucuda mod gerekir. Sunucunun sahibi kimlerin paylaşılacağını da sınırlayabilir (bkz. ',
                { link: 'serverSettings', text: 'sunucu ayarları' },
                ').',
              ],
              ['Modsuz bir sunucuda yalnızca karşılaştığınız canlılar görünür.'],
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
        q: "Bir modpack'e koyabilir miyim?",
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
      before:
        'Ücretsiz; her oyun sürümü ve yükleyici için bir jar, hem oyununuz hem sunucunuz için. Onu',
      after: 'klasörüne atın ve ufuk canlansın.',
    },
    latest: 'Son sürüm',
    version: 'Minecraft sürümü',
    loader: 'Yükleyici',
    needs: { before: '·', after: 'gerekir' },
    untested: 'Bu derleme oyunda açılıyor, ama bir dünyada çizdiğini henüz kimse bildirmedi',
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
    text: 'Living Horizon içeren paketler. Onunla bir paket mi yaptınız? Kendiliğinden burada görünür.',
    by: (authors: string) => `${authors} tarafından`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `${platform} üzerinden indir`,
    none: 'Henüz hiçbir mod paketi Living Horizon içermiyor. İlki sizinki olabilir.',
    loading: 'Mod paketleri birazdan burada görünecek.',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, { one: 'Mod paketleri sayfasına gidin', other: 'Tüm {n} mod paketini görün' }),
  },

  mods: {
    eyebrow: 'Uyumluluk',
    title: 'Modlarınızla',
    accent: 'iyi anlaşır.',
    text: "Doğrudan GitHub'daki projeden, her testle güncel: neyin çalıştığı, neyin bilinen bir sorunu olduğu ve neyin hâlâ birinin denemesini beklediği. Notlar İngilizcedir.",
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
      text: "Living Horizon'un onunla nasıl çalıştığını, iyi ya da kötü, bize anlatın: her rapor yardımcı olur.",
      link: 'Mod bildirin',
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
    text: 'Test sürümleri bir değişiklik hazır olur olmaz, her oyun sürümü ve her yükleyici için çıkar. Bulduklarınızı bize söyleyin: sürümün ne zaman çıkacağına bu karar verir.',
    latest: 'En son test sürümü',
    badge: 'Test sürümü',
    warning:
      'Bu bir kararlı sürüm değil: bazı şeyleri bozabilir. Denemeden önce dünyalarınızı yedekleyin.',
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
      text: "Oyun sürümünüz, loader'ınız ve modlarınızla nasıl çalıştığını, iyi ya da kötü, bize anlatın.",
      link: 'Uyumluluk bildirin',
    },
    contribute: {
      title: 'Çevirin ya da katkıda bulunun',
      text: "Kod, düzeltmeler ve çeviriler GitHub'a pull request olarak gelir.",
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
