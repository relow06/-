import React, { useEffect, useMemo, useState } from 'react';
import {
  useSimulationStore,
  COMMONER_JOBS,
  COMMONER_JOB_PAYOUT_KRW,
} from '../store/simulationStore';
import {
  BusinessIndustry,
  BusinessRegistrationKind,
  CommonerJob,
  CompanyScale,
  JobPosting,
  JobPostingCategory,
  JobPostingTerritory,
  RegisteredBusiness,
} from '../types';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Coins,
  FileCheck2,
  LogOut,
  MapPin,
  Megaphone,
  PlusCircle,
  RefreshCw,
  Search,
  Sparkles,
  Store,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';

export type JobCenterModalTab = 'board' | 'business' | 'commoner';

interface JobCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  initialTab?: JobCenterModalTab;
  onOpenCommonerLife?: () => void;
}

type CategoryFilter = '전체' | JobPostingCategory;
type TerritoryFilter = '전체' | JobPostingTerritory;
type ScaleFilter = '전체' | CompanyScale;
type BusinessKindFilter = '전체' | BusinessRegistrationKind;

const CATEGORY_OPTIONS: CategoryFilter[] = ['전체', '구인구직', '일용직', '알바'];
const TERRITORY_OPTIONS: TerritoryFilter[] = ['전체', '발해제국', '대한민국'];
const SCALE_OPTIONS: ScaleFilter[] = [
  '전체',
  '현실 대기업',
  '가상 기업',
  '중소기업',
  '스타트업',
  '자영업',
];

const INDUSTRY_OPTIONS: BusinessIndustry[] = [
  'IT·소프트웨어',
  '모빌리티·운수',
  '외식·카페·맛집',
  '유통·편의점',
  '부동산·건설',
  '제조·무역',
  '콘텐츠·미디어',
  '기타 서비스',
];

const BUSINESS_SCALES: CompanyScale[] = [
  '스타트업',
  '가상 기업',
  '중소기업',
  '현실 대기업',
  '자영업',
];

const ICON_PRESETS = ['🏢', '🚀', '🏪', '☕', '🚕', '🍔', '💻', '🏗️', '⚡', '📑'];

interface BusinessPreset {
  label: string;
  name: string;
  territory: JobPostingTerritory;
  location: string;
  scale: CompanyScale;
  industry: BusinessIndustry;
  icon: string;
  capitalKRW: number;
  projectSummary: string;
  hiringPosition: string;
  hiringCategory: JobPostingCategory;
  hiringPayoutKRW: number;
}

