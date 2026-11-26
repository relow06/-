import React, { useState, useEffect } from 'react';
import {
  useSimulationStore,
  ROYAL_TITLE_LADDER,
  ROYAL_FIEF_CATALOG,
  ROYAL_DAILY_ROUTINES,
  formatRoyalSeasonLabel,
} from '../store/simulationStore';
import { RoyalHeirFocus, SocialRank } from '../types';
import {
  Crown,
  X,
  Calendar,
  MapPin,
  Landmark,
  Users,
  ScrollText,
  Award,
  Heart,
  GraduationCap,
  ArrowUpRight,
  Home,
} from 'lucide-react';

export type RoyalLifeModalTab = 'routine' | 'court' | 'dynasty' | 'titles';

interface RoyalLifeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onGoToPalaceRoom?: () => void;
  initialTab?: RoyalLifeModalTab;
}

const COAT_EMOJI_OPTIONS = ['⚜️', '👑', '🐉', '🏯', '🦅', '🌺', '☸️', '💎'];
const HEIR_FOCUS_OPTIONS: RoyalHeirFocus[] = ['제왕학', '외교·어학', '군사·경호', '예술·교양'];

export const RoyalLifeModal: React.FC<RoyalLifeModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onGoToPalaceRoom,
  initialTab = 'routine',
}) => {
  const {
    currentUser,
    isDeveloper,
    users,
    royalProfiles,
    pendingRoyalEventByUser,
    houses,
    ensureRoyalProfile,
    updateRoyalClanInfo,
    performRoyalRoutine,
    advanceRoyalSeason,
    summonRoyalCourtEvent,
    resolveRoyalCourtEvent,
    upgradeRoyalFief,
    claimRoyalFief,
    setRoyalMarriagePartner,
    trainRoyalHeir,
    promoteRoyalTitle,
    submitRoyalPetition,
    approveRoyalPetition,
    updateUserSocialRank,
    switchUserById,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<RoyalLifeModalTab>(initialTab);
  const [clanBranchInput, setClanBranchInput] = useState('');
  const [coatEmojiInput, setCoatEmojiInput] = useState('⚜️');
  const [spouseNameInput, setSpouseNameInput] = useState('');
  const [spouseTitleInput, setSpouseTitleInput] = useState('황실 정궁 배필');
  const [heirNameInput, setHeirNameInput] = useState('');
  const [heirFocusInput, setHeirFocusInput] = useState<RoyalHeirFocus>('제왕학');
  const [petitionReasonInput, setPetitionReasonInput] = useState('');
  const [grantBonusInput, setGrantBonusInput] = useState<number>(10000000);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      const prof = royalProfiles?.[currentUser.id] || ensureRoyalProfile(currentUser.id);
      if (prof) {
        setClanBranchInput(prof.clanBranch);
        setCoatEmojiInput(prof.royalCoatEmoji);
        setSpouseNameInput(prof.marriagePartnerName || '');
        setSpouseTitleInput(prof.marriagePartnerTitle || '황실 정궁 배필');
        setHeirNameInput(prof.heirName || '세자 대현');
        setHeirFocusInput(prof.heirFocus || '제왕학');
      }
    }
  }, [isOpen, currentUser.id, initialTab]);

  if (!isOpen) return null;

  const effectiveRank: SocialRank = isDeveloper ? '황제' : currentUser.socialRank || '평민';
  const isRoyalOrEmperor = effectiveRank === '황족' || effectiveRank === '황제';
  const isEmperor = isDeveloper || effectiveRank === '황제';
  const profile = royalProfiles?.[currentUser.id];
  const pendingEvent = pendingRoyalEventByUser?.[currentUser.id] || null;
  const haengjugungHouse = houses.find((h) => h.id === 'house-deogyang-haengjugung');

  const safeProfile = profile || {
    userId: currentUser.id,
    royalTitle: isEmperor ? ('정1품 황태제·황태녀' as const) : ('준황족(공작후)' as const),
    clanBranch: '대발해 종친회',
    royalCoatEmoji: isEmperor ? '👑' : '⚜️',
    royalAge: 24,
    seasonIndex: 1,
    stats: {
      prestige: 50,
      grace: 50,
      diplomacy: 50,
      publicFavor: 50,
      palaceHarmony: 50,
      stress: 15,
    },
    fiefs: [],
    royalDutiesCompleted: 0,
    totalRoyalIncomeKRW: 0,
    petitionStatus: 'none' as const,
    lifeLogs: [],
    updatedAt: new Date().toISOString(),
  };

  const titleIndex = Math.max(
    0,
    ROYAL_TITLE_LADDER.findIndex((t) => t.rank === safeProfile.royalTitle)
  );
  const currentTitleMeta = ROYAL_TITLE_LADDER[titleIndex] || ROYAL_TITLE_LADDER[0];
  const nextTitleMeta =
    titleIndex < ROYAL_TITLE_LADDER.length - 1 ? ROYAL_TITLE_LADDER[titleIndex + 1] : null;

  const totalFiefYieldKRW = (safeProfile.fiefs || []).reduce(
    (sum, f) => sum + f.baseYieldKRW * f.level,
    0
  );
  const favorFactor = Math.max(0.75, 1 + (safeProfile.stats.publicFavor - 50) * 0.005);
  const estimatedSeasonIncomeKRW = Math.round(
    (currentTitleMeta.allowanceKRW + totalFiefYieldKRW) * favorFactor
  );
  const seasonLabel = formatRoyalSeasonLabel(safeProfile.seasonIndex);

  const royalExampleUser = users.find((u) => u.socialRank === '황족');
  const emperorUser = users.find((u) => u.role === 'developer' || u.socialRank === '황제');

  const statItems = [
    {
      label: '황실 위엄',
      value: safeProfile.stats.prestige,
      barColor: 'bg-amber-400',
      statusText: safeProfile.stats.prestige >= 75 ? '위엄 충만' : '보통',
    },
    {
      label: '품격·교양',
      value: safeProfile.stats.grace,
      barColor: 'bg-indigo-400',
      statusText: safeProfile.stats.grace >= 75 ? '고아함' : '수양 중',
    },
    {
      label: '정무·외교',
      value: safeProfile.stats.diplomacy,
      barColor: 'bg-cyan-400',
      statusText: safeProfile.stats.diplomacy >= 75 ? '유능함' : '안정',
    },
    {
      label: '백성 민심',
      value: safeProfile.stats.publicFavor,
      barColor: 'bg-emerald-400',
      statusText: safeProfile.stats.publicFavor >= 70 ? '칭송 높음' : '평온',
    },
    {
      label: '황실 화합',
      value: safeProfile.stats.palaceHarmony,
      barColor: 'bg-pink-400',
      statusText: safeProfile.stats.palaceHarmony >= 70 ? '화목함' : '안정',
    },
    {
      label: '정무 피로도',
      value: safeProfile.stats.stress,
      barColor: safeProfile.stats.stress >= 80 ? 'bg-rose-500' : 'bg-slate-400',
      statusText: safeProfile.stats.stress >= 80 ? '과로 주의' : '여유',
    },
  ];

  const handleRoutine = (routineId: string) => {
    const res = performRoyalRoutine(routineId);
    onSuccessNotice(res.message);
  };

  const handleAdvanceSeason = () => {
    const res = advanceRoyalSeason();
    onSuccessNotice(res.message);
  };

  const handleResolveEvent = (choiceId: string) => {
    const res = resolveRoyalCourtEvent(choiceId);
    onSuccessNotice(res.message);
  };

  const handlePetitionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = submitRoyalPetition(petitionReasonInput);
    onSuccessNotice(res.message);
    if (res.success) {
      setPetitionReasonInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-950 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-2xl shrink-0">
              {safeProfile.royalCoatEmoji || '⚜️'}
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-white truncate">
                대발해제국 황족 인생 시뮬레이션
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap mt-0.5">
                <span className="text-amber-300 font-semibold">{currentUser.nickname}</span>
                <span aria-hidden="true">·</span>
                <span>{isRoyalOrEmperor ? safeProfile.royalTitle : '평민 (황족 미책봉)'}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{seasonLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{safeProfile.royalAge}세</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {haengjugungHouse && onGoToPalaceRoom && isRoyalOrEmperor && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToPalaceRoom();
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-amber-300 transition-colors min-h-[40px] whitespace-nowrap"
              >
                <Home className="w-3.5 h-3.5" />
                <span>행주궁 내 방</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="황족 인생 시뮬레이션 닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-6 py-2.5 bg-slate-900/70 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('routine')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'routine'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>어전·황족 일과</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('court')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'court'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ScrollText className="w-3.5 h-3.5" />
            <span>궁정 사건·연대기{pendingEvent ? ' (안건 대기)' : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dynasty')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'dynasty'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            <span>봉토·가문·후계자</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('titles')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'titles'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>작위 승급·황제 대권</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Commoner Gate / Petition Notice */}
          {!isRoyalOrEmperor && (
            <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-amber-300">
                    현재 신분: 평민 — 황족 작위 서훈이 필요합니다
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    황족 인생 시뮬레이션의 어전 정무·봉토 경영·세비 정산은 황족 또는 황제 계급부터 시작할 수 있습니다.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {royalExampleUser && (
                    <button
                      type="button"
                      onClick={() => {
                        switchUserById(royalExampleUser.id);
                        onSuccessNotice(`⚜️ 황족 계정 [${royalExampleUser.nickname}]으로 전환했습니다.`);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      황족 계정으로 체험 ({royalExampleUser.nickname})
                    </button>
                  )}
                  {emperorUser && (
                    <button
                      type="button"
                      onClick={() => {
                        switchUserById(emperorUser.id);
                        onSuccessNotice(`👑 황제 계정 [${emperorUser.nickname}]으로 전환했습니다.`);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold text-xs min-h-[40px]"
                    >
                      황제 계정 전환
                    </button>
                  )}
                </div>
              </div>

              <form onSubmit={handlePetitionSubmit} className="pt-3 border-t border-slate-800 space-y-2.5">
                <label className="block text-xs font-bold text-slate-200">
                  황제 폐하께 황족 서훈 청원 올리기
                  {safeProfile.petitionStatus === 'pending' && (
                    <span className="ml-2 text-amber-300">(현재 심사 대기 중)</span>
                  )}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={petitionReasonInput}
                    onChange={(e) => setPetitionReasonInput(e.target.value)}
                    placeholder="예: 일산과 덕양 발전에 공헌하였으니 행주궁 황족 작위를 청원합니다."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs whitespace-nowrap min-h-[40px]"
                  >
                    황족 서훈 청원서 상소
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Royal Status Telemetry Grid (6 Stats + Financial Summary) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
                  <span>{safeProfile.clanBranch}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    정무 수행 {safeProfile.royalDutiesCompleted}회
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    보유 봉토 {safeProfile.fiefs.length}곳
                  </span>
                </div>
                <div className="text-sm sm:text-base font-black text-white flex items-center gap-2 flex-wrap">
                  <span>{currentTitleMeta.rank}</span>
                  <span className="text-xs font-normal text-slate-400">
                    ({currentTitleMeta.privilegeSummary})
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div className="text-[11px] text-slate-400">
                  {isEmperor ? '황제 국고 (무제한)' : '개인 자산 · 예상 분기 수입'}
                </div>
                <div className="text-sm sm:text-base font-mono font-black text-amber-300 tabular-nums">
                  {isEmperor ? '∞ 원' : `${currentUser.balance.toLocaleString()}원`}
                  <span className="text-xs text-emerald-400 ml-2">
                    (+{estimatedSeasonIncomeKRW.toLocaleString()}원/분기)
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {statItems.map((s) => (
                <div key={s.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300 font-semibold">{s.label}</span>
                    <span className="font-mono font-bold text-white tabular-nums">{s.value}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${s.barColor}`}
                      style={{ width: `${Math.min(100, Math.max(0, s.value))}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400">{s.statusText}</div>
                </div>
              ))}
            </div>
          </div>

          {/* TAB 1: Court & Royal Daily Routine */}
          {activeTab === 'routine' && (
            <div className="space-y-5">
              {/* Seasonal Settlement Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Crown className="w-4 h-4 text-amber-400" />
                    <span>{seasonLabel} 분기 결산 및 다음 계절 진행</span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    분기 결산 시 작위 기본 세비({currentTitleMeta.allowanceKRW.toLocaleString()}원)와 영지 {safeProfile.fiefs.length}곳 세수가 입금되고, 새로운 궁정 안건이 도착합니다. (4분기마다 연령 +1세)
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!isRoyalOrEmperor}
                  onClick={handleAdvanceSeason}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[42px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>다음 분기 진행 (+{estimatedSeasonIncomeKRW.toLocaleString()}원)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Pending Event Alert Banner inside Routine Tab */}
              {pendingEvent && isRoyalOrEmperor && (
                <div className="p-4 rounded-2xl bg-slate-900 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-bold text-cyan-300">
                      도착한 어전 상소 · {pendingEvent.category}
                    </div>
                    <div className="text-sm font-bold text-white">{pendingEvent.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('court')}
                    className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[38px]"
                  >
                    상소 결단하러 가기
                  </button>
                </div>
              )}

              {/* Daily Routines Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <h3 className="font-bold text-slate-200">황족 일과 수행 (6대 어전·사교·수양 일정)</h3>
                  <span className="text-slate-400">
                    피로도 92 이상 시 다도 명상으로 먼저 휴식하세요
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {ROYAL_DAILY_ROUTINES.map((routine) => {
                    const isCost = routine.balanceDeltaKRW < 0;
                    const costAbs = Math.abs(routine.balanceDeltaKRW);
                    const canAfford = isEmperor || !isCost || currentUser.balance >= costAbs;
                    const stressBlocked = safeProfile.stats.stress >= 92 && routine.stressDelta > 0;

                    return (
                      <div
                        key={routine.id}
                        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-white flex items-center gap-2">
                              <span>{routine.icon}</span>
                              <span>{routine.title}</span>
                            </h4>
                            <span
                              className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                                routine.balanceDeltaKRW > 0
                                  ? 'text-emerald-400'
                                  : routine.balanceDeltaKRW < 0
                                  ? 'text-amber-300'
                                  : 'text-slate-400'
                              }`}
                            >
                              {isEmperor && routine.balanceDeltaKRW < 0
                                ? '국고 지원'
                                : routine.balanceDeltaKRW > 0
                                ? `+${routine.balanceDeltaKRW.toLocaleString()}원`
                                : routine.balanceDeltaKRW < 0
                                ? `-${costAbs.toLocaleString()}원`
                                : '비용 없음'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">{routine.summary}</p>
                          <div className="text-[11px] font-medium text-cyan-300">
                            {routine.subtitle}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!isRoyalOrEmperor || !canAfford || stressBlocked}
                          onClick={() => handleRoutine(routine.id)}
                          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 disabled:hover:bg-slate-800 disabled:hover:text-slate-300 text-white font-bold text-xs transition-colors min-h-[40px]"
                        >
                          {!isRoyalOrEmperor
                            ? '황족 책봉 후 수행 가능'
                            : stressBlocked
                            ? '피로도 과다 (휴식 필요)'
                            : !canAfford
                            ? '예산 부족'
                            : '일정 실행하기'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Royal Court Events & Chronicle */}
          {activeTab === 'court' && (
            <div className="space-y-6">
              {/* Active Dilemma */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-white">어전 궁정 안건 및 결단</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      황실 정무·민생·외교 사안에 대한 선택에 따라 평판, 재산, 황실 뉴스가 달라집니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!isRoyalOrEmperor}
                    onClick={() => {
                      const res = summonRoyalCourtEvent();
                      onSuccessNotice(res.message);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-amber-300 font-bold text-xs whitespace-nowrap min-h-[40px]"
                  >
                    새 궁정 상소 소집
                  </button>
                </div>

                {pendingEvent ? (
                  <div className="pt-3 border-t border-slate-800 space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-xs text-amber-300 font-semibold flex items-center gap-2">
                        <span>{pendingEvent.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>청원자: {pendingEvent.proposer}</span>
                      </div>
                      <h4 className="text-base font-black text-white">{pendingEvent.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {pendingEvent.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {pendingEvent.choices.map((choice) => {
                        const needMoney = choice.balanceDeltaKRW < 0 ? Math.abs(choice.balanceDeltaKRW) : 0;
                        const canPay = isEmperor || currentUser.balance >= needMoney;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            disabled={!isRoyalOrEmperor || !canPay}
                            onClick={() => handleResolveEvent(choice.id)}
                            className="p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 disabled:opacity-45 text-left transition-colors space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-sm font-black text-amber-300">
                                {choice.label}
                              </span>
                              <span className="text-xs font-mono tabular-nums text-slate-300 shrink-0">
                                {choice.balanceDeltaKRW === 0
                                  ? '0원'
                                  : choice.balanceDeltaKRW > 0
                                  ? `+${choice.balanceDeltaKRW.toLocaleString()}원`
                                  : `-${needMoney.toLocaleString()}원`}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">{choice.summary}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-slate-400 border-t border-slate-800">
                    현재 처리 대기 중인 궁정 상소가 없습니다. 위 &quot;새 궁정 상소 소집&quot; 버튼이나 다음 분기 결산으로 새 안건을 받아보세요.
                  </div>
                )}
              </div>

              {/* Chronicle History */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-200">
                  황실 개인 연대기 ({safeProfile.lifeLogs.length}건)
                </h3>
                {safeProfile.lifeLogs.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
                    아직 기록된 황실 활동 연대기가 없습니다.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {safeProfile.lifeLogs.slice(0, 15).map((log) => (
                      <div
                        key={log.id}
                        className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-[11px] text-slate-400 flex items-center gap-2">
                            <span className="font-mono tabular-nums text-amber-300">
                              {log.seasonLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{log.category}</span>
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white">{log.title}</div>
                          <p className="text-xs text-slate-400">{log.summary}</p>
                        </div>
                        {typeof log.amountKRW === 'number' && log.amountKRW !== 0 && (
                          <span
                            className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                              log.amountKRW > 0 ? 'text-emerald-400' : 'text-rose-300'
                            }`}
                          >
                            {log.amountKRW > 0
                              ? `+${log.amountKRW.toLocaleString()}원`
                              : `${log.amountKRW.toLocaleString()}원`}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Fiefs, Clan & Heir */}
          {activeTab === 'dynasty' && (
            <div className="space-y-6">
              {/* Clan Branch & Coat Settings */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-sm font-black text-white">황실 종친 파계 및 문장 설정</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={clanBranchInput}
                    onChange={(e) => setClanBranchInput(e.target.value)}
                    placeholder="종친 가문명 (예: 대발해 대씨 종친회 · 행주궁 별원)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {COAT_EMOJI_OPTIONS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setCoatEmojiInput(em)}
                        className={`w-9 h-9 rounded-lg border text-base flex items-center justify-center transition-colors ${
                          coatEmojiInput === em
                            ? 'bg-amber-400/20 border-amber-400'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = updateRoyalClanInfo(clanBranchInput, coatEmojiInput);
                      onSuccessNotice(res.message);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs whitespace-nowrap min-h-[40px]"
                  >
                    저장
                  </button>
                </div>
              </div>

              {/* Fiefs / Estates */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>황실 봉토(영지) 경영 · 분기 세수 합계 {totalFiefYieldKRW.toLocaleString()}원</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {ROYAL_FIEF_CATALOG.map((template) => {
                    const owned = safeProfile.fiefs.find((f) => f.id === template.id);
                    const reqIdx = ROYAL_TITLE_LADDER.findIndex((t) => t.rank === template.requiredTitle);
                    const unlocked = isEmperor || titleIndex >= reqIdx;
                    const upgradeCost = owned ? Math.round(owned.upgradeCostKRW * owned.level) : 0;
                    const claimCost = Math.round(template.upgradeCostKRW * 0.8);

                    return (
                      <div
                        key={template.id}
                        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                                <span>{template.district}</span>
                                <span aria-hidden="true">·</span>
                                <span>요구 작위: {template.requiredTitle}</span>
                              </div>
                              <h4 className="text-sm font-bold text-white mt-0.5">{template.name}</h4>
                            </div>
                            <span className="text-xs font-mono font-bold text-amber-300 tabular-nums shrink-0">
                              {owned ? `Lv.${owned.level} / 5` : '미보유'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">{template.description}</p>
                          <div className="text-xs font-mono text-emerald-400 tabular-nums">
                            예상 분기 세수:{' '}
                            {owned
                              ? (owned.baseYieldKRW * owned.level).toLocaleString()
                              : template.baseYieldKRW.toLocaleString()}
                            원
                          </div>
                        </div>

                        {owned ? (
                          <button
                            type="button"
                            disabled={!isRoyalOrEmperor || owned.level >= 5}
                            onClick={() => {
                              const res = upgradeRoyalFief(owned.id);
                              onSuccessNotice(res.message);
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[40px] transition-colors"
                          >
                            {owned.level >= 5
                              ? '최고 번영 등급 (Lv.5)'
                              : isEmperor
                              ? `Lv.${owned.level + 1} 영지 증축 (국고 지원)`
                              : `Lv.${owned.level + 1} 영지 증축 (-${upgradeCost.toLocaleString()}원)`}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!isRoyalOrEmperor || !unlocked}
                            onClick={() => {
                              const res = claimRoyalFief(template.id);
                              onSuccessNotice(res.message);
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-amber-500/20 hover:bg-amber-400 hover:text-slate-950 border border-amber-500/40 disabled:opacity-40 text-amber-200 font-bold text-xs min-h-[40px] transition-colors"
                          >
                            {!unlocked
                              ? `${template.requiredTitle} 승급 시 개방`
                              : isEmperor
                              ? '황실 봉토 수여 (무료)'
                              : `황실 봉토 수여 받기 (-${claimCost.toLocaleString()}원)`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Marriage & Heir Raising */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Marriage */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-400" />
                    <span>황실 가례 (혼인·배필 등록)</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    현재 배필:{' '}
                    <strong className="text-pink-300">
                      {safeProfile.marriagePartnerName
                        ? `${safeProfile.marriagePartnerTitle || '황실 배필'} ${safeProfile.marriagePartnerName}`
                        : '미혼 (등록 시 황실 화합 +10, 품격 +6)'}
                    </strong>
                  </p>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={spouseNameInput}
                      onChange={(e) => setSpouseNameInput(e.target.value)}
                      placeholder="배필 이름"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={spouseTitleInput}
                      onChange={(e) => setSpouseTitleInput(e.target.value)}
                      placeholder="작위 호칭 (예: 정궁 황후 / 부마도위)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <button
                      type="button"
                      disabled={!isRoyalOrEmperor}
                      onClick={() => {
                        const res = setRoyalMarriagePartner(spouseNameInput, spouseTitleInput);
                        onSuccessNotice(res.message);
                      }}
                      className="w-full py-2.5 rounded-xl bg-pink-500 hover:bg-pink-400 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      황실 혼인 기록 저장
                    </button>
                  </div>
                </div>

                {/* Heir Raising */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-cyan-400" />
                    <span>후계자(세자·세녀) 육성</span>
                  </h3>
                  <div className="text-xs text-slate-300 flex items-center justify-between">
                    <span>
                      후계자: <strong className="text-cyan-300">{safeProfile.heirName || '미책봉'}</strong>
                      {safeProfile.heirAge ? ` (${safeProfile.heirAge}세)` : ''}
                    </span>
                    <span className="font-mono tabular-nums text-amber-300">
                      역량 {safeProfile.heirCompetence || 0}/100
                    </span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={heirNameInput}
                      onChange={(e) => setHeirNameInput(e.target.value)}
                      placeholder="후계자 이름 (예: 세자 대현)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <div className="grid grid-cols-2 gap-1.5">
                      {HEIR_FOCUS_OPTIONS.map((focus) => (
                        <button
                          key={focus}
                          type="button"
                          onClick={() => setHeirFocusInput(focus)}
                          className={`py-1.5 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                            heirFocusInput === focus
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {focus}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={!isRoyalOrEmperor}
                      onClick={() => {
                        const res = trainRoyalHeir(heirNameInput, heirFocusInput);
                        onSuccessNotice(res.message);
                      }}
                      className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      {isEmperor ? '후계자 궁중 수업 (국고 지원)' : '후계자 궁중 수업 (-1,200,000원)'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Title Ladder & Emperor Controls */}
          {activeTab === 'titles' && (
            <div className="space-y-6">
              {/* Title Ladder */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-white">황실 작위 품계 승급표 (5단계)</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      황실 위엄·품격·외교·민심 조건을 달성하면 상위 작위로 승급하여 세비와 봉토 슬롯이 확대됩니다.
                    </p>
                  </div>
                  {nextTitleMeta && (
                    <button
                      type="button"
                      disabled={!isRoyalOrEmperor}
                      onClick={() => {
                        const res = promoteRoyalTitle();
                        onSuccessNotice(res.message);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      [{nextTitleMeta.rank}] 승급 신청
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {ROYAL_TITLE_LADDER.map((tier, idx) => {
                    const isCurrent = tier.rank === safeProfile.royalTitle;
                    const isPassed = idx < titleIndex;
                    return (
                      <div
                        key={tier.rank}
                        className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                          isCurrent
                            ? 'bg-amber-950/30 border-amber-400/70'
                            : isPassed
                            ? 'bg-slate-950/80 border-emerald-500/30'
                            : 'bg-slate-950/60 border-slate-800'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs sm:text-sm font-black text-white flex items-center gap-2">
                            <span>{tier.rank}</span>
                            {isCurrent && (
                              <span className="text-[11px] font-bold text-amber-300">· 현재 작위</span>
                            )}
                            {isPassed && (
                              <span className="text-[11px] font-bold text-emerald-400">· 달성</span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400">{tier.privilegeSummary}</div>
                        </div>

                        <div className="text-[11px] font-mono tabular-nums text-slate-300 shrink-0">
                          위엄 {tier.minPrestige} · 품격 {tier.minGrace} · 외교 {tier.minDiplomacy} · 민심 {tier.minPublicFavor}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Emperor Peerage & Petition Approval Panel */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-amber-300 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>황제 대권 · 시민 황족 책봉 및 청원 심사</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isEmperor
                        ? '황제 권한으로 평민 시민을 황족으로 전격 책봉하고 정착 하사금을 수여할 수 있습니다.'
                        : '황제(대발해) 계정으로 접속 시 시민 황족 책봉 및 청원 승인을 집행할 수 있습니다.'}
                    </p>
                  </div>

                  {isEmperor && (
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-slate-300">책봉 하사금:</span>
                      <input
                        type="number"
                        step={1000000}
                        min={0}
                        value={grantBonusInput}
                        onChange={(e) => setGrantBonusInput(Math.max(0, Number(e.target.value) || 0))}
                        className="w-32 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-amber-300 tabular-nums"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {users
                    .filter((u) => u.role !== 'developer')
                    .map((u) => {
                      const uProf = royalProfiles?.[u.id];
                      const isRoyal = u.socialRank === '황족';
                      const isPending = uProf?.petitionStatus === 'pending';

                      return (
                        <div
                          key={u.id}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="space-y-0.5">
                            <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                              <span>{u.nickname}</span>
                              <span className="text-xs font-normal text-amber-300">
                                {isRoyal
                                  ? `황족 (${uProf?.royalTitle || '정3품 군·현주'})`
                                  : '평민'}
                              </span>
                              {isPending && (
                                <span className="text-[11px] font-bold text-cyan-300">
                                  · 황족 청원 상소 중
                                </span>
                              )}
                            </div>
                            {uProf?.petitionReason && isPending && (
                              <p className="text-[11px] text-slate-400">
                                청원 사유: &quot;{uProf.petitionReason}&quot;
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                switchUserById(u.id);
                                onSuccessNotice(`[${u.nickname}] 계정으로 전환했습니다.`);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold min-h-[34px]"
                            >
                              이 시민으로 전환
                            </button>

                            {isEmperor &&
                              (isRoyal ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const res = updateUserSocialRank(u.id, '평민');
                                    onSuccessNotice(res.message);
                                  }}
                                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold min-h-[34px]"
                                >
                                  평민 조정
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const res = approveRoyalPetition(u.id, grantBonusInput);
                                    onSuccessNotice(res.message);
                                  }}
                                  className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black min-h-[34px]"
                                >
                                  {isPending ? '청원 승인 · 황족 책봉' : '황족 책봉'}
                                </button>
                              ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
