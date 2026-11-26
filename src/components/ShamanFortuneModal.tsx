import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Sparkles,
  MapPin,
  Navigation,
  Flame,
  ScrollText,
  Layers,
  Users,
  Trash2,
  RefreshCw,
  Volume2,
  Shield,
  Calendar,
  Compass,
  Coins,
  Heart,
  Briefcase,
  Car,
} from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';
import {
  FortuneConsultationRecord,
  ObanggiFlagColor,
  ShamanHouseInfo,
  TarotCardDrawn,
} from '../types';
import {
  SHAMAN_FORTUNE_HOUSES,
  FORTUNE_TOPICS,
  EARTHLY_HOURS,
  MAJOR_ARCANA_CARDS,
  OBANGGI_MEANINGS,
  calculateSajuReading,
  generateShamanReading,
  generateTarotReading,
  playShamanBellSound,
} from '../utils/fortuneEngine';

interface ShamanFortuneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onGoToHouseOnMap: (house: ShamanHouseInfo) => void;
  initialHouseId?: string | null;
  initialTab?: FortuneTabMode | null;
  onsiteHouseId?: string | null;
}

export type FortuneTabMode = 'shaman' | 'saju' | 'tarot' | 'history';

const TAROT_SPREADS = [
  { id: 'past-present-future', label: '과거 · 현재 · 미래', positions: ['과거 (흐름)', '현재 (중심)', '미래 (결과)'] },
  { id: 'inner-relation-outcome', label: '속마음 · 관계 · 결말', positions: ['내 마음/입장', '상대/상황 속마음', '최종 결말'] },
  { id: 'wealth-opportunity-advice', label: '금전 · 기회 · 조언', positions: ['현재 재물운', '숨은 기회', '신의 조언'] },
] as const;

const OBANGGI_ORDER: ObanggiFlagColor[] = ['백기', '홍기', '황기', '청기', '흑기'];

