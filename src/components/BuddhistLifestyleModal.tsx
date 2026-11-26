import React, { useState, useEffect } from 'react';
import {
  useSimulationStore,
  BUDDHIST_PRAYER_SCHEDULE,
  BUDDHIST_YOUTUBE_SUTRAS,
  NATIONAL_BUDDHIST_TEMPLES,
  BuddhistPrayerScheduleItem,
  parseYoutubeVideoId,
} from '../store/simulationStore';
import { BuddhistPrayerType, NationalBuddhistTemple } from '../types';
import {
  X,
  Volume2,
  VolumeX,
  Bell,
  BellOff,
  Clock,
  Youtube,
  Play,
  Square,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Sun,
  Moon,
  Sunrise,
  MapPin,
  Navigation,
} from 'lucide-react';

let activeBellAudioCtx: AudioContext | null = null;
let sharedUnlockedAudioCtx: AudioContext | null = null;
let activeBellMasterGain: GainNode | null = null;
let activeBellOscillators: OscillatorNode[] = [];
let activeBellSequenceId = 0;
let scheduledSoundTimers: number[] = [];
let audioUnlockInstalled = false;

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedUnlockedAudioCtx || sharedUnlockedAudioCtx.state === 'closed') {
    sharedUnlockedAudioCtx = new AudioCtx();
  }
  return sharedUnlockedAudioCtx;
}

export function setupBuddhistAudioUnlock() {
  if (typeof window === 'undefined' || audioUnlockInstalled) return;
  audioUnlockInstalled = true;
  const unlock = () => {
    try {
      const ctx = getOrCreateAudioContext();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume();
      }
    } catch {
      // Ignore autoplay unlock errors
    }
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
}

// Immediately stop any currently ringing Web Audio temple bell / moktak chime
export function stopBuddhistBellSound() {
  activeBellSequenceId += 1;
  scheduledSoundTimers.forEach((id) => window.clearTimeout(id));
  scheduledSoundTimers = [];

  if (activeBellMasterGain) {
    try {
      const ctx = activeBellAudioCtx || sharedUnlockedAudioCtx;
      if (ctx && ctx.state !== 'closed') {
        activeBellMasterGain.gain.cancelScheduledValues(ctx.currentTime);
        activeBellMasterGain.gain.setValueAtTime(0, ctx.currentTime);
      }
      activeBellMasterGain.disconnect();
    } catch {
      // Ignore Web Audio master gain cleanup errors
    } finally {
      activeBellMasterGain = null;
    }
  }

  activeBellOscillators.forEach((osc) => {
    try {
      osc.stop();
    } catch {
      // Oscillator may already be stopped
    }
    try {
      osc.disconnect();
    } catch {
      // Ignore disconnect errors
    }
  });
  activeBellOscillators = [];
  activeBellAudioCtx = null;
}

function triggerSingleTempleBell(ctx: AudioContext, masterGain: GainNode, isDeep: boolean) {
  const now = ctx.currentTime;
  const partials = isDeep ? [196, 392, 588, 784] : [264, 528, 792];
  partials.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    const amp = (isDeep ? 0.095 : 0.07) / (idx + 1);
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(amp, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0004, now + (isDeep ? 2.8 : 2.0));

    osc.connect(gain);
    gain.connect(masterGain);
    activeBellOscillators.push(osc);
    osc.onended = () => {
      activeBellOscillators = activeBellOscillators.filter((o) => o !== osc);
    };
    osc.start(now);
    osc.stop(now + 2.9);
  });
}

function triggerMoktakTap(ctx: AudioContext, masterGain: GainNode, delaySec = 0) {
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(720, start);
  osc.frequency.exponentialRampToValueAtTime(460, start + 0.065);

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(0.11, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0004, start + 0.14);

  osc.connect(gain);
  gain.connect(masterGain);
  activeBellOscillators.push(osc);
  osc.onended = () => {
    activeBellOscillators = activeBellOscillators.filter((o) => o !== osc);
  };
  osc.start(start);
  osc.stop(start + 0.16);
}

