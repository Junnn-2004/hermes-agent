import type { RedesignOverlay } from './types'

// Korean wording for the redesigned shell: only the keys whose text differs from the base catalog.
export const koRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc: '루틴이 완료되면 결과가 여기에 표시됩니다.',
    newResultsTitle: (count: number) => `새 루틴 결과 ${count}건`
  },
  sharedMetrics: {
    collectedMilestones: '설정: 완료한 단계, 제공업체 연결, 스킬·플러그인·루틴 수',
    sending:
      '공유를 켜면 Hermes는 이 에이전트용 임의 ID와 함께 하루 한 번 Nous에 통계를 보냅니다. Hermes가 설치되었다는 1회성 기록을 제외하면 동의 이전의 통계는 절대 보내지 않습니다. 설정에서 언제든 변경할 수 있습니다.',
    sendDesc:
      '횟수만 집계해 이 에이전트용 임의 ID와 함께 하루 한 번 보냅니다. 메시지, 파일, 경로, 오류 텍스트는 절대 포함하지 않습니다.',
    consentBody:
      'Hermes는 사용 방식을 집계할 수 있습니다: 채팅 길이, 실행된 모델과 도구, 실패한 시점. 메시지, 파일, 경로, 오류 텍스트는 절대 기록하지 않습니다.',
    collectedActivity: '채팅: 길이, 결과, 오류 유형, 하루 활성 시간'
  },
  appTour: {
    capabilities: {
      text: '에이전트가 사용할 수 있는 스킬, 도구, 플러그인입니다. 여기서 더 추가할 수 있습니다.'
    },
    messaging: {
      text: 'Telegram, Slack, Discord 등에서 에이전트와 연락할 수 있습니다.'
    },
    newSession: {
      text: '새 채팅마다 고유한 컨텍스트를 가집니다. 작업별로 하나씩 사용해 보세요.'
    }
  },
  firstRun: {
    intro: {
      greeting: '안녕하세요, 저는 당신의 에이전트입니다.'
    },
    guide: {
      upgradeRequired:
        '채팅 없이 설정하려면 이 머신의 Hermes를 업데이트해야 합니다. 해당 머신에서 hermes update를 실행하고 Hermes를 다시 시작한 뒤 다시 시도하세요. 기존 채팅은 그대로 유지됩니다.'
    }
  },
  connectors: {
    disclaimer: '연결은 선택 사항입니다. 에이전트가 사용하도록 허용할 앱만 권한을 부여하세요.',
    namedAccount: (app: string, alias: string) => `에이전트가 이 ${app} 계정의 이름을 ${alias}(으)로 지정했습니다.`,
    unavailable: '이 채팅에서는 커넥터를 사용할 수 없습니다.'
  },
  catalog: {
    toolsets: {
      mostUsedBlurb: '이 에이전트가 가장 자주 사용하는 도구 모음입니다.',
      essentialsBlurb: '일상적인 에이전트 작업을 위한 도구입니다.',
      themes: {
        recall: {
          blurb: '에이전트가 기억하는 내용과 검색할 수 있는 스킬 및 기록입니다.'
        },
        more: {
          blurb: '이 에이전트가 켤 수 있는 그 밖의 모든 기능입니다.'
        }
      }
    },
    installDescription: '이 스킬은 새 채팅에서 사용할 수 있습니다. 신뢰하는 출처만 설치하세요.',
    installHint: '설치하기 전에 출처를 확인하세요. 변경 사항은 새 채팅부터 적용됩니다.'
  },
  connectorsPage: {
    page: {
      noMatchBody: '일치하는 항목이 없습니다. 직접 MCP 서버를 추가해 에이전트에 더 많은 도구를 연결해 보세요.'
    },
    dialog: {
      disconnectBody:
        '이 에이전트뿐만 아니라 같은 Nous 계정을 쓰는 모든 에이전트에서 해당 계정 연결이 해제됩니다. 언제든 다시 연결할 수 있습니다.',
      appSwitch: (name: string) => `에이전트가 ${name}을(를) 사용할 수 있습니다`,
      nousLine: 'Nous 앱은 에이전트가 아니라 계정을 따릅니다.',
      rulesSignIn: '여기서 에이전트가 할 수 있는 작업을 변경하려면 로그인하세요.'
    },
    accounts: {
      removeBody:
        '이 에이전트뿐만 아니라 같은 Nous 계정을 쓰는 모든 에이전트에서 연결된 계정이 제거됩니다. 다른 계정은 연결된 상태로 유지됩니다.'
    },
    tools: {
      summaryTitle: (name: string) => `에이전트가 ${name}에서 할 수 있는 작업`,
      summaryPreviewTitle: (name: string) => `연결하면 에이전트가 ${name}에서 할 수 있는 작업`,
      goneBody: '에이전트가 더 이상 이 항목을 호출할 수 없습니다. 아무것도 저절로 사라지지 않도록 직접 제거하기 전까지 목록에 남아 있습니다.'
    }
  },
  common: {
    bots: '에이전트'
  },
  boot: {
    steps: {
      connectingGateway: '머신에 연결하는 중',
      loadingSessions: '최근 채팅 불러오는 중'
    },
    failure: {
      remoteTitle: '원격 머신 로그인 필요',
      remoteDescription:
        '원격 머신의 로그인 세션이 만료되었습니다. 다시 연결하려면 다시 로그인하세요. 채팅이나 설정은 삭제되지 않습니다.',
      useLocalGateway: '로컬 머신 사용',
      gatewaySettings: '머신 설정',
      remoteSignInHint: signInLabel =>
        `저장된 원격 브라우저 세션에서 로그아웃한 뒤 ${signInLabel}을(를) 엽니다. 대신 기본 탑재된 백엔드로 전환하려면 “로컬 머신 사용”을 선택하세요.`,
      remoteFailureHint: '머신 설정에서 머신 URL과 로그인 상태를 확인하거나 로컬 머신으로 전환하세요.',
      cloudDownDescription:
        '연결된 Nous 관리형 클라우드 에이전트가 서버 오류를 반환하고 있습니다. 여기서는 다시 시작할 수 없습니다. 상태를 확인하거나, 로컬 머신으로 전환하거나, 지원을 받으세요.',
      signedInMessage: '원격 머신에 다시 연결하는 중…',
      signInToRemoteGateway: '원격 머신에 로그인'
    }
  },
  notifications: {
    sharedProfileWarning:
      '다른 Hermes 설치본이 이 에이전트를 사용 중입니다. 두 설치본이 설정과 데이터를 공유하므로 변경 사항이 충돌할 수 있습니다. 계속 진행하거나, 변경하기 전에 다른 설치본을 닫으세요.',
    errors: {
      gatewayAuthFailed:
        '이 Hermes가 저장된 로그인을 더 이상 수락하지 않습니다. 머신을 열어 다시 로그인하거나 새 액세스 토큰을 붙여 넣은 뒤 다시 시도하세요.'
    },
    actions: {
      openGateways: '머신 열기'
    },
    voice: {
      liveDelegationFailed: '에이전트에 요청을 넘기지 못했습니다',
      couldNotStartSession: '음성 채팅을 시작하지 못했습니다',
      liveEnded: '실시간 음성 채팅이 종료되었습니다',
      liveEndedConnectionLost: '실시간 음성 채팅 연결이 끊어졌습니다.',
      liveEndedClosed: '서비스에 의해 실시간 음성 채팅이 종료되었습니다.'
    },
    native: {
      inputBody: '에이전트가 응답을 기다리고 있습니다.',
      turnDoneTitle: '에이전트 작업 완료'
    }
  },
  promptNotices: {
    sessionCommands: {
      busy: command =>
        `채팅이 사용 중입니다 — 에이전트가 아직 응답하는 중입니다. 먼저 현재 응답을 중지한 뒤(중지 버튼 또는 터미널에서 Ctrl+C) /${command}을(를) 실행하세요.`,
      busyCompressing: command => `채팅이 사용 중입니다 — /compress가 실행 중이니 끝난 뒤 /${command}을(를) 실행하세요.`,
      titleSet: (title, queued) => `채팅 제목이 설정되었습니다: ${title}${queued ? ' (채팅이 시작되는 동안 대기 중)' : ''}`,
      titleCleared: '채팅 제목을 지웠습니다.'
    },
    desktopCommands: {
      configFooter:
        '설정에서 변경하거나, Hermes가 실행 중인 머신에서 `hermes config edit`로 config.yaml을 편집하세요.',
      historyHermes: '에이전트',
      saveLegacyRefused:
        '저장되지 않았습니다: 이 머신의 Hermes는 민감 정보 제거·이름 지정·비 JSON 형식 내보내기를 지원하지 않습니다. Hermes를 업데이트하거나 옵션 없이 /save를 실행해 해당 머신에 원본 JSON을 저장하세요.',
      savedOnHost: path => `Hermes가 실행 중인 머신에 저장했습니다: ${path}`,
      exportRemote:
        '/export는 Hermes가 실행 중인 머신에서 에이전트를 패키징하며, 그 머신은 이 컴퓨터가 아닙니다. 해당 머신에서 `hermes profile export`를 실행하세요.',
      importRemote:
        '/import는 Hermes가 실행 중인 머신에 에이전트를 설치하며, 그 머신은 이 컴퓨터가 아닙니다. 해당 머신에서 `hermes profile import <archive>`를 실행하세요.',
      checkpointsDisabled: '이 채팅에서는 체크포인트가 활성화되어 있지 않습니다(config.yaml에서 checkpoints.enabled를 설정하세요).',
      backupUsage: '사용법: /backup export [agent] | /backup import — /backup snapshot은 터미널에서 실행합니다'
    }
  },
  sendDiagnostics: {
    privacyNotice:
      '디버그 번들을 Nous 내부 저장소에 업로드합니다(공개 게시물이 아닙니다). 시스템 정보(OS, 버전, 제공업체, 설정된 API 키 종류 — 키 자체는 절대 포함하지 않음)와 전체 에이전트·Hermes 서비스·데스크톱 로그(각 최대 512 KB)가 포함되며, 여기에는 대화 내용, 도구 출력, 파일 경로가 들어 있을 수 있습니다. 비밀 정보는 업로드 전에 가려집니다. 번들은 Nous 직원과 허용 목록에 등록된 Discord 중재자만 열람할 수 있으며 14일 후 자동으로 삭제됩니다.'
  },
  keybinds: {
    categories: {
      profiles: '에이전트',
      session: '채팅'
    },
    actions: {
      'nav.profiles': '에이전트 열기',
      'nav.cron': '루틴 열기',
      'view.toggleProfileRail': '에이전트 레일 전환',
      'profile.default': '기본 에이전트로 전환',
      'profile.switch.1': '에이전트 1로 전환',
      'profile.switch.2': '에이전트 2로 전환',
      'profile.switch.3': '에이전트 3으로 전환',
      'profile.switch.4': '에이전트 4로 전환',
      'profile.switch.5': '에이전트 5로 전환',
      'profile.switch.6': '에이전트 6으로 전환',
      'profile.switch.7': '에이전트 7로 전환',
      'profile.switch.8': '에이전트 8로 전환',
      'profile.switch.9': '에이전트 9로 전환',
      'profile.switch.10': '에이전트 10으로 전환',
      'profile.switch.11': '에이전트 11로 전환',
      'profile.switch.12': '에이전트 12로 전환',
      'profile.switch.13': '에이전트 13으로 전환',
      'profile.switch.14': '에이전트 14로 전환',
      'profile.switch.15': '에이전트 15로 전환',
      'profile.switch.16': '에이전트 16으로 전환',
      'profile.switch.17': '에이전트 17로 전환',
      'profile.switch.18': '에이전트 18로 전환',
      'profile.next': '다음 에이전트',
      'profile.prev': '이전 에이전트',
      'profile.toggleAll': '모든 에이전트 보기 전환',
      'profile.create': '에이전트 만들기',
      'agents.new': '새 에이전트(에이전트 페이지)',
      'nav.artifacts': '라이브러리 열기',
      'session.new': '새 채팅',
      'session.newTab': '새 채팅 탭',
      'session.next': '다음 채팅',
      'session.prev': '이전 채팅',
      'session.slot.1': '최근 채팅 1로 전환',
      'session.slot.2': '최근 채팅 2로 전환',
      'session.slot.3': '최근 채팅 3으로 전환',
      'session.slot.4': '최근 채팅 4로 전환',
      'session.slot.5': '최근 채팅 5로 전환',
      'session.slot.6': '최근 채팅 6으로 전환',
      'session.slot.7': '최근 채팅 7로 전환',
      'session.slot.8': '최근 채팅 8로 전환',
      'session.slot.9': '최근 채팅 9로 전환',
      'session.focusSearch': '채팅 검색',
      'session.togglePin': '현재 채팅 고정 / 고정 해제',
      'session.archive': '현재 채팅 보관',
      'view.toggleSidebar': '채팅 사이드바 전환',
      'view.cycleSidebarGrouping': '채팅 묶음 방식 순환'
    }
  },
  settings: {
    subpages: {
      gatewayConnection: '기본 머신'
    },
    nav: {
      gateway: '머신',
      sessions: '채팅'
    },
    plugins: {
      installModal: {
        profileLabel: '설치할 에이전트',
        desktopTargetFromPackage: '위 패키지에서 이 앱으로 불러옵니다 — 모든 에이전트에 동일하게 적용됩니다'
      }
    },
    backup: {
      backupHelp:
        '모든 에이전트, 설정, 메모리, 스킬, 루틴, 채팅 기록, 키를 하나의 파일에 담습니다. 비공개로 보관하세요.',
      replaces: ['메모리', '페르소나', '스킬', '대화', '루틴', '설정', 'API 키 및 로그인'],
      gatewayDown: agent =>
        `파일은 도착했지만 ${agent}이(가) 다시 시작되지 않아 봇과 루틴이 실행되지 않고 있습니다. Hermes Cloud 포털에서 다시 시작하거나 해당 머신에서 \`hermes gateway start\`를 실행하세요.`
    },
    vault: {
      otpHint:
        '2단계 인증을 켤 때 사이트에서 표시하는 "설정 키"입니다. 저장해 두면 에이전트가 직접 코드를 생성합니다.'
    },
    notifications: {
      kinds: {
        input: {
          description: '에이전트가 질문했거나 암호 또는 비밀 값이 필요합니다.'
        },
        inbox: {
          label: '루틴 결과',
          description: '루틴이 완료되어 결과가 받은편지함에 도착했습니다.'
        }
      }
    },
    searchPlaceholder: {
      gateway: '머신 연결...',
      sessions: '보관된 채팅 검색...'
    },
    appearance: {
      reactionsDesc: 'iMessage 스타일의 이모지 반응입니다 — 메시지에 반응할 수 있고 에이전트도 내 메시지에 반응할 수 있습니다.',
      tipsDesc:
        '앱과 에이전트가 가끔 알려 주는 팁입니다. 각 팁은 한 번만 표시됩니다. 처음 30일이 지나면 자동으로 꺼지며 언제든 다시 켤 수 있습니다.',
      toursDesc:
        '에이전트가 앱을 안내하면서 각 단계를 강조 표시합니다. 처음 30일이 지나면 자동으로 꺼지며 언제든 다시 켤 수 있습니다.',
      themeProfileNote: profile => `${profile}에 저장됩니다 — 각 에이전트는 자체 테마를 유지합니다.`,
      pet: {
        intro:
          '앱 위를 떠다니며 에이전트의 동작에 반응하는 움직이는 petdex 마스코트를 입양하세요 — 도구가 실행되는 동안 달리고, 성공하면 축하하며, 오류가 나면 시무룩해집니다.'
      },
      sessionDensityTitle: '채팅 목록 밀도',
      sessionDensityDesc: '사이드바의 채팅 제목 아래에 표시할 컨텍스트 양을 선택하세요.'
    },
    uninstallSection: {
      options: {
        full: {
          description: '앱, 에이전트, 그리고 모든 사용자 데이터(구성, 채팅, 루틴, 비밀 값, 로그)를 제거합니다.'
        }
      }
    },
    memoryLayers: {
      noProviderDesc:
        '에이전트가 아래 기본 제공 계층만 사용합니다. 외부 제공업체를 추가하려면 설정 › 메모리 및 컨텍스트에서 선택하세요.',
      builtinDesc:
        'MEMORY.md와 USER.md는 외부 제공업체와 분리된 에이전트 자체 메모리입니다. 둘 다 기본적으로 채팅에 불러오며, 설정 › 메모리 및 컨텍스트의 메모리 및 사용자 프로필 토글로 각각 끌 수 있습니다. 외부 제공업체는 이 계층에 더해질 뿐 이를 대체하지 않습니다.',
      selectedDesc: current => `아직 활성화되지 않았습니다: 이 선택을 저장하기 전까지 채팅은 계속 ${current}을(를) 사용합니다.`,
      providerDesc: name => `${name}은(는) 기본 제공 계층 위에 모든 채팅에 자체 회상 기능을 더합니다.`
    },
    about: {
      channel: {
        heldBody: v =>
          `이 빌드는 안정판 ${v}보다 최신입니다. 채팅이 이미 ${v}에서 열 수 없는 Hermes 런타임을 사용하고 있으므로, 더 새로운 안정판이 출시될 때까지 이 빌드를 유지합니다.`
      }
    },
    connections: {
      title: '등록된 머신',
      intro:
        '이 기기와 원격, SSH 또는 Cloud 연결을 통해 접속할 수 있는 모든 Hermes 실행 머신을 관리합니다.',
      stagedNote:
        '모든 머신이 연결된 상태를 유지합니다. 에이전트, 채팅, 메시징, 루틴은 각 머신에 속하며, 채팅 화면에서 모두 함께 볼 수 있습니다.',
      launchModeTitle: '시작 시 마지막으로 사용한 머신의 채팅으로 돌아가기',
      launchModeDesc: '끄면 기본 머신에서 채팅이 열립니다.',
      searchPlaceholder: '머신 검색…',
      noSearchResults: '검색어와 일치하는 머신이 없습니다.',
      kindRemote: '원격 머신',
      kindRemoteDesc: 'LAN, Tailscale 또는 인터넷을 통해 HTTP(S)로 접속할 수 있는 Hermes 실행 머신입니다.',
      urlTitle: '머신 URL',
      headersTitle: '추가 연결 헤더',
      headersDesc:
        '이 머신으로 보내는 모든 HTTP 및 WebSocket 요청에 포함됩니다(예: Cloudflare Access의 CF-Access-Client-Id / CF-Access-Client-Secret 같은 액세스 프록시용). 값은 암호화되어 저장됩니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host…)는 무시됩니다.',
      duplicateUrl: (label: string) => `이 머신 URL에 대한 연결이 이미 존재합니다(“${label}”).`
    },
    managedUpdates: {
      intro:
        'Desktop에서 관리하는 SSH 설치본을 트랜잭션 방식으로 업데이트합니다. 실행 중인 채팅이 끝나면 원격 체크아웃을 업데이트하고, 연관 영수증과 함께 모든 에이전트를 복원합니다.',
      progress: '실행 중인 채팅 마무리, 원격 설치본 업데이트, 에이전트 복원 중…',
      scopesRestored: (profiles: string) => `복원된 에이전트: ${profiles}`,
      scopeNotRestored: (profile: string, error: string) => `에이전트 “${profile}” 복원 실패: ${error}`
    },
    gateway: {
      loading: '머신 설정을 불러오는 중...',
      unavailableTitle: '머신 설정을 사용할 수 없음',
      webappHostDesc:
        '웹앱은 항상 이를 제공하는 머신에서 실행됩니다. 아래 저장된 연결은 Hermes Desktop 앱과 공유되는 이 머신의 목록이며, 다른 머신은 이 머신을 거쳐 접속합니다.',
      webappOauthPaste: {
        description:
          '로그인 탭이 열리지 않는 주소에서 멈춘 경우(이 브라우저가 Hermes를 실행하는 머신에 있지 않음), 해당 주소를 여기에 붙여 넣으세요.'
      },
      webAccess: {
        pendingOn: '저장되었습니다. Hermes가 다시 시작된 후 웹앱을 사용할 수 있습니다.',
        pendingOff: '꺼졌습니다. Hermes가 다시 시작될 때까지 웹앱은 계속 사용할 수 있습니다.',
        unavailableDetail: reason => `Hermes가 웹앱을 시작하지 못했습니다: ${reason}`,
        restartBusy: '저장되었습니다. 채팅이 실행 중이어서 Hermes를 다시 시작하지 않았습니다. 채팅이 끝나면 “Hermes 다시 시작”을 선택하세요.',
        restartFailed: '저장되었지만 Hermes를 다시 시작하지 못했습니다. 다시 시도하려면 “Hermes 다시 시작”을 선택하세요.',
        restartFailedBecause: reason => `Hermes를 다시 시작하지 못했습니다: ${reason}`,
        startTimedOut: 'Hermes가 90초 안에 웹앱을 시작하지 못했습니다.',
        stopTimedOut: 'Hermes가 90초 안에 웹앱을 중지하지 못했습니다.',
        startStages: {
          restarting: '웹앱을 시작하기 위해 Hermes를 다시 시작하는 중입니다.'
        },
        restartGateway: 'Hermes 다시 시작',
        multiAccount: providers =>
          `${providers}을(를) 통한 로그인은 여러 계정의 접속을 허용할 수 있습니다. 로그인한 모든 사람이 같은 채팅, 메모리, 에이전트, 터미널을 사용하며 사용자 본인처럼 행동하게 됩니다. 각 사용자에게 별도의 에이전트나 Hermes 설치본을 제공하세요.`
      },
      title: '머신 연결',
      intro:
        '기본값은 로컬입니다. 이 앱이 다른 곳에서 Hermes를 실행하게 하려면 원격을 사용하세요. 머신을 연결하면 해당 머신의 에이전트를 찾습니다.',
      localTitle: '로컬 머신',
      localDesc: '이 컴퓨터에서 실행되는 Hermes입니다.',
      cloudDesc: '별도 설치 없이 호스팅 환경에서 바로 사용할 수 있습니다.',
      remoteDesc: '직접 운영하는 서버의 Hermes입니다.',
      sshDesc: 'SSH로 머신에 연결합니다.',
      remoteTitle: '원격 머신',
      remoteAuthHint: '호스팅 머신은 OAuth 또는 사용자 이름과 비밀번호를 사용하며, 자체 호스팅 머신은 세션 토큰을 사용할 수 있습니다.',
      cloudSavedTitle: '저장된 Cloud 머신',
      cloudSavedDesc:
        '기본값을 바꾸지 않고 저장된 머신을 사용합니다. 인스턴스를 추가하려면 아래에서 로그인하세요. 이름과 로그인은 저장된 연결 목록에서 관리할 수 있습니다.',
      cloudUseSaved: '머신 사용',
      probing: '이 머신의 인증 방식을 확인하는 중…',
      authSignedInPassword:
        '이 머신은 사용자 이름과 비밀번호를 사용합니다. 로그인되어 있으며 세션이 자동으로 갱신됩니다.',
      authSignedInOauth: '이 머신은 OAuth를 사용합니다. 로그인되어 있으며 세션이 자동으로 갱신됩니다.',
      authNeedsPassword: '이 머신은 사용자 이름과 비밀번호를 사용합니다. 이 데스크톱 앱을 인증하려면 로그인하세요.',
      authNeedsOauth: provider => `이 머신은 OAuth를 사용합니다. 이 데스크톱 앱을 인증하려면 ${provider}(으)로 로그인하세요.`,
      plainTextConfirmTitle: '액세스 토큰을 일반 텍스트로 저장할까요?',
      keychainEncryptionDesc:
        '기본적으로 꺼져 있습니다. 켜면 액세스 토큰과 로그인 자격 증명이 시스템 키체인(Keychain Access, GNOME Keyring 또는 Windows DPAPI)으로 암호화되며, 시스템이 권한이나 비밀번호를 요청할 수 있습니다. 끄면 사용자 계정만 읽을 수 있는 일반 파일로 저장됩니다.',
      diagnosticsDesc: '파일 관리자에서 desktop.log를 엽니다 — Hermes가 시작되지 않을 때 유용합니다.',
      incompleteTitle: '원격 머신 설정이 완료되지 않았습니다',
      restartingTitle: '머신 연결을 다시 시작하는 중',
      savedTitle: '머신 설정을 저장했습니다',
      reachableTitle: '원격 머신에 연결할 수 있습니다',
      signedOutMessage: '원격 머신 로그인 세션을 지웠습니다.',
      failedLoad: '머신 설정을 불러오지 못했습니다',
      testFailed: '원격 머신 테스트에 실패했습니다',
      applyFailed: '머신 설정을 적용하지 못했습니다',
      saveFailed: '머신 설정을 저장하지 못했습니다',
      webappHostTitle: 'Hermes 머신'
    },
    profileScope: {
      editsProfile: profile => `이 페이지의 변경 사항은 “${profile}” 에이전트에 적용됩니다.`
    },
    model: {
      tasks: {
        profile_describer: {
          label: '에이전트 설명 생성기',
          hint: '자동 에이전트 설명'
        },
        title_generation: {
          hint: '채팅 제목'
        }
      },
      subagents: {
        routing: {
          modes: {
            profile_routes: {
              label: '에이전트 라우팅',
              description: '하위 에이전트가 지정한 에이전트의 모델, 스킬, 키를 사용해 실행됩니다.'
            }
          },
          pluginMissing: '모델 라우팅과 에이전트 라우팅은 Advanced Delegation 플러그인에서 제공합니다.',
          pluginDisabled: 'Advanced Delegation이 설치되어 있지만 이 에이전트에서는 꺼져 있습니다.',
          blockedDisabled: '이 에이전트에서 Advanced Delegation을 켜기 전까지 하위 에이전트가 시작되지 않습니다.',
          profileRoutesTitle: '하위 에이전트가 실행할 수 있는 에이전트',
          profileRoutesHint: '선택한 각 에이전트는 자체 모델, 스킬, 지침, 키를 함께 가져옵니다.',
          profileEmpty: '아직 다른 에이전트가 없습니다. 에이전트 레일에서 새로 만들어 보세요.',
          profileMissing: name => `${name} (에이전트가 더 이상 존재하지 않음)`,
          inactiveProfiles: profile =>
            `에이전트 라우팅은 각 하위 에이전트가 어떤 에이전트로 실행될지 결정합니다. 따로 선택하지 않은 하위 에이전트는 “${profile}”(으)로 실행됩니다.`,
          inactiveProfilesNoDefault:
            '에이전트 라우팅은 각 하위 에이전트가 어떤 에이전트로 실행될지 결정합니다. 따로 선택하지 않은 하위 에이전트는 기본 에이전트의 모델을 사용합니다.'
        }
      },
      appliesDesc: '새 채팅부터 적용됩니다. 현재 활성 채팅을 바로 바꾸려면 입력창의 모델 선택기를 사용하세요.',
      mainAppliedMessage: model => `새 채팅에서 ${model}을(를) 사용합니다.`
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who} 이 기기를 다시 인증하려면 설정 → 머신에서 다시 연결하세요.`,
        sessionRevoked: {
          message: '세션이 로그아웃되었습니다. 설정 → 머신에서 다시 로그인하세요.'
        },
        transport: {
          message: '결제 요청이 Hermes에 도달하기 전에 실패했습니다.'
        }
      }
    },
    toolsets: {
      browserRealProfile: {
        prompt: {
          body: '기본 브라우저 프로필의 스냅샷으로 에이전트가 탐색하도록 허용해, 에이전트와 앱 내 브라우저 탭 모두에서 사이트가 이미 로그인된 상태로 열리게 합니다.'
        },
        description:
          '기본 브라우저의 로그인 정보와 쿠키를 에이전트가 탐색에 사용하는 관리형 스냅샷으로 복사하며, 앱 내 브라우저 탭에도 동일하게 로그인합니다. 실제 프로필은 직접 열지 않습니다. 새 채팅부터 적용됩니다.',
        enabledMessage: '새 채팅은 기본 브라우저 프로필의 스냅샷으로 탐색합니다.',
        disabledMessage:
          '프로필 스냅샷이 삭제되고 앱 내 브라우저도 로그아웃됩니다. 새 채팅은 깨끗한 브라우저를 사용합니다.'
      },
      modelSelectedMessage: model => `${model}이(가) 새 채팅부터 적용됩니다.`,
      terminalBackend: {
        selectedMessage: backend => `터미널 명령이 이제 ${backend}을(를) 통해 실행됩니다. 새 채팅부터 적용됩니다.`,
        needsSetupConfirmDescription: detail =>
          `${detail} 설정이 끝날 때까지 이 변경 이후 시작되는 채팅에서는 터미널 및 파일 도구를 사용할 수 없습니다.`,
        needsSetupConfirmDescriptionGeneric:
          '이 백엔드는 아직 설정되지 않았습니다. 설정이 끝날 때까지 이 변경 이후 시작되는 채팅에서는 터미널 및 파일 도구를 사용할 수 없습니다.',
        switchedToLocal: '터미널 명령이 이제 로컬에서 실행됩니다. 새 채팅부터 적용됩니다.'
      }
    },
    fieldDescriptions: {
      'display.personality': '새 채팅의 기본 어시스턴트 스타일입니다.',
      'memory.memoryEnabled': '앞으로의 채팅에 도움이 되는 영구 메모리를 저장합니다.'
    },
    sessions: {
      loading: '보관된 채팅 불러오는 중…',
      archivedTitle: '보관된 채팅',
      defaultDirDesc:
        '다른 폴더를 고르지 않으면 새 채팅이 이 폴더에서 시작됩니다. 비워 두면 홈 디렉터리를 사용합니다.',
      failedLoad: '보관된 채팅을 불러오지 못했습니다'
    },
    localModels: {
      sideloadAlreadyPresent: '이미 다운로드되었습니다.'
    }
  },
  skills: {
    plugins: {
      agentBlurb:
        '선택한 에이전트에 도구, 훅, 제공업체를 추가합니다. 변경 사항은 Hermes를 다시 시작한 후 적용됩니다.',
      halfDesktopHint: '이 앱 전용, 모든 에이전트에 동일',
      halfAgentIn: (profile: string) => `에이전트: ${profile}`,
      defaultProfile: '기본 에이전트',
      installAgentHereNoOrigin:
        '이 에이전트에는 에이전트 측 구성 요소가 설치되어 있지 않으며, 이 패키지는 수동으로 복사되어 카탈로그 항목이나 Git 원격 정보가 없으므로 여기서 설치할 수 없습니다. 폴더를 에이전트 디렉터리로 복사하거나 Git에서 다시 설치하세요.',
      empty: '이 에이전트에 설치된 플러그인이 없습니다.',
      alreadyInstalled: (name: string) => `${name}은(는) 이미 이 에이전트에 설치되어 있습니다.`,
      updated: (name: string) => `${name}을(를) 현재 카탈로그 고정 버전으로 업데이트했습니다. 적용하려면 Hermes를 다시 시작하세요.`,
      autoUpdateTip: hours =>
        `Hermes가 확인할 때(${hours}시간마다) 플러그인 업데이트를 자동으로 적용합니다. 업데이트된 코드는 새 채팅에서 불러옵니다.`,
      uninstallConfirmBody: (name: string, profile: string) =>
        `${profile} 에이전트에서 ${name} 플러그인의 파일을 삭제합니다. 함께 제공된 데스크톱 구성 요소도 같이 제거됩니다. 언제든 카탈로그나 Git에서 다시 설치할 수 있습니다.`,
      uninstalled: (name: string) => `${name}을(를) 제거했습니다. 언로드하려면 Hermes를 다시 시작하세요.`,
      settingsForm: {
        secretStoredAs: (env: string) =>
          `config.yaml이 아니라 에이전트의 .env에 ${env}(으)로 저장됩니다. 현재 값을 유지하려면 비워 두세요.`
      }
    },
    remotePluginHint:
      '이 에이전트의 플러그인을 관리하려면 해당 머신에서 에이전트를 여세요. 플러그인 설치는 연결된 머신을 사용합니다.',
    openAgentSettings: '에이전트 설정',
    appliesToNewSessions: name => `${name}이(가) 새 채팅부터 적용됩니다.`,
    bulkUpdated: count => `새 채팅용 항목 ${count}개를 업데이트했습니다.`,
    changesApplyNewSessions: '변경 사항은 새 채팅부터 적용됩니다.',
    openToolLibrary: '도구 카탈로그 둘러보기'
  },
  starmap: {
    emptyDesc: '에이전트가 작업을 진행하며 스킬과 메모리를 쌓아 가면 여기에 표시됩니다.'
  },
  gatewayGroupOpen: {
    lookupFailed: '머신에서 이 그룹을 조회하지 못했습니다. 다시 시도하세요.'
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: '머신 상태, 로그, 재시작/업데이트'
      },
      sessions: {
        title: '채팅 패널',
        detail: '채팅 검색, 고정 및 관리'
      }
    },
    gatewayRunning: '메시징 실행 중',
    gatewayStopped: '메시징 중지됨',
    restartGateway: 'Hermes 다시 시작',
    gatewayRestartFailed: 'Hermes를 다시 시작하지 못했습니다.',
    sharedGatewayRestartTitle: '모든 에이전트의 Hermes를 다시 시작할까요?',
    sharedGatewayRestartDescription: bots => `이 기기의 모든 에이전트가 다시 연결됩니다: ${bots}`,
    sharedGatewayRestarted: count => `Hermes를 다시 시작했습니다(에이전트 ${count}개)`,
    searchPlaceholder: '채팅, 보기, 작업 검색',
    goToSession: '채팅으로 이동',
    newSessionInProject: project => `${project}에서 새 채팅`,
    sections: {
      sessions: '채팅'
    },
    nav: {
      newChat: {
        title: '새 채팅',
        detail: '새 채팅 시작'
      },
      artifacts: {
        title: '라이브러리'
      }
    },
    providerSessions: '채팅',
    pinSession: '채팅 고정',
    unpinSession: '채팅 고정 해제',
    exportSession: '채팅 내보내기',
    deleteSession: '채팅 삭제',
    noSessions: '아직 채팅이 없습니다.',
    hermesActiveSessions: (version, count) => `Hermes ${version} · 활성 채팅 ${count}개`,
    statSessions: '채팅',
    maintenance: {
      backupDesc: '구성, 메모리, 스킬, 채팅 압축 백업',
      resetUser: '사용자 프로필 초기화'
    }
  },
  messaging: {
    states: {
      gateway_stopped: '메시징 중지됨'
    },
    hintPendingRestart: '이 변경 사항을 적용하려면 상태 표시줄에서 Hermes를 다시 시작하세요.',
    sharedListenerUrl: '접속 주소',
    hintGatewayStopped: '연결하려면 상태 표시줄에서 Hermes를 시작하세요.',
    gatewayStopped: '메시징 중지됨',
    restartToApply: '이 변경 사항은 Hermes를 다시 시작한 후 적용됩니다.',
    restartToReconnect: '새 자격 증명은 Hermes를 다시 시작한 후 적용됩니다.',
    appliedLive: 'Hermes를 다시 시작하지 않고 바로 적용되었습니다.',
    connectingLive: '새 자격 증명으로 연결하는 중입니다.',
    restartNeeded: '저장되었습니다. 메시징 설정을 적용하려면 Hermes를 다시 시작하세요.',
    relayLink: {
      managedNote: (platform: string) =>
        `이 배포 환경에서는 Team Gateway가 메시징을 담당하므로 Hermes가 시작할 때마다 직접 ${platform} 연결을 끕니다. 릴레이와 함께 실행하려면 Hermes 서비스 환경에 GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true를 설정하세요(직접 연결을 사용하면 인스턴스가 0으로 축소되지 않으며 메시지가 중복 전달될 수 있습니다).`
    },
    telegramQr: {
      savedRestarting: 'Telegram 설정이 저장되었습니다. Hermes를 다시 시작하는 중…',
      savedRestartFailed: detail => `Telegram 설정이 저장되었지만 Hermes를 다시 시작하지 못했습니다${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: '봇이 능동적 메시지(루틴 결과, 알림)를 보내는 채널입니다.'
      },
      QQBOT_HOME_CHANNEL: {
        help: '루틴 결과를 보낼 기본 채널 또는 그룹입니다.'
      }
    }
  },
  webhooks: {
    disabledBody:
      '웹후크는 채팅 채널과 독립적으로 작동합니다. 수신 HTTP 이벤트를 받으려면 여기서 활성화하세요. 채팅 채널은 구독 결과를 Telegram, Discord, Slack 등 다른 채널로 전달할 때만 필요합니다.',
    restarting: 'Hermes 다시 시작 중...',
    restartNeeded: '웹후크가 활성화되었습니다. 이벤트를 받기 시작하려면 Hermes를 다시 시작하세요.',
    restartGateway: 'Hermes 다시 시작',
    restartFailed: (detail: string) => `Hermes를 다시 시작하지 못했습니다${detail}`,
    enabledRestarting: '웹후크가 활성화되었습니다. Hermes를 다시 시작하는 중...'
  },
  profiles: {
    close: '에이전트 닫기',
    title: '에이전트',
    count: count => `에이전트 ${count}개`,
    search: '에이전트 검색...',
    loading: '에이전트 불러오는 중...',
    newProfile: '새 에이전트',
    importProfile: '에이전트 가져오기…',
    exportProfile: '에이전트 내보내기…',
    imported: '에이전트를 가져왔습니다',
    exported: '에이전트를 내보냈습니다',
    failedImport: '에이전트를 가져오지 못했습니다',
    failedExport: '에이전트를 내보내지 못했습니다',
    exportNeedsHost: name =>
      `브라우저에서는 에이전트 아카이브를 저장할 수 없습니다. Hermes가 실행 중인 머신에서 다음 명령을 실행하세요: hermes profile export ${name}`,
    allProfiles: '모든 에이전트',
    showAllProfiles: '모든 에이전트 보기',
    manageProfiles: '에이전트 관리…',
    connectGateway: '머신 관리…',
    fleet: {
      allOnGateway: '이 머신의 모든 에이전트',
      gateway: gateway => `${gateway}의 에이전트`,
      localDevice: '이 기기(로컬 백엔드 — Hermes가 없으면 설치하고, 있으면 새 채팅을 엽니다)',
      installDeviceDesc:
        '이 컴퓨터에 Hermes를 로컬로 설치한 뒤 새 채팅을 엽니다. 확인하기 전까지는 아무것도 설치되지 않습니다.'
    },
    remoteOverride: {
      description: '이 에이전트의 채팅은 이 컴퓨터 대신 선택한 원격 Hermes에서 실행됩니다.',
      collisionWarning: (label: string) =>
        `설정에 “${label}” 이름의 머신이 이미 있습니다. 이 에이전트 연결은 별도로 관리되며 기존 머신 설정을 바꾸지 않습니다.`,
      confirmTitle: '이 에이전트를 원격 머신에 연결할까요?',
      savedTitle: '에이전트가 연결되었습니다',
      menuItem: '원격 머신에 연결…',
      title: profile => `${profile}을(를) 원격 머신에 연결`,
      confirmNote: (profile, host) =>
        `${profile}의 새 채팅은 ${host}에서 실행됩니다. 명령 실행과 파일 읽기도 이 컴퓨터가 아니라 해당 컴퓨터에서 이루어집니다. 신뢰하는 머신에만 연결하세요.`,
      authFailedTitle: '원격 머신이 저장된 토큰을 거부했습니다'
    },
    defaultProfile: '기본 에이전트',
    defaultDescription: 'Hermes를 열 때와 새 채팅에 사용됩니다. 기존 채팅은 원래 에이전트에 유지됩니다.',
    failedSetDefault: '기본 에이전트를 설정하지 못했습니다',
    noProfiles: '아직 에이전트가 없습니다.',
    selectPrompt: '세부 정보를 보려면 에이전트를 선택하세요.',
    refresh: '에이전트 새로 고침',
    refreshing: '에이전트 새로 고치는 중',
    soulDesc: '이 에이전트의 행동을 안내하는 지침입니다.',
    soulMissing:
      '이 에이전트에는 아직 SOUL.md가 없습니다. 아래에 지침을 입력하고 저장해 만들어 보세요. config.yaml의 성격 프리셋은 별도로 관리됩니다.',
    soulPlaceholder: mode => `이 에이전트에 대한 지침을 입력하세요.\n${mode} 기본값을 유지하려면 비워 두세요.`,
    deleteTitle: '에이전트를 삭제할까요?',
    createDesc: '각 에이전트는 자체 지침, 설정, 스킬, 채팅을 가집니다.',
    cloneFromDesc: '선택한 에이전트에서 설정, 스킬, SOUL.md 지침을 복사합니다.',
    cloneFromDefaultDesc: '기본 에이전트에서 설정, 스킬, SOUL.md 지침을 복사합니다.',
    createAction: '에이전트 만들기',
    renameTitle: '에이전트 이름 바꾸기',
    renameDescPrefix: '이름을 바꾸면 에이전트 디렉터리와 다음 위치의 래퍼 스크립트도 업데이트됩니다: ',
    displayNameDesc: '앱 전체에 표시할 이름을 설정합니다. 내부 ID는 "default"로 유지됩니다.',
    created: '에이전트를 만들었습니다',
    renamed: '에이전트 이름을 바꿨습니다',
    deleted: '에이전트를 삭제했습니다',
    failedLoad: '에이전트를 불러오지 못했습니다',
    failedDelete: '에이전트를 삭제하지 못했습니다',
    failedCreate: '에이전트를 만들지 못했습니다',
    failedRename: '에이전트 이름을 바꾸지 못했습니다',
    status: {
      unread: count => `읽지 않은 채팅 ${count}개`,
      needsInput: count => `응답이 필요한 채팅 ${count}개`,
      working: count => `실행 중인 채팅 ${count}개`
    }
  },
  cron: {
    close: '루틴 닫기',
    title: '루틴',
    count: count => `루틴 ${count}개`,
    search: '루틴 검색...',
    loading: '루틴 불러오는 중...',
    editJob: '루틴 편집',
    newCron: '새 루틴',
    emptyDescNew:
      '원하는 시간에 프롬프트를 자동으로 실행하고 결과를 원하는 위치로 받아 보세요.',
    emptyTitleNew: '아직 루틴이 없습니다',
    actionsTitle: '루틴 작업',
    resume: '루틴 재개',
    pause: '루틴 일시 중지',
    edit: '루틴 편집',
    deleteTitle: '루틴을 삭제할까요?',
    deleteDescSuffix: '”. 더 이상 실행되지 않습니다.',
    resumed: '루틴을 재개했습니다',
    paused: '루틴을 일시 중지했습니다',
    triggered: '루틴을 실행했습니다',
    deleted: '루틴을 삭제했습니다',
    created: '루틴을 만들었습니다',
    updated: '루틴을 업데이트했습니다',
    failedLoad: '루틴을 불러오지 못했습니다',
    failedUpdate: '루틴을 업데이트하지 못했습니다',
    failedTrigger: '루틴을 실행하지 못했습니다',
    failedDelete: '루틴을 삭제하지 못했습니다',
    failedSave: '루틴을 저장하지 못했습니다',
    editTitle: '루틴 편집',
    createTitle: '새 루틴',
    createDesc:
      '일정에 따라 프롬프트를 자동으로 실행합니다. cron 구문이나 "every 15 minutes" 같은 자연어 표현을 사용할 수 있습니다.',
    scriptOnlyEditHint: '이 루틴은 AI 프롬프트가 아니라 스크립트를 실행합니다. 루틴 ID:',
    createAction: '루틴 만들기',
    tabs: {
      jobs: '루틴'
    },
    blueprints: {
      dialogDesc: '세부 내용을 입력하고 실행 일정을 설정하세요.',
      scheduled: '청사진으로 루틴을 만들었습니다'
    }
  },
  sidebar: {
    filter: {
      profile: '에이전트'
    },
    gatewayGroups: {
      grouping: '머신 및 에이전트',
      aliasHint: '표시 이름만 바뀝니다. 머신과 에이전트 이름은 그대로 유지됩니다.'
    },
    profileRail: '에이전트 레일',
    nav: {
      cron: '루틴',
      'new-session': '새 채팅',
      artifacts: '라이브러리'
    },
    cronJobs: '루틴',
    storageCorrupt: {
      action: '이 에이전트의 Hermes를 종료한 뒤 파일을 변경하지 말고 확인하거나 스냅샷을 복원하세요:',
      title: '채팅 데이터베이스가 손상되었습니다',
      body: profiles =>
        `Hermes가 ${profiles}의 채팅 기록을 모두 읽지 못했습니다. 이 목록에서 빠진 채팅은 삭제된 것이 아니라 저장된 파일이 손상된 상태입니다.`
    },
    projects: {
      createdInPreviousContext:
        '이전 연결이나 에이전트에서 만든 프로젝트입니다. 다시 전환해 찾아보세요. IDEA.md는 작성되지 않았습니다.',
      showAllSessions: '모든 채팅 보기',
      moveFailed: '채팅을 이동하지 못했습니다',
      toggle: (label, open) => `${label} 채팅 ${open ? '보기' : '숨기기'}`,
      showAllCount: count => `채팅 ${count}개 모두 보기`
    },
    row: {
      ownedByProfile: profile => `에이전트: ${profile}`,
      copyIdFailed: '채팅 ID를 복사하지 못했습니다',
      sessionActions: '채팅 작업',
      sessionRunning: '채팅 실행 중',
      renameTitle: '채팅 이름 바꾸기',
      untitledPlaceholder: '제목 없는 채팅',
      deleteTitle: '채팅을 삭제할까요?',
      deleted: '채팅을 삭제했습니다'
    },
    searchAria: '채팅 검색',
    searchPlaceholder: '채팅 검색…',
    noMatch: query => `“${query}”와(과) 일치하는 채팅이 없습니다.`,
    sessions: '채팅',
    groupAriaGrouped: '채팅을 단일 목록으로 표시',
    groupAriaUngrouped: '작업 공간별로 채팅 묶기',
    showSessions: '채팅 보기',
    groupTitleGrouped: '채팅 묶음 해제',
    projectEmpty: '아직 채팅이 없습니다',
    projectLoadFailed: '채팅을 불러오지 못했습니다',
    noSessions: '아직 채팅이 없습니다',
    noFilterMatches: '이 필터와 일치하는 채팅이 없습니다',
    newSessionIn: label => `${label}에서 새 채팅`
  },
  composer: {
    portalPlaceholders: ['Hermes에게 무엇이든 물어보세요', 'Hermes에게 작업을 맡겨 보세요', 'Hermes와 함께 루틴을 만들어 보세요'],
    voiceEngineChained: '음성 인식 + 에이전트 음성',
    voiceEngineLive: 'GPT-Live(전이중, 에이전트에 위임)',
    commandDescs: {
      '/export': '에이전트(설정, 스킬, 테마)를 공유 가능한 아카이브로 내보내기',
      '/import': '에이전트 아카이브를 새 에이전트로 가져오기',
      '/goal': '달성할 때까지 에이전트가 여러 턴에 걸쳐 수행할 상시 목표 설정',
      '/profile': '활성 에이전트 전환',
      '/platform': '오류가 난 메시징 연결 일시 중지, 재개 또는 목록 보기',
      '/clear': '새 채팅 시작',
      '/resume': '저장된 채팅 이어서 하기',
      '/topic': 'Telegram DM 토픽 채팅 활성화 또는 확인',
      '/title': '현재 채팅 이름 바꾸기',
      '/handoff': '이 채팅을 메시징 플랫폼으로 넘기기',
      '/bg': '별도의 백그라운드 채팅에서 프롬프트 실행',
      '/heartbeat': '유휴 상태일 때 이 채팅에 다시 진입하는 반복 프롬프트 설정',
      '/loop': '이 채팅에서 일정 간격으로 프롬프트 반복 실행',
      '/status': '현재 채팅 상태 표시',
      '/model': '이 채팅의 모델 전환'
    },
    attachUrlDesc: '에이전트가 페이지를 가져와 이번 턴의 컨텍스트로 포함합니다.',
    queueLostDiscardTip:
      '턴 도중 Hermes가 다시 시작되어 이 요청을 마칠 수 없습니다. 대기 중인 다음 턴이 실행되도록 이 항목을 버리세요.',
    newSessionPlaceholders: [
      '무엇을 만들어 볼까요?',
      '에이전트에게 작업을 맡겨 보세요',
      '무슨 생각을 하고 계신가요?',
      '필요한 내용을 설명해 주세요',
      '어떤 일을 해결할까요?',
      '무엇이든 물어보세요',
      '목표부터 정해 보세요'
    ],
    queueDroppedBody:
      '반복 시도 후에도 채팅을 재개하지 못해 이 백그라운드 대기열 항목이 제외되었습니다. 대기열의 다른 항목에는 영향이 없습니다.',
    browseAllSessions: '모든 채팅 둘러보기…',
    sessionControls: '채팅 제어'
  },
  statusStack: {
    coding: {
      agentShip: '에이전트에게 PR 열기 요청'
    },
    control: {
      waitSession: target => `채팅 ${target} 대기 중`,
      loopDeferredNotice: '현재 진행 중인 목표가 채팅을 제어하고 있습니다.',
      continuationBusy: '목표가 재개되었습니다 — 채팅이 사용 중이니 계속하려면 먼저 현재 응답을 중지하세요(중지 버튼 또는 Esc)',
      controlUnavailable: msg => `채팅 제어를 사용할 수 없습니다: ${msg}`
    }
  },
  install: {
    setupChoiceDesc:
      '이미 Hermes가 실행 중인 머신에 이 앱을 연결하거나 이 컴퓨터에 Hermes를 로컬로 설치하세요.',
    setupChoiceDescLocal: '이 컴퓨터에 Hermes를 설치하거나 이미 Hermes가 실행 중인 머신에 연결하세요.',
    remoteSetupDesc: '머신 URL을 입력하세요. Hermes Desktop이 토큰이 필요한지 브라우저 로그인이 필요한지 자동으로 감지합니다.',
    remoteUrlTitle: '머신 URL',
    remoteUrlDesc: '해당 머신에서 실행 중인 Hermes의 기본 URL을 입력하세요(원격인 경우 https:// 포함).',
    probing: '머신 인증 방식을 감지하는 중...',
    authNeedsOauth: provider => `이 머신을 테스트하기 전에 ${provider}(으)로 로그인하세요.`,
    enterUrlFirst: '먼저 머신 URL을 입력하세요.',
    tokenDesc: '원격 머신의 Hermes .env 파일에서 세션 토큰을 붙여 넣으세요.',
    incompleteSignInTest: 'OAuth를 사용하는 이 머신을 테스트하기 전에 먼저 로그인하세요.',
    incompleteTokenTest: '이 머신을 테스트하기 전에 세션 토큰을 입력하세요.',
    connectExistingDesc: '세션 토큰 또는 브라우저 로그인으로 원격 머신을 사용합니다. 로컬 설치는 시작되지 않습니다.',
    remoteUrlPlaceholder: 'https://hermes.example.com'
  },
  onboarding: {
    headerTitle: '에이전트를 설정해 볼까요'
  },
  shell: {
    gatewayMenu: {
      gateway: '머신',
      reconnectGateway: '머신 다시 연결',
      machineSettings: '머신',
      restartTitle: '이 머신의 Hermes를 다시 시작할까요?',
      switchToMachine: '이 머신으로 전환',
      restartBody: '이 머신에서 실행 중인 턴이 중지됩니다. 몇 초 후 다시 올라와 자동으로 연결됩니다.'
    },
    approvalMode: {
      perProfile: '에이전트별',
      perProfileDescription: '승인 모드는 에이전트별로 설정됩니다. 모드를 바꾸려면 해당 에이전트를 여세요.'
    },
    statusbar: {
      gateway: '머신',
      gatewayTitle: '머신',
      cron: '루틴',
      openCron: '루틴 열기',
      toggleSessionTimer: '채팅 타이머',
      cacheHitRateTitle: '이 채팅의 프롬프트 캐시 적중률 — 캐시된 토큰은 비용이 더 낮으므로 높을수록 저렴합니다'
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: '제거된 머신',
    terminalGatewayRemovedBody: '이 터미널이 실행되던 머신이 제거되어 다시 열 수 없습니다. 이 탭을 닫으세요.',
    terminalGatewayNoShellBody: '이 머신은 셸 접근을 지원하지 않아 이 터미널을 다시 열 수 없습니다. 이 탭을 닫으세요.'
  },
  preview: {
    saveScopeChanged: '이 초안을 저장하려면 원래 연결과 에이전트로 다시 전환하세요.',
    web: {
      restarting: '에이전트가 서버를 다시 시작하는 중...',
      askRestart: '에이전트에게 서버 재시작 요청',
      lookingRestart: taskId => `에이전트가 다시 시작할 미리 보기 서버를 찾는 중(${taskId})`,
      restartingMessage: '에이전트가 백그라운드에서 작업 중입니다. 진행 상황은 미리 보기 콘솔에서 확인하세요.',
      blankPageBody: '탐색할 주소를 위에 입력하거나 에이전트에게 페이지를 열어 달라고 요청하세요.',
      finishedRestarting: message => `에이전트가 미리 보기 서버 재시작을 마쳤습니다${message ? `: ${message}` : ''}`,
      restartFailedMessage: '에이전트가 서버를 다시 시작하지 못했습니다.',
      stillWorking:
        '에이전트가 아직 작업 중이지만 재시작 결과가 도착하지 않았습니다. 서버 명령이 포그라운드에서 실행 중일 수 있습니다.'
    }
  },
  interfaceMode: {
    hint: '표시되는 화면만 바뀌며 에이전트가 할 수 있는 기능은 그대로입니다.',
    simple: {
      description: '에이전트와 대화하는 데 집중하는 화면입니다. 사이드바와 채팅만 표시하고 터미널, 파일, diff 창은 숨깁니다.'
    }
  },
  assistant: {
    thread: {
      loadingResponse: '에이전트가 응답을 불러오는 중입니다',
      errorLayers: {
        generic: '에이전트가 이 응답을 마치지 못했습니다',
        runtime: '에이전트에 문제가 발생했습니다'
      },
      errorLayerBodies: {
        generic: '에이전트가 응답하는 동안 문제가 발생했습니다. 다시 시도하거나 문제가 계속되면 세부 정보를 복사하세요.'
      },
      errorCodes: {
        no_reply: {
          body: '에이전트가 이번 턴을 마쳤지만 이 창에 응답이 도착하지 않았습니다. 다시 시도해 재전송하세요.'
        },
        loop_error: {
          title: '에이전트가 이 단계를 마치지 못했습니다'
        },
        SESSION_OWNER_BUSY: {
          title: '이 채팅에서 에이전트가 작업 중입니다'
        },
        cron_session_read_only: {
          title: '이 채팅은 루틴 전용입니다',
          body: '이 채팅은 연결된 루틴만 실행합니다. 입력하신 메시지는 실행되지 않았습니다. 메시지를 보내려면 새 채팅을 시작하세요.'
        },
        SESSION_OWNER_UNCONFIRMED: {
          body: 'Hermes가 시간 안에 메시지를 확인하지 못했습니다. 대기열에 들어갔다면 이전 턴이 끝나거나 해결된 뒤 실행됩니다. 다시 보내기 전에 채팅을 확인하세요.'
        },
        launch_credentials_unavailable: {
          body: '이 채팅을 시작할 때 사용한 API 키가 이후 변경되거나 삭제되어 메시지를 보내지 못했습니다. 열려 있는 채팅은 스스로 다른 키로 전환하지 않습니다. 현재 키를 사용하려면 새 채팅을 시작하세요.'
        }
      },
      errorToastTitle: '에이전트가 응답을 마치지 못했습니다',
      loadingSession: '채팅 불러오는 중',
      errorStartNewSession: '새 채팅 시작'
    },
    approval: {
      access: {
        alwaysDescription: '이 폴더를 에이전트의 샌드박스에 추가합니다. 앞으로 어떤 채팅에서도 Hermes가 이 폴더에 대해 다시 묻지 않습니다.'
      },
      network: {
        alwaysDescription: '이 사이트를 에이전트의 허용 사이트에 추가합니다. 앞으로 어떤 채팅에서도 Hermes가 이 사이트에 대해 다시 묻지 않습니다.'
      },
      timedOutSystemLine:
        '승인 제한 시간이 초과되어 명령을 실행하지 않았습니다. 에이전트에게 다시 시도해 달라고 요청하거나 설정 → 안전 → 승인 제한 시간에서 한도를 늘리세요.',
      alwaysDescription: pattern =>
        `“${pattern}” 패턴을 영구 허용 목록(~/.hermes/config.yaml)에 추가합니다. 이 채팅과 앞으로의 모든 채팅에서 에이전트가 이와 같은 명령에 대해 다시 묻지 않습니다.`,
      allowSession: '이 채팅에서 허용'
    },
    themePicker: {
      basicDetail: '에이전트와 대화하기 위한 기본 화면입니다.'
    },
    catalogInstall: {
      targetProfile: profile => `${profile} 에이전트에 설치`
    },
    tool: {
      titles: {
        cronjob: {
          done: '루틴',
          pending: '루틴 설정 중',
          pendingAction: '설정 중'
        },
        session_search_recall: {
          done: '채팅 기록을 검색함',
          pending: '채팅 기록 검색 중'
        }
      }
    },
    mcpSetup: {
      reloadFailed: '서버는 저장되었지만 MCP 도구를 다시 불러오지 못했습니다 — 다음 채팅에서 불러옵니다'
    }
  },
  prompts: {
    sudoInstallDesc:
      '에이전트가 머신에 에이전트 화면 패키지(TigerVNC + Xfce)를 설치하려면 sudo 암호가 필요합니다. 암호는 해당 머신에만 전송됩니다.',
    secretDesc: '계속하려면 에이전트에 자격 증명이 필요합니다.',
    vaultSaveDesc: origin =>
      `에이전트가 ${origin}의 로그인 페이지에 도달했지만 저장된 로그인 정보가 없습니다. 여기에 한 번 입력하면 이 머신에 암호화되어 저장되며, 모델이 암호를 보지 않은 채 페이지에 입력됩니다.`,
    vaultCodeDesc: site =>
      `${site}에서 일회용 코드(문자 메시지, 이메일 또는 인증 앱)를 요구하고 있습니다. 여기에 입력하면 에이전트가 페이지에 입력하며, 모델은 코드를 보지 못합니다.`,
    vaultCodeFootnote:
      '팁: 설정 → 암호 및 로그인에서 이 로그인과 함께 인증 키를 저장하면 에이전트가 코드를 대신 입력합니다.',
    sudoDesc:
      'sudo 암호를 입력하기 전에 명령을 확인하세요. 암호는 명령을 실행하는 에이전트에 전송되며 이 채팅 동안 캐시됩니다.'
  },
  desktop: {
    profileStatus: current =>
      `에이전트: ${current}. 다른 에이전트와 채팅을 시작하려면 /profile <name> 또는 "새 채팅" 선택기를 사용하세요.`,
    unknownProfile: '알 수 없는 에이전트',
    noProfileNamed: (target, available) => `"${target}" 이름의 에이전트가 없습니다. 사용 가능: ${available}`,
    newChatsProfile: name => `새 채팅에서 ${name} 에이전트를 사용합니다.`,
    setProfileFailed: '에이전트를 설정하지 못했습니다',
    resumeStrandedBody:
      '이 채팅에 대한 연결이 실패해 자동 재시도가 중단되었습니다. 머신에서 Hermes가 실행 중인지 확인한 뒤 다시 시도하세요.',
    poolSlotTimeoutBody:
      '이 컴퓨터의 한도에 비해 동시에 실행 중인 에이전트가 너무 많습니다. 설정 → 고급에서 한도를 늘리거나, 하나가 끝나기를 기다린 뒤 다시 시도하세요.',
    sessionUnavailable: '채팅을 사용할 수 없음',
    createSessionFailed: '새 채팅을 만들지 못했습니다',
    yoloSystem: active => `이 채팅에서 YOLO ${active ? '켜짐' : '꺼짐'}`,
    resumeStrandedTitle: '이 채팅을 불러오지 못했습니다',
    sessionBusy: '채팅 사용 중',
    cwdStagedMessage: '이 활성 채팅에 cwd 변경 사항을 적용하려면 데스크톱 백엔드를 다시 시작하세요.',
    sessionExported: '채팅을 내보냈습니다',
    sessionExportFailed: '채팅을 내보내지 못했습니다',
    sessionOpenFailed: '이 채팅을 열지 못했습니다'
  },
  tips: {
    items: {
      skills: {
        text: '스킬은 작업에 필요할 때 에이전트가 불러오는 지침 폴더입니다.'
      },
      messaging: {
        title: '자리 밖에서도 함께하는 에이전트'
      },
      artifacts: {
        title: '에이전트가 만든 모든 결과물',
        text: '모든 채팅에서 만든 이미지, 파일, 링크가 라이브러리에 모입니다.'
      },
      cron: {
        text: '루틴은 매시간, 매일 밤 또는 cron 표현식에 따라 프롬프트를 실행합니다.'
      },
      profiles: {
        title: '에이전트는 서로 분리됩니다',
        text: '각 에이전트는 자체 지침, 설정, 메모리, 채팅을 가집니다.'
      },
      'command-palette': {
        text: '채팅, 설정, 스킬, 명령을 모두 팔레트에서 바로 찾을 수 있습니다.'
      }
    }
  },
  sessionImport: {
    action: '채팅 가져오기',
    search: '불러온 채팅 검색',
    scanError: '채팅을 찾지 못했습니다',
    emptyHelp: '이 머신의 Claude Code 및 Codex 채팅이 여기에 표시됩니다.',
    searchHelp: '다른 제목이나 폴더를 시도하거나 채팅을 더 불러오세요.',
    more: '채팅 더 불러오기',
    chooseHelp: 'Hermes로 가져오기 전에 기록을 읽어 볼 채팅을 선택하세요.'
  },
  titlebar: {
    searchTitle: '채팅, 보기, 작업 검색',
    unreadSessions: count => `읽지 않은 채팅 ${count}개`
  },
  skillDeepLink: {
    installDescription: '이 스킬은 새 채팅에서 사용할 수 있습니다. 신뢰하는 출처만 설치하세요.'
  },
  artifacts: {
    search: '라이브러리 검색...',
    refresh: '라이브러리 새로 고침',
    refreshing: '라이브러리 새로 고치는 중',
    indexing: '최근 채팅 결과물 색인 중',
    noArtifactsTitle: '아직 라이브러리가 비어 있습니다',
    noArtifactsDesc: '채팅에서 이미지나 파일 결과물이 생성되면 여기에 표시됩니다.',
    failedLoad: '라이브러리를 불러오지 못했습니다',
    colSession: '채팅'
  },
  artifactPreview: {
    missingTitle: '항목을 사용할 수 없음',
    missingBody: '이 항목은 더 이상 라이브러리에 없습니다.'
  },
  updates: {
    applyStatus: {
      noReturn: '백엔드가 다시 온라인으로 돌아오지 않았습니다. 업데이트가 완료되지 않았을 수 있으니 Hermes가 실행 중인 머신을 확인하세요.'
    }
  },
  freeTier: {
    busyBody: wait =>
      `Nous 서비스가 혼잡해 Hermes가 로그인을 마치지 못했습니다. ${wait} 후에 다시 시도하세요. 그동안 채팅은 그대로 유지됩니다.`,
    unreachableBody:
      'Nous 서비스에 연결할 수 없어 Hermes가 로그인을 마치지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도하세요. 채팅은 그대로 유지됩니다.',
    setupFailed: {
      locked: '로그인하지 않으면 이 채팅을 계속할 수 없습니다. 계속하려면 로그인하거나 무료 Nous 계정을 만드세요.'
    }
  },
  zones: {
    closeRunningBody:
      '이 채팅은 아직 작업 중이거나 입력을 기다리고 있습니다. 탭을 닫아도 숨겨질 뿐 진행 상태는 유지되며 사이드바에서 다시 열 수 있습니다.',
    newSessionTab: '새 채팅 탭'
  }
}
