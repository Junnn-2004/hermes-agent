import type { TranslationOverrides } from './define-locale'

export const koExtSettings: TranslationOverrides = {
  settings: {
    nav: {
      backup: '백업 및 이전',
      backupOnly: '백업'
    },
    plugins: {
      installModal: {
        sourceMoved: sha =>
          sha
            ? `검토한 이후 저장소가 변경되었어요. 설치하기 전에 새 버전(커밋 ${sha})을 검토하세요.`
            : '검토한 이후 저장소가 변경되었어요. 새 버전을 읽는 중…',
        legacyBackendConfirm:
          '이 백엔드는 현재 앱보다 오래되어 검토한 버전이 그대로 설치된다고 보장할 수 없어요. 그동안 저장소가 바뀌었다면 대신 최신 버전이 설치돼요. 이 보장을 받으려면 백엔드를 업데이트하세요.',
        installAnyway: '그래도 설치',
        partialInstall: sha =>
          sha
            ? `이 플러그인의 일부만 설치되었어요. 에이전트 부분은 커밋 ${sha} 버전으로 설치되었지만, 검토한 이후 저장소가 변경되어 데스크톱 부분은 함께 설치되지 못했어요. 표시된 버전으로 두 부분을 모두 교체하려면 고급에서 강제 재설치를 켜거나, 에이전트 부분만 유지하려면 취소를 선택하세요.`
            : '이 플러그인의 일부만 설치되었어요. 에이전트 부분은 설치되었지만, 검토한 이후 저장소가 변경되어 데스크톱 부분은 함께 설치되지 못했어요. 표시된 버전으로 두 부분을 모두 교체하려면 고급에서 강제 재설치를 켜거나, 에이전트 부분만 유지하려면 취소를 선택하세요.'
      }
    },
    notifications: {
      kinds: {
        inbox: {
          label: '예약 작업 결과',
          description: '예약 작업이 완료되어 결과가 받은편지함에 도착했어요.'
        }
      },
      browserPermission: {
        title: '브라우저 알림',
        allow: '허용',
        states: {
          default: '탭이 백그라운드에 있을 때 이 브라우저에서 알림을 표시해요. 허용하기 전까지는 탭 제목만 깜빡여요.',
          granted: '허용됨. 이 탭이 백그라운드에 있을 때 알림이 표시되고 탭 제목도 함께 깜빡여요.',
          denied: '이 브라우저의 사이트 설정에서 차단되어 있어요. 탭 제목은 계속 깜빡여요.',
          insecure: 'Tailscale serve 같은 HTTPS 연결이 필요해요. 일반 HTTP에서는 탭 제목만 계속 깜빡여요.',
          unsupported: '이 브라우저는 알림을 표시할 수 없어요. 탭 제목은 계속 깜빡여요.'
        }
      },
      phonePresence: {
        title: '휴대폰 알림용 이 컴퓨터 상태',
        description:
          '이 창이 사용자의 자리 유무를 Hermes에 어떻게 알리는지 보여 줘요. 이를 어떻게 처리할지는 휴대폰 알림 플러그인이 결정해요.',
        unsupported: '이 백엔드에서의 활동은 휴대폰 알림에 영향을 주지 않아요.',
        disconnected: '연결되지 않았어요.',
        watchingComputer: time =>
          `이 창에 대화가 열려 있는 동안 이 컴퓨터를 마지막으로 사용한 시점을 Hermes에 알려요. 마지막 입력은 ${time} 전이에요.`,
        watchingWindow: time =>
          `이 창에 대화가 열려 있는 동안 이 창을 마지막으로 사용한 시점을 Hermes에 알려요. 마지막 입력은 ${time} 전이에요.`,
        watchingWindowNoInput:
          '이 창에 대화가 열려 있는 동안 이 창을 마지막으로 사용한 시점을 Hermes에 알려요. 아직 감지된 입력이 없어요.'
      },
      muteSoundsTitle: '인터페이스 소리 음소거',
      muteSoundsDesc:
        '자동 완료음, 호출어 및 생각 중 효과음, 햅틱 피드백, OS 알림 소리를 꺼요. 소리 미리 듣기와 음성 답변은 계속 재생돼요.'
    },
    appearance: {
      redesign: {
        toolViewTitle: '도구 호출',
        toolViewDesc: '간단 보기는 원시 도구 페이로드를 숨기고, 기술 보기는 전체 입력과 출력을 보여 줘요.',
        product: '간단',
        introSplashTitle: '환영 화면',
        embedsTitle: '링크 미리 보기'
      }
    },
    backup: {
      intro: '이 에이전트를 파일로 저장하거나 Hermes Cloud 에이전트로 그대로 옮길 수 있어요.',
      backupCommand: '이 에이전트 백업',
      transferCommand: 'Hermes Cloud로 이전',
      backupTitle: '이 에이전트 백업',
      backupHelp:
        '모든 프로필, 설정, 메모리, 스킬, 예약 작업, 대화 기록, 키까지 한 파일에 모두 담아요. 비공개로 안전하게 보관하세요.',
      backup: '백업',
      backupRunning: '백업 중…',
      backupSaved: '저장했어요.',
      backupKept: path => `에이전트의 ${path} 위치에 보관되어 있어요`,
      backupFailed: '백업을 마치지 못했어요',
      transferTitle: 'Hermes Cloud로 이전',
      transferHelp: 'Hermes Cloud 에이전트를 이 에이전트로 교체해요. 이 컴퓨터의 데이터는 아무것도 바뀌지 않아요.',
      signInTitle: 'Hermes Cloud에 로그인',
      signInHelp: '클라우드 에이전트가 속한 Nous 계정으로 로그인하세요.',
      signIn: '로그인',
      signInWebappHelp: '설정 ▸ 제공업체에서 Nous Portal에 로그인한 뒤 여기로 돌아오세요.',
      openProviders: '제공업체 열기',
      pickOrg: '팀 선택',
      chooseAgent: '교체할 클라우드 에이전트 선택',
      provisioning: '설정 중…',
      down: '오프라인',
      noAgentsTitle: '아직 클라우드 에이전트가 없어요',
      noAgentsHelp: 'Nous Portal에서 에이전트를 만든 뒤 여기로 돌아오세요.',
      openPortal: '포털 열기',
      newAgentTitle: '새 클라우드 에이전트',
      newAgentHelp: 'Nous Portal에서 에이전트를 만든 뒤 여기로 돌아오세요.',
      confirmTitle: agent => `${agent}을(를) 이 에이전트로 교체할까요?`,
      replacesTitle: '클라우드 에이전트에서 교체되는 항목',
      replaces: ['메모리', '페르소나', '스킬', '대화', '예약 작업', '설정', 'API 키 및 로그인'],
      keepsTitle: '클라우드 에이전트에서 유지되는 항목',
      keeps: ['Nous Portal 로그인', '모델 및 제공업체', 'Hermes Cloud 도구', '스케줄러 설정'],
      botNote: agent =>
        `메시징 봇(Telegram, Discord 등)은 이 컴퓨터가 계속 응답할 수 있도록 ${agent}에서 꺼진 상태로 옮겨져요. 준비되면 메시징 페이지에서 전환하세요.`,
      undoNote: agent => `먼저 ${agent}의 백업을 만들어 두므로 언제든 되돌릴 수 있어요.`,
      acknowledge: agent => `이 작업이 ${agent}을(를) 교체한다는 점을 이해했어요`,
      replace: agent => `${agent} 교체`,
      cancel: '취소',
      stepBackup: '이 에이전트 백업 중',
      stepUpload: '업로드 중',
      stepRestore: agent => `${agent}에 복원 중`,
      doneTitle: '이전 완료',
      doneHelp: agent => `이제 ${agent}이(가) 이 에이전트로 교체되었어요.`,
      botsOff: (bots, agent) =>
        `${bots}이(가) ${agent}에서 꺼진 상태로 옮겨졌어요. 준비되면 메시징 페이지에서 여기서는 끄고 저기서는 켜서 전환하세요.`,
      gatewayDown: agent =>
        `파일은 도착했지만 ${agent}이(가) 다시 시작되지 않아 봇과 예약 작업이 실행되지 않고 있어요. Hermes Cloud 포털에서 다시 시작하거나 해당 에이전트에서 \`hermes gateway start\`를 실행하세요.`,
      undo: '되돌리기',
      undoing: '되돌리는 중…',
      openAgent: '에이전트 열기',
      undoneTitle: '되돌리기 완료',
      undoneHelp: agent => `${agent}이(가) 원래 상태로 돌아왔어요.`,
      startAgain: '다시 시작',
      errorTitle: '이전이 중단되었어요',
      partialHelp: agent =>
        `${agent}의 일부만 교체되었을 수 있어요. 되돌리기를 누르면 이전하기 전 상태로 복원해요.`,
      retry: '다시 시도'
    },
    memoryLayers: {
      activeProvider: '활성 메모리 제공업체',
      selectedProvider: '선택한 메모리 제공업체',
      selectedDesc: current => `아직 활성화되지 않았어요. 이 선택을 저장할 때까지 세션은 계속 ${current}을(를) 사용해요.`,
      builtinMemory: '내장 메모리 전용',
      noProvider: '없음 — 내장 메모리 전용',
      noProviderDesc:
        'Hermes는 아래의 내장 계층만 사용해요. 외부 제공업체를 추가하려면 설정 › 메모리 및 컨텍스트에서 선택하세요.',
      providerDesc: name => `${name}이(가) 내장 계층 위에 자체 회상 기능을 모든 세션에 추가해요.`,
      providerNotReadyDesc: name =>
        `${name}이(가) 저장된 제공업체지만 준비될 때까지는 회상 기능을 추가하지 않아요. 내장 계층은 이와 상관없이 작동해요.`,
      providerUnknownDesc: name => `${name}이(가) 저장된 제공업체이지만, Hermes가 준비 상태를 확인하지 못했어요.`,
      statusUnavailable: '메모리 상태를 확인할 수 없어요',
      statusUnavailableDesc: '어떤 메모리 제공업체가 활성화되어 있는지, 준비된 상태인지 읽지 못했어요.',
      retry: '다시 시도',
      status: {
        ready: '준비됨',
        needs_config: '설정 필요',
        unavailable: '사용 불가',
        missing: '설치되지 않음'
      },
      builtinLayer: '내장 계층',
      onByDefault: '기본값 켜짐',
      on: '켜짐',
      off: '꺼짐',
      onlyFile: file => `${file}만 사용`,
      builtinDesc:
        'MEMORY.md와 USER.md는 외부 제공업체와 별개인 Hermes 자체 메모리예요. 두 파일 모두 기본적으로 세션에 불러오며, 설정 › 메모리 및 컨텍스트의 영구 메모리와 사용자 프로필 스위치로 각각 끌 수 있어요. 외부 제공업체는 이 계층에 기능을 더할 뿐, 대체하지 않아요.'
    },
    about: {
      channel: {
        heldBody: v =>
          `이 빌드는 안정판 릴리스 ${v}보다 새 버전이에요. 현재 세션이 이미 ${v}에서는 열 수 없는 게이트웨이 런타임을 사용하고 있어, 더 새로운 안정판 릴리스가 출시될 때까지 이 빌드를 유지해요.`
      },
      prestageTitle: '백그라운드에서 업데이트 준비',
      prestageDesc:
        'Hermes가 실행되는 동안 앱 업데이트를 미리 다운로드하고 준비해 두어 몇 초 만에 다시 시작할 수 있게 해요.',
      prestageFailed: '백그라운드 업데이트 설정을 저장하지 못했어요'
    },
    config: {
      desktopReadAloudTitle: '이 앱에서 답변 소리 내어 읽기',
      desktopReadAloudDesc:
        'Desktop에서 완료된 답변마다 소리 내어 읽어요. 입력창 버튼과 같은 스위치이며 열려 있는 모든 창에 적용되고, 끄면 읽던 문장이 즉시 멈춰요. 아래의 “응답 읽어 주기”는 메시징과 CLI용 설정이에요.'
    },
    gateway: {
      webappOauthPaste: {
        title: '로그인 마무리',
        description:
          '이 브라우저가 게이트웨이 컴퓨터에 있지 않아 로그인 탭이 열리지 않는 주소에서 멈췄다면, 그 주소를 여기에 붙여넣으세요.',
        placeholder: 'http://127.0.0.1:…/webapp/gateway-connections/oauth/callback?…',
        finish: '완료',
        failed: '로그인을 마무리하지 못했어요'
      },
      webAccess: {
        restartFailedBecause: reason => `게이트웨이를 다시 시작하지 못했어요: ${reason}`,
        startStages: {
          preparing: '웹 앱을 준비하고 있어요. 빌드하는 데 몇 분 정도 걸릴 수 있어요.',
          building: '웹 앱을 빌드하고 있어요. 몇 분 정도 걸릴 수 있어요.',
          registering: '이 주소에 Nous 로그인을 설정하고 있어요.',
          restarting: '웹 앱을 제공하도록 게이트웨이를 다시 시작하고 있어요.'
        },
        startElapsed: time => `${time} 경과`,
        multiAccount: providers =>
          `${providers}을(를) 통한 로그인은 여러 계정의 접속을 허용할 수 있어요. 로그인하는 모든 사람이 같은 대화, 메모리, 에이전트, 터미널을 사용해 사용자 본인으로 활동하게 돼요. 사람마다 별도의 프로필이나 Hermes 인스턴스를 제공하세요.`,
        multiAccountDocs: 'Hermes당 소유자 1명'
      }
    },
    model: {
      subagents: {
        inherit: '주 에이전트 설정 상속',
        modelOnly: '사용자 지정 모델(상위 자격 증명 사용)',
        providerLabel: '하위 에이전트 제공업체',
        modelLabel: '하위 에이전트 모델',
        direct: '직접 엔드포인트 재정의',
        customProvider: '사용자 지정 제공업체…',
        customProviderLabel: '사용자 지정 하위 에이전트 제공업체',
        parentModel: '상위 모델 사용',
        parentModelWarning:
          '선택한 제공업체가 상위 모델을 지원해야 해요. 모델이 호환되지 않으면 제공업체만 지정한 경로가 실패할 수 있어요. 해당 제공업체에 자체 기본 모델이 설정되어 있으면 하위 에이전트는 그 모델을 대신 사용해요.',
        directActive:
          '직접 엔드포인트가 활성화되어 저장된 제공업체보다 우선 적용돼요. 이 모드가 선택되어 있는 동안 엔드포인트와 자격 증명이 유지돼요.',
        directClear: '이 경로를 적용하면 직접 엔드포인트와 저장된 키가 지워져요. 다른 요청 설정은 유지돼요.',
        catalogFailed: '모델 카탈로그를 불러올 수 없어요. 제공업체와 모델을 직접 입력하거나 다시 시도하세요.',
        draftHint: '변경 사항은 적용하기 전까지 로컬에만 머물러요.',
        routing: {
          title: '라우팅',
          settingsTitle: '하위 에이전트 기본값',
          intro: '각 하위 에이전트가 모델을 배정받는 방식이에요.',
          modes: {
            default: {
              label: '기본값',
              description: '모든 하위 에이전트가 아래의 하위 에이전트 모델로 실행돼요.'
            },
            model_map: {
              label: '모델 경로',
              description: '몇 가지 모델에 이름을 붙여 두면 에이전트가 각 하위 에이전트에 알맞은 경로를 골라요.'
            },
            profile_routes: {
              label: '프로필 경로',
              description: '하위 에이전트가 자체 모델, 스킬, 키를 가진 프로필 중 하나로 실행돼요.'
            }
          },
          inUse: '사용 중',
          plugin: '플러그인',
          pluginMissing: '모델 경로와 프로필 경로는 Advanced Delegation 플러그인이 제공해요.',
          pluginDisabled: 'Advanced Delegation 플러그인이 설치되어 있지만 이 프로필에서는 꺼져 있어요.',
          pluginNotLoaded:
            'Advanced Delegation 플러그인이 켜져 있지만 Hermes가 아직 불러오지 않았어요. 완료하려면 Hermes를 다시 시작하세요.',
          installPlugin: '플러그인 설치',
          installUnavailable: 'Advanced Delegation은 아직 플러그인 카탈로그에 없어요. 기능 › 플러그인에서 설치하세요.',
          enablePlugin: '켜기',
          enableFailed: 'Advanced Delegation을 켜지 못했어요',
          modeFailed: '하위 에이전트 라우팅을 변경하지 못했어요',
          loadFailed: '하위 에이전트 라우팅을 불러오지 못했어요',
          blockedPill: '실행 안 됨',
          blockedDetail:
            '이 모드가 저장되어 있어 Hermes가 몰래 기본값을 쓰지 않고 모든 하위 에이전트 실행을 거부해요.',
          blockedMissing: 'Advanced Delegation을 설치하기 전에는 하위 에이전트가 시작되지 않아요.',
          blockedDisabled: '이 프로필에서 Advanced Delegation을 켜기 전에는 하위 에이전트가 시작되지 않아요.',
          blockedNotLoaded:
            'Hermes가 Advanced Delegation을 불러오기 전에는 하위 에이전트가 시작되지 않아요. 완료하려면 Hermes를 다시 시작하세요.',
          blockedUnavailable: label =>
            `${label}이(가) 여기서 실행될 수 있기 전에는 하위 에이전트가 시작되지 않아요. 해당 플러그인이 실행 불가 상태를 보고했어요.`,
          blockedUnregistered: name =>
            `“${name}”을(를) 제공하는 플러그인을 설치하고 켜기 전에는 하위 에이전트가 시작되지 않아요.`,
          thirdPartyDescription: '플러그인에서 제공해요. 관련 설정은 해당 플러그인에 있어요.',
          modelRoutesTitle: '모델 경로',
          modelRoutesEmpty: '아직 경로가 없어요. 경로를 추가하기 전까지 하위 에이전트는 주 에이전트의 모델을 사용해요.',
          addRoute: '경로 추가',
          editRoute: '편집',
          makeDefault: '기본값으로 설정',
          deleteRoute: '삭제',
          defaultBadge: '기본값',
          routeActions: name => `${name} 작업`,
          deleteConfirmTitle: name => `“${name}” 경로를 삭제할까요?`,
          deleteConfirmBody: '하위 에이전트가 더 이상 이 경로를 선택할 수 없어요.',
          deleteConfirmNextDefault: name => `현재 기본 경로이므로 삭제하면 “${name}”이(가) 기본 경로가 돼요.`,
          deleteConfirmAction: '경로 삭제',
          saveFailed: '경로를 저장하지 못했어요',
          baseUrlRoute: url => `엔드포인트 ${url}`,
          dialogNew: '새 모델 경로',
          dialogEdit: '모델 경로 편집',
          dialogDesc: '에이전트가 이름과 설명을 읽고 하위 에이전트에 어떤 경로를 쓸지 결정해요.',
          nameLabel: '이름',
          namePlaceholder: '예: fast',
          nameHint: '공백 없이 짧게 입력하세요. 에이전트가 이 이름으로 경로를 골라요.',
          descriptionLabel: '사용 기준',
          descriptionPlaceholder: '예: 저렴하고 빠름 — 조회, 요약, 간단한 편집',
          descriptionHint: '에이전트가 선택하기 전에 읽는 한 줄 설명이에요.',
          providerLabel: '제공업체',
          providerPlaceholder: '제공업체 선택',
          modelLabel: '모델',
          effortLabel: '추론 수준',
          effortInherit: '하위 에이전트 기본값',
          tierLabel: '속도',
          tierNormal: '보통',
          tierFast: '빠르게',
          tierUltrafast: '초고속',
          tierHint: '지원하는 모델에만 적용돼요.',
          daybreakLabel: 'Daybreak',
          daybreakOff: '꺼짐',
          daybreakOn: '켜짐',
          daybreakHint: '이 경로에만 가드레일이 완화된 OpenAI 신뢰 접근을 적용해요.',
          daybreakUnlisted:
            '이 모델은 내 계정의 Daybreak 대상 목록에 없어요. Daybreak를 끄거나 다른 모델을 선택하세요.',
          daybreakNeedsPlugin:
            '설치된 Advanced Delegation 플러그인이 아직 Daybreak 경로를 지원하지 않아요. 플러그인을 업데이트하거나 이 옵션을 끄세요.',
          optional: '선택 사항',
          errors: {
            required: '필수',
            spaces: '공백 사용 불가',
            duplicate: '이미 다른 경로에서 사용 중인 이름이에요'
          },
          saveRoute: '경로 저장',
          createRoute: '경로 추가',
          profileRoutesTitle: '하위 에이전트가 실행할 수 있는 프로필',
          profileRoutesHint: '선택한 각 프로필은 자체 모델, 스킬, 페르소나, 키를 그대로 사용해요.',
          profileDescriptionPlaceholder: '사용 기준(선택 사항)',
          profileDefault: '기본값',
          profileEmpty: '아직 다른 프로필이 없어요. 프로필 레일에서 새 프로필을 만드세요.',
          profileMissing: name => `${name} (더 이상 존재하지 않는 프로필)`,
          inactiveTitle: '이 모드에서는 사용하지 않아요',
          inactiveModelMap: route =>
            `모델 경로가 각 하위 에이전트의 모델을 골라요. 경로를 고르지 않은 하위 에이전트는 “${route}”을(를) 사용해요.`,
          inactiveProfiles: profile =>
            `프로필 경로가 각 하위 에이전트의 프로필을 골라요. 프로필을 고르지 않은 하위 에이전트는 “${profile}”(으)로 실행돼요.`,
          inactiveModelMapNoDefault:
            '모델 경로가 각 하위 에이전트의 모델을 골라요. 경로를 고르지 않은 하위 에이전트는 주 에이전트의 모델을 사용해요.',
          inactiveProfilesNoDefault:
            '프로필 경로가 각 하위 에이전트의 프로필을 골라요. 프로필을 고르지 않은 하위 에이전트는 주 에이전트의 모델을 사용해요.',
          inactivePlugin: label => `${label}이(가) 각 하위 에이전트의 모델을 결정하므로 이 설정은 적용되지 않아요.`,
          useDefault: '기본값으로 전환'
        }
      }
    },
    localModels: {
      updateSameBuildDetail: tag =>
        `이제 Hermes가 llama.cpp ${tag} 실행에 필요한 파일을 함께 패키징해요. 업데이트하면 엔진을 다시 다운로드하며, 다운로드 중에도 모델은 계속 작동해요.`
    },
    billing: {
      keepGoingOnCredits: {
        title: '크레딧으로 계속 사용',
        description: '포함된 사용량을 모두 쓰면 크레딧을 사용해요. 끄면 초기화될 때까지 기다려요.',
        approveInBrowser: '이 설정을 바꾸려면 브라우저에서 원격 지출을 승인하세요. 승인하는 즉시 적용돼요.',
        openAgain: '다시 열기',
        cancel: '취소',
        approvedRetry: '원격 지출은 승인되었지만 변경 사항이 저장되지 않았어요.',
        tryAgain: '다시 시도'
      },
      state: {
        usage: {
          window: {
            today: '오늘',
            week: '이번 주',
            month: '이번 달',
            topTier: '대형 모델(월간)',
            barLabel: title => `${title} 포함된 사용량`,
            captionPaused: '일시 중지됨: 구독 결제 실패',
            captionPausedOther: '일시 중지됨: 포털의 결제 메뉴를 확인하세요',
            captionTopTierUsedUp: '월간 할당량을 모두 사용해 나머지는 크레딧으로 차감돼요',
            captionTopTierUsedUpKeepGoingOff: '월간 할당량을 모두 사용했지만 다른 포함 모델은 계속 쓸 수 있어요',
            captionResetsIn: duration => `${duration} 후 초기화`,
            captionIncluded: '포함된 사용량',
            valueUsed: percent => `${percent} 사용`
          }
        }
      }
    },
    providers: {
      revokeFailedTitle: '로컬 자격 증명은 제거했지만 원격 권한 취소에 실패했어요',
      revokeFailedMessage: provider => `${provider}의 로컬 로그인 정보는 제거했지만 원격 권한 취소에 실패했어요.`,
      revokeFailedMessageWithUrl: (provider, url) =>
        `${provider}의 로컬 로그인 정보는 제거했지만 원격 권한 취소에 실패했어요. ${url}에서 직접 접근 권한을 취소하세요.`,
      manageConnections: '연결된 앱 관리',
      signOutLocal: '이 기기에서 로그아웃',
      disconnectAccount: '계정 연결 해제',
      signOutConfirm: '이 계정으로 로그인된 다른 기기는 연결이 유지돼요.',
      disconnectConfirm: '제공업체에서 Hermes의 접근 권한을 취소하고 이 기기의 자격 증명을 제거해요.'
    },
    toolsets: {
      browserRealProfile: {
        reimportSignins: '로그인 다시 가져오기',
        signinsImportedTitle: '앱 내 브라우저 로그인',
        signinsImported: count => `브라우저 프로필에서 쿠키 ${count}개를 가져와 앱 내 브라우저에 로그인했어요.`,
        signinsRemote:
          '이 백엔드는 다른 컴퓨터에서 실행 중이라 해당 브라우저 프로필을 앱 내 브라우저로 가져오지 않아요.',
        signinsFailed: '앱 내 브라우저로 로그인 정보를 가져오지 못했어요'
      }
    }
  }
}
