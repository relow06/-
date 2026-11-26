import React, { useState, useMemo, useEffect } from 'react';
import {
  useSimulationStore,
  INTERCITY_BUS_REGION_OPTIONS,
  UNIVERSE_IMAGE_PATH,
} from '../store/simulationStore';
import { IntercityBusRegion, IntercityBusStop } from '../types';
import {
  Bus,
  X,
  Sparkles,
  MapPin,
  Flag,
  Navigation,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Route,
  Power,
  Loader2,
  ArrowRight,
  ShoppingBag,
  Edit3,
  Check,
} from 'lucide-react';

interface IntercityBusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onGoToBusShowroom: () => void;
  onDriveRoute: (routeId: string) => void;
}

interface RecommendedStopResponse {
  model: string;
  routeName: string;
  rationale: string;
  estimatedDistanceKm: number;
  estimatedDurationMin: number;
  recommendedFareKRW: number;
  intermediateStops: Array<{
    name: string;
    region: string;
    addressOrLandmark: string;
    lat: number;
    lng: number;
    etaMinutesFromStart: number;
  }>;
}

export const IntercityBusModal: React.FC<IntercityBusModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onGoToBusShowroom,
  onDriveRoute,
}) => {
  const {
    currentUser,
    ownedCars,
    intercityBusRoutes,
    createIntercityBusRoute,
    assignBusToIntercityRoute,
    toggleIntercityBusRoute,
    updateIntercityBusRouteNumber,
    deleteIntercityBusRoute,
  } = useSimulationStore();

  const [editingRouteId, setEditingRouteId] = useState<string | null>(null);
  const [editingRouteNumberInput, setEditingRouteNumberInput] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'routes' | 'create'>('create');

  // Form State
  const [originRegion, setOriginRegion] = useState<IntercityBusRegion>('발해제국 (경기도 고양시)');
  const [originStopName, setOriginStopName] = useState<string>('고양종합터미널 (백석)');
  const [destinationRegion, setDestinationRegion] = useState<IntercityBusRegion>('대한민국 충청남도 천안시');
  const [destinationStopName, setDestinationStopName] = useState<string>('천안종합버스터미널 (신부동)');

  const [routeNumber, setRouteNumber] = useState<string>('8200 직통');
  const [routeName, setRouteName] = useState<string>('');
  const [fareKRW, setFareKRW] = useState<number>(12500);
  const [estimatedDistanceKm, setEstimatedDistanceKm] = useState<number>(115);
  const [estimatedDurationMin, setEstimatedDurationMin] = useState<number>(110);
  const [geminiRationale, setGeminiRationale] = useState<string>('');
  const [intermediateStops, setIntermediateStops] = useState<
    Array<{
      name: string;
      region: string;
      addressOrLandmark: string;
      lat: number;
      lng: number;
      etaMinutesFromStart: number;
    }>
  >([]);

  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const myBuses = useMemo(
    () =>
      ownedCars.filter(
        (c) =>
          c.ownerId === currentUser.id &&
          (c.isIntercityBus ||
            c.model === '현대 유니버스' ||
            c.model === '스카니아 투어링' ||
            c.model === '볼보 9700' ||
            c.model === '만 라이온스 코치')
      ),
    [ownedCars, currentUser.id]
  );

  const [selectedBusId, setSelectedBusId] = useState<string>(myBuses[0]?.id || '');

  useEffect(() => {
    setSelectedBusId(myBuses[0]?.id || '');
  }, [currentUser.id]);

  useEffect(() => {
    if (selectedBusId && !myBuses.some((b) => b.id === selectedBusId)) {
      setSelectedBusId(myBuses[0]?.id || '');
    } else if (!selectedBusId && myBuses[0]?.id) {
      setSelectedBusId(myBuses[0].id);
    }
  }, [myBuses, selectedBusId]);

  const originPreset = useMemo(
    () =>
      INTERCITY_BUS_REGION_OPTIONS.find((r) => r.region === originRegion) ||
      INTERCITY_BUS_REGION_OPTIONS[0],
    [originRegion]
  );

  const destPreset = useMemo(
    () =>
      INTERCITY_BUS_REGION_OPTIONS.find((r) => r.region === destinationRegion) ||
      INTERCITY_BUS_REGION_OPTIONS[6],
    [destinationRegion]
  );

  if (!isOpen) return null;

  const resolveEndpointStopCoords = (
    region: IntercityBusRegion,
    stopName: string,
    isOrigin: boolean
  ): IntercityBusStop => {
    const preset = INTERCITY_BUS_REGION_OPTIONS.find((r) => r.region === region) || INTERCITY_BUS_REGION_OPTIONS[0];
    const matched = preset.stops.find((s) => s.name === stopName) || preset.stops[0];
    return {
      order: isOrigin ? 1 : 6,
      name: stopName.trim() || matched.name,
      region,
      addressOrLandmark:
        matched.name === stopName.trim()
          ? matched.addressOrLandmark
          : `${preset.shortLabel} 시외직통 정류소`,
      lat: matched.lat,
      lng: matched.lng,
      etaMinutesFromStart: isOrigin ? 0 : estimatedDurationMin,
      isOrigin,
      isDestination: !isOrigin,
    };
  };

  const handleRequestGeminiStops = async () => {
    if (!originStopName.trim() || !destinationStopName.trim()) {
      setAiError('출발지 정류장과 목적지 정류장 이름을 입력해 주세요.');
      return;
    }
    if (originStopName.trim() === destinationStopName.trim() && originRegion === destinationRegion) {
      setAiError('출발지와 목적지는 서로 다른 정류장으로 지정해야 합니다.');
      return;
    }

    setIsLoadingAi(true);
    setAiError(null);
    setFormFeedback(null);

    try {
      const selectedBus = myBuses.find((b) => b.id === (selectedBusId || myBuses[0]?.id));
      const response = await fetch('/api/intercity-bus/recommend-stops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originRegion,
          originStop: originStopName.trim(),
          destinationRegion,
          destinationStop: destinationStopName.trim(),
          busModel: selectedBus?.model,
        }),
      });
      const data = (await response.json()) as RecommendedStopResponse & { error?: string; details?: string };

      if (!response.ok) {
        const detailText = data.details ? ` (${String(data.details).slice(0, 140)})` : '';
        setAiError(`${data.error || 'Gemini AI 정류장 추천에 실패했습니다.'}${detailText}`);
        return;
      }

      if (!Array.isArray(data.intermediateStops) || data.intermediateStops.length !== 4) {
        setAiError('중간 경유 정류장 4개 추천 결과가 올바르지 않습니다. 다시 시도해 주세요.');
        return;
      }

      setIntermediateStops(data.intermediateStops);
      setRouteName(data.routeName);
      setEstimatedDistanceKm(data.estimatedDistanceKm);
      setEstimatedDurationMin(data.estimatedDurationMin);
      setFareKRW(data.recommendedFareKRW);
      setGeminiRationale(data.rationale);
      onSuccessNotice(`✨ Gemini AI가 [${originStopName} ➔ ${destinationStopName}] 최적 중간 정류장 4곳을 추천했습니다!`);
    } catch (err) {
      setAiError(`서버 연결 중 오류가 발생했습니다: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleOriginRegionChange = (region: IntercityBusRegion) => {
    setOriginRegion(region);
    const preset = INTERCITY_BUS_REGION_OPTIONS.find((r) => r.region === region);
    if (preset && preset.stops[0]) {
      setOriginStopName(preset.stops[0].name);
    }
    setIntermediateStops([]);
  };

  const handleDestRegionChange = (region: IntercityBusRegion) => {
    setDestinationRegion(region);
    const preset = INTERCITY_BUS_REGION_OPTIONS.find((r) => r.region === region);
    if (preset && preset.stops[0]) {
      setDestinationStopName(preset.stops[0].name);
    }
    setIntermediateStops([]);
  };

  const handleUpdateIntermediateName = (index: number, nextName: string) => {
    setIntermediateStops((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, name: nextName } : s))
    );
  };

  const handleCreateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (intermediateStops.length !== 4) {
      setFormFeedback('먼저 [Gemini AI 중간 정류장 4곳 추천받기] 버튼을 눌러 출발지·목적지 포함 6개 정류장을 구성해 주세요!');
      return;
    }

    const originStopObj = resolveEndpointStopCoords(originRegion, originStopName, true);
    const destStopObj = resolveEndpointStopCoords(destinationRegion, destinationStopName, false);
    const allSixStops: IntercityBusStop[] = [
      originStopObj,
      ...intermediateStops.map((s, i) => ({
        order: i + 2,
        name: s.name,
        region: s.region,
        addressOrLandmark: s.addressOrLandmark,
        lat: s.lat,
        lng: s.lng,
        etaMinutesFromStart: s.etaMinutesFromStart,
      })),
      destStopObj,
    ];

    const res = createIntercityBusRoute({
      routeNumber: routeNumber.trim(),
      routeName: routeName.trim() || `${originStopObj.name} ➔ ${destStopObj.name}`,
      originRegion,
      originStop: originStopObj.name,
      destinationRegion,
      destinationStop: destStopObj.name,
      stops: allSixStops,
      totalDistanceKm: estimatedDistanceKm,
      estimatedDurationMin,
      fareKRW,
      assignedBusId: selectedBusId || myBuses[0]?.id,
      recommendedByGemini: true,
      geminiRationale,
    });

    if (!res.success) {
      setFormFeedback(res.message || '노선 개설에 실패했습니다.');
      return;
    }

    onSuccessNotice(res.message || '새 시외버스 노선이 개설되었습니다!');
    setActiveTab('routes');
    setFormFeedback(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-5xl max-h-[92vh] bg-slate-900 border border-rose-500/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-rose-950/75 via-slate-950 to-slate-900 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-rose-500/20 border border-rose-400/45 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={UNIVERSE_IMAGE_PATH}
                alt="현대 유니버스"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500 text-white font-black uppercase tracking-wider">
                  INTERCITY EXPRESS BUS
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-bold">
                  ✨ Gemini AI 6정류장 노선 추천
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white truncate mt-0.5">
                🚌 대발해·대한민국 시외버스 노선 개설 & 배차 터미널
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Permitted 9 Service Regions Banner */}
        <div className="px-5 py-2.5 bg-slate-950/90 border-b border-slate-800 shrink-0">
          <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-rose-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>시외직통버스 운행가능 권역 (9개 허가 권역 · 출발지+중간4곳+목적지 = 총 6정류장)</span>
            </span>
            {myBuses.length === 0 ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToBusShowroom();
                }}
                className="text-[11px] font-black px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white flex items-center gap-1 shadow"
              >
                <ShoppingBag className="w-3 h-3" />
                <span>시외버스(유니버스·스카니아·볼보·만) 구매하기 →</span>
              </button>
            ) : (
              <span className="text-[11px] text-emerald-400 font-mono font-bold">
                보유 버스 {myBuses.length}대 ({myBuses[0].model} · {myBuses[0].plateNumber})
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {INTERCITY_BUS_REGION_OPTIONS.map((r) => (
              <span
                key={r.region}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap border ${
                  r.territoryTag === '발해제국'
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    : 'bg-slate-900 text-slate-300 border-slate-700'
                }`}
              >
                {r.territoryTag === '발해제국' ? '👑 ' : '🇰🇷 '}
                {r.shortLabel}
              </span>
            ))}
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="px-5 pt-3 pb-2 bg-slate-900/95 border-b border-slate-800 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all min-h-[40px] ${
              activeTab === 'create'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>새 6정류장 노선 개설 (Gemini AI 추천)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('routes')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all min-h-[40px] ${
              activeTab === 'routes'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Route className="w-4 h-4" />
            <span>개설된 시외버스 노선 목록</span>
            <span className="px-1.5 py-0.2 rounded bg-black/25 font-mono text-[10px]">
              {intercityBusRoutes.length}개
            </span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {activeTab === 'create' ? (
            <form onSubmit={handleCreateRoute} className="space-y-5">
              {/* Prominent Route Number & Alias Bar (Directly editable before or after AI recommendation) */}
              <div className="p-4 rounded-2xl bg-slate-950/95 border border-amber-500/40 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                    <Bus className="w-4 h-4 text-rose-400" />
                    <span>시외버스 노선 번호 입력 (출발 전 직접 지정)</span>
                  </label>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-200 font-bold">
                    표시 배지: [{routeNumber.trim() || '미지정'}]
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={routeNumber}
                    onChange={(e) => setRouteNumber(e.target.value)}
                    placeholder="원하는 시외버스 노선번호 입력 (예: 8200 직통, 7300, M7119, 9700번)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-amber-500/50 text-sm font-mono font-black text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['8200 직통', '7300 직통', '5000번', '9700번', 'M7119', '3000번'].map((presetNum) => (
                      <button
                        key={presetNum}
                        type="button"
                        onClick={() => setRouteNumber(presetNum)}
                        className={`px-2.5 py-2 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                          routeNumber === presetNum
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-black'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400/60'
                        }`}
                      >
                        {presetNum}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Origin & Destination Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Origin Card */}
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-emerald-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-400 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>1번 정류장 · 출발지 (시발점)</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">
                      9대 허가 권역
                    </span>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">
                      출발 권역 선택
                    </label>
                    <select
                      value={originRegion}
                      onChange={(e) => handleOriginRegionChange(e.target.value as IntercityBusRegion)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                    >
                      {INTERCITY_BUS_REGION_OPTIONS.map((opt) => (
                        <option key={opt.region} value={opt.region}>
                          {opt.region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">
                      출발 터미널 / 정류장 (추천 선택 또는 직접 입력)
                    </label>
                    <input
                      type="text"
                      value={originStopName}
                      onChange={(e) => setOriginStopName(e.target.value)}
                      placeholder="예: 고양종합터미널 (백석)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:border-emerald-400 focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {originPreset.stops.map((st) => (
                        <button
                          key={st.name}
                          type="button"
                          onClick={() => setOriginStopName(st.name)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                            originStopName === st.name
                              ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500/50'
                          }`}
                        >
                          {st.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Destination Card */}
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-rose-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-rose-400 flex items-center gap-1.5">
                      <Flag className="w-4 h-4" />
                      <span>6번 정류장 · 목적지 (종착점)</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 font-bold">
                      9대 허가 권역
                    </span>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">
                      목적지 권역 선택
                    </label>
                    <select
                      value={destinationRegion}
                      onChange={(e) => handleDestRegionChange(e.target.value as IntercityBusRegion)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:border-rose-400 focus:outline-none"
                    >
                      {INTERCITY_BUS_REGION_OPTIONS.map((opt) => (
                        <option key={opt.region} value={opt.region}>
                          {opt.region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 font-semibold block mb-1">
                      목적지 터미널 / 정류장 (추천 선택 또는 직접 입력)
                    </label>
                    <input
                      type="text"
                      value={destinationStopName}
                      onChange={(e) => setDestinationStopName(e.target.value)}
                      placeholder="예: 천안종합버스터미널 (신부동)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:border-rose-400 focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {destPreset.stops.map((st) => (
                        <button
                          key={st.name}
                          type="button"
                          onClick={() => setDestinationStopName(st.name)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                            destinationStopName === st.name
                              ? 'bg-rose-500 text-white border-rose-400'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-rose-500/50'
                          }`}
                        >
                          {st.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Gemini AI Recommendation Action Bar */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-950 to-cyan-950/50 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-black text-cyan-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Gemini AI 시외직통 4개 중간 경유 정류장 추천 (총 6정류장 완성)</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    출발지(1번)와 목적지(6번) 사이 실제 고속도로·국도 동선에 맞춰 Gemini가 최적의 중간 정류장 4곳(2~5번)과 예상 소요시간·요금을 설계합니다.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRequestGeminiStops}
                  disabled={isLoadingAi}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 disabled:opacity-60 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 shrink-0 min-h-[44px]"
                >
                  {isLoadingAi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gemini 정류장 분석 중...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>✨ Gemini AI 중간 정류장 4곳 추천받기</span>
                    </>
                  )}
                </button>
              </div>

              {/* Gemini Error Box */}
              {aiError && (
                <div className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/60 text-xs text-rose-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-bold">Gemini AI 정류장 추천 오류</div>
                    <p className="text-rose-200/90">{aiError}</p>
                  </div>
                </div>
              )}

              {/* 6-Stop Timeline Preview & Editing */}
              {intermediateStops.length === 4 && (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-cyan-500/40 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
                        GEMINI-4-HYDROGEN · 6-STOP ROUTE PREVIEW
                      </span>
                      <h3 className="text-base font-black text-white flex items-center gap-2 mt-0.5">
                        <span>{routeName || `${originStopName} ➔ ${destinationStopName}`}</span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 font-bold">
                        총 {estimatedDistanceKm} km
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 font-bold">
                        약 {estimatedDurationMin}분
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold">
                        운임 {fareKRW.toLocaleString()}원
                      </span>
                    </div>
                  </div>

                  {geminiRationale && (
                    <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-100 leading-relaxed">
                      <span className="font-black text-cyan-300 mr-1.5">✨ Gemini 노선 설계 코멘트:</span>
                      {geminiRationale}
                    </div>
                  )}

                  {/* 6 Stops List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {/* Stop 1 */}
                    <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-black">
                          ① 출발 정류장
                        </span>
                        <span className="text-emerald-300 font-bold">0분</span>
                      </div>
                      <div className="text-xs font-black text-white">{originStopName}</div>
                      <div className="text-[10px] text-slate-400 truncate">{originRegion}</div>
                    </div>

                    {/* Stops 2..5 (Editable intermediate names) */}
                    {intermediateStops.map((stop, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-900 border border-cyan-500/35 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-black">
                            {idx + 2}번 경유 (AI 추천)
                          </span>
                          <span className="text-amber-300 font-bold">+{stop.etaMinutesFromStart}분</span>
                        </div>
                        <input
                          type="text"
                          value={stop.name}
                          onChange={(e) => handleUpdateIntermediateName(idx, e.target.value)}
                          className="w-full px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-bold text-white focus:border-cyan-400 focus:outline-none"
                        />
                        <div className="text-[10px] text-slate-400 truncate">
                          {stop.region} · {stop.addressOrLandmark}
                        </div>
                      </div>
                    ))}

                    {/* Stop 6 */}
                    <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-rose-500 text-white font-black">
                          ⑥ 종착 정류장
                        </span>
                        <span className="text-rose-300 font-bold">+{estimatedDurationMin}분</span>
                      </div>
                      <div className="text-xs font-black text-white">{destinationStopName}</div>
                      <div className="text-[10px] text-slate-400 truncate">{destinationRegion}</div>
                    </div>
                  </div>

                  {/* Route Metadata Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">노선 번호</label>
                      <input
                        type="text"
                        value={routeNumber}
                        onChange={(e) => setRouteNumber(e.target.value)}
                        placeholder="예: 8200 직통"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] text-slate-400 block mb-1">노선 명칭</label>
                      <input
                        type="text"
                        value={routeName}
                        onChange={(e) => setRouteName(e.target.value)}
                        placeholder="예: 고양백석 ↔ 천안종합 시외직통"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">편도 요금 (원)</label>
                      <input
                        type="number"
                        step={500}
                        min={2000}
                        value={fareKRW}
                        onChange={(e) => setFareKRW(Math.max(2000, Number(e.target.value)))}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-emerald-300"
                      />
                    </div>
                  </div>

                  {myBuses.length > 0 && (
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">
                        투입할 시외버스 차량 배차 선택 (유니버스 · 스카니아 투어링 · 볼보 9700 · 만 라이온스 코치)
                      </label>
                      <select
                        value={selectedBusId || myBuses[0]?.id}
                        onChange={(e) => setSelectedBusId(e.target.value)}
                        className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
                      >
                        {myBuses.map((bus) => (
                          <option key={bus.id} value={bus.id}>
                            🚌 {bus.model} · {bus.plateNumber} ({bus.intercityBusLicenseType || '시외직통'})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {formFeedback && (
                    <div className="p-2.5 rounded-xl bg-amber-950/50 border border-amber-500/40 text-xs text-amber-200">
                      {formFeedback}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-rose-500/20"
                  >
                    <Bus className="w-5 h-5" />
                    <span>🚌 6개 정류장 시외직통버스 노선 공식 개설하기</span>
                  </button>
                </div>
              )}

              {intermediateStops.length === 0 && !aiError && (
                <div className="p-4 rounded-2xl bg-slate-950/60 border border-dashed border-slate-700 text-center text-xs text-slate-400 space-y-1">
                  <p>
                    위에서 출발지와 목적지를 선택한 뒤{' '}
                    <span className="text-cyan-300 font-bold">
                      [✨ Gemini AI 중간 정류장 4곳 추천받기]
                    </span>{' '}
                    버튼을 누르시면 출발지·목적지 포함 총 6개 정류장 노선이 자동 구성됩니다.
                  </p>
                </div>
              )}
            </form>
          ) : (
            <div className="space-y-4">
              {intercityBusRoutes.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center space-y-3">
                  <Bus className="w-10 h-10 text-slate-500 mx-auto" />
                  <p className="text-sm font-bold text-slate-300">개설된 시외버스 노선이 없습니다.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('create')}
                    className="px-4 py-2 rounded-xl bg-rose-500 text-white text-xs font-bold"
                  >
                    새 시외버스 노선 개설하기
                  </button>
                </div>
              ) : (
                intercityBusRoutes.map((route) => (
                  <div
                    key={route.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3.5 ${
                      route.active
                        ? 'bg-slate-950/90 border-rose-500/40 shadow-lg'
                        : 'bg-slate-950/40 border-slate-800 opacity-70'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {editingRouteId === route.id ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={editingRouteNumberInput}
                                onChange={(e) => setEditingRouteNumberInput(e.target.value)}
                                placeholder="노선번호 입력"
                                className="w-32 px-2 py-0.5 rounded-lg bg-slate-900 border border-amber-400 font-mono text-xs font-black text-white focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const res = updateIntercityBusRouteNumber(route.id, editingRouteNumberInput);
                                  if (res.success) {
                                    onSuccessNotice(res.message);
                                    setEditingRouteId(null);
                                  } else {
                                    onSuccessNotice(res.message);
                                  }
                                }}
                                className="px-2 py-0.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[11px] flex items-center gap-0.5"
                              >
                                <Check className="w-3 h-3" />
                                <span>저장</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingRouteId(null)}
                                className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-bold"
                              >
                                취소
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-lg bg-rose-500 text-white font-mono text-xs font-black">
                                {route.routeNumber}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingRouteId(route.id);
                                  setEditingRouteNumberInput(route.routeNumber);
                                }}
                                className="px-1.5 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-[10px] font-bold flex items-center gap-1"
                                title="노선 번호 수정"
                              >
                                <Edit3 className="w-2.5 h-2.5" />
                                <span>번호 수정</span>
                              </button>
                            </div>
                          )}
                          <span className="text-sm sm:text-base font-black text-white">
                            {route.routeName}
                          </span>
                          {route.recommendedByGemini && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 font-bold">
                              ✨ Gemini 6정류장 설계
                            </span>
                          )}
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              route.active
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {route.active ? '운행 중' : '휴업 중'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 flex-wrap font-mono">
                          <span>거리 {route.totalDistanceKm}km</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {route.estimatedDurationMin}분
                          </span>
                          <span>·</span>
                          <span className="text-emerald-300 font-bold">
                            편도 {route.fareKRW.toLocaleString()}원
                          </span>
                          <span>·</span>
                          <span>운행 {route.dispatchCount}회</span>
                          <span>·</span>
                          <span className="text-amber-300 font-bold">
                            누적 {route.totalEarnedKRW.toLocaleString()}원
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onDriveRoute(route.id);
                          }}
                          disabled={!route.active}
                          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 disabled:opacity-40 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>이 노선 지도 주행 (6정류장)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleIntercityBusRoute(route.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                          title={route.active ? '노선 일시 중단' : '노선 재개'}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteIntercityBusRoute(route.id);
                            onSuccessNotice(`[${route.routeNumber}] 노선이 삭제되었습니다.`);
                          }}
                          className="p-2 rounded-xl bg-rose-950/50 hover:bg-rose-900 text-rose-300 border border-rose-500/40"
                          title="노선 삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* 6-Stop Horizontal Flow */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
                      {route.stops.map((s) => (
                        <div
                          key={`${route.id}-${s.order}`}
                          className={`p-2 rounded-xl border text-[11px] space-y-0.5 ${
                            s.isOrigin
                              ? 'bg-emerald-950/35 border-emerald-500/40'
                              : s.isDestination
                              ? 'bg-rose-950/35 border-rose-500/40'
                              : 'bg-slate-900 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span
                              className={`font-black ${
                                s.isOrigin
                                  ? 'text-emerald-300'
                                  : s.isDestination
                                  ? 'text-rose-300'
                                  : 'text-cyan-300'
                              }`}
                            >
                              {s.order}정류장
                            </span>
                            <span className="text-slate-400">{s.etaMinutesFromStart}분</span>
                          </div>
                          <div className="font-bold text-white truncate" title={s.name}>
                            {s.name}
                          </div>
                          <div className="text-[9px] text-slate-400 truncate">
                            {s.region.replace('대한민국 ', '')}
                          </div>
                        </div>
                      ))}
                    </div>

                    {route.geminiRationale && (
                      <p className="text-[11px] text-slate-400 flex items-start gap-1.5">
                        <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{route.geminiRationale}</span>
                      </p>
                    )}

                    {/* Bus Assignment Selector */}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px] flex-wrap">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Bus className="w-3.5 h-3.5 text-rose-400" />
                        <span>
                          배차 차량:{' '}
                          <strong className="text-white">
                            {route.assignedBusPlate
                              ? `${route.assignedBusModel || '현대 유니버스'} (${route.assignedBusPlate})`
                              : '현대 유니버스 (시승/대차 배정)'}
                          </strong>
                        </span>
                      </div>

                      {myBuses.length > 0 && (
                        <select
                          value={route.assignedBusId || ''}
                          onChange={(e) => {
                            if (!e.target.value) return;
                            const res = assignBusToIntercityRoute(route.id, e.target.value);
                            if (res.success) onSuccessNotice(res.message);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-slate-200"
                        >
                          <option value="">보유 시외버스 배차 변경...</option>
                          {myBuses.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.model} ({b.plateNumber})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
