import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  useSimulationStore,
  HYUNDAI_LOGO_PATH,
  AVANTE_IMAGE_PATH,
  BUDDHIST_PRAYER_SCHEDULE,
  BUDDHIST_YOUTUBE_SUTRAS,
  parseYoutubeVideoId,
} from './store/simulationStore';
import { BuddhistPrayerType } from './types';
import { Navbar } from './components/Navbar';
import { Showroom } from './components/Showroom';
import { GoyangDrive } from './components/GoyangDrive';
import { MyGarage } from './components/MyGarage';
import { UsedMarket } from './components/UsedMarket';
import { DeveloperAdmin } from './components/DeveloperAdmin';
import { RealEstateMarket } from './components/RealEstateMarket';
import { MyHouseRoom } from './components/MyHouseRoom';
import { AuthModal } from './components/AuthModal';
import { ShareModal } from './components/ShareModal';
import { JobCenterModal, JobCenterModalTab } from './components/JobCenterModal';
import { LeisureModal } from './components/LeisureModal';
import { TaxCenterModal, TaxCenterModalTab } from './components/TaxCenterModal';
import { IntercityBusModal } from './components/IntercityBusModal';
import { ShamanFortuneModal, FortuneTabMode } from './components/ShamanFortuneModal';
import { RoyalLifeModal, RoyalLifeModalTab } from './components/RoyalLifeModal';
import { CommonerLifeModal, CommonerLifeModalTab } from './components/CommonerLifeModal';
import { EmperorLifeModal, EmperorLifeModalTab } from './components/EmperorLifeModal';
import {
  BuddhistLifestyleModal,
  playBuddhistBellSound,
  stopBuddhistBellSound,
  setupBuddhistAudioUnlock,
  getKstNowParts,
} from './components/BuddhistLifestyleModal';
import { NotificationToast } from './components/NotificationToast';
import {
  ShieldCheck,
  Banknote,
  Globe,
  Share2,
  Compass,
  Home,
  Briefcase,
  Coffee,
  Bell,
  BellOff,
  VolumeX,
  PowerOff,
  Youtube,
  X,
  CheckCircle2,
  ExternalLink,
  Play,
  Square,
  Receipt,
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'showroom' | 'drive' | 'market' | 'realestate' | 'myhome' | 'garage' | 'developer'>('showroom');
  const [showroomMode, setShowroomMode] = useState<'passenger' | 'taxi' | 'intercity_bus'>('passenger');
  const [driveDestinationTarget, setDriveDestinationTarget] = useState<{ lat: number; lng: number; displayName: string } | null>(null);
  const [driveIntercityRouteId, setDriveIntercityRouteId] = useState<string | null>(null);
  const [isIntercityBusModalOpen, setIsIntercityBusModalOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isJobCenterOpen, setIsJobCenterOpen] = useState(false);
  const [jobModalInitialTab, setJobModalInitialTab] = useState<JobCenterModalTab>('board');
  const [isLeisureOpen, setIsLeisureOpen] = useState(false);
  const [isTaxCenterOpen, setIsTaxCenterOpen] = useState(false);
  const [taxModalInitialTab, setTaxModalInitialTab] = useState<TaxCenterModalTab>('bills');
  const [isBuddhistModalOpen, setIsBuddhistModalOpen] = useState(false);
  const [isShamanFortuneOpen, setIsShamanFortuneOpen] = useState(false);
  const [shamanModalContext, setShamanModalContext] = useState<{
    houseId?: string;
    tab?: FortuneTabMode;
    onsite?: boolean;
  } | null>(null);
  const [isEmperorLifeOpen, setIsEmperorLifeOpen] = useState(false);
  const [emperorLifeInitialTab, setEmperorLifeInitialTab] = useState<EmperorLifeModalTab>('daily');
  const [isRoyalLifeOpen, setIsRoyalLifeOpen] = useState(false);
  const [royalLifeInitialTab, setRoyalLifeInitialTab] = useState<RoyalLifeModalTab>('routine');
  const [isCommonerLifeOpen, setIsCommonerLifeOpen] = useState(false);
  const [commonerLifeInitialTab, setCommonerLifeInitialTab] = useState<CommonerLifeModalTab>('routine');
  const [activePrayerAlert, setActivePrayerAlert] = useState<{ type: BuddhistPrayerType; isTest?: boolean } | null>(null);
  const [isSutraPlayerOpen, setIsSutraPlayerOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const [hasQuotaExceeded, setHasQuotaExceeded] = useState(false);

  const {
    currentUser,
    isDeveloper,
    officialPrice,
    theme,
    buddhistLifestyle,
    toggleBuddhistLifestyle,
    updateBuddhistSettings,
    markBuddhistScheduleTriggered,
    completeBuddhistPrayer,
  } = useSimulationStore();

  useEffect(() => {
    const handleQuota = () => setHasQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleShowNotice = useCallback((msg: string) => {
    setNoticeMessage(msg);
  }, []);

  const handleCloseNotice = useCallback(() => {
    setNoticeMessage(null);
  }, []);

  const schedulerCallbacksRef = useRef({
    markBuddhistScheduleTriggered,
    handleShowNotice,
  });
  schedulerCallbacksRef.current = {
    markBuddhistScheduleTriggered,
    handleShowNotice,
  };

  const handleToggleBuddhistLifestyle = useCallback(() => {
    const res = toggleBuddhistLifestyle();
    if (!res.enabled) {
      stopBuddhistBellSound();
      setActivePrayerAlert(null);
      setIsSutraPlayerOpen(false);
    }
    handleShowNotice(res.message);
  }, [toggleBuddhistLifestyle, handleShowNotice]);

  const handleDismissPrayerAlert = useCallback((stopSutra = false) => {
    stopBuddhistBellSound();
    setActivePrayerAlert(null);
    setNoticeMessage(null);
    if (stopSutra) {
      setIsSutraPlayerOpen(false);
    }
  }, []);

  // Unlock Web Audio API on first user gesture so scheduled prayer bells/moktak play reliably
  useEffect(() => {
    setupBuddhistAudioUnlock();
  }, []);

  // KST Scheduled Buddhist Prayer Alerts (10:00 AM, 12:00 PM, 8:00 PM) & Midnight Sutra Playback (12:00 AM)
  useEffect(() => {
    if (!buddhistLifestyle.enabled) return;

    const checkSchedule = () => {
      const { hour, minute, dateKey } = getKstNowParts();
      const matched = BUDDHIST_PRAYER_SCHEDULE.find(
        (sched) =>
          sched.hour24 === hour &&
          minute >= sched.minute &&
          minute <= sched.minute + 4
      );
      if (!matched) return;
      if (buddhistLifestyle.lastTriggeredByDate[matched.type] === dateKey) return;

      schedulerCallbacksRef.current.markBuddhistScheduleTriggered(matched.type, dateKey);

      const shouldAutoPlaySutra =
        buddhistLifestyle.autoPlayMidnightSutra || matched.type === 'midnight_sutra';

      if (buddhistLifestyle.soundAlertEnabled) {
        playBuddhistBellSound(true);
      }

      setActivePrayerAlert({ type: matched.type });

      if (shouldAutoPlaySutra) {
        setIsSutraPlayerOpen(true);
        schedulerCallbacksRef.current.handleShowNotice(
          `${matched.icon} ${matched.scheduledTimeLabel} ${matched.label} 시간입니다! 불경과 범종 소리가 자동 재생됩니다.`
        );
      } else {
        schedulerCallbacksRef.current.handleShowNotice(
          `${matched.icon} ${matched.scheduledTimeLabel} · ${matched.label} 시간입니다!`
        );
      }
    };

    checkSchedule();
    const interval = setInterval(checkSchedule, 1000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkSchedule();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [
    buddhistLifestyle.enabled,
    buddhistLifestyle.soundAlertEnabled,
    buddhistLifestyle.autoPlayMidnightSutra,
    buddhistLifestyle.lastTriggeredByDate,
  ]);

  const handleTriggerBuddhistTestSchedule = (type: BuddhistPrayerType) => {
    const sched = BUDDHIST_PRAYER_SCHEDULE.find((s) => s.type === type);
    if (!sched) return;

    if (buddhistLifestyle.soundAlertEnabled) {
      playBuddhistBellSound(true);
    }

    setActivePrayerAlert({ type, isTest: true });

    if (type === 'midnight_sutra' || buddhistLifestyle.autoPlayMidnightSutra) {
      setIsSutraPlayerOpen(true);
      handleShowNotice(
        `🪷 [테스트] ${sched.scheduledTimeLabel} ${sched.label} — 범종·목탁 및 유튜브 불경 자동 재생이 실행되었습니다.`
      );
    } else {
      handleShowNotice(`${sched.icon} [알림 테스트] ${sched.scheduledTimeLabel} ${sched.label} 알림이 울렸습니다.`);
    }
  };

  const activePresetSutra =
    BUDDHIST_YOUTUBE_SUTRAS.find((s) => s.id === buddhistLifestyle.selectedSutraId) ||
    BUDDHIST_YOUTUBE_SUTRAS[0];
  const customSutraVideoId = parseYoutubeVideoId(buddhistLifestyle.customYoutubeUrl || '');
  const activeSutraVideoId = customSutraVideoId || activePresetSutra.videoId;
  const activeSutraTitle = customSutraVideoId
    ? `사용자 지정 유튜브 불경 (${customSutraVideoId})`
    : activePresetSutra.title;
  const activeAlertSchedule = activePrayerAlert
    ? BUDDHIST_PRAYER_SCHEDULE.find((s) => s.type === activePrayerAlert.type) || null
    : null;

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-black'
          : 'bg-slate-50 text-slate-900 selection:bg-cyan-500 selection:text-white'
      }`}
    >
      {/* Quota Exceeded Sticky Banner (Google Maps SDK Standard) */}
      {hasQuotaExceeded && (
        <div className="bg-amber-950/90 border-b border-amber-500/60 text-amber-200 px-4 py-2.5 text-xs text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-2">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-400 hover:text-amber-300"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
          <button
            onClick={() => setHasQuotaExceeded(false)}
            className="text-amber-400 font-bold ml-2 underline"
          >
            닫기
          </button>
        </div>
      )}

      {/* Top Banner: Ecosystem Notice */}
      <div
        className={`border-b px-3 sm:px-4 py-1.5 text-center text-xs transition-colors ${
          isDark
            ? 'bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-slate-800/80 text-slate-400'
            : 'bg-white border-slate-200 text-slate-600 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-1.5 lg:gap-4 min-w-0">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs min-w-0 lg:max-w-[36%] truncate">
            <img
              src="/assets/aistudio/image_06873162.png"
              alt="대발해제국 국기"
              className="h-3.5 w-auto object-cover rounded-xs border border-amber-400/40 shrink-0"
            />
            <span className="truncate">
              대발해제국 인생서버 · [현대 · EM오토 · 기아 · BYD · 지커 · MG · 위안청 · 스카니아 · 볼보 · 만 · 르노 · 쉐보레 · 뷰익 · 포드 · 폭스바겐 · 토요타 · 렉서스 · 혼다 · GMC · 캐딜락 · 테슬라 · BMW · 메르세데스 벤츠 · 아우디] & 맥딜리버리 & 부동산 & 신분제
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 text-[11px] min-w-0 w-full lg:w-auto lg:flex-1 overflow-x-auto scrollbar-none whitespace-nowrap [&>*]:shrink-0">
            <button
              onClick={() => {
                setJobModalInitialTab('board');
                setIsJobCenterOpen(true);
              }}
              className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 min-h-[32px]"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>구인구직·직업</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setJobModalInitialTab('business');
                setIsJobCenterOpen(true);
              }}
              className="text-cyan-300 hover:text-cyan-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🏢</span>
              <span>기업·자영업·사업신청</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setIsLeisureOpen(true)}
              className="text-violet-400 hover:text-violet-300 font-bold flex items-center gap-1 min-h-[32px]"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>여가시간 보내기</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setEmperorLifeInitialTab('daily');
                setIsEmperorLifeOpen(true);
              }}
              className="text-amber-300 hover:text-amber-200 font-black flex items-center gap-1 min-h-[32px]"
            >
              <span>👑</span>
              <span>황제 생활·집무</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setTaxModalInitialTab('bills');
                setIsTaxCenterOpen(true);
              }}
              className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 min-h-[32px]"
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>국세청·세금</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setRoyalLifeInitialTab('routine');
                setIsRoyalLifeOpen(true);
              }}
              className="text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>⚜️</span>
              <span>황족 인생</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setCommonerLifeInitialTab('routine');
                setIsCommonerLifeOpen(true);
              }}
              className="text-emerald-300 hover:text-emerald-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🌾</span>
              <span>평민 인생(동양식)</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsBuddhistModalOpen(true)}
                className={`font-bold flex items-center gap-1 min-h-[32px] ${
                  buddhistLifestyle.enabled
                    ? 'text-amber-300 hover:text-amber-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>☸️</span>
                <span>불교 생활양식</span>
              </button>
              <button
                onClick={handleToggleBuddhistLifestyle}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-black border transition-colors ${
                  buddhistLifestyle.enabled
                    ? 'bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-300'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white'
                }`}
                title={buddhistLifestyle.enabled ? '불교 생활양식 끄기' : '불교 생활양식 켜기'}
              >
                {buddhistLifestyle.enabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setShamanModalContext(null);
                setIsShamanFortuneOpen(true);
              }}
              className="text-rose-300 hover:text-rose-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🔮</span>
              <span>무당점집·사주타로</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setCurrentTab('myhome')}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 min-h-[32px]"
            >
              <Home className="w-3.5 h-3.5" />
              <span>내 집 방</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setShowroomMode('taxi');
                setCurrentTab('showroom');
              }}
              className="text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🚖</span>
              <span>택시구매란</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => {
                setShowroomMode('intercity_bus');
                setCurrentTab('showroom');
              }}
              className="text-rose-300 hover:text-rose-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🚌</span>
              <span>시외버스구매란</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setIsIntercityBusModalOpen(true)}
              className="text-fuchsia-300 hover:text-fuchsia-200 font-extrabold flex items-center gap-1 min-h-[32px]"
            >
              <span>🛣️</span>
              <span>시외버스 노선 개설</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setCurrentTab('drive')}
              className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 min-h-[32px]"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>고양시 드라이브</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setIsShareOpen(true)}
              className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 underline underline-offset-2 min-h-[32px]"
            >
              <Globe className="w-3 h-3" />
              <span>사이트 주소 복사</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <button
              onClick={() => setIsAuthOpen(true)}
              className="text-slate-300 hover:text-white font-medium hidden sm:inline underline underline-offset-2 min-h-[32px]"
            >
              1인 1닉네임 등록
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenJobs={() => {
          setJobModalInitialTab('board');
          setIsJobCenterOpen(true);
        }}
        onOpenLeisure={() => setIsLeisureOpen(true)}
        onOpenBuddhist={() => setIsBuddhistModalOpen(true)}
        onToggleBuddhist={handleToggleBuddhistLifestyle}
        onOpenTaxCenter={() => {
          setTaxModalInitialTab('bills');
          setIsTaxCenterOpen(true);
        }}
        onOpenShamanFortune={() => {
          setShamanModalContext(null);
          setIsShamanFortuneOpen(true);
        }}
        onOpenEmperorLife={() => {
          setEmperorLifeInitialTab('daily');
          setIsEmperorLifeOpen(true);
        }}
        onOpenRoyalLife={() => {
          setRoyalLifeInitialTab('routine');
          setIsRoyalLifeOpen(true);
        }}
        onOpenCommonerLife={() => {
          setCommonerLifeInitialTab('routine');
          setIsCommonerLifeOpen(true);
        }}
      />

      {/* Main Tab Views (pb-24 ensures comfortable clearance above mobile bottom nav) */}
      <main className="flex-1 pb-24 md:pb-16">
        {currentTab === 'showroom' && (
          <Showroom
            onSuccessNotice={handleShowNotice}
            onGoToGarage={() => setCurrentTab('garage')}
            onGoToDev={() => setCurrentTab('developer')}
            showroomMode={showroomMode}
            onChangeShowroomMode={setShowroomMode}
            onOpenIntercityBusModal={() => setIsIntercityBusModalOpen(true)}
          />
        )}

        {currentTab === 'drive' && (
          <GoyangDrive
            onSuccessNotice={handleShowNotice}
            onGoToGarage={() => setCurrentTab('garage')}
            initialDestination={driveDestinationTarget}
            onClearInitialDestination={() => setDriveDestinationTarget(null)}
            initialIntercityRouteId={driveIntercityRouteId}
            onClearInitialIntercityRoute={() => setDriveIntercityRouteId(null)}
            onOpenIntercityBusModal={() => setIsIntercityBusModalOpen(true)}
            onOpenShamanFortune={(opts) => {
              setShamanModalContext(opts || null);
              setIsShamanFortuneOpen(true);
            }}
          />
        )}

        {currentTab === 'market' && (
          <UsedMarket
            onSuccessNotice={handleShowNotice}
            onGoToGarage={() => setCurrentTab('garage')}
            onGoToShowroom={() => setCurrentTab('showroom')}
          />
        )}

        {currentTab === 'realestate' && (
          <RealEstateMarket
            onSuccessNotice={handleShowNotice}
            onGoToMyHome={() => setCurrentTab('myhome')}
            onGoToDriveWithDestination={(dest) => {
              setDriveDestinationTarget(dest);
              setCurrentTab('drive');
              handleShowNotice(`[${dest.displayName}] (으)로 내비게이션 경로가 설정되었습니다.`);
            }}
          />
        )}

        {currentTab === 'myhome' && (
          <MyHouseRoom
            onSuccessNotice={handleShowNotice}
            onGoToDriveWithDestination={(dest) => {
              setDriveDestinationTarget(dest);
              setCurrentTab('drive');
              handleShowNotice(`[${dest.displayName}] (으)로 내비게이션 경로가 설정되었습니다.`);
            }}
            onGoToRealEstate={() => setCurrentTab('realestate')}
            onOpenEmperorLife={() => {
              setEmperorLifeInitialTab('daily');
              setIsEmperorLifeOpen(true);
            }}
            onOpenRoyalLife={() => {
              setRoyalLifeInitialTab('routine');
              setIsRoyalLifeOpen(true);
            }}
            onOpenCommonerLife={() => {
              setCommonerLifeInitialTab('routine');
              setIsCommonerLifeOpen(true);
            }}
          />
        )}

        {currentTab === 'garage' && (
          <MyGarage
            onSuccessNotice={handleShowNotice}
            onGoToShowroom={() => setCurrentTab('showroom')}
            onGoToMarket={() => setCurrentTab('market')}
            onGoToDrive={() => setCurrentTab('drive')}
            onOpenIntercityBusModal={() => setIsIntercityBusModalOpen(true)}
          />
        )}

        {currentTab === 'developer' && (
          <DeveloperAdmin
            onSuccessNotice={handleShowNotice}
            onOpenAuth={() => setIsAuthOpen(true)}
            onGoToShowroom={() => setCurrentTab('showroom')}
            onOpenTaxCenter={(tab = 'admin') => {
              setTaxModalInitialTab(tab);
              setIsTaxCenterOpen(true);
            }}
            onOpenRoyalLife={(tab = 'titles') => {
              setRoyalLifeInitialTab(tab);
              setIsRoyalLifeOpen(true);
            }}
            onOpenEmperorLife={(tab = 'office') => {
              setEmperorLifeInitialTab(tab);
              setIsEmperorLifeOpen(true);
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 sm:py-8 text-xs text-slate-500 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_06873162.png"
              alt="대발해제국 국기"
              className="h-4 w-auto object-cover rounded-xs border border-amber-400/40"
            />
            <span className="text-slate-300 font-bold">대발해제국 인생서버 공식 포털</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={() => setIsShareOpen(true)}
              className="text-cyan-400 hover:underline flex items-center gap-1 min-h-[32px]"
            >
              <Share2 className="w-3 h-3" />
              <span>사이트 주소 및 QR</span>
            </button>
            <span>·</span>
            <span>황제 국고 무한대</span>
            <span>·</span>
            <span>신분제 품계 통제</span>
            <span>·</span>
            <span>유저 P2P 중고 장터</span>
          </div>
        </div>
      </footer>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccessNotice={handleShowNotice}
      />

      {/* Share / Site URL Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onSuccessNotice={handleShowNotice}
      />

      {/* Commoner Job Center & Business Registration Modal */}
      <JobCenterModal
        isOpen={isJobCenterOpen}
        onClose={() => setIsJobCenterOpen(false)}
        onSuccessNotice={handleShowNotice}
        initialTab={jobModalInitialTab}
        onOpenCommonerLife={() => {
          setIsJobCenterOpen(false);
          setCommonerLifeInitialTab('routine');
          setIsCommonerLifeOpen(true);
        }}
      />

      {/* All-Ranks Leisure Time Modal */}
      <LeisureModal
        isOpen={isLeisureOpen}
        onClose={() => setIsLeisureOpen(false)}
        onSuccessNotice={handleShowNotice}
        onGoToDeveloper={() => {
          setIsLeisureOpen(false);
          setCurrentTab('developer');
        }}
      />

      {/* Balhae Empire National Tax Service Modal */}
      <TaxCenterModal
        isOpen={isTaxCenterOpen}
        onClose={() => setIsTaxCenterOpen(false)}
        onSuccessNotice={handleShowNotice}
        initialTab={taxModalInitialTab}
      />

      {/* Intercity Direct Bus Route Planner Modal (6 Stops with Gemini AI) */}
      <IntercityBusModal
        isOpen={isIntercityBusModalOpen}
        onClose={() => setIsIntercityBusModalOpen(false)}
        onSuccessNotice={handleShowNotice}
        onGoToBusShowroom={() => {
          setIsIntercityBusModalOpen(false);
          setShowroomMode('intercity_bus');
          setCurrentTab('showroom');
        }}
        onDriveRoute={(routeId) => {
          setIsIntercityBusModalOpen(false);
          setDriveIntercityRouteId(routeId);
          setCurrentTab('drive');
        }}
      />

      {/* Emperor Life Simulation Modal */}
      <EmperorLifeModal
        isOpen={isEmperorLifeOpen}
        onClose={() => setIsEmperorLifeOpen(false)}
        onSuccessNotice={handleShowNotice}
        initialTab={emperorLifeInitialTab}
        onGoToDeveloper={() => setCurrentTab('developer')}
        onOpenRoyalLife={() => {
          setRoyalLifeInitialTab('routine');
          setIsRoyalLifeOpen(true);
        }}
        onOpenCommonerLife={() => {
          setCommonerLifeInitialTab('routine');
          setIsCommonerLifeOpen(true);
        }}
      />

      {/* Royal Family Life Simulation Modal */}
      <RoyalLifeModal
        isOpen={isRoyalLifeOpen}
        onClose={() => setIsRoyalLifeOpen(false)}
        onSuccessNotice={handleShowNotice}
        initialTab={royalLifeInitialTab}
        onGoToPalaceRoom={() => setCurrentTab('myhome')}
      />

      {/* Eastern Commoner Life Simulation Modal */}
      <CommonerLifeModal
        isOpen={isCommonerLifeOpen}
        onClose={() => setIsCommonerLifeOpen(false)}
        onSuccessNotice={handleShowNotice}
        initialTab={commonerLifeInitialTab}
        onOpenRoyalLife={() => {
          setRoyalLifeInitialTab('routine');
          setIsRoyalLifeOpen(true);
        }}
        onGoToMyHome={() => setCurrentTab('myhome')}
      />

      {/* Buddhist Lifestyle & Schedule Modal */}
      <BuddhistLifestyleModal
        isOpen={isBuddhistModalOpen}
        onClose={() => setIsBuddhistModalOpen(false)}
        onSuccessNotice={handleShowNotice}
        onTriggerTestSchedule={handleTriggerBuddhistTestSchedule}
        isSutraPlayerOpen={isSutraPlayerOpen}
        onStartSutraPlayer={() => setIsSutraPlayerOpen(true)}
        onStopSutraPlayer={() => setIsSutraPlayerOpen(false)}
        onToggleLifestyle={handleToggleBuddhistLifestyle}
        onGoToTempleOnMap={(temple) => {
          setIsBuddhistModalOpen(false);
          setDriveDestinationTarget({
            lat: temple.lat,
            lng: temple.lng,
            displayName: temple.name,
          });
          setCurrentTab('drive');
          handleShowNotice(`☸️ [${temple.designationNumber}] ${temple.shortName} 위치로 지도 내비게이션이 설정되었습니다.`);
        }}
      />

      {/* Shaman Fortune-Teller, Saju & Tarot Modal */}
      <ShamanFortuneModal
        isOpen={isShamanFortuneOpen}
        onClose={() => {
          setIsShamanFortuneOpen(false);
          setShamanModalContext(null);
        }}
        onSuccessNotice={handleShowNotice}
        initialHouseId={shamanModalContext?.houseId}
        initialTab={shamanModalContext?.tab}
        onsiteHouseId={shamanModalContext?.onsite ? shamanModalContext?.houseId : null}
        onGoToHouseOnMap={(house) => {
          setIsShamanFortuneOpen(false);
          setShamanModalContext(null);
          setDriveDestinationTarget({
            lat: house.lat,
            lng: house.lng,
            displayName: house.name,
          });
          setCurrentTab('drive');
          handleShowNotice(`🔮 [${house.name}] 위치로 지도 내비게이션이 설정되었습니다.`);
        }}
      />

      {/* Scheduled Buddhist Prayer / Midnight Sutra Alert Overlay */}
      {activeAlertSchedule && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-amber-400/60 shadow-2xl overflow-hidden text-slate-100">
            <div className="px-5 py-4 bg-gradient-to-r from-amber-950/70 via-slate-950 to-amber-950/70 border-b border-amber-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{activeAlertSchedule.icon}</span>
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider block">
                    {activePrayerAlert?.isTest ? '알림 테스트 · ' : '정각 알림 · '}
                    {activeAlertSchedule.scheduledTimeLabel} (KST)
                  </span>
                  <h3 className="text-base font-black text-white">{activeAlertSchedule.label}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDismissPrayerAlert(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="기도 알림 끄기"
                title="알림 끄기 (벨소리 정지 및 알림 창 닫기)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeAlertSchedule.description}
              </p>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/30 text-xs text-amber-200 leading-relaxed font-medium">
                📜 {activeAlertSchedule.chantVerse}
              </div>

              {(isSutraPlayerOpen || activeAlertSchedule.type === 'midnight_sutra') && (
                <div className="p-3 rounded-xl bg-rose-950/35 border border-rose-500/40 text-xs text-rose-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Youtube className="w-4 h-4 text-red-500 shrink-0" />
                    <span className="truncate">불경 재생 중: {activeSutraTitle}</span>
                  </div>
                  {isSutraPlayerOpen && (
                    <button
                      type="button"
                      onClick={() => {
                        stopBuddhistBellSound();
                        setIsSutraPlayerOpen(false);
                        handleShowNotice('⏹️ 불경 유튜브 재생이 중지되었습니다.');
                      }}
                      className="px-2 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 text-[10px] font-bold shrink-0 border border-rose-400/40"
                    >
                      재생 중지
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (buddhistLifestyle.soundAlertEnabled) {
                      playBuddhistBellSound(activeAlertSchedule.type === 'midnight_sutra');
                    }
                    const res = completeBuddhistPrayer(activeAlertSchedule.type);
                    handleShowNotice(res.message);
                    setActivePrayerAlert(null);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>기도 올리기 🙏 (+{activeAlertSchedule.meritPoints} 공덕)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsSutraPlayerOpen(true);
                    setActivePrayerAlert(null);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>유튜브 불경 듣기</span>
                </button>
              </div>

              {/* Post-Notification Turn-Off Controls (알림 후 알림 끄기 기능) */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 block">
                  알림 후 알림 끄기 옵션
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleDismissPrayerAlert(activeAlertSchedule.type === 'midnight_sutra')
                    }
                    className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <BellOff className="w-3.5 h-3.5 text-amber-300" />
                    <span>지금 알림 끄기 (소리·창)</span>
                  </button>

                  {buddhistLifestyle.soundAlertEnabled ? (
                    <button
                      type="button"
                      onClick={() => {
                        stopBuddhistBellSound();
                        updateBuddhistSettings({ soundAlertEnabled: false });
                        setActivePrayerAlert(null);
                        handleShowNotice('🔇 범종 알림음이 꺼졌습니다. 화면 알림은 계속 유지됩니다.');
                      }}
                      className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
                    >
                      <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                      <span>범종 알림음만 끄기</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        updateBuddhistSettings({ soundAlertEnabled: true });
                        playBuddhistBellSound(false);
                        handleShowNotice('🔔 범종 알림음이 다시 켜졌습니다.');
                      }}
                      className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-amber-500/40"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>범종 알림음 다시 켜기</span>
                    </button>
                  )}
                </div>

                {buddhistLifestyle.enabled && (
                  <button
                    type="button"
                    onClick={handleToggleBuddhistLifestyle}
                    className="w-full py-2 px-3 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 text-rose-200 font-bold text-xs flex items-center justify-center gap-1.5 border border-rose-500/40 transition-colors"
                  >
                    <PowerOff className="w-3.5 h-3.5 text-rose-400" />
                    <span>앞으로 불교 생활양식 전체 알림 끄기 (OFF)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating YouTube Sutra Mini-Player Dock (Never unmounts across modals/tabs while playing) */}
      {isSutraPlayerOpen && (
        <div className="fixed bottom-20 md:bottom-5 left-3 sm:left-5 z-[56] w-[300px] sm:w-[340px] rounded-2xl bg-slate-950/95 border border-amber-400/55 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="px-3 py-2 bg-gradient-to-r from-amber-950/70 to-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Youtube className="w-4 h-4 text-red-500 shrink-0" />
              <span className="text-[11px] font-black text-amber-200 truncate">
                🪷 {activeSutraTitle}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <a
                href={`https://www.youtube.com/watch?v=${activeSutraVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                title="YouTube에서 열기"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsBuddhistModalOpen(true)}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-amber-300 font-bold"
              >
                설정
              </button>
              <button
                type="button"
                onClick={() => {
                  stopBuddhistBellSound();
                  setIsSutraPlayerOpen(false);
                }}
                className="p-1 rounded-lg text-rose-400 hover:text-rose-200 hover:bg-slate-800"
                title="불경 재생 및 알림 끄기"
              >
                <Square className="w-3 h-3 fill-rose-400" />
              </button>
            </div>
          </div>
          <div className="aspect-video w-full bg-black">
            <iframe
              key={activeSutraVideoId}
              src={`https://www.youtube.com/embed/${activeSutraVideoId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
              title={activeSutraTitle}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Notification Toast */}
      <NotificationToast
        message={noticeMessage}
        onClose={handleCloseNotice}
      />
    </div>
  );
}