function createShuffledDeckIndices(): number[] {
  const arr = MAJOR_ARCANA_CARDS.map((_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 12);
}

export const ShamanFortuneModal: React.FC<ShamanFortuneModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onGoToHouseOnMap,
  initialHouseId,
  initialTab,
  onsiteHouseId,
}) => {
  const {
    currentUser,
    isDeveloper,
    users,
    fortuneHistory,
    consultShamanFortune,
    clearFortuneHistory,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<FortuneTabMode>(initialTab || 'shaman');
  const [selectedHouseId, setSelectedHouseId] = useState<string>(
    initialHouseId || SHAMAN_FORTUNE_HOUSES[0].id
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(FORTUNE_TOPICS[0]);

  // Subject & compatibility partner (Current Citizen OR Registered Owner/OC Character)
  const [subjectTargetId, setSubjectTargetId] = useState<string>('self');
  const [partnerTargetId, setPartnerTargetId] = useState<string>('none');

  // Shaman divination & talisman states
  const [selectedObanggi, setSelectedObanggi] = useState<ObanggiFlagColor | null>(null);
  const [talismanMode, setTalismanMode] = useState<boolean>(false);

  // Saju states
  const [birthDate, setBirthDate] = useState<string>('1998-05-15');
  const [birthHourId, setBirthHourId] = useState<string>('o');
  const [gender, setGender] = useState<'남' | '여'>('남');

  // Tarot states
  const [spreadId, setSpreadId] = useState<string>(TAROT_SPREADS[0].id);
  const [deckIndices, setDeckIndices] = useState<number[]>(() => createShuffledDeckIndices());
  const [pickedCardSlots, setPickedCardSlots] = useState<Array<{ cardIdx: number; reversed: boolean }>>([]);

  // Latest active result shown in view
  const [latestResult, setLatestResult] = useState<FortuneConsultationRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialHouseId && SHAMAN_FORTUNE_HOUSES.some((h) => h.id === initialHouseId)) {
      setSelectedHouseId(initialHouseId);
    }
    if (initialTab) {
      setActiveTab(initialTab);
    }
    setLatestResult(null);
    setPickedCardSlots([]);
  }, [isOpen, initialHouseId, initialTab, onsiteHouseId]);

  const selectedHouse = useMemo(
    () => SHAMAN_FORTUNE_HOUSES.find((h) => h.id === selectedHouseId) || SHAMAN_FORTUNE_HOUSES[0],
    [selectedHouseId]
  );

  const isOnsiteVisit = Boolean(onsiteHouseId && onsiteHouseId === selectedHouse.id);
  const effectiveBaseFee = isOnsiteVisit
    ? Math.round(selectedHouse.feeKRW * 0.8)
    : selectedHouse.feeKRW;

  const myFortuneLogs = useMemo(
    () => fortuneHistory.filter((r) => r.userId === currentUser.id),
    [fortuneHistory, currentUser.id]
  );

  if (!isOpen) return null;

  const subjectName =
    subjectTargetId === 'self'
      ? currentUser.nickname
      : users.find((u) => u.id === subjectTargetId)?.nickname || currentUser.nickname;

  const partnerName =
    partnerTargetId === 'none'
      ? undefined
      : partnerTargetId === 'self'
      ? currentUser.nickname
      : users.find((u) => u.id === partnerTargetId)?.nickname;

  const activeSpread = TAROT_SPREADS.find((s) => s.id === spreadId) || TAROT_SPREADS[0];

  const handleConsultShaman = (flagOverride?: ObanggiFlagColor) => {
    playShamanBellSound();
    const chosenFlag =
      flagOverride ||
      OBANGGI_ORDER[Math.floor(Math.random() * OBANGGI_ORDER.length)];
    setSelectedObanggi(chosenFlag);

    const reading = generateShamanReading({
      flag: chosenFlag,
      topic: selectedTopic,
      subjectName,
      partnerName,
      masterName: selectedHouse.masterName,
      talismanMode,
    });

    const fee = talismanMode ? effectiveBaseFee + 10000 : effectiveBaseFee;
    const score = isOnsiteVisit ? Math.min(99, reading.fortuneScore + 3) : reading.fortuneScore;

    const res = consultShamanFortune({
      houseId: selectedHouse.id,
      houseName: isOnsiteVisit ? `${selectedHouse.name} [현장대면]` : selectedHouse.name,
      masterName: selectedHouse.masterName,
      consultationType: talismanMode ? 'talisman_charm' : 'shaman_divination',
      questionTopic: selectedTopic,
      subjectName,
      partnerName,
      feeKRW: fee,
      fortuneScore: score,
      headline: reading.headline,
      detailedReading: reading.detailedReading,
      advice: reading.advice,
      obanggiFlag: chosenFlag,
      talismanTitle: reading.talismanTitle,
    });

    if (!res.success || !res.record) {
      onSuccessNotice(res.message);
      return;
    }

    setLatestResult(res.record);
    onSuccessNotice(res.message);
  };

  const handleCalculateSaju = (e: React.FormEvent) => {
    e.preventDefault();
    const reading = calculateSajuReading({
      birthDate,
      birthHourId,
      gender,
      topic: selectedTopic,
      subjectName,
      partnerName,
    });

    const res = consultShamanFortune({
      houseId: selectedHouse.id,
      houseName: isOnsiteVisit ? `${selectedHouse.name} [현장대면]` : selectedHouse.name,
      masterName: selectedHouse.masterName,
      consultationType: 'saju_analysis',
      questionTopic: selectedTopic,
      subjectName,
      partnerName,
      feeKRW: effectiveBaseFee,
      fortuneScore: isOnsiteVisit ? Math.min(99, reading.fortuneScore + 3) : reading.fortuneScore,
      headline: reading.headline,
      detailedReading: reading.detailedReading,
      advice: reading.advice,
      sajuSummary: reading.sajuSummary,
    });

    if (!res.success || !res.record) {
      onSuccessNotice(res.message);
      return;
    }

    setLatestResult(res.record);
    onSuccessNotice(res.message);
  };

  const handleResetTarotDeck = () => {
    setDeckIndices(createShuffledDeckIndices());
    setPickedCardSlots([]);
  };

  const handlePickTarotCard = (cardIdx: number) => {
    if (pickedCardSlots.some((s) => s.cardIdx === cardIdx)) return;
    if (pickedCardSlots.length >= 3) return;

    const reversed = Math.random() < 0.35;
    const nextSlots = [...pickedCardSlots, { cardIdx, reversed }];
    setPickedCardSlots(nextSlots);

    if (nextSlots.length === 3) {
      const drawnCards: TarotCardDrawn[] = nextSlots.map((slot, posIdx) => {
        const tmpl = MAJOR_ARCANA_CARDS[slot.cardIdx];
        return {
          id: tmpl.id,
          numeral: tmpl.numeral,
          nameKr: tmpl.nameKr,
          nameEn: tmpl.nameEn,
          emoji: tmpl.emoji,
          reversed: slot.reversed,
          positionLabel: activeSpread.positions[posIdx],
          keywords: slot.reversed ? tmpl.reversedKeywords : tmpl.uprightKeywords,
          interpretation: slot.reversed ? tmpl.reversedMeaning : tmpl.uprightMeaning,
        };
      });

      const reading = generateTarotReading({
        drawnCards,
        topic: selectedTopic,
        subjectName,
        partnerName,
      });

      const res = consultShamanFortune({
        houseId: selectedHouse.id,
        houseName: isOnsiteVisit ? `${selectedHouse.name} [현장대면]` : selectedHouse.name,
        masterName: selectedHouse.masterName,
        consultationType: 'tarot_reading',
        questionTopic: `${selectedTopic} (${activeSpread.label})`,
        subjectName,
        partnerName,
        feeKRW: effectiveBaseFee,
        fortuneScore: isOnsiteVisit ? Math.min(99, reading.fortuneScore + 3) : reading.fortuneScore,
        headline: reading.headline,
        detailedReading: reading.detailedReading,
        advice: reading.advice,
        tarotCards: drawnCards,
      });

      if (!res.success || !res.record) {
        onSuccessNotice(res.message);
        return;
      }

      setLatestResult(res.record);
      onSuccessNotice(res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-rose-500/40 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[93vh] flex flex-col">
        {/* Sticky Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-slate-950 via-rose-950/35 to-purple-950/35 sticky top-0 z-10 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500/30 to-purple-600/30 border border-rose-400/50 flex items-center justify-center text-2xl shadow-lg">
              🔮
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 flex-wrap">
                <span>대발해제국 무당점집 · 사주팔자 · 타로 신당</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 font-bold border border-rose-400/40">
                  일산·덕양 영험 명당 4선
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                오방기 신점·부적 봉안, 만세력 60갑자 사주오행, 22장 메이저 타로 3카드 &amp; 시민 인연 궁합 풀이
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="무당점집 사주타로 창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {isOnsiteVisit && (
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950/75 via-rose-950/60 to-purple-950/70 border border-emerald-400/50 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-[10px]">
                  🏮 현장 대면 방문 중
                </span>
                <span className="font-bold text-white">
                  [{selectedHouse.name}] 현장에서 {selectedHouse.masterName}과 직접 점사·사주·타로 상담 중입니다!
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-300">
                ✨ 현장 우대 복채 20% 할인 &amp; 영험 기운 +3점 적용
              </span>
            </div>
          )}

          {/* 1. Select Shaman House & Map Navigation */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-black text-slate-200">
                  1단계. 방문할 제국 점집 / 사주·타로 명당 선택
                </span>
              </div>
              <button
                type="button"
                onClick={() => onGoToHouseOnMap(selectedHouse)}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-cyan-300" />
                <span>🗺️ 지도에서 점집 찾아가기 ({selectedHouse.district})</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SHAMAN_FORTUNE_HOUSES.map((house) => {
                const isSelected = house.id === selectedHouse.id;
                return (
                  <button
                    key={house.id}
                    type="button"
                    onClick={() => setSelectedHouseId(house.id)}
                    className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'bg-slate-800/95 border-rose-400 shadow-lg shadow-rose-950/30 ring-1 ring-rose-400/50'
                        : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="text-[10px] font-black px-2 py-0.5 rounded border"
                        style={{
                          backgroundColor: `${house.accentColor}22`,
                          borderColor: `${house.accentColor}66`,
                          color: '#f8fafc',
                        }}
                      >
                        {house.badge}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-amber-300">
                        {isDeveloper ? '국고 면제' : `${house.feeKRW.toLocaleString()}원`}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs font-black text-white leading-snug">{house.name}</div>
                      <div className="text-[11px] text-rose-300 font-semibold mt-0.5">
                        {house.masterName}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">
                        {house.specialty}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Subject, Compatibility Partner & Question Topic */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
            <div>
              <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 mb-1.5">
                <Users className="w-3.5 h-3.5 text-pink-400" />
                <span>점사 대상 (본인 / 제국 시민)</span>
              </label>
              <select
                value={subjectTargetId}
                onChange={(e) => setSubjectTargetId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-rose-400"
              >
                <option value="self">👤 내 계정 ({currentUser.nickname})</option>
                {users
                  .filter((u) => u.id !== currentUser.id)
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      [{u.socialRank}] {u.nickname}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 mb-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>궁합 상대 (선택 시 인연 궁합 풀이)</span>
              </label>
              <select
                value={partnerTargetId}
                onChange={(e) => setPartnerTargetId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-rose-400"
              >
                <option value="none">개인 운세만 보기 (상대 없음)</option>
                <option value="self">👤 내 계정 ({currentUser.nickname})와 궁합</option>
                {users
                  .filter((u) => u.id !== currentUser.id)
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      [{u.socialRank}] {u.nickname}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>기도 / 질문 분야</span>
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-rose-400"
              >
                {FORTUNE_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Mode Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('shaman')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 whitespace-nowrap transition-all border ${
                activeTab === 'shaman'
                  ? 'bg-rose-600 text-white border-rose-400 shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>🏮 무당 신점 · 오방기 & 부적</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('saju')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 whitespace-nowrap transition-all border ${
                activeTab === 'saju'
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <ScrollText className="w-4 h-4" />
              <span>📜 정통 사주팔자 · 오행</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('tarot')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 whitespace-nowrap transition-all border ${
                activeTab === 'tarot'
                  ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>🃏 타로 3카드 리딩</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 whitespace-nowrap transition-all border ${
                activeTab === 'history'
                  ? 'bg-slate-200 text-slate-950 border-white shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <span>🗂️ 점사 기록 ({myFortuneLogs.length})</span>
            </button>
          </div>

          {/* TAB 1: SHAMAN DIVINATION & TALISMAN */}
          {activeTab === 'shaman' && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-950/35 via-slate-950 to-slate-950 border border-rose-500/35 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-rose-200 flex items-center gap-2">
                    <span>🔔 신령님 오방기(五方旗) 뽑기 · {selectedHouse.masterName}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    방울을 울리고 다섯 빛깔 깃발 중 하나를 잡거나 신령의 점지에 맡겨 오늘의 공수와 부적을 받으세요.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playShamanBellSound()}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>방울 울리기</span>
                  </button>

                  <label className="px-3 py-2 rounded-xl bg-slate-900 border border-rose-500/40 text-xs font-bold text-rose-200 flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={talismanMode}
                      onChange={(e) => setTalismanMode(e.target.checked)}
                      className="accent-rose-500"
                    />
                    <span>🧧 영험 부적 봉안 (+10,000원)</span>
                  </label>
                </div>
              </div>

              {/* 5 Obanggi Flags */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {OBANGGI_ORDER.map((flag) => {
                  const meta = OBANGGI_MEANINGS[flag];
                  const isActive = selectedObanggi === flag;
                  return (
                    <button
                      key={flag}
                      type="button"
                      onClick={() => handleConsultShaman(flag)}
                      className={`p-3 rounded-2xl border transition-all flex flex-col items-center text-center gap-1.5 hover:-translate-y-0.5 ${
                        meta.bgClass
                      } ${isActive ? 'ring-2 ring-amber-300 scale-[1.02]' : 'opacity-90 hover:opacity-100'}`}
                    >
                      <span className="text-lg font-black">🚩 {flag}</span>
                      <span className="text-[10px] font-bold leading-tight line-clamp-2 opacity-90">
                        {meta.meaning.split('·')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleConsultShaman()}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Flame className="w-4 h-4" />
                <span>
                  {talismanMode
                    ? `무작위 오방기 공수 + 맞춤 부적 내리기 (${
                        isDeveloper ? '국고 면제' : `${(effectiveBaseFee + 10000).toLocaleString()}원`
                      })`
                    : `신령께 맡겨 오방기 한 점 뽑기 (${
                        isDeveloper ? '국고 면제' : `${effectiveBaseFee.toLocaleString()}원`
                      })`}
                </span>
              </button>
            </div>
          )}

          {/* TAB 2: SAJU FOUR PILLARS */}
          {activeTab === 'saju' && (
            <form
              onSubmit={handleCalculateSaju}
              className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-950 to-slate-950 border border-amber-500/35 space-y-4"
            >
              <div>
                <h3 className="text-sm font-black text-amber-200 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>📜 60갑자 사주팔자 · 오행(목·화·토·금·수) 만세력 풀이</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  생년월일과 태어난 시(12시진)를 입력하면 년·월·일·시 사주 원국과 오늘의 재물·연애·직업·안전운을 산출합니다.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    생년월일 (양력)
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    min="1920-01-01"
                    max="2099-12-31"
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    태어난 시간 (12시진)
                  </label>
                  <select
                    value={birthHourId}
                    onChange={(e) => setBirthHourId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
                  >
                    {EARTHLY_HOURS.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">성별</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['남', '여'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`py-2 rounded-xl text-xs font-black border transition-colors ${
                          gender === g
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        {g === '남' ? '건명 (남)' : '곤명 (여)'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <ScrollText className="w-4 h-4" />
                <span>
                  사주 원국 & 오늘의 오행 운세 감정하기 ({isDeveloper ? '국고 면제' : `${effectiveBaseFee.toLocaleString()}원`})
                </span>
              </button>
            </form>
          )}

          {/* TAB 3: TAROT 3-CARD SPREAD */}
          {activeTab === 'tarot' && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-950/35 via-slate-950 to-slate-950 border border-purple-500/35 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-purple-200 flex items-center gap-2">
                    <span>🃏 메이저 아르카나 3카드 타로 리딩 ({pickedCardSlots.length}/3 선택됨)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    마음을 집중하고 아래 12장의 뒷면 카드 중 3장을 차례대로 클릭해 뽑아주세요.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={spreadId}
                    onChange={(e) => {
                      setSpreadId(e.target.value);
                      handleResetTarotDeck();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-purple-500/40 text-xs font-bold text-purple-200"
                  >
                    {TAROT_SPREADS.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        배열: {sp.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleResetTarotDeck}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>다시 섞기</span>
                  </button>
                </div>
              </div>

              {/* Face-down Tarot Deck Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                {deckIndices.map((cardIdx, idx) => {
                  const slotOrder = pickedCardSlots.findIndex((s) => s.cardIdx === cardIdx);
                  const isPicked = slotOrder !== -1;
                  const tmpl = MAJOR_ARCANA_CARDS[cardIdx];
                  const slotData = isPicked ? pickedCardSlots[slotOrder] : null;

                  return (
                    <button
                      key={`${cardIdx}-${idx}`}
                      type="button"
                      disabled={isPicked || pickedCardSlots.length >= 3}
                      onClick={() => handlePickTarotCard(cardIdx)}
                      className={`h-24 sm:h-28 rounded-2xl border p-2 flex flex-col items-center justify-center transition-all ${
                        isPicked && slotData
                          ? 'bg-gradient-to-b from-purple-900/90 to-slate-900 border-amber-400 shadow-lg shadow-purple-950/60'
                          : pickedCardSlots.length >= 3
                          ? 'bg-slate-950/50 border-slate-800 opacity-40 cursor-not-allowed'
                          : 'bg-gradient-to-b from-indigo-950 to-slate-950 border-purple-500/40 hover:border-amber-300 hover:-translate-y-1 cursor-pointer'
                      }`}
                    >
                      {isPicked && slotData ? (
                        <>
                          <span className="text-[9px] font-bold text-amber-300 mb-0.5">
                            {activeSpread.positions[slotOrder].split(' ')[0]}
                          </span>
                          <span
                            className={`text-xl sm:text-2xl leading-none ${
                              slotData.reversed ? 'rotate-180' : ''
                            }`}
                          >
                            {tmpl.emoji}
                          </span>
                          <span className="text-[11px] font-black text-white mt-1 truncate max-w-full">
                            {tmpl.nameKr}
                          </span>
                          <span
                            className={`text-[9px] font-bold ${
                              slotData.reversed ? 'text-rose-300' : 'text-emerald-300'
                            }`}
                          >
                            {slotData.reversed ? '역방향' : '정방향'}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-xl opacity-80">🌙</span>
                          <span className="text-[10px] font-mono text-purple-300/80 mt-1">
                            ARCANA #{idx + 1}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] text-slate-400 text-right">
                3번째 카드를 선택하면 자동으로 복채({isDeveloper ? '국고 면제' : `${effectiveBaseFee.toLocaleString()}원`})가 정산되며 해답이 열립니다.
              </div>
            </div>
          )}

          {/* TAB 4: SAVED HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-300">
                  내가 본 점사·사주·타로 기록 ({myFortuneLogs.length}건)
                </span>
                {myFortuneLogs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const res = clearFortuneHistory();
                      setLatestResult(null);
                      onSuccessNotice(res.message);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-rose-300 text-[11px] font-bold flex items-center gap-1 border border-slate-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>기록 비우기</span>
                  </button>
                )}
              </div>

              {myFortuneLogs.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400">
                  아직 조회한 점사 기록이 없습니다. 위 탭에서 신점, 사주팔자, 타로를 먼저 봐보세요!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {myFortuneLogs.map((log) => (
                    <button
                      key={log.id}
                      type="button"
                      onClick={() => setLatestResult(log)}
                      className="text-left p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-rose-400/50 transition-all space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30">
                          {log.houseName}
                        </span>
                        <span className="text-xs font-mono font-black text-amber-300">
                          운세 {log.fortuneScore}점
                        </span>
                      </div>
                      <div className="text-xs font-black text-white line-clamp-1">
                        {log.headline}
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-2">
                        {log.detailedReading}
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1">
                        <span>
                          대상: {log.subjectName}
                          {log.partnerName ? ` × ${log.partnerName}` : ''}
                        </span>
                        <span>{new Date(log.createdAt).toLocaleString('ko-KR')}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* RESULT PANEL (Displays immediately after Shaman / Saju / Tarot or clicking History) */}
          {latestResult && (
            <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-950 via-rose-950/25 to-purple-950/25 border border-amber-400/50 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40">
                      {latestResult.houseName} · {latestResult.masterName}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      대상: {latestResult.subjectName}
                      {latestResult.partnerName ? ` × ${latestResult.partnerName}` : ''}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-white mt-1.5">
                    {latestResult.headline}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="px-3.5 py-2 rounded-2xl bg-slate-900 border border-amber-400/40 text-center">
                    <div className="text-[10px] text-slate-400 font-bold">종합 길운지수</div>
                    <div className="text-lg font-mono font-black text-amber-300">
                      {latestResult.fortuneScore}점
                    </div>
                  </div>
                </div>
              </div>

              {/* Talisman Charm Card if generated */}
              {latestResult.talismanTitle && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-amber-500/20 border border-amber-400/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-12 rounded-lg bg-amber-400 text-rose-700 font-black flex items-center justify-center text-lg border-2 border-rose-600 shadow">
                      符
                    </div>
                    <div>
                      <div className="text-xs font-black text-amber-200 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-amber-300" />
                        <span>봉안된 신당 부적: {latestResult.talismanTitle}</span>
                      </div>
                      <div className="text-[11px] text-amber-100/80 mt-0.5">
                        {latestResult.obanggiFlag} 공수에 맞춰 {latestResult.subjectName}님의 액운을 막고 복을 부릅니다.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Saju 4 Pillars & 5 Elements Visuals */}
              {latestResult.sajuSummary && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: '년주 (조상·초년)', value: latestResult.sajuSummary.yearPillar },
                      { label: '월주 (부모·청년)', value: latestResult.sajuSummary.monthPillar },
                      { label: '일주 (본인·배우자)', value: latestResult.sajuSummary.dayPillar },
                      { label: '시주 (자녀·말년)', value: latestResult.sajuSummary.hourPillar },
                    ].map((p) => (
                      <div
                        key={p.label}
                        className="p-2.5 rounded-xl bg-slate-900 border border-amber-500/30 text-center"
                      >
                        <div className="text-[10px] text-slate-400">{p.label}</div>
                        <div className="text-sm font-black text-amber-200 mt-0.5">{p.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Five Elements Distribution */}
                  <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                      <span>오행 분포 ({latestResult.sajuSummary.zodiacAnimal})</span>
                      <span className="text-amber-300">
                        행운 방위: {latestResult.sajuSummary.luckyDirection} · 숫자{' '}
                        {latestResult.sajuSummary.luckyNumber}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {(
                        [
                          { key: '목', label: '목(木)', color: 'bg-emerald-500' },
                          { key: '화', label: '화(火)', color: 'bg-rose-500' },
                          { key: '토', label: '토(土)', color: 'bg-amber-400' },
                          { key: '금', label: '금(金)', color: 'bg-slate-200 text-slate-900' },
                          { key: '수', label: '수(水)', color: 'bg-blue-500' },
                        ] as const
                      ).map((el) => {
                        const count = latestResult.sajuSummary!.fiveElements[el.key];
                        return (
                          <div
                            key={el.key}
                            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-center"
                          >
                            <div className={`w-full h-1.5 rounded-full mb-1.5 ${el.color}`} />
                            <div className="text-[11px] font-bold text-slate-200">{el.label}</div>
                            <div className="text-xs font-mono font-black text-amber-300">{count}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-950 text-[11px] flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Coins className="w-3 h-3 text-amber-400" /> 재물운
                        </span>
                        <span className="font-mono font-black text-amber-300">
                          {latestResult.sajuSummary.wealthLuck}점
                        </span>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-950 text-[11px] flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Heart className="w-3 h-3 text-rose-400" /> 연애·궁합
                        </span>
                        <span className="font-mono font-black text-rose-300">
                          {latestResult.sajuSummary.loveLuck}점
                        </span>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-950 text-[11px] flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-emerald-400" /> 직업·승진
                        </span>
                        <span className="font-mono font-black text-emerald-300">
                          {latestResult.sajuSummary.careerLuck}점
                        </span>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-950 text-[11px] flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Car className="w-3 h-3 text-cyan-400" /> 안전운전
                        </span>
                        <span className="font-mono font-black text-cyan-300">
                          {latestResult.sajuSummary.drivingLuck}점
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tarot 3 Cards Reveal */}
              {latestResult.tarotCards && latestResult.tarotCards.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {latestResult.tarotCards.map((card) => (
                    <div
                      key={`${card.id}-${card.positionLabel}`}
                      className="p-3.5 rounded-2xl bg-slate-900/90 border border-purple-500/40 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-black text-purple-300">{card.positionLabel}</span>
                        <span
                          className={`font-bold px-1.5 py-0.5 rounded ${
                            card.reversed
                              ? 'bg-rose-500/20 text-rose-200'
                              : 'bg-emerald-500/20 text-emerald-200'
                          }`}
                        >
                          {card.reversed ? '역방향' : '정방향'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-2xl ${card.reversed ? 'rotate-180 inline-block' : ''}`}>
                          {card.emoji}
                        </span>
                        <div>
                          <div className="text-xs font-black text-white">
                            {card.numeral}. {card.nameKr}
                          </div>
                          <div className="text-[10px] text-slate-400">{card.nameEn}</div>
                        </div>
                      </div>
                      <div className="text-[10px] text-amber-300 font-semibold">
                        #{card.keywords.join(' #')}
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {card.interpretation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Detailed Reading & Advice */}
              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-200">
                  {latestResult.detailedReading}
                </div>
                <div className="p-3.5 rounded-2xl bg-amber-950/35 border border-amber-500/35 text-amber-200 font-semibold flex items-start gap-2">
                  <Compass className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{latestResult.advice}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
