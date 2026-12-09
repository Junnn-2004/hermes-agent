/**
 * Korean (`ko`) translations for Bot Mode's group chat, cross-gateway, teammate
 * wait, and roster chrome sub-bundles. Kept in a dedicated module so upstream
 * `Record<BundledLocale, ...>` tables stay untouched while `BOTS_LOCALES.ko`
 * ships complete Korean copy without English fallbacks.
 */

import type { CanonicalGroupMessages } from './canonical-group-locales'
import type { CrossGatewayGroupMessages } from './cross-gateway-locales'
import type { GroupChatMessages } from './group-chat-locales'
import type { GroupReasonMessages } from './group-reason-locales'
import type { RosterChromeMessages } from './roster-chrome-locales'
import type { TeammateWaitMessages } from './teammate-wait-locales'

const KO_GROUP_REASONS: GroupReasonMessages = {
  reasonMemberUnavailable: '봇을 사용할 수 없어요',
  reasonRuntimeOffline: '봇이 오프라인이에요',
  reasonQueuedExpired: '대기 중이던 차례가 만료됐어요',
  reasonDeliveryTimeout: '응답이 제시간에 도착하지 않았어요',
  reasonAgentBlocked: '봇이 차단됐어요',
  reasonCancelled: '차례가 취소됐어요',
  reasonProviderAuth: '제공업체가 접근을 거부했어요',
  reasonProviderQuota: '제공업체 사용량 한도에 도달했어요',
  reasonProviderRate: '제공업체에 요청이 너무 많이 들어오고 있어요',
  reasonProviderServer: '제공업체에서 오류가 발생했어요',
  reasonContextOverflow: '대화가 모델 한도보다 너무 길어요',
  reasonMissingConfig: '필수 설정이 비어 있어요',
  reasonModelUnavailable: '선택한 모델을 사용할 수 없어요',
  reasonTargetScope: '봇이 자격 증명에 접근하지 못했어요',
  reasonSuperseded: '새 메시지가 이 차례를 대체했어요',
  reasonDeadline: '차례가 제한 시간을 초과했어요',
  reasonPrepareFailed: '봇을 시작하지 못했어요',
  reasonSlotWait: '실행 중인 봇이 너무 많아요',
  reasonTargetBusy: '봇이 다른 작업 중이에요',
  reasonGatewayRestarted: '봇의 게이트웨이가 다시 시작됐어요'
}

