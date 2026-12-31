import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('ja');

export const ja: Messages = {
  meta: {
    title: 'Living Horizon – 遠くのMobとプレイヤーを表示するMinecraft MOD',
    description:
      'Living Horizonは、描画距離のはるか先にいるMob、プレイヤー、鳥を表示するMinecraft MODです。Distant HorizonsやVoxyの地形の上にも表示します。シングルプレイ、LAN、サーバーに対応。Fabric、Quilt、NeoForge、Forge用。現在ベータ版です。',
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
        'Living Horizonと一緒に使えるMinecraft MOD、既知の問題があるMOD、まだ誰もテストしていないMODの一覧です。遠方の地形、シェーダー、パフォーマンス、新しいMobのMODを掲載しています。',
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
    news: 'Lodistance、Far View、Ecstaticの地形にも対応',
    tagline: '遠くに',
    taglineAccent: '命を吹き込む。',
    lede: {
      before:
        'Mob、鳥、ほかのプレイヤーが、描画距離のはるか先でも見えます。ゲーム本来の地形の上でも、',
      after: 'の遠方の地形の上でも。シングルプレイ、LAN、サーバーで使えます。',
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
    title: '描画距離の先のMobが、',
    accent: '好きなだけ遠くまで見える。',
    text: 'Minecraftでは、数チャンク先でMobやプレイヤーが表示されなくなります。遠方の地形のMODを入れても、その先の土地は空っぽのままです。Living Horizonは、Mobやプレイヤーを好きな距離まで、ゲームに負担の少ない簡略化画像で表示します。',
    diagram:
      '図：Living Horizonなしでは、Mobは描画距離の中でしか見えず、遠方の地形は空っぽです。ありでは、遠方の地形全体に、地平線までMob、プレイヤー、鳥が見えます。',
    you: 'あなた',
    renderDistance: '描画距離 / シミュレーション距離',
    farTerrain: '遠方の地形 ·',
    horizon: '地平線',
    without: { before: 'Living Horizon', mark: 'なし', after: '' },
    with: { before: 'Living Horizon', mark: 'あり', after: '' },
    empty: '空っぽ',
  },

  features: {
    eyebrow: '機能',
    title: '描画距離の先で生きる、',
    accent: 'すべてのもの。',
    text: 'Mob、プレイヤー、オフラインのプレイヤー、鳥。いつもオンにしておけるほど軽く動きます。',
    stats: [
      { value: '512', label: 'ブロック（Mobのデフォルト）、最大で無制限' },
      { value: '6', label: '対応する遠方の地形のMOD' },
      { value: '0', label: 'ワールドへの変更' },
      { value: '14', label: '言語' },
    ],
    near: '近く：完全なMob',
    far: '遠く：簡略化画像',
    items: {
      mobs: {
        title: '遠くのMob',
        lines: bullets([
          [
            'ほかのMODのMobも含めて、描画距離のはるか先のMobが見えます。デフォルトは512ブロックで、',
            { em: 'Mobの描画距離' },
            'で最大',
            { em: '無制限' },
            'まで広げられます。',
          ],
          [
            'それぞれのMobは、あなたのゲームかサーバーが最後に見た場所に表示されます。近づくと、本物のMobに入れ替わります。',
          ],
          [
            'VoxyやDistant Horizonsなど、遠方の地形のMODが表示する地形の上を歩きます（',
            { link: 'compatibilitySection', text: '互換性' },
            'を参照）。',
          ],
          [
            '誰も探索していない土地にも、シード値から推測したMobがいます（',
            { em: '推測したMob' },
            '）。着いたときには違っていたり、いなくなっていたりすることがあります。',
          ],
          [
            '見た目だけのものです。トラップ、スポーン、Mobの湧き上限は、MODなしのときと同じように働きます。',
          ],
        ]),
        where: 'どこでも。MOD入りのサーバーなら、出会ったことのないMobまで。',
      },
      players: {
        title: '遠くのプレイヤー',
        lines: bullets([
          [
            'ほかのプレイヤーが、スキン、装備、乗っているものと一緒に遠くからでも見えます。デフォルトは4,000ブロックで、',
            { em: 'プレイヤーの描画距離' },
            'で最大',
            { em: '無制限' },
            'まで広げられます。',
          ],
          ['ウマに乗る姿、ボートをこぐ姿、エリトラで滑空する姿も見えます。'],
          [
            '何を共有するかはサーバーの管理者が選びます。どこまで共有するか、チームメイトだけにするか、どのプレイヤーやディメンションを隠すかを決められます（',
            { link: 'serverSettings', text: 'サーバーの設定' },
            'を参照）。',
          ],
          [
            'スペクテイターモードのプレイヤーと透明化したプレイヤーは、決して表示されません。MODを入れていないプレイヤーも参加できます。',
          ],
        ]),
        where: 'LANと、MOD入りのサーバーで。',
      },
      offline: {
        title: 'オフラインのプレイヤー',
        lines: bullets([
          [
            'ログアウトしたプレイヤーは去った場所に残ります。名前、',
            { em: '（オフライン）' },
            '、最後に見かけた日時が表示されます。',
          ],
          ['散歩し、座り、釣りをし、雨宿りをして、夜は眠ります。'],
          [
            'あなたを見つめ返し、あなたがスニークするとスニークし、モンスターが近づくと盾を構えます。',
          ],
          ['見た目だけのものです。Mobは反応せず、歩いてぶつかると押しのけることができます。'],
        ]),
        where: 'どこでも。MOD入りのサーバーなら、あなたが参加する前に去ったプレイヤーまで。',
      },
      birds: {
        title: '鳥',
        lines: bullets([
          [
            'V字に並ぶガンから海辺のカモメまで、さまざまな鳥が空を飛びます。夜にはコウモリが現れます。',
          ],
          ['木、屋根、畑、浜辺、池に降り立ち、近づくと散らばって飛び立ちます。'],
          ['あなたにだけ見えます。ワールドには何も追加されません。'],
          ['飛ばす種類は', { em: '鳥の種類…' }, 'で選べます。'],
        ]),
        where: 'どこでも。設定は不要です。',
      },
      light: {
        title: '簡略化画像とパフォーマンス',
        lines: bullets([
          [
            '遠くのMob、乗り物、プレイヤー、鳥は簡略化画像になります。描画がずっと軽いので、はるかに多く表示できます。',
          ],
          [
            '周りを歩くと画像もなめらかに向きを変え、Photonなどのシェーダーパックでは、ワールドのほかの部分と同じように照らされます。',
          ],
          [
            '遠くのMobにAIはなく、シンプルなアニメーションだけで動きます。シミュレーション距離を下げても、生きた世界が見えます。',
          ],
          [
            { em: 'ポテト' },
            'から',
            { em: 'ウルトラ' },
            'までの',
            { em: 'プリセット' },
            'で、すべてを一度に設定できます。注意：',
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
    eyebrow: 'ビフォー/アフター',
    title: '同じ景色を、',
    accent: 'MODなしとありで。',
    text: 'ハンドルをドラッグしてください。左では遠くが空っぽで、右ではMob、プレイヤー、鳥でいっぱいです。',
    tabs: 'シーン',
    shots: {
      valley: { title: '谷', text: 'ヒツジ、ウシ、ブタの群れが谷を埋めています。' },
      village: { title: '村', text: '1,500ブロック先の村。村人たちとアイアンゴーレムがいます。' },
      pillagers: { title: 'ピリジャー', text: '250ブロック先の尾根に、ピリジャーの巡回部隊。' },
      ghasts: { title: 'ネザー', text: '描画距離のはるか向こうで、ガストが溶岩の上を漂います。' },
      endermen: { title: 'ジ・エンド', text: 'ジ・エンドの島をエンダーマンが歩き回ります。' },
      'offline-players': {
        title: 'オフラインのプレイヤー',
        text: 'プレイヤーがログアウトしたキャンプ：去った場所で暮らし続けています。',
      },
      birds: { title: '鳥', text: '鳥の群れが空を渡ります。' },
      shaders: {
        title: 'シェーダー',
        text: 'シェーダーパックあり、描画距離とシミュレーション距離は12。遠くの丘に動物が見えます。',
      },
      vanilla: {
        title: 'バニラ',
        text: 'シェーダーなし、描画距離とシミュレーション距離は12。ウシとウマの群れが遠くの平原を埋めています。',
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
      '描画距離の向こうでも、VoxyやDistant Horizonsの地形の上でMobは生き続けます。',
    'village-1500-blocks': '1,500ブロック先の村と村人たち。',
    'pillager-patrol': 'ピリジャーの巡回部隊に見つかる前に、こちらが見つけられます。',
    'wild-horses-spyglass': '望遠鏡で、何百ブロックも先の野生のウマを見つけられます。',
    'distance-is-yours': 'Mobをどこまで見るかは自由：3,000ブロックでも、もっと先でも、無制限でも。',
    'nether-ghasts': '描画距離のはるか向こうで、ガストがネザーを漂います。',
    'nether-piglins': '溶岩の向こう岸にいるピグリン。',
    'endermen-islands':
      'ジ・エンドの遠くの島にいるエンダーマン。場所は推測で、実際にいる場所ではありません。',
    'distant-players': 'サーバーにもMODがあれば、友達はどれだけ離れていても見えます。',
    'offline-players': 'ログアウトしたプレイヤーは去った場所に残り、暮らし続けます。',
    birds: '鳥の群れが空を渡ります。',
    'works-with': 'Voxy、Distant Horizons、シェーダーパックと一緒に使えます。',
  },

  servers: {
    eyebrow: 'マルチプレイ',
    title: 'サーバーにインストールして',
    accent: '遠くのプレイヤーを見よう。',
    text: 'サーバーにも同じファイルを入れます。するとサーバーは、すべてのプレイヤー、その周りのMob、オフラインのプレイヤーを、MODを入れている全員と共有します。',
    cover: 'プレイヤーとMobの頭がずらりと並ぶ前に、Living Horizonのタイトル。',
    matrixTitle: '見えるものは遊ぶ場所で変わる',
    matrixText:
      'シングルプレイではすべて使えます。サーバーでは、一部の機能を使うのにサーバー側のMODが必要です。',
    matrixLabel: 'プレイ環境ごとの機能',
    feature: '機能',
    places: ['シングルプレイ', 'LANワールド', 'MOD入りのサーバー', 'MODなしのサーバー'],
    rows: {
      mobs: '地平線のMob',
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
    title: '一緒に使える',
    accent: '遠方の地形のMOD。',
    text: '下のMODの遠方の地形の上に、Mobやプレイヤーが見えます。設定は不要です。どのMODもない場合は、ゲーム本来の地形の上に、描画距離いっぱいまで見えます。',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: { text: 'バージョン2.3以降。Mobとプレイヤーがその地形の上に。' },
      voxy: { text: 'Mobとプレイヤーがその地形の上に。シェーダーパックでも。' },
      lodistance: {
        text: 'Fabric、Minecraft 26.3。Mobとプレイヤーがその地形の上に。OpenGLで、シェーダーなし。',
      },
      farView: { text: 'ForgeとNeoForge、Minecraft 1.20.1〜1.21.4。Mobがその地形の上に。' },
      ecstatic: {
        text: 'NeoForge、Minecraft 1.21.1、シングルプレイ。Mobがその地形の上に。シェーダーなし。',
      },
      bobby: { text: 'サーバーの描画距離の先にBobbyが保持する地形の上に、Mobとプレイヤー。' },
      iris: { text: 'PhotonやComplementary Unboundなどのシェーダーパックが使えます。' },
      vanilla: {
        title: 'バニラ',
        text: '遠方の地形のMODは不要です。シミュレーション距離を下げても、描画距離いっぱいまで生きた世界が見えます。',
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
      title: 'あなたの遠方の地形のMODにも対応してほしい？',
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
    title: 'プレイヤーと一緒に作る、',
    accent: 'ベータ版。',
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
      text: '質問、ニュース、スクリーンショット、サポート。作者やほかのプレイヤーと一緒に。',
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
    title: '気になることは？',
    accent: 'ここで答えます。',
    text: 'プレイヤーからよく寄せられる質問です。ほかに聞きたいことは、Discordでどうぞ。',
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
            '見た目だけです。遠くのMobにAIはなく、攻撃することもできません。トラップ、スポーン、Mobの湧き上限は、MODなしのときと同じように働きます。',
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
            'いいえ。なくても、遠くのMobやプレイヤーはゲーム本来の地形の上に、描画距離いっぱいまで表示されます。どれかを入れれば、その遠方の地形の上にも表示されます。',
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
    title: 'すでに',
    accent: 'Modパックに収録。',
    text: 'Living Horizonを含むModパックです。あなたが作ったModパックも、自動でここに表示されます。',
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
    title: 'Living Horizonの',
    accent: '成長を支えてください。',
    text: 'Living Horizonは無料で、空いた時間に作られています。寄付でも数分の時間でも、どんな助けも開発を続ける力になります。',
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
    tagline: '遠くに命を吹き込む。Minecraft Java Edition用のMODです。ゲームにも、サーバーにも。',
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
