import React from 'react';
import {
  useSimulationStore,
  COMMONER_JOBS,
  BALHAE_FLAG_PATH,
  HYUNDAI_LOGO_PATH,
  RENAULT_LOGO_PATH,
  CHEVROLET_LOGO_PATH,
  BUICK_LOGO_PATH,
  isHouseOwnedOrGranted,
} from '../store/simulationStore';
import {
  Car,
  ShoppingBag,
  Store,
  ShieldCheck,
  Crown,
  ArrowRightLeft,
  Globe,
  Share2,
  Compass,
  Sun,
  Moon,
  Home,
  Briefcase,
  Coffee,
  Receipt,
} from 'lucide-react';

interface NavbarProps {
  currentTab: 'showroom' | 'drive' | 'market' | 'realestate' | 'myhome' | 'garage' | 'developer';
  onSelectTab: (tab: 'showroom' | 'drive' | 'market' | 'realestate' | 'myhome' | 'garage' | 'developer') => void;
  onOpenAuth: () => void;
  onOpenShare: () => void;
  onOpenJobs: () => void;
  onOpenLeisure: () => void;
  onOpenBuddhist: () => void;
  onToggleBuddhist: () => void;
  onOpenTaxCenter: () => void;
  onOpenShamanFortune: () => void;
  onOpenEmperorLife?: () => void;
  onOpenRoyalLife?: () => void;
  onOpenCommonerLife?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenAuth,
  onOpenShare,
  onOpenJobs,
  onOpenLeisure,
  onOpenBuddhist,
  onToggleBuddhist,
  onOpenTaxCenter,
  onOpenShamanFortune,
  onOpenEmperorLife,
  onOpenRoyalLife,
  onOpenCommonerLife,
}) => {
  const { currentUser, isDeveloper, ownedCars, usedListings, houses, theme, toggleTheme, buddhistLifestyle, taxBills } = useSimulationStore();
  const currentJobName = currentUser.job || '평민(무직업)';
  const currentJobMeta = COMMONER_JOBS.find((j) => j.id === currentJobName) || COMMONER_JOBS[0];

  const myCarsCount = ownedCars.filter((c) => c.ownerId === currentUser.id).length;
  const activeMarketCount = usedListings.filter((l) => !l.isSold).length;
  const myHouses = houses.filter((h) => isHouseOwnedOrGranted(h, currentUser));
  const myHousesCount = myHouses.length;
  const unpaidTaxCount = taxBills.filter((b) => b.userId === currentUser.id && b.status === 'unpaid').length;

  const isDark = theme === 'dark';

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-3 h-14 sm:h-16 min-w-0">
            {/* Zone 1: Wordmark with Balhae Imperial Flag */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onSelectTab('showroom')}
                className="flex items-center gap-2 text-left group focus:outline-none min-h-[44px]"
              >
                <div className="relative overflow-hidden rounded-md border border-amber-400/50 shadow-sm shrink-0">
                  <img
                    src={BALHAE_FLAG_PATH}
                    alt="대발해제국 국기"
                    referrerPolicy="no-referrer"
                    className="h-6 sm:h-7 w-auto object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-base lg:text-lg font-black tracking-tight text-white whitespace-nowrap flex items-center gap-1.5">
                    <span>대발해제국 인생서버</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-400/30 hidden xl:inline">
                      고양특례시
                    </span>
                  </span>
                  <span className="text-[10px] text-amber-300 font-mono hidden sm:inline leading-none font-bold">
                    BALHAE EMPIRE LIFE SERVER
                  </span>
                </div>
              </button>
            </div>

            {/* Zone 2: Navigation Links (Desktop) */}
            <nav className="hidden md:flex items-center gap-3 lg:gap-5 text-xs lg:text-sm font-medium min-w-0 flex-1 overflow-x-auto scrollbar-none px-1">
              <button
                onClick={() => onSelectTab('showroom')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'showroom'
                    ? 'text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-300 hover:text-white border-transparent'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>공식 전시장</span>
              </button>

              <button
                onClick={() => onSelectTab('drive')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'drive'
                    ? 'text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-300 hover:text-cyan-300 border-transparent'
                }`}
              >
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>고양시 로드 드라이브</span>
                <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                  GPS
                </span>
              </button>

              <button
                onClick={() => onSelectTab('market')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'market'
                    ? 'text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-300 hover:text-white border-transparent'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>중고차 장터</span>
                {activeMarketCount > 0 && (
                  <span className="ml-0.5 text-[11px] font-mono tabular-nums text-slate-400">
                    ({activeMarketCount})
                  </span>
                )}
              </button>

              <button
                onClick={() => onSelectTab('realestate')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'realestate'
                    ? 'text-indigo-400 border-indigo-400 font-semibold'
                    : 'text-slate-300 hover:text-indigo-300 border-transparent'
                }`}
              >
                <Store className="w-4 h-4 text-indigo-400" />
                <span>부동산 거래소</span>
                <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-indigo-950 border border-indigo-500/40 text-indigo-300">
                  매매
                </span>
              </button>

              {/* My House Tab (User requirement: "집 산 기준으로 내 집 버튼 만들기 그곳에서 내 집 방 보여주기") */}
              <button
                onClick={() => onSelectTab('myhome')}
                className={`flex items-center gap-1.5 py-2 transition-all whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'myhome'
                    ? 'text-amber-400 border-amber-400 font-black'
                    : myHousesCount > 0
                    ? 'text-amber-300 hover:text-amber-200 border-transparent font-bold'
                    : 'text-slate-400 hover:text-slate-200 border-transparent'
                }`}
              >
                <div className="relative">
                  <Home className={`w-4 h-4 ${myHousesCount > 0 ? 'text-amber-400' : ''}`} />
                  {myHousesCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </div>
                <span>내 집</span>
                {myHousesCount > 0 ? (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 font-extrabold shadow-sm">
                    {myHousesCount}채
                  </span>
                ) : (
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-slate-800/80 text-slate-500">
                    미보유
                  </span>
                )}
              </button>

              <button
                onClick={() => onSelectTab('garage')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'garage'
                    ? 'text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-300 hover:text-white border-transparent'
                }`}
              >
                <Car className="w-4 h-4" />
                <span>내 차고</span>
                {myCarsCount > 0 && (
                  <span className="ml-0.5 text-[11px] font-mono tabular-nums text-slate-400">
                    ({myCarsCount})
                  </span>
                )}
              </button>

              <button
                onClick={() => onSelectTab('developer')}
                className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 border-b-2 min-h-[44px] ${
                  currentTab === 'developer'
                    ? 'text-amber-400 border-amber-400 font-semibold'
                    : 'text-slate-300 hover:text-amber-300 border-transparent'
                }`}
              >
                <Crown className="w-4 h-4 text-amber-400" />
                <span>황제 집무실 👑</span>
              </button>
            </nav>

            {/* Zone 3: Job Center, Site URL button & Current User */}
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 md:flex-initial md:max-w-[52%] justify-end">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none min-w-0 py-1 [&>*]:shrink-0">
              {/* Job Center & Company Recruitment Button */}
              <button
                onClick={onOpenJobs}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900/50 hover:text-emerald-200 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap"
                title={`현재 직업/소속: ${
                  currentUser.employedCompanyName
                    ? `${currentUser.employedCompanyName} (${currentUser.employedPosition})`
                    : currentJobName
                } · 발해제국·대한민국 구직/일용직/알바 즉시 취직`}
              >
                <Briefcase className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>구직</span>
              </button>

              {/* National Tax Service & Tax Bills Button */}
              <button
                onClick={onOpenTaxCenter}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0 ${
                  unpaidTaxCount > 0
                    ? 'bg-amber-950/70 border-amber-500/60 text-amber-200 hover:bg-amber-900/60'
                    : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}
                title="대발해제국 국세청 · 세금 고지서 납부 및 세율 확인"
              >
                <Receipt className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="hidden lg:inline">국세청·세금</span>
                <span className="lg:hidden text-[11px]">세금</span>
                {unpaidTaxCount > 0 && (
                  <span className="font-mono text-[10px] font-black text-amber-300 tabular-nums">
                    ({unpaidTaxCount})
                  </span>
                )}
              </button>

              {onOpenRoyalLife && (
                <button
                  onClick={onOpenRoyalLife}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-950/65 border border-amber-500/50 text-amber-200 hover:bg-amber-900/55 hover:text-white text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0"
                  title="대발해제국 황족 인생 시뮬레이션 (어전 정무 · 봉토 경영 · 가문/후계 · 작위 승급)"
                >
                  <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="hidden lg:inline">황족 인생</span>
                  <span className="lg:hidden text-[11px]">황족</span>
                </button>
              )}

              {onOpenCommonerLife && (
                <button
                  onClick={onOpenCommonerLife}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/65 border border-emerald-500/50 text-emerald-200 hover:bg-emerald-900/55 hover:text-white text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0"
                  title="대발해 동양식 평민 인생 시뮬레이션 (절기 농사 · 저잣거리 · 과거시험 · 가계 서당)"
                >
                  <span className="text-sm leading-none shrink-0">🌾</span>
                  <span className="hidden lg:inline">평민 인생</span>
                  <span className="lg:hidden text-[11px]">평민</span>
                </button>
              )}

              {onOpenEmperorLife && (
                <button
                  onClick={onOpenEmperorLife}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-black transition-colors min-h-[40px] whitespace-nowrap shrink-0"
                  title="대발해제국 황제 생활·집무 시뮬레이션 (궁중 시진 일과 · 6조 결재함 · 예산/인사 · 칙령 반포)"
                >
                  <Crown className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden lg:inline">황제 생활·집무</span>
                  <span className="lg:hidden text-[11px]">황제</span>
                </button>
              )}

              {/* All-Ranks Leisure Time Button */}
              <button
                onClick={onOpenLeisure}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-violet-950/60 border border-violet-500/45 text-violet-200 hover:bg-violet-900/50 hover:text-white text-xs font-semibold transition-colors min-h-[40px]"
                title="전계급(평민·황족·황제) 여가시간 보내기 (여가는 운영진(황제)이 정함)"
              >
                <Coffee className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span className="hidden sm:inline">여가시간 보내기</span>
                <span className="sm:hidden text-[11px]">여가</span>
              </button>

              {/* Buddhist Lifestyle Button + Quick ON/OFF Toggle */}
              <div className="flex items-center rounded-lg overflow-hidden border border-amber-500/40 min-h-[40px]">
                <button
                  onClick={onOpenBuddhist}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold transition-colors min-h-[40px] ${
                    buddhistLifestyle.enabled
                      ? 'bg-amber-950/75 text-amber-200 hover:bg-amber-900/60 hover:text-white'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                  title="불교 생활양식 설정 열기 (아침 10:00 · 점심 12:00 · 저녁 8:00 기도 & 새벽 12:00 AM 유튜브 불경)"
                >
                  <span className="text-sm leading-none shrink-0">☸️</span>
                  <span className="hidden lg:inline">불교 생활</span>
                  <span className="lg:hidden text-[11px]">불교</span>
                </button>
                <button
                  onClick={onToggleBuddhist}
                  className={`px-2 py-1.5 text-[10px] font-mono font-black border-l border-amber-500/30 transition-colors min-h-[40px] flex items-center ${
                    buddhistLifestyle.enabled
                      ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                  title={buddhistLifestyle.enabled ? '클릭하여 불교 생활양식 끄기 (OFF)' : '클릭하여 불교 생활양식 켜기 (ON)'}
                  aria-label="불교 생활양식 켜기/끄기"
                >
                  {buddhistLifestyle.enabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Shaman Fortune-Teller, Saju & Tarot Button */}
              <button
                onClick={onOpenShamanFortune}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-950/65 border border-rose-500/45 text-rose-200 hover:bg-rose-900/55 hover:text-white text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0"
                title="무당점집 · 정통 사주팔자 · 타로 3카드 리딩"
              >
                <span className="text-sm leading-none shrink-0">🔮</span>
                <span className="hidden lg:inline">점집·사주타로</span>
                <span className="lg:hidden text-[11px]">사주타로</span>
              </button>

              {/* Site URL Button */}
              <button
                onClick={onOpenShare}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/50 hover:text-cyan-200 text-xs font-semibold transition-colors min-h-[40px]"
                title="모바일 접속 및 사이트 주소 확인"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="hidden sm:inline">사이트 주소</span>
                <span className="sm:hidden text-[11px]">주소</span>
              </button>

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors min-h-[40px] ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                }`}
                title={isDark ? '밝은 테마로 전환' : '어두운 테마로 전환'}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="hidden sm:inline">밝은 테마</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span className="hidden sm:inline">어두운 테마</span>
                  </>
                )}
              </button>

              </div>

              {/* User switcher with Social Rank */}
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 hover:border-slate-600 transition-all text-left group min-h-[40px] shrink-0"
                title="닉네임 변경 및 신분/계정 확인"
              >
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold text-white shadow-sm shrink-0"
                  style={{ backgroundColor: currentUser.avatarColor }}
                >
                  {currentUser.nickname.slice(0, 1)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 leading-none">
                    <span className="text-xs font-semibold text-white group-hover:text-cyan-400 transition-colors whitespace-nowrap truncate max-w-[70px] sm:max-w-[110px]">
                      {currentUser.nickname}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-1 py-0.2 rounded whitespace-nowrap ${
                        isDeveloper || currentUser.socialRank === '황제'
                          ? 'bg-amber-500 text-slate-950 font-black'
                          : currentUser.socialRank === '황족'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isDeveloper || currentUser.socialRank === '황제'
                        ? '👑 황제'
                        : currentUser.socialRank === '황족'
                        ? '⚜️ 황족'
                        : `🌾 평민·${currentJobMeta.icon}${currentJobName.replace('평민(', '').replace(')', '')}`}
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono text-cyan-300 tabular-nums mt-0.5 whitespace-nowrap">
                    {isDeveloper ? '황제 국고: ∞' : `${currentUser.balance.toLocaleString()}원`}
                  </span>
                </div>
                <ArrowRightLeft className="w-3 h-3 text-slate-400 group-hover:text-white transition-colors shrink-0 hidden sm:block ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Pattern 1: Fixed Mobile Bottom Tab Bar (7 tabs) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/90 h-16 grid grid-cols-7 items-center px-0.5 pb-safe shadow-2xl">
        <button
          onClick={() => onSelectTab('showroom')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            currentTab === 'showroom' ? 'text-cyan-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Store className="w-4 h-4" />
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">신차</span>
        </button>

        <button
          onClick={() => onSelectTab('drive')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            currentTab === 'drive' ? 'text-cyan-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Compass className="w-4 h-4 text-cyan-400" />
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">드라이브</span>
        </button>

        <button
          onClick={() => onSelectTab('market')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] relative transition-colors ${
            currentTab === 'market' ? 'text-cyan-400 font-bold' : 'text-slate-400'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {activeMarketCount > 0 && (
              <span className="absolute -top-1 -right-2 px-1 min-w-[12px] h-[12px] rounded-full bg-cyan-500 text-slate-950 font-bold text-[8px] flex items-center justify-center">
                {activeMarketCount}
              </span>
            )}
          </div>
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">장터</span>
        </button>

        <button
          onClick={() => onSelectTab('realestate')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] relative transition-colors ${
            currentTab === 'realestate' ? 'text-indigo-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Store className="w-4 h-4" />
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">부동산</span>
        </button>

        {/* My House Tab Button (User requirement: "집 산 기준으로 내 집 버튼 만들기 그곳에서 내 집 방 보여주기") */}
        <button
          onClick={() => onSelectTab('myhome')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] relative transition-colors ${
            currentTab === 'myhome'
              ? 'text-amber-400 font-black'
              : myHousesCount > 0
              ? 'text-amber-300'
              : 'text-slate-400'
          }`}
        >
          <div className="relative">
            <Home className={`w-4 h-4 ${myHousesCount > 0 ? 'text-amber-400' : ''}`} />
            {myHousesCount > 0 && (
              <span className="absolute -top-1 -right-2 px-1 min-w-[12px] h-[12px] rounded-full bg-amber-400 text-slate-950 font-extrabold text-[8px] flex items-center justify-center shadow-xs">
                {myHousesCount}
              </span>
            )}
          </div>
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">
            {myHousesCount > 0 ? '내 집 🏠' : '내 집'}
          </span>
        </button>

        <button
          onClick={() => onSelectTab('garage')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] relative transition-colors ${
            currentTab === 'garage' ? 'text-cyan-400 font-bold' : 'text-slate-400'
          }`}
        >
          <div className="relative">
            <Car className="w-4 h-4" />
            {myCarsCount > 0 && (
              <span className="absolute -top-1 -right-2 px-1 min-w-[12px] h-[12px] rounded-full bg-cyan-500 text-slate-950 font-bold text-[8px] flex items-center justify-center">
                {myCarsCount}
              </span>
            )}
          </div>
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">차고</span>
        </button>

        <button
          onClick={() => onSelectTab('developer')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-colors ${
            currentTab === 'developer' ? 'text-amber-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Crown className="w-4 h-4 text-amber-400" />
          <span className="text-[9px] font-medium tracking-tight mt-1 truncate">황제 👑</span>
        </button>
      </nav>
    </>
  );
};

