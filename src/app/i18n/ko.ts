import { Messages } from './en';
import { plural } from './plural';
import { bullets, questions } from './rich';
import settings from './settings/ko.json';

const p = plural('ko');

export const ko: Messages = {
  meta: {
    title: 'Living Horizon – Minecraft 몹 렌더 거리 무제한 모드',
    description:
      'Living Horizon은 몹 렌더 거리를 무제한으로 만드는 Minecraft 모드입니다. 모든 몹과 모든 플레이어를 렌더 거리와 시뮬레이션 거리 밖에서도, 어떤 거리에서든 최적화된 방식으로 렌더링합니다. Voxy와 Distant Horizons를 지원하며, 싱글플레이와 서버에서 작동합니다. Fabric, Quilt, NeoForge, Forge용. 현재 베타입니다.',
  },

  language: {
    label: '언어',
  },

  common: {
    download: '다운로드',
    becomeTester: '테스터 되기',
    needsTesters: '테스터 필요',
    tested: '테스트됨',
    seenWorking: '세계에서 작동 확인됨',
    new: '신규',
    beta: '베타',
    changelog: '변경 내역',
    logo: (name: string) => `${name} 로고`,
  },

  nav: {
    label: '메인',
    tag: '베타',
    menu: '메뉴',
    features: '기능',
    mods: '모드',
    modpacks: '모드팩',
    faq: 'FAQ',
    /** The links to the testing and support pages. */
    testing: '테스트',
    support: '후원',
    download: (version: string) => `v${version} 다운로드`,
  },

  pages: {
    download: {
      title: '다운로드',
      description:
        'Fabric, Quilt, NeoForge, Forge용 Living Horizon을 다운로드하세요. Minecraft 버전을 고르고 파일을 받으세요.',
    },
    voxy: {
      title: 'Voxy',
      description:
        'Minecraft 모드 Living Horizon으로 시뮬레이션 거리 너머, Voxy가 렌더링한 블록 위의 몹과 플레이어를 보세요.',
    },
    distantHorizons: {
      title: 'Distant Horizons',
      description:
        'Minecraft 모드 Living Horizon으로 시뮬레이션 거리 너머, Distant Horizons가 렌더링한 블록 위의 몹과 플레이어를 보세요.',
    },
    mods: {
      title: '호환 모드',
      description:
        'Living Horizon과 함께 작동하는 Minecraft 모드, 알려진 문제가 있는 모드, 아직 아무도 테스트하지 않은 모드 목록: 먼 블록, 셰이더, 성능, 새로운 몹.',
    },
    modpacks: {
      title: '모드팩',
      description:
        'Living Horizon이 들어 있는 Minecraft 모드팩과 CurseForge, Modrinth 다운로드 링크.',
    },
    changelog: { title: '변경 내역', description: 'Living Horizon의 모든 버전과 바뀐 점.' },
    testing: {
      title: '테스트 빌드',
      description:
        'Living Horizon의 테스트 빌드: 출시 전의 다음 버전과, 다른 모드 지원처럼 변경 하나만 더한 버전입니다.',
    },
    support: {
      title: '프로젝트 후원',
      description:
        'Living Horizon을 돕는 방법: 후원, GitHub 스타, 내 환경에서 테스트, 기여, 그리고 소개.',
    },
  },

  /** The pages about one far-terrain mod, for those who search by its name. */
  guides: {
    farfield: 'Farfield가 렌더링한 블록 위에 몹과 플레이어를 표시합니다(셰이더 없이).',
    platform: {
      title: (n: string) => `${n}에서 다운로드`,
      text: (n: string) =>
        `Living Horizon은 ${n}에 있습니다. 거기에서 Minecraft 버전과 로더를 고르세요.`,
    },
    mods: {
      voxy: {
        eyebrow: '모드 호환성',
        title: '몹과 플레이어를',
        accent: 'Voxy 블록 위에.',
        text: 'Living Horizon은 시뮬레이션 거리 너머, Voxy가 렌더링한 블록 위에 몹과 플레이어를 표시합니다.',
        lines: [
          '셰이더 팩도 지원합니다.',
          '싱글 플레이와 서버에서 작동합니다.',
          '모드가 없는 서버에서는 Voxy가 있으면 추측된 몹을 표시할 수 있습니다. 막상 가 보면 다르거나 없을 수 있습니다.',
          '표시하는 몹이 많을수록 FPS가 더 듭니다.',
          'Voxy는 선택 사항입니다. 없어도 Living Horizon은 작동합니다.',
        ],
      },
      distantHorizons: {
        eyebrow: '모드 호환성',
        title: '몹과 플레이어를',
        accent: 'Distant Horizons 블록 위에.',
        text: 'Living Horizon은 시뮬레이션 거리 너머, Distant Horizons가 렌더링한 블록 위에 몹과 플레이어를 표시합니다.',
        lines: [
          'Distant Horizons 2.3 이상.',
          '싱글 플레이와 서버에서 작동합니다.',
          '모드가 없는 서버에서는 Distant Horizons가 있으면 추측된 몹을 표시할 수 있습니다. 막상 가 보면 다르거나 없을 수 있습니다.',
          '표시하는 몹이 많을수록 FPS가 더 듭니다.',
          'Distant Horizons는 선택 사항입니다. 없어도 Living Horizon은 작동합니다.',
        ],
      },
    },
  },

  hero: {
    scene:
      '일러스트: 해 질 녘의 언덕. 멀리 주민, 동물, 말 탄 사람, 다른 플레이어가 있고, 하늘에는 기러기가 날아갑니다.',
    news: '이제 Lodistance, Far View, Ecstatic도 지원',
    tagline: '무제한',
    taglineAccent: '몹 렌더 거리.',
    lede: '이제 모든 몹과 모든 플레이어를 렌더 거리와 시뮬레이션 거리 밖에서도, 어떤 거리에서든 최적화된 방식으로 렌더링할 수 있습니다.',
    works: { before: '', after: ' 지원.', more: '그 모드가 렌더링하는 블록 위에서도 보입니다.' },
    facts: '프로젝트 한눈에 보기',
    latest: '최신',
    updated: '업데이트',
    downloads: '다운로드 수',
    minecraft: 'Minecraft',
    loaders: '로더',
    whatsNew: '새로운 소식',
    platforms: '다운로드 가능한 곳',
  },

  concept: {
    eyebrow: '하는 일',
    title: '개체 렌더 거리의 한계를 넘으세요.',
    accent: '몹과 플레이어를 원하는 만큼 멀리까지.',
    text: 'Living Horizon은 게임의 시뮬레이션 거리 너머에 있는 개체를 최적화된 방식으로 렌더링합니다.',
    note: {
      mark: '시뮬레이션을 더 하는 것이 아닙니다.',
      text: '멀리 있는 몹은 진짜 몹의 복사본입니다. AI가 없고, 애니메이션이 간단하며, 멀리서는 간소화된 이미지로 보입니다.',
    },
    diagram:
      '도표: Living Horizon이 없으면 시뮬레이션 거리 안의 몹만 보이고 원거리 지형은 비어 있습니다. 있으면 원거리 지형 전체에서 몹, 플레이어, 새가 보입니다.',
    you: '나',
    simulationDistance: '시뮬레이션 거리',
    farTerrain: '원거리 지형 ·',
    without: { before: 'Living Horizon', mark: '없음', after: '' },
    with: { before: 'Living Horizon', mark: '있음', after: '' },
    empty: '비어 있음',
  },

  features: {
    eyebrow: '기능',
    title: '렌더 거리 너머에서',
    accent: '렌더링되는 개체.',
    text: '몹, 플레이어, 그리고 새까지도 내 세계에 최적화된 방식으로 렌더링할 수 있습니다.',
    stats: [
      { value: '∞', label: '몹 렌더 거리. 컴퓨터 성능에만 달려 있습니다' },
      { value: '6', label: 'Voxy, Distant Horizons 같은 지원 모드' },
      { value: '0', label: '세계에 가하는 변경' },
      { value: '14', label: '지원 언어' },
    ],
    near: '가까이: 3D 몹',
    far: '멀리: 간소화된 이미지',
    items: {
      mobs: {
        title: '멀리 있는 몹',
        lines: bullets([
          [
            '다른 모드의 몹을 포함해 모든 몹을 시뮬레이션 거리 밖에서도 렌더링합니다. 제한은 없습니다. 얼마나 멀리까지 볼 수 있는지는 컴퓨터 성능에 달려 있습니다.',
            { settings: ['mobMaxDistance'] },
          ],
          [
            '멀리 있는 몹은 가짜 몹입니다. 진짜 몹을 시뮬레이션하지 않고 복사한 것입니다. 각 몹은 내 게임이나 서버가 진짜 몹을 마지막으로 시뮬레이션하거나 불러온 곳에 보입니다. 가까이 가면 진짜 몹으로 바뀝니다.',
          ],
          [
            'Voxy, Distant Horizons 및 비슷한 모드가 렌더링하는 블록 위에서도 작동합니다(',
            { link: 'compatibilitySection', text: '호환성' },
            ' 참고).',
          ],
          [
            '아무도 탐험하지 않은 청크에도 시드로 추측된 몹이 있습니다. 막상 가 보면 다르거나 없을 수 있습니다.',
          ],
          [
            { strong: '보이기만 할 뿐입니다.' },
            ' 몹 농장, 몹 생성, 몹 수 제한은 바뀌지 않습니다. ',
            { link: 'faqSimulated', text: '멀리 있는 몹도 시뮬레이션되나요?' },
          ],
        ]),
        where: '싱글플레이와 모든 서버에서.',
      },
      players: {
        title: '멀리 있는 플레이어',
        lines: bullets([
          ['플레이어는 어떤 거리에서든 렌더링됩니다.'],
          [
            '무엇을 공유할지는 서버 주인이 고릅니다. 얼마나 멀리까지 공유할지, 팀원끼리만 공유할지, 어떤 플레이어와 차원을 숨길지 정할 수 있습니다(',
            { link: 'serverSettings', text: '서버 설정' },
            ' 참고).',
          ],
          ['관전 모드인 플레이어와 투명화 상태인 플레이어는 절대 렌더링되지 않습니다.'],
          ['모드가 없는 플레이어도 서버에 접속할 수 있습니다.'],
        ]),
        where: 'LAN과 모드가 있는 서버에서.',
      },
      offline: {
        title: '오프라인 플레이어',
        lines: bullets([
          ['접속을 종료한 플레이어는 진짜 플레이어가 돌아올 때까지 내 세계에 남아 거닙니다.'],
          ['행동이 아주 다양합니다. 직접 찾아보세요.'],
          [
            { strong: '보이기만 할 뿐입니다.' },
            ' 내 게임에서만 시뮬레이션되고, 몹은 이들을 무시합니다.',
          ],
        ]),
        where: '싱글플레이와 모든 서버에서.',
      },
      birds: {
        title: '새',
        lines: bullets([
          ['하늘에 새를 추가합니다. 새 떼, 기러기, 맹금류, 갈매기, 오리, 그리고 밤에는 박쥐.'],
          [
            '얼마나 멀리까지 나는지, 어떤 새를 표시할지 고를 수 있습니다.',
            { settings: ['birdMaxDistance'] },
          ],
          [
            { strong: '보이기만 할 뿐입니다.' },
            ' 다른 사람에게는 보이지 않고, 세계에는 아무것도 추가되지 않습니다.',
          ],
        ]),
        where: '싱글플레이와 모든 서버에서.',
      },
      light: {
        title: '최적화된 렌더링',
        lines: bullets([
          [
            '멀리 있는 몹, 플레이어, 탈것, 새는 3D 모델 대신 간소화된 이미지로 렌더링됩니다. 부담이 훨씬 적어 훨씬 더 많이 볼 수 있습니다.',
          ],
          [
            '멀리 있는 몹은 AI 없이 간단한 애니메이션만 재생합니다. 시뮬레이션 거리를 낮춰도 멀리 있는 몹을 볼 수 있습니다.',
          ],
          [
            '몹을 많이 렌더링할수록 FPS가 더 떨어집니다. 사전 설정으로 모든 것을 한 번에 설정할 수 있습니다.',
            { settings: ['preset'] },
          ],
        ]),
        where: '모든 것이 내 게임에서 실행됩니다. 서버는 위치만 공유합니다.',
      },
    },
  },

  compare: {
    title: '전/후 비교',
    tabs: '장면',
    shots: {
      valley: { title: '계곡', text: '골짜기 전체에 퍼져 있는 양, 소, 돼지.' },
      village: { title: '마을', text: '1,500블록 떨어진 마을과 주민들, 그리고 철 골렘.' },
      pillagers: { title: '약탈자', text: '250블록 떨어진 약탈자 순찰대.' },
      ghasts: { title: '네더', text: '시뮬레이션 거리 밖, 용암 위의 가스트.' },
      endermen: { title: '엔드', text: '엔드의 섬에 있는 엔더맨.' },
      'offline-players': {
        title: '오프라인 플레이어',
        text: '플레이어들이 접속을 종료한 캠프: 떠난 자리에 계속 보입니다.',
      },
      birds: { title: '새', text: '하늘을 나는 새 떼.' },
    },
    shotWithout: (text: string) => `Living Horizon 없이 찍은 게임 스크린샷. ${text}`,
    shotWith: (text: string) => `Living Horizon을 켜고 찍은 게임 스크린샷. ${text}`,
    badgeWithout: '모드 없음',
    badgeWith: 'Living Horizon 있음',
    slider: '움직여서 Living Horizon이 없을 때와 있을 때의 풍경을 비교하세요',
  },

  clips: {
    'distance-comes-alive':
      '시뮬레이션 거리 너머의 몹. Voxy나 Distant Horizons가 렌더링하는 블록 위에 있습니다.',
    'village-1500-blocks': '1,500블록 떨어진 마을과 주민들.',
    'pillager-patrol': '약탈자 순찰대가 나를 보기 전에 먼저 발견하세요.',
    'wild-horses-spyglass': '망원경으로 345블록 거리에서 찾은 야생 말.',
    'distance-is-yours': '몹 렌더 거리는 직접 정합니다. 3,000블록, 그 이상, 또는 제한 없이.',
    'nether-ghasts': '시뮬레이션 거리 밖, 네더의 가스트.',
    'nether-piglins': '용암 건너편의 피글린.',
    'endermen-islands': '엔드의 먼 섬에 있는 엔더맨. 위치는 추측이며, 실제로 있는 곳은 아닙니다.',
    'distant-players': '서버에도 모드가 있으면 친구를 어떤 거리에서든 렌더링합니다.',
    'offline-players': '접속을 종료한 플레이어는 떠난 자리에 남아 걷고, 앉고, 잠을 잡니다.',
    birds: '하늘을 나는 새 떼.',
    'works-with': 'Voxy, Distant Horizons, 셰이더 팩과 함께 작동합니다.',
  },

  servers: {
    eyebrow: '멀티플레이',
    title: '서버에 설치하고',
    accent: '어떤 거리에서든 플레이어를 보세요.',
    text: '서버에도 같은 파일을 넣으세요. 그러면 서버가 모든 플레이어, 그 주변의 몹, 오프라인 플레이어를 모드가 있는 모든 사람과 공유합니다.',
    cover: '플레이어와 몹 머리가 가득 모인 앞에 놓인 Living Horizon 타이틀.',
    matrixTitle: '플레이하는 곳에 따라 작동하는 기능',
    matrixText:
      '싱글플레이에서는 모든 것이 작동합니다. 서버에서는 일부 기능을 쓰려면 서버에도 모드가 있어야 합니다.',
    matrixLabel: '플레이 장소별 기능',
    feature: '기능',
    places: ['싱글플레이', 'LAN 세계', '모드가 있는 서버', '모드가 없는 서버'],
    rows: {
      mobs: '멀리 있는 몹',
      players: '멀리 있는 플레이어',
      offline: '접속을 종료한 플레이어',
      unexplored: '시드로 추측된 몹',
      birds: '새',
    },
    cells: {
      mobsMet: '만난 몹만',
      offlineEven: '내가 접속하기 전에 떠난 플레이어도',
      offlineSeen: '떠나는 것을 본 플레이어만',
    },
    yes: '예',
    no: '아니요',
    noOthers: '다른 플레이어 없음',
    notApplicable: '해당 없음',
    notes: {
      install: {
        title: '서버의 mods 폴더에 jar 넣기',
        text: '게임에 쓰는 것과 같은 파일에, Fabric과 Quilt에서는 Fabric API도 함께 넣으세요. 설정할 것이 없습니다.',
      },
      lan: {
        title: 'LAN: 설치할 것 없음',
        text: 'LAN에 공개한 세계는 호스트의 게임을 통해 모든 것을 공유합니다.',
      },
      join: {
        title: '누구나 접속 가능',
        text: '모드가 없는 플레이어도 접속할 수 있습니다. 모드는 그 플레이어에게 아무것도 보내지 않습니다.',
      },
      tell: {
        title: '플레이어에게 알리세요',
        text: '서버는 모든 플레이어의 위치를 모드가 있는 플레이어와 공유합니다.',
      },
    },
  },

  compatibility: {
    eyebrow: '호환성',
    title: 'Voxy, Distant Horizons 등을',
    accent: '지원합니다.',
    text: '아래 모드가 렌더링하는 블록 위에서 몹과 플레이어가 보입니다. 설정할 것이 없습니다. 이런 모드가 하나도 없으면 게임 자체의 블록 위에서 렌더 거리까지 보입니다.',
    /** A card per mod; the names are the mods' own. */
    cards: {
      dh: {
        text: '몹과 플레이어를 Distant Horizons 모드가 렌더링하는 블록 위에 표시. 버전 2.3 이상.',
      },
      voxy: { text: '몹과 플레이어를 Voxy 모드가 렌더링하는 블록 위에 표시, 셰이더 팩을 써도.' },
      lodistance: {
        text: '몹과 플레이어를 Lodistance 모드가 렌더링하는 블록 위에 표시. Fabric, Minecraft 26.3, OpenGL 사용, 셰이더 없이.',
      },
      farView: {
        text: '몹을 Far View 모드가 렌더링하는 블록 위에 표시. Forge와 NeoForge, Minecraft 1.20.1~1.21.4.',
      },
      ecstatic: {
        text: '몹을 Ecstatic 모드가 렌더링하는 블록 위에 표시. NeoForge, Minecraft 1.21.1, 싱글플레이, 셰이더 없이.',
      },
      bobby: { text: '서버의 렌더 거리 너머로 Bobby가 보관하는 블록 위에 몹과 플레이어가.' },
      iris: { text: 'Photon, Complementary Unbound 같은 셰이더 팩이 작동합니다.' },
      vanilla: {
        title: '바닐라',
        text: '다른 모드가 필요 없습니다. 시뮬레이션 거리를 낮춰도 렌더 거리까지 몹과 플레이어를 볼 수 있습니다.',
      },
    },
    /** The link to the compatible mods page, under the cards. */
    others: {
      title: '다른 모드는요?',
      text: (n: number) =>
        p(n, {
          other:
            '모드 {n}개 정리: 셰이더, 성능, 새로운 몹. 작동하는 것과 아직 아무도 테스트하지 않은 것을 확인하세요.',
        }),
      link: '호환 모드 보기',
    },
    request: {
      title: '이런 모드를 더 지원했으면 하나요?',
      text: '어떤 모드와 게임 버전으로 플레이하는지 알려 주세요. GitHub에 채우기만 하면 되는 이슈가 준비되어 있습니다.',
      link: '요청하기',
    },
    matrixTitle: 'Minecraft 버전과 로더',
    matrixText: '게임 버전과 로더마다 jar 하나.',
    /** Next to the "?" of the table: a link to report a build. */
    report: '해 보셨나요? 알려 주세요',
    builds: (builds: number, range: string) =>
      p(builds, { other: `Minecraft ${range}용 파일 {n}개.` }),
    keyUntested: '실행됨, 테스터 필요',
    table: '호환성 표',
    untested: '게임은 실행되지만, 세계에서 작동하는지는 아직 아무도 알려 주지 않았습니다',
    noBuild: '이 버전용 파일 없음',
    notAvailable: '사용 불가',
    fallback: (range: string) =>
      `Fabric, Quilt, NeoForge(1.20.6 이상), Forge용 Minecraft ${range}.`,
    fullTable: 'GitHub에서 전체 표 보기',
    loaders: {
      fabric: 'Fabric API 필요. Mod Menu는 선택.',
      quilt: 'Fabric API(QFAPI) 필요.',
      neoforge: 'Minecraft 1.20.6부터, 다른 것은 필요 없습니다.',
      forge: '다른 것은 필요 없습니다.',
    },
  },

  /** Testing, contributing and the Discord, in one section. */
  help: {
    eyebrow: '참여하기',
    title: '모드는 베타입니다.',
    accent: '테스트를 도와주세요.',
    test: {
      title: '내 환경에서 테스트하기',
      text: '내 게임 버전, 로더, 모드에서 어떻게 작동하는지 좋든 나쁘든 알려 주세요: 모든 보고가 도움이 됩니다.',
      /** Under the text, once the builds are known. */
      untested: (n: number) =>
        p(n, {
          other: '파일 {n}개가 아직 첫 테스터를 기다리고 있습니다',
        }),
      report: '결과 보고하기',
      /** The link to the testing page. */
      builds: '테스트 빌드 받기',
    },
    code: {
      title: '기여하기',
      text: '코드, 수정, 번역을 GitHub에 풀 리퀘스트로 보내 주세요. AI도 환영합니다. 단, AI가 쓴 것을 읽고, 이해하고, 테스트해야 합니다.',
      guide: '기여 가이드',
    },
    discord: {
      title: 'Discord 참여',
      text: '질문하고, 도움을 받고, 새 소식을 확인하세요.',
      join: 'Discord 참여',
    },
  },

  changelog: {
    eyebrow: '최신 업데이트',
    title: '버전마다',
    accent: '무엇이 바뀌었는지 보세요.',
    text: 'GitHub에 있는 모드 변경 내역과 같은 내용입니다.',
    textEnglish: 'GitHub에 있는 모드 변경 내역과 같은 내용입니다. 영어로 작성되어 있습니다.',
    latest: '최신',
    release: '릴리스 페이지',
    sides: { server: '서버', client: '클라이언트' },
    kinds: { added: '추가', changed: '변경', fixed: '수정', compat: '호환성' },
    more: (n: number) => p(n, { other: '변경 사항 {n}개 더 보기' }),
    failed: '지금은 변경 내역을 불러올 수 없습니다. GitHub에서 언제든 볼 수 있습니다.',
    full: 'GitHub에서 전체 변경 내역 보기',
    releases: '모든 릴리스',
    /** The link to the changelog page, on the home page. */
    every: '모든 버전 보기',
  },

  faq: {
    eyebrow: '자주 묻는 질문',
    title: '플레이어가',
    accent: '가장 많이 묻는 질문.',
    text: '다른 질문이 있나요? Discord에서 물어보세요.',
    groups: {
      how: '작동 방식',
      compatibility: '호환성',
      performance: '성능과 설정',
      multiplayer: '멀티플레이',
      downloads: '다운로드와 라이선스',
      ai: 'AI',
    },
    questions: questions({
      simulated: {
        q: '멀리 있는 몹도 시뮬레이션되나요?',
        a: [
          [
            '아니요, 일부러 그렇게 했습니다. 그래서 최적화된 모드입니다. Minecraft는 일정 거리, 곧 시뮬레이션 거리를 넘으면 개체를 더는 시뮬레이션하지 않습니다. Living Horizon은 그 거리를 넘어서지만 시뮬레이션은 하지 않습니다. 그곳에서 일어날 법한 일을 흉내 내는 몹의 복사본을 렌더링합니다.',
          ],
          [
            '모드는 시뮬레이션 거리를 바꾸지 않습니다. 몹 농장, 몹 생성, 몹 수 제한도 바뀌지 않습니다.',
          ],
        ],
      },
      visual: {
        q: '보이기만 하는 건가요? 몹 농장이 망가지나요?',
        a: [
          [
            { strong: '보이기만 할 뿐입니다.' },
            ' 멀리 있는 몹은 AI가 없고, 때릴 수도 없습니다. 몹 농장, 몹 생성, 몹 수 제한은 바뀌지 않습니다.',
          ],
        ],
      },
      real: {
        q: '멀리 있는 몹은 진짜인가요, 아니면 무작위로 놓인 건가요?',
        a: [
          [
            '진짜 몹의 복사본이며, 내 게임이나 서버가 마지막으로 시뮬레이션하거나 불러온 곳에 있습니다. 그 뒤로 죽거나 사라진 몹은 가까이 갈 때까지 계속 보일 수 있습니다. 아무도 탐험하지 않은 땅의 몹은 시드로 추측된 몹입니다. 막상 가 보면 다르거나 없을 수 있습니다.',
          ],
        ],
      },
      simulation: {
        q: '시뮬레이션 거리나 개체 거리를 높이는 것과 무엇이 다른가요?',
        a: [
          [
            'Living Horizon은 진짜 몹을 실행하지 않습니다. 시뮬레이션 거리를 높이면 서버가 진짜 몹을 더 많이 실행하므로 부담이 크고, 그래도 일정 거리까지만 몹을 보냅니다. Living Horizon은 대신 복사본을 보여 줍니다. 복사본은 간단한 애니메이션을 재생하고, 멀리서는 간소화된 이미지가 됩니다.',
            { settings: ['impostors'] },
          ],
        ],
      },
      range: {
        q: '몹과 플레이어를 얼마나 멀리까지 보여 주나요?',
        a: [
          [
            '원하는 만큼 멀리요. 제한은 없고, 컴퓨터 성능에 달려 있습니다.',
            { settings: ['mobMaxDistance', 'playerMaxDistance', 'entityMaxDistance'] },
          ],
          [
            '몹은 내 게임이나 서버가 한 번 시뮬레이션하거나 불러온 적이 있어야 보입니다. 아무도 탐험하지 않은 땅에서는 추측된 몹이 보입니다.',
          ],
        ],
      },
      mods: {
        q: '내가 쓰는 모드와 함께 작동하나요?',
        a: [
          [
            '아마 그럴 겁니다. Voxy, Distant Horizons, Lodistance, Ecstatic, Bobby, Sodium, Iris, 셰이더 팩과 함께 작동합니다(',
            { link: 'compatibilitySection', text: '호환성' },
            ' 참고). Living Horizon은 멀리 있는 몹, 플레이어, 새만 추가할 뿐, 다른 모드가 세계를 보여 주는 방식은 바꾸지 않습니다. 아직 테스트하지 않은 모드는 GitHub의 ',
            { link: 'modCompatibility', text: 'mod compatibility' },
            ' 라벨에 모여 있습니다. 문제가 생기면 모드 이름과 버전을 적어 ',
            { link: 'issues', text: '이슈' },
            '를 열어 주세요.',
          ],
        ],
      },
      modMobs: {
        q: '다른 모드의 몹도 멀리서 보이나요?',
        a: [
          [
            '네. 다만 모드가 Minecraft와 너무 다른 방식으로 만든 몹은 보이지 않습니다. 보이지 않는 몹이 있다면 ',
            { link: 'issues', text: '이슈' },
            '나 ',
            { link: 'discord', text: 'Discord' },
            '에서 그 모드의 지원을 요청해 주세요.',
          ],
        ],
      },
      farTerrain: {
        q: 'Voxy, Distant Horizons, Lodistance, Ecstatic이 필요한가요?',
        a: [
          [
            '아니요. 없어도 멀리 있는 몹과 플레이어가 렌더 거리까지 게임 자체의 블록 위에 보입니다. 그중 하나가 있으면 그 모드가 렌더링하는 블록 위에도 보입니다.',
          ],
        ],
      },
      frameRate: {
        q: '프레임이 떨어지나요?',
        a: [
          [
            '조금은요: 몹을 더 많이 그리면 프레임이 떨어집니다. 게임이 느려진다면 간소화된 이미지를 켜 두고 더 낮은 사전 설정을 고르세요.',
            { settings: ['impostors', 'impostorEntities', 'preset'] },
          ],
          [
            '이 두 설정을 모두 무제한으로 하면 게임이 튕길 수 있습니다.',
            { settings: ['maxDistantMobs', 'mobMaxDistance'] },
          ],
        ],
      },
      choose: {
        q: '무엇을 보여 줄지 고를 수 있나요?',
        a: [
          [
            '네. 각 부분을 켜고 끌 수 있습니다.',
            { settings: ['distantMobs', 'enabled', 'offlinePlayers', 'skyBirds'] },
          ],
          ['몹을 하나하나 고를 수도 있습니다.', { settings: ['chooseMobs'] }],
        ],
      },
      world: {
        q: '내 세계를 바꾸거나 청크를 불러오나요?',
        a: [
          [
            '아니요. 세계의 어떤 것도 바꾸지 않고, 청크도 불러오지 않습니다. 기억한 내용은 자체 파일에 저장합니다: ',
            { code: 'config' },
            ' 폴더, 그리고 서버가 공유하는 내용은 세계 폴더의 ',
            { code: 'livinghorizon-positions.dat' },
            '에 저장합니다. 모드를 제거해도 세계는 그대로입니다.',
          ],
          ['서버에서 이 모드는 모드가 있는 플레이어에게만 위치를 보냅니다.'],
        ],
      },
      server: {
        q: '서버에도 모드가 필요한가요?',
        a: [
          [
            '아니요. 거의 모든 기능이 싱글플레이에서 작동하고, 모드를 설치한 채로 어떤 서버에도 접속할 수 있습니다. 하지만 다른 플레이어를 멀리서 보려면 서버에도 모드가 있어야 합니다. 그러면 서버가 더 많은 몹과 접속을 종료한 플레이어도 공유합니다. ',
            { link: 'serversSection', text: '멀티플레이' },
            '를 참고하세요.',
          ],
        ],
      },
      paper: {
        q: 'Paper나 Spigot 서버에서도 작동하나요?',
        a: [
          [
            '모드를 설치한 채로 그런 서버에서 플레이할 수 있습니다. 모드가 없는 여느 서버와 같습니다. 하지만 모드 자체는 Fabric, Quilt, NeoForge, Forge 서버에만 설치할 수 있으므로 Paper나 Spigot 서버는 아무것도 공유하지 않습니다. Paper용 플러그인은 ',
            { link: 'paperPlugin', text: '#156' },
            '에서 논의하고 있습니다.',
          ],
        ],
      },
      nothing: {
        q: '멀리 있는 몹이나 플레이어가 보이지 않습니다. 왜 그런가요?',
        a: [
          {
            list: [
              [
                '멀리 있는 플레이어를 보려면 서버에도 모드가 있어야 합니다. 서버 주인이 공유할 플레이어를 제한했을 수도 있습니다(',
                { link: 'serverSettings', text: '서버 설정' },
                ' 참고).',
              ],
              [
                '모드가 없는 서버에서는 내가 만난 몹만 보입니다. Voxy나 Distant Horizons가 있으면 추측된 몹도 보입니다.',
              ],
            ],
          },
        ],
      },
      cheat: {
        q: '치트로 쓸 수 있나요? 서버에서 허용되나요?',
        a: [
          [
            '서버가 허용하는 곳에서만 다른 플레이어를 보여 줍니다. 멀리 있는 플레이어는 모드가 있는 서버에서만 보이며, 무엇을 공유할지는 서버 주인이 정합니다: 얼마나 멀리까지, 팀원끼리만 볼지, 어떤 플레이어와 차원을 숨길지. ',
            { code: '"sharePlayers": false' },
            '로 끌 수 있습니다(',
            { link: 'serverSettings', text: '서버 설정' },
            ' 참고). 투명화 상태인 플레이어와 관전 모드인 플레이어는 절대 공유되지 않습니다. 웅크린 플레이어는 지금은 공유됩니다(',
            { link: 'sneaking', text: '#269' },
            ').',
          ],
          [
            '다른 서버에서는 내 게임이 직접 본 것만 보입니다. 이 모드는 서버에 아무것도 보내지 않습니다. 다만 서버마다 모드에 관한 규칙이 따로 있으니, 운영진에게 물어보세요.',
          ],
        ],
      },
      bedrock: {
        q: '베드락 에디션 버전이 있나요?',
        a: [['아니요. Living Horizon은 Minecraft Java 에디션용 모드입니다.']],
      },
      version: {
        q: '내 게임 버전이 지원되지 않습니다. 앞으로 지원되나요?',
        a: [
          [
            { link: 'discord', text: 'Discord' },
            '에서 어떤 버전과 로더로 플레이하는지 알려 주세요. 다음에 무엇을 할지 정하는 데 도움이 됩니다.',
          ],
        ],
      },
      modpack: {
        q: '모드팩에 넣어도 되나요?',
        a: [['네. 공식 파일을 사용하고 출처를 밝혀 주세요.']],
      },
      abandoned: {
        q: '프로젝트가 중단되면 어떻게 되나요?',
        a: [
          [
            '라이선스에 대비책이 있습니다. 프로젝트가 중단되었다고 선언되면(저장소가 보관 처리되거나 README에 그렇게 적히면) 라이선스가 GPL로 바뀝니다: 출처만 밝히면 누구나 프로젝트를 이어 갈 수 있습니다. ',
            { link: 'license', text: '라이선스' },
            '의 5항을 참고하세요.',
          ],
        ],
      },
      ai: {
        q: 'AI로 만들었나요?',
        a: [
          [
            '네, 일부러 그렇게 했습니다. Living Horizon은 무엇보다 제 실험장이며, 여기서 AI 오케스트레이션 역량을 키우고 있습니다. AI는 이제 소프트웨어 개발의 일부이고, 언젠가는 누구나 로컬에서 쓸 수 있게 될 것입니다. 이에 대비해야 하고, 저는 이 프로젝트로 대비하기로 했습니다. 이런 모드가 없었고 제게 필요했기 때문에 만든 것이기도 합니다.',
          ],
          [
            '코드의 상당 부분은 AI가 작성합니다. 모드가 어떻게 작동할지는 제가 정하고, 모든 변경을 게임에서 테스트하고, 잘못된 부분을 고칩니다. 작동 방식도 알고 있습니다: 임포스터, LOD, 미리 만든 애니메이션 같은 기법은 제 직업인 게임 개발에서 흔히 쓰입니다. AI가 없었다면 이 프로젝트는 존재할 수 없었습니다: 4개의 로더와 약 15개의 Minecraft 버전에서 다른 여러 모드와 함께 작동하며, 버전마다 맞추고 고칠 것이 많습니다.',
          ],
          [
            '이 프로젝트에서 가장 많이 배운 것은 자동화입니다: 무엇을 자동화할 수 있는지, 프로젝트를 어떻게 구성할지, AI가 무엇을 할 수 있고 무엇을 못 하는지. 구축된 모든 것을 이해하고 있으며, 그 구조를 계속 점검합니다. AI에게 전부 맡기면 되지 않습니다: 잘 알고 이끌어야 합니다. 이런 프로젝트는 아직 누구나 할 수 있는 것이 아닙니다. 그래도 시간이 듭니다: 테스트, 읽기, 자동화가 하는 일을 이해하기, 그리고 많은 고민.',
          ],
          [
            '이 점이 거부감을 줄 수 있다는 것은 이해합니다. 하지만 예전의 소프트웨어 개발은 끝났습니다. 저 역시 2017년부터 콜 오브 듀티: 블랙 옵스 3의 모더였습니다: 제 모드는 Steam 창작마당에서 100만 회 넘게 다운로드되었습니다(제 ',
            { link: 'portfolio', text: '포트폴리오' },
            ' 참고). 안타깝게도 발전은 따라가야 합니다.',
          ],
        ],
      },
      modrinth: {
        q: 'Modrinth에 있나요?',
        a: [
          [
            '네, ',
            { link: 'modrinth', text: 'Modrinth 페이지' },
            '에 있습니다. Modrinth가 프로젝트를 거절했었지만 지금은 다시 돌아왔습니다. 다만 목록에서 숨겨져 있어 Modrinth 검색에는 나오지 않으며, 링크가 필요합니다. ',
            { link: 'modrinthRules', text: 'Modrinth 규칙' },
            '은 주로 AI로 만든 프로젝트의 공개를 허용하지 않습니다.',
          ],
          [
            '같은 파일은 ',
            { link: 'curseforge', text: 'CurseForge' },
            ', ',
            { link: 'nexus', text: 'Nexus Mods' },
            ', ',
            { link: 'releases', text: 'GitHub 릴리스 페이지' },
            '에도 있습니다.',
          ],
          [
            '목록에서 숨겨졌다고 해서 위험하다는 뜻은 아닙니다. 코드는 ',
            { link: 'github', text: 'GitHub 저장소' },
            '에 공개되어 있고, GitHub가 모든 릴리스를 그 코드로 빌드하며 빌드 로그도 공개되어 있습니다. 이 모드에는 인터넷에 연결하는 자체 코드가 없습니다.',
          ],
        ],
      },
    }),
    ask: 'Discord에서 묻기',
    copyLink: '링크 복사',
    copied: '링크가 복사되었습니다',
    issue: '이슈 열기',
  },

  download: {
    eyebrow: '다운로드',
    title: 'Living Horizon',
    accent: '다운로드',
    text: {
      before: '무료입니다. 게임 버전과 로더를 고른 다음, 파일을',
      after: '폴더에 넣으세요.',
    },
    latest: '최신 릴리스',
    version: 'Minecraft 버전',
    loader: '로더',
    needs: { before: '·', after: '필요' },
    untested: '이 파일로 게임은 실행되지만, 세계에서 작동하는지는 아직 아무도 알려 주지 않았습니다',
    jar: 'jar 다운로드',
    allFiles: 'GitHub의 모든 파일',
    releasePage: '릴리스 페이지에서 받기',
    sameJar: '같은 jar를 서버에도',
    pick: '릴리스 페이지나 CurseForge에서 파일을 고르세요.',
    total: '다운로드 수, 모든 플랫폼',
    count: (n: number) => p(n, { other: '다운로드 {n}회' }),
    noCount: '다운로드 수를 확인할 수 없음',
    soon: '곧 출시',
    checking: '확인 중…',
    everyFile: '모든 파일',
    /** How many modpacks ship the mod: in the modpacks' row above and the modpacks section. */
    packs: (n: number) => p(n, { other: '모드팩 {n}개' }),
  },

  modpacks: {
    eyebrow: '모드팩',
    title: 'Living Horizon이 들어 있는',
    accent: '모드팩.',
    text: '직접 만든 모드팩도 여기에 자동으로 표시됩니다.',
    by: (authors: string) => `제작: ${authors}`,
    /** A button to the modpack's own page on CurseForge or Modrinth. */
    get: (platform: string) => `${platform}에서 다운로드`,
    none: '아직 Living Horizon이 들어 있는 모드팩이 없습니다. 내 모드팩이 첫 번째가 될 수 있습니다.',
    loading: '모드팩을 불러오는 중…',
    /** The link to the modpacks page, under the home page's cards. */
    all: (n: number) => p(n, { other: '모드팩 {n}개 모두 보기' }),
  },

  mods: {
    eyebrow: '호환성',
    title: '내 모드와',
    accent: '함께 작동하나요?',
    text: '작동하는 모드, 알려진 문제가 있는 모드, 아직 아무도 테스트하지 않은 모드를 확인하세요. 목록은 테스트할 때마다 늘어납니다. 메모는 영어입니다.',
    search: '모드 검색',
    filter: '상태별 필터',
    all: '전체',
    status: { works: '작동', issue: '알려진 문제', untested: '아직 테스트 안 됨' },
    /** The heading of the shader packs, after the mods. */
    shaders: '셰이더 팩',
    issue: (n: number) => `이슈 #${n}`,
    /** A link that only shows the platform's logo. */
    page: (platform: string) => `${platform} 페이지`,
    none: '검색과 일치하는 모드가 없습니다.',
    missing: {
      title: '목록에 없는 모드가 있나요?',
      text: 'Living Horizon이 그 모드와 어떻게 작동하는지 좋든 나쁘든 알려 주세요. 모든 보고가 도움이 됩니다.',
      link: '모드 알려 주기',
    },
    /** Shown when GitHub cannot be reached and there is no copy of the list. */
    failed: '지금은 목록을 불러올 수 없습니다. GitHub에서 언제든 볼 수 있습니다.',
    failedLink: 'GitHub에서 목록 보기',
  },

  /** The testing page: the latest build of develop, then the latest of each open pull request. */
  testing: {
    eyebrow: '테스트',
    title: '다음 버전을 먼저 써 보세요,',
    accent: '출시되기 전에.',
    text: '테스트 빌드는 변경이 준비되는 대로 모든 게임 버전과 로더용으로 나옵니다. 발견한 것을 알려 주세요. 여러분의 보고에 따라 출시 시기가 정해집니다.',
    /** The latest build of develop: everything ready for the next version. */
    general: {
      title: '다음 버전',
      text: '다음 출시를 위해 준비된 모든 변경이 들어 있습니다.',
    },
    /** The builds of a pull request each, still open on GitHub. */
    single: {
      title: '변경을 하나씩',
      text: '각 버전은 다른 모드 지원처럼 모드에 아직 없는 변경을 하나 더합니다.',
    },
    /** The mods a pull request's build is for, by name. */
    compat: (mods: string) => `${mods} 호환성`,
    pull: (n: number) => `풀 리퀘스트 #${n}`,
    /** What a pull request's build holds besides its own change. */
    builtOn: {
      develop: '아직 개발 중인 다음 버전 기반',
      main: '출시된 버전 기반',
      other: (branch: string) => `${branch} 브랜치 기반`,
    },
    /** A pull request's build published before the latest release. */
    older: (version: string) =>
      `v${version} 이전에 만들어져 그 버전의 일부 변경이 빠져 있을 수 있습니다.`,
    latest: '최신 테스트 빌드',
    badge: '테스트 빌드',
    warning:
      '이 버전은 아직 완성되지 않아 문제가 생길 수 있습니다. 써 보기 전에 세계를 백업하세요.',
    notes: '달라진 점',
    /** Shown in a language other than English: the notes come from GitHub. */
    notesEnglish: 'GitHub의 빌드에서 그대로 가져온 영어 내용입니다.',
    previous: '이전 테스트 빌드',
    none: '지금은 테스트 빌드가 없습니다. 다음 빌드는 공개되는 대로 여기에 나타납니다.',
    report: {
      title: '문제를 발견하셨나요?',
      text: '게임 버전, 로더, 모드와 본 내용을 적어 이슈를 열어 주세요.',
      link: '이슈 열기',
    },
    discord: {
      title: '테스터와 함께하기',
      text: '모든 테스트 빌드는 Discord에서 공지되며, 테스터들이 그곳에서 발견한 것을 나눕니다.',
      link: 'Discord 참여',
    },
  },

  /** The support page: donations first, then the other ways to help. */
  support: {
    eyebrow: '프로젝트 후원',
    title: 'Living Horizon을',
    accent: '후원하세요.',
    text: '이 모드는 무료이며 여가 시간에 만듭니다. 후원하거나, 아래 방법으로 무료로 도울 수 있습니다.',
    donate: {
      title: '후원하기',
      text: '후원은 모드에 들이는 시간에 쓰입니다: 새 기능, 수정, 더 많은 버전 지원.',
    },
    others: '다른 도움 방법',
    star: {
      title: 'GitHub에 스타 누르기',
      text: '스타는 다른 플레이어가 프로젝트를 찾는 데 도움이 됩니다.',
      link: 'GitHub에 스타 누르기',
    },
    test: {
      title: '내 환경에서 테스트하기',
      text: '사용하는 게임 버전, 로더, 모드에서 어떻게 작동하는지 좋든 나쁘든 알려 주세요.',
      link: '결과 보고하기',
    },
    contribute: {
      title: '번역하거나 기여하기',
      text: '코드, 수정, 번역을 GitHub에 풀 리퀘스트로 보내 주세요.',
      link: '기여 가이드',
    },
    share: {
      title: '소개하기',
      text: '스크린샷을 공유하고, 친구에게 알리고, 다음에 보고 싶은 것을 Discord에서 말해 주세요.',
      link: 'Discord 참여',
    },
    thanks: 'Living Horizon과 함께 플레이해 주셔서 감사합니다.',
  },

  settings,

  footer: {
    tagline: '무제한 몹 렌더 거리. 게임과 서버를 위한 Minecraft Java Edition 모드.',
    beta: '베타: 버그가 있을 수 있습니다. 발견하면 알려 주세요.',
    project: '프로젝트',
    docs: '문서',
    license: '라이선스',
    community: '커뮤니티',
    bug: '버그 신고',
    contribute: '기여하기',
    /** Around the link to ModpackIndex, which lists the modpacks. */
    modpacks: { before: '모드팩 목록 제공:', after: '' },
    official:
      '공식 Minecraft 제품이 아닙니다. Mojang 또는 Microsoft의 승인을 받지 않았으며 관련이 없습니다.',
  },
};
