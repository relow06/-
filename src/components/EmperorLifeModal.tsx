import React, { useEffect, useState } from 'react';
import {
  useSimulationStore,
  EMPEROR_PRESTIGE_LADDER,
  EMPEROR_PROJECT_CATALOG,
  EMPEROR_IMPERIAL_ROUTINES,
  EMPEROR_TIME_SLOTS,
  EMPEROR_IMPERIAL_MEALS,
  EMPEROR_TOUR_DESTINATIONS,
  EMPEROR_PALACE_LIFE_ACTIONS,
  DEFAULT_EMPEROR_BUDGET,
  DEFAULT_EMPEROR_MINISTERS,
  formatEmperorEraLabel,
} from '../store/simulationStore';
import {
  EmperorBudgetAllocation,
  EmperorHeirFocus,
  ImperialBroadcastCategory,
  SocialRank,
} from '../types';
import {
  Award,
  Building2,
  Calendar,
  Car,
  Check,
  Clock,
  Compass,
  Crown,
  FileCheck2,
  GraduationCap,
  Landmark,
  Megaphone,
  Scale,
  ScrollText,
  Shield,
  Sliders,
  Sparkles,
  Users,
  Utensils,
  X,
  ArrowUpRight,
} from 'lucide-react';

export type EmperorLifeModalTab =
  | 'daily'
  | 'office'
  | 'budget'
  | 'projects'
  | 'succession'
  | 'throne'
  | 'edicts';

type NormalizedEmperorTab = 'daily' | 'office' | 'budget' | 'projects' | 'succession';

function normalizeEmperorTab(tab?: EmperorLifeModalTab): NormalizedEmperorTab {
  if (!tab || tab === 'throne') return 'office';
  if (tab === 'edicts') return 'succession';
  return tab;
}

interface EmperorLifeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onGoToDeveloper?: () => void;
  onOpenRoyalLife?: () => void;
  onOpenCommonerLife?: () => void;
  initialTab?: EmperorLifeModalTab;
}

const SEAL_EMOJI_OPTIONS = ['👑', '🐉', '⚜️', '🏯', '🛡️', '☸️', '🦅', '🔥'];
const HEIR_FOCUS_OPTIONS: EmperorHeirFocus[] = [
  '제왕 통치학',
  '국방·병법',
  '경세·조세',
  '외교·문물',
];
const EDICT_CATEGORY_OPTIONS: ImperialBroadcastCategory[] = [
  '황제 칙령',
  '정부 발표',
  '긴급 속보',
  '경제·부동산',
  '시민 제보',
];

