import React, { useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
} from '@vis.gl/react-google-maps';
import {
  useSimulationStore,
  BALHAE_FLAG_PATH,
  BURGER_KING_LOGO_PATH,
  MCDONALD_LOGO_PATH,
  STARBUCKS_LOGO_PATH,
  DAISO_LOGO_PATH,
  FAST_FOOD_MENUS,
  isHouseOwnedOrGranted,
  isRoyalDefaultHouseGranted,
  isHouseUnsellableRoyalGrant,
} from '../store/simulationStore';
import { HouseProperty, HouseType, HouseDecoration, DeliveredFoodItem } from '../types';
import { HouseTvModalLauncher } from './HouseTvDock';
import roomBgDefault from '../assets/images/room_bg_default_1794649470082.webp';
import roomBgRoyal from '../assets/images/room_bg_royal_1794649469765.webp';
import roomBgKoreanPalace from '../assets/images/korean_palace_interior_1794732504186.webp';
import roomBgPenthouse from '../assets/images/room_bg_penthouse_1794649471224.webp';
import roomBgSupercar from '../assets/images/room_bg_supercar_1794649471158.webp';
import {
  Home,
  Building2,
  TrendingUp,
  TrendingDown,
  Sliders,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  Sparkles,
  MapPin,
  Tag,
  Key,
  Layers,
  Search,
  Filter,
  PlusCircle,
  LocateFixed,
  Map as MapIcon,
  Paintbrush,
  UtensilsCrossed,
  Utensils,
  Sofa,
  Lamp,
  Palette,
  Tv,
  Flame,
  Coffee,
  Bike,
  X,
  Check,
  Crown,
  Lock,
} from 'lucide-react';

interface RealEstateMarketProps {
  onSuccessNotice: (msg: string) => void;
  onGoToDriveWithDestination?: (dest: { lat: number; lng: number; displayName: string }) => void;
  onGoToMyHome?: () => void;
}

