import React, { useEffect, useState } from 'react';
import {
  useSimulationStore,
  COMMONER_TIER_LADDER,
  COMMONER_TRADE_CATALOG,
  COMMONER_EASTERN_ROUTINES,
  COMMONER_EXAM_QUESTIONS,
  formatCommonerSolarTermLabel,
} from '../store/simulationStore';
import { CommonerChildFocus, SocialRank } from '../types';
import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  Crown,
  GraduationCap,
  Heart,
  Home,
  ScrollText,
  Sparkles,
  Store,
  Users,
  X,
  ArrowUpRight,
} from 'lucide-react';

export type CommonerLifeModalTab = 'routine' | 'folk' | 'trade' | 'ladder';

interface CommonerLifeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onOpenRoyalLife?: () => void;
  onGoToMyHome?: () => void;
  initialTab?: CommonerLifeModalTab;
}

const CREST_EMOJI_OPTIONS = ['🌾', '🏮', '🏺', '📜', '🎍', '🪷', '🐢', '⛰️'];
const CHILD_FOCUS_OPTIONS: CommonerChildFocus[] = [
  '문과 서당',
  '무과 궁술',
  '상업 산학',
  '의술·본초',
];

export const CommonerLifeModal: React.FC<CommonerLifeModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onOpenRoyalLife,
  onGoToMyHome,
  initialTab = 'routine',
}) => {
  const {
    currentUser,
    isDeveloper,
    users,
    commonerProfiles,
    pendingCommonerEventByUser,
    royalProfiles,
    ensureCommonerProfile,
    updateCommonerHometown,
    performCommonerRoutine,
    advanceCommonerSolarSeason,
    summonCommonerFolkEvent,
    resolveCommonerFolkEvent,
    acquireCommonerHolding,
    upgradeCommonerHolding,
    setCommonerMarriage,
    educateCommonerChild,
    promoteCommonerTier,
    takeCommonerCivilExam,
    submitRoyalPetition,
    switchUserById,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<CommonerLifeModalTab>(initialTab);
  const [hometownInput, setHometownInput] = useState('일산 밤가시골');
  const [crestEmojiInput, setCrestEmojiInput] = useState('🌾');
  const [spouseNameInput, setSpouseNameInput] = useState('');
  const [spouseRoleInput, setSpouseRoleInput] = useState('고을 현처·낭군');
  const [childNameInput, setChildNameInput] = useState('서연');
  const [childFocusInput, setChildFocusInput] = useState<CommonerChildFocus>('문과 서당');
  const [examIndex, setExamIndex] = useState(0);
  const [examFeedback, setExamFeedback] = useState<{ passed: boolean; text: string } | null>(null);
  const [petitionReasonInput, setPetitionReasonInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setExamFeedback(null);
      const prof = commonerProfiles?.[currentUser.id] || ensureCommonerProfile(currentUser.id);
      if (prof) {
        setHometownInput(prof.hometownName || '일산 밤가시골');
        setCrestEmojiInput(prof.familyCrestEmoji || '🌾');
        setSpouseNameInput(prof.spouseName || '');
        setSpouseRoleInput(prof.spouseRoleLabel || '고을 현처·낭군');
        setChildNameInput(prof.childName || '서연');
        setChildFocusInput(prof.childFocus || '문과 서당');
      }
    }
  }, [isOpen, currentUser.id, initialTab]);

  if (!isOpen) return null;

  const effectiveRank: SocialRank = isDeveloper ? '황제' : currentUser.socialRank || '평민';
  const isEmperor = isDeveloper || effectiveRank === '황제';
  const isCommoner = effectiveRank === '평민';
  const profile = commonerProfiles?.[currentUser.id];
  const pendingEvent = pendingCommonerEventByUser?.[currentUser.id] || null;
  const royalProfile = royalProfiles?.[currentUser.id];

  const safeProfile = profile || {
    userId: currentUser.id,
    commonerTier: '유랑민(초야 백성)' as const,
    hometownName: '일산 밤가시골',
    familyCrestEmoji: '🌾',
    age: 20,
    seasonIndex: 1,
    stats: {
      diligence: 26,
      craft: 24,
      literacy: 20,
      neighborBond: 25,
      karma: 22,
      fatigue: 12,
    },
    holdings: [],
    workDaysCompleted: 0,
    totalEarnedKRW: 0,
    passedExamCount: 0,
    lifeLogs: [],
    updatedAt: new Date().toISOString(),
  };

  const tierIndex = Math.max(
    0,
    COMMONER_TIER_LADDER.findIndex((t) => t.rank === safeProfile.commonerTier)
  );
  const currentTierMeta = COMMONER_TIER_LADDER[tierIndex] || COMMONER_TIER_LADDER[0];
  const nextTierMeta =
    tierIndex < COMMONER_TIER_LADDER.length - 1 ? COMMONER_TIER_LADDER[tierIndex + 1] : null;

  const holdingsIncomeKRW = (safeProfile.holdings || []).reduce(
    (sum, h) => sum + h.baseYieldKRW * h.level,
    0
  );
  const neighborBonusFactor = Math.max(0.85, 1 + (safeProfile.stats.neighborBond - 40) * 0.004);
  const estimatedTermIncomeKRW = Math.round(
    (currentTierMeta.seasonalStipendKRW + holdingsIncomeKRW) * neighborBonusFactor
  );
  const solarTermLabel = formatCommonerSolarTermLabel(safeProfile.seasonIndex);

  const sampleCommoners = users.filter((u) => u.socialRank === '평민').slice(0, 3);
  const currentQuestion = COMMONER_EXAM_QUESTIONS[examIndex % COMMONER_EXAM_QUESTIONS.length];

  const statItems = [
    {
      label: '근면·성실',
      value: safeProfile.stats.diligence,
      barColor: 'bg-amber-400',
      statusText: safeProfile.stats.diligence >= 70 ? '부지런함' : '정진 중',
    },
    {
      label: '생업·기예',
      value: safeProfile.stats.craft,
      barColor: 'bg-emerald-400',
      statusText: safeProfile.stats.craft >= 70 ? '명장 솜씨' : '연마 중',
    },
    {
      label: '학식·교양',
      value: safeProfile.stats.literacy,
      barColor: 'bg-cyan-400',
      statusText: safeProfile.stats.literacy >= 60 ? '과거 급제권' : '수학 중',
    },
    {
      label: '이웃 인심',
      value: safeProfile.stats.neighborBond,
      barColor: 'bg-teal-400',
      statusText: safeProfile.stats.neighborBond >= 70 ? '신망 두터움' : '화합 중',
    },
    {
      label: '덕행·공덕',
      value: safeProfile.stats.karma,
      barColor: 'bg-indigo-400',
      statusText: safeProfile.stats.karma >= 70 ? '음덕 높음' : '선행 중',
    },
    {
      label: '노고·피로도',
      value: safeProfile.stats.fatigue,
      barColor: safeProfile.stats.fatigue >= 80 ? 'bg-rose-500' : 'bg-slate-400',
      statusText: safeProfile.stats.fatigue >= 80 ? '노고 주의' : '안정',
    },
  ];

  const handleRoutine = (routineId: string) => {
    const res = performCommonerRoutine(routineId);
    onSuccessNotice(res.message);
  };

  const handleAdvanceSolarTerm = () => {
    const res = advanceCommonerSolarSeason();
    onSuccessNotice(res.message);
  };

  const handleResolveEvent = (choiceId: string) => {
    const res = resolveCommonerFolkEvent(choiceId);
    onSuccessNotice(res.message);
  };

  const handleAnswerExam = (selectedIdx: number) => {
    const res = takeCommonerCivilExam(currentQuestion.id, selectedIdx);
    onSuccessNotice(res.message);
    if (res.success) {
      setExamFeedback({ passed: res.passed, text: res.message });
    }
  };

  const handlePetitionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultReason = `${safeProfile.hometownName}에서 ${safeProfile.commonerTier} 품계와 덕행(${safeProfile.stats.karma})을 쌓아 황실 공신 서훈을 청원합니다.`;
    const res = submitRoyalPetition(petitionReasonInput.trim() || defaultReason);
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
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-2xl shrink-0">
              {safeProfile.familyCrestEmoji || '🌾'}
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-white truncate">
                대발해 동양식 평민 인생 시뮬레이션
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap mt-0.5">
                <span className="text-emerald-300 font-semibold">{currentUser.nickname}</span>
                <span aria-hidden="true">·</span>
                <span>{safeProfile.hometownName}</span>
                <span aria-hidden="true">·</span>
                <span className="text-amber-300 font-semibold">{safeProfile.commonerTier}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{solarTermLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{safeProfile.age}세</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onGoToMyHome && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMyHome();
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-300 transition-colors min-h-[40px] whitespace-nowrap"
              >
                <Home className="w-3.5 h-3.5" />
                <span>내 집 방</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="평민 인생 시뮬레이션 닫기"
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
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>고을 일과·절기</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('folk')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'folk'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ScrollText className="w-3.5 h-3.5" />
            <span>저잣사건·과거시험{pendingEvent ? ' (소식 도착)' : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('trade')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'trade'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>가업·가계·서당</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ladder')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
              activeTab === 'ladder'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>신분 사다리·황족 천거</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Quick Account Switcher Notice when playing as Emperor/Royal */}
          {!isCommoner && sampleCommoners.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-black text-emerald-300">
                  현재 신분: {effectiveRank} (미행 체험 중)
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  현재 계정으로도 평민 동양식 일상을 직접 체험하실 수 있으며, 아래 평민 시민 계정으로 전환해 생계·자금 흐름을 그대로 플레이할 수도 있습니다.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                {sampleCommoners.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      switchUserById(u.id);
                      onSuccessNotice(`🌾 평민 시민 [${u.nickname}] 계정으로 미행 전환했습니다.`);
                    }}
                    className="px-3 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs min-h-[38px]"
                  >
                    {u.nickname} 전환
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 6-Stat Telemetry Grid + Solar Term Summary */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
                  <span>{safeProfile.hometownName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    노역·일과 {safeProfile.workDaysCompleted}회
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    보유 가업 {safeProfile.holdings.length}곳
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    과거 급제 {safeProfile.passedExamCount}회
                  </span>
                </div>
                <div className="text-sm sm:text-base font-black text-white flex items-center gap-2 flex-wrap">
                  <span>{currentTierMeta.rank}</span>
                  <span className="text-xs font-normal text-slate-400">
                    ({currentTierMeta.perkSummary})
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div className="text-[11px] text-slate-400">
                  {isEmperor ? '보유 자산 (황제 국고) · 예상 절기 수익' : '보유 자산 · 예상 절기 수익'}
                </div>
                <div className="text-sm sm:text-base font-mono font-black text-amber-300 tabular-nums">
                  {isEmperor ? '∞ 원' : `${currentUser.balance.toLocaleString()}원`}
                  <span className="text-xs text-emerald-400 ml-2">
                    (+{estimatedTermIncomeKRW.toLocaleString()}원/절기)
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

          {/* TAB 1: Solar Term Settlement & Daily Routines */}
          {activeTab === 'routine' && (
            <div className="space-y-5">
              {/* Seasonal Settlement Bar */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-emerald-400" />
                    <span>{solarTermLabel} 절기 결산 및 다음 절기 진행</span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    절기 결산 시 품계 기본 수확({currentTierMeta.seasonalStipendKRW.toLocaleString()}원)과 보유 가업 {safeProfile.holdings.length}곳 수익이 정산되며 새 저잣 소식이 전해집니다. (4절기마다 +1세)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAdvanceSolarTerm}
                  className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[42px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>다음 절기 진행 (+{estimatedTermIncomeKRW.toLocaleString()}원)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Pending Event Banner inside Routine Tab */}
              {pendingEvent && (
                <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-bold text-amber-300">
                      전해진 저잣 소식 · {pendingEvent.category}
                    </div>
                    <div className="text-sm font-bold text-white">{pendingEvent.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('folk')}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[38px]"
                  >
                    소식 확인 및 처신하기
                  </button>
                </div>
              )}

              {/* 6 Eastern Daily Routines */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                  <h3 className="font-bold text-slate-200">
                    고을 하루 일과 수행 (농사·공예·보부상·서당·주막·품앗이)
                  </h3>
                  <span className="text-slate-400">
                    노고(피로도) 90 이상 시 주막 국밥·찻집 휴식으로 기력을 회복하세요
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {COMMONER_EASTERN_ROUTINES.map((routine) => {
                    const isCost = routine.balanceDeltaKRW < 0;
                    const costAbs = Math.abs(routine.balanceDeltaKRW);
                    const canAfford = isEmperor || !isCost || currentUser.balance >= costAbs;
                    const fatigueBlocked =
                      safeProfile.stats.fatigue >= 90 && routine.fatigueDelta > 0;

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
                                ? '면제'
                                : routine.balanceDeltaKRW > 0
                                ? `+${routine.balanceDeltaKRW.toLocaleString()}원`
                                : `-${costAbs.toLocaleString()}원`}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">{routine.summary}</p>
                          <div className="text-[11px] font-medium text-emerald-300">
                            {routine.subtitle}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!canAfford || fatigueBlocked}
                          onClick={() => handleRoutine(routine.id)}
                          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-emerald-400 hover:text-slate-950 disabled:opacity-45 disabled:hover:bg-slate-800 disabled:hover:text-slate-300 text-white font-bold text-xs transition-colors min-h-[40px]"
                        >
                          {fatigueBlocked
                            ? '노고 과다 (주막 휴식 필요)'
                            : !canAfford
                            ? '자금 부족'
                            : '고을 일과 행하기'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Folk Events, Civil Exam & Chronicle */}
          {activeTab === 'folk' && (
            <div className="space-y-6">
              {/* Active Folk Dilemma */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <h3 className="text-sm font-black text-white">저잣거리 인심 및 고을 일화</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      마을 두레·상단 흥정·구호 등 동양식 고을 사건에서의 선택에 따라 덕망과 재산이 달라집니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = summonCommonerFolkEvent();
                      onSuccessNotice(res.message);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs whitespace-nowrap min-h-[40px]"
                  >
                    새 저잣 소식 듣기
                  </button>
                </div>

                {pendingEvent ? (
                  <div className="pt-3 border-t border-slate-800 space-y-4">
                    <div className="space-y-1.5">
                      <div className="text-xs text-amber-300 font-semibold flex items-center gap-2">
                        <span>{pendingEvent.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>전언자: {pendingEvent.speaker}</span>
                      </div>
                      <h4 className="text-base font-black text-white">{pendingEvent.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {pendingEvent.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {pendingEvent.choices.map((choice) => {
                        const needMoney =
                          choice.balanceDeltaKRW < 0 ? Math.abs(choice.balanceDeltaKRW) : 0;
                        const canPay = isEmperor || currentUser.balance >= needMoney;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            disabled={!canPay}
                            onClick={() => handleResolveEvent(choice.id)}
                            className="p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400 disabled:opacity-45 text-left transition-colors space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-sm font-black text-emerald-300">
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
                  <div className="py-5 text-center text-xs text-slate-400 border-t border-slate-800">
                    현재 대기 중인 저잣 소식이 없습니다. &quot;새 저잣 소식 듣기&quot; 버튼이나 다음 절기 결산으로 새 일화를 맞이해 보세요.
                  </div>
                )}
              </div>

              {/* Civil Service Examination (과거시험 소과/대과) */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-amber-300 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <span>대발해 과거시험 응시 (소과·대과)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      학식 25 이상 시 응시 가능 · 급제하면 방합 상금과 제국 언론 경축 보도가 실립니다. (현재 급제 {safeProfile.passedExamCount}회)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setExamIndex((prev) => (prev + 1) % COMMONER_EXAM_QUESTIONS.length);
                      setExamFeedback(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs whitespace-nowrap min-h-[38px]"
                  >
                    다른 시제(문항) 보기
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                    <span className="font-bold text-cyan-300">{currentQuestion.levelLabel}</span>
                    <span className="font-mono tabular-nums text-emerald-400 font-bold">
                      급제 상금 +{currentQuestion.rewardKRW.toLocaleString()}원
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white leading-relaxed">
                    {currentQuestion.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {currentQuestion.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerExam(idx)}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-400 hover:text-slate-950 border border-slate-700 text-left text-xs font-bold transition-colors min-h-[40px]"
                      >
                        {idx + 1}. {opt}
                      </button>
                    ))}
                  </div>
                  {examFeedback && (
                    <div
                      className={`p-3 rounded-xl border text-xs leading-relaxed ${
                        examFeedback.passed
                          ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      {examFeedback.text}
                    </div>
                  )}
                </div>
              </div>

              {/* Commoner Chronicle */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-200">
                  고을 삶 연대기 ({safeProfile.lifeLogs.length}건)
                </h3>
                {safeProfile.lifeLogs.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
                    아직 기록된 고을 삶 연대기가 없습니다.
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
                            <span className="font-mono tabular-nums text-emerald-300">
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

          {/* TAB 3: Trade Holdings, Family & Seodang */}
          {activeTab === 'trade' && (
            <div className="space-y-6">
              {/* Hometown & Family Crest */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-sm font-black text-white">고을 호적 거처 및 가풍 문장 설정</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={hometownInput}
                    onChange={(e) => setHometownInput(e.target.value)}
                    placeholder="거주 고을명 (예: 일산 밤가시골 / 덕양 행주마을)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {CREST_EMOJI_OPTIONS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setCrestEmojiInput(em)}
                        className={`w-9 h-9 rounded-lg border text-base flex items-center justify-center transition-colors ${
                          crestEmojiInput === em
                            ? 'bg-emerald-400/20 border-emerald-400'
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
                      const res = updateCommonerHometown(hometownInput, crestEmojiInput);
                      onSuccessNotice(res.message);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs whitespace-nowrap min-h-[40px]"
                  >
                    호적 저장
                  </button>
                </div>
              </div>

              {/* Trade Holdings Catalog */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Store className="w-4 h-4 text-emerald-400" />
                    <span>
                      전통 생업·가업 경영 · 절기 수익 합계 {holdingsIncomeKRW.toLocaleString()}원
                    </span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {COMMONER_TRADE_CATALOG.map((template) => {
                    const owned = safeProfile.holdings.find((h) => h.id === template.id);
                    const reqIdx = COMMONER_TIER_LADDER.findIndex(
                      (t) => t.rank === template.requiredTier
                    );
                    const unlocked = isEmperor || tierIndex >= reqIdx;
                    const upgradeCost = owned ? Math.round(owned.upgradeCostKRW * owned.level) : 0;

                    return (
                      <div
                        key={template.id}
                        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 flex-wrap">
                                <span>{template.region}</span>
                                <span aria-hidden="true">·</span>
                                <span>요구 품계: {template.requiredTier}</span>
                              </div>
                              <h4 className="text-sm font-bold text-white mt-0.5">{template.name}</h4>
                            </div>
                            <span className="text-xs font-mono font-bold text-emerald-300 tabular-nums shrink-0">
                              {owned ? `Lv.${owned.level} / 5` : '미개업'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {template.description}
                          </p>
                          <div className="text-xs font-mono text-amber-300 tabular-nums">
                            절기 예상 수익:{' '}
                            {owned
                              ? (owned.baseYieldKRW * owned.level).toLocaleString()
                              : template.baseYieldKRW.toLocaleString()}
                            원
                          </div>
                        </div>

                        {owned ? (
                          <button
                            type="button"
                            disabled={owned.level >= 5}
                            onClick={() => {
                              const res = upgradeCommonerHolding(owned.id);
                              onSuccessNotice(res.message);
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-emerald-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[40px] transition-colors"
                          >
                            {owned.level >= 5
                              ? '최고 명품 가업 (Lv.5)'
                              : isEmperor
                              ? `Lv.${owned.level + 1} 가업 확장 (면제)`
                              : `Lv.${owned.level + 1} 가업 확장 (-${upgradeCost.toLocaleString()}원)`}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={!unlocked}
                            onClick={() => {
                              const res = acquireCommonerHolding(template.id);
                              onSuccessNotice(res.message);
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-400 hover:text-slate-950 border border-emerald-500/40 disabled:opacity-40 text-emerald-200 font-bold text-xs min-h-[40px] transition-colors"
                          >
                            {!unlocked
                              ? `${template.requiredTier} 달성 시 개업`
                              : isEmperor
                              ? '가업 터전 개업 (무료)'
                              : `가업 터전 개업 (-${template.upgradeCostKRW.toLocaleString()}원)`}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Traditional Marriage & Child Seodang Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-400" />
                    <span>전통 혼례 (백년가약 등록)</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    현재 배필:{' '}
                    <strong className="text-pink-300">
                      {safeProfile.spouseName
                        ? `${safeProfile.spouseRoleLabel || '고을 현처·낭군'} ${safeProfile.spouseName}`
                        : '미혼 (혼례 시 이웃 인심 +9, 덕행 +6)'}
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
                      value={spouseRoleInput}
                      onChange={(e) => setSpouseRoleInput(e.target.value)}
                      placeholder="배필 호칭 (예: 고을 현처 / 공방 장인 낭군)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const res = setCommonerMarriage(spouseNameInput, spouseRoleInput);
                        onSuccessNotice(res.message);
                      }}
                      className="w-full py-2.5 rounded-xl bg-pink-500 hover:bg-pink-400 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      사모관대·족두리 전통 혼례 기록
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-cyan-400" />
                    <span>자녀 서당·수련 교육</span>
                  </h3>
                  <div className="text-xs text-slate-300 flex items-center justify-between">
                    <span>
                      자녀: <strong className="text-cyan-300">{safeProfile.childName || '미등록'}</strong>
                      {safeProfile.childAge ? ` (${safeProfile.childAge}세)` : ''}
                    </span>
                    <span className="font-mono tabular-nums text-emerald-300">
                      기량 {safeProfile.childProgress || 0}/100
                    </span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={childNameInput}
                      onChange={(e) => setChildNameInput(e.target.value)}
                      placeholder="자녀 이름 (예: 서연)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <div className="grid grid-cols-2 gap-1.5">
                      {CHILD_FOCUS_OPTIONS.map((focus) => (
                        <button
                          key={focus}
                          type="button"
                          onClick={() => setChildFocusInput(focus)}
                          className={`py-1.5 px-2.5 rounded-lg text-xs font-bold border transition-colors ${
                            childFocusInput === focus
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
                      onClick={() => {
                        const res = educateCommonerChild(childNameInput, childFocusInput);
                        onSuccessNotice(res.message);
                      }}
                      className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      {isEmperor ? '서당 학비 수련 (면제)' : '서당·수련 보내기 (-450,000원)'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Tier Ladder & Royal Peerage Petition */}
          {activeTab === 'ladder' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-white">동양식 평민 품계 승급표 (5단계)</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      근면·기예·학식·이웃 인심·덕행을 쌓아 상위 단계로 승급하면 절기 기본 수확과 새 가업이 열립니다.
                    </p>
                  </div>
                  {nextTierMeta && (
                    <button
                      type="button"
                      onClick={() => {
                        const res = promoteCommonerTier();
                        onSuccessNotice(res.message);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      [{nextTierMeta.rank}] 승급 신청
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {COMMONER_TIER_LADDER.map((tier, idx) => {
                    const isCurrent = tier.rank === safeProfile.commonerTier;
                    const isPassed = idx < tierIndex;
                    return (
                      <div
                        key={tier.rank}
                        className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                          isCurrent
                            ? 'bg-emerald-950/30 border-emerald-400/70'
                            : isPassed
                            ? 'bg-slate-950/80 border-cyan-500/30'
                            : 'bg-slate-950/60 border-slate-800'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs sm:text-sm font-black text-white flex items-center gap-2">
                            <span>{tier.rank}</span>
                            {isCurrent && (
                              <span className="text-[11px] font-bold text-emerald-300">
                                · 현재 단계
                              </span>
                            )}
                            {isPassed && (
                              <span className="text-[11px] font-bold text-cyan-400">· 달성</span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400">{tier.perkSummary}</div>
                        </div>

                        <div className="text-[11px] font-mono tabular-nums text-slate-300 shrink-0">
                          근면 {tier.minDiligence} · 기예 {tier.minCraft} · 학식 {tier.minLiteracy} · 인심 {tier.minNeighborBond} · 덕행 {tier.minKarma}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Commoner Merit -> Royal Peerage Bridge */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/40 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-amber-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      <span>공신 천거 · 황제 폐하께 황족 작위 서훈 상소</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      평민으로서 큰 덕행과 공적을 쌓았거나 모범 공신·천거인에 올랐다면 황제 폐하께 황족 작위 책봉 청원을 올릴 수 있습니다.
                    </p>
                  </div>
                  {onOpenRoyalLife && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenRoyalLife();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold text-xs whitespace-nowrap min-h-[38px] flex items-center gap-1.5"
                    >
                      <Crown className="w-3.5 h-3.5" />
                      <span>황족 인생 시뮬레이션 열기</span>
                    </button>
                  )}
                </div>

                {isCommoner ? (
                  <form onSubmit={handlePetitionSubmit} className="space-y-2.5 pt-2 border-t border-slate-800">
                    <div className="text-xs text-slate-300 flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-amber-300" />
                      <span>
                        청원 상태:{' '}
                        <strong className="text-amber-300">
                          {royalProfile?.petitionStatus === 'pending'
                            ? '황실 심사 대기 중'
                            : royalProfile?.petitionStatus === 'approved'
                            ? '서훈 승인 완료'
                            : '상소 가능'}
                        </strong>
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={petitionReasonInput}
                        onChange={(e) => setPetitionReasonInput(e.target.value)}
                        placeholder="예: 고을 두레와 과거 급제로 공덕을 세웠으니 황족 서훈을 간청드립니다."
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs whitespace-nowrap min-h-[40px]"
                      >
                        황족 천거 청원 올리기
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                    현재 {effectiveRank} 신분이시므로 청원 없이도 황족·황제 기능을 이용하실 수 있습니다. 황제 계정으로 황족 인생 시뮬레이션 4번째 탭에서 평민 시민들의 천거 청원을 심사하고 책봉할 수 있습니다.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
