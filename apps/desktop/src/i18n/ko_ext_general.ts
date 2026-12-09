import type { TranslationOverrides } from './define-locale'

export const koExtGeneral: TranslationOverrides = {
  simplifiedAgents: {
    title: '새 인터페이스',
    description:
      '새 탐색 메뉴, 사이드바 및 채팅 레이아웃을 사용합니다. 끄면 클래식 인터페이스로 되돌아갑니다.',
    chats: '채팅',
    agents: '에이전트',
    settings: '에이전트 설정',
    library: '라이브러리',
    hideChats: '채팅 숨기기',
    showChats: '채팅 보기',
    hidePanel: '패널 숨기기',
    showPanel: '패널 보기',
    noChats: '아직 채팅이 없습니다',
    chatCount: n => `채팅 ${n}개`,
    chatCountAtLeast: n => `채팅 ${n}개 이상`,
    showAllChats: n => `모두 보기 (${n})`,
    showMoreChats: '더 보기',
    switchBackToClassic: '클래식으로 되돌아가기',
    showFewerChats: '간략히 보기',
    feedbackTitle: '되돌아가려는 이유를 알려 주세요 (선택 사항)',
    feedbackPlaceholder: '이유 선택',
    feedbackThanks: '피드백을 보내 주셔서 감사합니다.',
    feedbackReasons: {
      missing_chats: '채팅을 찾을 수 없었어요',
      hard_to_navigate: '탐색하기가 더 어려웠어요',
      missing_features: '필요한 기능이 없었어요',
      prefer_classic: '클래식 인터페이스가 더 편해요',
      performance: '느리거나 버그가 있는 것 같았어요',
      other: '기타'
    }
  },

  sandbox: {
    starting: '샌드박스 시작 중…',
    stopping: '샌드박스 중지 중…',
    restarting: '샌드박스 다시 시작 중…'
  },

  inbox: {
    title: '받은편지함',
    unreadCount: count => `읽지 않음 ${count}개`,
    loading: '받은편지함 불러오는 중…',
    loadFailed: '받은편지함을 불러오지 못했습니다',
    emptyTitle: '아직 결과가 없습니다',
    emptyDesc: '예약 작업이 끝나면 결과가 여기에 도착합니다.',
    running: '실행 중',
    unread: '읽지 않음',
    noPreview: '응답 없이 완료되었습니다.',
    refresh: '새로 고침',
    refreshing: '새로 고치는 중…',
    markReadFailed: '결과를 읽음으로 표시하지 못했습니다',
    newResultsTitle: count => `새 예약 작업 결과 ${count}개`,
    newResultsBody: '받은편지함을 열어 확인하세요.'
  },

  firstRun: {
    guide: {
      title: '에이전트 설정',
      resume: '설정 이어하기',
      upgradeRequired:
        '이 머신의 Hermes에서 대화 없이 설정하려면 업데이트가 필요합니다. 해당 머신에서 hermes update를 실행하고 Hermes를 다시 시작한 뒤 다시 시도하세요. 기존 채팅은 그대로 유지됩니다.',
      intro:
        '몇 가지 선택 설정을 마친 뒤 바로 일반 채팅으로 이동합니다. 설정 과정에서는 대화가 생성되지 않습니다.',
      appearance: '모양',
      model: '모델 선택',
      ready: '모델이 준비되었습니다.',
      providerNeeded: '메시지를 보내기 전에 제공업체를 연결하거나 무료 모델을 사용하세요.',
      freeModel: '무료 모델 사용',
      freeUnavailable:
        '여기서는 무료 모델을 사용할 수 없습니다. 제공업체를 연결하거나 나중에 선택하세요.',
      providers: '제공업체 연결',
      finish: '설정 완료',
      skip: '설정 건너뛰기',
      back: '뒤로',
      check: '준비 상태 확인',
      checking: '확인 중…',
      privacy: '사용 지표 공유는 선택 사항입니다.'
    }
  },

  catalog: {
    add: '추가',
    added: '추가됨',
    discover: '둘러보기',
    featured: '추천',
    explorePlugins: '플러그인 살펴보기',
    exploreSkills: '스킬 살펴보기',
    mostStarred: '별표 많은 순',
    newest: '최신순',
    recentlyUpdated: '최근 업데이트순',
    mostUsed: '많이 사용한 순',
    updateAvailable: '업데이트',
    updatesAvailable: count => `업데이트 · ${count}`,
    alphabetical: '이름순',
    sortBy: '정렬 기준',
    seeAll: '모두 보기',
    related: '비슷한 항목',
    tags: '태그',
    screenshots: '스크린샷',
    listView: '목록 보기',
    cardView: '카드 보기',
    installTitle: name => `“${name}”을(를) 설치할까요?`,
    installDescription: '이 스킬은 새 대화부터 사용할 수 있습니다. 신뢰하는 출처만 설치하세요.',
    installTo: '설치 위치',
    thisComputer: '이 컴퓨터',
    installing: '설치 중…',
    installComplete: name => `“${name}”을(를) 설치했습니다`,
    destinationChanged: '설치 위치가 바뀌었습니다. 이 창을 닫고 설치 링크를 다시 여세요.',
    install: '설치',
    installed: '설치됨',
    searchSkills: '스킬 검색',
    searchPlugins: '플러그인 검색',
    allSources: '모든 출처',
    allCategories: '모든 범주',
    about: '정보',
    author: '작성자',
    source: '출처',
    category: '범주',
    version: '버전',
    platforms: '플랫폼',
    requires: '요구 사항',
    tools: '도구',
    hooks: '훅',
    middleware: '미들웨어',
    commands: '명령',
    license: '라이선스',
    addedDate: '추가일',
    updatedDate: '업데이트일',
    repository: '저장소',
    documentation: '문서',
    noResults: '일치하는 항목 없음',
    tryAnother: '다른 검색어를 입력하거나 필터를 초기화해 보세요.',
    clearFilters: '필터 초기화',
    filters: '필터',
    loadFailed: '카탈로그를 불러오지 못했습니다',
    retry: '다시 시도',
    more: '더 보기',
    pinned: '검토된 커밋',
    snapshotHint: 'Hermes 카탈로그에서 제공합니다. 탐색하는 동안 원본 저장소에 연결하지 않습니다.',
    installHint: '설치하기 전에 출처를 확인하세요. 변경 사항은 새 대화부터 적용됩니다.',
    results: count => `결과 ${count.toLocaleString()}개`,
    back: '결과로 돌아가기',
    tier: '등급',
    previousSlide: '이전 추천',
    nextSlide: '다음 추천',
    slideOf: (index, count) => `${index} / ${count}`,
    tierLabels: {
      official: '공식',
      verified: '검증됨',
      community: '커뮤니티'
    },
    tiers: {
      official: {
        title: '공식 플러그인',
        blurb: 'Nous Research에서 직접 제작하고 유지 관리합니다.'
      },
      verified: {
        title: '검증된 플러그인',
        blurb: '연동 서비스 제공사가 제작하고 Nous에서 검증했습니다.'
      }
    },
    moreToExplore: '더 둘러보기',
    moreToExploreBlurb: '카탈로그의 다양한 세부 항목을 한곳에서 살펴보세요.',
    skillsFor: category => `${category} 관련 스킬입니다.`,
    discoverKind: kind => `${kind} 둘러보기`,
    developer: {
      heading: '개발자 모드',
      title: 'Hermes용 확장 만들기',
      pitch: '도구, 커넥터, 플러그인 또는 Mod를 만드셨나요?',
      pitchFollowUp: '만들고 싶은데 방법을 모르시나요?',
      submit: 'Mod 제출',
      docs: '개발자 문서'
    },
    toolsets: {
      mostUsed: '가장 많이 사용함',
      mostUsedBlurb: '이 프로필에서 Hermes가 가장 자주 사용하는 도구 모음입니다.',
      essentials: '필수 도구',
      essentialsBlurb: '대부분의 Hermes 작업이 기반을 두는 핵심 도구입니다.',
      toolCount: count => `도구 ${count}개`,
      callCount: (count, _calls) => `호출 ${count}회`,
      themes: {
        work: {
          label: '탐색, 작업 및 자동화',
          blurb: '브라우저와 데스크톱을 제어하고, 파일을 편집하며, 코드를 실행하고 작업을 예약합니다.'
        },
        create: {
          label: '보기, 듣기 및 제작',
          blurb: '이미지와 동영상을 살펴보고, 음성을 텍스트로 변환하며, 미디어를 생성합니다.'
        },
        recall: {
          label: '메모리 및 지식',
          blurb: 'Hermes가 기억하는 내용과 검색할 수 있는 스킬 및 기록입니다.'
        },
        connect: {
          label: '연결 및 외부 소통',
          blurb: '계정, 다른 에이전트, 스마트 홈 및 웹 너머의 검색과 연결합니다.'
        },
        more: {
          label: '추가 도구',
          blurb: '이 프로필에서 켤 수 있는 그 밖의 모든 도구입니다.'
        }
      }
    }
  },

  boot: {
    webapp: {
      ready: 'Hermes가 준비되었습니다',
      steps: {
        startingConnection: '연결을 시작하는 중',
        startingHermes: 'Hermes를 시작하는 중…'
      }
    }
  },

  notifications: {
    voice: {
      microphoneNeedsHttps:
        '마이크를 사용하려면 보안 연결이 필요합니다. HTTPS로 웹 앱을 열거나 127.0.0.1로의 SSH 터널을 통해 접속하세요.'
    },
    native: {
      accessTitle: '폴더 접근 권한이 필요합니다',
      accessTitleNamed: session => `폴더 접근 권한 필요 — ${session}`,
      accessReadBody: folder => `읽기 전용: ${folder}`,
      accessReadWriteBody: folder => `읽기 및 쓰기: ${folder}`,
      networkTitle: '웹사이트 접근 권한이 필요합니다',
      networkTitleNamed: session => `웹사이트 접근 권한 필요 — ${session}`,
      allowAction: '허용',
      denyAction: '거부'
    }
  },

  promptNotices: {
    restoredDraftAttachmentsDropped:
      '보내지 않은 메시지의 첨부 파일은 복원되지 않았습니다. 보내기 전에 다시 첨부하세요.',
    sessionCommands: {
      busy: command =>
        `대화 작업 중 — Hermes가 아직 응답하고 있습니다. 먼저 현재 응답을 중지한 뒤(중지 버튼 또는 터미널에서 Ctrl+C) /${command} 명령을 실행하세요.`,
      titleSet: (title, queued) =>
        `대화 제목을 설정했습니다: ${title}${queued ? ' (대화 초기화 중 대기열에 추가됨)' : ''}`,
      titleCleared: '대화 제목을 지웠습니다.',
      busyCompressing: command =>
        `대화 작업 중 — /compress가 실행 중입니다. 완료된 뒤에 /${command} 명령을 실행하세요.`
    },
    desktopCommands: {
      error: message => `오류: ${message}`,
      rollbackUsage: '사용법: /rollback [list] | diff <n|hash> | <n|hash> [file] [--all]',
      checkpointsDisabled:
        '이 대화에서는 체크포인트가 활성화되어 있지 않습니다(config.yaml에서 checkpoints.enabled를 설정하세요).',
      checkpointsEmpty: '이 작업 디렉터리에는 아직 체크포인트가 없습니다.',
      checkpointsHeader: '체크포인트(최신순):',
      checkpointsHint:
        '/rollback <n> [file]로 복원하고(직접 수정한 내용까지 덮어쓰려면 --all 추가), /rollback diff <n>으로 변경 사항을 미리 볼 수 있습니다.',
      noDiff: '해당 체크포인트 이후 변경 사항이 없습니다.',
      rollbackFailed: error => `롤백 실패: ${error}`,
      unknownError: '알 수 없는 오류',
      restored: hash => (hash ? `체크포인트 ${hash}을(를) 복원했습니다.` : '체크포인트를 복원했습니다.'),
      rewound: count => `이 대화에서 메시지 ${count}개를 되돌렸습니다.`,
      reopenForRewind: '되돌린 대화를 보려면 이 채팅을 다시 여세요.',
      agentsEmpty: '이 채팅에서 실행 중인 하위 에이전트나 백그라운드 프로세스가 없습니다.',
      subagentsHeader: count => `하위 에이전트(${count}):`,
      subagentFallback: '하위 에이전트',
      statusRunning: '실행 중',
      toolCalls: count => `도구 호출 ${count}회`,
      processesHeader: count => `백그라운드 프로세스(${count}):`,
      configHeader:
        '구성(표시, 승인, 붙여넣기 및 음성 설정만 표시되며 그 외 항목은 표시되지 않습니다):',
      configDefaults: '(기본값)',
      configFooter:
        '설정에서 항목을 변경하거나 게이트웨이 호스트에서 `hermes config edit`으로 config.yaml을 편집하세요.',
      historyHeader: count => `대화 기록(메시지 ${count}개):`,
      historyEmpty: '아직 메시지가 없습니다.',
      historyYou: '나',
      historyHermes: 'Hermes',
      saveUsage: '사용법: /save [json|md|html] [filename] [redact]',
      backupUsage:
        '사용법: /backup export [profile] | /backup import — /backup snapshot은 터미널에서 실행합니다',
      saveLegacyRefused:
        '저장되지 않았습니다: 이 게이트웨이는 민감 정보 가림 처리, 파일 이름 지정 또는 JSON 외 형식의 내보내기를 지원하지 않습니다. 게이트웨이를 업데이트하거나 옵션 없이 /save를 실행해 게이트웨이 호스트에 원본 JSON으로 저장하세요.',
      savedOnHost: path => `게이트웨이 호스트에 저장했습니다: ${path}`,
      unknownPath: '(알 수 없는 경로)',
      saveUnsupported: '오류: 이 데스크톱 빌드에서는 파일을 저장할 수 없습니다',
      saveDialogTitle: '대화 저장',
      savedTo: path => `대화를 ${path}에 저장했습니다`,
      saveCancelled: '저장하지 않았습니다(취소됨).',
      exportRemote:
        '/export는 이 컴퓨터가 아닌 게이트웨이 호스트에서 프로필을 묶습니다. 해당 호스트에서 `hermes profile export`를 실행하세요.',
      importRemote:
        '/import는 이 컴퓨터가 아닌 게이트웨이 호스트에 프로필을 설치합니다. 해당 호스트에서 `hermes profile import <archive>`를 실행하세요.',
      timestampsUsage: '사용법: /timestamps [on|off|status]',
      timestampsOn:
        '타임스탬프: 켜짐(이 창에만 적용됩니다. 유지하려면 config.yaml에서 display.timestamps를 설정하세요)',
      timestampsOff:
        '타임스탬프: 꺼짐(이 창에만 적용됩니다. 유지하려면 config.yaml에서 display.timestamps를 설정하세요)'
    }
  },

  connectorOffer: {
    heading: '연결한 앱 유지하기',
    body: '무료 Nous 계정으로 로그인하면 Gmail이나 Slack처럼 연결한 앱을 계정에 계속 유지할 수 있습니다.'
  },

  freePlanLimit: {
    title: '무료 사용 한도에 도달했습니다',
    body: time =>
      (time ? `무료 사용량은 ${time}에 초기화됩니다. ` : '') +
      '월 $20부터 시작하는 요금제로 모든 모델의 포함 사용량과 컴퓨터가 꺼져 있어도 계속 작업하는 클라우드 Hermes를 이용할 수 있습니다.',
    status: time => (time ? `무료 한도 도달 · ${time}에 초기화` : '무료 한도 도달'),
    viewPlans: '요금제 보기',
    sendWhenResets: '초기화되면 보내기',
    sendsAt: time => `${time}에 전송`,
    welcomeBack: '다시 오신 것을 환영합니다! 이전 프롬프트를 보내 드릴까요?',
    sendPrompt: '이전 프롬프트 보내기'
  },

  keybinds: {
    actions: {
      'nav.back': '뒤로 이동',
      'nav.forward': '앞으로 이동',
      'agents.new': '새 프로필(프로필 페이지)'
    }
  },

  skills: {
    inventoryScopeHint:
      '설치 항목은 선택한 에이전트와 머신에 적용됩니다. 에이전트별 도구 활성화 및 재정의는 에이전트 설정에서 관리합니다. 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유됩니다.',
    agentScopeHint: '변경 사항은 이 에이전트에만 적용됩니다. 기존 대화는 현재 도구를 유지합니다.',
    toolSecretsHint:
      '이 에이전트가 사용하는 API 키, 엔드포인트 및 제공업체입니다. 제공업체 로그인은 여러 에이전트에서 공유할 수 있으며, 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유됩니다.',
    openAgentSettings: '프로필 설정',
    openToolLibrary: '도구 라이브러리 둘러보기',
    remotePluginHint:
      '플러그인을 관리하려면 이 프로필을 해당 게이트웨이에서 여세요. 플러그인 설치는 연결된 게이트웨이를 사용합니다.',
    showAllToolsets: count => `${count}개 모두 보기`,
    plugins: {
      updateAll: '모두 업데이트',
      updatingAll: '업데이트 중…',
      updateAllTip: '설치된 모든 플러그인을 확인하고 검토가 필요 없는 업데이트를 적용합니다',
      updateAllDone: (updated, review, failed) =>
        `${updated}개 업데이트됨` + (review ? `, ${review}개 검토 필요` : '') + (failed ? `, ${failed}개 실패` : ''),
      updateAllNone: '모든 플러그인이 최신 버전입니다',
      updateAllFailed: '플러그인을 업데이트하지 못했습니다',
      checkForUpdates: '업데이트 확인',
      checkingForUpdates: '확인 중…',
      updatesAvailable: count => `플러그인 업데이트 ${count}개 사용 가능`,
      checkFailed: '업데이트를 확인하지 못했습니다',
      checkUnsupported:
        '이 백엔드에서는 플러그인 업데이트를 확인할 수 없습니다. 사용하려면 Hermes를 업데이트하세요',
      autoUpdate: '자동 업데이트',
      autoUpdateTip: hours =>
        `게이트웨이가 확인할 때(${hours}시간마다) 플러그인 업데이트를 자동으로 적용합니다. 업데이트된 코드는 새 대화부터 불러옵니다.`,
      autoUpdateFailed: '플러그인 자동 업데이트 설정을 변경하지 못했습니다',
      settingsForm: {
        optional: '(선택 사항)'
      }
    }
  },

  commandCenter: {
    maintenance: {
      debugShareConfirm: '디버그 보고서를 공개 붙여넣기 서비스에 업로드할까요?',
      debugShareConfirmDesc:
        '공개 붙여넣기 서비스에 요약본을 업로드합니다. 여기에는 Hermes·Python·OS 버전, 연결된 플랫폼 및 도구 모음 이름, 설정 키 이름(값 제외), 경고·오류 횟수가 포함되며 로그 줄이나 메시지 본문은 포함되지 않습니다. 게시물은 6시간 후 자동으로 삭제됩니다. paste.rs에 연결할 수 없어 dpaste.com으로 대체되는 경우에는 1일간 공개 상태로 유지되며 조기 삭제할 수 없습니다.'
    }
  },

  messaging: {
    catalog: {
      sectionTitle: '설치 가능',
      badges: {
        official: '공식',
        verified: '검증됨'
      },
      notInstalled: '설치되지 않음',
      intro: name =>
        `${name}은(는) Hermes 카탈로그의 플러그인입니다. 설치하면 활성화되며, 그다음 여기에서 자격 증명을 입력할 수 있습니다.`,
      disclosure: '안내:',
      install: '설치',
      installing: '설치 중…',
      installed: name => `${name} 설치됨`,
      installedDetail: '연결하려면 자격 증명을 입력하세요.',
      installFailed: name => `${name}을(를) 설치하지 못했습니다`,
      lazyOff:
        '자동 플러그인 설치가 꺼져 있어(security.allow_lazy_installs) 여기에서 Hermes가 설치할 수 없습니다.',
      runCommand: '터미널에서 설치하세요:'
    },
    relayLink: {
      title: 'Team Gateway',
      badge: '봇 토큰 불필요',
      intro: platform =>
        `${platform}은(는) 공유 Hermes 봇을 통해 이 에이전트에 연결됩니다. ${platform} 계정을 연결한 뒤 봇에게 메시지를 보내 에이전트와 대화하세요.`,
      link: platform => `${platform} 연결`,
      linkAnother: platform => `다른 ${platform} 계정 연결`,
      linkedAccounts: '연결된 계정',
      unlink: '연결 해제',
      unlinkFailed: '해당 계정의 연결을 해제하지 못했습니다',
      stepOpen: platform => `1. 휴대폰으로 코드를 스캔하거나 ${platform}에서 봇을 여세요.`,
      stepSend: '2. 연결하려는 계정에서 봇에게 다음 메시지를 보내세요:',
      open: platform => `${platform} 열기`,
      copy: '메시지 복사',
      copied: '복사됨',
      copyFailed: command => `복사에 실패했습니다. 대신 ${command}을(를) 직접 입력하세요.`,
      waiting: '봇이 메시지를 확인할 때까지 기다리는 중입니다. 이 코드는 한 번만 사용할 수 있습니다.',
      linked: platform =>
        `${platform} 계정이 연결되었습니다. 봇에게 메시지를 보내 에이전트와 대화하세요.`,
      expired: '사용하기 전에 코드가 만료되었습니다. 새 코드를 받아 다시 시도하세요.',
      refused: platform => `${platform}에서 연결을 거부했습니다. 새 코드를 받아 다시 시도하세요.`,
      qrAlt: platform => `공유 ${platform} 봇 QR 코드`,
      managed: 'Team Gateway에서 관리',
      managedNote: platform =>
        `이 배포 환경에서는 Team Gateway가 메시징을 처리하므로 게이트웨이가 시작할 때마다 ${platform} 직접 연결을 끕니다. 릴레이와 함께 실행하려면 게이트웨이 환경 변수에 GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true를 설정하세요(직접 연결을 켜면 인스턴스가 0으로 축소되지 않으며 메시지가 중복 전달될 수 있습니다).`,
      managedIntro: '이 에이전트의 계정은 Nous Portal에서 연결합니다.',
      openPortal: 'Nous Portal에서 계정 연결',
      noNewAccount: platform =>
        `코드가 더 이상 유효하지 않으며 새 계정이 나타나지 않았습니다. ${platform} 계정이 목록에 없으면 새 코드를 받아 다시 시도하세요.`
    }
  },

  webhooks: {
    fieldSignature: '서명',
    fieldSignatureHint:
      '이 경로에서 허용하는 유일한 서명 방식입니다. GitHub, GitLab 및 Linear 전송에는 각 서비스의 서명 방식을 지정해야 합니다.',
    signatureOptions: {
      generic: '일반(타임스탬프 포함)',
      github: 'GitHub',
      gitlab: 'GitLab',
      linear: 'Linear'
    }
  },

  profiles: {
    exportNeedsHost: name =>
      `브라우저에서는 프로필 아카이브를 저장할 수 없습니다. Hermes 호스트에서 다음 명령을 실행하세요: hermes profile export ${name}`,
    notServedHere: '여기에서 제공되지 않음',
    remoteOverride: {
      runHere: '이 컴퓨터에서 실행…',
      sandboxed: '샌드박스 적용됨'
    }
  },

  sidebar: {
    nav: {
      inbox: '받은편지함'
    },
    row: {
      statusWorking: '작업 중',
      statusNeedsYou: '확인 필요',
      statusNeedsInput: '입력 필요',
      statusDelegatingSimple: count => `${count}개 실행 중`,
      statusDelegatingAdvanced: count => `하위 에이전트 ${count}개`,
      statusBackgroundSimple: '실행 중',
      statusBackgroundAdvanced: '백그라운드 작업',
      popoverWorkingSimple: count => `답변 작성 중 · 작업 ${count}개 실행 중`,
      popoverWorkingAdvanced: count => `답변 작성 중 · 하위 에이전트 ${count}개 실행 중`,
      popoverDelegatingSimple: count => `마무리 중 · 작업 ${count}개 남음`,
      popoverDelegatingAdvanced: count => `하위 에이전트 ${count}개 실행 중`,
      taskStatusRunning: '실행 중',
      taskStatusDone: '완료',
      srDelegatingSimple: count => `답변 준비됨, 작업 ${count}개 아직 실행 중`,
      srDelegatingAdvanced: count => `답변 준비됨, 하위 에이전트 ${count}개 아직 실행 중`,
      srAllTasksDoneSimple: '모든 작업 완료',
      srAllTasksDoneAdvanced: '모든 하위 에이전트 완료',
      rollupNeedsYou: count => `${count}개 확인 필요`,
      rollupWorking: count => `${count}개 작업 중`,
      rollupRunning: count => `${count}개 실행 중`
    }
  },

  composer: {
    switchingProfile: profile => `${profile}(으)로 전환하는 중…`,
    switchingProfileSlow: '아직 연결 중입니다. 지금 보내는 메시지는 대기했다가 이 에이전트로 전송됩니다.',
    switchProfileFailed: profile => `${profile}(으)로 전환하지 못했습니다`,
    willSendTo: profile => `${profile}(으)로 전송 예정`,
    browseAllSessions: '모든 대화 둘러보기…',
    sessionControls: '대화 제어',
    wakeWordLabel: '호출어',
    wakeWordHint: phrase => `"${phrase}"이라고 말해 시작하세요`,
    messageHermes: 'Hermes에게 메시지 보내기',
    portalPlaceholders: [
      agent => `${agent}에게 무엇이든 물어보세요`,
      agent => `${agent}에게 작업을 맡겨 보세요`,
      agent => `${agent}로 자동화해 보세요`
    ],
    talkToHermes: 'Hermes와 말하기',
    dictate: '음성 입력',
    cancelDictation: '음성 입력 취소',
    stopAndSend: '중지하고 보내기',
    dictationStarted: '음성 입력이 시작되었습니다',
    dictationAdded: '음성 입력 내용이 메시지에 추가되었습니다',
    dictationCanceled: '음성 입력이 취소되었습니다',
    hermesWorking: 'Hermes가 작업 중입니다',
    stopAnnouncement: '중지됨',
    hermesListening: agent => `${agent}이(가) 듣고 있습니다…`,
    hermesTalking: agent => `${agent}이(가) 말하고 있습니다…`,
    announceListening: agent => `${agent}이(가) 듣고 있습니다`,
    announceTalking: agent => `${agent}이(가) 말하고 있습니다`,
    hermesMuted: agent => `${agent}이(가) 음소거되었습니다`,
    voiceConversationEnded: '음성 대화가 종료되었습니다',
    fileAdded: name => `${name} 추가됨`,
    voiceOptions: '음성 옵션',
    voiceSettings: '음성 설정',
    addFilesOrLinks: '파일 또는 링크 추가',
    filesAndPhotos: '파일 및 사진',
    link: '링크',
    attachTipSimple: paste => `파일을 끌어다 놓거나 붙여넣으세요(${paste})`,
    attachTipAdvanced: '@로 파일 참조, /로 명령 입력',
    moreOptions: '추가 옵션',
    changeModel: '모델 변경',
    queuedForRun: '대기 중 · 현재 실행이 끝나면 전송됩니다'
  },

  updates: {
    restartToUpdate: '다시 시작하여 업데이트',
    updateStagedReady: '업데이트 준비됨 — 적용하려면 다시 시작하세요',
    updatePreparingBackground: '백그라운드에서 업데이트를 준비하는 중…'
  },

  onboarding: {
    qwenOAuthDiscontinued:
      'Qwen OAuth 로그인은 중단되었습니다. 터미널에서 이 명령을 실행하고 API 키 기반 Qwen 제공업체를 선택한 다음 돌아와 "로그인했습니다"를 선택하세요:'
  },

  modelPicker: {
    today: '오늘',
    week: '주간',
    month: '월간',
    topTier: '대형 모델(월간)',
    included: '아래의 모든 모델이 포함됩니다',
    pausedRenewal: '일시 중지됨: 갱신 미결제',
    pausedOther: '일시 중지됨',
    includedUsedUp: '포함된 사용량을 모두 썼습니다',
    limitReached: name => `${name} 한도에 도달했습니다`,
    limitNames: {
      day: '일일',
      month: '월간',
      top_tier: '월간 대형 모델',
      week: '주간'
    },
    limitThenCredits: '유료 모델은 이제 충전 크레딧에서 종량제로 차감됩니다',
    limitThenCreditsLarge: '대형 모델은 이제 충전 크레딧에서 종량제로 차감됩니다',
    limitThenWait: '그때까지는 무료 모델만 사용할 수 있습니다',
    limitThenWaitLarge: '그때까지 대형 모델 사용이 일시 중지됩니다',
    percentUsed: percent => `${percent} 사용`,
    resetsIn: duration => `${duration} 후 초기화`,
    usageFree: '무료',
    usageBasis: model => `1× = ${model} 기준 가격`,
    usageMultiplierTip: (multiplier, model) =>
      `요청당 ${model} 대비 약 ${multiplier}×의 요금제 사용량을 소모합니다.`,
    usageLessTip: model => `요청당 ${model}보다 적은 요금제 사용량을 소모합니다.`,
    sectionRecommended: '추천',
    sectionOther: '기타 모델'
  },

  shell: {
    gatewayMenu: {
      connectionLabel: '연결',
      inferenceLabel: '추론',
      machineStatus: (machine, status) => `${machine} 상태: ${status}`,
      checkAgain: '다시 확인',
      switchToMachine: '이 게이트웨이로 전환',
      machineSettings: '게이트웨이',
      restartTitle: '게이트웨이를 다시 시작할까요?',
      restartBody:
        '이 게이트웨이에서 실행 중인 턴이 중지됩니다. 몇 초 후 다시 시작되어 자동으로 재연결됩니다.'
    },
    approvalMode: {
      perProfile: '프로필별',
      perProfileDescription: '승인 모드는 프로필별로 설정합니다. 모드를 바꾸려면 봇이나 프로필을 여세요.'
    },
    statusbar: {
      promptCacheLive: '캐시 활성',
      promptCacheCold: '캐시 비활성',
      promptCacheLiveTitle: until =>
        `프롬프트 캐시가 ${until}까지 유지됩니다 — 다음 메시지에서 캐시를 재사용해 비용이 줄어들고 더 빠르게 시작됩니다`,
      promptCacheColdTitle:
        '프롬프트 캐시가 만료되었습니다 — 다음 메시지에서는 전체 프롬프트를 정상 요금으로 다시 처리합니다',
      togglePromptCache: '프롬프트 캐시',
      togglePlanUsage: '요금제 사용량',
      planUsageTitle: (used, resetsIn) =>
        `요금제 사용량의 ${used} 사용${resetsIn ? ` · ${resetsIn} 후 초기화` : ''} · 결제 관리 열기`,
      contextUsagePanel: {
        compact: {
          action: '대화 압축',
          busyHint: '먼저 현재 응답을 마치거나 중지하세요',
          confirm: '압축',
          hint: '이전 맥락을 요약해 여유 공간을 확보합니다. 같은 대화에서 계속 이어갈 수 있습니다.',
          question: '이 채팅을 요약본으로 압축할까요?',
          questionNamed: title => `“${title}”을(를) 요약본으로 압축할까요?`,
          working: '압축 중…'
        }
      }
    }
  },

  rightSidebar: {
    terminalDropUnquotable: (shell, paths) => `${shell}에서 이 이름들을 안전하게 입력할 방법이 없습니다: ${paths}`
  },

  preview: {
    web: {
      vaultFill: '저장된 로그인 입력',
      vaultTitle: site => `${site}의 저장된 로그인`,
      vaultLoading: '저장된 로그인 불러오는 중…',
      vaultEmpty: '이 사이트에 저장된 로그인이 없습니다',
      vaultUnlock: name => `${name} 잠금 해제`,
      vaultOpenSettings: '자격 증명 보관함 설정 열기',
      vaultFilled: label => `${label} 정보를 입력했습니다. 양식을 확인한 뒤 로그인하세요.`,
      vaultFillFailed: '로그인 정보를 입력하지 못했습니다',
      vaultLoadFailed: '저장된 로그인을 불러오지 못했습니다',
      vaultPageNotReady: '페이지가 아직 불러오는 중입니다. 완료된 뒤 다시 시도하세요.'
    }
  },

  zones: {
    resizePanes: '창 크기 조절',
    tabActions: title => `${title} 작업`
  },

  assistant: {
    thread: {
      showNewer: '최신 메시지 보기',
      responseContinuing: '계속 생성 중…',
      contentRefusedNotice:
        '모델의 안전 필터가 이 메시지를 거부했습니다 — 다른 질문으로 시도해 보세요.',
      errorCodes: {
        local_runtime_unavailable: {
          title: '로컬 모델 서버에 연결할 수 없습니다',
          body: '로컬 모델 서버가 아직 응답하지 않습니다. 시작 중일 수 있으니 잠시 후 다시 시도하거나 다른 모델로 전환하세요.',
          bodyNoRetry:
            '로컬 모델 서버가 꺼져 있습니다. Hermes Desktop 앱 또는 터미널의 `hermes model` 명령으로 서버를 시작하거나 다른 모델로 전환하세요.'
        }
      },
      errorSwitchToModel: (model, note) => (note ? `${model}(으)로 전환(${note})` : `${model}(으)로 전환`),
      errorSwitchModelFailed: '모델을 전환하지 못했습니다',
      errorUseCredits: '크레딧으로 계속 사용 켜기',
      errorUseCreditsFailed: '크레딧으로 계속 사용을 켜지 못했습니다',
      errorAddCredits: '크레딧 추가',
      errorOpenBillingSettings: '결제 설정 열기'
    },
    approval: {
      deny: '거부',
      allow: '허용',
      allowHint: '샌드박스를 끌 때까지 유지됩니다',
      denyReason: '거부 사유',
      denyReasonPlaceholder: 'Hermes에게 이유 알리기(선택 사항)',
      access: {
        title: '폴더 접근',
        readOnly: '읽기 전용',
        readWrite: '읽기 및 쓰기',
        timedOut: folder =>
          `요청 시간이 초과되어 ${folder} 폴더 접근이 허용되지 않았습니다. Hermes에게 다시 시도해 달라고 요청하세요.`,
        alwaysTitle: '이 폴더를 항상 허용할까요?',
        alwaysDescription:
          '이 폴더가 현재 프로필의 샌드박스에 추가됩니다. 이후 어떤 채팅에서도 Hermes가 다시 묻지 않습니다.'
      },
      network: {
        title: '웹사이트 접근',
        timedOut: site =>
          `요청 시간이 초과되어 ${site} 접근이 허용되지 않았습니다. Hermes에게 다시 시도해 달라고 요청하세요.`,
        alwaysTitle: '이 사이트를 항상 허용할까요?',
        alwaysDescription:
          '이 사이트가 현재 프로필의 허용 사이트 목록에 추가됩니다. 이후 어떤 채팅에서도 Hermes가 다시 묻지 않습니다.'
      }
    },
    mcpSetup: {
      launchCommand: target => `실행: ${target}`,
      launchRemote: target => `연결 대상: ${target}`,
      launchEnv: keys => `환경 변수: ${keys}`,
      launchCwd: dir => `작업 디렉터리: ${dir}`
    }
  },

  prompts: {
    sudoRequestClosed: '명령이 암호 대기를 중단했습니다. 다시 실행하세요.'
  },

  desktop: {
    sessionOpenFailed: '이 대화를 열지 못했습니다',
    sessionOwnerConflictTitle: '이 채팅을 열지 못했습니다',
    sessionOwnerConflictBody:
      '같은 ID의 다른 채팅이 이미 열려 있습니다. 먼저 닫거나 새 창에서 이 채팅을 여세요.',
    attachFailed: '첨부하지 못했습니다',
    dropFilesMore: count => `외 ${count}개`
  }
}
