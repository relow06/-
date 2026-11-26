import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Receipt,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  Coins,
  Scale,
  RefreshCw,
  MapPinned,
} from 'lucide-react';
import { useSimulationStore } from '../store/simulationStore';
import { BalhaeTaxCollectionZone, TaxSettings } from '../types';

export type TaxCenterModalTab = 'bills' | 'ledger' | 'admin';

interface TaxCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  initialTab?: TaxCenterModalTab;
}

type LedgerFilter = 'all' | 'tax_payment' | 'tax_withheld' | 'toll' | 'tax_refund';

function formatSafeLogDateTime(iso?: string): string {
  if (!iso) return '기록 시각 없음';
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return '기록 시각 없음';
  return new Date(parsed).toLocaleString('ko-KR');
}

function formatSafeLogDate(iso?: string): string {
  if (!iso) return '';
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return '';
  return new Date(parsed).toLocaleDateString('ko-KR');
}

export const TaxCenterModal: React.FC<TaxCenterModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
  initialTab = 'bills',
}) => {
  const {
    currentUser,
    isDeveloper,
    taxSettings,
    taxBills,
    imperialTaxTreasuryKRW,
    territoryTaxTotals,
    borderTaxKRW,
    transactions,
    users,
    getUserHoldingsTaxEstimate,
    issueTaxBillForCurrentUser,
    issueNationwideTaxBills,
    collectTerritoryTaxes,
    payTaxBill,
    payAllMyTaxBills,
    updateTaxSettings,
    distributeTaxTreasuryDividend,
  } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<TaxCenterModalTab>(initialTab);
  const [ledgerFilter, setLedgerFilter] = useState<LedgerFilter>('all');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [draftSettings, setDraftSettings] = useState<TaxSettings>(taxSettings);
  const [dividendInput, setDividendInput] = useState<number>(100000);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setFeedback(null);
      setDraftSettings(taxSettings);
    }
  }, [isOpen, initialTab, taxSettings]);

  const estimate = getUserHoldingsTaxEstimate(currentUser.id);
  const canAdminister = isDeveloper || currentUser.socialRank === '황제';

  const myBills = useMemo(
    () => taxBills.filter((b) => b.userId === currentUser.id),
    [taxBills, currentUser.id]
  );
  const myUnpaidBills = useMemo(
    () => myBills.filter((b) => b.status === 'unpaid'),
    [myBills]
  );
  const myUnpaidTotal = useMemo(
    () => myUnpaidBills.reduce((acc, b) => acc + (b.amountKRW ?? 0), 0),
    [myUnpaidBills]
  );

  const myTaxTxs = useMemo(() => {
    const taxTypes = new Set(['tax_payment', 'tax_withheld', 'toll', 'tax_refund']);
    return transactions.filter((t) => {
      if (t.userId !== currentUser.id || !taxTypes.has(t.type)) return false;
      if (ledgerFilter !== 'all' && t.type !== ledgerFilter) return false;
      return true;
    });
  }, [transactions, currentUser.id, ledgerFilter]);

  const myTotalPaidKRW = useMemo(() => {
    return transactions
      .filter(
        (t) =>
          t.userId === currentUser.id &&
          (t.type === 'tax_payment' || t.type === 'tax_withheld' || t.type === 'toll')
      )
      .reduce((acc, t) => acc + Math.abs(t.amount ?? 0), 0);
  }, [transactions, currentUser.id]);

  const empireTaxStats = useMemo(() => {
    let withheldTotal = 0;
    let directTotal = 0;
    let tollTotal = 0;
    let refundTotal = 0;

    for (const tx of transactions) {
      const absAmt = Math.abs(tx.amount ?? 0);
      if (tx.type === 'tax_withheld') withheldTotal += absAmt;
      else if (tx.type === 'tax_payment') directTotal += absAmt;
      else if (tx.type === 'toll') tollTotal += absAmt;
      else if (tx.type === 'tax_refund') refundTotal += absAmt;
    }

    const totalUnpaidAll = taxBills
      .filter((b) => b.status === 'unpaid')
      .reduce((sum, b) => sum + (b.amountKRW ?? 0), 0);
    const citizenCount = users.filter((u) => u.role !== 'developer').length;

    return {
      withheldTotal,
      directTotal,
      tollTotal,
      refundTotal,
      totalUnpaidAll,
      citizenCount,
    };
  }, [transactions, taxBills, users]);

  if (!isOpen) return null;

  const rankMultiplierLabel = !taxSettings.enabled
    ? '전면 면세 (제도 OFF)'
    : estimate.isExempt
    ? '100% 면세'
    : estimate.discountPct > 0
    ? `${estimate.discountPct}% 감면 (실효 ${(100 - estimate.discountPct).toFixed(0)}%)`
    : '표준 세율 100%';

  const effectiveRate = (base: number) => {
    if (!taxSettings.enabled || estimate.isExempt) return 0;
    return parseFloat((base * ((100 - estimate.discountPct) / 100)).toFixed(2));
  };

  const handleIssueSelfBill = () => {
    const res = issueTaxBillForCurrentUser();
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handlePaySingleBill = (billId: string) => {
    const res = payTaxBill(billId);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handlePayAllBills = () => {
    const res = payAllMyTaxBills();
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handleSaveTaxPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    const res = updateTaxSettings(draftSettings);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handleIssueNationwide = () => {
    const res = issueNationwideTaxBills();
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handleCollectTerritory = (zone: BalhaeTaxCollectionZone) => {
    const res = collectTerritoryTaxes(zone);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  const handleDistributeDividend = () => {
    const res = distributeTaxTreasuryDividend(dividendInput);
    setFeedback({ ok: res.success, text: res.message });
    if (res.success) onSuccessNotice(res.message);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 bg-slate-900/70 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Landmark className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">
                대발해제국 국세청 · {currentUser.nickname} ({currentUser.socialRank}) · 적용 기준: {rankMultiplierLabel}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
              세금 신고 · 납부 및 세정 통제 센터
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary KPI Strip (Flat 1px cells) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-800 bg-slate-900/40 shrink-0">
          <div className="px-4 py-3 border-r border-b sm:border-b-0 border-slate-800">
            <div className="text-[11px] text-slate-400">보유 잔액</div>
            <div className="text-sm sm:text-base font-mono font-bold text-cyan-300 tabular-nums mt-0.5">
              {isDeveloper ? '∞ 무한대' : `${currentUser.balance.toLocaleString()}원`}
            </div>
          </div>

          <div className="px-4 py-3 sm:border-r border-b sm:border-b-0 border-slate-800">
            <div className="text-[11px] text-slate-400">미납 고지서 ({myUnpaidBills.length}건)</div>
            <div
              className={`text-sm sm:text-base font-mono font-bold tabular-nums mt-0.5 ${
                myUnpaidTotal > 0 ? 'text-amber-300' : 'text-emerald-400'
              }`}
            >
              {myUnpaidTotal.toLocaleString()}원
            </div>
          </div>

          <div className="px-4 py-3 border-r border-slate-800">
            <div className="text-[11px] text-slate-400">예상 보유세 산정액</div>
            <div className="text-sm sm:text-base font-mono font-bold text-white tabular-nums mt-0.5">
              {estimate.totalKRW.toLocaleString()}원
            </div>
          </div>

          <div className="px-4 py-3">
            <div className="text-[11px] text-slate-400">국세청 누적 세수</div>
            <div className="text-sm sm:text-base font-mono font-bold text-emerald-300 tabular-nums mt-0.5">
              {imperialTaxTreasuryKRW.toLocaleString()}원
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 pt-2 border-b border-slate-800 bg-slate-950 flex items-center gap-6 shrink-0 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('bills')}
            className={`py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'bills'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>고지서 · 보유세 납부</span>
            {myUnpaidBills.length > 0 && (
              <span className="font-mono text-xs text-amber-300 tabular-nums">
                ({myUnpaidBills.length})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ledger')}
            className={`py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'ledger'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>세율표 · 납세 이력</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'admin'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>황제 세정 통제실</span>
          </button>
        </div>

        {/* Inline Feedback Banner */}
        {feedback && (
          <div
            className={`mx-5 mt-4 px-4 py-2.5 rounded-lg border text-xs flex items-center justify-between gap-3 shrink-0 ${
              feedback.ok
                ? 'bg-emerald-950/50 border-emerald-700/60 text-emerald-200'
                : 'bg-rose-950/50 border-rose-700/60 text-rose-200'
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-slate-400 hover:text-white text-xs shrink-0 whitespace-nowrap"
            >
              닫기
            </button>
          </div>
        )}

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {activeTab === 'bills' && (
            <>
              {/* Current Holdings Estimate Panel */}
              <div className="border border-slate-800 rounded-xl bg-slate-900/50 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-sm font-bold text-white">실시간 보유세 과세 산정 내역</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      보유 차량 {estimate.vehicleCount}대 · 과세 부동산 {estimate.propertyCount}채 · 등록 사업장 {estimate.businessCount}곳 기준
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleIssueSelfBill}
                    disabled={estimate.totalKRW <= 0}
                    className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    즉시 고지서 산정 · 발부
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400">황토 영토·주민세</div>
                    <div className="text-base font-mono font-bold text-amber-300 tabular-nums mt-1">
                      {(estimate.territoryTaxKRW || 0).toLocaleString()}원
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                      기준 {(taxSettings.territoryLandTaxKRW ?? 50000).toLocaleString()}원/인
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400">자동차세 ({estimate.vehicleCount}대)</div>
                    <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                      {estimate.vehicleTaxKRW.toLocaleString()}원
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                      기준 {taxSettings.vehicleAnnualTaxKRW.toLocaleString()}원/대
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400">재산세 ({estimate.propertyCount}채)</div>
                    <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                      {estimate.propertyTaxKRW.toLocaleString()}원
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                      과세시가 {estimate.propertyValueKRW.toLocaleString()}원 × {taxSettings.propertyTaxRatePct}%
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400">사업자세 ({estimate.businessCount}곳)</div>
                    <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                      {estimate.businessTaxKRW.toLocaleString()}원
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                      기준 {taxSettings.businessTaxPerBizKRW.toLocaleString()}원/개소
                    </div>
                  </div>
                </div>
              </div>

              {/* Tax Bills List */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white">내 세금 고지서 함</h3>
                    <p className="text-xs text-slate-400">
                      총 {myBills.length}건 · 미납 {myUnpaidBills.length}건
                    </p>
                  </div>

                  {myUnpaidBills.length > 0 && (
                    <button
                      type="button"
                      onClick={handlePayAllBills}
                      className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      미납 {myUnpaidBills.length}건 일괄 납부 ({myUnpaidTotal.toLocaleString()}원)
                    </button>
                  )}
                </div>

                {myBills.length === 0 ? (
                  <div className="border border-slate-800 rounded-xl bg-slate-900/30 p-8 text-center text-xs text-slate-400">
                    발부된 세금 고지서가 없습니다. 보유 자산이 있을 경우 위에서 즉시 고지서를 산정하거나 황제 정기 과세 시 고지서가 도착합니다.
                  </div>
                ) : (
                  <div className="border border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-800 bg-slate-900/30">
                    {myBills.map((bill) => (
                      <div
                        key={bill.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span
                              className={`font-semibold ${
                                bill.status === 'paid' ? 'text-emerald-400' : 'text-amber-300'
                              }`}
                            >
                              {bill.status === 'paid' ? '완납' : '미납'}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="font-semibold text-white">{bill.category}</span>
                            <span className="text-slate-600">·</span>
                            <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                              {formatSafeLogDateTime(bill.issuedAt)}
                            </span>
                          </div>
                          <div className="text-sm font-medium text-slate-200">{bill.title}</div>
                          <div className="text-xs text-slate-400 font-mono tabular-nums">
                            {bill.details}
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                          <div className="text-right">
                            <div className="text-base font-mono font-bold text-white tabular-nums">
                              {(bill.amountKRW ?? 0).toLocaleString()}원
                            </div>
                            {bill.paidAt && (
                              <div className="text-[11px] text-emerald-400">
                                {formatSafeLogDate(bill.paidAt) || '처리 완료'} 완납
                              </div>
                            )}
                          </div>

                          {bill.status === 'unpaid' ? (
                            <button
                              type="button"
                              onClick={() => handlePaySingleBill(bill.id)}
                              className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                            >
                              납부하기
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold whitespace-nowrap shrink-0">
                              <CheckCircle2 className="w-4 h-4" />
                              납부 완료
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'ledger' && (
            <>
              {/* Official Tax Schedule Table */}
              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/40">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">대발해제국 현행 세율표</h3>
                  <span className="text-xs text-slate-400">
                    상태: {taxSettings.enabled ? '징수 중' : '전면 면세'} · 본인 누적 납부 {myTotalPaidKRW.toLocaleString()}원
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950/70 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold">세목</th>
                        <th className="py-2.5 px-4 font-semibold">과세 대상</th>
                        <th className="py-2.5 px-4 font-semibold text-right">제국 표준</th>
                        <th className="py-2.5 px-4 font-semibold text-right">내 적용 기준</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">소득 원천징수세</td>
                        <td className="py-2.5 px-4 text-slate-400">구직 급여 · 사업 매출 · 우버 · 배달 수익</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.incomeTaxRatePct}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {effectiveRate(taxSettings.incomeTaxRatePct)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">자동차 취득세</td>
                        <td className="py-2.5 px-4 text-slate-400">공식 전시장 신차 및 P2P 중고차 매매</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.carAcquisitionTaxRatePct}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {effectiveRate(taxSettings.carAcquisitionTaxRatePct)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">부동산 취득세</td>
                        <td className="py-2.5 px-4 text-slate-400">일산구 · 덕양구 주거용 부동산 매입</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.realEstateTaxRatePct}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {effectiveRate(taxSettings.realEstateTaxRatePct)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">자동차 보유세</td>
                        <td className="py-2.5 px-4 text-slate-400">보유 차량 1대당 정기 고지</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.vehicleAnnualTaxKRW.toLocaleString()}원
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {(taxSettings.enabled && !estimate.isExempt
                            ? Math.round(taxSettings.vehicleAnnualTaxKRW * ((100 - estimate.discountPct) / 100))
                            : 0
                          ).toLocaleString()}
                          원
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">재산세 (부동산)</td>
                        <td className="py-2.5 px-4 text-slate-400">보유 매물 시가 기준 (황실 기본궁전 제외)</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.propertyTaxRatePct}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {effectiveRate(taxSettings.propertyTaxRatePct)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">사업자세</td>
                        <td className="py-2.5 px-4 text-slate-400">등록 기업 · 자영업 · 사업 1개소당</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.businessTaxPerBizKRW.toLocaleString()}원
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {(taxSettings.enabled && !estimate.isExempt
                            ? Math.round(taxSettings.businessTaxPerBizKRW * ((100 - estimate.discountPct) / 100))
                            : 0
                          ).toLocaleString()}
                          원
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">황토 영토·주민세</td>
                        <td className="py-2.5 px-4 text-slate-400">발해제국 황토(일산구·덕양구·직할지) 전 거주민</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {(taxSettings.territoryLandTaxKRW ?? 50000).toLocaleString()}원
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {(taxSettings.enabled && !estimate.isExempt
                            ? Math.round((taxSettings.territoryLandTaxKRW ?? 50000) * ((100 - estimate.discountPct) / 100))
                            : 0
                          ).toLocaleString()}
                          원
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">황토 전역 소비세</td>
                        <td className="py-2.5 px-4 text-slate-400">주유 · EV충전 · 정비 · 식음료/쇼핑 · 유료 여가</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {taxSettings.consumptionVatRatePct ?? 5}%
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {effectiveRate(taxSettings.consumptionVatRatePct ?? 5)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">황토 전역 도로 통행세</td>
                        <td className="py-2.5 px-4 text-slate-400">발해제국(일산구 · 덕양구) 내 도심·간선 주행</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {(taxSettings.domesticTollKRW ?? 500).toLocaleString()}원
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {(taxSettings.enabled && !estimate.isExempt
                            ? Math.round((taxSettings.domesticTollKRW ?? 500) * ((100 - estimate.discountPct) / 100))
                            : 0
                          ).toLocaleString()}
                          원
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-white">국경 통과세</td>
                        <td className="py-2.5 px-4 text-slate-400">발해제국(고양) ↔ 대한민국 검문소 통과</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-300">
                          {borderTaxKRW.toLocaleString()}원
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                          {borderTaxKRW.toLocaleString()}원
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Personal Tax Ledger */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">내 납세 · 원천징수 장부</h3>
                  <div className="flex items-center gap-1 border border-slate-800 rounded-lg p-1 bg-slate-900">
                    {(
                      [
                        { id: 'all', label: '전체' },
                        { id: 'tax_payment', label: '직접 납부' },
                        { id: 'tax_withheld', label: '원천징수' },
                        { id: 'toll', label: '국경·통행세' },
                        { id: 'tax_refund', label: '세수 환급' },
                      ] as { id: LedgerFilter; label: string }[]
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setLedgerFilter(f.id)}
                        className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          ledgerFilter === f.id
                            ? 'bg-slate-800 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {myTaxTxs.length === 0 ? (
                  <div className="border border-slate-800 rounded-xl bg-slate-900/30 p-8 text-center text-xs text-slate-400">
                    아직 기록된 세금 납부 및 원천징수 내역이 없습니다.
                  </div>
                ) : (
                  <div className="border border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-800 bg-slate-900/30">
                    {myTaxTxs.slice(0, 40).map((tx) => {
                      const rawAmount = Number(tx.amount ?? 0);
                      const normalizedAmount = Number.isFinite(rawAmount) && !Object.is(rawAmount, -0) ? rawAmount : 0;
                      const safeBalanceAfter = Number.isFinite(Number(tx.balanceAfter)) ? Number(tx.balanceAfter) : 0;
                      return (
                        <div
                          key={tx.id}
                          className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-white truncate">{tx.title}</div>
                            <div className="text-slate-400 truncate mt-0.5">
                              {formatSafeLogDateTime(tx.timestamp)}
                              {tx.details ? ` · ${tx.details}` : ''}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div
                              className={`font-mono font-bold tabular-nums text-sm ${
                                normalizedAmount > 0
                                  ? 'text-emerald-400'
                                  : normalizedAmount < 0
                                  ? 'text-amber-300'
                                  : 'text-slate-400'
                              }`}
                            >
                              {normalizedAmount > 0
                                ? `+${normalizedAmount.toLocaleString()}원`
                                : normalizedAmount < 0
                                ? `${normalizedAmount.toLocaleString()}원`
                                : '0원 (면세)'}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                              잔액 {safeBalanceAfter.toLocaleString()}원
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'admin' && (
            <>
              {/* National Tax Revenue Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-slate-400">원천징수 세수</div>
                  <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                    {empireTaxStats.withheldTotal.toLocaleString()}원
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-slate-400">취득·보유세 수납</div>
                  <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                    {empireTaxStats.directTotal.toLocaleString()}원
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-slate-400">국경 관세 수납</div>
                  <div className="text-base font-mono font-bold text-white tabular-nums mt-1">
                    {empireTaxStats.tollTotal.toLocaleString()}원
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="text-slate-400">전국 미수납 고지액</div>
                  <div className="text-base font-mono font-bold text-amber-300 tabular-nums mt-1">
                    {empireTaxStats.totalUnpaidAll.toLocaleString()}원
                  </div>
                </div>
              </div>

              {!canAdminister && (
                <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/40 text-xs text-slate-300">
                  세율 조정, 발해제국 황토 전역 세금 징수 및 세수 민생지원금 집행은 황제(개발자) 계정에서만 실행할 수 있습니다. (현재 계정은 열람 전용입니다)
                </div>
              )}

              {/* Territory-Wide Tax Collection Control (발해제국 황토 전역 즉시 세금 징수) */}
              <div className="border border-amber-500/40 rounded-xl bg-amber-950/20 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-500/20">
                  <div>
                    <h3 className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                      <MapPinned className="w-4 h-4 shrink-0" />
                      <span>발해제국 황토(영토) 전역 즉시 세금 징수</span>
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      수도 일산구 · 행주 덕양구 · 직할 황토 전역의 영토세·차량세·재산세·사업자세 및 미납 고지서를 국고로 즉시 걷습니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!canAdminister}
                    onClick={() => handleCollectTerritory('ALL')}
                    className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-extrabold text-xs transition-colors whitespace-nowrap shrink-0 shadow"
                  >
                    🏛️ 황토 전역 일괄 세금 걷기
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-400">수도 일산구 징수 누적</div>
                    <div className="text-sm font-mono font-bold text-indigo-300 tabular-nums mt-1">
                      {(territoryTaxTotals?.ilsanKRW || 0).toLocaleString()}원
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-400">행주·덕양구 징수 누적</div>
                    <div className="text-sm font-mono font-bold text-emerald-300 tabular-nums mt-1">
                      {(territoryTaxTotals?.deogyangKRW || 0).toLocaleString()}원
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-400">직할 황토·영토세 누적</div>
                    <div className="text-sm font-mono font-bold text-amber-300 tabular-nums mt-1">
                      {(territoryTaxTotals?.directTerritoryKRW || 0).toLocaleString()}원
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-400">전역 소비·통행세 누적</div>
                    <div className="text-sm font-mono font-bold text-cyan-300 tabular-nums mt-1">
                      {((territoryTaxTotals?.consumptionKRW || 0) + (territoryTaxTotals?.borderAndTollKRW || 0)).toLocaleString()}원
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!canAdminister}
                    onClick={() => handleCollectTerritory('일산구')}
                    className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    일산구(수도) 전역 징수
                  </button>
                  <button
                    type="button"
                    disabled={!canAdminister}
                    onClick={() => handleCollectTerritory('덕양구')}
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    덕양구(행주·삼송) 전역 징수
                  </button>
                  <button
                    type="button"
                    disabled={!canAdminister}
                    onClick={() => handleCollectTerritory('UNPAID_ONLY')}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-amber-300 border border-amber-500/30 font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    미납 고지서 일괄 강제 수납
                  </button>
                </div>
              </div>

              {/* Tax Policy Editor */}
              <form
                onSubmit={handleSaveTaxPolicy}
                className="border border-slate-800 rounded-xl bg-slate-900/50 p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-sm font-bold text-white">대발해제국 세법 · 세율 정책 설정</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      원천징수 · 취득세 · 보유세 · 신분별 감면율 실시간 조정
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draftSettings.enabled}
                      disabled={!canAdminister}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({ ...prev, enabled: e.target.checked }))
                      }
                      className="rounded border-slate-600 bg-slate-950 text-amber-500"
                    />
                    <span>세금 시스템 활성화 (ON)</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">소득 원천징수율 (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="50"
                      disabled={!canAdminister}
                      value={draftSettings.incomeTaxRatePct}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          incomeTaxRatePct: parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">자동차 취득세율 (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="50"
                      disabled={!canAdminister}
                      value={draftSettings.carAcquisitionTaxRatePct}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          carAcquisitionTaxRatePct: parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">부동산 취득세율 (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="50"
                      disabled={!canAdminister}
                      value={draftSettings.realEstateTaxRatePct}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          realEstateTaxRatePct: parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">부동산 재산세율 (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      min="0"
                      max="10"
                      disabled={!canAdminister}
                      value={draftSettings.propertyTaxRatePct}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          propertyTaxRatePct: parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">자동차 보유세 (원/대)</span>
                    <input
                      type="number"
                      step="10000"
                      min="0"
                      disabled={!canAdminister}
                      value={draftSettings.vehicleAnnualTaxKRW}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          vehicleAnnualTaxKRW: parseInt(e.target.value, 10) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">사업자세 (원/개소)</span>
                    <input
                      type="number"
                      step="10000"
                      min="0"
                      disabled={!canAdminister}
                      value={draftSettings.businessTaxPerBizKRW}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          businessTaxPerBizKRW: parseInt(e.target.value, 10) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">황토 영토·주민세 (원/인)</span>
                    <input
                      type="number"
                      step="10000"
                      min="0"
                      disabled={!canAdminister}
                      value={draftSettings.territoryLandTaxKRW ?? 50000}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          territoryLandTaxKRW: parseInt(e.target.value, 10) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">황토 전역 소비세율 (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max="30"
                      disabled={!canAdminister}
                      value={draftSettings.consumptionVatRatePct ?? 5}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          consumptionVatRatePct: parseFloat(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">황토 전역 도로 통행세 (원)</span>
                    <input
                      type="number"
                      step="100"
                      min="0"
                      disabled={!canAdminister}
                      value={draftSettings.domesticTollKRW ?? 500}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          domesticTollKRW: parseInt(e.target.value, 10) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <label className="space-y-1.5">
                    <span className="text-slate-300 font-medium block">황족 신분 감면율 (%)</span>
                    <input
                      type="number"
                      step="5"
                      min="0"
                      max="100"
                      disabled={!canAdminister}
                      value={draftSettings.royalDiscountPct}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          royalDiscountPct: parseInt(e.target.value, 10) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono tabular-nums"
                    />
                  </label>

                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draftSettings.emperorExempt}
                        disabled={!canAdminister}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            emperorExempt: e.target.checked,
                          }))
                        }
                        className="rounded border-slate-600 bg-slate-950 text-amber-500"
                      />
                      <span>황제(개발자) 전액 면세</span>
                    </label>
                  </div>
                </div>

                {canAdminister && (
                  <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setDraftSettings(taxSettings)}
                      className="px-3.5 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>되돌리기</span>
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
                    >
                      세율 정책 저장
                    </button>
                  </div>
                )}
              </form>

              {/* Nationwide Assessment & Treasury Dividend */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-800 rounded-xl bg-slate-900/50 p-4 space-y-3 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">전 시민 정기 보유세 일괄 부과</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      과세 가능한 차량 · 부동산 · 사업장을 보유한 모든 시민에게 정기 납세 고지서를 일괄 발부합니다.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!canAdminister}
                    onClick={handleIssueNationwide}
                    className="w-full py-2.5 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
                  >
                    전 시민 보유세 고지서 일괄 발부
                  </button>
                </div>

                <div className="border border-slate-800 rounded-xl bg-slate-900/50 p-4 space-y-3 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Coins className="w-4 h-4 text-emerald-400" />
                      <span>국고 세수 환급 · 민생지원금 지급</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      누적 세수 {imperialTaxTreasuryKRW.toLocaleString()}원 중 시민 {empireTaxStats.citizenCount}명에게 균등 환급합니다.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      step={50000}
                      min={10000}
                      disabled={!canAdminister}
                      value={dividendInput}
                      onChange={(e) => setDividendInput(Math.max(0, parseInt(e.target.value, 10) || 0))}
                      className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs tabular-nums"
                    />
                    <button
                      type="button"
                      disabled={!canAdminister}
                      onClick={handleDistributeDividend}
                      className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
                    >
                      민생지원금 환급
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
