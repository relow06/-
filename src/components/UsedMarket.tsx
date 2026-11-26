import React, { useState } from 'react';
import {
  useSimulationStore,
  getCarImage,
  getBrandLogo,
} from '../store/simulationStore';
import { CarBrand } from '../types';
import {
  ShoppingBag,
  Car,
  Tag,
  ArrowUpDown,
  CheckCircle,
  Search,
  Filter,
} from 'lucide-react';

interface UsedMarketProps {
  onSuccessNotice: (msg: string) => void;
  onGoToGarage: () => void;
  onGoToShowroom: () => void;
}

export const UsedMarket: React.FC<UsedMarketProps> = ({
  onSuccessNotice,
  onGoToGarage,
  onGoToShowroom,
}) => {
  const {
    usedListings,
    currentUser,
    isDeveloper,
    getBasePriceForModel,
    getEffectiveAcquisitionTax,
    buyUsedCar,
    cancelListing,
  } = useSimulationStore();

  const [filterMode, setFilterMode] = useState<'available' | 'all' | 'mine'>('available');
  const [brandFilter, setBrandFilter] = useState<'ALL' | CarBrand>('ALL');
  const [sortOrder, setSortOrder] = useState<'price_asc' | 'price_desc' | 'newest'>('newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [purchasingListingId, setPurchasingListingId] = useState<string | null>(null);

  const filteredListings = usedListings
    .filter((l) => {
      if (filterMode === 'available') return !l.isSold;
      if (filterMode === 'mine') return l.sellerId === currentUser.id;
      return true;
    })
    .filter((l) => {
      if (brandFilter === 'ALL') return true;
      return l.car.brand === brandFilter;
    })
    .filter((l) => {
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        l.sellerNickname.toLowerCase().includes(q) ||
        l.car.model.toLowerCase().includes(q) ||
        l.car.plateNumber.toLowerCase().includes(q) ||
        l.car.trim.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortOrder === 'price_asc') return a.price - b.price;
      if (sortOrder === 'price_desc') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleBuy = (listingId: string) => {
    setPurchasingListingId(listingId);
    setTimeout(() => {
      const res = buyUsedCar(listingId);
      setPurchasingListingId(null);
      if (!res.success) {
        onSuccessNotice(res.message || '중고차 구매에 실패했습니다.');
        return;
      }
      const taxText =
        res.taxPaid && res.taxPaid > 0
          ? ` (취득세 ${res.taxPaid.toLocaleString()}원 납부)`
          : '';
      onSuccessNotice(
        `축하합니다! 중고 [${res.car?.model} (${res.car?.plateNumber})] 인수를 완료하여 내 차고에 등록되었습니다!${taxText}`
      );
    }, 400);
  };

  const handleCancel = (listingId: string, plateNumber: string) => {
    const res = cancelListing(listingId);
    if (res.success) {
      onSuccessNotice(`[${plateNumber}] 차량의 판매 등록이 정상적으로 취소되었습니다.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mb-1">
            <ShoppingBag className="w-4 h-4" />
            <span>대발해제국 P2P 안심 직거래 마켓</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            대발해 중고차 거래 장터
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            유저들이 보유한 현대 아반떼, 르노 필랑트, 쉐보레 트랙스 크로스오버 차량을 자유롭게 판매 및 구매할 수 있습니다.
          </p>
        </div>

        {/* Sell Car Shortcut */}
        <div className="flex items-center gap-3">
          <button
            onClick={onGoToGarage}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl text-xs transition-colors shadow-lg shadow-amber-500/20 min-h-[44px]"
          >
            <Tag className="w-4 h-4" />
            <span>내 차량 판매 등록하기</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Filters & Search */}
      <div className="space-y-3 bg-slate-900/60 p-3 sm:p-4 rounded-2xl border border-slate-800 text-xs">
        <div className="flex flex-col gap-3">
          {/* Status filters */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800/80 overflow-x-auto scrollbar-none w-fit max-w-full">
            <button
              type="button"
              onClick={() => setFilterMode('available')}
              className={`px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap min-h-[40px] flex items-center shrink-0 ${
                filterMode === 'available'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              판매중 매물
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap min-h-[40px] flex items-center shrink-0 ${
                filterMode === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              전체 내역 (완료 포함)
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('mine')}
              className={`px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap min-h-[40px] flex items-center shrink-0 ${
                filterMode === 'mine'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              내가 올린 매물
            </button>
          </div>

          {/* Brand Filter Pill Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1.5 bg-slate-950 rounded-xl border border-slate-800/80 w-full">
            <span className="text-[11px] text-slate-500 px-2 flex items-center gap-1">
              <Filter className="w-3 h-3" />
              <span>브랜드:</span>
            </span>
            <button
              type="button"
              onClick={() => setBrandFilter('ALL')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'ALL'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              전체
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('현대')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '현대'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              현대
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('르노')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '르노'
                  ? 'bg-amber-950 text-amber-300 border border-amber-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              르노
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('쉐보레')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '쉐보레'
                  ? 'bg-yellow-950 text-yellow-300 border border-yellow-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              쉐보레
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('뷰익')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '뷰익'
                  ? 'bg-sky-950 text-sky-300 border border-sky-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              뷰익
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('포드')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '포드'
                  ? 'bg-blue-950 text-blue-300 border border-blue-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              포드
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('폭스바겐')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '폭스바겐'
                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              폭스바겐
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('토요타')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '토요타'
                  ? 'bg-red-950 text-red-300 border border-red-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              토요타
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('렉서스')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '렉서스'
                  ? 'bg-slate-100 text-slate-950 border border-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              렉서스
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('혼다')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '혼다'
                  ? 'bg-rose-950 text-rose-300 border border-rose-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              혼다 (이륜차)
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('GMC')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'GMC'
                  ? 'bg-red-950 text-red-300 border border-red-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              GMC
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('캐딜락')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '캐딜락'
                  ? 'bg-slate-200 text-slate-950 border border-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              캐딜락
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('테슬라')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '테슬라'
                  ? 'bg-red-950 text-red-300 border border-red-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              테슬라
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('BMW')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'BMW'
                  ? 'bg-blue-950 text-blue-300 border border-blue-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              BMW
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('메르세데스 벤츠')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '메르세데스 벤츠'
                  ? 'bg-slate-200 text-slate-950 border border-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              메르세데스 벤츠
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('아우디')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '아우디'
                  ? 'bg-slate-100 text-slate-950 border border-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              아우디
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('기아')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '기아'
                  ? 'bg-rose-950 text-rose-300 border border-rose-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              기아
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('BYD')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'BYD'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              BYD
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('지커')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '지커'
                  ? 'bg-slate-200 text-slate-950 border border-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              지커
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('MG')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'MG'
                  ? 'bg-red-950 text-red-300 border border-red-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              MG
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('위안청')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '위안청'
                  ? 'bg-sky-500 text-slate-950 border border-sky-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              위안청
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('스카니아')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '스카니아'
                  ? 'bg-rose-950 text-rose-300 border border-rose-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              스카니아
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('볼보')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '볼보'
                  ? 'bg-amber-950 text-amber-300 border border-amber-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              볼보
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('만')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === '만'
                  ? 'bg-sky-950 text-sky-300 border border-sky-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              만(MAN)
            </button>
            <button
              type="button"
              onClick={() => setBrandFilter('EM오토')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                brandFilter === 'EM오토'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EM오토
            </button>
          </div>
        </div>

        {/* Search & Sort Row */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="모델명, 번호판, 판매자, 설명 검색"
              className="w-full pl-8 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 min-h-[40px]"
            />
          </div>

          <div className="flex items-center gap-1 text-slate-400 bg-slate-950 px-2.5 py-2 rounded-xl border border-slate-800 shrink-0 min-h-[40px]">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="bg-transparent text-slate-200 text-xs focus:outline-none"
            >
              <option value="newest" className="bg-slate-900">최신 등록순</option>
              <option value="price_asc" className="bg-slate-900">낮은 가격순</option>
              <option value="price_desc" className="bg-slate-900">높은 가격순</option>
            </select>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-10 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
            <ShoppingBag className="w-7 h-7 text-amber-400" />
          </div>
          <h3 className="text-base font-bold text-white">조건에 맞는 중고 매물이 없습니다</h3>
          <p className="text-xs text-slate-400">
            {filterMode === 'mine'
              ? '아직 장터에 등록한 내 차가 없습니다. 내 차고에서 보유 차량을 판매해보세요!'
              : '현재 등록된 판매 매물이 없습니다. 신차 매장에서 출고하거나 직접 판매 매물을 올려보세요.'}
          </p>
          <div className="flex justify-center gap-2 pt-2">
            <button
              onClick={onGoToGarage}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors min-h-[44px]"
            >
              내 차고에서 판매 등록
            </button>
            <button
              onClick={onGoToShowroom}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl transition-colors min-h-[44px]"
            >
              신차 출고하기
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => {
            const isMine = listing.sellerId === currentUser.id;
            const usedTax = getEffectiveAcquisitionTax(listing.price, 'car');
            const canAfford = isDeveloper || currentUser.balance >= listing.price + usedTax.taxAmount;
            const isBuying = purchasingListingId === listing.id;

            const carImage = getCarImage(listing.car.model);
            const brandLogo = getBrandLogo(listing.car.brand);

            const benchmarkOfficialPrice = getBasePriceForModel(listing.car.model);

            // Price difference vs official new price
            const priceDiff = listing.price - benchmarkOfficialPrice;
            const pctDiff = Math.round((priceDiff / benchmarkOfficialPrice) * 100);

            return (
              <div
                key={listing.id}
                className={`bg-slate-900 border rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition-all group ${
                  listing.isSold
                    ? 'border-slate-800/60 opacity-70'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Photo & badges */}
                  <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                    <img
                      src={carImage}
                      alt={listing.car.model}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <div className="px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-white tracking-wider flex items-center gap-1.5">
                        <img
                          src={brandLogo}
                          alt={listing.car.brand}
                          referrerPolicy="no-referrer"
                          className={`h-3.5 w-auto object-contain ${
                            listing.car.brand === '아우디' || listing.car.brand === '렉서스'
                              ? 'invert brightness-200'
                              : listing.car.brand === '메르세데스 벤츠'
                              ? 'bg-white/95 rounded-full p-0.5'
                              : listing.car.brand === '기아' || listing.car.brand === 'BYD' || listing.car.brand === '지커' || listing.car.brand === 'MG' || listing.car.brand === '위안청' || listing.car.brand === '캐딜락' || listing.car.brand === '스카니아' || listing.car.brand === '볼보' || listing.car.brand === '만' || listing.car.brand === 'EM오토'
                              ? 'bg-white/95 rounded px-1 py-0.5'
                              : 'brightness-150'
                          }`}
                        />
                        <span>{listing.car.plateNumber}</span>
                      </div>
                    </div>

                    <div className="absolute top-3 right-3">
                      {listing.isSold ? (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold shadow-md">
                          거래 완료
                        </span>
                      ) : isMine ? (
                        <span className="px-2.5 py-1 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold shadow-md">
                          내 등록 매물
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold shadow-md">
                          판매중
                        </span>
                      )}
                    </div>

                    {/* Price Diff Badge */}
                    <div className="absolute bottom-3 right-3">
                      {priceDiff < 0 ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-[11px] font-mono font-bold text-emerald-400">
                          신차 대비 {pctDiff}% ({Math.abs(priceDiff).toLocaleString()}원 절약)
                        </span>
                      ) : priceDiff > 0 ? (
                        <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-[11px] font-mono font-bold text-amber-400">
                          신차 대비 +{pctDiff}% (프리미엄)
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: listing.car.colorHex }}
                          />
                          <span className="font-semibold text-white">{listing.car.model}</span>
                          {(listing.car.isTaxi || listing.car.model === '현대 쏘나타 택시') && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-black">
                              🚖 택시
                            </span>
                          )}
                          {(listing.car.isIntercityBus || listing.car.model === '현대 유니버스' || listing.car.model === '스카니아 투어링' || listing.car.model === '볼보 9700' || listing.car.model === '만 라이온스 코치') && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500 text-white font-black">
                              🚌 시외버스
                            </span>
                          )}
                          <span>·</span>
                          <span>{listing.car.trim}</span>
                        </div>
                        <span className="font-mono text-slate-300">
                          주행 {listing.car.mileageKm.toLocaleString()} km
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-white font-mono tabular-nums mt-2">
                        {listing.price.toLocaleString()}
                        <span className="text-xs font-sans text-slate-300 ml-1 font-normal">원</span>
                      </h3>
                      {usedTax.taxAmount > 0 && (
                        <div className="text-[11px] font-mono text-amber-300 tabular-nums mt-0.5">
                          취득세 {usedTax.effectiveRatePct}% 별도 ({usedTax.taxAmount.toLocaleString()}원)
                        </div>
                      )}

                      <p className="text-xs text-slate-300 mt-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 italic leading-relaxed">
                        "{listing.description}"
                      </p>
                    </div>

                    {/* Seller Profile row */}
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">판매자:</span>
                        <span className="font-semibold text-white">{listing.sellerNickname}</span>
                        {isMine && (
                          <span className="text-[10px] text-cyan-400 font-bold">(나)</span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {new Date(listing.createdAt).toLocaleDateString('ko-KR')}
                      </span>
                    </div>

                    {listing.isSold && listing.buyerNickname && (
                      <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>
                          구매자 <strong className="text-white">{listing.buyerNickname}</strong>님에게
                          판매 완료되었습니다.
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="p-5 pt-0">
                  {listing.isSold ? (
                    <div className="w-full py-2.5 text-center text-xs font-semibold text-slate-500 bg-slate-950 rounded-xl border border-slate-800">
                      거래 완료된 차량
                    </div>
                  ) : isMine ? (
                    <button
                      type="button"
                      onClick={() => handleCancel(listing.id, listing.car.plateNumber)}
                      className="w-full py-2.5 bg-red-950/50 hover:bg-red-900 border border-red-800/70 text-red-300 font-bold text-xs rounded-xl transition-colors min-h-[44px]"
                    >
                      내 판매 등록 취소하기
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleBuy(listing.id)}
                      disabled={isBuying || !canAfford}
                      className={`w-full py-3 px-4 font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 min-h-[44px] ${
                        canAfford
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 active:scale-[0.99]'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {isBuying
                          ? '거래 및 소유권 이전 중...'
                          : canAfford
                          ? `중고 ${listing.car.model} 구매 (${listing.price.toLocaleString()}원)`
                          : `잔액 부족 (${currentUser.balance.toLocaleString()}원 보유)`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