export const KO_CANONICAL_GROUP: CanonicalGroupMessages = {
  ...KO_GROUP_REASONS,
  roomStopped: '중지 요청됨',
  roomDisbanded: '그룹이 해체됐어요',
  memberAdded: '{name}이(가) 그룹 대화에 추가됐어요',
  memberRemoved: '{name}이(가) 그룹 대화에서 제외됐어요',
  authorityLost: '그룹 소유권이 변경됐어요',
  workLimitReached: '그룹 작업 한도에 도달했어요',
  turnFailed: '차례 실행 실패',
  turnCancelled: '차례 취소됨',
  turnDeferred: '차례 보류됨',
  turnNoAnswer: '봇이 제시간에 응답하지 않았어요',
  memberUnavailable: '멤버를 사용할 수 없어요',
  members: '멤버',
  openGroup: '그룹 대화 열기',
  loadingGroup: '그룹 불러오는 중…',
  loadingGroups: '그룹 대화 불러오는 중…',
  emptyGroups: '그룹 대화가 없어요.',
  driverUnavailable:
    '이 그룹 대화를 사용할 수 없어요. 이 그룹 대화를 호스팅하는 게이트웨이를 업데이트하거나 다시 연결해 주세요.',
  invalidLogCursor: '이 그룹 대화의 이전 기록을 더 불러오지 못했어요.',
  allowOnce: '이번만 허용',
  deny: '거부',
  discardUnknown: '차례 버리기',
  discardWarning:
    '이미 실제 변경이 일어났을 수 있어요. 버려도 되돌려지지 않아요. 다른 컴퓨터의 봇은 해당 컴퓨터에서 차례가 중지됐거나 시작되지 않았음을 확인할 때까지 기다려요.',
  discardStopPending:
    '{name}이(가) 차례 중지를 아직 확인하지 않았어요. 차례를 유지했어요. 해당 컴퓨터가 응답할 때 버리기를 다시 시도해 주세요.',
  retryBusy: '{name}이(가) 아직 이 차례를 처리하고 있을 수 있어요. 끝난 뒤에 다시 시도해 주세요.',
  discardPeerUnreachable:
    '{name}의 컴퓨터가 응답하지 않아요. 차례를 유지했어요. 그 컴퓨터를 다시 연결한 뒤 버리기를 다시 시도해 주세요.',
  discardPeerUpdateRequired:
    '{name}의 컴퓨터에 설치된 Hermes 버전이 너무 오래돼서 이 차례가 시작되지 않았는지 확인할 수 없어요. 차례를 유지했어요. 그 컴퓨터에서 Hermes를 업데이트한 뒤 버리기를 다시 시도해 주세요.',
  confirmDiscard: '버리기 확인',
  unconfirmedSend: '이전 전송이 확인되지 않았어요. 다른 메시지를 보내기 전에 원래 내용으로 다시 시도해 주세요.',
  restoredPendingSend: '확인되지 않은 전송을 복원했어요. 다른 메시지를 보내기 전에 다시 시도해 주세요.',
  groupMessage: '그룹 메시지',
  attachFiles: '파일 첨부',
  removeAttachment: '첨부 파일 제거',
  uploadFailed: '업로드 실패',
  memberWorking: '작업 중',
  memberQueued: '대기 중',
  groupWorking: '그룹이 작업 중이에요…',
  statusWorking: '작업 중',
  statusStalled: '{time} 동안 진행 없음',
  statusReplied: '답장함',
  statusPassed: '건너뜀',
  statusFailed: '실패',
  statusCancelled: '취소됨',
  statusUnavailable: '사용 불가',
  statusIdle: '대기',
  you: '나',
  roundOf: '라운드 {n}/{max}',
  round: '라운드 {n}',
  cycleWorking: '작업 중: {names}',
  cycleSettled: '완료 — 더 말할 멤버가 없어요',
  cycleBounded: '라운드 한도에 도달했어요',
  cycleMessageCap: '메시지 한도에 도달했어요',
  cycleStopped: '중지됨',
  typing: '{name}이(가) 작업 중이에요…',
  typingTool: '{name}이(가) {tool} 실행 중이에요…',
  handoff: '{from}이(가) {to}에게 요청했어요',
  replyTo: '{name}에게 답장',
  replyingTo: '{name}에게 답장하는 중',
  cancelReply: '답장 취소',
  composerPlaceholder: '그룹에 메시지 보내기 — @멘션으로 담당 지정',
  groupDetails: '그룹 상세 정보',
  stopGroup: '그룹 중지',
  pendingApproval: '{name}이(가) 승인을 요청하고 있어요. 직접 결정해 주세요.',
  pendingRetry: '{name}의 차례가 끝나지 않았어요. 다시 시도할까요?',
  pendingDiscard: '{name}의 차례를 버릴까요? 이미 수행된 작업은 되돌려지지 않아요.',
  membersFixed: '멤버는 그룹을 만들 때 정해져요.',
  rowWorking: '작업 중',
  rowFailed: '멤버 오류 발생',
  rowNeedsYou: '확인 필요',
  lead: '리드',
  roomSettings: '그룹 대화 설정',
  purposeLabel: '목적',
  purposePlaceholder: '이 그룹 대화가 어떤 용도인지 한 줄로 적어 주세요',
  notesLabel: '공유 메모',
  notesPlaceholder: '모든 멤버가 기억해야 할 핵심 사항',
  deliveryTarget: '예약 작업에서 다음 deliver 값으로 여기에 게시할 수 있어요:',
  scheduledPost: '예약 게시',
  routingLabel: '아무도 지정하지 않은 메시지에 누가 답할까요',
  routingEveryone: '모두 답변',
  routingLead: '리드: {name}',
  routingEveryoneHint: '지금처럼 모든 멤버가 차례대로 답해요.',
  routingLeadHint: '리드가 담당자를 정해요. @멘션과 @everyone은 여전히 해당 멤버에게 바로 전달돼요.',
  leadBadge: '리드',
  assignment: '{lead}이(가) {names}에게 배정했어요',
  assignmentFallback: '{lead}이(가) 직접 맡아요',
  routedTo: '{names}에게 배정됨',
  routedEveryone: '모두에게 배정됨',
  routedFallback: '답변할 멤버를 고르지 못해 모두에게 배정했어요',
  pausedAfter: '메시지 {count}개 이후 일시 중지됨',
  continueDiscussion: '계속하기',
  continued: '계속 진행함',
  routingAuto: '답변할 멤버 자동 선택',
  routingAutoHint:
    '빠른 모델 호출로 누구에게 보낸 메시지인지 판단해요. @멘션은 여전히 지정한 멤버에게 바로 전달돼요.',
  statusBlocked: '차단됨',
  statusApprovals: '승인 대기 {count}건',
  statusAttention: '확인 필요: {count}건',
  stopped: '중지를 요청했어요. 확인 대기 중인 차례는 계속 표시되며, 필요하면 다시 시도하거나 버릴 수 있어요.',
  pendingActionUnconfirmed: '이 작업을 확인하지 못했어요. 그룹 대화를 새로 고쳐 상태를 확인해 주세요.',
  sendRefused: '게이트웨이가 이 메시지를 거부했어요. 내용을 수정한 뒤 다시 보내 주세요.',
  sendStopped: '보내기 전에 중지됐어요. 작성한 메시지는 그대로 남아 있어요.',
  sendMaybe: '이 메시지가 이미 전송됐을 수 있어요. 다시 시도하면 같은 메시지를 보내며 중복 게시되지는 않아요.',
  sendSettledElsewhere: '다른 Desktop 창에서 이 메시지를 이미 처리했어요. 다시 보내기 전에 대화를 확인해 주세요.',
  journalLoadFailed: '저장된 메시지를 불러오지 못했어요. 저장된 메시지가 중복 전송되지 않도록 전송이 일시 중지됐어요.',
  journalReload: '다시 불러오기',
  approvalAction: '작업',
  approvalCommand: '명령',
  approvalDetailsMissing: '작업 상세 정보를 볼 수 없어요. 허용하기 전에 다시 확인해 주세요.',
  checkingDriver: '이 연결의 그룹 대화를 확인하는 중…',
  legacyRoom:
    '이 그룹 대화는 Desktop이 직접 실행했기 때문에 이 게이트웨이에서 이어 갈 수 없어요. 같은 봇으로 새 그룹을 시작하면 Desktop을 닫아도 계속 작동해요. 이전 메시지는 새 그룹으로 복사되지 않아요.',
  startGatewayGroup: '새 그룹 시작',
  createRefused: '게이트웨이가 이 그룹 대화를 만들지 못했어요.',
  createGroupSize: '이 게이트웨이에서 호스팅하는 그룹 대화에는 봇 2~6개가 필요해요.',
  createOtherConnection: '이 게이트웨이에서 호스팅하는 그룹 대화에는 이 연결에 있는 봇만 참여할 수 있어요.',
  createDuplicateMember:
    '이 게이트웨이에서 호스팅하는 그룹 대화에는 프로필과 핸들이 서로 다른 봇이 필요해요. @all과 @everyone은 예약된 이름이에요.',
  createUncertain:
    '게이트웨이가 응답하지 않아 이 그룹 대화가 이미 만들어졌을 수 있어요. 다시 시도해 열어 보세요. 중복 생성되지는 않아요.',
  createEnded:
    '게이트웨이가 이 그룹 대화를 거부했어요. 다른 곳에서 변경되거나 삭제됐을 수 있어요. 다시 시도해 새 그룹을 시작해 보세요.',
  legacyRoomElsewhere:
    '이 그룹 대화는 여기서 이어 갈 수 없어요. 다른 컴퓨터의 봇이 포함되어 있는데, 이 게이트웨이에서 호스팅하는 그룹 대화에는 한 연결의 봇만 참여할 수 있어요. 해당 봇이 실행 중인 연결로 전환해 그룹을 시작하거나, 이 연결의 봇으로 새 그룹 대화를 시작해 주세요. 이전 메시지는 새 그룹으로 복사되지 않아요.',
  otherConnections: '다른 연결의 봇: {connections}',
  legacyRoomBlocked:
    '이 그룹 대화는 Desktop이 직접 실행했기 때문에 이 게이트웨이에서 이어 갈 수 없고, 현재 상태의 봇으로는 이 게이트웨이에서 호스팅하는 그룹 대화를 만들 수 없어요(이유는 아래에 있어요). 새 그룹 대화를 시작하고 봇을 선택해 주세요. 이전 메시지는 복사되지 않아요.',
  groupsUnsupported:
    '여기서는 그룹 대화를 열 수 없어요. 이 연결의 컴퓨터에 설치된 Hermes 버전이 너무 오래됐어요. 그 컴퓨터에서 Hermes를 업데이트하고 다시 연결한 뒤 시도해 주세요. 이전 메시지는 그대로 안전하게 남아 있어요.',
  groupDriverStopped:
    '지금은 여기서 그룹 대화를 열 수 없어요. 이 연결의 게이트웨이에서 그룹 대화가 실행되고 있지 않아요. 그 컴퓨터에서 Hermes를 다시 시작하거나 업데이트한 뒤 다시 시도해 주세요. 이전 메시지는 그대로 안전하게 남아 있어요.',
  groupsUnreachable:
    '이 그룹 대화를 열기 위해 이 연결의 게이트웨이에 연결하지 못했어요. 그곳에서 Hermes가 실행 중이고 연결되어 있는지 확인한 뒤 다시 시도해 주세요. 이전 메시지는 그대로 안전하게 남아 있어요.',
  earlierMessages: '이전 메시지(읽기 전용)예요. 이 Desktop에만 남으며 새 그룹으로 복사되지 않아요.',
  peerTargetSetup: '{connection}은(는) 아직 다른 컴퓨터의 그룹 대화에 봇을 참여시킬 수 없어요. {reason}',
  peerSetupUpdate: '그곳의 Hermes 버전이 너무 오래됐어요. 해당 컴퓨터에서 Hermes를 업데이트한 뒤 다시 확인해 주세요.',
  peerSetupApiServer:
    'API 서버가 꺼져 있어요. 해당 컴퓨터에서 API 서버(gateway.platforms.api_server)를 켜고 Hermes를 다시 시작한 뒤 다시 확인해 주세요.',
  peerSetupRunStorage:
    'API 서버가 실행 기록을 저장하지 못해 메시지가 중복 실행될 수 있어요. 해당 컴퓨터에서 Hermes가 데이터 폴더에 쓸 수 있는지 확인하고 Hermes를 다시 시작한 뒤 다시 확인해 주세요.',
  peerSetupRoomKey:
    '그곳의 Hermes가 그룹 대화 접근을 보호하는 키를 만들지 못했어요. 해당 컴퓨터에서 Hermes가 데이터 폴더에 쓸 수 있는지 확인하고 Hermes를 다시 시작한 뒤 다시 확인해 주세요.',
  peerSetupApprovals:
    '명령 승인이 꺼져 있거나 설정을 읽을 수 없어요. 해당 컴퓨터에서 승인 모드(approvals.mode)를 manual 또는 smart로 설정한 뒤 다시 확인해 주세요.',
  peerSetupAddress:
    '이 그룹 대화를 실행하는 컴퓨터가 연결할 수 있는 주소가 없어요. 해당 컴퓨터에 gateway.room_link_url을 설정하고 Hermes를 다시 시작한 뒤 다시 확인해 주세요.',
  peerSetupBackground:
    '그곳의 Hermes는 Desktop을 닫으면 함께 종료돼요. 해당 컴퓨터에서 게이트웨이를 독립 실행(hermes gateway run 또는 서비스로 설치)한 뒤 다시 확인해 주세요.',
  peerSetupGeneric:
    '그곳의 Hermes를 업데이트하고, 이 그룹 대화를 실행하는 컴퓨터가 연결할 수 있는 주소(gateway.room_link_url)와 함께 API 서버를 켠 뒤 승인 설정을 유지해 주세요.',
  peerJoinFailed: '{name}이(가) 참여하지 못했어요: {reason}',
  peerJoinUnconfirmed: '{name}이(가) 참여했는지 확인하지 못했어요. 해당 컴퓨터에 연결할 수 있을 때 그룹 대화를 확인해 주세요.',
  peerJoinUnreachable:
    '{name}이(가) 참여하지 못했어요. 이 그룹 대화를 실행하는 컴퓨터가 그 컴퓨터에 연결하지 못했어요. Desktop 없이도 거기서 해당 컴퓨터에 연결할 수 있는지 확인한 뒤 다시 시도해 주세요.',
  peerJoinChanged:
    '{name}은(는) 이 그룹 대화에 참여할 수 없어요. 그룹 대화를 만든 뒤 그 컴퓨터의 봇 설정이 바뀌었어요. 포함하려면 새 그룹 대화를 시작해 주세요.',
  readTimedOut:
    '게이트웨이가 제시간에 응답하지 않았어요. 봇의 컴퓨터를 기다리고 있을 수 있어요. 새로 고침을 눌러 다시 시도해 주세요.',
  disbandUnconfirmed:
    '그룹 대화가 종료됐는지 확인하지 못했어요. 봇의 컴퓨터가 절전 모드이거나 오프라인일 수 있어요. 다시 연결되면 시도해 주세요.',
  disbandKept: '그룹 대화가 그대로 유지됐어요. {reason}',
  disbandPeerUnreachable:
    '작업은 중지됐어요. 멤버의 컴퓨터가 응답하지 않아요. 그 컴퓨터를 다시 연결한 뒤 해체를 다시 시도해 주세요.',
  disbandStopPending:
    '이 그룹 대화의 모든 봇이 중지 확인을 마치지 않았어요. 모두 확인되면 해체를 다시 시도해 주세요. 대기 중인 차례는 그룹 대화에서 다시 시도하거나 버릴 수 있어요.',
  disbandMemberHomeUnknown:
    '그룹 대화가 아직 작업 중일 수 있지만, 봇 프로필 중 하나가 그룹 대화를 실행하는 컴퓨터 설정에 더 이상 없어요. 중지 확인을 받을 수 있도록 해당 프로필을 hosted_rooms.profiles에 다시 추가한 뒤 해체를 다시 시도해 주세요.',
  disbandInProgress: '해체를 마치지 못했어요. 잠시 기다린 뒤 그룹 대화를 확인하고 필요하면 해체를 다시 시도해 주세요.',
  disbandRevokeUnsupported:
    '작업은 중지됐어요. 한 멤버가 이 그룹 대화에 대한 접근 권한을 제거할 수 없어요. 그 멤버의 컴퓨터에서 Hermes를 업데이트한 뒤 해체를 다시 시도해 주세요.',
  disbandServiceRequired:
    '봇을 중지하고 접근 권한을 제거하려면 이 그룹 대화를 실행하는 컴퓨터에서 Hermes가 실행 중이어야 해요. 거기서 Hermes를 시작하거나 다시 연결한 뒤 해체를 다시 시도해 주세요.',
  peerStartWithoutRetry: '새 그룹 대화에서 이 봇들에 대해 다시 시도를 사용해 주세요.',
  peerStartWithoutKept:
    '새 그룹 대화를 만들었고 기존 그룹 대화는 유지됐어요. {reason} 준비되면 기존 그룹 대화를 해체해 주세요.',
  createdNotJoined:
    '그룹 대화를 만들었지만 {names}이(가) 아직 참여하지 않았어요. 그룹 대화에서 이유를 확인하고 다시 시도를 눌러 주세요.',
  peerNotJoinedBadge: '미참여',
  peerOfflineBadge: '오프라인',
  peerRejoinBadge: '접근 만료',
  peerNotJoined: '{name}이(가) 아직 이 그룹 대화에 참여하지 않았어요.',
  peerRejoin:
    '{name}의 이 그룹 대화 접근 권한이 만료됐어요. 다시 초대하려면 해당 컴퓨터에 연결된 Desktop에서 다시 시도를 눌러 주세요.',
  peerAway: '{name}의 컴퓨터에 연결하지 못했어요. 다음 메시지를 보낼 때 다시 시도해요.',
  peerRetryFailed:
    '{name}을(를) 다시 연결하지 못했어요. 해당 컴퓨터에서 Hermes가 실행 중인지 확인한 뒤 다시 시도해 주세요.',
  peerJoinConnect: '{name}이(가) 참여하지 않았어요. 실행 중인 컴퓨터에 연결한 뒤 다시 시도를 눌러 주세요.',
  peerStartWithout: '{name} 없이 새 그룹 대화 시작',
  peerStartWithoutConfirm:
    '나머지 봇으로 새 그룹 대화를 시작해요. 새 멤버가 모두 참여하고 기존 멤버 전원이 중지와 접근 권한 취소를 확인한 뒤에만 기존 그룹이 종료돼요. 둘 중 하나라도 실패하면 두 그룹 대화가 모두 유지돼요. 이전 메시지는 복사되지 않아요. 생성 후 이 작업을 다시 실행하면 또 다른 그룹 대화가 만들어져요.',
  deleteGroupChat: '그룹 대화 삭제…',
  moreActions: '추가 작업',
  noPurpose: '목적이나 공유 메모 추가'
}

