import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('zh-CN');

export const zhCN: Messages = {
  meta: {
    title: 'Living Horizon – Minecraft 无限生物渲染距离模组',
    description:
      'Living Horizon 是一款带来无限生物渲染距离的 Minecraft 模组：所有生物和所有玩家都能在任意距离渲染，经过优化，不受渲染距离和模拟距离的限制。可与 Voxy 和 Distant Horizons 一起使用，支持单人游戏和服务器。适用于 Fabric、Quilt、NeoForge 和 Forge。现处于测试阶段。',
  },

  language: {
    label: '语言',
  },

  common: {
    download: '下载',
    becomeTester: '成为测试者',
    needsTesters: '需要测试者',
    tested: '已测试',
    seenWorking: '已确认在世界中正常显示',
    new: '新',
    beta: '测试版',
    changelog: '更新日志',
    logo: (name: string) => `${name} 标志`,
  },

  nav: {
    label: '主导航',
    tag: '测试版',
    menu: '菜单',
    features: '功能',
    mods: '模组',
    modpacks: '整合包',
    faq: '常见问题',
    /** The links to the testing and support pages. */
    testing: '测试',
    support: '支持',
    download: (version: string) => `下载 v${version}`,
  },

  pages: {
    mods: {
      title: '兼容模组',
      description:
        '哪些 Minecraft 模组能和 Living Horizon 一起用，哪些有已知问题，哪些还没有人测试过：远处方块、光影、性能和新增生物的模组。',
    },
    modpacks: {
      title: '整合包',
      description:
        '收录 Living Horizon 的 Minecraft 整合包，以及它们在 CurseForge 和 Modrinth 上的下载链接。',
    },
    changelog: { title: '更新日志', description: 'Living Horizon 的每个版本及其改动。' },
    testing: {
      title: '测试构建',
      description:
        '在发布前试玩 Living Horizon 的下一个版本：按你的游戏版本和加载器下载最新测试构建，看看它带来了什么。',
    },
    support: {
      title: '支持本项目',
      description:
        '帮助 Living Horizon 的方式：捐赠、在 GitHub 上点星、在你的配置上测试、参与贡献或向别人介绍它。',
    },
  },

  hero: {
    scene: '插图：黄昏的山丘，远处有村民、动物、骑手和其他玩家，天上飞着大雁。',
    news: '现已支持 Lodistance、Far View 和 Ecstatic',
    tagline: '无限的',
    taglineAccent: '生物渲染距离。',
    lede: {
      before:
        '现在，所有生物和所有玩家都能在任意距离渲染，经过优化，超出渲染距离和模拟距离也可以。支持',
      after: '，在它渲染的方块上也能显示。',
    },
    facts: '项目概览',
    latest: '最新版本',
    updated: '更新时间',
    downloads: '下载量',
    minecraft: 'Minecraft',
    loaders: '加载器',
    sourceCode: '源代码',
    whatsNew: '更新内容',
    platforms: '可在以下平台获取',
  },

  concept: {
    eyebrow: '它的作用',
    title: '突破实体渲染距离的限制。',
    accent: '生物和玩家，想看多远就看多远。',
    text: '几个区块之外，Minecraft 就不再渲染实体（生物和玩家），而 Voxy 和 Distant Horizons 这样的模组在更远处只渲染方块。Living Horizon 会以经过优化的方式，按你选择的距离渲染实体：到了远处，它们会变成简化图像。',
    diagram:
      '示意图：没有 Living Horizon 时，你只能看到渲染距离之内的生物，远景地形上空无一物。有了它，你能在整片远景地形上看到生物、玩家和鸟类。',
    you: '你',
    renderDistance: '渲染距离 / 模拟距离',
    farTerrain: '远景地形 ·',
    without: { before: '', mark: '没有', after: 'Living Horizon' },
    with: { before: '', mark: '有了', after: 'Living Horizon' },
    empty: '空荡荡',
  },

  features: {
    eyebrow: '功能',
    title: '渲染',
    accent: '渲染距离之外的实体。',
    text: '生物、玩家、离线玩家和鸟类，以经过优化的方式渲染。',
    stats: [
      { value: '512', label: '格（生物默认距离），最高可达无限制' },
      { value: '6', label: '个支持的模组，如 Voxy 和 Distant Horizons' },
      { value: '0', label: '处对你世界的改动' },
      { value: '14', label: '种语言' },
    ],
    near: '近处：3D 生物',
    far: '远处：一张简化图像',
    items: {
      mobs: {
        title: '远处的生物',
        lines: bullets([
          [
            '所有生物都会在渲染距离之外渲染，包括其他模组的生物：默认 512 格，用',
            { em: '生物渲染距离' },
            '最高可设为',
            { em: '无限制' },
            '。',
          ],
          ['每个生物都显示在你的游戏或服务器最后一次看到它的地方。你走近时，真正的生物会取代它。'],
          [
            '在 Voxy、Distant Horizons 等同类模组渲染的方块上也有效（见',
            { link: 'compatibilitySection', text: '兼容性' },
            '）。',
          ],
          [
            '无人探索过的区块里也有生物，根据种子推测得出（',
            { em: '推测的生物' },
            '）。当你到达时，它们可能有所不同，或已经不在。',
          ],
          ['只是视觉效果：刷怪塔、生物生成和生物上限都不变。'],
        ]),
        where: '单人游戏和任何服务器。服务器装有本模组时，连你从未遇到过的生物也能看到。',
      },
      players: {
        title: '远处的玩家',
        lines: bullets([
          [
            '玩家默认渲染到 4000 格，把',
            { em: '玩家渲染距离' },
            '设为',
            { em: '无限制' },
            '则没有距离限制。',
          ],
          [
            '共享什么由服主决定：多远、是否只限队友，以及哪些玩家和维度保持隐藏（见',
            { link: 'serverSettings', text: '服务器设置' },
            '）。',
          ],
          ['处于旁观模式的玩家和隐身的玩家从不渲染。'],
          ['没装本模组的玩家照样可以加入服务器。'],
        ]),
        where: '局域网，以及装有本模组的服务器。',
      },
      offline: {
        title: '离线玩家',
        lines: bullets([
          [
            '下线的玩家仍会显示在他们离开的地方，带着名字、',
            { em: '（离线）' },
            '和最后上线的时间。',
          ],
          ['在你附近，他们会走动、坐下、钓鱼，夜里睡觉。'],
          ['他们会作出反应：看向你，在你潜行时跟着潜行，怪物靠近时举起盾牌。'],
          ['只是视觉效果：生物会无视他们，你可以推动他们。'],
        ]),
        where: '单人游戏和任何服务器。服务器装有本模组时，连你加入前离开的玩家也在。',
      },
      birds: {
        title: '鸟类',
        lines: bullets([
          ['在天空中添加鸟类：鸟群、大雁、猛禽、海鸥、鸭子，夜里还有蝙蝠。'],
          ['默认渲染到 800 格，可用', { em: '鸟类距离' }, '更改。'],
          ['在', { em: '鸟类种类…' }, '中选择显示哪些鸟。'],
          ['只是视觉效果：别人看不到它们，也不会往你的世界里添加任何东西。'],
        ]),
        where: '单人游戏和任何服务器。',
      },
      light: {
        title: '优化的渲染',
        lines: bullets([
          [
            '在远处，生物、玩家、载具和鸟类会渲染成简化图像，而不是 3D 模型。开销小得多，所以你能看到的也多得多。',
          ],
          ['远处的生物没有 AI，只有简单的动画：你可以调低模拟距离，依然能看到远处的生物。'],
          [
            '使用默认关闭的',
            { em: '目标帧率' },
            '，你可以选定一个帧率：游戏跟得上时模组会渲染更多生物，变慢时则减少。',
          ],
          [
            '渲染的生物越多，帧率开销越大。用',
            { em: '预设' },
            '（从',
            { em: '土豆' },
            '到',
            { em: '极高' },
            '）可以一次调好所有设置。',
          ],
          [
            '注意：',
            { em: '最大生物数量' },
            '和',
            { em: '生物渲染距离' },
            '都设为',
            { em: '无限制' },
            '时，游戏可能会崩溃。',
          ],
        ]),
        where: '一切都在你的游戏中运行。服务器只共享位置。',
      },
    },
  },

  compare: {
    title: '前后对比',
    tabs: '场景',
    shots: {
      valley: { title: '山谷', text: '羊、牛和猪遍布整个山谷。' },
      village: { title: '村庄', text: '1500 格外的村庄，有村民和他们的铁傀儡。' },
      pillagers: { title: '掠夺者', text: '250 格外的一支掠夺者巡逻队。' },
      ghasts: { title: '下界', text: '渲染距离之外，熔岩上空的恶魂。' },
      endermen: { title: '末地', text: '末地岛屿上的末影人。' },
      'offline-players': {
        title: '离线玩家',
        text: '营地里的玩家都已下线：他们仍显示在离开的地方。',
      },
      birds: { title: '鸟类', text: '天空中的鸟群。' },
      shaders: {
        title: '光影',
        text: '远处山丘上的动物，使用光影包。渲染距离和模拟距离：12。',
      },
      vanilla: {
        title: '原版',
        text: '远处平原上的牛和马，未使用光影。渲染距离和模拟距离：12。',
      },
    },
    shotWithout: (text: string) => `未安装 Living Horizon 的游戏截图。${text}`,
    shotWith: (text: string) => `安装 Living Horizon 后的游戏截图。${text}`,
    badgeWithout: '没有模组',
    badgeWith: '有 Living Horizon',
    slider: '拖动以对比没有和有 Living Horizon 时的画面',
  },

  clips: {
    'distance-comes-alive': '渲染距离之外的生物，走在 Voxy 或 Distant Horizons 渲染的方块上。',
    'village-1500-blocks': '1500 格外的村庄和它的村民。',
    'pillager-patrol': '在掠夺者巡逻队发现你之前，先发现它们。',
    'wild-horses-spyglass': '用望远镜在 345 格外找到的一匹野马。',
    'distance-is-yours': '生物渲染距离由你选择：3000 格、更远，或没有限制。',
    'nether-ghasts': '渲染距离之外，下界的恶魂。',
    'nether-piglins': '熔岩对岸的猪灵。',
    'endermen-islands': '末地远处岛屿上的末影人：只是推测，并非它们真正的位置。',
    'distant-players': '只要服务器也装有本模组，你的朋友在任意距离都会渲染。',
    'offline-players': '下线的玩家留在他们离开的地方：会走动、坐下和睡觉。',
    birds: '天空中的鸟群。',
    'works-with': '可与 Voxy、Distant Horizons 和光影包一起使用。',
  },

  servers: {
    eyebrow: '多人游戏',
    title: '把它装到你的服务器上，',
    accent: '就能在任意距离看到玩家。',
    text: '把同一个文件放到服务器上。服务器就会把每位玩家、他们周围的生物以及离线玩家，共享给所有装有本模组的人。',
    cover: 'Living Horizon 标题前，是一大群玩家和生物的头像。',
    matrixTitle: '在哪里玩，哪些功能可用',
    matrixText: '单人游戏中一切功能都可用。在服务器上，有些功能需要服务器装有本模组。',
    matrixLabel: '按游戏方式划分的功能',
    feature: '功能',
    places: ['单人游戏', '局域网世界', '装有模组的服务器', '未装模组的服务器'],
    rows: {
      mobs: '远处的生物',
      players: '任意距离的玩家',
      offline: '已下线的玩家',
      unexplored: '根据种子推测的生物',
      birds: '鸟类',
    },
    cells: {
      mobsMet: '仅限你遇到过的生物',
      offlineEven: '连你加入前离开的也在',
      offlineSeen: '仅限你看着离开的',
    },
    yes: '是',
    no: '否',
    noOthers: '没有其他玩家',
    notApplicable: '不适用',
    notes: {
      install: {
        title: '把 jar 放进服务器的 mods 文件夹',
        text: '和你游戏里用的是同一个文件；在 Fabric 和 Quilt 上还需要 Fabric API。无需任何设置。',
      },
      lan: {
        title: '局域网：无需额外安装',
        text: '对局域网开放的世界会通过主机的游戏共享一切。',
      },
      join: {
        title: '任何人都能加入',
        text: '没装本模组的玩家照样可以加入。本模组不会向他们发送任何东西。',
      },
      tell: {
        title: '告诉你的玩家',
        text: '服务器会把每位玩家的位置共享给装有本模组的玩家。',
      },
    },
  },

  compatibility: {
    eyebrow: '兼容性',
    title: '支持',
    accent: 'Voxy、Distant Horizons 等模组。',
    text: '在下列模组渲染的方块上，你能看到生物和玩家，无需任何设置。没有这类模组时，你能在游戏自身的方块上看到它们，直到你的渲染距离为止。',
    cards: {
      dh: { text: '生物和玩家绘制在 Distant Horizons 渲染的方块上。2.3 及更高版本。' },
      voxy: { text: '生物和玩家绘制在 Voxy 渲染的方块上，使用光影包时也一样。' },
      lodistance: {
        text: '生物和玩家绘制在 Lodistance 渲染的方块上。Fabric，Minecraft 26.3，需使用 OpenGL 并关闭光影。',
      },
      farView: {
        text: '生物绘制在 Far View 渲染的方块上。Forge 和 NeoForge，Minecraft 1.20.1 至 1.21.4。',
      },
      ecstatic: {
        text: '生物绘制在 Ecstatic 渲染的方块上。NeoForge，Minecraft 1.21.1，单人游戏，需关闭光影。',
      },
      bobby: { text: '生物和玩家显示在它保存的、超出服务器视距的方块上。' },
      iris: { text: '光影包可以正常使用，例如 Photon 和 Complementary Unbound。' },
      vanilla: {
        title: '原版',
        text: '无需其他模组：调低模拟距离，依然能看到渲染距离之内的生物和玩家。',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: '你的其他模组呢？',
      text: (n: number) =>
        p(n, {
          other: '已列出 {n} 个模组：光影、性能、新增生物。看看哪些可用，哪些还没有人测试过。',
        }),
      link: '查看兼容模组',
    },
    request: {
      title: '想让其他同类模组得到支持？',
      text: '填写 GitHub 上现成的 Issue 模板，告诉我们是哪个模组，以及你玩的是哪个游戏版本。',
      link: '提出请求',
    },
    matrixTitle: 'Minecraft 版本和加载器',
    matrixText: '每个游戏版本和加载器各一个 jar。',
    report: '试过其中一个？报告一下',
    builds: (builds: number, range: string) =>
      p(builds, { other: `{n} 个文件，适用于 Minecraft ${range}。` }),
    keyUntested: '能启动，需要测试者',
    table: '兼容性表格',
    untested: '装上它后游戏能启动，但还没有人告诉我们它在世界中是否正常',
    noBuild: '此版本没有文件',
    notAvailable: '不可用',
    fallback: (range: string) =>
      `Minecraft ${range}，支持 Fabric、Quilt、NeoForge（1.20.6 及更高版本）和 Forge。`,
    fullTable: '在 GitHub 上查看完整表格',
    loaders: {
      fabric: '需要 Fabric API。Mod Menu 可选。',
      quilt: '需要 Fabric API（QFAPI）。',
      neoforge: '从 Minecraft 1.20.6 起，无需其他前置。',
      forge: '无需其他前置。',
    },
  },

  help: {
    eyebrow: '参与其中',
    title: '模组处于测试阶段：',
    accent: '来帮忙测试吧。',
    test: {
      title: '在你的配置上测试',
      text: '告诉我们它在你的游戏版本、加载器和模组上运行得怎么样，好坏都行：每份报告都有帮助。',
      untested: (n: number) => p(n, { other: '{n} 个文件仍在等待第一位测试者' }),
      report: '提交报告',
      /** The link to the testing page. */
      builds: '获取测试构建',
    },
    code: {
      title: '参与贡献',
      text: '把你的代码、修复和翻译以拉取请求的形式提交到 GitHub。欢迎使用 AI，只要你阅读、理解并测试它写的东西。',
      guide: '贡献指南',
    },
    discord: {
      title: '加入 Discord',
      text: '提问、求助，并关注最新消息。',
      join: '加入 Discord',
    },
  },

  changelog: {
    eyebrow: '最新动态',
    title: '看看每个版本',
    accent: '改动了什么。',
    text: '本模组的更新日志，与 GitHub 上的一致。',
    textEnglish: '本模组的更新日志，与 GitHub 上的一致，为英文。',
    latest: '最新',
    release: '发布页面',
    sides: { server: '服务端', client: '客户端' },
    kinds: { added: '新增', changed: '变更', fixed: '修复', compat: '兼容性' },
    more: (n: number) => p(n, { other: '再显示 {n} 项更改' }),
    failed: '暂时无法加载更新日志。它一直在 GitHub 上。',
    full: '在 GitHub 上查看完整更新日志',
    releases: '所有版本',
    /** The link to the changelog page, on the home page. */
    every: '查看所有版本',
  },

  faq: {
    eyebrow: '常见问题',
    title: '玩家',
    accent: '最常问的问题。',
    text: '还有其他问题？到 Discord 上提问。',
    groups: {
      how: '工作原理',
      compatibility: '兼容性',
      performance: '性能与设置',
      multiplayer: '多人游戏',
      downloads: '下载与许可证',
      ai: 'AI',
    },
    questions: questions({
      visual: {
        q: '它只是视觉效果吗？会影响刷怪塔吗？',
        a: [
          ['只是视觉效果：远处的生物没有 AI，你也无法攻击它们。刷怪塔、生物生成和生物上限都不变。'],
        ],
      },
      real: {
        q: '远处的生物是真实的，还是随机放置的？',
        a: [
          [
            '它们是真实的生物，位于你的游戏或服务器最后一次看到它们的地方。此后死亡或消失的生物，在你走近之前可能仍会显示。在无人探索过的土地上，生物是根据种子推测的：当你到达时，它们可能有所不同，或已经不在。',
          ],
        ],
      },
      simulation: {
        q: '它和调高模拟距离或实体渲染距离有什么不同？',
        a: [
          [
            '它不运行任何真实的生物。调高模拟距离会让服务器运行更多真实的生物，开销很大，而且服务器发送生物的距离依然有限。Living Horizon 显示的则是副本：它们播放简单的动画，到了远处会变成简化图像（',
            { em: '简化实体' },
            '）。',
          ],
        ],
      },
      range: {
        q: '它能显示多远的生物和玩家？',
        a: [
          [
            '生物：默认 512 格，通过',
            { em: '生物渲染距离' },
            '最高可设为',
            { em: '无限制' },
            '。玩家、船和载具：默认 4000 格，可用',
            { em: '玩家渲染距离' },
            '和',
            { em: '实体渲染距离' },
            '更改。生物只有在你的游戏或服务器见过之后才会显示，或在无人探索过的土地上作为推测显示。',
          ],
        ],
      },
      mods: {
        q: '它能和我的模组一起用吗？',
        a: [
          [
            '很有可能。Voxy、Distant Horizons、Lodistance、Ecstatic、Bobby、Sodium、Iris 和光影包都能与它配合使用（见',
            { link: 'compatibilitySection', text: '兼容性' },
            '）。Living Horizon 只添加远处的生物、玩家和鸟类，不会改变其他模组显示世界的方式。尚未测试的模组列在 GitHub 的 ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' 标签下。如果出了问题，请提交一个 ',
            { link: 'issues', text: 'Issue' },
            '，写明那个模组的名称和版本。',
          ],
        ],
      },
      modMobs: {
        q: '其他模组的生物也会在远处显示吗？',
        a: [
          [
            '会，除非它们的模组制作生物的方式与 Minecraft 差别太大。如果有生物没有显示，可以提交 ',
            { link: 'issues', text: 'Issue' },
            ' 或到 ',
            { link: 'discord', text: 'Discord' },
            ' 上请求支持它的模组。',
          ],
        ],
      },
      farTerrain: {
        q: '我需要 Voxy、Distant Horizons、Lodistance 或 Ecstatic 吗？',
        a: [
          [
            '不需要。没有它们时，你能在游戏自身的方块上看到远处的生物和玩家，直到你的渲染距离为止。装了其中之一后，你还能在它渲染的方块上看到它们。',
          ],
        ],
      },
      frameRate: {
        q: '它会降低我的帧数吗？',
        a: [
          [
            '会降低一点：绘制更多生物会消耗帧数。如果游戏变卡，请保持',
            { em: '简化生物' },
            '和',
            { em: '简化实体' },
            '开启，并选择较低的',
            { em: '预设' },
            '。',
            { em: '最大生物数量' },
            '和',
            { em: '生物渲染距离' },
            '都设为',
            { em: '无限制' },
            '时，游戏可能会崩溃。',
          ],
        ],
      },
      choose: {
        q: '我能选择显示哪些内容吗？',
        a: [
          [
            '可以。',
            { em: '显示生物' },
            '、',
            { em: '显示玩家' },
            '、',
            { em: '离线玩家' },
            '和',
            { em: '显示鸟类' },
            '分别开关各个部分。',
            { em: '生物与实体…' },
            '可以逐个选择生物。',
          ],
        ],
      },
      world: {
        q: '它会修改我的世界或加载区块吗？',
        a: [
          [
            '不会。它不改动你世界里的任何东西，也不加载任何区块。它把记住的内容保存在自己的文件里：',
            { code: 'config' },
            ' 文件夹中，以及世界文件夹里的 ',
            { code: 'livinghorizon-positions.dat' },
            '（存放服务器共享的内容）。移除本模组后，你的世界会保持原样。',
          ],
          ['在服务器上，本模组只向装有它的玩家发送位置。'],
        ],
      },
      server: {
        q: '服务器需要安装本模组吗？',
        a: [
          [
            '不需要：几乎所有功能在单人游戏中都可用，你也可以装着它加入任何服务器。但要从远处看到其他玩家，服务器也需要装有本模组。这样，服务器还会共享更多生物和已下线的玩家。见',
            { link: 'serversSection', text: '多人游戏' },
            '。',
          ],
        ],
      },
      paper: {
        q: '它能在 Paper 或 Spigot 服务器上用吗？',
        a: [
          [
            '你可以装着本模组在这些服务器上玩，就像在任何没装它的服务器上一样。但本模组只能装在 Fabric、Quilt、NeoForge 和 Forge 服务器上，所以 Paper 或 Spigot 服务器不会共享任何东西。Paper 插件的讨论见 ',
            { link: 'paperPlugin', text: '#156' },
            '。',
          ],
        ],
      },
      nothing: {
        q: '我看不到远处的生物或玩家，为什么？',
        a: [
          {
            list: [
              [
                '要看到远处的玩家，服务器也需要装有本模组。服主还可能限制了共享哪些人（见',
                { link: 'serverSettings', text: '服务器设置' },
                '）。',
              ],
              [
                '在没装本模组的服务器上，你只能看到你遇到过的生物。装有 Voxy 或 Distant Horizons 时，你还能看到推测的生物。',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: '它能用来作弊吗？服务器允许使用吗？',
        a: [
          [
            '它只在服务器允许的地方显示其他玩家。远处的玩家只会出现在装有本模组的服务器上，而共享什么由服主决定：多远、是否只限队友，以及哪些玩家和维度保持隐藏。',
            { code: '"sharePlayers": false' },
            ' 可以关闭共享（见',
            { link: 'serverSettings', text: '服务器设置' },
            '）。隐身的玩家和处于旁观模式的玩家永远不会被共享。潜行的玩家目前仍会被共享（',
            { link: 'sneaking', text: '#269' },
            '）。',
          ],
          [
            '在其他服务器上，你只能看到你自己的游戏看到过的东西。本模组不会向服务器发送任何内容。不过每个服务器对模组都有自己的规定：请询问其管理人员。',
          ],
        ],
      },
      bedrock: {
        q: '有基岩版吗？',
        a: [['没有。Living Horizon 是 Minecraft Java版的模组。']],
      },
      version: {
        q: '我的游戏版本不受支持。以后会支持吗？',
        a: [
          [
            '到 ',
            { link: 'discord', text: 'Discord' },
            ' 上说说你玩的是哪个版本和加载器。这有助于决定接下来做什么。',
          ],
        ],
      },
      modpack: {
        q: '我能把它放进整合包吗？',
        a: [['可以。请使用官方文件，并注明出处。']],
      },
      abandoned: {
        q: '如果项目停止维护了怎么办？',
        a: [
          [
            '许可证对此早有安排。一旦项目被宣布停止维护（仓库被归档，或 README 中如此声明），其许可证就会转为 GPL：任何人都可以在注明出处的前提下继续这个项目。见',
            { link: 'license', text: '许可证' },
            '第 5 节。',
          ],
        ],
      },
      ai: {
        q: '它是用 AI 做的吗？',
        a: [
          [
            '是的，而且是有意为之。Living Horizon 首先是我的练兵场，我在这里锻炼自己编排 AI 的能力。AI 如今已是软件开发的一部分，总有一天每个人都能在本地运行它：我们得为此做好准备，而我选择用这个项目来准备。我做它，也是因为当时没有这样的模组，而我需要它。',
          ],
          [
            '大部分代码由 AI 编写。由我决定模组如何运作，在游戏中测试每一项改动，并修复出问题的地方。我清楚它是怎么运作的：它用到的技术，比如替身贴图（impostor）、LOD 和现成的动画，在游戏开发中很常见，而游戏开发正是我的本职工作。没有 AI，这个项目不可能存在：它运行在四种加载器和大约十五个 Minecraft 版本上，还要与许多其他模组共存，每个版本都有大量需要适配和修复的地方。',
          ],
          [
            '这个项目教会我最多的是自动化：哪些事可以自动化，怎样组织项目，AI 能做什么、不能做什么。已经搭建好的一切我都理解，而且我一直在审视它的结构。让 AI 包办一切是行不通的：你得懂行，还得引导它。这样的项目并不是人人都能做的，至少现在还不是。它仍然要花我不少时间：测试、阅读、弄懂自动化流程在做什么，还有大量思考。',
          ],
          [
            '我理解这可能会让人望而却步。但过去那种软件开发方式已经结束了。我自己也曾是《使命召唤：黑色行动 III》的模组作者，从 2017 年开始：我的模组在 Steam 创意工坊上的下载量超过一百万（见我的',
            { link: 'portfolio', text: '作品集' },
            '）。遗憾的是，人总得跟上进步的脚步。',
          ],
        ],
      },
      modrinth: {
        q: '为什么它不在 Modrinth 上了？',
        a: [
          [
            'Living Horizon 曾经在 Modrinth 上，处于未列出状态。我请求让它重新公开，而在这第二次请求之后，Modrinth 驳回了这个项目：现在在那里完全无法访问它了。我正在和他们沟通，努力让它回来。',
          ],
          [
            '在此期间，',
            { link: 'curseforge', text: 'CurseForge' },
            '、',
            { link: 'nexus', text: 'Nexus Mods' },
            ' 和 ',
            { link: 'releases', text: 'GitHub 发布页面' },
            '上都有相同的文件。向所有从 Modrinth 获取它的人说声抱歉：我不该再去找他们申请的。',
          ],
          [
            '被驳回并不代表不安全。代码公开在它的 ',
            { link: 'github', text: 'GitHub 仓库' },
            '中，GitHub 根据这些代码构建每一个版本，构建日志也是公开的，而且本模组没有任何自己连接互联网的代码。',
          ],
        ],
      },
    }),
    ask: '在 Discord 上提问',
    copyLink: '复制链接',
    copied: '链接已复制',
    issue: '提交 Issue',
  },

  download: {
    eyebrow: '下载',
    title: '获取',
    accent: 'Living Horizon',
    text: {
      before: '免费。选择你的游戏版本和加载器，然后把文件放进你的',
      after: '文件夹。',
    },
    latest: '最新版本',
    version: 'Minecraft 版本',
    loader: '加载器',
    needs: { before: '· 需要', after: '' },
    untested: '装上此文件后游戏能启动，但还没有人告诉我们它在世界中是否正常',
    jar: '下载 jar',
    releasePage: '从发布页面获取',
    sameJar: '服务器上用同一个 jar',
    pick: '在发布页面或 CurseForge 上选择你的文件。',
    total: '下载量，所有平台',
    count: (n: number) => p(n, { other: '{n} 次下载' }),
    noCount: '下载量不可用',
    soon: '即将推出',
    checking: '检查中…',
    everyFile: '所有文件',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { other: '{n} 个整合包' }),
  },

  modpacks: {
    eyebrow: '整合包',
    title: '包含 Living Horizon 的',
    accent: '整合包。',
    text: '你也做了一个？它会自动出现在这里。',
    by: (authors: string) => `作者：${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `在 ${platform} 下载`,
    none: '还没有整合包收录 Living Horizon。你的可能是第一个。',
    loading: '正在加载整合包…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { other: '查看全部 {n} 个整合包' }),
  },

  mods: {
    eyebrow: '兼容性',
    title: '它能和',
    accent: '你的模组一起用吗？',
    text: '看看哪些模组可用，哪些有已知问题，哪些还没有人测试过。每次测试都会让列表变长。说明为英文。',
    search: '搜索模组',
    filter: '按状态筛选',
    all: '全部',
    status: { works: '可用', issue: '已知问题', untested: '尚未测试' },
    /** The heading of the shader packs, after the mods. */
    shaders: '光影包',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform} 页面`,
    none: '没有符合搜索的模组。',
    missing: {
      title: '列表里缺了某个模组？',
      text: '告诉我们 Living Horizon 和它一起运行得如何，好坏都行：每份反馈都有帮助。',
      link: '反馈模组情况',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: '列表暂时无法加载。它始终在 GitHub 上。',
    failedLink: '在 GitHub 上查看列表',
  },

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: '测试',
    title: '抢先试玩下一个版本，',
    accent: '赶在发布之前。',
    text: '每项改动一准备好就会推出测试构建，覆盖每个游戏版本和加载器。告诉我们你发现了什么：你的反馈决定这个版本何时发布。',
    latest: '最新测试构建',
    badge: '测试构建',
    warning: '这个版本尚未完成：可能会出问题。试用前请先备份你的世界。',
    version: 'Minecraft 版本',
    loader: '加载器',
    download: '下载 jar',
    allFiles: 'GitHub 上的全部文件',
    notes: '带来了什么',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: '直接取自 GitHub 上的构建，为英文。',
    previous: '更早的测试构建',
    none: '目前没有测试构建。下一个一发布就会出现在这里。',
    report: {
      title: '发现问题了？',
      text: '开一个 Issue，写上你的游戏版本、加载器和模组，以及你看到了什么。',
      link: '开一个 Issue',
    },
    discord: {
      title: '加入测试者',
      text: '每个测试构建都会在 Discord 上公布，测试者在那里分享他们的发现。',
      link: '加入 Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: '支持本项目',
    title: '支持',
    accent: 'Living Horizon。',
    text: '本模组免费，利用业余时间制作。你可以捐赠，也可以用下面的方式免费帮忙。',
    donate: {
      title: '捐赠',
      text: '捐赠用于支付花在模组上的时间：新功能、修复，以及对更多版本的支持。',
    },
    others: '其他帮助方式',
    star: {
      title: '在 GitHub 上点星',
      text: '一颗星能帮助其他玩家找到这个项目。',
      link: '在 GitHub 上点星',
    },
    test: {
      title: '在你的配置上测试',
      text: '告诉我们它在你的游戏版本、加载器和模组下运行得怎么样，好坏都行。',
      link: '提交报告',
    },
    contribute: {
      title: '翻译或参与贡献',
      text: '把你的代码、修复和翻译以拉取请求的形式提交到 GitHub。',
      link: '贡献指南',
    },
    share: {
      title: '向别人介绍它',
      text: '分享你的截图，告诉你的朋友，并在 Discord 上说说你接下来想看到什么。',
      link: '加入 Discord',
    },
    thanks: '感谢你和 Living Horizon 一起游玩。',
  },

  footer: {
    tagline: '无限的生物渲染距离。一款 Minecraft Java Edition 模组，适用于你的游戏和你的服务器。',
    beta: '测试版：难免有 bug，遇到了请告诉我们。',
    project: '项目',
    docs: '文档',
    license: '许可证',
    community: '社区',
    bug: '报告 bug',
    contribute: '参与贡献',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: '整合包列表来自', after: '' },
    official:
      '非官方 Minecraft 产品。未经 Mojang 或 Microsoft 批准，也与 Mojang 或 Microsoft 无关。',
  },
};
