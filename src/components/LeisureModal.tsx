import React, { useState, useEffect } from 'react';
import { useSimulationStore } from '../store/simulationStore';
import { LeisureActivity, SocialRank } from '../types';
import {
  Coffee,
  Crown,
  MapPin,
  Sparkles,
  X,
  Clock,
  CheckCircle2,
  Coins,
  Lock,
  SlidersHorizontal,
  Save,
} from 'lucide-react';

interface LeisureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  onGoToDeveloper: () => void;
}

export const LeisureModal: React.FC<LeisureModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  onGoToDeveloper,
}) => {
  const {
    currentUser,
    isDeveloper,
    leisureActivities,
    transactions,
    spendLeisureTime,
    updateLeisureActivityPricing,
  } = useSimulationStore();

  const [spendingId, setSpendingId] = useState<string | null>(null);
  const [recentRelaxMessage, setRecentRelaxMessage] = useState<string | null>(null);
  const [customCosts, setCustomCosts] = useState<Record<string, number>>({});

  useEffect(() => {
    if (isOpen) {
      const initialMap: Record<string, number> = {};
      leisureActivities.forEach((act) => {
        initialMap[act.id] = act.costKRW;
      });
      setCustomCosts(initialMap);
    }
  }, [isOpen, leisureActivities]);

  if (!isOpen) return null;

  const userRank: SocialRank = isDeveloper
    ? '황제'
    : currentUser.socialRank || '평민';

  const activeActivities = leisureActivities.filter((a) => a.active);
  const myLeisureLogs = transactions
    .filter((t) => t.userId === currentUser.id && t.type === 'leisure')
    .slice(0, 6);

  const getRankBadgeStyle = (rank: SocialRank) => {
    if (rank === '황제') {
      return 'bg-amber-500 text-slate-950 font-black';
    }
    if (rank === '황족') {
      return 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold';
    }
    return 'bg-slate-800 text-slate-200 border border-slate-700 font-bold';
  };

  const getRankLabel = (rank: SocialRank) => {
    if (rank === '황제') return '👑 황제';
    if (rank === '황족') return '⚜️ 황족';
    return '🌾 평민';
  };

  const isEligible = (act: LeisureActivity) => {
    if (act.allowedRanks === 'ALL') return true;
    return act.allowedRanks.includes(userRank);
  };

  const getEffectiveCost = (act: LeisureActivity) => {
    const val = customCosts[act.id];
    if (val === undefined || Number.isNaN(val)) return act.costKRW;
    return Math.max(0, Math.floor(val));
  };

  const setActivityCost = (activityId: string, nextCost: number) => {
    setCustomCosts((prev) => ({
      ...prev,
      [activityId]: Math.max(0, Math.floor(Number(nextCost) || 0)),
    }));
  };

  const handleSaveDefaultCost = (act: LeisureActivity) => {
    const nextCost = getEffectiveCost(act);
    const res = updateLeisureActivityPricing(act.id, nextCost);
    if (res.success) {
      onSuccessNotice(res.message);
    }
  };

  const handleSpendLeisure = (act: LeisureActivity) => {
    if (spendingId) return;
    const adjustedCost = getEffectiveCost(act);
    setSpendingId(act.id);
    setTimeout(() => {
      const res = spendLeisureTime(act.id, adjustedCost);
      setSpendingId(null);
      if (res.success) {
        setRecentRelaxMessage(res.message);
      }
      onSuccessNotice(res.message);
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950/80 sticky top-0 z-10 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-violet-500/15 border border-violet-500/40 flex items-center justify-center text-violet-300">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2 flex-wrap">
                <span>대발해제국 전계급 여가시간 보내기</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/40 font-bold">
                  전계급 (평민·황족·황제) 이용 가능
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                여가 프로그램은 운영진(황제)이 정하며, 여가시간 보낼 때 요금도 직접 조정할 수 있습니다.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="여가시간 창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Current User Rank & Emperor Rule Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950/40 border border-violet-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-300">
                  현재 접속 시민:
                </span>
                <span className="text-sm font-black text-white">
                  {currentUser.nickname}
                </span>
                <span
                  className={`text-[11px] px-2.5 py-0.5 rounded-full ${getRankBadgeStyle(
                    userRank
                  )}`}
                >
                  {getRankLabel(userRank)}
                </span>
                <span className="text-[11px] font-mono text-cyan-300 font-bold">
                  보유 잔액:{' '}
                  {isDeveloper
                    ? '∞ (황제 국고)'
                    : `${currentUser.balance.toLocaleString()}원`}
                </span>
              </div>
              <p className="text-xs text-slate-300 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>
                  각 여가 카드에서 직접 요금을 조정한 뒤 여가시간 보내기를 진행하세요.
                </span>
              </p>
            </div>

            {isDeveloper ? (
              <button
                type="button"
                onClick={onGoToDeveloper}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 shrink-0 min-h-[42px]"
              >
                <Crown className="w-4 h-4" />
                <span>운영진(황제) 여가 추가·설정하기</span>
              </button>
            ) : (
              <div className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 shrink-0">
                여가 목록 관리 권한: <strong className="text-amber-300">운영진(황제)</strong>
              </div>
            )}
          </div>

          {recentRelaxMessage && (
            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{recentRelaxMessage}</span>
            </div>
          )}

          {/* Emperor-Configured Leisure Activities Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200">
                운영진(황제) 지정 여가 프로그램 ({activeActivities.length}종)
              </span>
              <span className="text-[11px] text-slate-400">
                요금을 원하는 금액으로 조정하고 여가시간을 보내세요
              </span>
            </div>

            {activeActivities.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-950/70 border border-slate-800 text-center space-y-2">
                <p className="text-sm font-bold text-slate-300">
                  현재 활성화된 여가 프로그램이 없습니다.
                </p>
                <p className="text-xs text-slate-500">
                  운영진(황제)이 황제 집무실에서 새로운 여가시간 프로그램을 지정하면 이곳에 표시됩니다.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeActivities.map((act) => {
                  const eligible = isEligible(act);
                  const isBusy = spendingId === act.id;
                  const adjustedCost = getEffectiveCost(act);
                  const isCostModified = adjustedCost !== act.costKRW;
                  const canAfford =
                    isDeveloper || adjustedCost === 0 || currentUser.balance >= adjustedCost;

                  return (
                    <div
                      key={act.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3.5 transition-all ${
                        eligible
                          ? 'bg-slate-950/80 border-slate-800 hover:border-violet-500/60'
                          : 'bg-slate-950/40 border-slate-800/60 opacity-75'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl sm:text-3xl leading-none">
                              {act.icon}
                            </span>
                            <div>
                              <h3 className="text-sm font-black text-white leading-snug">
                                {act.title}
                              </h3>
                              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30 font-bold">
                                  {act.moodTag}
                                </span>
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                                    act.allowedRanks === 'ALL'
                                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                  }`}
                                >
                                  {act.allowedRanks === 'ALL'
                                    ? '전계급 개방'
                                    : `${act.allowedRanks.join('·')} 전용`}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed">
                          {act.description}
                        </p>

                        <div className="flex items-center justify-between text-[11px] pt-1 text-slate-400">
                          <span className="flex items-center gap-1 truncate">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span className="truncate">{act.locationName}</span>
                          </span>

                          <div className="flex items-center gap-2 shrink-0 font-mono font-bold">
                            {act.rewardKRW > 0 && (
                              <span className="text-amber-300 flex items-center gap-0.5">
                                <Coins className="w-3 h-3" />+{act.rewardKRW.toLocaleString()}원
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Direct Leisure Fee Adjustment Panel */}
                        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-violet-300 flex items-center gap-1">
                              <SlidersHorizontal className="w-3 h-3" />
                              <span>요금 조정</span>
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              기본: {act.costKRW === 0 ? '무료' : `${act.costKRW.toLocaleString()}원`}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <div className="relative flex-1">
                              <input
                                type="number"
                                min={0}
                                step={1000}
                                value={adjustedCost}
                                onChange={(e) =>
                                  setActivityCost(act.id, Number(e.target.value))
                                }
                                className="w-full pl-2.5 pr-7 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs font-mono font-bold text-white focus:outline-none focus:border-violet-400"
                                aria-label={`${act.title} 요금 조정`}
                              />
                              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 font-bold">
                                원
                              </span>
                            </div>

                            {isCostModified && (
                              <button
                                type="button"
                                onClick={() => handleSaveDefaultCost(act)}
                                className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1 shrink-0"
                                title="조정한 요금을 기본 요금으로 저장"
                              >
                                <Save className="w-3 h-3" />
                                <span>저장</span>
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-1 flex-wrap">
                            <button
                              type="button"
                              onClick={() => setActivityCost(act.id, 0)}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                                adjustedCost === 0
                                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                                  : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500'
                              }`}
                            >
                              무료(0원)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActivityCost(act.id, Math.max(0, adjustedCost - 5000))
                              }
                              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 text-[10px] font-mono"
                            >
                              -5천
                            </button>
                            <button
                              type="button"
                              onClick={() => setActivityCost(act.id, adjustedCost + 5000)}
                              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 text-[10px] font-mono"
                            >
                              +5천
                            </button>
                            <button
                              type="button"
                              onClick={() => setActivityCost(act.id, adjustedCost + 10000)}
                              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 text-[10px] font-mono"
                            >
                              +1만
                            </button>
                            <button
                              type="button"
                              onClick={() => setActivityCost(act.id, adjustedCost + 50000)}
                              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 text-[10px] font-mono"
                            >
                              +5만
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!eligible || !canAfford || spendingId !== null}
                        onClick={() => handleSpendLeisure(act)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all min-h-[42px] ${
                          !eligible
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : !canAfford
                            ? 'bg-rose-950/60 border border-rose-500/40 text-rose-300 cursor-not-allowed'
                            : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white shadow-lg shadow-violet-500/20 active:scale-[0.98]'
                        }`}
                      >
                        {!eligible ? (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>
                              [{act.allowedRanks === 'ALL' ? '' : act.allowedRanks.join(', ')}] 계급 전용
                            </span>
                          </>
                        ) : !canAfford ? (
                          <span>잔액 부족 ({adjustedCost.toLocaleString()}원 필요)</span>
                        ) : isBusy ? (
                          <>
                            <Sparkles className="w-4 h-4 animate-spin" />
                            <span>여가시간 보내는 중...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>
                              여가시간 보내기 (
                              {adjustedCost === 0
                                ? '무료'
                                : `${adjustedCost.toLocaleString()}원`}
                              )
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent Leisure History */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <Clock className="w-3.5 h-3.5 text-violet-400" />
              <span>내 최근 여가시간 기록</span>
            </div>

            {myLeisureLogs.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/70 text-center text-xs text-slate-500">
                아직 여가시간을 보낸 기록이 없습니다. 위 프로그램에서 여가시간 보내기를 눌러보세요!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {myLeisureLogs.map((log) => {
                  const safeAmt = Number.isFinite(Number(log.amount)) && !Object.is(Number(log.amount), -0) ? Number(log.amount) : 0;
                  return (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="truncate">
                        <span className="font-bold text-white block truncate">
                          {log.title}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate block">
                          {log.details}
                        </span>
                      </div>
                      <span
                        className={`font-mono font-bold shrink-0 ${
                          safeAmt > 0
                            ? 'text-emerald-400'
                            : safeAmt < 0
                            ? 'text-rose-300'
                            : 'text-violet-300'
                        }`}
                      >
                        {safeAmt > 0
                          ? `+${safeAmt.toLocaleString()}원`
                          : safeAmt < 0
                          ? `${safeAmt.toLocaleString()}원`
                          : '휴식 완료'}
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