export const KO_CROSS_GATEWAY: CrossGatewayGroupMessages = {
  gatewayPeer: (owner, local = false) =>
    `이 Desktop을 닫아도 ${local ? '이 기기' : owner}에서 실행돼요. 다른 컴퓨터의 봇에는 텍스트만 전송돼요.`,
  pickBots: max => `봇 2~${max}개를 선택해 주세요.`,
  gatewayMembership: '멤버 정보는 이 그룹 대화가 실행되는 컴퓨터에 함께 저장돼요.',
  checkingPeers: '이 그룹 대화에 참여하는 모든 컴퓨터가 준비됐는지 확인하는 중…',
  peerCheckFailed: (connection, local = false) =>
    `${local ? '이 기기' : connection}을(를) 확인하지 못했어요. 거기서 Hermes가 실행 중인지 확인한 뒤 다시 시도해 주세요.`,
  ownerUpdateRequired: place =>
    `${place}의 Hermes 버전이 너무 오래돼서 그룹 대화를 실행할 수 없어요. 그곳에서 Hermes를 업데이트한 뒤 다시 시도해 주세요.`,
  ownerCannotSeatPeers: place =>
    `${place}의 Hermes는 아직 다른 컴퓨터의 봇을 참여시킬 수 없어요. 그곳에서 Hermes를 업데이트하고 게이트웨이(hermes gateway run)를 실행한 뒤 다시 시도해 주세요.`,
  peerRouteMissing: '선택한 봇의 컴퓨터가 연결되어 있지 않아요. 다시 연결한 뒤 시도해 주세요.',
  peerGatewayChanged: place =>
    `${place}이(가) 이제 이 봇이 속한 것과 다른 Hermes 설치를 실행하고 있어요. 다시 연결한 뒤 시도해 주세요.`,
  groupsOffline: (connection, bot) =>
    `${connection}이(가) 오프라인이에요. ${bot}의 그룹을 변경하려면 다시 연결해 주세요.`,
  memberOffline: (connection, bot) =>
    `${connection}이(가) 오프라인이에요. ${bot}을(를) 제외하려면 다시 연결해 주세요.`,
  memberSaveFailed: (connection, bot) =>
    `멤버를 저장하지 못했어요: ${connection}이(가) ${bot}의 변경 사항을 적용하지 않았어요. 아무것도 변경되지 않았어요. 연결할 수 있을 때 다시 시도해 주세요.`,
  memberRollbackFailed: (connection, bot) =>
    `멤버를 저장하지 못했고, ${connection}의 ${bot}에 이미 적용된 변경 사항을 되돌리지 못했어요. ${connection}에 변경 사항이 남아 있을 수 있어요. 그룹 대화에는 ${connection}이(가) 마지막으로 보고한 상태가 표시돼요. 다시 연결해 멤버를 확인해 주세요.`,
  selectionElsewhere: connection =>
    `이 봇들은 모두 ${connection}에 있어요. 이 연결의 봇을 추가하거나, ${connection}(으)로 전환해 해당 봇들로 그룹을 시작해 주세요.`
}

