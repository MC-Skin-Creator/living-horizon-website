import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('pt-BR');

export const ptBR: Messages = {
  meta: {
    title: 'Living Horizon – Mod de Minecraft para criaturas e jogadores distantes',
    description:
      'Living Horizon é um mod de Minecraft que mostra criaturas, jogadores e aves muito além da sua distância de renderização, inclusive no terreno do Distant Horizons e do Voxy. No modo um jogador, em LAN e em servidores. Para Fabric, Quilt, NeoForge e Forge. Agora em beta.',
  },

  language: {
    label: 'Idioma',
  },

  common: {
    download: 'Baixar',
    becomeTester: 'Seja um testador',
    needsTesters: 'Precisa de testadores',
    tested: 'Testado',
    seenWorking: 'Visto funcionando em um mundo',
    new: 'Novo',
    beta: 'Beta',
    changelog: 'Novidades',
    logo: (name: string) => `Logo do ${name}`,
  },

  nav: {
    label: 'Principal',
    tag: 'beta',
    menu: 'Menu',
    features: 'Recursos',
    mods: 'Mods',
    modpacks: 'Modpacks',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: 'Testes',
    support: 'Apoiar',
    download: (version: string) => `Baixar v${version}`,
  },

  pages: {
    mods: {
      title: 'Mods compatíveis',
      description:
        'Os mods de Minecraft que funcionam com o Living Horizon, os que têm um problema conhecido e os que ninguém testou ainda: terreno distante, shaders, desempenho e novas criaturas.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Os modpacks de Minecraft que incluem o Living Horizon, com os links de download no CurseForge e no Modrinth.',
    },
    changelog: {
      title: 'Novidades',
      description: 'Cada versão do Living Horizon e o que mudou nela.',
    },
    testing: {
      title: 'Versões de teste',
      description:
        'Experimente a próxima versão do Living Horizon antes do lançamento: baixe a versão de teste mais recente para a sua versão do jogo e o seu loader, e veja o que ela traz.',
    },
    support: {
      title: 'Apoie o projeto',
      description:
        'Formas de ajudar o Living Horizon: doar, dar uma estrela no GitHub, testar na sua configuração, contribuir ou falar sobre ele.',
    },
  },

  hero: {
    scene:
      'Ilustração: colinas ao entardecer, com aldeões, animais, cavaleiros e outros jogadores ao longe, e gansos no céu.',
    news: 'Agora no terreno do Lodistance, do Far View e do Ecstatic',
    tagline: 'Dá vida',
    taglineAccent: 'à distância.',
    lede: {
      before:
        'Veja criaturas, aves e outros jogadores de longe, no terreno do próprio jogo ou no terreno distante do',
      after:
        ', muito além da sua distância de renderização. No modo um jogador, em LAN e em servidores.',
    },
    facts: 'O projeto em resumo',
    latest: 'Última',
    updated: 'Atualizado',
    downloads: 'Downloads',
    minecraft: 'Minecraft',
    loaders: 'Loaders',
    /** The hero's buttons, after Download: the GitHub repository and the changelog page. */
    sourceCode: 'Código-fonte',
    whatsNew: 'Novidades',
    /** Beside the facts: the platforms the mod can be downloaded from. */
    platforms: 'Disponível em',
  },

  concept: {
    eyebrow: 'O que ele faz',
    title: 'Veja criaturas além da sua distância de renderização,',
    accent: 'até onde você quiser.',
    text: 'O Minecraft para de mostrar criaturas e jogadores a poucos chunks de distância, e os mods de terreno distante deixam vazia a paisagem além disso. O Living Horizon os mostra até onde você escolher, como imagens simplificadas que são leves para o seu jogo.',
    diagram:
      'Diagrama: sem o Living Horizon, você só vê criaturas dentro da sua distância de renderização, e o terreno distante fica vazio. Com ele, você vê criaturas, jogadores e aves por todo o terreno distante, até o horizonte.',
    you: 'Você',
    renderDistance: 'Distância de renderização / de simulação',
    farTerrain: 'Terreno distante ·',
    horizon: 'Horizonte',
    without: { before: '', mark: 'Sem', after: 'Living Horizon' },
    with: { before: '', mark: 'Com', after: 'Living Horizon' },
    empty: 'vazio',
  },

  features: {
    eyebrow: 'Recursos',
    title: 'Tudo o que vive',
    accent: 'além da sua distância de renderização.',
    text: 'Criaturas, jogadores, jogadores offline e aves, leves o bastante para deixar tudo ligado o tempo todo.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      { value: '512', label: 'blocos para criaturas por padrão, até Ilimitada' },
      { value: '6', label: 'mods de terreno distante compatíveis' },
      { value: '0', label: 'mudanças no seu mundo' },
      { value: '14', label: 'idiomas' },
    ],
    near: 'De perto: a criatura completa',
    far: 'De longe: uma imagem simplificada',
    /** Each card: its title, short lines as the changelog writes them, and where it works. */
    items: {
      mobs: {
        title: 'Criaturas distantes',
        lines: bullets([
          [
            'Você vê criaturas muito além da sua distância de renderização, inclusive as de outros mods: 512 blocos por padrão, até ',
            { em: 'Ilimitada' },
            ' com ',
            { em: 'Distância das criaturas' },
            '.',
          ],
          [
            'Cada uma aparece onde o seu jogo ou o servidor a viu pela última vez. A criatura real assume o lugar dela quando você chega perto.',
          ],
          [
            'Elas andam no terreno do Voxy, do Distant Horizons e de outros mods de terreno distante (veja ',
            { link: 'compatibilitySection', text: 'Compatibilidade' },
            ').',
          ],
          [
            'As terras que ninguém explorou também têm criaturas, adivinhadas a partir da semente (',
            { em: 'Criaturas adivinhadas' },
            '). Elas podem ser diferentes, ou não estar mais lá, quando você chegar.',
          ],
          [
            'Elas são só visuais: as farms, a geração de criaturas e o limite de criaturas funcionam como sem o mod.',
          ],
        ]),
        where: 'Em todo lugar. Em um servidor com o mod, até criaturas que você nunca encontrou.',
      },
      players: {
        title: 'Jogadores distantes',
        lines: bullets([
          [
            'Você vê os outros jogadores de longe, com a skin, o equipamento e a montaria: 4.000 blocos por padrão, até ',
            { em: 'Ilimitada' },
            ' com ',
            { em: 'Distância dos jogadores' },
            '.',
          ],
          ['Você os vê a cavalo, de bote ou planando com élitros.'],
          [
            'O dono do servidor escolhe o que é compartilhado: até que distância, só com os colegas de equipe, e quais jogadores e dimensões ficam escondidos (veja as ',
            { link: 'serverSettings', text: 'configurações do servidor' },
            ').',
          ],
          [
            'Jogadores no modo espectador e jogadores invisíveis nunca aparecem. Jogadores sem o mod ainda podem entrar.',
          ],
        ]),
        where: 'Em LAN e em servidores com o mod.',
      },
      offline: {
        title: 'Jogadores offline',
        lines: bullets([
          [
            'Os jogadores que saem do jogo ficam onde estavam, com o nome, ',
            { em: '(offline)' },
            ' e quando foram vistos pela última vez.',
          ],
          ['Eles passeiam, sentam, pescam, se abrigam da chuva e dormem à noite.'],
          [
            'Eles olham de volta para você, se agacham quando você se agacha e erguem o escudo quando monstros chegam perto.',
          ],
          [
            'Eles são só visuais: as criaturas os ignoram, e você os tira do seu caminho andando contra eles.',
          ],
        ]),
        where: 'Em todo lugar. Em um servidor com o mod, até os que saíram antes de você entrar.',
      },
      birds: {
        title: 'Aves',
        lines: bullets([
          [
            'Aves de todo tipo voam sobre a paisagem, dos gansos em V às gaivotas no litoral. À noite, aparecem os morcegos.',
          ],
          [
            'Elas pousam em árvores, telhados, campos, praias e lagos, e se espalham quando você chega perto.',
          ],
          ['Só você as vê: nada é adicionado ao seu mundo.'],
          ['Em ', { em: 'Tipos de aves...' }, ', você escolhe quais voam.'],
        ]),
        where: 'Em todo lugar, nada para configurar.',
      },
      light: {
        title: 'Imagens simplificadas e desempenho',
        lines: bullets([
          [
            'De longe, criaturas, veículos, jogadores e aves viram imagens simplificadas. Elas custam muito menos para desenhar, então você pode ver muitas mais.',
          ],
          [
            'As imagens giram com suavidade enquanto você anda em volta delas, e pacotes de shaders como o Photon as iluminam como o resto do mundo.',
          ],
          [
            'As criaturas distantes não têm IA, só animações simples: você pode diminuir a distância de simulação e ainda ver um mundo vivo.',
          ],
          [
            'Uma ',
            { em: 'Predefinição' },
            ', de ',
            { em: 'Batata' },
            ' a ',
            { em: 'Ultra' },
            ', ajusta tudo de uma vez. Cuidado: ',
            { em: 'Máx. de criaturas' },
            ' e ',
            { em: 'Distância das criaturas' },
            ' os dois em ',
            { em: 'Ilimitado' },
            ' podem fazer o jogo travar e fechar.',
          ],
        ]),
        where: 'Tudo roda no seu jogo. O servidor só compartilha posições.',
      },
    },
  },

  compare: {
    eyebrow: 'Antes / depois',
    title: 'A mesma vista,',
    accent: 'sem e com o mod.',
    text: 'Arraste o controle: ao longe, tudo está vazio à esquerda e cheio de criaturas, jogadores e aves à direita.',
    tabs: 'Cenas',
    shots: {
      valley: { title: 'Vale', text: 'Rebanhos de ovelhas, vacas e porcos enchem o vale.' },
      village: {
        title: 'Vila',
        text: 'Uma vila a 1.500 blocos, com seus aldeões e o golem de ferro deles.',
      },
      pillagers: {
        title: 'Saqueadores',
        text: 'Uma patrulha de saqueadores em uma crista, a 250 blocos.',
      },
      ghasts: {
        title: 'Nether',
        text: 'Ghasts flutuam sobre a lava, muito além da sua distância de renderização.',
      },
      endermen: { title: 'End', text: 'Endermen vagam por uma ilha do End.' },
      'offline-players': {
        title: 'Jogadores offline',
        text: 'Um acampamento cujos jogadores saíram do jogo: eles continuam vivendo onde estavam.',
      },
      birds: { title: 'Aves', text: 'Bandos de aves cruzam o céu.' },
      shaders: {
        title: 'Shaders',
        text: 'Com um pacote de shaders e as distâncias de renderização e de simulação em 12: animais aparecem nas colinas distantes.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Sem shaders e com as distâncias de renderização e de simulação em 12: rebanhos de vacas e cavalos enchem as planícies distantes.',
      },
    },
    shotWithout: (text: string) => `Captura de tela do jogo sem o Living Horizon. ${text}`,
    shotWith: (text: string) => `Captura de tela do jogo com o Living Horizon. ${text}`,
    badgeWithout: 'Sem o mod',
    badgeWith: 'Com o Living Horizon',
    slider: 'Mova para comparar a vista sem e com o Living Horizon',
  },

  clips: {
    'distance-comes-alive':
      'As criaturas continuam vivendo além da sua distância de renderização, no terreno do Voxy ou do Distant Horizons.',
    'village-1500-blocks': 'Uma vila e seus aldeões, a 1.500 blocos.',
    'pillager-patrol': 'Veja uma patrulha de saqueadores antes que ela veja você.',
    'wild-horses-spyglass': 'Encontre um cavalo selvagem com a luneta, a centenas de blocos.',
    'distance-is-yours':
      'Você escolhe até onde vê as criaturas: 3.000 blocos, mais ou sem limite nenhum.',
    'nether-ghasts': 'Ghasts flutuam pelo Nether, muito além da sua distância de renderização.',
    'nether-piglins': 'Piglins do outro lado da lava.',
    'endermen-islands':
      'Endermen nas ilhas distantes do End: uma suposição, não a posição real deles.',
    'distant-players':
      'Seus amigos continuam à vista a qualquer distância, se o servidor também tiver o mod.',
    'offline-players': 'Quem saiu do jogo fica onde estava e continua vivendo.',
    birds: 'Bandos de aves cruzam o céu.',
    'works-with': 'Funciona com Voxy, Distant Horizons e pacotes de shaders.',
  },

  servers: {
    eyebrow: 'Multijogador',
    title: 'Instale no seu servidor',
    accent: 'para ver os outros jogadores de longe.',
    text: 'O mesmo arquivo vai no servidor. O servidor então compartilha todos os jogadores, as criaturas ao redor deles e os jogadores offline com todos que têm o mod.',
    cover: 'O título do Living Horizon diante de uma multidão de cabeças de jogadores e criaturas.',
    matrixTitle: 'O que você vê depende de onde você joga',
    matrixText:
      'Tudo funciona no modo um jogador. Em um servidor, alguns recursos precisam do mod no servidor.',
    matrixLabel: 'Recursos por lugar de jogo',
    feature: 'Recurso',
    places: ['Um jogador', 'Mundo em LAN', 'Servidor com o mod', 'Servidor sem o mod'],
    rows: {
      mobs: 'Criaturas no horizonte',
      players: 'Jogadores a qualquer distância',
      offline: 'Jogadores que saíram',
      unexplored: 'Criaturas adivinhadas a partir da semente',
      birds: 'Aves',
    },
    cells: {
      mobsMet: 'Só as criaturas que você encontrou',
      offlineEven: 'Até os que saíram antes de você entrar',
      offlineSeen: 'Só os que você viu sair',
    },
    yes: 'Sim',
    no: 'Não',
    noOthers: 'Nenhum outro jogador',
    notApplicable: 'Não se aplica',
    notes: {
      install: {
        title: 'Coloque o jar na pasta mods do servidor',
        text: 'O mesmo arquivo do seu jogo, mais a Fabric API no Fabric e no Quilt. Nada para configurar.',
      },
      lan: {
        title: 'LAN: nada para instalar',
        text: 'Um mundo aberto em LAN compartilha tudo pelo jogo do anfitrião.',
      },
      join: {
        title: 'Qualquer um pode entrar',
        text: 'Jogadores sem o mod ainda podem entrar. O mod não envia nada para eles.',
      },
      tell: {
        title: 'Avise seus jogadores',
        text: 'O servidor compartilha a posição de cada jogador com os jogadores que têm o mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilidade',
    title: 'Funciona com',
    accent: 'estes mods de terreno distante.',
    text: 'Você vê criaturas e jogadores no terreno distante dos mods abaixo, sem precisar configurar nada. Sem nenhum deles, você os vê no terreno do próprio jogo, até a sua distância de renderização.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'Versão 2.3 e posteriores. Criaturas e jogadores no terreno dele.',
      },
      voxy: { text: 'Criaturas e jogadores no terreno dele, inclusive com pacotes de shaders.' },
      lodistance: {
        text: 'Fabric, Minecraft 26.3. Criaturas e jogadores no terreno dele, com OpenGL e sem shaders.',
      },
      farView: { text: 'Forge e NeoForge, Minecraft 1.20.1 a 1.21.4. Criaturas no terreno dele.' },
      ecstatic: {
        text: 'NeoForge, Minecraft 1.21.1, no modo um jogador. Criaturas no terreno dele, sem shaders.',
      },
      bobby: {
        text: 'Criaturas e jogadores no terreno que ele guarda além da distância de visão do servidor.',
      },
      iris: { text: 'Os pacotes de shaders funcionam, como o Photon e o Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Nenhum mod de terreno distante necessário: diminua sua distância de simulação e ainda veja um mundo vivo, até a sua distância de renderização.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'E os seus outros mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod na lista: shaders, desempenho, novas criaturas. Veja o que funciona e o que ninguém testou ainda.',
          many: '{n} de mods na lista: shaders, desempenho, novas criaturas. Veja o que funciona e o que ninguém testou ainda.',
          other:
            '{n} mods na lista: shaders, desempenho, novas criaturas. Veja o que funciona e o que ninguém testou ainda.',
        }),
      link: 'Ver mods compatíveis',
    },
    /** A card under the mods: an issue, ready to fill in, asking for a far-terrain mod's support. */
    request: {
      title: 'Quer que o seu mod de terreno distante seja compatível?',
      text: 'Conte para a gente qual é o mod e em qual versão do jogo você joga, em uma issue do GitHub pronta para preencher.',
      link: 'Peça',
    },
    matrixTitle: 'Versões do Minecraft e loaders',
    matrixText: 'Um jar por versão do jogo e loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Testou uma? Conte para a gente',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} arquivo, para Minecraft ${range}.`,
        many: `{n} de arquivos, para Minecraft ${range}.`,
        other: `{n} arquivos, para Minecraft ${range}.`,
      }),
    keyUntested: 'Inicia, precisa de testadores',
    table: 'Tabela de compatibilidade',
    untested:
      'O jogo inicia com este arquivo, mas ninguém contou para a gente ainda se ele funciona em um mundo',
    noBuild: 'Nenhum arquivo para esta versão',
    notAvailable: 'Indisponível',
    fallback: (range: string) =>
      `Minecraft ${range} no Fabric, Quilt, NeoForge (1.20.6 em diante) e Forge.`,
    fullTable: 'Tabela completa no GitHub',
    loaders: {
      fabric: 'Com a Fabric API. Mod Menu opcional.',
      quilt: 'Com a Fabric API (QFAPI).',
      neoforge: 'A partir do Minecraft 1.20.6, nada mais é necessário.',
      forge: 'Nada mais é necessário.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: 'Participe',
    title: 'Um beta,',
    accent: 'feito com os jogadores.',
    test: {
      title: 'Teste na sua configuração',
      text: 'Conte para a gente como ele roda na sua versão do jogo, no seu loader e com os seus mods, bem ou mal: cada relato ajuda.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          one: '{n} arquivo ainda espera um primeiro testador',
          many: '{n} de arquivos ainda esperam um primeiro testador',
          other: '{n} arquivos ainda esperam um primeiro testador',
        }),
      report: 'Enviar um relato',
      /** The link to the testing page. */
      builds: 'Pegar a versão de teste',
    },
    code: {
      title: 'Contribuir',
      text: 'Envie seu código, suas correções e suas traduções como pull requests no GitHub. A IA é bem-vinda, desde que você leia, entenda e teste o que ela escreve.',
      guide: 'Guia de contribuição',
    },
    discord: {
      title: 'Entre no Discord',
      text: 'Perguntas, novidades, capturas de tela e ajuda, com o autor e outros jogadores.',
      join: 'Entre no Discord',
    },
  },

  changelog: {
    eyebrow: 'Últimas atualizações',
    title: 'Veja o que mudou',
    accent: 'em cada versão.',
    text: 'O changelog do mod, como está no GitHub.',
    textEnglish: 'O changelog do mod, como está no GitHub, em inglês.',
    latest: 'Última',
    release: 'Página da versão',
    sides: { server: 'Servidor', client: 'Cliente' },
    kinds: { added: 'Adições', changed: 'Mudanças', fixed: 'Correções', compat: 'Compatibilidade' },
    more: (n: number) =>
      p(n, {
        one: 'Mostrar mais {n} mudança',
        many: 'Mostrar mais {n} mudanças',
        other: 'Mostrar mais {n} mudanças',
      }),
    failed: 'Não foi possível carregar o changelog agora. Ele está sempre no GitHub.',
    full: 'Ver o changelog completo no GitHub',
    releases: 'Todas as versões',
    /** The link to the changelog page, on the home page. */
    every: 'Ver todas as versões',
  },

  faq: {
    eyebrow: 'Perguntas frequentes',
    title: 'Dúvidas?',
    accent: 'Respostas.',
    text: 'O que os jogadores mais perguntam. Para qualquer outra coisa, pergunte no Discord.',
    groups: {
      how: 'Como funciona',
      compatibility: 'Compatibilidade',
      performance: 'Desempenho e ajustes',
      multiplayer: 'Multijogador',
      downloads: 'Downloads e licença',
      ai: 'IA',
    },
    questions: questions({
      visual: {
        q: 'É só visual? Quebra as farms de criaturas?',
        a: [
          [
            'Só visual: as criaturas distantes não têm IA, e você não pode bater nelas. As farms, a geração de criaturas e o limite de criaturas funcionam como sem o mod.',
          ],
        ],
      },
      real: {
        q: 'As criaturas distantes são reais ou colocadas ao acaso?',
        a: [
          [
            'São criaturas reais, onde o seu jogo ou o servidor as viu pela última vez. Uma que morreu ou desapareceu desde então ainda pode aparecer até você chegar perto dela. Nas terras que ninguém explorou, as criaturas são adivinhadas a partir da semente: elas podem ser diferentes, ou não estar mais lá, quando você chegar.',
          ],
        ],
      },
      simulation: {
        q: 'Qual a diferença para uma distância de simulação ou de entidades maior?',
        a: [
          [
            'O mod não roda nenhuma criatura real. Uma distância de simulação maior faz o servidor rodar mais delas, o que custa muito, e mesmo assim ele só as envia até certo ponto. Já o Living Horizon mostra cópias: elas fazem animações simples e, de longe, viram imagens simplificadas (',
            { em: 'Entidades simplificadas' },
            ').',
          ],
        ],
      },
      range: {
        q: 'Até que distância ele mostra criaturas e jogadores?',
        a: [
          [
            'Criaturas: 512 blocos por padrão, até ',
            { em: 'Ilimitada' },
            ' com ',
            { em: 'Distância das criaturas' },
            '. Jogadores, botes e veículos: 4.000 blocos por padrão, que ',
            { em: 'Distância dos jogadores' },
            ' e ',
            { em: 'Distância das entidades' },
            ' podem mudar. Uma criatura só aparece depois que o seu jogo ou o servidor a viu, ou como uma suposição nas terras que ninguém explorou.',
          ],
        ],
      },
      mods: {
        q: 'Funciona com o meu mod?',
        a: [
          [
            'Muito provavelmente. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris e pacotes de shaders funcionam com ele (veja ',
            { link: 'compatibilitySection', text: 'Compatibilidade' },
            '). O Living Horizon só adiciona as criaturas, os jogadores e as aves distantes dele: ele não muda como outros mods mostram o mundo. Os mods ainda não testados estão listados com a etiqueta ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' no GitHub. Se algo quebrar, abra uma ',
            { link: 'issues', text: 'issue' },
            ' com o nome e a versão do mod.',
          ],
        ],
      },
      modMobs: {
        q: 'Criaturas de outros mods aparecem de longe?',
        a: [
          [
            'Sim, a não ser que o mod delas as faça de um jeito diferente demais do Minecraft. Se uma não aparecer, peça suporte ao mod dela em uma ',
            { link: 'issues', text: 'issue' },
            ' ou no ',
            { link: 'discord', text: 'Discord' },
            '.',
          ],
        ],
      },
      farTerrain: {
        q: 'Preciso do Voxy, do Distant Horizons, do Lodistance ou do Ecstatic?',
        a: [
          [
            'Não. Sem eles, você vê criaturas e jogadores distantes no terreno do próprio jogo, até a sua distância de renderização. Com um deles, você também os vê no terreno distante dele.',
          ],
        ],
      },
      frameRate: {
        q: 'Vai baixar o meu FPS?',
        a: [
          [
            'Um pouco: desenhar mais criaturas custa FPS. Se o jogo ficar lento, deixe ',
            { em: 'Criaturas simplificadas' },
            ' e ',
            { em: 'Entidades simplificadas' },
            ' ligados e escolha uma ',
            { em: 'Predefinição' },
            ' mais baixa. ',
            { em: 'Máx. de criaturas' },
            ' e ',
            { em: 'Distância das criaturas' },
            ' os dois em ',
            { em: 'Ilimitado' },
            ' podem fazer o jogo travar e fechar.',
          ],
        ],
      },
      choose: {
        q: 'Posso escolher o que aparece?',
        a: [
          [
            'Sim. ',
            { em: 'Mostrar criaturas' },
            ', ',
            { em: 'Mostrar jogadores' },
            ', ',
            { em: 'Jogadores offline' },
            ' e ',
            { em: 'Mostrar aves' },
            ' ligam ou desligam cada parte. ',
            { em: 'Criaturas e entidades...' },
            ' escolhe criatura por criatura.',
          ],
        ],
      },
      world: {
        q: 'Ele muda o meu mundo ou carrega chunks?',
        a: [
          [
            'Não. Ele não muda nada no seu mundo e não carrega nenhum chunk. Ele guarda o que lembra em arquivos próprios: na pasta ',
            { code: 'config' },
            ' e, para o que o servidor compartilha, em ',
            { code: 'livinghorizon-positions.dat' },
            ' na pasta do mundo. Remover o mod deixa o seu mundo como estava.',
          ],
          ['Em um servidor, o mod só envia posições para os jogadores que o têm.'],
        ],
      },
      server: {
        q: 'O servidor precisa do mod?',
        a: [
          [
            'Não: quase tudo funciona no modo um jogador, e você pode entrar em qualquer servidor com o mod. Mas, para você ver os outros jogadores de longe, o servidor também precisa do mod. Aí ele também compartilha mais criaturas e os jogadores que saíram. Veja ',
            { link: 'serversSection', text: 'Multijogador' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Funciona em servidores Paper ou Spigot?',
        a: [
          [
            'Você pode jogar neles com o mod, como em qualquer servidor sem ele. Mas o mod em si só vai em servidores Fabric, Quilt, NeoForge e Forge, então um servidor Paper ou Spigot não compartilha nada. Um plugin para Paper está sendo discutido na ',
            { link: 'paperPlugin', text: '#156' },
            '.',
          ],
        ],
      },
      nothing: {
        q: 'Não vejo criaturas nem jogadores distantes. Por quê?',
        a: [
          {
            list: [
              [
                'Para você ver jogadores distantes, o servidor também precisa do mod. Além disso, o dono dele pode limitar quem é compartilhado (veja as ',
                { link: 'serverSettings', text: 'configurações do servidor' },
                ').',
              ],
              [
                'Em um servidor sem o mod, você só vê as criaturas que encontrou. Com o Voxy ou o Distant Horizons, você também vê criaturas adivinhadas.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: 'Dá para usar para trapacear? É permitido em servidores?',
        a: [
          [
            'Ele só mostra outros jogadores onde o servidor permite. Jogadores distantes só aparecem em um servidor que tem o mod, e o dono escolhe o que ele compartilha: até que distância, só com os colegas de equipe, e quais jogadores e dimensões ficam escondidos. ',
            { code: '"sharePlayers": false' },
            ' desliga isso (veja as ',
            { link: 'serverSettings', text: 'configurações do servidor' },
            '). Jogadores invisíveis e jogadores no modo espectador nunca são compartilhados. Jogadores agachados são, por enquanto (',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            'Em outros servidores, você só vê o que o seu próprio jogo viu. O mod não envia nada para o servidor. Mas cada servidor tem as próprias regras sobre mods: pergunte à equipe dele.',
          ],
        ],
      },
      bedrock: {
        q: 'Existe uma versão para Bedrock?',
        a: [['Não. O Living Horizon é um mod para Minecraft Java Edition.']],
      },
      version: {
        q: 'Minha versão do jogo não é suportada. Ela vai ser?',
        a: [
          [
            'Diga no ',
            { link: 'discord', text: 'Discord' },
            ' qual versão e qual loader você joga. Isso ajuda a escolher o que vem depois.',
          ],
        ],
      },
      modpack: {
        q: 'Posso colocar em um modpack?',
        a: [['Sim. Use o arquivo oficial e dê os créditos.']],
      },
      abandoned: {
        q: 'E se o projeto for abandonado?',
        a: [
          [
            'A licença já prevê isso. Quando o projeto for declarado abandonado (o repositório arquivado, ou o README dizendo isso), a licença vira GPL: qualquer pessoa pode continuar o projeto, com os créditos. Veja a seção 5 da ',
            { link: 'license', text: 'licença' },
            '.',
          ],
        ],
      },
      ai: {
        q: 'Ele foi feito com IA?',
        a: [
          [
            'Sim, de propósito. O Living Horizon é antes de tudo um campo de experimentação para mim, onde desenvolvo minhas habilidades em orquestração de IA. A IA agora faz parte do desenvolvimento de software, e um dia vai rodar localmente para todos: é preciso se preparar, e eu escolhi fazer isso com este projeto. Também o fiz porque este mod não existia e eu precisava dele.',
          ],
          [
            'A IA escreve boa parte do código. Eu decido como o mod funciona, testo cada mudança no jogo e corrijo o que dá errado. Sei como ele funciona: suas técnicas, como impostores, LODs ou animações prontas, são comuns no desenvolvimento de jogos, o meu trabalho. Sem IA, este projeto não poderia existir: ele roda em quatro loaders e cerca de quinze versões do Minecraft, junto com muitos outros mods, e cada versão traz muito para adaptar e corrigir.',
          ],
          [
            'O que este projeto mais me ensinou foi automação: o que dá para automatizar, como organizar o projeto, o que a IA sabe ou não fazer. Entendo tudo o que foi montado, e questiono a estrutura o tempo todo. Pedir para a IA fazer tudo não funciona: é preciso entender do assunto e guiá-la. Um projeto assim não está ao alcance de todos, ainda não. Ele ainda me toma tempo: testes, leitura, entender o que as automações fazem, muita reflexão.',
          ],
          [
            'Entendo que isso possa desanimar você. Mas o desenvolvimento de software de antes acabou. Eu mesmo fui modder em Call of Duty: Black Ops III, a partir de 2017: meus mods foram baixados mais de um milhão de vezes na Oficina da Steam (veja o meu ',
            { link: 'portfolio', text: 'portfólio' },
            '). Infelizmente, é preciso acompanhar o progresso.',
          ],
        ],
      },
      modrinth: {
        q: 'Por que ele não está mais no Modrinth?',
        a: [
          [
            'O Living Horizon estava no Modrinth, não listado. Pedi para ele voltar a ser público e, depois desse segundo pedido, o Modrinth rejeitou o projeto: ele não pode mais ser acessado lá de jeito nenhum. Estou conversando com eles para tentar trazê-lo de volta.',
          ],
          [
            'Enquanto isso, os mesmos arquivos estão no ',
            { link: 'curseforge', text: 'CurseForge' },
            ', no ',
            { link: 'nexus', text: 'Nexus Mods' },
            ' e na ',
            { link: 'releases', text: 'página de lançamentos do GitHub' },
            '. Peço desculpas a todos que baixavam pelo Modrinth: eu não deveria ter pedido de novo.',
          ],
          [
            'Rejeitado não quer dizer inseguro. O código é público no ',
            { link: 'github', text: 'repositório no GitHub' },
            ', o GitHub compila cada versão a partir dele com logs de compilação públicos, e o mod não tem nenhum código próprio que se conecte à internet.',
          ],
        ],
      },
    }),
    ask: 'Pergunte no Discord',
    copyLink: 'Copiar link',
    copied: 'Link copiado',
    issue: 'Abrir uma issue',
  },

  download: {
    eyebrow: 'Download',
    title: 'Baixe o',
    accent: 'Living Horizon',
    text: {
      before:
        'É grátis. Escolha a sua versão do jogo e o seu loader, depois coloque o arquivo na pasta',
      after: 'do seu jogo.',
    },
    latest: 'Última versão',
    version: 'Versão do Minecraft',
    loader: 'Loader',
    needs: { before: '· requer a', after: '' },
    untested:
      'O jogo inicia com este arquivo, mas ninguém contou para a gente ainda se ele funciona em um mundo',
    jar: 'Baixar o jar',
    releasePage: 'Baixe na página da versão',
    sameJar: 'O mesmo jar vai no seu servidor',
    pick: 'Escolha seu arquivo na página da versão ou no CurseForge.',
    total: 'Downloads, todas as plataformas',
    count: (n: number) =>
      p(n, { one: '{n} download', many: '{n} downloads', other: '{n} downloads' }),
    noCount: 'Número de downloads indisponível',
    soon: 'Em breve',
    checking: 'Verificando…',
    everyFile: 'todos os arquivos',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) =>
      p(n, { one: '{n} modpack', many: '{n} de modpacks', other: '{n} modpacks' }),
  },

  modpacks: {
    eyebrow: 'Modpacks',
    title: 'Já está em',
    accent: 'modpacks.',
    text: 'Estes pacotes incluem o Living Horizon. Fez um com ele? Ele vai aparecer aqui sozinho.',
    by: (authors: string) => `por ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Baixar no ${platform}`,
    none: 'Nenhum modpack inclui o Living Horizon ainda. O seu pode ser o primeiro.',
    loading: 'Carregando os modpacks…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) =>
      p(n, {
        one: 'Ver a página de modpacks',
        many: 'Ver os {n} de modpacks',
        other: 'Ver os {n} modpacks',
      }),
  },

  mods: {
    eyebrow: 'Compatibilidade',
    title: 'Funciona',
    accent: 'com os seus mods?',
    text: 'Veja quais mods funcionam, quais têm um problema conhecido e quais ninguém testou ainda. A lista cresce a cada teste. As notas estão em inglês.',
    search: 'Buscar um mod',
    filter: 'Filtrar por status',
    all: 'Todos',
    status: { works: 'Funciona', issue: 'Problema conhecido', untested: 'Ainda não testado' },
    /** The heading of the shader packs, after the mods. */
    shaders: 'Pacotes de shaders',
    issue: (n: number) => `Issue #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `Página no ${platform}`,
    none: 'Nenhum mod corresponde à sua busca.',
    missing: {
      title: 'Falta algum mod?',
      text: 'Conte como o Living Horizon roda com ele, bem ou mal: cada relato ajuda.',
      link: 'Conte sobre um mod',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: 'Não foi possível carregar a lista agora. Ela está sempre no GitHub.',
    failedLink: 'Ver a lista no GitHub',
  },

  /** The testing page: the latest build of develop for the testers, what it brings, the ones before. */
  testing: {
    eyebrow: 'Testes',
    title: 'Experimente a próxima versão',
    accent: 'antes do lançamento.',
    text: 'As versões de teste saem assim que uma mudança fica pronta, para cada versão do jogo e cada loader. Conte para a gente o que você encontrar: os seus relatos decidem quando a versão é lançada.',
    latest: 'Versão de teste mais recente',
    badge: 'Versão de teste',
    warning:
      'Esta versão não está terminada: ela pode quebrar coisas. Faça backup dos seus mundos antes de experimentar.',
    version: 'Versão do Minecraft',
    loader: 'Loader',
    download: 'Baixar o jar',
    allFiles: 'Todos os arquivos no GitHub',
    notes: 'O que ela traz',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'Direto da versão no GitHub, em inglês.',
    previous: 'Versões de teste anteriores',
    none: 'Nenhuma versão de teste no momento. A próxima aparece aqui assim que for publicada.',
    report: {
      title: 'Encontrou um problema?',
      text: 'Abra uma issue com a sua versão do jogo, o loader, os mods e o que você viu.',
      link: 'Abrir uma issue',
    },
    discord: {
      title: 'Junte-se aos testadores',
      text: 'Cada versão de teste é anunciada no Discord, onde os testadores compartilham o que encontram.',
      link: 'Entrar no Discord',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: 'Apoie o projeto',
    title: 'Ajude o Living Horizon',
    accent: 'a continuar crescendo.',
    text: 'O Living Horizon é gratuito e feito no tempo livre. Toda ajuda, uma doação ou alguns minutos, faz ele seguir em frente.',
    donate: {
      title: 'Faça uma doação',
      text: 'Uma doação paga o tempo dedicado ao mod: novos recursos, correções e suporte a mais versões.',
    },
    others: 'Outras formas de ajudar',
    star: {
      title: 'Dê uma estrela no GitHub',
      text: 'Uma estrela ajuda outros jogadores a encontrar o projeto.',
      link: 'Dar uma estrela no GitHub',
    },
    test: {
      title: 'Teste na sua configuração',
      text: 'Conte como ele roda com a sua versão do jogo, seu loader e seus mods, para o bem ou para o mal.',
      link: 'Enviar um relato',
    },
    contribute: {
      title: 'Traduza ou contribua',
      text: 'Envie seu código, suas correções e suas traduções como pull requests no GitHub.',
      link: 'Guia de contribuição',
    },
    share: {
      title: 'Fale sobre ele',
      text: 'Compartilhe suas capturas de tela, conte para os amigos e diga no Discord o que você gostaria de ver a seguir.',
      link: 'Entrar no Discord',
    },
    thanks: 'Obrigado por jogar com o Living Horizon.',
  },

  footer: {
    tagline:
      'Dá vida à distância. Um mod para Minecraft Java Edition, para o seu jogo e o seu servidor.',
    beta: 'Beta: espere bugs, e conte para a gente.',
    project: 'Projeto',
    docs: 'Documentação',
    license: 'Licença',
    community: 'Comunidade',
    bug: 'Relatar um bug',
    contribute: 'Contribuir',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: 'Lista de modpacks do', after: '' },
    official:
      'Não é um produto oficial do Minecraft. Não aprovado pela Mojang ou pela Microsoft, nem associado a elas.',
  },
};
