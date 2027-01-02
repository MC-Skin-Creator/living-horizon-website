import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('ja');

export const ja: Messages = {
  meta: {
    title: 'Living Horizon – Mobの描画距離を無制限にするMinecraft MOD',
    description:
      'Living Horizonは、Mobの描画距離を無制限にするMinecraft MODです。すべてのMobとプレイヤーを、描画距離やシミュレーション距離の外でも、どんな距離でも最適化して描画します。VoxyやDistant Horizonsに対応。シングルプレイでもサーバーでも使えます。Fabric、Quilt、NeoForge、Forge用。現在ベータ版です。',
  },

  language: {
    label: '言語',
  },

  common: {
    download: 'ダウンロード',
    becomeTester: 'テスターになる',
    needsTesters: 'テスター募集中',
    tested: 'テスト済み',
    seenWorking: 'ワールドでの動作を確認済み',
    new: '新機能',
    beta: 'ベータ版',
    changelog: '更新履歴',
    logo: (name: string) => `${name}のロゴ`,
  },

  nav: {
    label: 'メイン',
    tag: 'ベータ',
    menu: 'メニュー',
    features: '機能',
    mods: 'MOD',
    modpacks: 'Modパック',
    faq: 'よくある質問',
    /** The links to the testing and support pages. */
    testing: 'テスト',
    support: '支援',
    download: (version: string) => `v${version}をダウンロード`,
  },

  pages: {
    mods: {
      title: '対応MOD',
      description:
        'Living Horizonと一緒に使えるMinecraft MOD、既知の問題があるMOD、まだ誰もテストしていないMODの一覧です。遠くのブロック、シェーダー、パフォーマンス、新しいMobのMODを掲載しています。',
    },
    modpacks: {
      title: 'Modパック',
      description:
        'Living Horizonを含むMinecraftのModパックと、CurseForgeやModrinthでのダウンロードリンク。',
    },
    changelog: { title: '更新履歴', description: 'Living Horizonの各バージョンとその変更点。' },
    testing: {
      title: 'テストビルド',
      description:
        'Living Horizonの次のバージョンを、リリース前に試せます。ゲームバージョンとローダーに合う最新のテストビルドをダウンロードして、変更内容を確かめてください。',
    },
    support: {
      title: 'プロジェクトを支援',
      description:
        'Living Horizonを支援する方法：寄付、GitHubでスター、自分の環境でテスト、貢献、そして紹介。',
    },
  },

  hero: {
    scene:
      'イラスト：夕暮れの丘。遠くに村人、動物、ウマに乗った人、ほかのプレイヤーがいて、空にはガンが飛んでいます。',
    news: 'Lodistance、Far View、Ecstaticにも対応',
    tagline: 'Mobの描画距離が、',
    taglineAccent: '無制限に。',
    lede: {
      before:
        'すべてのMobとすべてのプレイヤーを、描画距離やシミュレーション距離の外でも、どんな距離でも最適化して描画できるようになりました。',
      after: 'に対応し、そのMODが描画するブロックの上にも表示します。',
    },
    facts: 'プロジェクト概要',
    latest: '最新版',
    updated: '更新日',
    downloads: 'ダウンロード数',
    minecraft: 'Minecraft',
    loaders: 'ローダー',
    sourceCode: 'ソースコード',
    whatsNew: '最新情報',
    platforms: 'ダウンロード先',
  },

  concept: {
    eyebrow: 'できること',
    title: 'エンティティの描画距離の限界を超える。',
    accent: 'Mobもプレイヤーも、好きなだけ遠くまで。',
    text: 'Minecraftでは、数チャンク先でエンティティ（Mobとプレイヤー）が描画されなくなります。VoxyやDistant HorizonsなどのMODも、その先に描画するのはブロックだけです。Living Horizonは、エンティティを好きな距離まで、最適化して描画します。遠くでは簡略化画像になります。',
    diagram:
      '図：Living Horizonなしでは、Mobは描画距離の中でしか見えず、遠方の地形は空っぽです。ありでは、遠方の地形全体にMob、プレイヤー、鳥が見えます。',
    you: 'あなた',
    renderDistance: '描画距離 / シミュレーション距離',
    farTerrain: '遠方の地形 ·',
    without: { before: 'Living Horizon', mark: 'なし', after: '' },
    with: { before: 'Living Horizon', mark: 'あり', after: '' },
    empty: '空っぽ',
  },

  features: {
    eyebrow: '機能',
    title: '描画距離の先の',
    accent: 'エンティティを表示。',
    text: 'Mob、プレイヤー、オフラインのプレイヤー、鳥を、最適化して描画します。',
    stats: [
      { value: '512', label: 'ブロック（Mobのデフォルト）、最大で無制限' },
      { value: '6', label: '対応するMOD（VoxyやDistant Horizonsなど）' },
      { value: '0', label: 'ワールドへの変更' },
      { value: '14', label: '言語' },
    ],
    near: '近く：3DのMob',
    far: '遠く：簡略化画像',
    items: {
      mobs: {
        title: '遠くのMob',
        lines: bullets([
          [
            'ほかのMODのMobも含めて、すべてのMobを描画距離の外でも描画します。デフォルトは512ブロックで、',
            { em: 'Mobの描画距離' },
            'で最大',
            { em: '無制限' },
            'まで広げられます。',
          ],
          [
            'それぞれのMobは、あなたのゲームかサーバーが最後に見た場所に表示されます。近づくと、本物のMobに入れ替わります。',
          ],
          [
            'VoxyやDistant Horizonsなどの似たMODが描画するブロックの上でも機能します（',
            { link: 'compatibilitySection', text: '互換性' },
            'を参照）。',
          ],
          [
            '誰も探索していないチャンクにも、シード値から推測したMobがいます（',
            { em: '推測したMob' },
            '）。着いたときには違っていたり、いなくなっていたりすることがあります。',
          ],
          ['見た目だけです。Mobトラップ、スポーン、Mobの湧き上限は変わりません。'],
        ]),
        where:
          'シングルプレイでも、どのサーバーでも。サーバーにもMODがあれば、出会ったことのないMobまで。',
      },
      players: {
        title: '遠くのプレイヤー',
        lines: bullets([
          [
            'プレイヤーはデフォルトで4,000ブロック先まで描画されます。',
            { em: 'プレイヤーの描画距離' },
            'を',
            { em: '無制限' },
            'にすると、どんな距離でも描画されます。',
          ],
          [
            '何を共有するかはサーバーの管理者が選びます。どこまで共有するか、チームメイトだけにするか、どのプレイヤーやディメンションを隠すかを決められます（',
            { link: 'serverSettings', text: 'サーバーの設定' },
            'を参照）。',
          ],
          ['スペクテイターモードのプレイヤーと透明化したプレイヤーは、決して描画されません。'],
          ['MODを入れていないプレイヤーもサーバーに参加できます。'],
        ]),
        where: 'LANと、MOD入りのサーバーで。',
      },
      offline: {
        title: 'オフラインのプレイヤー',
        lines: bullets([
          [
            'ログアウトしたプレイヤーは、去った場所に表示され続けます。名前、',
            { em: '（オフライン）' },
            '、最後に見かけた日時も表示されます。',
          ],
          ['近くでは、歩き、座り、釣りをし、夜は眠ります。'],
          [
            '反応もします。あなたを見つめ、あなたがスニークするとスニークし、モンスターが近づくと盾を構えます。',
          ],
          ['見た目だけです。Mobは反応せず、あなたは押すことができます。'],
        ]),
        where:
          'シングルプレイでも、どのサーバーでも。サーバーにもMODがあれば、あなたが参加する前に去ったプレイヤーまで。',
      },
      birds: {
        title: '鳥',
        lines: bullets([
          ['空に鳥を追加します。鳥の群れ、ガン、猛禽類、カモメ、カモ、夜にはコウモリ。'],
          [
            'デフォルトで800ブロック先まで描画されます。',
            { em: '鳥の表示距離' },
            'で変更できます。',
          ],
          ['表示する鳥は', { em: '鳥の種類…' }, 'で選べます。'],
          ['見た目だけです。ほかの人には見えず、ワールドには何も追加されません。'],
        ]),
        where: 'シングルプレイでも、どのサーバーでも。',
      },
      light: {
        title: '最適化された描画',
        lines: bullets([
          [
            '遠くのMob、プレイヤー、乗り物、鳥は、3Dモデルの代わりに簡略化画像で描画されます。負荷がずっと小さいので、はるかに多く表示できます。',
          ],
          [
            '遠くのMobにAIはなく、シンプルなアニメーションだけで動きます。シミュレーション距離を下げても、遠くのMobが見えます。',
          ],
          [
            'デフォルトではオフの',
            { em: '目標FPS' },
            'でFPSを選ぶと、ゲームに余裕があるうちはMobを多く、重くなると少なく描画します。',
          ],
          [
            'Mobを多く描画するほど、FPSは下がります。',
            { em: 'ポテト' },
            'から',
            { em: 'ウルトラ' },
            'までの',
            { em: 'プリセット' },
            'で、すべてを一度に設定できます。',
          ],
          [
            '注意：',
            { em: '最大Mob数' },
            'と',
            { em: 'Mobの描画距離' },
            'を両方',
            { em: '無制限' },
            'にすると、ゲームがクラッシュすることがあります。',
          ],
        ]),
        where: 'すべてあなたのゲーム側で動きます。サーバーは位置を共有するだけです。',
      },
    },
  },

  compare: {
    title: 'ビフォー/アフター',
    tabs: 'シーン',
    shots: {
      valley: { title: '谷', text: '谷全体に広がるヒツジ、ウシ、ブタ。' },
      village: { title: '村', text: '1,500ブロック先の村。村人たちとアイアンゴーレムがいます。' },
      pillagers: { title: 'ピリジャー', text: '250ブロック先のピリジャーの巡回部隊。' },
      ghasts: { title: 'ネザー', text: '描画距離の外、溶岩の上のガスト。' },
      endermen: { title: 'ジ・エンド', text: 'ジ・エンドの島にいるエンダーマン。' },
      'offline-players': {
        title: 'オフラインのプレイヤー',
        text: 'プレイヤーがログアウトしたキャンプ：去った場所に表示され続けています。',
      },
      birds: { title: '鳥', text: '空を飛ぶ鳥の群れ。' },
      shaders: {
        title: 'シェーダー',
        text: '遠くの丘にいる動物。シェーダーパックあり。描画距離とシミュレーション距離は12。',
      },
      vanilla: {
        title: 'バニラ',
        text: '遠くの平原にいるウシとウマ。シェーダーなし。描画距離とシミュレーション距離は12。',
      },
    },
    shotWithout: (text: string) => `Living Horizonなしのゲーム内スクリーンショット。${text}`,
    shotWith: (text: string) => `Living Horizonありのゲーム内スクリーンショット。${text}`,
    badgeWithout: 'MODなし',
    badgeWith: 'Living Horizonあり',
    slider: '動かして、Living Horizonなしとありの景色を比べる',
  },

  clips: {
    'distance-comes-alive':
      '描画距離の先のMob。VoxyやDistant Horizonsが描画するブロックの上にいます。',
    'village-1500-blocks': '1,500ブロック先の村と村人たち。',
    'pillager-patrol': 'ピリジャーの巡回部隊に見つかる前に、こちらが見つけられます。',
    'wild-horses-spyglass': '望遠鏡で345ブロック先に見つけた野生のウマ。',
    'distance-is-yours': 'Mobの描画距離は自分で選べます。3,000ブロック、それ以上、または無制限。',
    'nether-ghasts': '描画距離の外、ネザーのガスト。',
    'nether-piglins': '溶岩の向こう岸にいるピグリン。',
    'endermen-islands':
      'ジ・エンドの遠くの島にいるエンダーマン。場所は推測で、実際にいる場所ではありません。',
    'distant-players': 'サーバーにもMODがあれば、友達をどんな距離でも描画。',
    'offline-players':
      'ログアウトしたプレイヤーは去った場所に残り、歩いたり、座ったり、眠ったりします。',
    birds: '空を飛ぶ鳥の群れ。',
    'works-with': 'Voxy、Distant Horizons、シェーダーパックと一緒に使えます。',
  },

  servers: {
    eyebrow: 'マルチプレイ',
    title: 'サーバーにインストールして',
    accent: 'どんな距離のプレイヤーも見よう。',
    text: 'サーバーにも同じファイルを入れてください。するとサーバーは、すべてのプレイヤー、その周りのMob、オフラインのプレイヤーを、MODを入れている全員と共有します。',
    cover: 'プレイヤーとMobの頭がずらりと並ぶ前に、Living Horizonのタイトル。',
    matrixTitle: '遊ぶ場所ごとに使える機能',
    matrixText:
      'シングルプレイではすべて使えます。サーバーでは、一部の機能を使うのにサーバー側のMODが必要です。',
    matrixLabel: 'プレイ環境ごとの機能',
    feature: '機能',
    places: ['シングルプレイ', 'LANワールド', 'MOD入りのサーバー', 'MODなしのサーバー'],
    rows: {
      mobs: '遠くのMob',
      players: '遠くのプレイヤー',
      offline: 'ログアウトしたプレイヤー',
      unexplored: 'シード値から推測したMob',
      birds: '鳥',
    },
    cells: {
      mobsMet: '出会ったMobのみ',
      offlineEven: '参加前に去ったプレイヤーも',
      offlineSeen: '去るのを見たプレイヤーのみ',
    },
    yes: '対応',
    no: '非対応',
    noOthers: 'ほかのプレイヤーなし',
    notApplicable: '該当なし',
    notes: {
      install: {
        title: 'サーバーのmodsフォルダーにjarを入れる',
        text: 'ゲームと同じファイルに加えて、FabricとQuiltではFabric APIも。設定は不要です。',
      },
      lan: {
        title: 'LAN：インストール不要',
        text: 'LANに公開したワールドは、ホストのゲームを通じてすべてを共有します。',
      },
      join: {
        title: '誰でも参加できる',
        text: 'MODを入れていないプレイヤーも参加できます。MODはそのプレイヤーには何も送りません。',
      },
      tell: {
        title: 'プレイヤーに伝えよう',
        text: 'サーバーは、全プレイヤーの位置をMODを入れているプレイヤーと共有します。',
      },
    },
  },

  compatibility: {
    eyebrow: '互換性',
    title: 'Voxy、Distant Horizonsなどに',
    accent: '対応。',
    text: '下のMODが描画するブロックの上に、Mobやプレイヤーが見えます。設定は不要です。どのMODもない場合は、ゲーム本来のブロックの上に、描画距離いっぱいまで見えます。',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'Mobとプレイヤーを、Distant Horizonsが描画するブロックの上に表示。バージョン2.3以降。',
      },
      voxy: { text: 'Mobとプレイヤーを、Voxyが描画するブロックの上に表示。シェーダーパックでも。' },
      lodistance: {
        text: 'Mobとプレイヤーを、Lodistanceが描画するブロックの上に表示。Fabric、Minecraft 26.3。OpenGLで、シェーダーなし。',
      },
      farView: {
        text: 'Mobを、Far Viewが描画するブロックの上に表示。ForgeとNeoForge、Minecraft 1.20.1〜1.21.4。',
      },
      ecstatic: {
        text: 'Mobを、Ecstaticが描画するブロックの上に表示。NeoForge、Minecraft 1.21.1、シングルプレイ。シェーダーなし。',
      },
      bobby: { text: 'サーバーの描画距離の先にBobbyが保持するブロックの上に、Mobとプレイヤー。' },
      iris: { text: 'PhotonやComplementary Unboundなどのシェーダーパックが使えます。' },
      vanilla: {
        title: 'バニラ',
        text: 'ほかのMODは不要です。シミュレーション距離を下げても、描画距離いっぱいまでMobとプレイヤーが見えます。',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'ほかのMODは？',
      text: (n: number) =>
        p(n, {
          other:
            '{n}個のMODを掲載中：シェーダー、パフォーマンス、新しいMob。動作するものと、まだ誰もテストしていないものがわかります。',
        }),
      link: '対応MODを見る',
    },
    request: {
      title: 'このようなMODをほかにも対応してほしい？',
      text: 'どのMODとゲームバージョンで遊んでいるか教えてください。GitHubに、記入するだけのIssueを用意しています。',
      link: 'リクエストする',
    },
    matrixTitle: 'Minecraftのバージョンとローダー',
    matrixText: 'ゲームバージョンとローダーごとにjarがひとつ。',
    /** Next to the "?" of the table: a link to report a build. */
    report: '試しましたか？報告してください',
    builds: (builds: number, range: string) =>
      p(builds, { other: `Minecraft ${range}用のファイルが{n}個。` }),
    keyUntested: '起動確認済み、テスター募集中',
    table: '互換性表',
    untested: 'ゲームは起動しますが、ワールドで動作するかどうかの報告はまだありません',
    noBuild: 'このバージョンのファイルなし',
    notAvailable: '利用不可',
    fallback: (range: string) =>
      `Minecraft ${range}、Fabric、Quilt、NeoForge（1.20.6以降）、Forgeに対応。`,
    fullTable: 'GitHubで表全体を見る',
    loaders: {
      fabric: 'Fabric APIが必要です。Mod Menuは任意。',
      quilt: 'Fabric API（QFAPI）が必要です。',
      neoforge: 'Minecraft 1.20.6から。ほかには何も不要です。',
      forge: 'ほかには何も不要です。',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: '参加しよう',
    title: 'MODはベータ版です。',
    accent: 'テストに協力してください。',
    test: {
      title: 'あなたの環境でテスト',
      text: 'ゲームバージョン、ローダー、MODの組み合わせでどう動いたか、良くても悪くても教えてください：どの報告も役に立ちます。',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          other: '{n}個のファイルが、まだ最初のテスターを待っています',
        }),
      report: '報告を送る',
      /** The link to the testing page. */
      builds: 'テストビルドを入手',
    },
    code: {
      title: '開発に参加',
      text: 'コード、修正、翻訳は、GitHubのプルリクエストで送ってください。AIも歓迎です。ただし、AIが書いたものを読み、理解し、テストしてください。',
      guide: 'コントリビューションガイド',
    },
    discord: {
      title: 'Discordに参加',
      text: '質問したり、助けを求めたり、最新情報を確認したりできます。',
      join: 'Discordに参加',
    },
  },

  changelog: {
    eyebrow: '最新の更新',
    title: '各バージョンの',
    accent: '変更点を見る。',
    text: 'GitHubにあるMODの更新履歴と同じ内容です。',
    textEnglish: 'GitHubにあるMODの更新履歴と同じ内容です（英語）。',
    latest: '最新',
    release: 'リリースページ',
    sides: { server: 'サーバー', client: 'クライアント' },
    kinds: { added: '追加', changed: '変更', fixed: '修正', compat: '互換性' },
    more: (n: number) => p(n, { other: 'さらに{n}件の変更を表示' }),
    failed: '更新履歴を読み込めませんでした。GitHubでいつでも見られます。',
    full: 'GitHubで更新履歴をすべて見る',
    releases: 'すべてのリリース',
    /** The link to the changelog page, on the home page. */
    every: 'すべてのバージョンを見る',
  },

  faq: {
    eyebrow: 'よくある質問',
    title: 'プレイヤーから',
    accent: 'いちばん多い質問。',
    text: 'ほかに質問がありますか？Discordで聞いてください。',
    groups: {
      how: '仕組み',
      compatibility: '互換性',
      performance: 'パフォーマンスと設定',
      multiplayer: 'マルチプレイ',
      downloads: 'ダウンロードとライセンス',
      ai: 'AI',
    },
    questions: questions({
      visual: {
        q: '見た目だけですか？Mobトラップは壊れませんか？',
        a: [
          [
            '見た目だけです。遠くのMobにAIはなく、攻撃することもできません。Mobトラップ、スポーン、Mobの湧き上限は変わりません。',
          ],
        ],
      },
      real: {
        q: '遠くのMobは本物ですか？それともランダムに置かれていますか？',
        a: [
          [
            'あなたのゲームかサーバーが最後に見た場所にいる、本物のMobです。その後に死んだり消えたりしたMobも、近づくまでは表示されることがあります。誰も探索していない土地のMobは、シード値から推測したものです。着いたときには違っていたり、いなくなっていたりすることがあります。',
          ],
        ],
      },
      simulation: {
        q: 'シミュレーション距離やエンティティ表示距離を上げるのと何が違いますか？',
        a: [
          [
            'Living Horizonは本物のMobを動かしません。シミュレーション距離を上げると、サーバーが動かすMobが増えて負荷が大きくなるうえ、送られてくるのは結局ある距離までです。Living Horizonは代わりにコピーを表示します。コピーはシンプルなアニメーションで動き、遠くでは簡略化画像になります（',
            { em: '簡略化エンティティ' },
            '）。',
          ],
        ],
      },
      range: {
        q: 'Mobやプレイヤーはどこまで表示されますか？',
        a: [
          [
            'Mobはデフォルトで512ブロック先まで表示され、',
            { em: 'Mobの描画距離' },
            'で最大',
            { em: '無制限' },
            'まで広げられます。プレイヤー、ボート、乗り物はデフォルトで4,000ブロック先まで表示され、',
            { em: 'プレイヤーの描画距離' },
            'と',
            { em: 'エンティティの描画距離' },
            'で変更できます。Mobが表示されるのは、あなたのゲームかサーバーが一度見てからです。誰も探索していない土地では、推測したMobが表示されます。',
          ],
        ],
      },
      mods: {
        q: '自分のMODでも動きますか？',
        a: [
          [
            'おそらく動きます。Voxy、Distant Horizons、Lodistance、Ecstatic、Bobby、Sodium、Iris、シェーダーパックに対応しています（',
            { link: 'compatibilitySection', text: '互換性' },
            'を参照）。Living Horizonは遠くのMob、プレイヤー、鳥を加えるだけで、ほかのMODがワールドを表示する方法は変えません。まだテストされていないMODは、GitHubの',
            { link: 'modCompatibility', text: 'mod compatibility' },
            'ラベルにまとめてあります。何か問題が起きたら、MODの名前とバージョンを書いて',
            { link: 'issues', text: 'Issue' },
            'を作成してください。',
          ],
        ],
      },
      modMobs: {
        q: 'ほかのMODのMobも遠くに表示されますか？',
        a: [
          [
            'はい。ただし、Minecraftとは作り方が違いすぎるMODのMobは表示されません。表示されないMobがあれば、',
            { link: 'issues', text: 'Issue' },
            'か',
            { link: 'discord', text: 'Discord' },
            'で、そのMODへの対応をリクエストしてください。',
          ],
        ],
      },
      farTerrain: {
        q: 'Voxy、Distant Horizons、Lodistance、Ecstaticは必要ですか？',
        a: [
          [
            'いいえ。なくても、遠くのMobやプレイヤーはゲーム本来のブロックの上に、描画距離いっぱいまで表示されます。どれかを入れれば、そのMODが描画するブロックの上にも表示されます。',
          ],
        ],
      },
      frameRate: {
        q: 'フレームレートは下がりますか？',
        a: [
          [
            '少しだけ：描画するMobが増えれば、フレームレートは下がります。ゲームが重くなったら、',
            { em: '簡略化Mob' },
            'と',
            { em: '簡略化エンティティ' },
            'をオンのままにして、低めの',
            { em: 'プリセット' },
            'を選んでください。',
            { em: '最大Mob数' },
            'と',
            { em: 'Mobの描画距離' },
            'を両方',
            { em: '無制限' },
            'にすると、ゲームがクラッシュすることがあります。',
          ],
        ],
      },
      choose: {
        q: '表示するものを選べますか？',
        a: [
          [
            'はい。',
            { em: 'Mobを表示' },
            '、',
            { em: 'プレイヤーを表示' },
            '、',
            { em: 'オフラインのプレイヤー' },
            '、',
            { em: '鳥を表示' },
            'で、それぞれをオン・オフできます。',
            { em: 'Mobとエンティティ…' },
            'では、Mobを1種類ずつ選べます。',
          ],
        ],
      },
      world: {
        q: 'ワールドを変更したり、チャンクを読み込んだりしますか？',
        a: [
          [
            'いいえ。ワールドは何も変更せず、チャンクも読み込みません。覚えた内容は専用のファイルに保存します：',
            { code: 'config' },
            'フォルダーと、サーバーが共有する分はワールドフォルダーの',
            { code: 'livinghorizon-positions.dat' },
            'です。MODを外しても、ワールドは元のままです。',
          ],
          ['サーバーでは、MODはそれを入れているプレイヤーにだけ位置を送ります。'],
        ],
      },
      server: {
        q: 'サーバーにもMODが必要ですか？',
        a: [
          [
            'いいえ。ほとんどの機能はシングルプレイで動き、MODを入れたままどのサーバーにも参加できます。ただし、ほかのプレイヤーを遠くから見るには、サーバーにもMODが必要です。その場合は、サーバーがさらに多くのMobやログアウトしたプレイヤーも共有します。',
            { link: 'serversSection', text: 'マルチプレイ' },
            'を参照してください。',
          ],
        ],
      },
      paper: {
        q: 'PaperやSpigotのサーバーでも動きますか？',
        a: [
          [
            'MODのないほかのサーバーと同じように、MODを入れたままプレイできます。ただし、MOD自体を入れられるのはFabric、Quilt、NeoForge、Forgeのサーバーだけなので、PaperやSpigotのサーバーは何も共有しません。Paper用プラグインについては',
            { link: 'paperPlugin', text: '#156' },
            'で話し合われています。',
          ],
        ],
      },
      nothing: {
        q: '遠くのMobやプレイヤーが見えません。なぜですか？',
        a: [
          {
            list: [
              [
                '遠くのプレイヤーを見るには、サーバーにもMODが必要です。また、共有するプレイヤーをサーバーの管理者が制限していることもあります（',
                { link: 'serverSettings', text: 'サーバーの設定' },
                'を参照）。',
              ],
              [
                'MODのないサーバーでは、出会ったMobだけが表示されます。VoxyかDistant Horizonsがあれば、推測したMobも表示されます。',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'チートに使えますか？サーバーで使ってもいいですか？',
        a: [
          [
            'ほかのプレイヤーを表示するのは、サーバーが許可している場合だけです。遠くのプレイヤーはMOD入りのサーバーでしか表示されず、何を共有するかはその管理者が決めます：距離、チームメイトだけにするか、どのプレイヤーやディメンションを隠すか。',
            { code: '"sharePlayers": false' },
            'で共有をオフにできます（',
            { link: 'serverSettings', text: 'サーバーの設定' },
            'を参照）。透明化したプレイヤーとスペクテイターモードのプレイヤーは決して共有されません。スニーク中のプレイヤーは、今のところ共有されます（',
            { link: 'sneaking', text: '#269' },
            '）。',
          ],
          [
            'ほかのサーバーでは、あなたのゲーム自身が見たものしか表示されません。MODはサーバーに何も送りません。ただし、MODに関するルールはサーバーごとに違うので、スタッフに確認してください。',
          ],
        ],
      },
      bedrock: {
        q: '統合版（Bedrock Edition）はありますか？',
        a: [['いいえ。Living HorizonはMinecraft Java Edition用のMODです。']],
      },
      version: {
        q: '自分のゲームバージョンに対応していません。今後対応しますか？',
        a: [
          [
            { link: 'discord', text: 'Discord' },
            'で、プレイしているバージョンとローダーを教えてください。次に何に対応するかを決める参考になります。',
          ],
        ],
      },
      modpack: {
        q: 'Modパックに入れてもいいですか？',
        a: [['はい。公式のファイルを使い、クレジットを記載してください。']],
      },
      abandoned: {
        q: 'プロジェクトが放棄されたらどうなりますか？',
        a: [
          [
            'ライセンスにその場合の取り決めがあります。プロジェクトが放棄されたと宣言されると（リポジトリがアーカイブされるか、READMEにそう書かれると）、ライセンスはGPLに変わり、クレジットを記載すれば誰でもプロジェクトを引き継げます。',
            { link: 'license', text: 'ライセンス' },
            'の第5条を参照してください。',
          ],
        ],
      },
      ai: {
        q: 'AIを使って作られていますか？',
        a: [
          [
            'はい、意図してそうしています。Living Horizonは何よりもまず私の実験の場で、AIをオーケストレーションするスキルをここで磨いています。AIは今やソフトウェア開発の一部で、いつか誰もがローカルで使えるようになります。それに備える必要があり、私はこのプロジェクトでそれをすることにしました。このMODを作ったのは、こういうMODがなく、自分が必要としていたからでもあります。',
          ],
          [
            'コードの多くはAIが書いています。MODの仕組みを決め、すべての変更をゲーム内でテストし、うまくいかないところを直すのは私です。仕組みはわかっています：インポスター、LOD、既成のアニメーションといった手法は、私の仕事であるゲーム開発ではよくあるものです。AIがなければ、このプロジェクトは存在しえませんでした：4つのローダーと約15のMinecraftバージョンで、ほかの多くのMODと一緒に動き、バージョンごとに調整や修正がたくさんあります。',
          ],
          [
            'このプロジェクトで一番学んだのは自動化です：何を自動化できるか、プロジェクトをどう組み立てるか、AIに何ができて何ができないか。作り上げたものはすべて理解していて、その構造を常に見直しています。AIにすべてを任せてもうまくいきません：知識を持ち、AIを導く必要があります。このようなプロジェクトは、まだ誰にでもできるものではありません。それでも時間はかかります：テスト、読むこと、自動化が何をしているかの理解、そして多くの検討です。',
          ],
          [
            '抵抗を感じる人がいるのはわかります。でも、かつてのソフトウェア開発はもう終わりました。私自身も2017年からCall of Duty: Black Ops IIIのモッダーでした：私のMODはSteamワークショップで100万回以上ダウンロードされています（',
            { link: 'portfolio', text: 'ポートフォリオ' },
            'を参照）。残念ながら、進歩にはついていかなければなりません。',
          ],
        ],
      },
      modrinth: {
        q: 'なぜModrinthにはもうないのですか？',
        a: [
          [
            'Living HorizonはModrinthに限定公開で置かれていました。もう一度公開にしてほしいとお願いしたところ、この二度目の申請のあと、Modrinthはプロジェクトを却下しました：もうModrinthからはまったくアクセスできません。復活できないか、今Modrinthと話し合っています。',
          ],
          [
            'それまでは、',
            { link: 'curseforge', text: 'CurseForge' },
            '、',
            { link: 'nexus', text: 'Nexus Mods' },
            '、',
            { link: 'releases', text: 'GitHubのリリースページ' },
            'に同じファイルがあります。Modrinthから入手していたみなさん、ごめんなさい：もう一度お願いするべきではありませんでした。',
          ],
          [
            '却下は、危険という意味ではありません。コードは',
            { link: 'github', text: 'GitHubリポジトリ' },
            'で公開されていて、GitHubがすべてのリリースをそこからビルドし、そのビルドログも公開されています。このMODには、インターネットに接続する独自のコードはありません。',
          ],
        ],
      },
    }),
    ask: 'Discordで質問',
    copyLink: 'リンクをコピー',
    copied: 'リンクをコピーしました',
    issue: 'Issueを作成',
  },

  download: {
    eyebrow: 'ダウンロード',
    title: 'Living Horizonを',
    accent: '手に入れよう',
    text: {
      before: '無料です。ゲームバージョンとローダーを選び、ファイルを',
      after: 'フォルダーに入れてください。',
    },
    latest: '最新リリース',
    version: 'Minecraftのバージョン',
    loader: 'ローダー',
    needs: { before: '·', after: 'が必要' },
    untested:
      'このファイルでゲームは起動しますが、ワールドで動作するかどうかの報告はまだありません',
    jar: 'jarをダウンロード',
    releasePage: 'リリースページから入手',
    sameJar: '同じjarをサーバーにも',
    pick: 'リリースページかCurseForgeでファイルを選んでください。',
    total: 'ダウンロード数（全プラットフォーム）',
    count: (n: number) => p(n, { other: '{n}回ダウンロード' }),
    noCount: 'ダウンロード数は取得できません',
    soon: '近日公開',
    checking: '確認中…',
    everyFile: 'すべてのファイル',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { other: '{n}件のModパック' }),
  },

  modpacks: {
    eyebrow: 'Modパック',
    title: 'Living Horizon入りの',
    accent: 'Modパック。',
    text: 'あなたが作ったModパックも、自動でここに表示されます。',
    by: (authors: string) => `作者: ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `${platform}でダウンロード`,
    none: 'Living Horizonを含むModパックはまだありません。あなたのパックが最初になるかもしれません。',
    loading: 'Modパックを読み込み中…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { other: 'Modパックを{n}件すべて見る' }),
  },

  mods: {
    eyebrow: '互換性',
    title: 'あなたのMODと',
    accent: '一緒に使えますか？',
    text: '動作するMOD、既知の問題があるMOD、まだ誰もテストしていないMODがわかります。一覧はテストのたびに増えます。メモは英語です。',
    search: 'MODを検索',
    filter: 'ステータスで絞り込む',
    all: 'すべて',
    status: { works: '動作', issue: '既知の問題', untested: '未テスト' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'シェーダーパック',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform}のページ`,
    none: '検索に一致するMODはありません。',
    missing: {
      title: '載っていないMODがありますか？',
      text: 'Living Horizonと一緒にどう動くか、良くも悪くも教えてください。どの報告も助けになります。',
      link: 'MODについて教える',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: '一覧を読み込めませんでした。GitHubでいつでも見られます。',
    failedLink: 'GitHubで一覧を見る',
  },

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'テスト',
    title: '次のバージョンを試そう、',
    accent: 'リリースより先に。',
    text: 'テストビルドは変更の準備ができるとすぐ、すべてのゲームバージョンとローダー向けに出ます。見つけたことを教えてください。みなさんの報告でリリースの時期が決まります。',
    latest: '最新のテストビルド',
    badge: 'テストビルド',
    warning:
      'このバージョンは未完成で、不具合が起きるかもしれません。試す前にワールドをバックアップしてください。',
    version: 'Minecraftのバージョン',
    loader: 'ローダー',
    download: 'jarをダウンロード',
    allFiles: 'GitHubのすべてのファイル',
    notes: 'このビルドの内容',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'GitHubのビルドからそのまま、英語で表示しています。',
    previous: '以前のテストビルド',
    none: '今はテストビルドがありません。次のビルドは公開され次第ここに表示されます。',
    report: {
      title: '問題を見つけましたか？',
      text: 'ゲームバージョン、ローダー、MOD、そして見たことを書いてIssueを作成してください。',
      link: 'Issueを作成',
    },
    discord: {
      title: 'テスターに参加しよう',
      text: 'テストビルドはすべてDiscordで告知され、テスターがそこで見つけたことを共有しています。',
      link: 'Discordに参加',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'プロジェクトを支援',
    title: 'Living Horizonを',
    accent: '支援する。',
    text: 'このMODは無料で、空いた時間に作られています。寄付で、または下の方法で無料で支援できます。',
    donate: {
      title: '寄付する',
      text: '寄付はMODに費やす時間に充てられます：新機能、修正、そしてより多くのバージョンへの対応です。',
    },
    others: 'ほかの支援方法',
    star: {
      title: 'GitHubでスターを付ける',
      text: 'スターがあると、ほかのプレイヤーがプロジェクトを見つけやすくなります。',
      link: 'GitHubでスターを付ける',
    },
    test: {
      title: '自分の環境でテストする',
      text: 'お使いのゲームバージョン、ローダー、MODでどう動いたか、良くても悪くても教えてください。',
      link: '報告を送る',
    },
    contribute: {
      title: '翻訳や貢献をする',
      text: 'コード、修正、翻訳は、GitHubのプルリクエストで送ってください。',
      link: 'コントリビューションガイド',
    },
    share: {
      title: '紹介する',
      text: 'スクリーンショットを共有したり、友だちに話したり、次に見たいものをDiscordで教えてください。',
      link: 'Discordに参加',
    },
    thanks: 'Living Horizonで遊んでいただき、ありがとうございます。',
  },

  footer: {
    tagline:
      'Mobの描画距離が無制限に。Minecraft Java Edition用のMODです。ゲームにも、サーバーにも。',
    beta: 'ベータ版：バグがあるかもしれません。見つけたら教えてください。',
    project: 'プロジェクト',
    docs: 'ドキュメント',
    license: 'ライセンス',
    community: 'コミュニティ',
    bug: 'バグを報告',
    contribute: '開発に参加',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Modパック一覧の提供:', after: '' },
    official:
      'Minecraftの公式製品ではありません。MojangまたはMicrosoftから承認されておらず、関連もありません。',
  },
};