export const KO_TEAMMATE_WAIT: TeammateWaitMessages = {
  title: '팀원 응답 대기 중',
  queued: '대기 중',
  claimed: '접수됨',
  working: '작업 중',
  waitingClarify: '사용자 응답 대기 중 — 질문에 답해 주세요',
  waitingApproval: '사용자 승인 대기 중 — 허용하거나 거부해 주세요',
  failed: reason => `실패: ${reason}`,
  reasons: {
    provider_auth_or_access: '모델 제공업체가 키를 거부했어요',
    provider_quota_limit: '제공업체 크레딧이 소진됐어요',
    provider_rate_limit: '제공업체 요청 속도 제한에 걸렸어요',
    provider_server_error: '제공업체에 연결할 수 없어요',
    missing_config: '설정된 모델이 없어요',
    model_unavailable: '모델을 사용할 수 없어요',
    context_overflow: '컨텍스트가 가득 찼어요',
    runtime_offline: '오프라인 상태예요',
    queued_expired: '요청을 가져가지 않았어요',
    delivery_timeout: '시간이 초과됐어요',
    agent_blocked: '차단된 상태예요',
    cancelled: '취소됐어요',
    unknown: '알 수 없는 오류'
  },
  unknownOutcome: '결과를 알 수 없음',
  open: '열기',
  dismiss: '닫기',
  neverResent:
    '여기 있는 요청은 절대 자동으로 다시 보내지 않아요. 결과를 알 수 없다면 팀원이 이미 실행했을 수 있으니, 다시 요청하기 전에 대화를 열어 확인해 주세요.',
  stale: '새로 고치지 못해 마지막으로 확인한 상태를 표시하고 있어요.'
}

