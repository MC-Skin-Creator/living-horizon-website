import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';

const p = plural('pt-BR');

export const ptBR: Messages = {
  meta: {
    title: 'Living Horizon – Mod de Minecraft para criaturas e jogadores distantes',
    description:
      'Living Horizon é um mod de Minecraft que mantém criaturas, aldeões, pássaros e outros jogadores vivos no horizonte, além da sua distância de renderização e no terreno distante do Distant Horizons e do Voxy. Em um jogador, em LAN e em servidores. Fabric, Quilt, NeoForge e Forge. Agora em beta.',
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
        'Como o Living Horizon funciona com outros mods de Minecraft: terreno distante, shaders, desempenho e mods de criaturas. O que funciona, o que tem um problema conhecido e o que espera um testador.',
    },
    modpacks: {
      title: 'Modpacks',
      description:
        'Os modpacks de Minecraft que trazem o Living Horizon, com os links de download no CurseForge e no Modrinth.',
    },
    changelog: {
      title: 'Novidades',
      description: 'Cada versão do Living Horizon e o que mudou nela.',
    },
    testing: {
      title: 'Versões de teste',
      description:
        'A versão de teste mais recente do Living Horizon, antes do lançamento: baixe para a sua versão do jogo e o seu loader, e veja o que ela traz.',
    },
    support: {
      title: 'Apoie o projeto',
      description:
        'Formas de ajudar o Living Horizon: doar, dar uma estrela no GitHub, testar na sua configuração, contribuir ou falar sobre ele.',
    },
  },

  hero: {
    scene:
      'Ilustração: um horizonte ao entardecer, com colinas de blocos onde aldeões, animais, cavaleiros e outros jogadores continuam vivos ao longe, sob um bando de gansos.',
    news: 'Agora no terreno do Lodistance, do Far View e do Ecstatic',
    tagline: 'Dá vida',
    taglineAccent: 'à distância.',
    lede: {
      before:
        'Animais, aldeões, pássaros e outros jogadores continuam vivendo no horizonte, muito além da sua distância de renderização, direto no terreno distante do',
      after: ', ou no vanilla. Em um jogador, em LAN e em servidores.',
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
    title: 'Quebre o limite da distância de renderização.',
    accent: 'Criaturas até onde você quiser, leves para o seu jogo.',
    text: 'O Minecraft para de desenhar criaturas e jogadores a poucos chunks de distância, e os mods de terreno distante deixam a paisagem além dela vazia. O Living Horizon mostra eles até onde você escolher, como imagens simplificadas que custam pouco.',
    diagram:
      'Diagrama: sem o Living Horizon, as criaturas só existem dentro da sua distância de renderização e o terreno distante fica vazio. Com ele, criaturas, jogadores e pássaros vivem por todo o terreno distante até o horizonte.',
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
    text: 'Criaturas, jogadores, jogadores que saíram e pássaros, desenhados pelo seu próprio jogo e leves o bastante para deixar ligado.',
    /** The figures above the cards: a number, then what it counts. */
    stats: [
      { value: '512', label: 'blocos por padrão, até Ilimitado' },
      { value: '5', label: 'mods de terreno distante compatíveis' },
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
            'Mostra todas as criaturas além da sua distância de renderização, inclusive as de outros mods: 512 blocos por padrão, até ',
            { em: 'Ilimitado' },
            ' com ',
            { em: 'Distância das criaturas' },
            '.',
          ],
          [
            'Mostra cada uma onde o seu jogo ou o servidor a viu pela última vez; a criatura real assume quando você chega perto.',
          ],
          [
            'Faz elas andarem no chão do Voxy, do Distant Horizons e de outros mods de terreno distante, escondidas atrás das colinas e na névoa deles (veja ',
            { link: 'compatibilitySection', text: 'Compatibilidade' },
            ').',
          ],
          [
            'Enche as terras que ninguém explorou de criaturas adivinhadas, deduzidas a partir da semente: elas podem ser diferentes quando você chegar lá (',
            { em: 'Criaturas adivinhadas' },
            ').',
          ],
          [
            'Só cenário: fazendas, o surgimento de criaturas e o limite delas funcionam como sem o mod.',
          ],
        ]),
        where: 'Em todo lugar. Em um servidor com o mod, até criaturas que você nunca encontrou.',
      },
      players: {
        title: 'Jogadores distantes',
        lines: bullets([
          [
            'Mostra todos os outros jogadores onde quer que estejam, com a skin, o equipamento e a montaria, se movendo com suavidade.',
          ],
          ['Mostra eles a cavalo, de barco ou planando com élitros.'],
          [
            'Deixa o dono do servidor escolher até onde, só colegas de equipe, e quais jogadores ou dimensões ficam escondidos (veja as ',
            { link: 'serverSettings', text: 'configurações do servidor' },
            ').',
          ],
          [
            'Nunca mostra jogadores no modo espectador nem os invisíveis. Jogadores sem o mod também podem entrar.',
          ],
        ]),
        where: 'Em LAN e em servidores com o mod.',
      },
      offline: {
        title: 'Jogadores offline',
        lines: bullets([
          [
            'Mantém um jogador que sai onde ele estava, com o nome, ',
            { em: '(offline)' },
            ' e quando foi visto pela última vez.',
          ],
          [
            'Deixa eles viverem o dia: passeiam, sentam, pescam, se abrigam da chuva e dormem à noite.',
          ],
          [
            'Faz eles olharem para você, se agacharem quando você se agacha e erguerem o escudo quando monstros chegam perto.',
          ],
          ['Só cenário: as criaturas os ignoram, e você pode empurrá-los para o lado.'],
        ]),
        where: 'Em todo lugar. Em um servidor com o mod, todo jogador que já jogou lá.',
      },
      birds: {
        title: 'Pássaros',
        lines: bullets([
          [
            'Enche o céu de bandos, gansos em V, aves de rapina, gaivotas e patos, e morcegos à noite.',
          ],
          [
            'Pousa eles em árvores, telhados, campos, praias e lagos; eles se espalham quando você chega perto.',
          ],
          ['Desenha eles só na sua tela: nada é adicionado ao seu mundo.'],
          ['Deixa você escolher quais tipos voam em ', { em: 'Tipos de aves...' }, '.'],
        ]),
        where: 'Em todo lugar, nada para configurar.',
      },
      light: {
        title: 'Imagens simplificadas e desempenho',
        lines: bullets([
          [
            'Transforma criaturas, veículos, jogadores e pássaros distantes em imagens simplificadas: de longe parecem iguais, por uma fração do custo.',
          ],
          [
            'Gira elas com suavidade enquanto você anda em volta, iluminadas como o mundo por pacotes de shaders como o Photon.',
          ],
          [
            'Pula as criaturas escondidas atrás de colinas e faz animações simples em vez da IA delas: diminua a distância de simulação e mantenha um mundo vivo.',
          ],
          [
            'Ajusta tudo de uma vez com uma ',
            { em: 'Predefinição' },
            ', de ',
            { em: 'Baixa' },
            ' a ',
            { em: 'Ultra' },
            '. Cuidado: ',
            { em: 'Máx. de criaturas' },
            ' e ',
            { em: 'Distância das criaturas' },
            ' os dois em ',
            { em: 'Ilimitado' },
            ' podem fazer o jogo travar.',
          ],
        ]),
        where: 'Tudo roda no seu jogo. O servidor só compartilha posições.',
      },
    },
  },

  compare: {
    eyebrow: 'Antes / depois',
    title: 'Mesma vista.',
    accent: 'Um mod.',
    text: 'Arraste o controle: à esquerda o terreno distante está vazio, à direita o Living Horizon o enche de vida.',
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
      birds: { title: 'Pássaros', text: 'Bandos de pássaros cruzam o céu.' },
      shaders: {
        title: 'Shaders',
        text: 'Com um pacote de shaders, distância de renderização e de simulação 12: os animais voltaram às colinas distantes.',
      },
      vanilla: {
        title: 'Vanilla',
        text: 'Sem shaders, distância de renderização e de simulação 12: rebanhos de vacas e cavalos enchem as planícies distantes.',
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
    'nether-piglins': 'Cada piglin, do outro lado da lava.',
    'endermen-islands': 'Endermen em cada ilha do End, adivinhados onde ninguém nunca esteve.',
    'distant-players':
      'Seus amigos continuam à vista a qualquer distância, se o servidor também tiver o mod.',
    'offline-players': 'Quem saiu do jogo fica onde estava e continua vivendo.',
    birds: 'Bandos de pássaros cruzam o céu.',
    'works-with': 'Funciona com Voxy, Distant Horizons e pacotes de shaders.',
  },

  servers: {
    eyebrow: 'Multijogador',
    title: 'Instale no seu servidor',
    accent: 'para ver todos os jogadores, em todo lugar.',
    text: 'O mesmo jar roda no servidor. Ele compartilha cada jogador, as criaturas ao redor dele e os jogadores que saíram com todos que têm o mod.',
    cover: 'O título do Living Horizon diante de uma multidão de cabeças de jogadores e criaturas.',
    matrixTitle: 'O que você vê, onde você joga',
    matrixText: 'Tudo funciona em um jogador. Em um servidor, o mod no servidor faz o resto.',
    matrixLabel: 'Recursos por lugar de jogo',
    feature: 'Recurso',
    places: ['Um jogador', 'Mundo em LAN', 'Servidor com o mod', 'Servidor sem o mod'],
    rows: {
      mobs: 'Criaturas no horizonte',
      players: 'Jogadores a qualquer distância',
      offline: 'Jogadores que saíram',
      unexplored: 'Criaturas adivinhadas a partir da semente',
      birds: 'Pássaros',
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
        text: 'Jogadores sem o mod ainda podem entrar. O servidor não envia nada para eles.',
      },
      tell: {
        title: 'Avise seus jogadores',
        text: 'O servidor compartilha a posição de cada jogador com os jogadores que têm o mod.',
      },
    },
  },

  compatibility: {
    eyebrow: 'Compatibilidade',
    title: 'Feito para funcionar junto com',
    accent: 'o seu mod de terreno distante.',
    text: 'O Living Horizon complementa os mods de terreno distante abaixo: criaturas e jogadores andam no chão deles, se escondem atrás das colinas deles e ganham a névoa deles. Ele os encontra sozinho e, sem nenhum, o mundo continua vivo além da sua distância de renderização.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: 'A partir da 2.3. Criaturas e jogadores no terreno dele, atrás das colinas dele.',
      },
      voxy: { text: 'Criaturas e jogadores no terreno dele, inclusive com pacotes de shaders.' },
      lodistance: { text: 'Fabric, Minecraft 26.3, com OpenGL e sem shaders.' },
      farView: { text: 'Forge e NeoForge, Minecraft 1.20.1 a 1.21.4. Criaturas no terreno dele.' },
      ecstatic: { text: 'NeoForge, Minecraft 1.21.1, em um jogador. Criaturas no terreno dele.' },
      bobby: {
        text: 'Criaturas e jogadores no terreno que ele guarda além da distância de visão do servidor.',
      },
      iris: { text: 'Os pacotes de shaders funcionam, como o Photon e o Complementary Unbound.' },
      vanilla: {
        title: 'Vanilla',
        text: 'Nenhum mod de terreno distante necessário: diminua sua distância de renderização e de simulação e ainda veja um mundo vivo.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: 'E os seus outros mods?',
      text: (n: number) =>
        p(n, {
          one: '{n} mod na lista: shaders, desempenho, mods de criaturas. O que funciona e o que ainda espera um testador.',
          many: '{n} de mods na lista: shaders, desempenho, mods de criaturas. O que funciona e o que ainda espera um testador.',
          other:
            '{n} mods na lista: shaders, desempenho, mods de criaturas. O que funciona e o que ainda espera um testador.',
        }),
      link: 'Ver mods compatíveis',
    },
    /** A card under the mods: an issue, ready to fill in, asking for a far-terrain mod's support. */
    request: {
      title: 'Quer que o seu mod de terreno distante seja compatível?',
      text: 'Abra uma issue com o mod e a sua versão do jogo: ela já vem pronta para preencher.',
      link: 'Peça',
    },
    matrixTitle: 'Versões do Minecraft e loaders',
    matrixText: 'Um jar por versão do jogo e loader.',
    /** Next to the "?" of the table: a link to report a build. */
    report: 'Testou uma? Conte para a gente',
    builds: (builds: number, range: string) =>
      p(builds, {
        one: `{n} build, para ${range}.`,
        many: `{n} builds, para ${range}.`,
        other: `{n} builds, para ${range}.`,
      }),
    keyUntested: 'Inicia, precisa de testadores',
    table: 'Tabela de compatibilidade',
    untested: 'Inicia no jogo, ainda não foi vista desenhando em um mundo',
    noBuild: 'Sem build',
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
          one: '{n} build ainda espera um primeiro testador',
          many: '{n} de builds ainda esperam um primeiro testador',
          other: '{n} builds ainda esperam um primeiro testador',
        }),
      report: 'Relatar compatibilidade',
      /** The link to the testing page. */
      builds: 'Pegar a versão de teste',
    },
    code: {
      title: 'Contribuir',
      text: 'Código, correções e traduções chegam como pull requests no GitHub. A IA é bem-vinda, desde que você leia, entenda e teste o que ela escreve.',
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
    title: 'Lançamentos frequentes,',
    accent: 'correções rápidas.',
    text: 'Direto do changelog do projeto no GitHub.',
    textEnglish: 'Direto do changelog do projeto no GitHub, em inglês.',
    latest: 'Última',
    release: 'Versão',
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
            'É só visual, sem IA. As criaturas reais funcionam como sem o mod, então as farms, a geração de criaturas e o limite de criaturas não mudam. Você não pode bater em uma criatura distante.',
          ],
        ],
      },
      real: {
        q: 'As criaturas distantes são reais ou colocadas ao acaso?',
        a: [
          [
            'São criaturas reais, onde o seu jogo ou o servidor as viu pela última vez. Uma que morreu ou desapareceu desde então ainda pode aparecer até você chegar perto dela. Aí ela é esquecida.',
          ],
        ],
      },
      simulation: {
        q: 'Qual a diferença para uma distância de simulação ou de entidades maior?',
        a: [
          [
            'Uma distância de simulação maior faz o servidor rodar mais criaturas reais, o que custa muito, e mesmo assim ele só as envia até certo ponto. O Living Horizon desenha cópias que o servidor não roda: elas reproduzem animações simples e, de longe, viram imagens simplificadas (',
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
            { em: 'Ilimitado' },
            ' com ',
            { em: 'Distância das criaturas' },
            '. Jogadores, botes e veículos: qualquer distância por padrão, que ',
            { em: 'Distância dos jogadores' },
            ' e ',
            { em: 'Distância das entidades' },
            ' podem limitar. Uma criatura só aparece depois que o seu jogo ou o servidor a viu.',
          ],
        ],
      },
      mods: {
        q: 'Funciona com o meu mod?',
        a: [
          [
            'Muito provavelmente. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris e pacotes de shaders funcionam com ele (veja ',
            { link: 'compatibilitySection', text: 'Compatibilidade' },
            '). O Living Horizon só adiciona as próprias figuras: ele não muda como outros mods desenham o mundo. Os mods ainda não testados estão listados com a etiqueta ',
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
            'Sim, desde que usem o sistema de entidades do próprio Minecraft. Se as entidades de um mod funcionam de um jeito muito diferente, peça suporte a elas em uma ',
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
            'Não. Sem eles, criaturas e jogadores distantes aparecem no terreno do próprio jogo, até a sua distância de renderização. Com um deles, também aparecem no terreno distante dele.',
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
            'Não. Quase tudo funciona em um jogador, e você pode entrar em qualquer servidor com ele. Mas jogadores a qualquer distância precisam do mod no servidor, e aí o servidor também compartilha mais criaturas e os jogadores que saíram. Veja ',
            { link: 'serversSection', text: 'Multijogador' },
            '.',
          ],
        ],
      },
      paper: {
        q: 'Funciona em servidores Paper ou Spigot?',
        a: [
          [
            'Você pode jogar neles com o mod, como em qualquer servidor sem ele. A parte do servidor só roda no Fabric, Quilt, NeoForge e Forge, então um servidor Paper ou Spigot não compartilha nada. Um plugin para Paper está sendo discutido na ',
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
                'Jogadores distantes precisam do mod no servidor. O dono dele também pode limitar quem é compartilhado (veja as ',
                { link: 'serverSettings', text: 'configurações do servidor' },
                ').',
              ],
              ['Em um servidor sem o mod, só aparecem as criaturas que você encontrou.'],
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
        'Grátis, um jar por versão do jogo e loader, para o seu jogo e o seu servidor. Coloque na pasta',
      after: 'e o horizonte ganha vida.',
    },
    latest: 'Última versão',
    version: 'Versão do Minecraft',
    loader: 'Loader',
    needs: { before: '· requer a', after: '' },
    untested: 'Esta build inicia no jogo, mas ninguém relatou ainda vê-la desenhando em um mundo',
    jar: 'Baixar o jar',
    releasePage: 'Baixe na página da versão',
    sameJar: 'O mesmo jar vai no seu servidor',
    pick: 'Escolha seu arquivo na página da versão ou no CurseForge.',
    total: 'Downloads, todas as plataformas',
    count: (n: number) =>
      p(n, { one: '{n} download', many: '{n} downloads', other: '{n} downloads' }),
    noCount: 'Downloads indisponíveis',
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
    text: 'Pacotes que trazem o Living Horizon. Fez um com ele? Ele aparece aqui sozinho.',
    by: (authors: string) => `por ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `Baixar no ${platform}`,
    none: 'Nenhum modpack traz o Living Horizon ainda. O seu pode ser o primeiro.',
    loading: 'Os modpacks aparecem aqui em instantes.',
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
    title: 'Combina',
    accent: 'com os seus mods.',
    text: 'Direto do projeto no GitHub, atualizado a cada teste: o que funciona, o que tem um problema conhecido e o que ainda espera alguém testar. As notas estão em inglês.',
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
      link: 'Relatar um mod',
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
    text: 'As versões de teste saem assim que uma mudança fica pronta, para cada versão do jogo e cada loader. Conte para a gente o que você encontrar: é isso que decide quando o lançamento chega.',
    latest: 'Versão de teste mais recente',
    badge: 'Versão de teste',
    warning:
      'Não é uma versão final: ela pode quebrar coisas. Faça backup dos seus mundos antes de experimentar.',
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
      link: 'Relatar compatibilidade',
    },
    contribute: {
      title: 'Traduza ou contribua',
      text: 'Código, correções e traduções chegam como pull requests no GitHub.',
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