const PRESETS_BY_KIND: Record<BusinessRegistrationKind, BusinessPreset[]> = {
  기업등록: [
    {
      label: '발해 AI 모빌리티(주)',
      name: '발해 AI 모빌리티(주)',
      territory: '발해제국',
      location: '발해제국 일산구 장항동 스마트테크밸리',
      scale: '스타트업',
      industry: 'IT·소프트웨어',
      icon: '🚀',
      capitalKRW: 5000000,
      projectSummary: '고양시 자율주행 관제 및 황실 모빌리티 소프트웨어 개발 법인',
      hiringPosition: '프론트엔드·관제 시스템 개발자',
      hiringCategory: '구인구직',
      hiringPayoutKRW: 950000,
    },
    {
      label: '고양 글로벌 물류(주)',
      name: '고양 글로벌 물류(주)',
      territory: '발해제국',
      location: '발해제국 덕양구 삼송 물류센터 1동',
      scale: '중소기업',
      industry: '모빌리티·운수',
      icon: '🏢',
      capitalKRW: 10000000,
      projectSummary: '발해제국-대한민국 간 초고속 특송 및 콜드체인 물류 기업',
      hiringPosition: '물류 허브 운영 및 배차 매니저',
      hiringCategory: '구인구직',
      hiringPayoutKRW: 820000,
    },
    {
      label: '(주)한강넥스트미디어',
      name: '(주)한강넥스트미디어',
      territory: '대한민국',
      location: '대한민국 서울 마포구 상암동 DMC타워',
      scale: '가상 기업',
      industry: '콘텐츠·미디어',
      icon: '💻',
      capitalKRW: 0,
      projectSummary: '양국 방송 연동 뉴미디어 플랫폼 및 디지털 뉴스 콘텐츠 제작사',
      hiringPosition: '콘텐츠 프로듀서 · 영상 편집자',
      hiringCategory: '구인구직',
      hiringPayoutKRW: 780000,
    },
  ],
  자영업: [
    {
      label: '일산 호수 디저트 카페',
      name: '일산 호수 디저트 카페',
      territory: '발해제국',
      location: '발해제국 일산구 호수로 595 1층',
      scale: '자영업',
      industry: '외식·카페·맛집',
      icon: '☕',
      capitalKRW: 1000000,
      projectSummary: '호수공원 산책객을 위한 스페셜티 커피 & 크로플 전문 매장',
      hiringPosition: '주말 바리스타 및 홀 스태프 알바',
      hiringCategory: '알바',
      hiringPayoutKRW: 450000,
    },
    {
      label: '고양 황금개인택시·운수',
      name: '고양 황금개인택시·운수',
      territory: '발해제국',
      location: '발해제국 일산구 백석역 앞 차고지',
      scale: '자영업',
      industry: '모빌리티·운수',
      icon: '🚕',
      capitalKRW: 0,
      projectSummary: '쏘나타 택시 기반 고양·서울 광역 콜택시 및 VIP 의전 개인사업',
      hiringPosition: '야간 교대 기사 · 배차 보조',
      hiringCategory: '일용직',
      hiringPayoutKRW: 520000,
    },
    {
      label: '화정 수제버거 공방',
      name: '화정 수제버거 공방',
      territory: '발해제국',
      location: '발해제국 덕양구 화정로 52 로데오상가',
      scale: '자영업',
      industry: '외식·카페·맛집',
      icon: '🍔',
      capitalKRW: 1000000,
      projectSummary: '우버잇츠 실시간 주문 대응 100% 소고기 패티 수제버거 전문점',
      hiringPosition: '그릴 조리 및 배달 포장 알바',
      hiringCategory: '알바',
      hiringPayoutKRW: 420000,
    },
  ],
  사업신청: [
    {
      label: 'EV 초급속 충전소 구축 사업',
      name: '일산·덕양 EV 초급속 충전소 구축 사업',
      territory: '발해제국',
      location: '발해제국 일산구 킨텍스 제2주차장 일대',
      scale: '스타트업',
      industry: '모빌리티·운수',
      icon: '⚡',
      capitalKRW: 5000000,
      projectSummary: '350kW 초급속 전기차 충전 스테이션 신설 및 친환경 에너지 사업권 신청',
      hiringPosition: '현장 설비 엔지니어 · 안전요원',
      hiringCategory: '구인구직',
      hiringPayoutKRW: 880000,
    },
    {
      label: '스타벅스·편의점 가맹 개설 신청',
      name: '덕양 창릉 복합상권 리테일 가맹 사업',
      territory: '발해제국',
      location: '발해제국 덕양구 창릉역 중심상가',
      scale: '중소기업',
      industry: '유통·편의점',
      icon: '🏪',
      capitalKRW: 1000000,
      projectSummary: '신도시 거점 24시 스마트 편의점·카페 복합 프랜차이즈 사업 인허가 신청',
      hiringPosition: '매장 오픈 스태프 및 재고 관리',
      hiringCategory: '알바',
      hiringPayoutKRW: 480000,
    },
    {
      label: '수도권 스마트시티 인프라 사업',
      name: '한강-고양 스마트 도로망 연계 프로젝트',
      territory: '대한민국',
      location: '대한민국 서울 강서구 마곡 ~ 자유로 구간',
      scale: '가상 기업',
      industry: '부동산·건설',
      icon: '🏗️',
      capitalKRW: 0,
      projectSummary: '발해제국-대한민국 자유로 직결 스마트 교통 관제 및 휴게소 개발 사업',
      hiringPosition: '인프라 현장 시공 보조 일용직',
      hiringCategory: '일용직',
      hiringPayoutKRW: 550000,
    },
  ],
};

function getScaleBadgeClasses(scale: CompanyScale): string {
  switch (scale) {
    case '현실 대기업':
      return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
    case '가상 기업':
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    case '중소기업':
      return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
    case '스타트업':
      return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
    case '자영업':
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  }
}

function getCategoryBadgeClasses(category: JobPostingCategory): string {
  switch (category) {
    case '구인구직':
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    case '일용직':
      return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
    case '알바':
      return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
  }
}

function getBusinessKindBadgeClasses(kind: BusinessRegistrationKind): string {
  switch (kind) {
    case '기업등록':
      return 'bg-indigo-500/20 text-indigo-300 border-indigo-400/50';
    case '자영업':
      return 'bg-rose-500/20 text-rose-300 border-rose-400/50';
    case '사업신청':
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
  }
}