export const KO_ROSTER_CHROME: RosterChromeMessages = {
  title: '봇',
  toastsOn: '활동 알림 켜짐 — 클릭해 끄기',
  toastsOff: '활동 알림 꺼짐 — 클릭해 켜기',
  newMenu: '새로 만들기…',
  filter: '목록 필터',
  filtersActive: count => `목록 필터, ${count}개 적용됨`,
  allGateways: '모든 게이트웨이',
  currentGateway: '현재 게이트웨이',
  hidden: '숨김'
}

export const KO_GROUP_CHAT: GroupChatMessages = {
  createAndJoin: '만들고 참여',
  deleting: '삭제 중…',
  deletedLabel: '삭제됨',
  hideHandle: '전체 핸들 숨기기',
  showHandle: '전체 핸들 표시',
  replyTo: name => `${name}에게 답장`,
  ownAnswerPlaceholder: '또는 직접 답변 입력…',
  answerPlaceholder: '답변 입력…',
  sending: '보내는 중…',
  answer: '답변',
  activityUnknown: '작업을 수행했어요',
  activityBot: '봇',
  activitySlotWait: '시작하지 못했어요 — 실행 중인 봇이 너무 많아요',
  activityUserQueued: '메시지를 보냈어요',
  activityUserStopped: '그룹 대화를 중지했어요 — 재개할 때까지 남은 차례는 대기해요',
  activityQueued: '메시지를 보냈어요',
  activityWorking: '작업 중…',
  activityReplied: '답장했어요',
  activityPassed: '건너뛰었어요',
  activityTimedOut: '응답 시간이 초과됐어요',
  activityFailed: '오류가 발생했어요',
  activityCancelled: '새 메시지로 차례가 중단됐어요',
  activitySettled: '차례를 마쳤어요',
  activityCapped: '라운드/메시지 한도에 도달해 멈췄어요',
  activityDelivered: '늦은 답장을 전달했어요',
  activityHeld: '일시 중지됨(사용자가 중지함) — @멘션하거나 resume을 입력해 재개해요',
  activityStopped: '그룹 대화를 중지했어요 — 재개할 때까지 남은 차례는 대기해요',
  sendRouteRequired: '이 그룹 대화로 보내려면 연결, 프로필, 그룹 대화 ID가 필요해요',
  savedMessagesUnreadable: '저장된 그룹 대화 메시지를 읽지 못했어요',
  savedMessageUnreadable: '저장된 그룹 대화 메시지 하나를 읽지 못했어요',
  sendNeedsUpdate: '이 그룹 대화로 보내려면 최신 Desktop이 필요해요. Hermes Desktop을 다시 시작해 주세요',
  attachmentTooLarge: name => `${name}: 파일이 너무 커요 (최대 15MB).`,
  attachmentFallback: '첨부 파일',
  pastedImage: '붙여 넣은 이미지',
  mentionBot: '이 그룹 대화의 봇',
  mentionEveryone: '그룹 대화의 모든 멤버',
  mentionUser: '나 — 그룹 대화가 사용자의 응답을 기다리고 있어요',
  createDesc: max =>
    `봇 2~${max}개를 선택해 주세요. 같은 컴퓨터의 멤버 정보는 각 봇 프로필을 통해 동기화되며, 다른 컴퓨터의 봇 멤버 정보는 이 그룹 대화에만 저장돼요.`,
  manageMembersDesc: (max, group) =>
    `“${group}”의 봇 2~${max}개를 선택해 주세요. 그룹 대화, 기록, 멤버 세션은 그대로 유지돼요.`,
  deleteDesc: group =>
    `“${group}”을(를) 참여 봇에서 제거하고 공유 그룹 대화 기록을 지워요. 봇과 개별 대화는 그대로 유지돼요.`,
  memberSizeError: max => `그룹 대화에는 봇 2~${max}개가 필요해요`,
  manageMembers: '멤버 관리',
  remoteMemberLocked: '다른 게이트웨이 · 이 그룹 대화에 유지돼요',
  memberNameConflict: '이 이름 또는 핸들은 이미 이 그룹 대화에서 사용 중이에요.',
  memberUnavailable: '더 이상 사용할 수 없어요. 저장하려면 선택을 해제하거나 돌아올 때까지 기다려 주세요.',
  memberEditBusy: '멤버를 편집하기 전에 현재 그룹 대화 작업을 끝내거나 중지해 주세요.',
  memberEditFailed: '그룹 대화 멤버를 저장하지 못했어요. 다시 시도해 주세요.',
  saveMembers: '멤버 저장',
  deleted: group => `그룹 “${group}”을(를) 삭제했어요`,
  globalCount: count => `전체 그룹 대화 ${count}개`,
  noBots: '이 그룹 대화에 봇이 없어요',
  noBotsMatch: query => `“${query}”에 맞는 봇이 없어요`,
  createBotFirst: '아직 봇이 없어요. 먼저 하나 만들어 주세요.',
  noSeatableBots: '아직 여기서 그룹 대화에 참여할 수 있는 봇이 없어요:',
  cannotJoinHere: '이 봇들은 여기서 그룹 대화에 참여할 수 없어요:',
  nonePicked: '아직 선택한 봇이 없어요',
  unseatableHere: '이 게이트웨이에서는 이 봇을 그룹 대화에 참여시키지 않아요 — 여기서 제공되지 않거나 종료 중이에요',
  startInComposer: () => '새 그룹 대화는 그룹 입력창에서 시작해요.',
  memberAdded: (bot, group) => `${bot}을(를) “${group}”에 추가했어요`,
  memberRemoved: (bot, group) => `${bot}을(를) “${group}”에서 제외했어요`,
  newGroup: '새 그룹…',
  namePlaceholder: '그룹 이름 (예: 리서치)',
  created: (group, count) => `봇 ${count}개로 “${group}”을(를) 만들었어요`,
  memberGroups: groups => `${groups} 참여 중`,
  createAction: '그룹 만들기',
  browserCommentsAdded: (count, group) =>
    `브라우저 댓글 ${count}개를 ${group}에 추가했어요. 보내기 전에 새 대화 묶음 초안을 확인해 주세요.`,
  memberCount: count => `봇 ${count}개`,
  allHeldStatus: count => (count === 1 ? '봇이 일시 중지됐어요' : `봇 ${count}개가 모두 일시 중지됐어요`),
  availableCount: (available, total) => `${total}개 중 ${available}개 사용 가능`,
  disbandDescPrefix: '그룹 ',
  disbandDescSuffix: count =>
    `의 봇 ${count}개를 그룹에서 분리하고 공유 대화 기록을 지워요. 봇 자체와 봇별 그룹 대화는 유지돼요.`,
  pinGroup: '맨 위에 고정',
  unpinGroup: '고정 해제',
  groupPinned: group => `${group}을(를) 맨 위에 고정했어요`,
  groupUnpinned: group => `${group} 고정을 해제했어요`
}