export const RealEstateMarket: React.FC<RealEstateMarketProps> = ({
  onSuccessNotice,
  onGoToDriveWithDestination,
  onGoToMyHome,
}) => {
  const {
    currentUser,
    isDeveloper,
    houses,
    ilsanPriceIndex,
    deogyangPriceIndex,
    getEffectiveHousePrice,
    getEffectiveAcquisitionTax,
    setDistrictPriceIndex,
    buyHouse,
    sellHouse,
    registerHouse,
    updateHouseDecoration,
    orderFastFoodToHouse,
    eatDeliveredFood,
  } = useSimulationStore();

  const apiKey = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY || '';

  const [selectedDistrict, setSelectedDistrict] = useState<'ALL' | '일산구' | '덕양구'>('ALL');
  const [activeTvHouse, setActiveTvHouse] = useState<HouseProperty | null>(null);
  const [pendingSellHouseId, setPendingSellHouseId] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'market' | 'my_houses' | 'dev_policy' | 'dev_map_register'>('market');

  // Developer Google Map click designation state
  const [pinLocation, setPinLocation] = useState<{ lat: number; lng: number } | null>({
    lat: 37.6680,
    lng: 126.7450,
  });
  const [mapFormName, setMapFormName] = useState('킨텍스 발해 메트로 팰리스');
  const [mapFormType, setMapFormType] = useState<HouseType>('아파트');
  const [mapFormPriceEok, setMapFormPriceEok] = useState<number>(8.5); // 억원
  const [mapFormPyeong, setMapFormPyeong] = useState<number>(34);
  const [mapFormDesc, setMapFormDesc] = useState('개발자가 구글 지도에서 직접 부지를 지정 승인한 랜드마크 주거지');
  const [mapZoom, setMapZoom] = useState<number>(12);

  // Decorate My Home state
  const [decoratingHouse, setDecoratingHouse] = useState<HouseProperty | null>(null);
  const [decoWallpaper, setDecoWallpaper] = useState('modern_cream');
  const [decoFlooring, setDecoFlooring] = useState('oak_wood');
  const [decoFurniture, setDecoFurniture] = useState('luxury_leather_sofa');
  const [decoLighting, setDecoLighting] = useState('warm_ambient');
  const [decoAccentItems, setDecoAccentItems] = useState<string[]>(['55_oled_tv']);
  const [decoAtmosphere, setDecoAtmosphere] = useState('모던 럭셔리 인테리어');

  // Food Delivery Modal state
  const [deliveryHouse, setDeliveryHouse] = useState<HouseProperty | null>(null);
  const [selectedFoodBrand, setSelectedFoodBrand] = useState<'버거킹' | '맥도날드' | '스타벅스' | '다이소'>('버거킹');
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<string>('전체');
  const [isOrderingRider, setIsOrderingRider] = useState(false);

  const handleOpenDecorate = (house: HouseProperty) => {
    setDecoratingHouse(house);
    const d = house.decoration;
    if (d) {
      setDecoWallpaper(d.wallpaper || 'modern_cream');
      setDecoFlooring(d.flooring || 'oak_wood');
      setDecoFurniture(d.furniture || 'luxury_leather_sofa');
      setDecoLighting(d.lighting || 'warm_ambient');
      setDecoAccentItems(d.accentItems || ['55_oled_tv']);
      setDecoAtmosphere(d.atmosphere || '모던 럭셔리 인테리어');
    } else {
      setDecoWallpaper('modern_cream');
      setDecoFlooring('oak_wood');
      setDecoFurniture('luxury_leather_sofa');
      setDecoLighting('warm_ambient');
      setDecoAccentItems(['55_oled_tv']);
      setDecoAtmosphere('모던 럭셔리 인테리어');
    }
  };

  const handleApplyPreset = (theme: 'korean_palace' | 'royal' | 'penthouse' | 'supercar' | 'natural') => {
    if (theme === 'korean_palace') {
      setDecoWallpaper('korean_palace_dancheong');
      setDecoFlooring('korean_daechungmaru');
      setDecoFurniture('royal_eojwa_throne');
      setDecoLighting('hanji_cheongsachorong');
      setDecoAccentItems(['일월오봉도 병풍', '나전칠기 궤짝', '청자 매병']);
      setDecoAtmosphere('🏯 행주궁 한국식 전통 황실 어전 (단청 · 일월오봉도)');
    } else if (theme === 'royal') {
      setDecoWallpaper('royal_gold_silk');
      setDecoFlooring('bianco_marble');
      setDecoFurniture('royal_king_bed');
      setDecoLighting('crystal_chandelier');
      setDecoAccentItems(['wine_cellar', '55_oled_tv']);
      setDecoAtmosphere('👑 대발해제국 황실 궁궐 스타일');
    } else if (theme === 'penthouse') {
      setDecoWallpaper('dark_marble_luxury');
      setDecoFlooring('herringbone_teak');
      setDecoFurniture('luxury_leather_sofa');
      setDecoLighting('warm_ambient');
      setDecoAccentItems(['55_oled_tv', 'high_end_sound']);
      setDecoAtmosphere('🏙️ 일산 호수공원뷰 펜트하우스');
    } else if (theme === 'supercar') {
      setDecoWallpaper('cyber_neon');
      setDecoFlooring('rustic_slate');
      setDecoFurniture('marble_dining_table');
      setDecoLighting('aurora_rgb');
      setDecoAccentItems(['supercar_display', '55_oled_tv']);
      setDecoAtmosphere('🏎️ 모터스포츠 슈퍼카 라운지');
    } else {
      setDecoWallpaper('modern_cream');
      setDecoFlooring('oak_wood');
      setDecoFurniture('minimal_wood_sofa');
      setDecoLighting('warm_ambient');
      setDecoAccentItems(['air_purifier', '55_oled_tv']);
      setDecoAtmosphere('🌿 내추럴 힐링 우드 하우스');
    }
  };

  const handleSaveDecoration = () => {
    if (!decoratingHouse) return;
    const res = updateHouseDecoration(decoratingHouse.id, {
      wallpaper: decoWallpaper,
      flooring: decoFlooring,
      furniture: decoFurniture,
      lighting: decoLighting,
      accentItems: decoAccentItems,
      atmosphere: decoAtmosphere,
    });
    if (res.success) {
      onSuccessNotice(`[${decoratingHouse.name}] 집 꾸미기 인테리어가 성공적으로 적용되었습니다!`);
      setDecoratingHouse(null);
    }
  };

  const handleOrderFood = (itemName: string, price: number) => {
    if (!deliveryHouse) return;
    if (!isDeveloper && currentUser.balance < price) {
      onSuccessNotice(`배달 주문 잔액이 부족합니다! (필요: ${price.toLocaleString()}원 / 보유: ${currentUser.balance.toLocaleString()}원)`);
      return;
    }
    setIsOrderingRider(true);
    setTimeout(() => {
      const res = orderFastFoodToHouse(deliveryHouse.id, selectedFoodBrand, itemName, price);
      setIsOrderingRider(false);
      if (res.success) {
        onSuccessNotice(res.message);
      }
    }, 700);
  };

  const myHouses = houses.filter((h) => isHouseOwnedOrGranted(h, currentUser));

  const filteredHouses = houses.filter((h) => {
    if (selectedDistrict !== 'ALL' && h.district !== selectedDistrict) return false;
    if (selectedType !== 'ALL' && h.houseType !== selectedType) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        h.name.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleBuy = (house: HouseProperty) => {
    const finalPrice = getEffectiveHousePrice(house);
    const acqTaxInfo = getEffectiveAcquisitionTax(finalPrice, 'realestate');
    const totalNeeded = finalPrice + acqTaxInfo.taxAmount;
    if (!isDeveloper && currentUser.balance < totalNeeded) {
      onSuccessNotice(
        acqTaxInfo.taxAmount > 0
          ? `자금이 부족합니다. (보유: ${currentUser.balance.toLocaleString()}원 / 매매가 ${finalPrice.toLocaleString()}원 + 취득세 ${acqTaxInfo.taxAmount.toLocaleString()}원 = ${totalNeeded.toLocaleString()}원)`
          : `자금이 부족합니다. (보유 잔액: ${currentUser.balance.toLocaleString()}원 / 필요: ${finalPrice.toLocaleString()}원)`
      );
      return;
    }
    const res = buyHouse(house.id);
    if (res.success) {
      const taxText =
        res.taxPaid && res.taxPaid > 0
          ? ` (취득세 ${res.taxPaid.toLocaleString()}원 납부)`
          : '';
      onSuccessNotice(`축하합니다! [${house.name}] 부동산 소유권을 취득하였습니다!${taxText}`);
    } else {
      onSuccessNotice(res.message || '부동산 매입에 실패했습니다.');
    }
  };

  const handleSell = (house: HouseProperty) => {
    if (isHouseUnsellableRoyalGrant(house, currentUser)) {
      onSuccessNotice('👑 황족·황제 계급에게 기본 하사된 궁전은 매각(판매)할 수 없습니다.');
      return;
    }
    if (pendingSellHouseId !== house.id) {
      setPendingSellHouseId(house.id);
      onSuccessNotice(`[${house.name}] 매각을 확정하려면 '매각 확정' 버튼을 다시 눌러주세요. (시세 90% 즉시 현금화)`);
      return;
    }
    setPendingSellHouseId(null);
    const res = sellHouse(house.id);
    if (res.success) {
      onSuccessNotice(`[${house.name}] 매각 완료! 정산 대금 ${res.payout?.toLocaleString()}원이 지갑으로 입금되었습니다.`);
    } else {
      onSuccessNotice(res.message ?? '매각 처리 중 오류가 발생했습니다.');
    }
  };

  const handleDriveToHome = (house: HouseProperty) => {
    if (onGoToDriveWithDestination) {
      onGoToDriveWithDestination({
        lat: house.lat,
        lng: house.lng,
        displayName: `${house.name} (${house.district})`,
      });
      onSuccessNotice(`[${house.name}] 내 집으로 내비게이션 경로가 설정되었습니다.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* 1. Header & District Index Statistics */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <img
                src={BALHAE_FLAG_PATH}
                alt="대발해제국"
                className="h-5 w-auto object-cover rounded border border-amber-400/40"
              />
              <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                대발해제국 국토해양청 공인 부동산 거래소
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
              <Home className="w-8 h-8 text-amber-400" />
              <span>발해제국 부동산 및 주거지 거래소</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
              발해제국 수도 <span className="text-amber-300 font-bold">일산구</span>(일산서구·동구 통합)와 행정중심 <span className="text-cyan-300 font-bold">덕양구</span>의 명품 주거지를 거래하고 소유하세요. 개발자 정책에 따라 지역 통합 집값이 실시간 연동됩니다.
            </p>
          </div>

          {/* District Real-Time Price Index Meters */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 shrink-0">
            {/* Ilsan Capital District Index */}
            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 shadow-inner flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                  👑 일산구 (수도)
                </span>
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                  ilsanPriceIndex >= 1.0 ? 'bg-rose-500/20 text-rose-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {ilsanPriceIndex >= 1.0 ? `+${Math.round((ilsanPriceIndex - 1) * 100)}%` : `${Math.round((ilsanPriceIndex - 1) * 100)}%`}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                {ilsanPriceIndex.toFixed(2)}x
              </div>
              <span className="text-[10px] text-slate-400">수도 프리미엄 집값 배율</span>
            </div>

            {/* Deogyang District Index */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/40 shadow-inner flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold text-cyan-300 flex items-center gap-1">
                  🛡️ 덕양구 (행정)
                </span>
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                  deogyangPriceIndex >= 1.0 ? 'bg-rose-500/20 text-rose-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {deogyangPriceIndex >= 1.0 ? `+${Math.round((deogyangPriceIndex - 1) * 100)}%` : `${Math.round((deogyangPriceIndex - 1) * 100)}%`}
                </span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                {deogyangPriceIndex.toFixed(2)}x
              </div>
              <span className="text-[10px] text-slate-400">덕양 통합 집값 배율</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs inside Real Estate */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => setActiveTab('market')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'market'
                ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>분양 & 매물 거래소 ({houses.filter(h => h.isForSale).length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('my_houses')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all relative ${
              activeTab === 'my_houses'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            <Key className="w-4 h-4" />
            <span>내 보유 주거지 ({myHouses.length})</span>
          </button>

          {isDeveloper && (
            <>
              <button
                type="button"
                onClick={() => setActiveTab('dev_policy')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'dev_policy'
                    ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                    : 'text-amber-400 hover:text-white bg-slate-900/60'
                }`}
              >
                <Sliders className="w-4 h-4" />
                <span>[개발자] 집값 정책</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('dev_map_register')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'dev_map_register'
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20 font-black'
                    : 'text-amber-300 hover:text-white bg-slate-900/60 border border-amber-500/30'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>[개발자] 🗺️ 구글 지도 주거지 클릭 지정</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* 2-A. Developer Google Map Click Property Designation Panel */}
      {isDeveloper && activeTab === 'dev_map_register' && (
        <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl p-6 space-y-6 shadow-2xl animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  DEVELOPER MAP RESIDENCE DESIGNATION
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                  원클릭 부지 지정
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                구글 지도 클릭으로 주거지 지정 및 등록
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                아래 구글 지도의 원하는 부지를 직접 마우스로 클릭하면, 해당 좌표에 새 주거지 핀이 생성되고 일산구/덕양구 행정구역이 자동 판정됩니다.
              </p>
            </div>

            {pinLocation && (
              <div className="p-3 bg-slate-950 border border-amber-500/40 rounded-2xl flex items-center gap-3 shrink-0">
                <LocateFixed className="w-5 h-5 text-amber-400 animate-pulse" />
                <div className="text-xs font-mono">
                  <div className="text-slate-400 text-[10px]">선택된 좌표</div>
                  <div className="font-bold text-amber-300">
                    {pinLocation.lat.toFixed(4)}, {pinLocation.lng.toFixed(4)}
                  </div>
                  <div className="text-[10px] text-cyan-400">
                    {pinLocation.lng < 126.810 ? '👑 수도 일산구' : '🛡️ 덕양구'}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Interactive Google Map (7 cols) */}
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span className="flex items-center gap-1.5 font-bold text-white">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>지도를 클릭하여 주거지 부지를 선택하세요</span>
                </span>
                <span className="text-[11px] text-amber-300">
                  (마우스 클릭 시 즉시 핀 이동)
                </span>
              </div>

              <div className="h-[420px] rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-950 shadow-xl relative">
                <APIProvider apiKey={apiKey}>
                  <Map
                    mapId="REAL_ESTATE_DEV_MAP"
                    defaultCenter={{ lat: 37.6680, lng: 126.7750 }}
                    defaultZoom={12}
                    zoom={mapZoom}
                    onZoomChanged={(e) => setMapZoom(e.detail.zoom)}
                    gestureHandling="greedy"
                    disableDefaultUI={false}
                    className="w-full h-full"
                    onClick={(e: any) => {
                      if (!e.detail?.latLng) return;
                      const lat = e.detail.latLng.lat;
                      const lng = e.detail.latLng.lng;
                      setPinLocation({ lat, lng });
                      const district = lng < 126.810 ? '일산구' : '덕양구';
                      setMapFormName(`대발해 ${district} ${mapFormType} 팰리스`);
                    }}
                  >
                    {/* Existing Houses & Royal Palaces */}
                    {houses.map((h) => {
                      const isPalace = h.houseType === '궁전' || h.id === 'house-deogyang-haengjugung';
                      return (
                        <AdvancedMarker key={h.id} position={{ lat: h.lat, lng: h.lng }}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            {isPalace ? (
                              <>
                                <div className="px-1.5 py-0.5 mb-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] shadow border border-white whitespace-nowrap">
                                  👑 {h.name.split(' ')[0]}
                                </div>
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-rose-700 border-2 border-white shadow-xl flex items-center justify-center text-white">
                                  <Crown className="w-4 h-4" />
                                </div>
                              </>
                            ) : (
                              <div className="w-6 h-6 rounded-lg bg-indigo-600 border border-white shadow flex items-center justify-center text-white">
                                <Home className="w-3 h-3" />
                              </div>
                            )}
                            <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950 border border-amber-400 text-[10px] text-white font-bold whitespace-nowrap shadow-lg">
                              {h.name}
                            </div>
                          </div>
                        </AdvancedMarker>
                      );
                    })}

                    {/* Developer Designated Pending Pin */}
                    {pinLocation && (
                      <AdvancedMarker position={{ lat: pinLocation.lat, lng: pinLocation.lng }}>
                        <div className="flex flex-col items-center pointer-events-none transform -translate-y-6">
                          <div className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] shadow-xl border border-white whitespace-nowrap mb-0.5 animate-bounce">
                            📍 신규 지정 부지 ({pinLocation.lng < 126.810 ? '일산구' : '덕양구'})
                          </div>
                          <div className="w-9 h-9 rounded-2xl bg-amber-400 border-2 border-slate-950 flex items-center justify-center text-slate-950 shadow-2xl">
                            <Home className="w-5 h-5 fill-slate-950" />
                          </div>
                        </div>
                      </AdvancedMarker>
                    )}
                  </Map>
                </APIProvider>
              </div>
            </div>

            {/* Right: Registration Form (5 cols) */}
            <div className="lg:col-span-5 bg-slate-950 border border-amber-500/30 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <PlusCircle className="w-4 h-4 text-amber-400" />
                    <span>주거지 세부 정보 입력</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {pinLocation?.lng && pinLocation.lng < 126.810 ? '👑 일산구 (수도)' : '🛡️ 덕양구'}
                  </span>
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs text-slate-400 block mb-1 font-semibold">주거지 명칭</label>
                  <input
                    type="text"
                    value={mapFormName}
                    onChange={(e) => setMapFormName(e.target.value)}
                    placeholder="예: 킨텍스 발해 메트로 팰리스"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Type & Pyeong */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1 font-semibold">주거 형태</label>
                    <select
                      value={mapFormType}
                      onChange={(e) => setMapFormType(e.target.value as HouseType)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                    >
                      <option value="아파트">아파트</option>
                      <option value="주상복합">주상복합</option>
                      <option value="펜트하우스">펜트하우스</option>
                      <option value="단독주택">단독주택</option>
                      <option value="빌라">빌라</option>
                      <option value="궁전">궁전 (황실)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1 font-semibold">공급 면적 (평)</label>
                    <input
                      type="number"
                      min={10}
                      max={200}
                      value={mapFormPyeong}
                      onChange={(e) => setMapFormPyeong(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Base Price in 억원 */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-slate-400 font-semibold">기본 분양가 (억원 단위)</label>
                    <span className="text-xs font-mono font-bold text-amber-300">
                      {(mapFormPriceEok * 100000000).toLocaleString()}원 ({mapFormPriceEok}억원)
                    </span>
                  </div>
                  <input
                    type="number"
                    step={0.5}
                    min={1}
                    max={100}
                    value={mapFormPriceEok}
                    onChange={(e) => setMapFormPriceEok(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex gap-1.5 mt-2">
                    {[4, 6.5, 8.5, 12, 20].map((pr) => (
                      <button
                        key={`preset-${pr}`}
                        type="button"
                        onClick={() => setMapFormPriceEok(pr)}
                        className={`px-2 py-1 text-[10px] rounded-lg font-bold border transition-colors ${
                          mapFormPriceEok === pr
                            ? 'bg-amber-400 text-slate-950 border-amber-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {pr}억
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs text-slate-400 block mb-1 font-semibold">단지 소개 및 특장점</label>
                  <textarea
                    rows={2}
                    value={mapFormDesc}
                    onChange={(e) => setMapFormDesc(e.target.value)}
                    placeholder="개발자가 구글 지도에서 직접 부지를 지정 승인한 랜드마크 주거지"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={() => {
                  if (!pinLocation) {
                    onSuccessNotice('구글 지도에서 등록할 위치를 먼저 클릭해 주세요.');
                    return;
                  }
                  const district = pinLocation.lng < 126.810 ? '일산구' : '덕양구';
                  const basePriceKRW = Math.round(mapFormPriceEok * 100000000);
                  registerHouse({
                    name: mapFormName.trim() || `발해 ${district} ${mapFormType}`,
                    district,
                    address: `대발해제국 ${district} 일원 (위도: ${pinLocation.lat.toFixed(4)}, 경도: ${pinLocation.lng.toFixed(4)})`,
                    lat: pinLocation.lat,
                    lng: pinLocation.lng,
                    houseType: mapFormType,
                    basePrice: basePriceKRW,
                    areaPyeong: mapFormPyeong,
                    description: mapFormDesc.trim() || '구글 지도 클릭으로 지정된 공식 주거지',
                  });
                  onSuccessNotice(`🏛️ [${mapFormName}] 주거지가 구글 지도 좌표에 성공적으로 지정 및 공인 등록되었습니다!`);
                  setActiveTab('market');
                }}
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all mt-4"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>🏛️ 이 위치에 주거지 공식 등록 승인</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Developer District Price Policy Panel (if active) */}
      {isDeveloper && activeTab === 'dev_policy' && (
        <div className="bg-slate-900 border-2 border-purple-500/40 rounded-3xl p-6 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider block">
                DEVELOPER REAL ESTATE POLICY CONTROL
              </span>
              <h2 className="text-xl font-black text-white">일산구 & 덕양구 지역 통합 집값 통제실</h2>
            </div>
            <span className="text-xs px-2.5 py-1 bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold rounded-lg">
              개발자 독점 권한
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ilsan-gu Capital Controls */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-amber-300 flex items-center gap-1.5 text-sm">
                    👑 발해제국 수도 일산구 집값 지수
                  </h3>
                  <span className="text-xs text-slate-400">킨텍스, 호수공원, 정발산, 웨스턴돔 등</span>
                </div>
                <span className="text-lg font-black text-white font-mono bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/40">
                  {ilsanPriceIndex.toFixed(2)}배 ({(ilsanPriceIndex * 100).toFixed(0)}%)
                </span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {[0.8, 0.9, 1.0, 1.15, 1.3, 1.5, 2.0].map((val) => (
                  <button
                    key={`ilsan-${val}`}
                    type="button"
                    onClick={() => {
                      setDistrictPriceIndex('일산구', val);
                      onSuccessNotice(`일산구 통합 집값 지수를 ${val}배로 조정했습니다.`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      Math.abs(ilsanPriceIndex - val) < 0.01
                        ? 'bg-amber-400 text-slate-950 font-black'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {val === 1.0 ? '정상(1.0x)' : `${val}x`}
                  </button>
                ))}
              </div>
            </div>

            {/* Deogyang-gu Controls */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-cyan-300 flex items-center gap-1.5 text-sm">
                    🛡️ 발해제국 덕양구 집값 지수
                  </h3>
                  <span className="text-xs text-slate-400">삼송, 화정, 원흥, 지축, 행신 등</span>
                </div>
                <span className="text-lg font-black text-white font-mono bg-cyan-500/20 px-2.5 py-1 rounded-lg border border-cyan-500/40">
                  {deogyangPriceIndex.toFixed(2)}배 ({(deogyangPriceIndex * 100).toFixed(0)}%)
                </span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {[0.8, 0.9, 1.0, 1.15, 1.3, 1.5, 2.0].map((val) => (
                  <button
                    key={`deogyang-${val}`}
                    type="button"
                    onClick={() => {
                      setDistrictPriceIndex('덕양구', val);
                      onSuccessNotice(`덕양구 통합 집값 지수를 ${val}배로 조정했습니다.`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      Math.abs(deogyangPriceIndex - val) < 0.01
                        ? 'bg-cyan-400 text-slate-950 font-black'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {val === 1.0 ? '정상(1.0x)' : `${val}x`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Filters Bar (District & Type) */}
      {activeTab === 'market' && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-slate-900 border border-slate-800 rounded-2xl">
          {/* District Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedDistrict('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                selectedDistrict === 'ALL'
                  ? 'bg-cyan-500 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              전체 행정구역
            </button>
            <button
              type="button"
              onClick={() => setSelectedDistrict('일산구')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                selectedDistrict === '일산구'
                  ? 'bg-amber-400 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              👑 일산구 (수도)
            </button>
            <button
              type="button"
              onClick={() => setSelectedDistrict('덕양구')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                selectedDistrict === '덕양구'
                  ? 'bg-cyan-400 text-slate-950 font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🛡️ 덕양구
            </button>
          </div>

          {/* Search box */}
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="단지명, 동호수, 주소 검색..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      )}

      {/* 4. Properties Grid View */}
      {activeTab === 'market' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHouses.map((house) => {
            const finalPrice = getEffectiveHousePrice(house);
            const isRoyalDefault = isRoyalDefaultHouseGranted(house, currentUser);
            const isOwnedByMe = isHouseOwnedOrGranted(house, currentUser);
            const districtIndex = house.district === '일산구' ? ilsanPriceIndex : deogyangPriceIndex;
            const userEffectiveRank = isDeveloper ? '황제' : (currentUser.socialRank || '평민');
            const isRankAllowed =
              !house.allowedRanks ||
              house.allowedRanks.length === 0 ||
              house.allowedRanks.includes(userEffectiveRank);
            const isPalace = house.houseType === '궁전' || house.id === 'house-deogyang-haengjugung';
            const isRoyalDefaultPalace = house.isRoyalDefaultGrant || house.id === 'house-deogyang-haengjugung';

            return (
              <div
                key={house.id}
                className={`bg-slate-900 rounded-3xl overflow-hidden shadow-xl transition-all flex flex-col justify-between group ${
                  isPalace
                    ? 'border-2 border-amber-400/70 hover:border-amber-300 shadow-amber-500/10'
                    : 'border border-slate-800 hover:border-amber-500/50'
                }`}
              >
                {/* Palace / Landmark Photo Banner */}
                {house.imageUrl && (
                  <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                    <img
                      src={house.imageUrl}
                      alt={house.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/30" />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                      <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black shadow-md flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        <span>황족·황실·황제 전용 궁전</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* Top Badge Banner */}
                <div className="p-5 pb-3">
                  <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      house.district === '일산구'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    }`}>
                      {house.district === '일산구' ? '👑 발해수도 일산구' : '🛡️ 덕양구 행정지구'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {!house.imageUrl && house.allowedRanks && house.allowedRanks.length > 0 && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                          👑 황족·황제 전용
                        </span>
                      )}
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                        {house.houseType} · {house.areaPyeong}평
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                    {house.name}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{house.address}</span>
                  </p>
                  <p className="text-xs text-slate-300 mt-2.5 line-clamp-2 leading-relaxed">
                    {house.description}
                  </p>
                </div>

                {/* Price & Action Section */}
                <div className="p-5 pt-3 border-t border-slate-800/80 bg-slate-950/50 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-400">
                      실시간 분양가
                      {districtIndex !== 1.0 && (
                        <span className="ml-1 text-[10px] text-amber-400">({districtIndex}x)</span>
                      )}
                    </span>
                    <div className="text-right">
                      <span className="text-xl font-black text-amber-300 font-mono">
                        {(finalPrice / 100000000).toFixed(2)}억원
                      </span>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        ({finalPrice.toLocaleString()}원)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>소유자: <strong className="text-white">{house.ownerNickname}</strong></span>
                    <span
                      className={
                        isRoyalDefault
                          ? 'text-amber-300 font-black'
                          : house.isForSale
                          ? 'text-emerald-400 font-bold'
                          : isRoyalDefaultPalace
                          ? 'text-amber-400/80 font-bold'
                          : 'text-slate-500'
                      }
                    >
                      {isRoyalDefault
                        ? '👑 황실 기본 하사 (무료 거주)'
                        : house.isForSale
                        ? '● 분양/거래 가능'
                        : isRoyalDefaultPalace
                        ? '👑 황족·황실·황제 기본 제공'
                        : '● 소유권 체결됨'}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="pt-2">
                    {isOwnedByMe ? (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleDriveToHome(house)}
                          className="flex-1 py-2.5 px-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>내 집 출발</span>
                        </button>
                        {isRoyalDefault || isHouseUnsellableRoyalGrant(house, currentUser) ? (
                          <>
                            {onGoToMyHome && (
                              <button
                                type="button"
                                onClick={onGoToMyHome}
                                className="px-2.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-colors flex items-center gap-1 whitespace-nowrap"
                              >
                                <Crown className="w-3.5 h-3.5" />
                                <span>궁전 입장</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled
                              title="황족·황제 계급에게 기본 하사된 궁전은 매각할 수 없습니다"
                              className="px-2.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 font-bold text-[11px] flex items-center gap-1 cursor-not-allowed whitespace-nowrap"
                            >
                              <Lock className="w-3 h-3" />
                              <span>매각 불가</span>
                            </button>
                          </>
                        ) : pendingSellHouseId === house.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleSell(house)}
                              className="px-3 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition-colors"
                            >
                              매각 확정
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingSellHouseId(null)}
                              className="px-2.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                            >
                              취소
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSell(house)}
                            className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-rose-300 font-bold text-xs transition-colors"
                          >
                            매각
                          </button>
                        )}
                      </div>
                    ) : house.isForSale ? (
                      isRankAllowed ? (
                        <button
                          type="button"
                          onClick={() => handleBuy(house)}
                          className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg shadow-amber-400/20 transition-all flex items-center justify-center gap-1.5"
                        >
                          <DollarSign className="w-4 h-4" />
                          <span>{isPalace ? '👑 황실 궁전 입주 계약' : '즉시 분양 계약 및 매입'}</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onSuccessNotice(
                              `👑 [${house.name}]은(는) 황족·황실·황제 계급만 입주 및 거주 가능합니다. (현재 신분: ${userEffectiveRank})`
                            )
                          }
                          className="w-full py-2.5 rounded-xl bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-not-allowed opacity-90"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>황족·황실·황제 계급 전용 (현재: {userEffectiveRank})</span>
                        </button>
                      )
                    ) : isRoyalDefaultPalace ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSuccessNotice(
                            `👑 [${house.name}]은(는) 황족·황실·황제 계급에게 기본 하사되는 전용 궁전입니다. (현재 신분: ${userEffectiveRank})`
                          )
                        }
                        className="w-full py-2.5 rounded-xl bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-not-allowed opacity-90"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>황족·황실·황제 기본 제공 (현재: {userEffectiveRank})</span>
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-500 font-bold text-xs cursor-not-allowed"
                      >
                        이미 매입 완료된 주거지
                      </button>
                    )}

                    {/* All houses have TV (한국언론 LIVE & 황실정부방송) */}
                    <button
                      type="button"
                      onClick={() => setActiveTvHouse(house)}
                      className="mt-2 w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Tv className="w-3.5 h-3.5 text-cyan-400" />
                      <span>집 거실 TV 켜기 (👑 황실정부방송 · 🇰🇷 한국언론)</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. My Houses Tab */}
      {activeTab === 'my_houses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Key className="w-5 h-5 text-cyan-400" />
                  <span>내가 소유한 발해제국 주거지 ({myHouses.length}채)</span>
                </h2>
                <span className="text-xs text-slate-400">
                  총 보유 자산 가치: {myHouses.reduce((sum, h) => sum + getEffectiveHousePrice(h), 0).toLocaleString()}원
                </span>
              </div>

              {myHouses.length > 0 && onGoToMyHome && (
                <button
                  type="button"
                  onClick={onGoToMyHome}
                  className="px-4 py-2.5 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center gap-1.5 transition-all self-start sm:self-auto"
                >
                  <Home className="w-4 h-4" />
                  <span>내 집 방 들어가기 🏠</span>
                </button>
              )}
            </div>
          </div>

          {myHouses.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400 space-y-3">
              <Home className="w-12 h-12 mx-auto text-slate-600" />
              <p className="text-base font-bold text-white">아직 보유한 주거지가 없습니다.</p>
              <p className="text-xs text-slate-400">
                분양 거래소에서 일산구 수도 아파트나 덕양구 테라스하우스를 매입해보세요!
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('market')}
                className="mt-3 px-4 py-2 bg-amber-400 text-slate-950 font-bold text-xs rounded-xl"
              >
                매물 보러 가기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myHouses.map((house) => {
                const finalPrice = getEffectiveHousePrice(house);
                const deco = house.decoration;
                const delivered = deco?.deliveredFoods || [];

                return (
                  <div
                    key={`my-${house.id}`}
                    className="bg-slate-900 border-2 border-cyan-500/40 rounded-3xl p-5 shadow-2xl space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                            house.district === '일산구'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-cyan-500/20 text-cyan-300'
                          }`}
                        >
                          {house.district === '일산구' ? '👑 발해수도 일산구' : '🛡️ 덕양구'}
                        </span>
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                            isRoyalDefaultHouseGranted(house, currentUser) || house.houseType === '궁전'
                              ? 'text-amber-300 bg-amber-950 border-amber-500/40'
                              : 'text-cyan-300 bg-cyan-950 border-cyan-500/30'
                          }`}
                        >
                          {isRoyalDefaultHouseGranted(house, currentUser)
                            ? '👑 황실 기본 하사 궁전'
                            : house.houseType === '궁전'
                            ? '👑 황실 어전 궁전'
                            : '내 소유 주택'}
                        </span>
                      </div>

                      {house.imageUrl && (
                        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-amber-400/40">
                          <img
                            src={house.imageUrl}
                            alt={house.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div>
                        <h3 className="text-lg font-black text-white">{house.name}</h3>
                        <p className="text-xs text-slate-400 truncate mt-0.5">{house.address}</p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-300 font-medium">
                          <span>{house.areaPyeong}평</span>
                          <span>·</span>
                          <span>{house.houseType}</span>
                        </div>
                      </div>

                      {/* Interior Style Badge */}
                      <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                          <Palette className="w-3.5 h-3.5 text-cyan-400" />
                          <span>인테리어 컨셉:</span>
                        </span>
                        <span className="font-bold text-cyan-300 text-[11px] truncate max-w-[150px]">
                          {deco?.atmosphere || '모던 럭셔리 인테리어'}
                        </span>
                      </div>

                      {/* Dining Table with Delivered Fast Foods */}
                      {delivered.length > 0 && (
                        <div className="p-3 bg-gradient-to-br from-amber-950/40 to-slate-950 rounded-2xl border border-amber-500/30 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-black text-amber-300 flex items-center gap-1.5">
                              <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
                              <span>식탁 위 배달음식 ({delivered.length}개)</span>
                            </span>
                            <span className="text-[10px] text-amber-400 font-mono">신선 배달완료</span>
                          </div>
                          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                            {delivered.map((food) => (
                              <div
                                key={food.id}
                                className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-base">
                                    {food.brand === '다이소'
                                      ? '🛍️'
                                      : food.brand === '스타벅스'
                                      ? '☕'
                                      : food.brand === '버거킹'
                                      ? '🍔'
                                      : '🍟'}
                                  </span>
                                  <div>
                                    <span className="font-bold text-white block text-[11px]">{food.name || food.itemName}</span>
                                    <span className="text-[10px] text-slate-400 font-mono">
                                      {food.brand} · {food.price.toLocaleString()}원
                                    </span>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const res = eatDeliveredFood(house.id, food.id);
                                    if (res.success) onSuccessNotice(res.message);
                                  }}
                                  className={`px-2 py-1 rounded-lg font-black text-[11px] shadow min-h-[30px] ${
                                    food.brand === '다이소'
                                      ? 'bg-[#e60012] hover:bg-red-500 text-white'
                                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                                  }`}
                                >
                                  {food.brand === '다이소' ? '배치·사용 📦' : '맛있게 식사 😋'}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="p-3 bg-slate-950 rounded-2xl flex items-center justify-between text-xs">
                        <span className="text-slate-400">현재 평가 시세</span>
                        <span className="text-amber-300 font-black font-mono">
                          {(finalPrice / 100000000).toFixed(2)}억원
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleOpenDecorate(house)}
                        className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/20 min-h-[40px] transition-all"
                      >
                        <Paintbrush className="w-3.5 h-3.5" />
                        <span>내 집 꾸미기 (인테리어)</span>
                      </button>

                      {/* Food, Cafe & Daiso Delivery: Burger King, McDonald's, Starbucks & Daiso */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFoodBrand('버거킹');
                            setSelectedFoodCategory('전체');
                            setDeliveryHouse(house);
                          }}
                          className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] flex items-center justify-center gap-1 shadow-md shadow-amber-500/20 min-h-[42px] transition-all"
                          title="버거킹 메뉴 내 집으로 배달 시키기"
                        >
                          <img
                            src={BURGER_KING_LOGO_PATH}
                            alt="버거킹"
                            className="w-4 h-4 object-contain shrink-0 drop-shadow"
                          />
                          <span>버거킹 배달</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFoodBrand('맥도날드');
                            setSelectedFoodCategory('전체');
                            setDeliveryHouse(house);
                          }}
                          className="py-2.5 px-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-[11px] flex items-center justify-center gap-1 shadow-md shadow-red-600/20 min-h-[42px] transition-all"
                          title="맥도날드 메뉴 내 집으로 배달 시키기"
                        >
                          <img
                            src={MCDONALD_LOGO_PATH}
                            alt="맥도날드"
                            className="w-4 h-4 object-contain shrink-0 drop-shadow"
                          />
                          <span>맥도날드 배달</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFoodBrand('스타벅스');
                            setSelectedFoodCategory('전체');
                            setDeliveryHouse(house);
                          }}
                          className="py-2.5 px-2 rounded-xl bg-[#00704A] hover:bg-[#008257] text-white font-black text-[11px] flex items-center justify-center gap-1 shadow-md shadow-emerald-900/30 min-h-[42px] transition-all"
                          title="스타벅스 커피 & 디저트 내 집으로 배달 시키기"
                        >
                          <img
                            src={STARBUCKS_LOGO_PATH}
                            alt="스타벅스"
                            className="w-4 h-4 object-contain shrink-0 rounded-full bg-white p-0.5 drop-shadow"
                          />
                          <span>스타벅스 배달</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFoodBrand('다이소');
                            setSelectedFoodCategory('전체');
                            setDeliveryHouse(house);
                          }}
                          className="py-2.5 px-2 rounded-xl bg-[#e60012] hover:bg-red-500 text-white font-black text-[11px] flex items-center justify-center gap-1 shadow-md shadow-red-600/30 min-h-[42px] transition-all"
                          title="다이소 생활용품 내 집으로 배달 시키기"
                        >
                          <img
                            src={DAISO_LOGO_PATH}
                            alt="다이소"
                            referrerPolicy="no-referrer"
                            className="w-4 h-4 object-contain shrink-0 rounded bg-white/10 drop-shadow"
                          />
                          <span>다이소 배달</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleDriveToHome(house)}
                          className="flex-1 py-2.5 px-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 min-h-[40px] whitespace-nowrap"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>내 집 출발</span>
                        </button>
                        {isRoyalDefaultHouseGranted(house, currentUser) || isHouseUnsellableRoyalGrant(house, currentUser) ? (
                          <>
                            {onGoToMyHome && (
                              <button
                                type="button"
                                onClick={onGoToMyHome}
                                className="px-2.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs min-h-[40px] flex items-center gap-1 whitespace-nowrap"
                              >
                                <Crown className="w-3.5 h-3.5" />
                                <span>궁전 입장</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled
                              title="황족·황제 계급에게 기본 하사된 궁전은 매각할 수 없습니다"
                              className="px-2.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 font-bold text-[11px] min-h-[40px] flex items-center gap-1 cursor-not-allowed whitespace-nowrap"
                            >
                              <Lock className="w-3 h-3" />
                              <span>매각 불가</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSell(house)}
                            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-rose-300 font-bold text-xs min-h-[40px]"
                          >
                            매각
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTvHouse(house)}
                        className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Tv className="w-3.5 h-3.5 text-cyan-400" />
                        <span>거실 TV 시청 (👑 황실정부방송 · 🇰🇷 한국언론)</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* --- Interior Decorating Studio Modal --- */}
      {decoratingHouse && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-indigo-500/50 rounded-3xl max-w-3xl w-full p-6 space-y-6 shadow-2xl animate-in zoom-in-95 my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600/30 text-indigo-400 border border-indigo-500/40 flex items-center justify-center">
                  <Paintbrush className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <span>🏡 내 집 인테리어 스튜디오</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 font-normal">
                      {decoratingHouse.name}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    벽지, 바닥재, 명품 가구, 조명, 스마트 가전을 취향에 맞게 꾸며보세요!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDecoratingHouse(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400">인기 인테리어 테마 프리셋:</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyPreset('korean_palace')}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-red-950 to-amber-950 border border-amber-400/60 text-amber-300 hover:border-amber-300 text-xs font-bold text-left space-y-1"
                >
                  <div className="text-sm">🏯 한국 전통 궁궐</div>
                  <div className="text-[10px] text-amber-200/80">단청 &amp; 대청마루</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('royal')}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-amber-950 to-slate-900 border border-amber-500/40 text-amber-300 hover:border-amber-400 text-xs font-bold text-left space-y-1"
                >
                  <div className="text-sm">👑 황실 궁궐</div>
                  <div className="text-[10px] text-slate-400">골드실크 &amp; 대리석</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('penthouse')}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-slate-950 to-indigo-950 border border-indigo-500/40 text-indigo-300 hover:border-indigo-400 text-xs font-bold text-left space-y-1"
                >
                  <div className="text-sm">🏙️ 펜트하우스</div>
                  <div className="text-[10px] text-slate-400">다크마블 &amp; 리클라이너</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('supercar')}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-slate-950 to-cyan-950 border border-cyan-500/40 text-cyan-300 hover:border-cyan-400 text-xs font-bold text-left space-y-1"
                >
                  <div className="text-sm">🏎️ 슈퍼카 라운지</div>
                  <div className="text-[10px] text-slate-400">사이버네온 &amp; 전시대</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('natural')}
                  className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-950 to-slate-900 border border-emerald-500/40 text-emerald-300 hover:border-emerald-400 text-xs font-bold text-left space-y-1"
                >
                  <div className="text-sm">🌿 내추럴 힐링</div>
                  <div className="text-[10px] text-slate-400">크림베이지 &amp; 오크목</div>
                </button>
              </div>
            </div>

            {/* Live Visual 2D Room Simulator Canvas */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-indigo-500/30 p-6 flex flex-col justify-between min-h-[240px] bg-slate-950">
              <img
                src={
                  decoWallpaper === 'korean_palace_dancheong'
                    ? roomBgKoreanPalace
                    : decoWallpaper === 'royal_gold_silk'
                    ? roomBgRoyal
                    : decoWallpaper === 'dark_marble_luxury'
                    ? roomBgPenthouse
                    : decoWallpaper === 'cyber_neon'
                    ? roomBgSupercar
                    : roomBgDefault
                }
                alt="내 집 방 인테리어 미리보기 배경"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/75 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur border border-white/20">
                  {decoAtmosphere}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-400/90 text-slate-950 font-black">
                  조명:{' '}
                  {decoLighting === 'hanji_cheongsachorong'
                    ? '청사초롱 한지등 🏮'
                    : decoLighting === 'crystal_chandelier'
                    ? '샹들리에 ✨'
                    : decoLighting === 'aurora_rgb'
                    ? '오로라 RGB 🌈'
                    : '웜 앰비언트 💡'}
                </span>
              </div>

              {/* Room Elements Display */}
              <div className="relative z-10 grid grid-cols-3 gap-4 items-center text-center my-4">
                <div className="p-3 rounded-xl bg-black/55 backdrop-blur border border-white/15 space-y-1">
                  <Sofa className="w-8 h-8 mx-auto text-indigo-300" />
                  <span className="text-[11px] text-white font-bold block">
                    {decoFurniture === 'royal_eojwa_throne'
                      ? '용상(어좌) & 나전칠기 소반'
                      : decoFurniture === 'royal_king_bed'
                      ? '황제 킹사이즈 침대'
                      : decoFurniture === 'luxury_leather_sofa'
                      ? '천연가죽 리클라이너'
                      : '미니멀 소파'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTvHouse(decoratingHouse)}
                  className="p-3 rounded-xl bg-black/55 hover:bg-black/75 backdrop-blur border border-amber-400/40 space-y-1 transition-colors"
                >
                  <Tv className="w-8 h-8 mx-auto text-cyan-300" />
                  <span className="text-[11px] text-white font-bold block">
                    {decoWallpaper === 'korean_palace_dancheong' ? '자개 스마트 병풍 4K' : '100인치 4K OLED TV'}
                  </span>
                  <span className="text-[9px] text-amber-300 font-bold block">
                    클릭해 황실정부방송·한국언론 시청
                  </span>
                </button>
                <div className="p-3 rounded-xl bg-black/55 backdrop-blur border border-white/15 space-y-1">
                  <UtensilsCrossed className="w-8 h-8 mx-auto text-amber-300" />
                  <span className="text-[11px] text-white font-bold block">
                    {decoFlooring === 'korean_daechungmaru'
                      ? '전통 흑단 대청마루'
                      : decoFlooring === 'bianco_marble'
                      ? '이탈리아 비앙코 대리석'
                      : decoFlooring === 'herringbone_teak'
                      ? '헤링본 티크 원목'
                      : '오크 원목 플로어'}
                  </span>
                </div>
              </div>

              <div className="relative z-10 text-[11px] text-slate-200 text-center bg-black/60 py-1.5 px-3 rounded-xl backdrop-blur border border-white/10">
                소장 가전 및 장식: {decoAccentItems.join(', ') || '기본 세팅'}
              </div>
            </div>

            {/* Custom Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">벽지 / 궁궐 내장 스타일:</label>
                <select
                  value={decoWallpaper}
                  onChange={(e) => setDecoWallpaper(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="korean_palace_dancheong">🏯 한국 전통 궁궐 단청 &amp; 일월오봉도</option>
                  <option value="modern_cream">모던 크림 베이지 실크</option>
                  <option value="dark_marble_luxury">다크 마블 럭셔리 스톤</option>
                  <option value="royal_gold_silk">대발해 황실 골드 자수 실크</option>
                  <option value="cyber_neon">사이버펑크 네온 인더스트리얼</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">바닥재 마감:</label>
                <select
                  value={decoFlooring}
                  onChange={(e) => setDecoFlooring(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="korean_daechungmaru">전통 소나무 흑단 대청마루 (온돌)</option>
                  <option value="oak_wood">최고급 오크 내추럴 원목 마루</option>
                  <option value="bianco_marble">이탈리아 최고급 비앙코 카라라 대리석</option>
                  <option value="herringbone_teak">헤링본 패턴 티크 프리미엄 우드</option>
                  <option value="rustic_slate">러스틱 다크 슬레이트 타일</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">메인 가구:</label>
                <select
                  value={decoFurniture}
                  onChange={(e) => setDecoFurniture(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="royal_eojwa_throne">용상(어좌) &amp; 나전칠기 소반 좌식 세트</option>
                  <option value="luxury_leather_sofa">최고급 천연가죽 모션 리클라이너 소파</option>
                  <option value="royal_king_bed">황제 킹사이즈 로열 헤븐 침대</option>
                  <option value="marble_dining_table">이탈리아 천연 대리석 8인용 다이닝 테이블</option>
                  <option value="minimal_wood_sofa">스칸디나비아 미니멀 원목 소파</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">조명 분위기:</label>
                <select
                  value={decoLighting}
                  onChange={(e) => setDecoLighting(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="hanji_cheongsachorong">전통 청사초롱 &amp; 한지 등불 은은등</option>
                  <option value="warm_ambient">3000K 은은한 웜 앰비언트 간접등</option>
                  <option value="crystal_chandelier">오스트리아 크리스탈 샹들리에</option>
                  <option value="aurora_rgb">오로라 스마트 컬러 RGB 스트립</option>
                  <option value="line_minimal">모던 미니멀 라인 조명</option>
                </select>
              </div>
            </div>

            {/* Atmosphere Name input */}
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-300">우리 집 인테리어 명칭 지정:</label>
              <input
                type="text"
                value={decoAtmosphere}
                onChange={(e) => setDecoAtmosphere(e.target.value)}
                placeholder="예: 킨텍스 뷰 최고급 황실 펜트하우스"
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold"
              />
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setDecoratingHouse(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs min-h-[42px]"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSaveDecoration}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-black text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 min-h-[42px]"
              >
                <Check className="w-4 h-4" />
                <span>인테리어 저장 및 집 적용 완료</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Home Food & Cafe Delivery Modal (버거킹 & 맥도날드 & 스타벅스) --- */}
      {deliveryHouse && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl animate-in zoom-in-95 my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <span>🛵 맛있는 홈 딜리버리 주문</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 font-normal">
                      배달지: {deliveryHouse.name}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    버거킹, 맥도날드, 스타벅스의 인기 메뉴를 내 집 식탁으로 바로 주문하세요!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeliveryHouse(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Toggle Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setSelectedFoodBrand('버거킹');
                  setSelectedFoodCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedFoodBrand === '버거킹'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BURGER_KING_LOGO_PATH}
                  alt="버거킹"
                  className="h-6 w-auto object-contain shrink-0"
                />
                <span className="text-xs sm:text-sm truncate">버거킹</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedFoodBrand('맥도날드');
                  setSelectedFoodCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedFoodBrand === '맥도날드'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MCDONALD_LOGO_PATH}
                  alt="맥도날드"
                  className="h-6 w-auto object-contain shrink-0"
                />
                <span className="text-xs sm:text-sm truncate">맥도날드</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedFoodBrand('스타벅스');
                  setSelectedFoodCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedFoodBrand === '스타벅스'
                    ? 'bg-[#00704A] text-white shadow-lg shadow-emerald-900/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={STARBUCKS_LOGO_PATH}
                  alt="스타벅스"
                  className="h-6 w-6 object-contain rounded-full bg-white p-0.5 shrink-0"
                />
                <span className="text-xs sm:text-sm truncate">스타벅스</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedFoodBrand('다이소');
                  setSelectedFoodCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedFoodBrand === '다이소'
                    ? 'bg-[#e60012] text-white shadow-lg shadow-red-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={DAISO_LOGO_PATH}
                  alt="다이소"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6 object-contain rounded shrink-0"
                />
                <span className="text-xs sm:text-sm truncate">다이소</span>
              </button>
            </div>

            {/* Category Filter Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === selectedFoodBrand).map((m) => m.category)))].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFoodCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                      selectedFoodCategory === cat
                        ? selectedFoodBrand === '스타벅스'
                          ? 'bg-[#00704A] text-white shadow'
                          : selectedFoodBrand === '다이소'
                          ? 'bg-[#e60012] text-white shadow'
                          : selectedFoodBrand === '맥도날드'
                          ? 'bg-red-600 text-white shadow'
                          : 'bg-amber-400 text-slate-950 shadow'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            {/* Rider Dispatch Animation Notice if Ordering */}
            {isOrderingRider && (
              <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center gap-3 animate-pulse">
                <Bike className="w-6 h-6 text-amber-400 animate-bounce" />
                <div>
                  <span className="text-xs font-black text-amber-300 block">
                    라이더가 배달 중입니다!
                  </span>
                  <span className="text-[11px] text-slate-300">
                    혼다 PCX 배달 스쿠터가 {deliveryHouse.name} 식탁으로 신속하게 이동 중...
                  </span>
                </div>
              </div>
            )}

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {FAST_FOOD_MENUS.filter(
                (m) =>
                  m.brand === selectedFoodBrand &&
                  (selectedFoodCategory === '전체' || m.category === selectedFoodCategory)
              ).map((menu) => (
                <div
                  key={menu.id}
                  className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{menu.icon}</span>
                      <div>
                        <span className="font-extrabold text-white text-xs block">
                          {menu.name}
                        </span>
                        <span className="text-[10px] text-amber-400 font-bold px-1.5 py-0.2 rounded bg-amber-950/60 inline-block mt-0.5">
                          {menu.tag || menu.category}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-black text-white text-xs whitespace-nowrap">
                      {menu.price.toLocaleString()}원
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {menu.description}
                  </p>

                  <button
                    type="button"
                    disabled={isOrderingRider}
                    onClick={() => handleOrderFood(menu.name, menu.price)}
                    className={`w-full py-2 px-3 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow min-h-[36px] disabled:opacity-50 ${
                      selectedFoodBrand === '스타벅스'
                        ? 'bg-[#00704A] hover:bg-[#008257] text-white'
                        : selectedFoodBrand === '다이소'
                        ? 'bg-[#e60012] hover:bg-red-500 text-white'
                        : selectedFoodBrand === '맥도날드'
                        ? 'bg-red-600 hover:bg-red-500 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}
                  >
                    <span>즉시 배달 주문</span>
                    <span className="text-[10px] font-mono">({menu.price.toLocaleString()}원)</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              * 주문 즉시 잔액에서 결제되며, {deliveryHouse.name} 식탁에 배달되어 바로 식사하실 수 있습니다.
            </div>
          </div>
        </div>
      )}

      <HouseTvModalLauncher
        house={activeTvHouse}
        onClose={() => setActiveTvHouse(null)}
        onSuccessNotice={onSuccessNotice}
        initialChannel="imperial"
      />
    </div>
  );
};