export const JobCenterModal: React.FC<JobCenterModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  initialTab = 'board',
  onOpenCommonerLife,
}) => {
  const {
    currentUser,
    isDeveloper,
    transactions,
    jobPostings,
    businesses,
    updateUserJob,
    hireFromJobPosting,
    resignCompanyJob,
    generateMoreJobPostings,
    performCommonerJobWork,
    registerBusiness,
    operateBusiness,
    toggleBusinessHiring,
    deleteBusiness,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<JobCenterModalTab>(initialTab);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('전체');
  const [territoryFilter, setTerritoryFilter] = useState<TerritoryFilter>('전체');
  const [scaleFilter, setScaleFilter] = useState<ScaleFilter>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [isWorking, setIsWorking] = useState(false);

  // Business Registration / Self-Employed / Project Application state
  const [bizKind, setBizKind] = useState<BusinessRegistrationKind>('기업등록');
  const [bizName, setBizName] = useState('');
  const [bizTerritory, setBizTerritory] = useState<JobPostingTerritory>('발해제국');
  const [bizLocation, setBizLocation] = useState('발해제국 일산구 중앙로');
  const [bizScale, setBizScale] = useState<CompanyScale>('스타트업');
  const [bizIndustry, setBizIndustry] = useState<BusinessIndustry>('IT·소프트웨어');
  const [bizIcon, setBizIcon] = useState('🏢');
  const [bizCapitalKRW, setBizCapitalKRW] = useState<number>(0);
  const [bizSummary, setBizSummary] = useState('');
  const [assumeOwnerJob, setAssumeOwnerJob] = useState<boolean>(true);
  const [hiringEnabled, setHiringEnabled] = useState<boolean>(true);
  const [hiringCategory, setHiringCategory] = useState<JobPostingCategory>('구인구직');
  const [hiringPosition, setHiringPosition] = useState('운영 매니저 · 신입/경력');
  const [hiringPayoutKRW, setHiringPayoutKRW] = useState<number>(620000);
  const [bizFilterKind, setBizFilterKind] = useState<BusinessKindFilter>('전체');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const handleChangeBizKind = (nextKind: BusinessRegistrationKind) => {
    setBizKind(nextKind);
    if (nextKind === '기업등록') {
      setBizIcon('🏢');
      if (bizScale === '자영업') setBizScale('스타트업');
      setHiringCategory('구인구직');
      setHiringPosition('신입/경력 운영 매니저');
    } else if (nextKind === '자영업') {
      setBizIcon('🏪');
      setBizScale('자영업');
      setHiringCategory('알바');
      setHiringPosition('매장 매니저 · 스태프 알바');
    } else {
      setBizIcon('📑');
      if (bizScale === '자영업') setBizScale('스타트업');
      setHiringCategory('구인구직');
      setHiringPosition('프로젝트 전담 실무자');
    }
  };

  const applyPreset = (preset: BusinessPreset) => {
    setBizName(preset.name);
    setBizTerritory(preset.territory);
    setBizLocation(preset.location);
    setBizScale(preset.scale);
    setBizIndustry(preset.industry);
    setBizIcon(preset.icon);
    setBizCapitalKRW(preset.capitalKRW);
    setBizSummary(preset.projectSummary);
    setHiringPosition(preset.hiringPosition);
    setHiringCategory(preset.hiringCategory);
    setHiringPayoutKRW(preset.hiringPayoutKRW);
    onSuccessNotice(`✨ [${preset.label}] 양식이 입력되었습니다. 내용을 확인 후 등록하세요.`);
  };

  const filteredPostings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobPostings.filter((p) => {
      if (categoryFilter !== '전체' && p.category !== categoryFilter) return false;
      if (territoryFilter !== '전체' && p.territory !== territoryFilter) return false;
      if (scaleFilter !== '전체' && p.companyScale !== scaleFilter) return false;
      if (!q) return true;
      return (
        p.companyName.toLowerCase().includes(q) ||
        p.positionTitle.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.companyScale.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [jobPostings, categoryFilter, territoryFilter, scaleFilter, searchQuery]);

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((b) =>
      bizFilterKind === '전체' ? true : b.kind === bizFilterKind
    );
  }, [businesses, bizFilterKind]);

  if (!isOpen) return null;

  const activeJob: CommonerJob = currentUser.job || '평민(무직업)';
  const activeJobInfo =
    COMMONER_JOBS.find((j) => j.id === activeJob) || COMMONER_JOBS[0];
  const isCompanyEmployed = Boolean(
    currentUser.employedCompanyName && currentUser.employedPayoutKRW
  );
  const currentWorkPayout = isCompanyEmployed
    ? (currentUser.employedPayoutKRW as number)
    : COMMONER_JOB_PAYOUT_KRW;

  const myJobLogs = transactions
    .filter(
      (t) =>
        t.userId === currentUser.id &&
        (t.type === 'job_income' || t.type === 'business_revenue')
    )
    .slice(0, 6);

  const handleSelectJob = (job: CommonerJob) => {
    const res = updateUserJob(currentUser.id, job);
    if (res.success) {
      onSuccessNotice(res.message);
    }
  };

  const handleHirePosting = (posting: JobPosting) => {
    const res = hireFromJobPosting(posting.id);
    if (res.success) {
      onSuccessNotice(res.message);
    }
  };

  const handleResign = () => {
    const res = resignCompanyJob();
    if (res.success) {
      onSuccessNotice(res.message);
    }
  };

  const handleRefreshPostings = () => {
    const res = generateMoreJobPostings();
    if (res.success) {
      onSuccessNotice(res.message);
    }
  };

  const handleWorkShift = () => {
    if (isWorking) return;
    setIsWorking(true);
    setTimeout(() => {
      const res = performCommonerJobWork();
      setIsWorking(false);
      onSuccessNotice(res.message);
    }, 550);
  };

  const handleSubmitBusiness = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerBusiness({
      kind: bizKind,
      name: bizName,
      territory: bizTerritory,
      location: bizLocation,
      scale: bizKind === '자영업' ? '자영업' : bizScale,
      industry: bizIndustry,
      icon: bizIcon,
      capitalKRW: bizCapitalKRW,
      projectSummary: bizSummary,
      hiringEnabled,
      hiringPosition,
      hiringCategory,
      hiringPayoutKRW,
      assumeOwnerJob,
    });
    onSuccessNotice(res.message);
    if (res.success) {
      setBizName('');
      setBizSummary('');
    }
  };

  const handleOperateBiz = (biz: RegisteredBusiness) => {
    const res = operateBusiness(biz.id);
    onSuccessNotice(res.message);
  };

  const handleToggleBizHiring = (biz: RegisteredBusiness) => {
    const res = toggleBusinessHiring(biz.id);
    onSuccessNotice(res.message);
  };

  const handleDeleteBiz = (biz: RegisteredBusiness) => {
    const res = deleteBusiness(biz.id);
    onSuccessNotice(res.message);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950/90 sticky top-0 z-20 backdrop-blur space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 flex-wrap">
                  <span>발해제국 · 대한민국 통합 채용·창업센터</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                    구인구직 · 기업등록 · 자영업 · 사업신청
                  </span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5 truncate">
                  취업 지원부터 내 법인 설립·자영업 개업·정부/신규 사업신청 및 채용공고 게시까지 한 번에 진행
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {onOpenCommonerLife && (
                <button
                  type="button"
                  onClick={onOpenCommonerLife}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-400 hover:text-slate-950 border border-emerald-400/50 text-emerald-300 font-black text-xs transition-colors min-h-[40px]"
                >
                  <span>🌾</span>
                  <span>동양식 평민 인생</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 3 Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('board')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 min-h-[38px] border shrink-0 ${
                activeTab === 'board'
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>구인구직 · 일용직 · 알바 채용관 ({jobPostings.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('business')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 min-h-[38px] border shrink-0 ${
                activeTab === 'business'
                  ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>🏢 기업등록 · 자영업 · 사업신청 ({businesses.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('commoner')}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 min-h-[38px] border shrink-0 ${
                activeTab === 'commoner'
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/60 shadow-sm'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <span>👑 제국 직종 · 황제 ({COMMONER_JOBS.length}종)</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Active Citizen & Work Action Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40 border-2 border-cyan-500/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-300">
                  {currentUser.nickname}님 현재 소속:
                </span>
                {isCompanyEmployed ? (
                  <>
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 text-xs font-black">
                      {currentUser.employedTerritory === '발해제국' ? '👑 발해제국' : '🇰🇷 대한민국'} ·{' '}
                      {currentUser.employedCompanyName}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 border border-slate-700 text-[11px] font-bold">
                      {currentUser.employedScale} · {currentUser.employedCategory}
                    </span>
                  </>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 text-xs font-black">
                    {activeJobInfo.icon} {activeJobInfo.name}
                  </span>
                )}
                <span className="text-[11px] font-mono text-amber-300 font-bold">
                  보유 잔액:{' '}
                  {isDeveloper
                    ? '∞ (황제 국고)'
                    : `${currentUser.balance.toLocaleString()}원`}
                </span>
              </div>
              <p className="text-xs text-slate-300 truncate">
                {isCompanyEmployed
                  ? `재직 직무: ${currentUser.employedPosition} (연계 활동: ${activeJobInfo.icon} ${activeJobInfo.name})`
                  : activeJobInfo.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              {isCompanyEmployed && (
                <button
                  type="button"
                  onClick={handleResign}
                  className="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-rose-950/70 hover:text-rose-200 border border-slate-700 hover:border-rose-500/40 text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors min-h-[46px]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>퇴사하기</span>
                </button>
              )}

              <button
                type="button"
                disabled={isWorking}
                onClick={handleWorkShift}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25 transition-all active:scale-95 disabled:opacity-60 min-h-[46px]"
              >
                {isWorking ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>
                      [{isCompanyEmployed ? currentUser.employedCompanyName : activeJobInfo.name}] 근무 수행 중...
                    </span>
                  </>
                ) : (
                  <>
                    <Coins className="w-4 h-4" />
                    <span>
                      출근해서 급여/일당 +{currentWorkPayout.toLocaleString()}원 받기
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {activeTab === 'board' && (
            <div className="space-y-4">
              {/* Filter Bar */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 justify-between">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="회사명(삼성·현대·EM오토·스타벅스·쿠팡 등), 직무, 지역 검색..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveTab('business')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>기업·자영업·사업신청</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRefreshPostings}
                      className="px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/50 text-indigo-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors min-h-[38px]"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>새 공고 불러오기</span>
                    </button>
                  </div>
                </div>

                {/* Category + Territory + Scale filters */}
                <div className="flex flex-col gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-400 font-bold w-14 shrink-0">고용형태</span>
                    {CATEGORY_OPTIONS.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                          categoryFilter === cat
                            ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                    <span className="text-slate-700 mx-1 hidden sm:inline">|</span>
                    <span className="text-slate-400 font-bold ml-0 sm:ml-1 shrink-0">국가</span>
                    {TERRITORY_OPTIONS.map((ter) => (
                      <button
                        key={ter}
                        type="button"
                        onClick={() => setTerritoryFilter(ter)}
                        className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                          territoryFilter === ter
                            ? 'bg-amber-500/25 text-amber-200 border-amber-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {ter === '발해제국' ? '👑 발해제국' : ter === '대한민국' ? '🇰🇷 대한민국' : '전체'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-400 font-bold w-14 shrink-0">기업규모</span>
                    {SCALE_OPTIONS.map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setScaleFilter(sc)}
                        className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                          scaleFilter === sc
                            ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Postings Grid */}
              <div className="flex items-center justify-between gap-2 text-xs px-0.5 flex-wrap">
                <span className="font-bold text-slate-300">
                  모집 중인 공고 <span className="text-cyan-400 font-mono">{filteredPostings.length}</span>건 (카드를 클릭하면 바로 취직됩니다)
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('business')}
                  className="text-emerald-300 hover:text-emerald-200 font-bold underline underline-offset-2"
                >
                  🏢 내 기업·자영업 등록하고 채용공고 올리기 →
                </button>
              </div>

              {filteredPostings.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center text-xs text-slate-400 space-y-2">
                  <p>조건에 맞는 채용 공고가 없습니다.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('전체');
                      setTerritoryFilter('전체');
                      setScaleFilter('전체');
                      setSearchQuery('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-cyan-300 font-bold hover:bg-slate-700"
                  >
                    필터 초기화
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredPostings.map((posting) => {
                    const isHiredHere = currentUser.employedPostingId === posting.id;
                    return (
                      <button
                        key={posting.id}
                        type="button"
                        onClick={() => handleHirePosting(posting)}
                        className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 group cursor-pointer ${
                          isHiredHere
                            ? 'bg-emerald-950/35 border-emerald-400 ring-1 ring-emerald-400 shadow-lg shadow-emerald-500/15'
                            : 'bg-slate-950/80 border-slate-800 hover:border-cyan-400/70 hover:bg-slate-900/90'
                        }`}
                      >
                        <div className="space-y-2.5">
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-md border font-black ${
                                  posting.territory === '발해제국'
                                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                                    : 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                                }`}
                              >
                                {posting.territory === '발해제국' ? '👑 발해제국' : '🇰🇷 대한민국'}
                              </span>
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-md border font-black ${getCategoryBadgeClasses(
                                  posting.category
                                )}`}
                              >
                                {posting.category}
                              </span>
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-md border font-bold ${getScaleBadgeClasses(
                                  posting.companyScale
                                )}`}
                              >
                                {posting.companyScale}
                              </span>
                              {posting.urgent && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40 font-black">
                                  급구
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {posting.postedAgo}
                            </span>
                          </div>

                          {/* Company + Position */}
                          <div className="flex items-start gap-2.5">
                            <span className="text-2xl leading-none mt-0.5 shrink-0">
                              {posting.badgeIcon}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-cyan-300 truncate">
                                {posting.companyName}
                              </div>
                              <div className="text-sm font-black text-white leading-snug mt-0.5">
                                {posting.positionTitle}
                              </div>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                            {posting.description}
                          </p>

                          <div className="flex items-center gap-3 text-[11px] text-slate-400 flex-wrap">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                              <span>{posting.location}</span>
                            </span>
                            <span className="text-slate-500">· {posting.requirements}</span>
                          </div>
                        </div>

                        {/* Bottom Pay + Click to Hire */}
                        <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-black text-emerald-400">
                            {posting.payLabel}
                          </span>
                          {isHiredHere ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 text-[11px] font-black shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              현재 재직 중
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 group-hover:bg-cyan-400 text-cyan-300 group-hover:text-slate-950 border border-cyan-500/40 text-[11px] font-black transition-colors shrink-0">
                              클릭 즉시 취직 →
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'business' && (
            <div className="space-y-6">
              {/* 3 Sub-Mode Selector: 기업등록란 / 자영업 / 사업신청란 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleChangeBizKind('기업등록')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    bizKind === '기업등록'
                      ? 'bg-indigo-500/20 border-indigo-400 ring-1 ring-indigo-400 text-white shadow-lg shadow-indigo-500/15'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-sm">
                    <Building2 className="w-4 h-4 text-indigo-300" />
                    <span>🏢 기업등록란</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    법인·스타트업·중소·가상기업 설립 (사업자번호 XXX-81-XXXXX)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleChangeBizKind('자영업')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    bizKind === '자영업'
                      ? 'bg-rose-500/20 border-rose-400 ring-1 ring-rose-400 text-white shadow-lg shadow-rose-500/15'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-sm">
                    <Store className="w-4 h-4 text-rose-300" />
                    <span>🏪 자영업 등록란</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    개인사업자·카페·식당·개인택시·점포 (사업자번호 XXX-24-XXXXX)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleChangeBizKind('사업신청')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    bizKind === '사업신청'
                      ? 'bg-emerald-500/20 border-emerald-400 ring-1 ring-emerald-400 text-white shadow-lg shadow-emerald-500/15'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-sm">
                    <FileCheck2 className="w-4 h-4 text-emerald-300" />
                    <span>📑 사업신청란</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    제국·정부 인허가 프로젝트 · 프랜차이즈 개설 (BAL/KOR-APP-XXXX)
                  </p>
                </button>
              </div>

              {/* Registration Form */}
              <form
                onSubmit={handleSubmitBusiness}
                className="p-4 sm:p-5 rounded-2xl bg-slate-950/85 border border-slate-800 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-white flex items-center gap-2">
                      <span>
                        {bizKind === '기업등록'
                          ? '🏢 신규 법인 · 기업등록 신청서'
                          : bizKind === '자영업'
                          ? '🏪 자영업 · 개인사업자 개업 신고서'
                          : '📑 신규 사업 · 인허가 프로젝트 신청서'}
                      </span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      등록 즉시 사업자번호가 발급되며 영업 수익 정산 및 채용관 연동이 가능합니다.
                    </p>
                  </div>

                  {/* Quick 1-tap Presets */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-slate-400 font-bold">원클릭 양식:</span>
                    {PRESETS_BY_KIND[bizKind].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-cyan-300 transition-colors"
                      >
                        {preset.icon} {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">
                      {bizKind === '기업등록'
                        ? '기업명 (법인상호) *'
                        : bizKind === '자영업'
                        ? '상호명 (매장/점포명) *'
                        : '신청 사업명 (프로젝트명) *'}
                    </label>
                    <input
                      type="text"
                      value={bizName}
                      onChange={(e) => setBizName(e.target.value)}
                      placeholder={
                        bizKind === '기업등록'
                          ? '예: 발해넥스트테크(주)'
                          : bizKind === '자영업'
                          ? '예: 일산 호수공원 커피숍'
                          : '예: 고양 스마트 모빌리티 구축 사업'
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">관할 국가 *</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['발해제국', '대한민국'] as JobPostingTerritory[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setBizTerritory(t)}
                          className={`py-2 px-2 rounded-xl font-bold border text-xs transition-colors ${
                            bizTerritory === t
                              ? 'bg-amber-500/20 text-amber-200 border-amber-400'
                              : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                          }`}
                        >
                          {t === '발해제국' ? '👑 발해제국' : '🇰🇷 대한민국'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">사업장 소재지 *</label>
                    <input
                      type="text"
                      value={bizLocation}
                      onChange={(e) => setBizLocation(e.target.value)}
                      placeholder="예: 발해제국 일산구 중앙로 1200"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">업종 분류</label>
                    <select
                      value={bizIndustry}
                      onChange={(e) => setBizIndustry(e.target.value as BusinessIndustry)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                    >
                      {INDUSTRY_OPTIONS.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">기업 · 사업 규모</label>
                    {bizKind === '자영업' ? (
                      <div className="w-full px-3 py-2 rounded-xl bg-slate-900/70 border border-rose-500/40 text-rose-300 font-bold">
                        🏪 자영업 (개인사업자 고정)
                      </div>
                    ) : (
                      <select
                        value={bizScale}
                        onChange={(e) => setBizScale(e.target.value as CompanyScale)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                      >
                        {BUSINESS_SCALES.map((sc) => (
                          <option key={sc} value={sc}>
                            {sc}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">
                      초기 자본금 (원 · 0원 무자본 가능)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={100000}
                      value={bizCapitalKRW}
                      onChange={(e) => setBizCapitalKRW(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono focus:outline-none focus:border-emerald-400"
                    />
                    <div className="flex items-center gap-1 flex-wrap pt-1">
                      {[
                        { label: '0원', val: 0 },
                        { label: '100만', val: 1000000 },
                        { label: '500만', val: 5000000 },
                        { label: '1,000만', val: 10000000 },
                      ].map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => setBizCapitalKRW(chip.val)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors ${
                            bizCapitalKRW === chip.val
                              ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400'
                              : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Icon & Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-300 block">대표 아이콘</label>
                    <div className="flex items-center gap-1 flex-wrap">
                      {ICON_PRESETS.map((ic) => (
                        <button
                          key={ic}
                          type="button"
                          onClick={() => setBizIcon(ic)}
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center text-base transition-all ${
                            bizIcon === ic
                              ? 'bg-emerald-500/25 border-emerald-400 scale-105'
                              : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          {ic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-1">
                    <label className="font-bold text-slate-300 block">
                      {bizKind === '사업신청' ? '사업 신청 계획서 요약' : '사업 아이템 / 매장 소개'}
                    </label>
                    <input
                      type="text"
                      value={bizSummary}
                      onChange={(e) => setBizSummary(e.target.value)}
                      placeholder="예: 고양시 전역 우버잇츠·모빌리티와 연계해 즉시 수익을 내는 혁신 사업장입니다."
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                {/* Options: CEO Immediate Takeover & Auto Hiring Post */}
                <div className="p-3.5 rounded-xl bg-slate-900/75 border border-slate-800 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={assumeOwnerJob}
                        onChange={(e) => setAssumeOwnerJob(e.target.checked)}
                        className="w-4 h-4 accent-emerald-400 rounded"
                      />
                      <span className="font-bold text-slate-200">
                        {bizKind === '기업등록'
                          ? '대표이사(CEO)로 즉시 취임하기'
                          : bizKind === '자영업'
                          ? '자영업 대표 사장님으로 즉시 취임하기'
                          : '사업 총괄 책임자로 즉시 취임하기'}
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hiringEnabled}
                        onChange={(e) => setHiringEnabled(e.target.checked)}
                        className="w-4 h-4 accent-cyan-400 rounded"
                      />
                      <span className="font-bold text-cyan-300">
                        구인구직·일용직·알바 채용관에 직원 모집 공고 동시 등록
                      </span>
                    </label>
                  </div>

                  {hiringEnabled && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 block">모집 형태</label>
                        <select
                          value={hiringCategory}
                          onChange={(e) => setHiringCategory(e.target.value as JobPostingCategory)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        >
                          <option value="구인구직">구인구직 (정규·계약직)</option>
                          <option value="일용직">일용직 (당일 정산)</option>
                          <option value="알바">알바 (단기·시프트)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 block">모집 직무명</label>
                        <input
                          type="text"
                          value={hiringPosition}
                          onChange={(e) => setHiringPosition(e.target.value)}
                          placeholder="예: 매장 매니저 · 홀 서빙"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 block">1회 근무 급여 (원)</label>
                        <input
                          type="number"
                          min={350000}
                          step={50000}
                          value={hiringPayoutKRW}
                          onChange={(e) =>
                            setHiringPayoutKRW(Math.max(350000, Number(e.target.value) || 350000))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] text-slate-400">
                    예상 회당 정산 수익:{' '}
                    <strong className="text-emerald-400 font-mono">
                      +
                      {(
                        (bizKind === '기업등록' ? 850000 : bizKind === '사업신청' ? 780000 : 580000) +
                        Math.min(800000, Math.floor((bizCapitalKRW || 0) * 0.015))
                      ).toLocaleString()}
                      원
                    </strong>{' '}
                    / 정산 1회
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>
                      {bizKind === '기업등록'
                        ? '기업 등록 및 사업자번호 발급'
                        : bizKind === '자영업'
                        ? '자영업 개업 및 사업자등록'
                        : '사업 신청서 제출 (즉시 승인)'}
                    </span>
                  </button>
                </div>
              </form>

              {/* Registered Businesses Directory */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-black text-white">
                      등록된 기업 · 자영업 · 사업신청 현황 ({filteredBusinesses.length}개)
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                    {(['전체', '기업등록', '자영업', '사업신청'] as BusinessKindFilter[]).map(
                      (k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setBizFilterKind(k)}
                          className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                            bizFilterKind === k
                              ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                          }`}
                        >
                          {k}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {filteredBusinesses.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 text-center text-xs text-slate-500">
                    해당 분류에 등록된 사업장이 없습니다. 위 양식에서 첫 번째 기업·자영업·사업을 등록해 보세요!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredBusinesses.map((biz) => {
                      const canManage = biz.ownerId === currentUser.id || isDeveloper;
                      return (
                        <div
                          key={biz.id}
                          className="p-4 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span
                                  className={`text-[10px] px-2 py-0.5 rounded-md border font-black ${getBusinessKindBadgeClasses(
                                    biz.kind
                                  )}`}
                                >
                                  {biz.kind}
                                </span>
                                <span
                                  className={`text-[10px] px-2 py-0.5 rounded-md border font-black ${
                                    biz.territory === '발해제국'
                                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                                      : 'bg-sky-500/15 text-sky-300 border-sky-500/40'
                                  }`}
                                >
                                  {biz.territory === '발해제국' ? '👑 발해제국' : '🇰🇷 대한민국'}
                                </span>
                                <span
                                  className={`text-[10px] px-2 py-0.5 rounded-md border font-bold ${getScaleBadgeClasses(
                                    biz.scale
                                  )}`}
                                >
                                  {biz.scale}
                                </span>
                              </div>
                              <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 font-black">
                                {biz.status}
                              </span>
                            </div>

                            <div className="flex items-start gap-2.5">
                              <span className="text-2xl leading-none mt-0.5 shrink-0">
                                {biz.icon}
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-black text-white truncate">
                                  {biz.name}
                                </div>
                                <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap mt-0.5">
                                  <span className="font-mono text-cyan-300">
                                    No. {biz.businessNumber}
                                  </span>
                                  <span>· {biz.industry}</span>
                                  <span>· 대표: {biz.ownerNickname}</span>
                                </div>
                              </div>
                            </div>

                            <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                              {biz.projectSummary}
                            </p>

                            <div className="flex items-center gap-2 text-[11px] text-slate-400">
                              <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                              <span className="truncate">{biz.location}</span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/90 text-[11px]">
                              <div>
                                <span className="text-slate-500 block">자본금</span>
                                <span className="font-mono font-bold text-slate-200">
                                  {biz.capitalKRW === 0
                                    ? '무자본'
                                    : `${biz.capitalKRW.toLocaleString()}원`}
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-500 block">1회 정산수익</span>
                                <span className="font-mono font-black text-emerald-400">
                                  +{biz.revenuePerCycleKRW.toLocaleString()}원
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-500 block">
                                  누적 ({biz.operationCount}회)
                                </span>
                                <span className="font-mono font-bold text-amber-300">
                                  {biz.totalEarnedKRW.toLocaleString()}원
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                            {canManage ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleOperateBiz(biz)}
                                  className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/50 text-emerald-200 font-black text-[11px] flex items-center gap-1 transition-colors"
                                >
                                  <Coins className="w-3.5 h-3.5" />
                                  <span>
                                    {biz.kind === '자영업'
                                      ? '일매출 정산'
                                      : biz.kind === '사업신청'
                                      ? '성과 정산'
                                      : '영업 정산'}{' '}
                                    (+{biz.revenuePerCycleKRW.toLocaleString()}원)
                                  </span>
                                </button>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleBizHiring(biz)}
                                    className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                                      biz.hiringEnabled
                                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50 hover:bg-cyan-500/30'
                                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                                    }`}
                                  >
                                    <Megaphone className="w-3 h-3" />
                                    <span>
                                      {biz.hiringEnabled ? '채용공고 내리기' : '채용공고 올리기'}
                                    </span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleDeleteBiz(biz)}
                                    className="p-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition-colors"
                                    title="폐업 · 사업 해지"
                                    aria-label="폐업 및 사업 해지"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </>
                            ) : (
                              <span className="text-[11px] text-slate-500">
                                {biz.ownerNickname}님 대표 사업장 ·{' '}
                                {biz.hiringEnabled
                                  ? '채용관 모집 중 (구인구직 탭에서 지원 가능)'
                                  : '비공개 영업 중'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'commoner' && (
            /* 12 Commoner Jobs Grid */
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">
                  제국 직종 선택 (👑 황제 포함 {COMMONER_JOBS.length}종 · 1회 근무당 {COMMONER_JOB_PAYOUT_KRW.toLocaleString()}원)
                </span>
                <span className="text-[11px] text-slate-400">
                  원하는 직업을 클릭해 즉시 전직하세요
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {COMMONER_JOBS.map((job) => {
                  const isSelected = !isCompanyEmployed && activeJob === job.id;
                  const isEmperorJob = job.id === '황제';
                  return (
                    <button
                      key={job.id}
                      type="button"
                      onClick={() => handleSelectJob(job.id)}
                      className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? isEmperorJob
                            ? 'bg-amber-950/45 border-amber-400 ring-1 ring-amber-400 shadow-lg shadow-amber-500/15'
                            : 'bg-cyan-950/40 border-cyan-400 ring-1 ring-cyan-400 shadow-lg shadow-cyan-500/10'
                          : isEmperorJob
                          ? 'bg-amber-950/20 border-amber-500/40 hover:border-amber-400'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{job.icon}</span>
                            <div>
                              <span className="text-sm font-black text-white block">
                                {job.name}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-semibold">
                                {job.badge}
                              </span>
                            </div>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                          )}
                        </div>

                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {job.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400 font-medium">근무 수익</span>
                        <span className="font-mono font-black text-emerald-400">
                          +{job.payoutKRW.toLocaleString()}원
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Recent Job Earnings & Business Revenue Log */}
          <div className="space-y-2 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>최근 취업 · 급여 · 기업·자영업 수익 활동 내역</span>
            </div>

            {myJobLogs.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/70 text-center text-xs text-slate-500">
                아직 직업·사업 활동 내역이 없습니다. 채용 공고로 취직하거나 내 기업·자영업을 등록해 보세요!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {myJobLogs.map((log) => {
                  const safeAmt = Number.isFinite(Number(log.amount)) && !Object.is(Number(log.amount), -0) ? Number(log.amount) : 0;
                  const parsedTime = Date.parse(log.timestamp);
                  const timeLabel = Number.isNaN(parsedTime)
                    ? '시각 미상'
                    : new Date(parsedTime).toLocaleTimeString('ko-KR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      });
                  return (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-white block truncate">
                          {log.title}
                        </span>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {log.details}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {timeLabel}
                        </span>
                      </div>
                      <span
                        className={`font-mono font-black shrink-0 ${
                          safeAmt < 0 ? 'text-amber-300' : 'text-emerald-400'
                        }`}
                      >
                        {safeAmt > 0
                          ? `+${safeAmt.toLocaleString()}원`
                          : safeAmt < 0
                          ? `${safeAmt.toLocaleString()}원`
                          : '완료'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
