import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/zh-tw.json';

const p = plural('zh-TW');

export const zhTW: Messages = {
  meta: {
    title: 'Living Horizon – Minecraft 無限生物顯示距離模組',
    description:
      'Living Horizon 是一款帶來無限生物顯示距離的 Minecraft 模組：所有生物和所有玩家都能在任意距離顯示，經過最佳化，不受顯示距離和模擬距離的限制。可與 Voxy 和 Distant Horizons 一起使用，支援單人遊戲與伺服器。適用於 Fabric、Quilt、NeoForge 與 Forge。目前為測試版。',
  },

  language: {
    label: '語言',
  },

  common: {
    download: '下載',
    becomeTester: '成為測試者',
    needsTesters: '需要測試者',
    tested: '已測試',
    seenWorking: '已確認在世界中正常顯示',
    new: '新',
    beta: '測試版',
    changelog: '更新日誌',
    logo: (name: string) => `${name} 標誌`,
  },

  nav: {
    label: '主要導覽',
    tag: '測試版',
    menu: '選單',
    features: '功能',
    mods: '模組',
    modpacks: '模組包',
    faq: '常見問題',
    /** The links to the testing and support pages. */
    testing: '測試',
    support: '支持',
    download: (version: string) => `下載 v${version}`,
  },

  pages: {
    download: {
      title: '下載',
      description:
        '下載適用於 Fabric、Quilt、NeoForge 或 Forge 的 Living Horizon：選擇你的 Minecraft 版本並取得檔案。',
    },
    voxy: {
      title: 'Voxy',
      description:
        '使用 Minecraft 模組 Living Horizon，在模擬距離之外、Voxy 繪製的方塊上看到生物和玩家。',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        '使用 Minecraft 模組 Living Horizon，在模擬距離之外、Distant Horizons 繪製的方塊上看到生物和玩家。',
    },
    mods: {
      title: '相容模組',
      description:
        '哪些 Minecraft 模組能和 Living Horizon 一起使用，哪些有已知問題，哪些還沒有人測試過：遠處方塊、光影、效能和新增生物的模組。',
    },
    modpacks: {
      title: '模組包',
      description:
        '收錄 Living Horizon 的 Minecraft 模組包，以及它們在 CurseForge 和 Modrinth 上的下載連結。',
    },
    changelog: { title: '更新日誌', description: 'Living Horizon 的每個版本及其變更。' },
    testing: {
      title: '測試建置',
      description:
        'Living Horizon 的測試建置：發布前的下一個版本，以及只加入一項變更的版本，例如對其他模組的支援。',
    },
    support: {
      title: '支持本專案',
      description:
        '幫助 Living Horizon 的方式：捐款、在 GitHub 上加星號、在您的配置上測試、參與貢獻或向別人介紹它。',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: '在 Farfield 繪製的方塊上顯示生物和玩家，不支援光影。',
    platform: {
      title: (n: string) => `在 ${n} 下載`,
      text: (n: string) => `Living Horizon 已上架 ${n}。請在那裡選擇你的 Minecraft 版本和載入器。`,
    },
    mods: {
      voxy: {
        eyebrow: '模組相容性',
        title: '生物和玩家',
        accent: '出現在 Voxy 繪製的方塊上。',
        text: 'Living Horizon 在你的模擬距離之外、Voxy 繪製的方塊上顯示生物和玩家。',
        lines: [
          '支援光影包。',
          '單人遊戲和伺服器皆可使用。',
          '在未安裝本模組的伺服器上，Voxy 讓你的遊戲能顯示推測生物。等你抵達時，牠們可能不同或已不存在。',
          '顯示的生物越多，耗用的 FPS 越多。',
          'Voxy 為選用：沒有它 Living Horizon 也能運作。',
        ],
      },
      distantHorizons: {
        eyebrow: '模組相容性',
        title: '生物和玩家',
        accent: '出現在 Distant Horizons 繪製的方塊上。',
        text: 'Living Horizon 在你的模擬距離之外、Distant Horizons 繪製的方塊上顯示生物和玩家。',
        lines: [
          'Distant Horizons 2.3 及更新版本。',
          '單人遊戲和伺服器皆可使用。',
          '在未安裝本模組的伺服器上，Distant Horizons 讓你的遊戲能顯示推測生物。等你抵達時，牠們可能不同或已不存在。',
          '顯示的生物越多，耗用的 FPS 越多。',
          'Distant Horizons 為選用：沒有它 Living Horizon 也能運作。',
        ],
      },
    },
  },

  hero: {
    scene: '插圖：黃昏的山丘，遠處有村民、動物、騎手和其他玩家，天上飛著大雁。',
    news: '現已支援 Lodistance、Far View 和 Ecstatic',
    tagline: '無限的',
    taglineAccent: '生物顯示距離。',
    lede: '現在，所有生物和所有玩家都能在任意距離顯示，經過最佳化，超出顯示距離和模擬距離也可以。',
    works: { before: '支援', after: '，', more: '在它繪製的方塊上也能顯示。' },
    facts: '專案概覽',
    latest: '最新版本',
    updated: '更新時間',
    downloads: '下載次數',
    minecraft: 'Minecraft',
    loaders: '載入器',
    whatsNew: '更新內容',
    platforms: '可在以下平台取得',
  },

  concept: {
    eyebrow: '它的作用',
    title: '突破實體顯示距離的限制。',
    accent: '生物和玩家，想看多遠就看多遠。',
    text: 'Living Horizon 以最佳化的方式，顯示遊戲模擬距離之外的實體。',
    note: {
      mark: '注意，這不是額外的模擬。',
      text: '遠處的生物是真實生物的副本：沒有 AI，動畫簡單，到了遠處會變成簡化圖像。',
    },
    diagram:
      '示意圖：沒有 Living Horizon 時，您只能看到模擬距離之內的生物，遠景地形上空無一物。有了它，您能在整片遠景地形上看到生物、玩家和鳥類。',
    you: '您',
    simulationDistance: '模擬距離',
    farTerrain: '遠景地形 ·',
    without: { before: '', mark: '沒有', after: 'Living Horizon' },
    with: { before: '', mark: '有了', after: 'Living Horizon' },
    empty: '空蕩蕩',
  },

  features: {
    eyebrow: '功能',
    title: '顯示',
    accent: '顯示距離之外的實體。',
    text: '生物、玩家，甚至鳥類都能以最佳化的方式顯示在您的世界裡。',
    stats: [
      { value: '∞', label: '生物顯示距離：只取決於您的電腦效能' },
      { value: '6', label: '個支援的模組，如 Voxy 和 Distant Horizons' },
      { value: '0', label: '處對您世界的變更' },
      { value: '14', label: '種語言' },
    ],
    near: '近處：3D 生物',
    far: '遠處：一張簡化圖像',
    items: {
      mobs: {
        title: '遠處的生物',
        lines: bullets([
          [
            '所有生物都會在模擬距離之外顯示，包括其他模組的生物。沒有限制：能看多遠取決於您的電腦效能。',
            { settings: ['mobMaxDistance'] },
          ],
          [
            '遠處的生物是假的：牠們是真實生物的副本，不會被模擬。每隻都顯示在您的遊戲或伺服器最後一次模擬或載入真實生物的地方。您走近時，真正的生物會取代牠。',
          ],
          [
            '在 Voxy、Distant Horizons 等同類模組繪製的方塊上也有效（見',
            { link: 'compatibilitySection', text: '相容性' },
            '）。',
          ],
          [
            '無人探索過的區塊裡也有生物，依據種子推測得出。當您到達時，牠們可能有所不同，或已經不在。',
          ],
          [
            { strong: '只是視覺效果' },
            '：生物農場、生物生成和生物上限都不變。',
            { link: 'faqSimulated', text: '遠處的生物會被模擬嗎？' },
          ],
        ]),
        where: '單人遊戲和任何伺服器。',
      },
      players: {
        title: '遠處的玩家',
        lines: bullets([
          ['玩家在任意距離都能顯示。'],
          [
            '共享什麼由伺服器擁有者決定：多遠、是否只限隊友，以及哪些玩家和維度保持隱藏（見',
            { link: 'serverSettings', text: '伺服器設定' },
            '）。',
          ],
          ['處於旁觀者模式的玩家和隱形的玩家從不顯示。'],
          ['沒裝本模組的玩家照樣可以加入伺服器。'],
        ]),
        where: '區域網路，以及裝有本模組的伺服器。',
      },
      offline: {
        title: '離線玩家',
        lines: bullets([
          ['登出的玩家會留在您的世界裡四處閒逛，直到真正的玩家回來。'],
          ['他們的行為多種多樣，等您來發現。'],
          [{ strong: '只是視覺效果' }, '：他們只在您的遊戲中模擬，生物會無視他們。'],
        ]),
        where: '單人遊戲和任何伺服器。',
      },
      birds: {
        title: '鳥類',
        lines: bullets([
          ['在天空中加入鳥類：鳥群、大雁、猛禽、海鷗、鴨子，夜裡還有蝙蝠。'],
          ['牠們飛多遠、顯示哪些鳥，都由您選擇。', { settings: ['birdMaxDistance'] }],
          [{ strong: '只是視覺效果' }, '：別人看不到牠們，也不會在您的世界裡加入任何東西。'],
        ]),
        where: '單人遊戲和任何伺服器。',
      },
      light: {
        title: '最佳化的繪製',
        lines: bullets([
          [
            '在遠處，生物、玩家、載具和鳥類會繪製成簡化圖像，而不是 3D 模型。開銷小得多，所以您能看到的也多得多。',
          ],
        ]),
        where: '一切都在您的遊戲中執行。伺服器只共享位置。',
      },
    },
  },

  compare: {
    title: '前後對比',
    tabs: '場景',
    shots: {
      valley: { title: '山谷', text: '羊、牛和豬遍布整個山谷。' },
      village: { title: '村莊', text: '1500 格外的村莊，有村民和他們的鐵魔像。' },
      pillagers: { title: '掠奪者', text: '250 格外的一支掠奪者巡邏隊。' },
      ghasts: { title: '地獄', text: '模擬距離之外，熔岩上空的地獄幽靈。' },
      endermen: { title: '終界', text: '終界島嶼上的終界使者。' },
      'offline-players': {
        title: '離線玩家',
        text: '營地裡的玩家都已登出：他們仍顯示在離開的地方。',
      },
      birds: { title: '鳥類', text: '天空中的鳥群。' },
    },
    shotWithout: (text: string) => `未安裝 Living Horizon 的遊戲螢幕截圖。${text}`,
    shotWith: (text: string) => `安裝 Living Horizon 後的遊戲螢幕截圖。${text}`,
    badgeWithout: '沒有模組',
    badgeWith: '有 Living Horizon',
    slider: '拖動以比較沒有和有 Living Horizon 時的畫面',
  },

  clips: {
    'distance-comes-alive': '模擬距離之外的生物，走在 Voxy 或 Distant Horizons 繪製的方塊上。',
    'village-1500-blocks': '1500 格外的村莊和它的村民。',
    'pillager-patrol': '在掠奪者巡邏隊發現您之前，先發現牠們。',
    'wild-horses-spyglass': '用望遠鏡在 345 格外找到的一匹野馬。',
    'distance-is-yours': '生物顯示距離由您選擇：3000 格、更遠，或沒有限制。',
    'nether-ghasts': '模擬距離之外，地獄的地獄幽靈。',
    'nether-piglins': '熔岩對岸的豬布林。',
    'endermen-islands': '終界遠處島嶼上的終界使者：只是推測，並非牠們真正的位置。',
    'distant-players': '只要伺服器也裝有本模組，您的朋友在任意距離都會顯示。',
    'offline-players': '登出的玩家留在他們離開的地方：會走動、坐下和睡覺。',
    birds: '天空中的鳥群。',
    'works-with': '可與 Voxy、Distant Horizons 和光影包一起使用。',
  },

  servers: {
    eyebrow: '多人遊戲',
    title: '把它裝到您的伺服器上，',
    accent: '就能在任意距離看到玩家。',
    text: '把同一個檔案放到伺服器上。伺服器就會把每位玩家、他們周圍的生物以及離線玩家，共享給所有裝有本模組的人。',
    cover: 'Living Horizon 標題前，是一大群玩家和生物的頭像。',
    matrixTitle: '在哪裡玩，哪些功能可用',
    matrixText: '單人遊戲中所有功能都能使用。在伺服器上，有些功能需要伺服器裝有本模組。',
    matrixLabel: '依遊玩方式區分的功能',
    feature: '功能',
    places: ['單人遊戲', '區域網路世界', '裝有模組的伺服器', '未裝模組的伺服器'],
    rows: {
      mobs: '遠處的生物',
      players: '任何距離的玩家',
      offline: '已登出的玩家',
      unexplored: '依據種子推測的生物',
      birds: '鳥類',
    },
    cells: {
      mobsMet: '僅限您遇到過的生物',
      offlineEven: '連您加入前離開的也在',
      offlineSeen: '僅限您看著離開的',
    },
    yes: '是',
    no: '否',
    noOthers: '沒有其他玩家',
    notApplicable: '不適用',
    notes: {
      install: {
        title: '把 jar 放進伺服器的 mods 資料夾',
        text: '和您遊戲裡用的是同一個檔案；在 Fabric 與 Quilt 上還需要 Fabric API。不需要任何設定。',
      },
      lan: {
        title: '區域網路：不需額外安裝',
        text: '對區域網路開放的世界會透過主機的遊戲共享一切。',
      },
      join: {
        title: '任何人都能加入',
        text: '沒裝本模組的玩家照樣可以加入。本模組不會傳送任何東西給他們。',
      },
      tell: {
        title: '告知您的玩家',
        text: '伺服器會把每位玩家的位置共享給裝有本模組的玩家。',
      },
    },
  },

  compatibility: {
    eyebrow: '相容性',
    title: '支援',
    accent: 'Voxy、Distant Horizons 等模組。',
    text: '在下列模組繪製的方塊上，您能看到生物和玩家，不需要任何設定。沒有這類模組時，您能在遊戲本身的方塊上看到牠們，直到您的顯示距離為止。',
    cards: {
      dh: { text: '生物和玩家繪製在 Distant Horizons 繪製的方塊上。2.3 及更新版本。' },
      voxy: { text: '生物和玩家繪製在 Voxy 繪製的方塊上，使用光影包時也一樣。' },
      lodistance: {
        text: '生物和玩家繪製在 Lodistance 繪製的方塊上。Fabric，Minecraft 26.3，需使用 OpenGL 並關閉光影。',
      },
      farView: {
        text: '生物繪製在 Far View 繪製的方塊上。Forge 與 NeoForge，Minecraft 1.20.1 至 1.21.4。',
      },
      ecstatic: {
        text: '生物繪製在 Ecstatic 繪製的方塊上。NeoForge，Minecraft 1.21.1，單人遊戲，需關閉光影。',
      },
      bobby: { text: '生物和玩家顯示在它保存的、超出伺服器視野距離的方塊上。' },
      iris: { text: '光影包可以正常使用，例如 Photon 和 Complementary Unbound。' },
      vanilla: {
        title: '原版',
        text: '不需要其他模組：調低模擬距離，依然看得到顯示距離之內的生物和玩家。',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: '您的其他模組呢？',
      text: (n: number) =>
        p(n, {
          other: '已列出 {n} 個模組：光影、效能、新增生物。看看哪些可用，哪些還沒有人測試過。',
        }),
      link: '查看相容模組',
    },
    request: {
      title: '想讓其他同類模組獲得支援？',
      text: '填寫 GitHub 上現成的 Issue 範本，告訴我們是哪個模組，以及您玩的是哪個遊戲版本。',
      link: '提出請求',
    },
    matrixTitle: 'Minecraft 版本與載入器',
    matrixText: '每個遊戲版本與載入器各一個 jar。',
    report: '試過其中一個？回報一下',
    builds: (builds: number, range: string) =>
      p(builds, { other: `{n} 個檔案，適用於 Minecraft ${range}。` }),
    keyUntested: '能啟動，需要測試者',
    table: '相容性表格',
    untested: '裝上它後遊戲能啟動，但還沒有人告訴我們它在世界中是否正常',
    noBuild: '此版本沒有檔案',
    notAvailable: '無法使用',
    fallback: (range: string) =>
      `Minecraft ${range}，支援 Fabric、Quilt、NeoForge（1.20.6 及更新版本）與 Forge。`,
    fullTable: '在 GitHub 上查看完整表格',
    loaders: {
      fabric: '需要 Fabric API。Mod Menu 可選用。',
      quilt: '需要 Fabric API（QFAPI）。',
      neoforge: '自 Minecraft 1.20.6 起，不需要其他前置。',
      forge: '不需要其他前置。',
    },
  },

  help: {
    eyebrow: '一起參與',
    title: '模組處於測試階段：',
    accent: '來幫忙測試吧。',
    test: {
      title: '在您的配置上測試',
      text: '告訴我們它在您的遊戲版本、載入器和模組上執行得怎麼樣，好壞都行：每一份回報都有幫助。',
      untested: (n: number) => p(n, { other: '{n} 個檔案仍在等待第一位測試者' }),
      report: '送出回報',
      /** The link to the testing page. */
      builds: '取得測試建置',
    },
    code: {
      title: '參與貢獻',
      text: '把您的程式碼、修正和翻譯以 Pull Request 的形式提交到 GitHub。歡迎使用 AI，只要您閱讀、理解並測試它寫的內容。',
      guide: '貢獻指南',
    },
    discord: {
      title: '加入 Discord',
      text: '提問、求助，並關注最新消息。',
      join: '加入 Discord',
    },
  },

  changelog: {
    eyebrow: '最新動態',
    title: '看看每個版本',
    accent: '變更了什麼。',
    text: '本模組的更新日誌，與 GitHub 上的一致。',
    textEnglish: '本模組的更新日誌，與 GitHub 上的一致，為英文。',
    latest: '最新',
    release: '發布頁面',
    sides: { server: '伺服器端', client: '用戶端' },
    kinds: { added: '新增', changed: '變更', fixed: '修正', compat: '相容性' },
    more: (n: number) => p(n, { other: '再顯示 {n} 項變更' }),
    failed: '目前無法載入更新日誌。它一直都在 GitHub 上。',
    full: '在 GitHub 上查看完整更新日誌',
    releases: '所有版本',
    /** The link to the changelog page, on the home page. */
    every: '查看所有版本',
  },

  faq: {
    eyebrow: '常見問題',
    title: '玩家',
    accent: '最常問的問題。',
    text: '還有其他問題？到 Discord 上提問。',
    groups: {
      how: '運作方式',
      compatibility: '相容性',
      performance: '效能與設定',
      multiplayer: '多人遊戲',
      downloads: '下載與授權條款',
      ai: 'AI',
    },
    questions: questions({
      simulated: {
        q: '遠處的生物會被模擬嗎？',
        a: [
          [
            '不會，這是刻意的：模組正是這樣最佳化的。超過一定距離，也就是模擬距離，Minecraft 就不再模擬實體。Living Horizon 能超出這個距離，但並不模擬：它顯示生物的副本，模仿那裡可能發生的事。',
          ],
          ['模組不會改變您的模擬距離。生物農場、生物生成和生物上限也都不變。'],
        ],
      },
      visual: {
        q: '它只是視覺效果嗎？會影響生物農場嗎？',
        a: [
          [
            { strong: '只是視覺效果' },
            '：遠處的生物沒有 AI，您也無法攻擊牠們。生物農場、生物生成和生物上限都不變。',
          ],
        ],
      },
      real: {
        q: '遠處的生物是真實的，還是隨機放置的？',
        a: [
          [
            '牠們是真實生物的副本，位在您的遊戲或伺服器最後一次模擬或載入牠們的地方。之後死亡或消失的生物，在您走近之前可能仍會顯示。在無人探索過的土地上，生物是依據種子推測的：當您到達時，牠們可能有所不同，或已經不在。',
          ],
        ],
      },
      simulation: {
        q: '它和調高模擬距離或實體顯示距離有什麼不同？',
        a: [
          [
            '它不執行任何真實的生物。調高模擬距離會讓伺服器執行更多真實的生物，開銷很大，而且伺服器傳送生物的距離依然有限。Living Horizon 顯示的則是副本：牠們播放簡單的動畫，到了遠處會變成簡化圖像。',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: '它能顯示多遠的生物和玩家？',
        a: [
          [
            '想多遠就多遠。沒有限制，取決於您的電腦效能。',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            '生物只有在您的遊戲或伺服器模擬或載入過之後才會顯示，或在無人探索過的土地上作為推測顯示。',
          ],
        ],
      },
      mods: {
        q: '它能和我的模組一起使用嗎？',
        a: [
          [
            '很有可能。Voxy、Distant Horizons、Lodistance、Ecstatic、Bobby、Sodium、Iris 和光影包都能與它搭配使用（見',
            { link: 'compatibilitySection', text: '相容性' },
            '）。Living Horizon 只加入遠處的生物、玩家和鳥類，不會改變其他模組顯示世界的方式。尚未測試的模組列在 GitHub 的 ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' 標籤下。如果出了問題，請提交一個 ',
            { link: 'issues', text: 'Issue' },
            '，寫明那個模組的名稱和版本。',
          ],
        ],
      },
      modMobs: {
        q: '其他模組的生物也會在遠處顯示嗎？',
        a: [
          [
            '會，除非牠們的模組製作生物的方式與 Minecraft 差異太大。如果有生物沒有顯示，可以提交 ',
            { link: 'issues', text: 'Issue' },
            ' 或到 ',
            { link: 'discord', text: 'Discord' },
            ' 上請求支援牠的模組。',
          ],
        ],
      },
      farTerrain: {
        q: '我需要 Voxy、Distant Horizons、Lodistance 或 Ecstatic 嗎？',
        a: [
          [
            '不需要。沒有它們時，您能在遊戲本身的方塊上看到遠處的生物和玩家，直到您的顯示距離為止。裝了其中之一後，您還能在它繪製的方塊上看到牠們。',
          ],
        ],
      },
      frameRate: {
        q: '它會降低我的幀數嗎？',
        a: [
          [
            '會降低一點：繪製更多生物會消耗幀數。如果遊戲變慢，請保持簡化圖像開啟，並選擇較低的預設。',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            '這兩項設定同時不設限制時，遊戲可能會當機。',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: '我能選擇要顯示哪些內容嗎？',
        a: [
          [
            '可以。每個部分都能單獨開關。',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['也可以逐一選擇生物。', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: '它會修改我的世界或載入區塊嗎？',
        a: [
          [
            '不會。它不改動您世界裡的任何東西，也不載入任何區塊。它把記住的內容儲存在自己的檔案裡：',
            { code: 'config' },
            ' 資料夾中，以及世界資料夾裡的 ',
            { code: 'livinghorizon-positions.dat' },
            '（存放伺服器共享的內容）。移除本模組後，您的世界會保持原樣。',
          ],
          ['在伺服器上，本模組只向裝有它的玩家傳送位置。'],
        ],
      },
      server: {
        q: '伺服器需要安裝本模組嗎？',
        a: [
          [
            '不需要：幾乎所有功能在單人遊戲中都能使用，您也可以裝著它加入任何伺服器。但要從遠處看到其他玩家，伺服器也需要裝有本模組。這樣，伺服器還會共享更多生物和已登出的玩家。見',
            { link: 'serversSection', text: '多人遊戲' },
            '。',
          ],
        ],
      },
      paper: {
        q: '它能在 Paper 或 Spigot 伺服器上使用嗎？',
        a: [
          [
            '您可以裝著本模組在這些伺服器上玩，就像在任何沒裝它的伺服器上一樣。但本模組只能裝在 Fabric、Quilt、NeoForge 和 Forge 伺服器上，所以 Paper 或 Spigot 伺服器不會共享任何東西。Paper 外掛的討論見 ',
            { link: 'paperPlugin', text: '#156' },
            '。',
          ],
        ],
      },
      nothing: {
        q: '我看不到遠處的生物或玩家，為什麼？',
        a: [
          {
            list: [
              [
                '要看到遠處的玩家，伺服器也需要裝有本模組。伺服器擁有者還可能限制了共享哪些人（見',
                { link: 'serverSettings', text: '伺服器設定' },
                '）。',
              ],
              [
                '在沒裝本模組的伺服器上，您只能看到您遇到過的生物。裝有 Voxy 或 Distant Horizons 時，您還能看到推測的生物。',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: '它能用來作弊嗎？伺服器允許使用嗎？',
        a: [
          [
            '它只在伺服器允許的地方顯示其他玩家。遠處的玩家只會出現在裝有本模組的伺服器上，而共享什麼由伺服器擁有者決定：多遠、是否只限隊友，以及哪些玩家和維度保持隱藏。',
            { code: '"sharePlayers": false' },
            ' 可以關閉共享（見',
            { link: 'serverSettings', text: '伺服器設定' },
            '）。隱形的玩家和處於旁觀者模式的玩家永遠不會被共享。潛行的玩家目前仍會被共享（',
            { link: 'sneaking', text: '#269' },
            '）。',
          ],
          [
            '在其他伺服器上，您只能看到您自己的遊戲看到過的東西。本模組不會向伺服器傳送任何內容。不過每個伺服器對模組都有自己的規定：請詢問其管理人員。',
          ],
        ],
      },
      bedrock: {
        q: '有基岩版嗎？',
        a: [['沒有。Living Horizon 是 Minecraft Java 版的模組。']],
      },
      version: {
        q: '我的遊戲版本不受支援。以後會支援嗎？',
        a: [
          [
            '到 ',
            { link: 'discord', text: 'Discord' },
            ' 上說說您玩的是哪個版本和載入器。這有助於決定接下來做什麼。',
          ],
        ],
      },
      modpack: {
        q: '我能把它放進模組包嗎？',
        a: [['可以。請使用官方檔案，並註明出處。']],
      },
      abandoned: {
        q: '如果專案停止維護了怎麼辦？',
        a: [
          [
            '授權條款對此早有安排。一旦專案被宣布停止維護（儲存庫被封存，或 README 中如此聲明），其授權條款就會轉為 GPL：任何人都可以在註明出處的前提下繼續這個專案。見',
            { link: 'license', text: '授權條款' },
            '第 5 節。',
          ],
        ],
      },
      ai: {
        q: '它是用 AI 做的嗎？',
        a: [
          [
            '是的，而且是刻意的。Living Horizon 首先是我的練功場，我在這裡磨練自己編排 AI 的能力。AI 如今已是軟體開發的一部分，總有一天每個人都能在本機執行它：我們得為此做好準備，而我選擇用這個專案來準備。我做它，也是因為當時沒有這樣的模組，而我需要它。',
          ],
          [
            '大部分程式碼由 AI 撰寫。由我決定模組如何運作，在遊戲中測試每一項變更，並修正出問題的地方。我清楚它是怎麼運作的：它用到的技術，例如替身貼圖（impostor）、LOD 和現成的動畫，在遊戲開發中很常見，而遊戲開發正是我的本業。沒有 AI，這個專案不可能存在：它運行在四種載入器和大約十五個 Minecraft 版本上，還要與許多其他模組共存，每個版本都有大量需要調整和修正的地方。',
          ],
          [
            '這個專案教會我最多的是自動化：哪些事可以自動化，怎樣組織專案，AI 能做什麼、不能做什麼。已經建立好的一切我都理解，而且我一直在檢視它的結構。讓 AI 包辦一切是行不通的：你得懂行，還得引導它。這樣的專案並不是人人都能做的，至少現在還不是。它仍然要花我不少時間：測試、閱讀、弄懂自動化流程在做什麼，還有大量思考。',
          ],
          [
            '我理解這可能會讓人卻步。但過去那種軟體開發方式已經結束了。我自己也曾是《決勝時刻：黑色行動 III》的模組作者，從 2017 年開始：我的模組在 Steam 工作坊上的下載次數超過一百萬（見我的',
            { link: 'portfolio', text: '作品集' },
            '）。可惜的是，人總得跟上進步的腳步。',
          ],
        ],
      },
      modrinth: {
        q: '它在 Modrinth 上嗎？',
        a: [
          [
            '在，就在',
            { link: 'modrinth', text: '它的 Modrinth 頁面' },
            '。Modrinth 曾經駁回這個專案，現在它回來了，但處於未列出狀態：在 Modrinth 的搜尋中找不到它，需要透過連結存取。',
            { link: 'modrinthRules', text: 'Modrinth 的規則' },
            '不允許主要用 AI 製作的專案公開。',
          ],
          [
            '相同的檔案也在 ',
            { link: 'curseforge', text: 'CurseForge' },
            '、',
            { link: 'nexus', text: 'Nexus Mods' },
            ' 和 ',
            { link: 'releases', text: 'GitHub 發布頁面' },
            '上。',
          ],
          [
            '未列出並不代表不安全。程式碼公開在它的 ',
            { link: 'github', text: 'GitHub 儲存庫' },
            '中，GitHub 根據這些程式碼建置每一個版本，建置記錄也是公開的，而且本模組沒有任何自己連上網路的程式碼。',
          ],
        ],
      },
    }),
    ask: '在 Discord 上提問',
    copyLink: '複製連結',
    copied: '連結已複製',
    issue: '提交 Issue',
  },

  download: {
    eyebrow: '下載',
    title: '取得',
    accent: 'Living Horizon',
    text: {
      before: '免費。選擇您的遊戲版本與載入器，然後把檔案放進您的',
      after: '資料夾。',
    },
    latest: '最新版本',
    version: 'Minecraft 版本',
    loader: '載入器',
    needs: { before: '· 需要', after: '' },
    untested: '裝上此檔案後遊戲能啟動，但還沒有人告訴我們它在世界中是否正常',
    jar: '下載 jar',
    allFiles: 'GitHub 上的所有檔案',
    releasePage: '從發布頁面取得',
    sameJar: '伺服器上用同一個 jar',
    pick: '在發布頁面或 CurseForge 上選擇您的檔案。',
    total: '下載次數，所有平台',
    count: (n: number) => p(n, { other: '{n} 次下載' }),
    noCount: '無法取得下載次數',
    soon: '即將推出',
    checking: '檢查中…',
    everyFile: '所有檔案',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { other: '{n} 個模組包' }),
  },

  modpacks: {
    eyebrow: '模組包',
    title: '包含 Living Horizon 的',
    accent: '模組包。',
    text: '您也做了一個？它會自動出現在這裡。',
    by: (authors: string) => `作者：${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `在 ${platform} 下載`,
    none: '還沒有模組包收錄 Living Horizon。您的可能是第一個。',
    loading: '正在載入模組包…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { other: '查看全部 {n} 個模組包' }),
  },

  mods: {
    eyebrow: '相容性',
    title: '它能和',
    accent: '您的模組一起使用嗎？',
    text: '看看哪些模組可用，哪些有已知問題，哪些還沒有人測試過。每次測試都會讓清單變長。說明為英文。',
    search: '搜尋模組',
    filter: '依狀態篩選',
    all: '全部',
    status: { works: '可用', issue: '已知問題', untested: '尚未測試' },
    /** The heading of the shader packs, after the mods. */
    shaders: '光影包',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform} 頁面`,
    none: '沒有符合搜尋的模組。',
    missing: {
      title: '清單裡少了某個模組？',
      text: '告訴我們 Living Horizon 和它一起執行得如何，好壞都行：每份回報都有幫助。',
      link: '回報模組情況',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: '清單暫時無法載入。它一直都在 GitHub 上。',
    failedLink: '在 GitHub 上查看清單',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: '測試',
    title: '搶先試玩下一個版本，',
    accent: '趕在發布之前。',
    text: '每項變更一準備好就會推出測試建置，涵蓋每個遊戲版本和載入器。告訴我們您發現了什麼：您的回報決定這個版本何時發布。',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: '下一個版本',
      text: '這個版本包含已為下次發布準備好的所有變更。',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: '一次一項變更',
      text: '這些版本各加入一項模組中還沒有的變更，例如對其他模組的支援。',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `${mods} 相容性`,
    pull: (n: number) => `Pull Request #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: '以仍在開發中的下一個版本為基礎',
      main: '以已發布的版本為基礎',
      other: (branch: string) => `以 ${branch} 分支為基礎`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) => `製作於 v${version} 之前：可能缺少該版本的部分變更。`,
    latest: '最新測試建置',
    badge: '測試建置',
    warning: '這個版本尚未完成：可能會出問題。試用前請先備份您的世界。',
    notes: '帶來了什麼',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: '直接取自 GitHub 上的建置，為英文。',
    previous: '更早的測試建置',
    none: '目前沒有測試建置。下一個一發布就會出現在這裡。',
    report: {
      title: '發現問題了？',
      text: '開一個 Issue，寫上您的遊戲版本、載入器和模組，以及您看到了什麼。',
      link: '開一個 Issue',
    },
    discord: {
      title: '加入測試者',
      text: '每個測試建置都會在 Discord 上公布，測試者在那裡分享他們的發現。',
      link: '加入 Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: '支持本專案',
    title: '支持',
    accent: 'Living Horizon。',
    text: '本模組免費，利用業餘時間製作。您可以捐款，也可以用下面的方式免費幫忙。',
    donate: {
      title: '捐款',
      text: '捐款用於支付投入模組的時間：新功能、修正，以及對更多版本的支援。',
    },
    others: '其他幫助方式',
    star: {
      title: '在 GitHub 上加星號',
      text: '一顆星號能幫助其他玩家找到這個專案。',
      link: '在 GitHub 上加星號',
    },
    test: {
      title: '在您的配置上測試',
      text: '告訴我們它在您的遊戲版本、載入器和模組下執行得如何，好壞都可以。',
      link: '送出回報',
    },
    contribute: {
      title: '翻譯或參與貢獻',
      text: '把您的程式碼、修正和翻譯以 Pull Request 的形式提交到 GitHub。',
      link: '貢獻指南',
    },
    share: {
      title: '向別人介紹它',
      text: '分享您的螢幕截圖、告訴您的朋友，並在 Discord 上說說您接下來想看到什麼。',
      link: '加入 Discord',
    },
    thanks: '感謝您與 Living Horizon 一起遊玩。',
  },

  settings,

  footer: {
    tagline: '無限的生物顯示距離。一款 Minecraft Java Edition 模組，適用於您的遊戲和您的伺服器。',
    beta: '測試版：難免有錯誤，遇到了請告訴我們。',
    project: '專案',
    docs: '說明文件',
    license: '授權條款',
    community: '社群',
    bug: '回報錯誤',
    contribute: '參與貢獻',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: '模組包列表來自', after: '' },
    official:
      '非官方 Minecraft 產品。未經 Mojang 或 Microsoft 核准，也與 Mojang 或 Microsoft 無關。',
  },
};