// Gentle Web Audio Temple Bell & Moktak Chime Synthesizer (zero external assets required)
export function playBuddhistBellSound(isSutraPrayer = false) {
  try {
    stopBuddhistBellSound();
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;

    const seqId = activeBellSequenceId;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(1, ctx.currentTime);
    masterGain.connect(ctx.destination);

    activeBellAudioCtx = ctx;
    activeBellMasterGain = masterGain;

    const playSequence = () => {
      if (activeBellSequenceId !== seqId || activeBellMasterGain !== masterGain) return;
      triggerSingleTempleBell(ctx, masterGain, isSutraPrayer);
      if (isSutraPrayer) {
        // Gentle wooden moktak (목탁) 4-beat cadence + second temple bell strike
        triggerMoktakTap(ctx, masterGain, 0.35);
        triggerMoktakTap(ctx, masterGain, 0.85);
        triggerMoktakTap(ctx, masterGain, 1.35);
        triggerMoktakTap(ctx, masterGain, 1.85);
        const timerId = window.setTimeout(() => {
          if (
            activeBellSequenceId === seqId &&
            activeBellAudioCtx === ctx &&
            activeBellMasterGain === masterGain &&
            ctx.state === 'running'
          ) {
            triggerSingleTempleBell(ctx, masterGain, false);
          }
        }, 2350);
        scheduledSoundTimers.push(timerId);
      }
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(playSequence).catch(() => {});
    } else {
      playSequence();
    }
  } catch {
    // Ignore Web Audio errors if blocked prior to user gesture
  }
}

export function getKstNowParts() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value || '00';
  const year = getPart('year');
  const month = getPart('month');
  const day = getPart('day');
  const hour = parseInt(getPart('hour'), 10);
  const minute = parseInt(getPart('minute'), 10);
  const second = parseInt(getPart('second'), 10);
  const dateKey = `${year}-${month}-${day}`;
  const formattedTime = `${getPart('hour')}:${getPart('minute')}:${getPart('second')}`;

  return { year, month, day, hour, minute, second, dateKey, formattedTime };
}

export function getNextBuddhistSchedule(hour: number, minute: number): {
  item: BuddhistPrayerScheduleItem;
  remainingText: string;
} {
  const nowMinutes = hour * 60 + minute;
  const sorted = [...BUDDHIST_PRAYER_SCHEDULE].sort(
    (a, b) => a.hour24 * 60 + a.minute - (b.hour24 * 60 + b.minute)
  );
  let nextItem = sorted.find((s) => s.hour24 * 60 + s.minute > nowMinutes);
  let diffMinutes = 0;

  if (nextItem) {
    diffMinutes = nextItem.hour24 * 60 + nextItem.minute - nowMinutes;
  } else {
    nextItem = sorted[0]; // 00:00 AM next day
    diffMinutes = 24 * 60 - nowMinutes + nextItem.hour24 * 60 + nextItem.minute;
  }

  const h = Math.floor(diffMinutes / 60);
  const m = diffMinutes % 60;
  return {
    item: nextItem,
    remainingText: h > 0 ? `${h}시간 ${m}분 후` : `${m}분 후`,
  };
}

interface BuddhistLifestyleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onTriggerTestSchedule: (type: BuddhistPrayerType) => void;
  isSutraPlayerOpen: boolean;
  onStartSutraPlayer: () => void;
  onStopSutraPlayer: () => void;
  onToggleLifestyle?: () => void;
  onGoToTempleOnMap?: (temple: NationalBuddhistTemple) => void;
}