export const EmperorLifeModal: React.FC<EmperorLifeModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onGoToDeveloper,
  onOpenRoyalLife,
  onOpenCommonerLife,
  initialTab = 'daily',
}) => {
  const {
    currentUser,
    isDeveloper,
    users,
    ownedCars,
    imperialTaxTreasuryKRW,
    taxSettings,
    emperorProfiles,
    pendingEmperorEventByUser,
    ensureEmperorProfile,
    updateEmperorEraAndSeal,
    performEmperorRoutine,
    advanceEmperorSeason,
    summonEmperorStateEvent,
    resolveEmperorStateEvent,
    launchOrUpgradeEmperorProject,
    issueImperialEdict,
    trainEmperorCrownHeir,
    promoteEmperorPrestige,
    approveRoyalPetition,
    updateUserSocialRank,
    switchUserById,
    advanceEmperorTimeSlot,
    eatEmperorMeal,
    goEmperorRoyalTour,
    performEmperorPalaceActivity,
    summonEmperorApprovalDocs,
    decideEmperorApprovalDoc,
    updateEmperorBudget,
    manageEmperorMinister,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<NormalizedEmperorTab>(normalizeEmperorTab(initialTab));
  const [eraNameInput, setEraNameInput] = useState('대흥(大興)');
  const [reignTitleInput, setReignTitleInput] = useState('대발해제국 성무대황제');
  const [sealEmojiInput, setSealEmojiInput] = useState('👑');

  const [selectedTourVehicle, setSelectedTourVehicle] = useState<string>('황실 의전 리무진 어가');
  const [lastStampedBanner, setLastStampedBanner] = useState<string | null>(null);

  const [budgetDraft, setBudgetDraft] = useState<EmperorBudgetAllocation>({ ...DEFAULT_EMPEROR_BUDGET });

  const [edictCategory, setEdictCategory] = useState<ImperialBroadcastCategory>('황제 칙령');
  const [edictHeadline, setEdictHeadline] = useState('');
  const [edictBody, setEdictBody] = useState('');
  const [edictGiftKRW, setEdictGiftKRW] = useState<number>(1000000);

  const [empressNameInput, setEmpressNameInput] = useState('황후 대가람');
  const [heirNameInput, setHeirNameInput] = useState('황태자 대무예');
  const [heirFocusInput, setHeirFocusInput] = useState<EmperorHeirFocus>('제왕 통치학');
  const [logCategoryFilter, setLogCategoryFilter] = useState<string>('전체');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(normalizeEmperorTab(initialTab));
      setLastStampedBanner(null);
      const prof = emperorProfiles?.[currentUser.id] || ensureEmperorProfile(currentUser.id);
      if (prof) {
        setEraNameInput(prof.eraName || '대흥(大興)');
        setReignTitleInput(prof.reignTitle || '대발해제국 성무대황제');
        setSealEmojiInput(prof.emperorSealEmoji || '👑');
        setEmpressNameInput(prof.empressName || '황후 대가람');
        setHeirNameInput(prof.crownHeirName || '황태자 대무예');
        setHeirFocusInput(prof.crownHeirFocus || '제왕 통치학');
        setBudgetDraft(prof.budget ? { ...prof.budget } : { ...DEFAULT_EMPEROR_BUDGET });
      }
    }
  }, [isOpen, currentUser.id, initialTab]);

  if (!isOpen) return null;

  const effectiveRank: SocialRank = isDeveloper ? '황제' : currentUser.socialRank || '평민';
  const isEmperor = isDeveloper || effectiveRank === '황제';
  const emperorUser = users.find((u) => u.role === 'developer' || u.socialRank === '황제');
  const nonEmperorUsers = users.filter((u) => u.role !== 'developer' && u.socialRank !== '황제');
  const myCars = ownedCars.filter((c) => c.ownerId === currentUser.id);

  const profile = emperorProfiles?.[currentUser.id];
  const pendingEvent = pendingEmperorEventByUser?.[currentUser.id] || null;

  const safeProfile = profile || {
    userId: currentUser.id,
    prestigeRank: '치세의 명군' as const,
    eraName: '대흥(大興)',
    reignTitle: '대발해제국 성무대황제',
    emperorSealEmoji: '👑',
    emperorAge: 32,
    seasonIndex: 1,
    dayCount: 1,
    currentTimeSlot: '묘시·새벽조회' as const,
    vitality: 90,
    serenity: 82,
    lastMealName: '궁중 12첩 수라상',
    lastTourLocation: '행주궁 대정전',
    stats: {
      authority: 82,
      statecraft: 78,
      prosperity: 75,
      military: 76,
      harmony: 79,
      strain: 14,
    },
    projects: [],
    dutiesCompleted: 0,
    decreesIssuedCount: 0,
    approvedDocsCount: 0,
    rejectedDocsCount: 0,
    approvalQueue: [],
    budget: { ...DEFAULT_EMPEROR_BUDGET },
    ministers: DEFAULT_EMPEROR_MINISTERS,
    empressName: '황후 대가람',
    crownHeirName: '황태자 대무예',
    crownHeirAge: 11,
    crownHeirFocus: '제왕 통치학' as EmperorHeirFocus,
    crownHeirReadiness: 76,
    lifeLogs: [],
    updatedAt: new Date().toISOString(),
  };

  const currentSlot = safeProfile.currentTimeSlot || '묘시·새벽조회';
  const currentSlotMeta =
    EMPEROR_TIME_SLOTS.find((s) => s.id === currentSlot) || EMPEROR_TIME_SLOTS[0];
  const vitality = safeProfile.vitality ?? 90;
  const serenity = safeProfile.serenity ?? 82;
  const approvalQueue = safeProfile.approvalQueue || [];
  const activeBudget = safeProfile.budget || DEFAULT_EMPEROR_BUDGET;
  const ministers =
    safeProfile.ministers && safeProfile.ministers.length > 0
      ? safeProfile.ministers
      : DEFAULT_EMPEROR_MINISTERS;

  const rankIndex = Math.max(
    0,
    EMPEROR_PRESTIGE_LADDER.findIndex((t) => t.rank === safeProfile.prestigeRank)
  );
  const currentPrestigeMeta = EMPEROR_PRESTIGE_LADDER[rankIndex] || EMPEROR_PRESTIGE_LADDER[0];
  const nextPrestigeMeta =
    rankIndex < EMPEROR_PRESTIGE_LADDER.length - 1 ? EMPEROR_PRESTIGE_LADDER[rankIndex + 1] : null;

  const projectYieldKRW = (safeProfile.projects || []).reduce(
    (sum, p) => sum + p.baseTreasuryIncomeKRW * p.level,
    0
  );
  const industryFactor = 1 + (activeBudget.industryPct - 25) * 0.008;
  const prosperityFactor = Math.max(0.85, 1 + (safeProfile.stats.prosperity - 50) * 0.006);
  const estimatedSeasonIntakeKRW = Math.round(
    (currentPrestigeMeta.treasuryDividendKRW + projectYieldKRW) * prosperityFactor * industryFactor
  );
  const eraLabel = formatEmperorEraLabel(safeProfile.eraName, safeProfile.seasonIndex);

  const statItems = [
    {
      label: '황권·위엄',
      value: safeProfile.stats.authority,
      statusText: safeProfile.stats.authority >= 85 ? '천자 위엄' : '견고',
    },
    {
      label: '경세·통치력',
      value: safeProfile.stats.statecraft,
      statusText: safeProfile.stats.statecraft >= 82 ? '명철함' : '안정',
    },
    {
      label: '민생·국부',
      value: safeProfile.stats.prosperity,
      statusText: safeProfile.stats.prosperity >= 80 ? '태평성대' : '부국 중',
    },
    {
      label: '국방·군사력',
      value: safeProfile.stats.military,
      statusText: safeProfile.stats.military >= 80 ? '철벽 수호' : '정비 중',
    },
    {
      label: '조정·화합',
      value: safeProfile.stats.harmony,
      statusText: safeProfile.stats.harmony >= 80 ? '만조 충성' : '조율 중',
    },
    {
      label: '옥체 노고',
      value: safeProfile.stats.strain,
      statusText:
        safeProfile.stats.strain >= 75
          ? '휴식 권장'
          : safeProfile.stats.strain <= 30
          ? '강건함'
          : '정상 집무',
    },
  ];

  const budgetSum =
    budgetDraft.welfarePct +
    budgetDraft.defensePct +
    budgetDraft.industryPct +
    budgetDraft.culturePct;

  const filteredLogs = (safeProfile.lifeLogs || []).filter(
    (log) => logCategoryFilter === '전체' || log.category === logCategoryFilter
  );

  const handleIssueEdictSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = issueImperialEdict(edictCategory, edictHeadline, edictBody, edictGiftKRW);
    onSuccessNotice(res.message);
    if (res.success) {
      setEdictHeadline('');
      setEdictBody('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl bg-slate-950 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[94vh] flex flex-col">
        {/* Top Imperial Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-900/95 flex items-center justify-between gap-3 sticky top-0 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-slate-950 border border-amber-400/50 flex items-center justify-center text-2xl shrink-0">
              {safeProfile.emperorSealEmoji || '👑'}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-amber-300 truncate tabular-nums">
                {eraLabel} · 즉위 {safeProfile.dayCount ?? 1}일차 · {currentSlot} · {safeProfile.prestigeRank} · 성상 {safeProfile.emperorAge}세
              </div>
              <h2 className="text-base sm:text-lg font-black text-white truncate">
                대발해제국 황제 생활·집무 시뮬레이션 — {safeProfile.reignTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onGoToDeveloper && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToDeveloper();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold whitespace-nowrap"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>행정·조세 콘솔</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0"
              aria-label="황제 생활·집무 창 닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-slate-800 bg-slate-950 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {(
            [
              { id: 'daily', label: '궁중 생활 · 순행', icon: Utensils },
              {
                id: 'office',
                label: `어전 집무 · 6조 결재 (${approvalQueue.length})`,
                icon: FileCheck2,
              },
              { id: 'budget', label: '예산 배분 · 6조 인사', icon: Sliders },
              { id: 'projects', label: '국책 대역사 · 신분 통할', icon: Landmark },
              { id: 'succession', label: '천하 칙령 · 제왕학 · 실록', icon: Award },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border min-h-[38px] ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {/* Switch to Emperor Banner if not Emperor */}
          {!isEmperor && (
            <div className="p-4 rounded-2xl bg-slate-900 border border-amber-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-black text-amber-300">
                  현재 [{currentUser.nickname}] ({effectiveRank}) 계정으로 접속 중입니다
                </div>
                <p className="text-xs text-slate-300">
                  궁중 생활·6조 전자결재·예산 편성·칙령 반포는 황제(최고통치자) 계정에서 직접 수행할 수 있습니다.
                </p>
              </div>
              {emperorUser && (
                <button
                  type="button"
                  onClick={() => {
                    switchUserById(emperorUser.id);
                    onSuccessNotice(`👑 [${emperorUser.nickname}] 황제 계정으로 즉시 어좌에 등극했습니다!`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  👑 황제({emperorUser.nickname}) 계정으로 전환하여 플레이
                </button>
              )}
            </div>
          )}

          {/* Top Sovereign Telemetry & Daily Time-Slot Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left 8 cols: Sovereign Telemetry + Daily Condition */}
            <div className="lg:col-span-8 p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" />
                  <span>천자 국정 · 옥체 컨디션 현황</span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                  결재 완료 {safeProfile.approvedDocsCount ?? 0}건 · 정무 {safeProfile.dutiesCompleted}회 · 칙령 {safeProfile.decreesIssuedCount}건
                </div>
              </div>

              {/* Daily Life Vitality & Serenity Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">옥체 기력 (체력)</span>
                    <span className="font-mono font-black text-emerald-300 tabular-nums">
                      {vitality} / 100
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, vitality))}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    최근 어선: {safeProfile.lastMealName || '궁중 12첩 수라상'}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">심신 평온 · 내치 균형</span>
                    <span className="font-mono font-black text-cyan-300 tabular-nums">
                      {serenity} / 100
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, serenity))}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    최근 거둥: {safeProfile.lastTourLocation || '행주궁 대정전'}
                  </div>
                </div>
              </div>

              {/* 6 Sovereign Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {statItems.map((st) => (
                  <div
                    key={st.label}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-300">{st.label}</span>
                      <span className="font-mono font-black text-amber-300 tabular-nums">
                        {st.value}
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(0, st.value))}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-slate-400">{st.statusText}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 4 cols: Time Slot & Imperial Treasury Controls */}
            <div className="lg:col-span-4 p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-amber-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>현재 궁중 시진 · 즉위 {safeProfile.dayCount ?? 1}일차</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                    {currentSlotMeta.clockRange}
                  </span>
                </div>
                <div className="text-sm font-black text-white">
                  {currentSlotMeta.id} · {currentSlotMeta.palaceHall}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {currentSlotMeta.summary}
                </p>

                <button
                  type="button"
                  disabled={!isEmperor}
                  onClick={() => {
                    const res = advanceEmperorTimeSlot();
                    onSuccessNotice(res.message);
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-amber-300 border border-slate-700 font-bold text-xs min-h-[40px] transition-colors"
                >
                  다음 시진으로 일과 진행하기
                </button>
              </div>

              <div className="pt-2.5 border-t border-slate-800 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-400">황실 누적 국고</span>
                  <span className="text-base font-black text-white font-mono tabular-nums">
                    {imperialTaxTreasuryKRW.toLocaleString()}원
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 tabular-nums">
                  다음 절기 예상 세입: <strong className="text-amber-300">+{estimatedSeasonIntakeKRW.toLocaleString()}원</strong>
                </div>
                <button
                  type="button"
                  disabled={!isEmperor}
                  onClick={() => {
                    const res = advanceEmperorSeason();
                    onSuccessNotice(res.message);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 min-h-[40px] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>다음 절기·치세 결산 진행</span>
                </button>
              </div>
            </div>
          </div>

          {/* 6-Slot Daily Rhythm Progress Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {EMPEROR_TIME_SLOTS.map((slot) => {
              const isCurrent = slot.id === currentSlot;
              return (
                <div
                  key={slot.id}
                  className={`px-3 py-2 rounded-xl border text-xs transition-colors ${
                    isCurrent
                      ? 'bg-slate-900 border-amber-400 text-amber-300 font-bold'
                      : 'bg-slate-950 border-slate-800/80 text-slate-400'
                  }`}
                >
                  <div className="truncate">{slot.id}</div>
                  <div className="text-[10px] font-mono text-slate-500 tabular-nums">
                    {slot.clockRange}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===================================================================== */}
          {/* TAB 1: 궁중 생활 · 수라상 · 어가 순행 (daily) */}
          {/* ===================================================================== */}
          {activeTab === 'daily' && (
            <div className="space-y-6">
              {/* Royal Meals (수라간 어선) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-amber-400" />
                    <span>수라간 어선(御膳) — 황제 궁중 식단</span>
                  </h3>
                  <span className="text-xs text-slate-400">
                    어선을 들면 옥체 기력과 심신 평온이 회복되고 노고가 풀립니다
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {EMPEROR_IMPERIAL_MEALS.map((meal) => (
                    <div
                      key={meal.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <h4 className="text-sm font-black text-white">{meal.name}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{meal.description}</p>
                        <div className="text-[11px] font-mono text-amber-300 tabular-nums">
                          기력 +{meal.vitalityGain} · 평온 +{meal.serenityDelta} · 노고 {meal.strainDelta}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!isEmperor}
                        onClick={() => {
                          const res = eatEmperorMeal(meal.id);
                          onSuccessNotice(res.message);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[38px] transition-colors"
                      >
                        어선 들기
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Imperial Royal Tour with Owned Vehicles (어가 거둥·고양 순행) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-black text-white flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-400" />
                      <span>황실 어가 거둥 — 고양수도 친림 순행</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      보유 차고 차량 또는 황실 의전 어가를 선택해 제국 주요 거점을 시찰합니다.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-400 shrink-0" />
                    <select
                      value={selectedTourVehicle}
                      onChange={(e) => setSelectedTourVehicle(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white max-w-[240px]"
                    >
                      <option value="황실 의전 리무진 어가">황실 의전 리무진 어가 (기본)</option>
                      {myCars.map((car) => (
                        <option key={car.id} value={`${car.brand} ${car.model}`}>
                          차고 차량: {car.brand} {car.model}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EMPEROR_TOUR_DESTINATIONS.map((dest) => (
                    <div
                      key={dest.id}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono text-amber-300">{dest.district}</div>
                        <h4 className="text-sm font-black text-white">{dest.name}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{dest.focusText}</p>
                        <div className="text-[11px] font-mono text-slate-300 tabular-nums">
                          황권 +{dest.authorityDelta} · 민생 +{dest.prosperityDelta} · 국방 +{dest.militaryDelta} · 화합 +{dest.harmonyDelta}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!isEmperor}
                        onClick={() => {
                          const res = goEmperorRoyalTour(dest.id, selectedTourVehicle);
                          onSuccessNotice(res.message);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[38px] transition-colors"
                      >
                        친림 순행 출차 (기력 -8)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Palace Living, Reading, Meditation & Sleep */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>내전 · 장서각 · 강녕전 궁중 생활</span>
                  </h3>
                  <span className="text-xs text-slate-400">
                    강녕전 숙면을 실행하면 하루를 마감하고 다음 날 새벽 묘시 결재함이 새로 도착합니다
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EMPEROR_PALACE_LIFE_ACTIONS.map((act) => (
                    <div
                      key={act.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono text-amber-300">{act.palaceHall}</div>
                        <h4 className="text-sm font-black text-white">{act.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{act.summary}</p>
                        <div className="text-[11px] font-mono text-slate-300 tabular-nums">
                          기력 {act.vitalityDelta >= 0 ? `+${act.vitalityDelta}` : act.vitalityDelta} · 평온 +{act.serenityDelta} · 노고 {act.strainDelta}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!isEmperor}
                        onClick={() => {
                          const res = performEmperorPalaceActivity(act.id);
                          onSuccessNotice(res.message);
                        }}
                        className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs min-h-[40px] transition-colors disabled:opacity-45 ${
                          act.resetsToNextDay
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-black'
                            : 'bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-white'
                        }`}
                      >
                        {act.resetsToNextDay ? '강녕전 숙면 · 다음 날 맞이하기' : '궁중 일과 행하기'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 2: 어전 집무 · 6조 결재 서류함 (office) */}
          {/* ===================================================================== */}
          {activeTab === 'office' && (
            <div className="space-y-5">
              {/* Instant Stamp Feedback Banner */}
              {lastStampedBanner && (
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-amber-400 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{lastStampedBanner}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLastStampedBanner(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    확인
                  </button>
                </div>
              )}

              {/* 6-Ministry Approval Inbox */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-black text-white flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-amber-400" />
                      <span>승정원 어전 전자결재함 — 6조 기안 서류 심사</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                      현재 대기 문서 {approvalQueue.length}건 · 누적 윤허 {safeProfile.approvedDocsCount ?? 0}건 · 반려 {safeProfile.rejectedDocsCount ?? 0}건
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!isEmperor}
                    onClick={() => {
                      const res = summonEmperorApprovalDocs();
                      onSuccessNotice(res.message);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-amber-300 font-bold text-xs transition-colors min-h-[38px]"
                  >
                    6조 신규 결재 서류 소집
                  </button>
                </div>

                {approvalQueue.length > 0 ? (
                  <div className="space-y-3">
                    {approvalQueue.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div className="space-y-1 min-w-0">
                            <div className="text-[11px] font-mono text-amber-300">
                              {doc.docNumber} · {doc.ministry} · 기안: {doc.drafterName} · {doc.urgency}
                            </div>
                            <h4 className="text-sm font-black text-white">{doc.title}</h4>
                            <p className="text-xs text-slate-300 leading-relaxed">{doc.summary}</p>
                          </div>

                          <div className="text-right text-[11px] font-mono text-slate-300 tabular-nums shrink-0 space-y-0.5">
                            {doc.citizenGrantKRW > 0 && (
                              <div className="text-amber-300 font-bold">
                                전 시민 하사: +{doc.citizenGrantKRW.toLocaleString()}원
                              </div>
                            )}
                            {doc.treasuryImpactKRW !== 0 && (
                              <div>
                                국고 영향:{' '}
                                {doc.treasuryImpactKRW > 0
                                  ? `+${doc.treasuryImpactKRW.toLocaleString()}원`
                                  : `${doc.treasuryImpactKRW.toLocaleString()}원`}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          <button
                            type="button"
                            disabled={!isEmperor}
                            onClick={() => {
                              const res = decideEmperorApprovalDoc(doc.id, 'approve');
                              onSuccessNotice(res.message);
                              if (res.success) setLastStampedBanner(res.message);
                            }}
                            className="p-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 text-left space-y-0.5 transition-colors"
                          >
                            <div className="text-xs font-black">{doc.approveLabel}</div>
                            <div className="text-[11px] font-medium text-slate-900">{doc.approveSummary}</div>
                          </button>

                          <button
                            type="button"
                            disabled={!isEmperor}
                            onClick={() => {
                              const res = decideEmperorApprovalDoc(doc.id, 'revise');
                              onSuccessNotice(res.message);
                              if (res.success) setLastStampedBanner(res.message);
                            }}
                            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-white border border-slate-700 text-left space-y-0.5 transition-colors"
                          >
                            <div className="text-xs font-black text-amber-300">{doc.reviseLabel}</div>
                            <div className="text-[11px] text-slate-300">{doc.reviseSummary}</div>
                          </button>

                          <button
                            type="button"
                            disabled={!isEmperor}
                            onClick={() => {
                              const res = decideEmperorApprovalDoc(doc.id, 'reject');
                              onSuccessNotice(res.message);
                              if (res.success) setLastStampedBanner(res.message);
                            }}
                            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-45 text-slate-200 border border-slate-700 text-left space-y-0.5 transition-colors"
                          >
                            <div className="text-xs font-bold">{doc.rejectLabel}</div>
                            <div className="text-[11px] text-slate-400">{doc.rejectSummary}</div>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
                    모든 결재 서류를 처리하셨습니다! 위 &lsquo;6조 신규 결재 서류 소집&rsquo; 또는 궁중 생활 탭의 &lsquo;강녕전 숙면&rsquo;으로 다음 날 서류를 받아보세요.
                  </div>
                )}
              </div>

              {/* Pending Urgent State Event */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <ScrollText className="w-4 h-4 text-amber-400" />
                    <h3 className="text-sm font-black text-white">긴급 어전 정사 상소 결단</h3>
                  </div>
                  <button
                    type="button"
                    disabled={!isEmperor}
                    onClick={() => {
                      const res = summonEmperorStateEvent();
                      onSuccessNotice(res.message);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-amber-300 font-bold text-xs transition-colors"
                  >
                    새 국정 상소 소집
                  </button>
                </div>

                {pendingEvent ? (
                  <div className="p-4 rounded-xl bg-slate-950 border border-amber-400/40 space-y-3">
                    <div className="text-[11px] font-mono text-amber-300">
                      {pendingEvent.category} · 올린 대신: {pendingEvent.ministerName}
                    </div>
                    <h4 className="text-sm font-black text-white">{pendingEvent.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{pendingEvent.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {pendingEvent.choices.map((choice) => (
                        <button
                          key={choice.id}
                          type="button"
                          disabled={!isEmperor}
                          onClick={() => {
                            const res = resolveEmperorStateEvent(choice.id);
                            onSuccessNotice(res.message);
                          }}
                          className="p-3 rounded-xl bg-slate-900 hover:bg-amber-400/15 border border-slate-700 hover:border-amber-400 text-left space-y-1 transition-colors disabled:opacity-45"
                        >
                          <div className="text-xs font-black text-amber-300">{choice.label}</div>
                          <div className="text-[11px] text-slate-300">{choice.summary}</div>
                          {choice.citizenGrantKRW > 0 && (
                            <div className="text-[11px] font-mono text-white tabular-nums">
                              전 시민 은사: +{choice.citizenGrantKRW.toLocaleString()}원
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
                    현재 어전에 대기 중인 긴급 상소가 없습니다. 필요 시 새 국정 상소를 소집하세요.
                  </div>
                )}
              </div>

              {/* Imperial Governance Routines */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white">
                    천자 어전 정무 집행 (행주궁 정전 친림)
                  </h3>
                  <span className="text-xs text-slate-400">
                    선택 즉시 황권·통치·민생 및 전 시민 은사금이 반영됩니다
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EMPEROR_IMPERIAL_ROUTINES.map((routine) => (
                    <div
                      key={routine.id}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xl leading-none">{routine.icon}</span>
                          <h4 className="text-sm font-black text-white">{routine.title}</h4>
                        </div>
                        <div className="text-[11px] font-mono text-amber-300">{routine.subtitle}</div>
                        <p className="text-xs text-slate-400 leading-relaxed">{routine.summary}</p>
                      </div>

                      <button
                        type="button"
                        disabled={!isEmperor}
                        onClick={() => {
                          const res = performEmperorRoutine(routine.id);
                          onSuccessNotice(res.message);
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[40px] transition-colors"
                      >
                        어명 집행하기
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 3: 국가 예산 배분 · 6조 대신 인사 · 연호 제정 (budget) */}
          {/* ===================================================================== */}
          {activeTab === 'budget' && (
            <div className="space-y-5">
              {/* National 4-Sector Budget Allocation */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-black text-white flex items-center gap-2">
                      <Scale className="w-4 h-4 text-amber-400" />
                      <span>대발해제국 4대 국가 예산 배분 (절기 국고 결산 연동)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                      현재 적용 세율: 소득세 {taxSettings.incomeTaxRatePct}% · 부가세 {taxSettings.consumptionVatRatePct}% · 황족 감면 {taxSettings.royalDiscountPct}%
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setBudgetDraft({ welfarePct: 25, defensePct: 25, industryPct: 25, culturePct: 25 })
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold"
                    >
                      균등 25%
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBudgetDraft({ welfarePct: 35, defensePct: 20, industryPct: 30, culturePct: 15 })
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-[11px] font-bold"
                    >
                      민생·경제 우선
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      {
                        key: 'welfarePct',
                        label: '민생·진휼 복지 예산',
                        desc: '30% 이상 시 절기마다 민생·국부 추가 상승',
                      },
                      {
                        key: 'defensePct',
                        label: '국방·친위군 방위 예산',
                        desc: '30% 이상 시 절기마다 국방·군사력 추가 상승',
                      },
                      {
                        key: 'industryPct',
                        label: '산업·모빌리티·교통 예산',
                        desc: '비중이 높을수록 절기 국고 세입 배율 상승',
                      },
                      {
                        key: 'culturePct',
                        label: '학술·성균관·호국 불교 예산',
                        desc: '25% 이상 시 통치력·조정 화합 추가 상승',
                      },
                    ] as const
                  ).map((item) => (
                    <div
                      key={item.key}
                      className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{item.label}</span>
                        <span className="font-mono font-black text-amber-300 tabular-nums">
                          {budgetDraft[item.key]}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={70}
                        step={5}
                        value={budgetDraft[item.key]}
                        onChange={(e) =>
                          setBudgetDraft((prev) => ({
                            ...prev,
                            [item.key]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                      <div className="text-[11px] text-slate-400">{item.desc}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="text-xs font-mono tabular-nums">
                    예산 배분 합계:{' '}
                    <strong className={budgetSum === 100 ? 'text-emerald-300' : 'text-rose-400'}>
                      {budgetSum}% / 100%
                    </strong>
                    {budgetSum !== 100 && (
                      <span className="text-rose-400 ml-2">(합계를 정확히 100%로 맞춰주세요)</span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!isEmperor || budgetSum !== 100}
                    onClick={() => {
                      const res = updateEmperorBudget(budgetDraft);
                      onSuccessNotice(res.message);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                  >
                    국가 예산안 확정 반포
                  </button>
                </div>
              </div>

              {/* Six Ministries Personnel Evaluation (6조 판서 인사 평정) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>6조 판서 관료 인사 평정 (포상 · 문책 · 개각 임명)</span>
                  </h3>
                  <span className="text-xs text-slate-400">
                    각 부처 대신을 직접 격려하거나 새 인재로 교체합니다
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {ministers.map((m) => (
                    <div
                      key={m.ministry}
                      className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono text-amber-300">{m.roleTitle}</div>
                        <div className="text-sm font-black text-white">{m.ministerName}</div>
                        <div className="text-[11px] text-slate-400">특성: {m.trait}</div>
                        <div className="text-[11px] font-mono text-slate-300 tabular-nums pt-1">
                          행정 역량 {m.competence}/100 · 충성심 {m.loyalty}/100
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        <button
                          type="button"
                          disabled={!isEmperor}
                          onClick={() => {
                            const res = manageEmperorMinister(m.ministry, 'reward');
                            onSuccessNotice(res.message);
                          }}
                          className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white text-[11px] font-bold transition-colors"
                        >
                          포상
                        </button>
                        <button
                          type="button"
                          disabled={!isEmperor}
                          onClick={() => {
                            const res = manageEmperorMinister(m.ministry, 'reprimand');
                            onSuccessNotice(res.message);
                          }}
                          className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-amber-300 text-[11px] font-bold transition-colors"
                        >
                          문책
                        </button>
                        <button
                          type="button"
                          disabled={!isEmperor}
                          onClick={() => {
                            const res = manageEmperorMinister(m.ministry, 'replace');
                            onSuccessNotice(res.message);
                          }}
                          className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 disabled:opacity-45 text-slate-300 text-[11px] font-bold transition-colors"
                        >
                          개각
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Era & Imperial Seal Customization */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-sm font-black text-white">연호 · 황제 존호 · 옥새 문장 제정</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      제국 연호
                    </label>
                    <input
                      type="text"
                      value={eraNameInput}
                      onChange={(e) => setEraNameInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      황제 존호 (칭호)
                    </label>
                    <input
                      type="text"
                      value={reignTitleInput}
                      onChange={(e) => setReignTitleInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] text-slate-400 mr-1">옥새 인장:</span>
                    {SEAL_EMOJI_OPTIONS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setSealEmojiInput(em)}
                        className={`w-8 h-8 rounded-lg border text-base flex items-center justify-center transition-colors ${
                          sealEmojiInput === em
                            ? 'bg-amber-400/20 border-amber-400'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={!isEmperor}
                    onClick={() => {
                      const res = updateEmperorEraAndSeal(
                        eraNameInput,
                        reignTitleInput,
                        sealEmojiInput
                      );
                      onSuccessNotice(res.message);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[38px]"
                  >
                    연호·존호 개원 반포
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 4: 국책 대역사 · 신분 통할 (projects) */}
          {/* ===================================================================== */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              {/* 5 National Grand Projects */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white">
                    제국 5대 국책 대역사 (Lv.1 ~ Lv.5)
                  </h3>
                  <span className="text-xs font-mono text-amber-300 tabular-nums">
                    국책 절기 세입 합계: +{projectYieldKRW.toLocaleString()}원
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EMPEROR_PROJECT_CATALOG.map((template) => {
                    const owned = safeProfile.projects.find((p) => p.id === template.id);
                    const reqIdx = EMPEROR_PRESTIGE_LADDER.findIndex(
                      (t) => t.rank === template.requiredRank
                    );
                    const unlocked = rankIndex >= reqIdx;
                    const isMax = Boolean(owned && owned.level >= 5);

                    return (
                      <div
                        key={template.id}
                        className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-[11px] font-mono text-slate-400">
                                {template.region} · 해금: {template.requiredRank}
                              </div>
                              <h4 className="text-sm font-black text-white mt-0.5">
                                {template.name}
                              </h4>
                            </div>
                            <span className="text-xs font-mono font-black text-amber-300 tabular-nums shrink-0">
                              {owned ? `Lv.${owned.level} / 5` : '미착공'}
                            </span>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed">
                            {template.description}
                          </p>
                          <div className="text-[11px] text-slate-300">
                            국가 효과: {template.nationalBenefit}
                          </div>
                          <div className="text-xs font-mono text-amber-300 tabular-nums">
                            절기 국고 기여:{' '}
                            {owned
                              ? (owned.baseTreasuryIncomeKRW * owned.level).toLocaleString()
                              : template.baseTreasuryIncomeKRW.toLocaleString()}
                            원
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!isEmperor || !unlocked || isMax}
                          onClick={() => {
                            const res = launchOrUpgradeEmperorProject(template.id);
                            onSuccessNotice(res.message);
                          }}
                          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 disabled:opacity-45 text-white font-bold text-xs min-h-[40px] transition-colors"
                        >
                          {!unlocked
                            ? `${template.requiredRank} 달성 시 착공 가능`
                            : isMax
                            ? '제국 최고 규모 완공 (Lv.5)'
                            : owned
                            ? `Lv.${owned.level + 1} 국책 대확장 착수`
                            : 'Lv.1 국책 대역사 착공 선포'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Citizen & Royal Court Oversight */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>만조백관 · 평민·황족 신분 책봉 어전 통할</span>
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    평민 ➔ 황족 책봉(1,000만 원 하사) 또는 강등·계정 전환
                  </span>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {nonEmperorUsers.map((u) => {
                    const isRoyal = u.socialRank === '황족';
                    return (
                      <div
                        key={u.id}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white flex items-center gap-2 flex-wrap">
                            <span>{u.nickname}</span>
                            <span className="text-[11px] font-mono text-amber-300">
                              {u.socialRank} · {u.job || '평민(무직업)'}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                            보유 자산: {u.balance.toLocaleString()}원
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                          {!isRoyal ? (
                            <button
                              type="button"
                              disabled={!isEmperor}
                              onClick={() => {
                                const res = approveRoyalPetition(u.id, 10000000);
                                onSuccessNotice(res.message);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-[11px]"
                            >
                              황족 책봉 (+1,000만 원)
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={!isEmperor}
                              onClick={() => {
                                const res = updateUserSocialRank(u.id, '평민');
                                onSuccessNotice(res.message);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-45 text-slate-200 font-bold text-[11px]"
                            >
                              평민 환원
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              switchUserById(u.id);
                              onSuccessNotice(`👤 [${u.nickname}] (${u.socialRank}) 계정으로 전환했습니다.`);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[11px]"
                          >
                            시점 전환
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 5: 천하 칙령 · 제왕학 · 황실 실록 (succession) */}
          {/* ===================================================================== */}
          {activeTab === 'succession' && (
            <div className="space-y-5">
              {/* Custom Imperial Edict Form */}
              <form
                onSubmit={handleIssueEdictSubmit}
                className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-amber-400" />
                    <span>황제 친필 어명 칙령 반포 (황실 방송 · 전 시민 은사금 연동)</span>
                  </h3>
                  <span className="text-[11px] text-slate-400">황실 정부 방송 뉴스에 즉시 등재됩니다</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      칙령 분류
                    </label>
                    <select
                      value={edictCategory}
                      onChange={(e) => setEdictCategory(e.target.value as ImperialBroadcastCategory)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    >
                      {EDICT_CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      칙령 제목
                    </label>
                    <input
                      type="text"
                      value={edictHeadline}
                      onChange={(e) => setEdictHeadline(e.target.value)}
                      placeholder="예: 대흥 1년 가을, 일산·덕양 전 시민 특별 격려금 반포"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    어명 조서 본문
                  </label>
                  <textarea
                    rows={2}
                    value={edictBody}
                    onChange={(e) => setEdictBody(e.target.value)}
                    placeholder="백성과 종친, 각 관청에 내리는 황제의 어명을 적으세요."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="sm:w-64">
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      전 시민 동시 하사 은사금 (0원 가능)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={100000}
                      value={edictGiftKRW}
                      onChange={(e) => setEdictGiftKRW(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-amber-300 tabular-nums"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!isEmperor}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                  >
                    어명 반포 및 천하 공표
                  </button>
                </div>
              </form>

              {/* Emperor Prestige Ladder */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-black text-white">대발해 천자 성군 위업 등급</h3>
                    <p className="text-xs text-slate-400">
                      현재 위업: <strong className="text-amber-300">{safeProfile.prestigeRank}</strong> · 기본 절기 세입{' '}
                      <span className="font-mono text-white tabular-nums">
                        {currentPrestigeMeta.treasuryDividendKRW.toLocaleString()}원
                      </span>
                    </p>
                  </div>

                  {nextPrestigeMeta ? (
                    <button
                      type="button"
                      disabled={!isEmperor}
                      onClick={() => {
                        const res = promoteEmperorPrestige();
                        onSuccessNotice(res.message);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                    >
                      [{nextPrestigeMeta.rank}] 대위업 선포
                    </button>
                  ) : (
                    <span className="text-xs font-black text-amber-300">
                      천하제일 대황제 최고 경지 도달
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EMPEROR_PRESTIGE_LADDER.map((tier, idx) => {
                    const reached = rankIndex >= idx;
                    const isCurrent = rankIndex === idx;
                    return (
                      <div
                        key={tier.rank}
                        className={`p-3.5 rounded-xl border space-y-1.5 ${
                          isCurrent
                            ? 'bg-slate-950 border-amber-400'
                            : reached
                            ? 'bg-slate-950/70 border-slate-700'
                            : 'bg-slate-950/40 border-slate-800/80 opacity-80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-white">
                            {idx + 1}. {tier.rank}
                          </span>
                          <span className="text-[11px] font-mono text-amber-300">
                            {isCurrent ? '현재 위업' : reached ? '달성 완료' : '도전 목표'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400">{tier.perkSummary}</div>
                        <div className="text-[11px] font-mono text-slate-300 tabular-nums">
                          요구: 황권 {tier.minAuthority} · 통치 {tier.minStatecraft} · 민생 {tier.minProsperity} · 국방 {tier.minMilitary} · 화합 {tier.minHarmony}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Empress & Crown Heir Royal Tutelage */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                  <span>황후 책봉 및 황태자 제왕학 친수(親授)</span>
                </h3>
                <p className="text-xs text-slate-400 tabular-nums">
                  중전: <strong className="text-white">{safeProfile.empressName || '황후 대가람'}</strong> · 황태자:{' '}
                  <strong className="text-amber-300">
                    {safeProfile.crownHeirName || '황태자 대무예'} ({safeProfile.crownHeirAge ?? 11}세)
                  </strong>{' '}
                  · 제위 계승 준비도{' '}
                  <strong className="text-amber-300 font-mono">
                    {safeProfile.crownHeirReadiness ?? 76}/100
                  </strong>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      중전 황후 성함
                    </label>
                    <input
                      type="text"
                      value={empressNameInput}
                      onChange={(e) => setEmpressNameInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      황태자 휘(이름)
                    </label>
                    <input
                      type="text"
                      value={heirNameInput}
                      onChange={(e) => setHeirNameInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 block mb-1">
                      제왕학 전공 분야
                    </label>
                    <select
                      value={heirFocusInput}
                      onChange={(e) => setHeirFocusInput(e.target.value as EmperorHeirFocus)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    >
                      {HEIR_FOCUS_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!isEmperor}
                  onClick={() => {
                    const res = trainEmperorCrownHeir(
                      empressNameInput,
                      heirNameInput,
                      heirFocusInput
                    );
                    onSuccessNotice(res.message);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 text-slate-950 font-black text-xs min-h-[40px]"
                >
                  동궁전 제왕학 훈육 및 준비도 +10
                </button>
              </div>

              {/* Imperial Reign Chronicle (황제 실록) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-sm font-black text-white">대발해 황실 실록 (생활·집무 기록)</h3>
                  <div className="flex items-center gap-1 flex-wrap">
                    {(['전체', '궁중생활', '서류결재', '예산·인사', '칙령반포', '연호결산'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setLogCategoryFilter(cat)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                            logCategoryFilter === cat
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <div
                        key={log.id}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-[11px] font-mono text-amber-300">
                            {log.eraLabel} · {log.category}
                          </div>
                          <div className="text-xs font-bold text-white">{log.title}</div>
                          <div className="text-xs text-slate-400">{log.summary}</div>
                        </div>
                        {log.amountKRW !== undefined && log.amountKRW !== 0 && (
                          <span className="text-xs font-mono font-bold text-amber-300 tabular-nums shrink-0">
                            {log.amountKRW > 0
                              ? `+${log.amountKRW.toLocaleString()}원`
                              : `${log.amountKRW.toLocaleString()}원`}
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-400">해당 분류의 실록 기록이 없습니다.</div>
                  )}
                </div>
              </div>

              {/* Quick Cross-Navigation */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>세율·뉴스·차량 정책 집무실 또는 하위 신분 시뮬레이터로 바로 이동합니다.</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {onGoToDeveloper && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onGoToDeveloper();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center gap-1"
                    >
                      <span>👑 황제 행정 콘솔</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {onOpenRoyalLife && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenRoyalLife();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                    >
                      ⚜️ 황족 인생 보기
                    </button>
                  )}
                  {onOpenCommonerLife && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCommonerLife();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                    >
                      🌾 평민 인생 보기
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