export const BuddhistLifestyleModal: React.FC<BuddhistLifestyleModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onTriggerTestSchedule,
  isSutraPlayerOpen,
  onStartSutraPlayer,
  onStopSutraPlayer,
  onToggleLifestyle,
  onGoToTempleOnMap,
}) => {
  const {
    buddhistLifestyle,
    toggleBuddhistLifestyle,
    updateBuddhistSettings,
    completeBuddhistPrayer,
    completeTemplePilgrimage,
  } = useSimulationStore();

  const [kstClock, setKstClock] = useState(() => getKstNowParts());
  const [customUrlInput, setCustomUrlInput] = useState(buddhistLifestyle.customYoutubeUrl || '');
  const [templeWishInput, setTempleWishInput] = useState('가족 건강과 고양시 무사고 안전운전 발원');

  useEffect(() => {
    setCustomUrlInput(buddhistLifestyle.customYoutubeUrl || '');
  }, [buddhistLifestyle.customYoutubeUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const update = () => setKstClock(getKstNowParts());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const activePreset =
    BUDDHIST_YOUTUBE_SUTRAS.find((s) => s.id === buddhistLifestyle.selectedSutraId) ||
    BUDDHIST_YOUTUBE_SUTRAS[0];
  const customVideoId = parseYoutubeVideoId(buddhistLifestyle.customYoutubeUrl || '');
  const activeVideoId = customVideoId || activePreset.videoId;
  const activeSutraTitle = customVideoId
    ? `사용자 지정 유튜브 불경 (${customVideoId})`
    : activePreset.title;
  const { item: nextItem, remainingText } = getNextBuddhistSchedule(kstClock.hour, kstClock.minute);

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedId = parseYoutubeVideoId(customUrlInput);
    if (!customUrlInput.trim()) {
      updateBuddhistSettings({ customYoutubeUrl: '' });
      onSuccessNotice('기본 사찰 불경 유튜브 플레이리스트로 복원되었습니다.');
      return;
    }
    if (!parsedId) {
      onSuccessNotice('유효한 유튜브 URL 또는 11자리 영상 ID를 입력해 주세요.');
      return;
    }
    updateBuddhistSettings({ customYoutubeUrl: customUrlInput.trim() });
    onSuccessNotice(`🪷 새벽 12:00 AM 불경 유튜브 영상이 연동되었습니다! (ID: ${parsedId})`);
  };

  const getScheduleBadgeIcon = (type: BuddhistPrayerType) => {
    if (type === 'morning') return <Sunrise className="w-4 h-4 text-amber-300" />;
    if (type === 'noon') return <Sun className="w-4 h-4 text-yellow-300" />;
    if (type === 'evening') return <Moon className="w-4 h-4 text-indigo-300" />;
    return <Youtube className="w-4 h-4 text-rose-400" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-amber-500/40 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-slate-950 via-amber-950/30 to-slate-950 sticky top-0 z-10 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-2xl shadow">
              ☸️
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 flex-wrap">
                <span>불교 생활양식 · 시간대별 예불 및 자정 불경</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                    buddhistLifestyle.enabled
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {buddhistLifestyle.enabled ? '수행 활성화 ON' : '일시 정지 OFF'}
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                아침 10:00 AM · 점심 12:00 PM · 저녁 8:00 PM · 새벽 12:00 AM 기도시간 도래 시 범종·목탁과 유튜브 불경 자동 재생
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="불교 생활양식 창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Status & Live KST Clock Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-slate-950 to-slate-900 border border-amber-500/40 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30">
                  <Clock className="w-3.5 h-3.5" />
                  <span>현재 한국시간(KST): {kstClock.formattedTime}</span>
                </span>
                <span className="text-xs font-bold text-emerald-300 px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  다음 알림: {nextItem.icon} {nextItem.shortLabel} ({nextItem.scheduledTimeLabel} · {remainingText})
                </span>
              </div>
              <div className="text-xs text-slate-300 flex items-center gap-3 flex-wrap pt-1">
                <span>
                  누적 공덕(☸️):{' '}
                  <strong className="text-amber-300 font-mono text-sm">
                    {buddhistLifestyle.meritPoints.toLocaleString()} 공덕
                  </strong>
                </span>
                <span>·</span>
                <span>오늘 완료 기록: {buddhistLifestyle.prayerLogs.length}회</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={buddhistLifestyle.enabled}
                onClick={() => {
                  if (onToggleLifestyle) {
                    onToggleLifestyle();
                  } else {
                    const res = toggleBuddhistLifestyle();
                    if (!res.enabled) {
                      stopBuddhistBellSound();
                      if (isSutraPlayerOpen) {
                        onStopSutraPlayer();
                      }
                    }
                    onSuccessNotice(res.message);
                  }
                }}
                className={`px-3 py-2 rounded-xl text-xs font-black border transition-all min-h-[40px] flex items-center gap-2.5 ${
                  buddhistLifestyle.enabled
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 border-slate-600 hover:bg-slate-700'
                }`}
              >
                <span>{buddhistLifestyle.enabled ? '☸️ 불교 생활양식 켜짐' : '☸️ 불교 생활양식 꺼짐'}</span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    buddhistLifestyle.enabled ? 'bg-slate-950/80' : 'bg-slate-950/60'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full transition-transform ${
                      buddhistLifestyle.enabled
                        ? 'translate-x-4.5 bg-amber-300'
                        : 'translate-x-1 bg-slate-400'
                    }`}
                  />
                </span>
                <span className="font-mono text-[10px]">
                  {buddhistLifestyle.enabled ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !buddhistLifestyle.soundAlertEnabled;
                  updateBuddhistSettings({ soundAlertEnabled: next });
                  if (next) {
                    playBuddhistBellSound(false);
                    onSuccessNotice('🔔 기도·예불 시간 범종 알림음이 켜졌습니다.');
                  } else {
                    stopBuddhistBellSound();
                    onSuccessNotice('🔇 기도·예불 시간 범종 알림음이 꺼졌습니다.');
                  }
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 min-h-[40px] ${
                  buddhistLifestyle.soundAlertEnabled
                    ? 'bg-slate-800 text-amber-300 border-amber-500/40'
                    : 'bg-slate-950 text-slate-500 border-slate-800'
                }`}
                title="기도 시간 범종·목탁 알림음 설정"
              >
                {buddhistLifestyle.soundAlertEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span>{buddhistLifestyle.soundAlertEnabled ? '범종 알림음 ON' : '알림음 OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  stopBuddhistBellSound();
                  if (isSutraPlayerOpen) {
                    onStopSutraPlayer();
                  }
                  onSuccessNotice('🔕 재생 중인 불교 알림음과 불경 재생이 즉시 꺼졌습니다.');
                }}
                className="px-3 py-2 rounded-xl text-xs font-bold border bg-slate-900 hover:bg-slate-800 text-rose-300 border-rose-500/35 flex items-center gap-1.5 min-h-[40px]"
                title="현재 울리는 알림음 및 불경 소리 즉시 끄기"
              >
                <BellOff className="w-4 h-4" />
                <span>소리 즉시 끄기</span>
              </button>
            </div>
          </div>

          {!buddhistLifestyle.enabled && (
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300">
              <span>
                ⏸️ 현재 <strong className="text-white">불교 생활양식이 꺼져(OFF)</strong> 있어 아침(10:00 AM)·점심(12:00 PM)·저녁(8:00 PM) 기도 알림 및 새벽(12:00 AM) 불경 자동 재생이 대기 중입니다.
              </span>
              <button
                type="button"
                onClick={() => {
                  if (onToggleLifestyle) {
                    onToggleLifestyle();
                  } else {
                    const res = toggleBuddhistLifestyle(true);
                    onSuccessNotice(res.message);
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shrink-0"
              >
                지금 다시 켜기 (ON)
              </button>
            </div>
          )}

          {/* 4 Scheduled Prayer & Midnight Sutra Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <span>시간대별 자동 기도 알림 &amp; 새벽 불경 스케줄</span>
              </h3>
              <span className="text-[11px] text-slate-400">
                각 시간대가 되면 자동 알림 · 테스트 버튼으로 즉시 체험 가능
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUDDHIST_PRAYER_SCHEDULE.map((sched) => {
                const triggeredToday =
                  buddhistLifestyle.lastTriggeredByDate[sched.type] === kstClock.dateKey;
                const isMidnight = sched.type === 'midnight_sutra';

                return (
                  <div
                    key={sched.type}
                    className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-all ${
                      isMidnight
                        ? 'bg-gradient-to-br from-rose-950/35 via-slate-950 to-amber-950/25 border-rose-500/40'
                        : 'bg-slate-950/85 border-slate-800 hover:border-amber-500/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl leading-none">{sched.icon}</span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              {getScheduleBadgeIcon(sched.type)}
                              <span className="text-sm font-black text-white">{sched.label}</span>
                            </div>
                            <span className="text-[11px] font-mono font-bold text-amber-300 block">
                              매일 {sched.scheduledTimeLabel} ({String(sched.hour24).padStart(2, '0')}:
                              {String(sched.minute).padStart(2, '0')})
                            </span>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            triggeredToday
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : isMidnight
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {triggeredToday ? '오늘 알림 완료' : isMidnight ? '유튜브 자동재생' : '자동 알림 대기'}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">{sched.description}</p>

                      <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80 text-[11px] text-amber-200/90 leading-snug">
                        📜 {sched.chantVerse}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onTriggerTestSchedule(sched.type)}
                        className={`py-2 px-2.5 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 border transition-all ${
                          isMidnight
                            ? 'bg-rose-600/20 hover:bg-rose-600/30 text-rose-200 border-rose-500/40'
                            : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>{isMidnight ? '12:00 AM 재생 테스트' : '알림 테스트'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (buddhistLifestyle.soundAlertEnabled) {
                            playBuddhistBellSound(isMidnight);
                          }
                          const res = completeBuddhistPrayer(sched.type);
                          onSuccessNotice(res.message);
                        }}
                        className="py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] flex items-center justify-center gap-1 shadow"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isMidnight ? '독송 수행 (+300)' : `기도 올리기 (+${sched.meritPoints})`}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Designated National Certified Buddhist Temples (국가공인 불교 사찰 4대 성지) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-950/35 via-slate-950 to-slate-900 border border-amber-500/45 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">🏯</span>
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2 flex-wrap">
                    <span>국가공인 불교 사찰 찾아가서 기도하기</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black">
                      국가공인 {NATIONAL_BUDDHIST_TEMPLES.length}대 도량
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    &apos;절 찾아가기&apos;를 누르면 지도 내비게이션이 설정되며, 차를 몰고 사찰에 도착하면 대웅전 기도실이 열립니다. (현장 도착 보너스 +50 공덕)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="text-[11px] font-bold text-amber-300 shrink-0">
                🙏 사찰 발원문:
              </label>
              <input
                type="text"
                value={templeWishInput}
                onChange={(e) => setTempleWishInput(e.target.value)}
                maxLength={60}
                placeholder="사찰에서 올릴 소원이나 기도 제목을 입력하세요"
                className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/35 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {NATIONAL_BUDDHIST_TEMPLES.map((temple) => {
                const visitCount = buddhistLifestyle.prayerLogs.filter(
                  (log) => log.templeName === temple.shortName
                ).length;

                return (
                  <div
                    key={temple.id}
                    className="p-4 rounded-2xl bg-slate-950/90 border border-amber-500/35 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-black">
                          ☸️ {temple.designationNumber}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {visitCount > 0 && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 font-bold">
                              참배 {visitCount}회
                            </span>
                          )}
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-cyan-300 font-bold">
                            {temple.district === '일산구' ? '👑 수도 일산구' : '🛡️ 덕양구'}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-black text-white">{temple.shortName}</h4>
                        <span className="text-[11px] text-amber-300 font-semibold block">
                          {temple.sect} · {temple.mainHall}
                        </span>
                        {temple.certAuthority && (
                          <span className="text-[10px] text-emerald-300/90 font-semibold block mt-0.5">
                            🏛️ {temple.certAuthority}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-400 flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{temple.address}</span>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed">{temple.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {onGoToTempleOnMap && (
                        <button
                          type="button"
                          onClick={() => onGoToTempleOnMap(temple)}
                          className="py-2 px-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] flex items-center justify-center gap-1 shadow"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>절 찾아가기 (지도)</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (buddhistLifestyle.soundAlertEnabled) {
                            playBuddhistBellSound(false);
                          }
                          const res = completeTemplePilgrimage(temple.id, {
                            ritualType: '삼배_예불',
                            wishText: templeWishInput,
                          });
                          onSuccessNotice(res.message);
                        }}
                        className={`py-2 px-2.5 rounded-xl font-bold text-[11px] flex items-center justify-center gap-1 border ${
                          onGoToTempleOnMap
                            ? 'bg-slate-800 hover:bg-slate-700 text-amber-200 border-amber-500/35'
                            : 'col-span-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black border-amber-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>바로 참배 (+{temple.meritReward})</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* YouTube Sutra Integration Section (새벽 12:00 AM 불경 재생 · 유튜브 연동) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-rose-500/40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Youtube className="w-5 h-5 text-red-500" />
                <div>
                  <h3 className="text-sm font-black text-white">
                    기도시간 &amp; 새벽 12:00 AM 유튜브 불경 자동 플레이어
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    매일 아침 10:00 · 점심 12:00 · 저녁 8:00 · 자정 12:00 AM 기도시간이 되면 아래 선택된 불경이 자동 재생됩니다.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateBuddhistSettings({
                      autoPlayMidnightSutra: !buddhistLifestyle.autoPlayMidnightSutra,
                    })
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                    buddhistLifestyle.autoPlayMidnightSutra
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {buddhistLifestyle.autoPlayMidnightSutra ? '기도시간 불경 자동재생 ON' : '자동재생 OFF'}
                </button>
              </div>
            </div>

            {/* Sutra Presets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {BUDDHIST_YOUTUBE_SUTRAS.map((preset) => {
                const isSelected =
                  !customVideoId && buddhistLifestyle.selectedSutraId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      updateBuddhistSettings({
                        selectedSutraId: preset.id,
                        customYoutubeUrl: '',
                      });
                      setCustomUrlInput('');
                      onSuccessNotice(`🪷 '${preset.title}' 불경으로 설정되었습니다.`);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all space-y-1 ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-400 ring-1 ring-amber-400/50'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold text-rose-400">{preset.monkOrChannel}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                        {preset.durationLabel}
                      </span>
                    </div>
                    <p className="text-xs font-black text-white line-clamp-2">{preset.title}</p>
                    <p className="text-[10px] text-slate-400 line-clamp-2">{preset.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Custom YouTube URL Input */}
            <form onSubmit={handleApplyCustomUrl} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                placeholder="원하는 유튜브 불경 링크 또는 영상 ID 붙여넣기 (예: https://www.youtube.com/watch?v=...)"
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs shrink-0 border border-amber-500/30"
              >
                유튜브 링크 연동
              </button>
            </form>

            {/* Controls & Embedded Preview */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="text-xs text-slate-300 truncate max-w-md">
                선택된 불경: <strong className="text-amber-300">{activeSutraTitle}</strong>
              </div>
              <div className="flex items-center gap-2">
                {isSutraPlayerOpen ? (
                  <button
                    type="button"
                    onClick={onStopSutraPlayer}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Square className="w-3.5 h-3.5 fill-rose-300" />
                    <span>재생 중지</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (buddhistLifestyle.soundAlertEnabled) playBuddhistBellSound(true);
                      onStartSutraPlayer();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/30"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>지금 불경 재생 (유튜브)</span>
                  </button>
                )}

                <a
                  href={`https://www.youtube.com/watch?v=${activeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>YouTube에서 열기</span>
                </a>
              </div>
            </div>

            {isSutraPlayerOpen && (
              <div className="p-3.5 rounded-2xl border border-amber-400/50 bg-slate-900 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
                <span>🪷 하단 고정 불경 플레이어에서 끊김 없이 재생 중입니다.</span>
                <button
                  type="button"
                  onClick={onStopSutraPlayer}
                  className="px-3 py-1.5 rounded-lg bg-rose-600/25 hover:bg-rose-600/40 border border-rose-500/40 text-rose-200 font-bold"
                >
                  불경 끄기
                </button>
              </div>
            )}
          </div>

          {/* Prayer Log History */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>최근 기도 및 불경 수행 기록</span>
            </div>
            {buddhistLifestyle.prayerLogs.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center text-xs text-slate-500">
                아직 기도·불경 수행 기록이 없습니다. 위 일정 카드에서 기도를 올리거나 불경을 재생해 보세요!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {buddhistLifestyle.prayerLogs.slice(0, 8).map((log) => {
                  const parsedTime = Date.parse(log.timestamp);
                  const timeLabel = Number.isNaN(parsedTime)
                    ? '시각 미상'
                    : new Date(parsedTime).toLocaleTimeString('ko-KR');
                  return (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-slate-950/85 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-white block truncate">{log.title}</span>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {log.scheduledTimeLabel} · {timeLabel}
                        </span>
                        {log.wishText && (
                          <span className="text-[10px] text-amber-200/85 block truncate mt-0.5">
                            🙏 &ldquo;{log.wishText}&rdquo;
                          </span>
                        )}
                      </div>
                      <span className="text-amber-300 font-mono font-black shrink-0">
                        +{log.meritEarned ?? 0} 공덕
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
