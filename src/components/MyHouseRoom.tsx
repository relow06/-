import React, { useEffect, useState } from 'react';
import {
  useSimulationStore,
  BURGER_KING_LOGO_PATH,
  MCDONALD_LOGO_PATH,
  STARBUCKS_LOGO_PATH,
  DAISO_LOGO_PATH,
  FAST_FOOD_MENUS,
  isHouseOwnedOrGranted,
  isRoyalDefaultHouseGranted,
} from '../store/simulationStore';
import { HouseProperty } from '../types';
import { HouseTvDock, HouseTvModalLauncher } from './HouseTvDock';
import roomBgDefault from '../assets/images/room_bg_default_1794649470082.webp';
import roomBgRoyal from '../assets/images/room_bg_royal_1794649469765.webp';
import roomBgKoreanPalace from '../assets/images/korean_palace_interior_1794732504186.webp';
import roomBgPenthouse from '../assets/images/room_bg_penthouse_1794649471224.webp';
import roomBgSupercar from '../assets/images/room_bg_supercar_1794649471158.webp';
import {
  Home,
  Sofa,
  UtensilsCrossed,
  Paintbrush,
  Navigation,
  Crown,
  Utensils,
  X,
  Bike,
  Lightbulb,
  ArrowRight,
  Eye,
  EyeOff,
  Tv,
} from 'lucide-react';

interface MyHouseRoomProps {
  onSuccessNotice: (msg: string) => void;
  onGoToDriveWithDestination?: (dest: { lat: number; lng: number; displayName: string }) => void;
  onGoToRealEstate: () => void;
  onOpenEmperorLife?: () => void;
  onOpenRoyalLife?: () => void;
  onOpenCommonerLife?: () => void;
}

export const MyHouseRoom: React.FC<MyHouseRoomProps> = ({
  onSuccessNotice,
  onGoToDriveWithDestination,
  onGoToRealEstate,
  onOpenEmperorLife,
  onOpenRoyalLife,
  onOpenCommonerLife,
}) => {
  const {
    currentUser,
    isDeveloper,
    houses,
    getEffectiveHousePrice,
    updateHouseDecoration,
    orderFastFoodToHouse,
    eatDeliveredFood,
    theme,
  } = useSimulationStore();


  const isDarkUi = theme === 'dark';
  const myHouses = houses.filter((h) => isHouseOwnedOrGranted(h, currentUser));
  const otherHouses = houses.filter((h) => !isHouseOwnedOrGranted(h, currentUser));

  // Selected House (my houses first, or visiting any other house!)
  const [selectedHouseId, setSelectedHouseId] = useState<string>(
    myHouses[0]?.id || houses[0]?.id || ''
  );

  useEffect(() => {
    const ownedFirst = houses.find((h) => isHouseOwnedOrGranted(h, currentUser));
    setSelectedHouseId(ownedFirst?.id || houses[0]?.id || '');
  }, [currentUser.id]);

  const currentHouse: HouseProperty | undefined =
    houses.find((h) => h.id === selectedHouseId) || myHouses[0] || houses[0];
  const isVisitingOtherHouse = Boolean(
    currentHouse && !isHouseOwnedOrGranted(currentHouse, currentUser)
  );

  // Room interactive states
  const [guestTvHouse, setGuestTvHouse] = useState<HouseProperty | null>(null);
  const [isLightOn, setIsLightOn] = useState(true);
  const [windowTime, setWindowTime] = useState<'day' | 'sunset' | 'night'>('sunset');
  const [showRoomHud, setShowRoomHud] = useState(true);
  const [showPalaceExterior, setShowPalaceExterior] = useState(false);

  // Fast food, Starbucks & Daiso delivery modal
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<'버거킹' | '맥도날드' | '스타벅스' | '다이소'>('버거킹');
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<string>('전체');
  const [isOrderingRider, setIsOrderingRider] = useState(false);

  // Decorate / Remodel Modal
  const [remodelModalOpen, setRemodelModalOpen] = useState(false);
  const [editWallpaper, setEditWallpaper] = useState(currentHouse?.decoration?.wallpaper || 'modern_cream');
  const [editFlooring, setEditFlooring] = useState(currentHouse?.decoration?.flooring || 'oak_wood');
  const [editFurniture, setEditFurniture] = useState(currentHouse?.decoration?.furniture || 'luxury_leather_sofa');
  const [editLighting, setEditLighting] = useState(currentHouse?.decoration?.lighting || 'warm_ambient');
  const [editAtmosphere, setEditAtmosphere] = useState(currentHouse?.decoration?.atmosphere || '🏡 내 집 기본 모던 럭셔리 거실');

  // When switching houses, sync remodel states
  const handleSelectHouse = (houseId: string) => {
    setSelectedHouseId(houseId);
    const target = houses.find((h) => h.id === houseId);
    if (target?.decoration) {
      setEditWallpaper(target.decoration.wallpaper || 'modern_cream');
      setEditFlooring(target.decoration.flooring || 'oak_wood');
      setEditFurniture(target.decoration.furniture || 'luxury_leather_sofa');
      setEditLighting(target.decoration.lighting || 'warm_ambient');
      setEditAtmosphere(target.decoration.atmosphere || '🏡 내 집 기본 모던 럭셔리 거실');
    }
  };

  // Open Remodel Modal
  const handleOpenRemodel = () => {
    if (!currentHouse) return;
    const d = currentHouse.decoration;
    if (d) {
      setEditWallpaper(d.wallpaper || 'modern_cream');
      setEditFlooring(d.flooring || 'oak_wood');
      setEditFurniture(d.furniture || 'luxury_leather_sofa');
      setEditLighting(d.lighting || 'warm_ambient');
      setEditAtmosphere(d.atmosphere || '🏡 내 집 기본 모던 럭셔리 거실');
    }
    setRemodelModalOpen(true);
  };

  // Apply Theme Preset
  const handleApplyPreset = (preset: 'korean_palace' | 'royal' | 'penthouse' | 'supercar' | 'natural') => {
    if (preset === 'korean_palace') {
      setEditWallpaper('korean_palace_dancheong');
      setEditFlooring('korean_daechungmaru');
      setEditFurniture('royal_eojwa_throne');
      setEditLighting('hanji_cheongsachorong');
      setEditAtmosphere('🏯 행주궁 한국식 전통 황실 어전 (단청 · 일월오봉도)');
    } else if (preset === 'royal') {
      setEditWallpaper('royal_gold_silk');
      setEditFlooring('bianco_marble');
      setEditFurniture('royal_king_bed');
      setEditLighting('crystal_chandelier');
      setEditAtmosphere('👑 대발해제국 황실 궁궐 스타일');
    } else if (preset === 'penthouse') {
      setEditWallpaper('dark_marble_luxury');
      setEditFlooring('herringbone_teak');
      setEditFurniture('luxury_leather_sofa');
      setEditLighting('warm_ambient');
      setEditAtmosphere('🏙️ 일산 호수공원 뷰 펜트하우스');
    } else if (preset === 'supercar') {
      setEditWallpaper('cyber_neon');
      setEditFlooring('rustic_slate');
      setEditFurniture('marble_dining_table');
      setEditLighting('aurora_rgb');
      setEditAtmosphere('🏎️ 모터스포츠 슈퍼카 라운지');
    } else {
      setEditWallpaper('modern_cream');
      setEditFlooring('oak_wood');
      setEditFurniture('minimal_wood_sofa');
      setEditLighting('warm_ambient');
      setEditAtmosphere('🌿 내추럴 힐링 우드 하우스');
    }
  };

  // Save Remodel
  const handleSaveRemodel = () => {
    if (!currentHouse) return;
    const res = updateHouseDecoration(currentHouse.id, {
      wallpaper: editWallpaper,
      flooring: editFlooring,
      furniture: editFurniture,
      lighting: editLighting,
      atmosphere: editAtmosphere,
    });
    if (res.success) {
      onSuccessNotice(`[${currentHouse.name}] 방 인테리어가 성공적으로 변경되었습니다!`);
      setRemodelModalOpen(false);
    }
  };

  // Order Fast Food
  const handleOrderFood = (itemName: string, price: number) => {
    if (!currentHouse) return;
    setIsOrderingRider(true);
    setTimeout(() => {
      const res = orderFastFoodToHouse(currentHouse.id, selectedBrand, itemName, price);
      setIsOrderingRider(false);
      setDeliveryModalOpen(false);
      if (res.success) {
        onSuccessNotice(res.message);
      } else {
        onSuccessNotice(res.message);
      }
    }, 900);
  };

  // Depart Drive from Home
  const handleDriveFromHome = () => {
    if (!currentHouse || !onGoToDriveWithDestination) return;
    onGoToDriveWithDestination({
      lat: currentHouse.lat,
      lng: currentHouse.lng,
      displayName: `${currentHouse.name} (내 집 출발)`,
    });
  };

  // Empty State if user has not bought a house yet (still allows visiting any house TV!)
  if (myHouses.length === 0 && !currentHouse) {
    return (
      <div className={`max-w-4xl mx-auto px-4 py-12 text-center space-y-6 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
        <div className="p-10 rounded-3xl bg-slate-900 border-2 border-indigo-500/40 shadow-2xl space-y-5">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-indigo-600 to-amber-500 text-white flex items-center justify-center shadow-xl">
            <Home className="w-10 h-10 animate-pulse" />
          </div>
          <div>
            <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
              대발해제국 부동산 주거지 시스템
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              아직 소유하신 &quot;내 집&quot;이 없습니다
            </h2>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoToRealEstate}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 font-black text-sm flex items-center gap-2 shadow-xl shadow-amber-500/30 hover:scale-105 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>발해제국 부동산 거래소에서 집 구매하기 🏠</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active House Data (owned house OR visited other house)
  const activeHouse = currentHouse || myHouses[0] || houses[0];
  const isHaengjugung = activeHouse.id === 'house-deogyang-haengjugung' || activeHouse.houseType === '궁전';
  const deco = activeHouse.decoration || {
    wallpaper: isHaengjugung ? 'korean_palace_dancheong' : 'modern_cream',
    flooring: isHaengjugung ? 'korean_daechungmaru' : 'oak_wood',
    furniture: isHaengjugung ? 'royal_eojwa_throne' : 'luxury_leather_sofa',
    lighting: isHaengjugung ? 'hanji_cheongsachorong' : 'warm_ambient',
    atmosphere: isHaengjugung
      ? '🏯 행주궁 한국식 전통 황실 어전 (단청 · 일월오봉도)'
      : '🏡 내 집 기본 모던 럭셔리 거실',
    deliveredFoods: [],
  };
  const isKoreanPalaceView =
    deco.wallpaper === 'korean_palace_dancheong' ||
    (isHaengjugung && !deco.wallpaper);
  const deliveredFoods = deco.deliveredFoods || [];
  const finalPrice = getEffectiveHousePrice(activeHouse);

  // Drawn room background image mapping (traditional Korean palace + themed rooms)
  const roomBackgroundImages: Record<string, string> = {
    korean_palace_dancheong: roomBgKoreanPalace,
    modern_cream: roomBgDefault,
    royal_gold_silk: roomBgRoyal,
    dark_marble_luxury: roomBgPenthouse,
    cyber_neon: roomBgSupercar,
  };
  const activeRoomBg =
    showPalaceExterior && activeHouse.imageUrl
      ? activeHouse.imageUrl
      : roomBackgroundImages[deco.wallpaper || (isHaengjugung ? 'korean_palace_dancheong' : 'modern_cream')] ||
        (isHaengjugung ? roomBgKoreanPalace : roomBgDefault);

  // Background styling mapping
  const wallpaperClasses: Record<string, string> = {
    korean_palace_dancheong: 'border-amber-500/80 ring-1 ring-red-700/50',
    royal_gold_silk: 'border-amber-500/60',
    dark_marble_luxury: 'border-slate-600/60',
    modern_cream: 'border-amber-400/50',
    cyber_neon: 'border-cyan-400/60',
  };

  const floorClasses: Record<string, string> = {
    korean_daechungmaru: 'bg-[#1c100a]/88 text-amber-50 backdrop-blur-md border-amber-500/40',
    bianco_marble: 'bg-slate-950/80 text-white backdrop-blur-md',
    herringbone_teak: 'bg-amber-950/80 text-amber-50 backdrop-blur-md',
    oak_wood: 'bg-stone-950/80 text-amber-50 backdrop-blur-md',
    rustic_slate: 'bg-slate-950/85 text-slate-100 backdrop-blur-md',
  };

  return (
    <div className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
      {/* 1. Header & House Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-amber-400" />
              <span>대발해제국 황실 공인 프라이빗 하우스</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
              보유 주택 {myHouses.length}채
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
              {activeHouse.district === '일산구' ? '👑 수도 일산구' : '🛡️ 덕양구'}
            </span>
            {isRoyalDefaultHouseGranted(activeHouse, currentUser) && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black shadow">
                👑 황족·황제 기본 하사 궁전
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2">
            <span>내 집 방 (인테리어 & 딜리버리 룸)</span>
            <span className="text-xs px-2 py-1 rounded-xl bg-amber-500 text-slate-950 font-black">
              {activeHouse.name}
            </span>
          </h1>
        </div>

        {/* Multi-House Selector + Visit Any Other House TV Switcher */}
        <div className="flex items-center gap-2 flex-wrap">
          {houses.length > 1 && (
            <div className="flex items-center gap-1.5 bg-slate-900 rounded-2xl border border-slate-800 px-2.5 py-1">
              <span className="text-[10px] font-bold text-slate-400 shrink-0">
                {myHouses.length > 0 ? '내 집/다른 집 선택:' : '집 방문 TV 체험:'}
              </span>
              <select
                value={activeHouse.id}
                onChange={(e) => handleSelectHouse(e.target.value)}
                className="bg-transparent text-xs font-black text-amber-300 focus:outline-none py-1 max-w-[200px]"
              >
                {myHouses.length > 0 && (
                  <optgroup label="🏠 내가 보유한 집">
                    {myHouses.map((h) => (
                      <option key={h.id} value={h.id} className="bg-slate-900 text-white">
                        👑 {h.name}
                      </option>
                    ))}
                  </optgroup>
                )}
                {otherHouses.length > 0 && (
                  <optgroup label="🏘️ 다른 집 거실 방문 (TV 시청)">
                    {otherHouses.map((h) => (
                      <option key={h.id} value={h.id} className="bg-slate-900 text-slate-200">
                        📺 {h.name} ({h.ownerNickname})
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={() => setGuestTvHouse(activeHouse)}
            className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md min-h-[40px]"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>황실정부방송 · 한국언론 TV 크게보기</span>
          </button>

          {onOpenEmperorLife && (isDeveloper || currentUser.socialRank === '황제') && (
            <button
              type="button"
              onClick={onOpenEmperorLife}
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1.5 transition-colors min-h-[40px]"
            >
              <Crown className="w-3.5 h-3.5" />
              <span>황제 생활·집무</span>
            </button>
          )}

          {onOpenRoyalLife && (isHaengjugung || isDeveloper || currentUser.socialRank === '황족' || currentUser.socialRank === '황제') && (
            <button
              type="button"
              onClick={onOpenRoyalLife}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-amber-400/50 text-amber-300 font-black text-xs flex items-center gap-1.5 transition-colors min-h-[40px]"
            >
              <Crown className="w-3.5 h-3.5" />
              <span>황족 인생 시뮬레이션</span>
            </button>
          )}

          {onOpenCommonerLife && (
            <button
              type="button"
              onClick={onOpenCommonerLife}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-black text-xs flex items-center gap-1.5 transition-colors min-h-[40px]"
            >
              <span>🌾</span>
              <span>동양식 평민 인생</span>
            </button>
          )}

          {!isVisitingOtherHouse && (
            <button
              type="button"
              onClick={handleOpenRemodel}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all min-h-[40px]"
            >
              <Paintbrush className="w-3.5 h-3.5" />
              <span>방 인테리어 리모델링</span>
            </button>
          )}

          {/* Drive Out from Home */}
          <button
            type="button"
            onClick={handleDriveFromHome}
            className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all min-h-[40px]"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{isVisitingOtherHouse ? '이 집으로 주행 출발' : '내 차 타고 외출하기 (주행)'}</span>
          </button>
        </div>
      </div>

      {/* 2. Interactive Room Visualizer with Drawn Background (내 집 방 기본 배경 적용) */}
      <div
        className={`relative rounded-3xl border-2 overflow-hidden shadow-2xl transition-all duration-500 bg-slate-950 ${
          wallpaperClasses[deco.wallpaper || 'modern_cream'] || wallpaperClasses.modern_cream
        }`}
      >
        {/* Drawn Room Illustration Background */}
        <img
          src={activeRoomBg}
          alt={`${activeHouse.name} 방 인테리어 배경`}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 select-none ${
            !isLightOn
              ? 'brightness-[0.35] contrast-110 saturate-75'
              : windowTime === 'day'
              ? 'brightness-105 saturate-105'
              : windowTime === 'night'
              ? 'brightness-[0.72] contrast-110 saturate-110'
              : 'brightness-95 saturate-110'
          }`}
        />

        {/* Room Lighting Ambient Glow Overlay */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            !isLightOn
              ? 'bg-slate-950/45'
              : deco.lighting === 'hanji_cheongsachorong'
              ? 'bg-gradient-to-b from-amber-500/12 via-rose-950/10 to-black/60'
              : deco.lighting === 'crystal_chandelier'
              ? 'bg-gradient-to-b from-amber-300/10 via-transparent to-black/65'
              : deco.lighting === 'aurora_rgb'
              ? 'bg-gradient-to-br from-purple-500/15 via-transparent to-cyan-950/70'
              : 'bg-gradient-to-b from-black/25 via-transparent to-black/70'
          }`}
        />

        {/* Traditional Dancheong Top Ribbon for Korean Palace */}
        {isKoreanPalaceView && (
          <div className="relative z-10 h-1.5 w-full bg-gradient-to-r from-emerald-700 via-red-700 to-amber-400 opacity-95" />
        )}

        {/* Room Top Bar Controls: Lighting & Window View & HUD Toggle */}
        <div className="relative z-10 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 backdrop-blur-md bg-black/50">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-black text-amber-300 drop-shadow">
              {deco.atmosphere || '🏡 내 집 기본 모던 럭셔리 거실'}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Window Time View Toggle */}
            <div className="flex items-center bg-black/60 rounded-xl p-0.5 border border-white/15 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setWindowTime('day')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  windowTime === 'day' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
                }`}
              >
                ☀️ 낮
              </button>
              <button
                type="button"
                onClick={() => setWindowTime('sunset')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  windowTime === 'sunset' ? 'bg-orange-500 text-white' : 'text-slate-300'
                }`}
              >
                🌅 노을
              </button>
              <button
                type="button"
                onClick={() => setWindowTime('night')}
                className={`px-2 py-1 rounded-lg transition-all ${
                  windowTime === 'night' ? 'bg-indigo-600 text-white' : 'text-slate-300'
                }`}
              >
                🌙 야경
              </button>
            </div>

            {/* Light Switch */}
            <button
              type="button"
              onClick={() => setIsLightOn(!isLightOn)}
              className={`p-1.5 px-2.5 rounded-xl text-xs font-bold flex items-center gap-1 border transition-all ${
                isLightOn
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-400/40'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
              title="방 조명 ON/OFF"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{isLightOn ? '조명 켜짐' : '소등'}</span>
            </button>

            {activeHouse.imageUrl && (
              <button
                type="button"
                onClick={() => setShowPalaceExterior(!showPalaceExterior)}
                className={`p-1.5 px-2.5 rounded-xl text-xs font-bold flex items-center gap-1 border transition-all ${
                  showPalaceExterior
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-black/60 hover:bg-black/80 text-amber-300 border-amber-500/40'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                <span>{showPalaceExterior ? '어전 실내 보기' : '행주궁 외관 전경'}</span>
              </button>
            )}

            {/* Toggle Room HUD vs Pure Background View */}
            <button
              type="button"
              onClick={() => setShowRoomHud(!showRoomHud)}
              className="p-1.5 px-2.5 rounded-xl text-xs font-bold flex items-center gap-1 border border-white/20 bg-black/60 hover:bg-black/80 text-white transition-all"
              title="방 배경 전체 감상 전환"
            >
              {showRoomHud ? <EyeOff className="w-3.5 h-3.5 text-cyan-300" /> : <Eye className="w-3.5 h-3.5 text-amber-300" />}
              <span>{showRoomHud ? '배경만 보기' : '가구/메뉴 보기'}</span>
            </button>
          </div>
        </div>

        {/* Room Main Stage: Open Center so Drawn Room Background Shines Clearly */}
        <div className="relative min-h-[460px] sm:min-h-[560px] p-4 sm:p-6 flex flex-col justify-between">
          {showRoomHud ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start relative z-10">
              {/* Left Compact Status Badge (Furniture & Flooring Info) */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                <div
                  className={`p-3.5 rounded-2xl backdrop-blur-md shadow-xl space-y-2 max-w-sm ${
                    isKoreanPalaceView
                      ? 'bg-[#1a0f0a]/75 border border-amber-400/50'
                      : 'bg-black/60 border border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        isKoreanPalaceView
                          ? 'bg-gradient-to-br from-amber-500/30 to-red-700/30 border border-amber-400/60 text-amber-300'
                          : 'bg-amber-500/20 border border-amber-400/40 text-amber-300'
                      }`}
                    >
                      {deco.furniture === 'royal_eojwa_throne' || deco.furniture === 'royal_king_bed' ? (
                        <Crown className="w-4 h-4 text-amber-400" />
                      ) : deco.furniture === 'luxury_leather_sofa' ? (
                        <Sofa className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <UtensilsCrossed className="w-4 h-4 text-indigo-400" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-black text-white block">
                        {deco.furniture === 'royal_eojwa_throne'
                          ? '👑 용상(어좌) & 일월오봉도 · 나전칠기 소반'
                          : deco.furniture === 'royal_king_bed'
                          ? '👑 황제 킹사이즈 로열 헤븐 침대'
                          : deco.furniture === 'luxury_leather_sofa'
                          ? '🛋️ 천연가죽 모션 리클라이너 거실'
                          : '🍽️ 이탈리아 천연 대리석 다이닝'}
                      </span>
                      <span className="text-[10px] text-amber-300 font-mono">
                        {isHaengjugung
                          ? '🏯 행주산성 정상부 · 창호지 한강 파노라마 뷰'
                          : activeHouse.district === '일산구'
                          ? '🏙️ 일산 호수공원 파노라마 뷰'
                          : '⛰️ 북한산 에코 파노라마 뷰'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-2 text-[10px] font-mono text-slate-300 pt-1 border-t border-white/10">
                    <span>
                      조명:{' '}
                      {deco.lighting === 'hanji_cheongsachorong'
                        ? '청사초롱 한지등 🏮'
                        : deco.lighting === 'crystal_chandelier'
                        ? '샹들리에 ✨'
                        : deco.lighting === 'aurora_rgb'
                        ? '오로라 RGB 🌈'
                        : '웜 앰비언트 💡'}
                    </span>
                    <span>·</span>
                    <span>
                      바닥:{' '}
                      {deco.flooring === 'korean_daechungmaru'
                        ? '전통 소나무 대청마루'
                        : deco.flooring === 'bianco_marble'
                        ? '비앙코 대리석'
                        : deco.flooring === 'herringbone_teak'
                        ? '헤링본 티크 원목'
                        : '프리미엄 원목'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Interactive Screen Dock (자개 스마트 병풍 in Korean Palace / 100-inch 4K OLED TV in ALL houses) */}
              <HouseTvDock
                key={activeHouse.id}
                houseName={activeHouse.name}
                isKoreanPalaceView={isKoreanPalaceView}
                initialChannel="imperial"
                onSuccessNotice={onSuccessNotice}
              />
            </div>
          ) : (
            <div />
          )}

          {/* Open Center Spacer showcasing the drawn living room illustration clearly */}
          <div className="flex-1 min-h-[180px] sm:min-h-[240px]" />

          {/* Bottom Section: Dining Table with Delivered Fast Foods */}
          <div
            className={`relative z-10 mt-auto -mx-4 -mb-4 sm:-mx-6 sm:-mb-6 p-4 sm:p-5 rounded-b-3xl border-t ${
              floorClasses[deco.flooring || (isHaengjugung ? 'korean_daechungmaru' : 'oak_wood')] ||
              floorClasses.oak_wood
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Dining Table with Foods */}
              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UtensilsCrossed className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-black text-white tracking-tight">
                      {isKoreanPalaceView
                        ? `🍱 어전 수라상 · 나전 소반 위 배달음식 (${deliveredFoods.length}개)`
                        : `🍽️ 내 집 다이닝 식탁 위 배달음식 (${deliveredFoods.length}개)`}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-amber-200 border border-white/10">
                    바닥:{' '}
                    {deco.flooring === 'korean_daechungmaru'
                      ? '전통 흑단 대청마루 (온돌)'
                      : deco.flooring === 'bianco_marble'
                      ? '이탈리아 비앙코 대리석'
                      : '프리미엄 원목 마루'}
                  </span>
                </div>

                {deliveredFoods.length > 0 ? (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
                    {deliveredFoods.map((food) => (
                      <div
                        key={food.id}
                        className="p-2.5 rounded-2xl bg-slate-950/90 text-white border border-slate-700 shadow-lg flex items-center gap-3 shrink-0"
                      >
                        <span className="text-2xl">
                          {food.brand === '다이소'
                            ? '🛍️'
                            : food.brand === '스타벅스'
                            ? '☕'
                            : food.brand === '버거킹'
                            ? '🍔'
                            : '🍟'}
                        </span>
                        <div>
                          <span className="text-xs font-black block text-amber-300">{food.name || food.itemName}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {food.brand} · {food.price.toLocaleString()}원
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = eatDeliveredFood(activeHouse.id, food.id);
                            if (res.success) onSuccessNotice(res.message);
                          }}
                          className={`px-2.5 py-1.5 rounded-xl font-black text-xs shadow min-h-[32px] transition-all ${
                            food.brand === '다이소'
                              ? 'bg-[#e60012] hover:bg-red-500 text-white'
                              : food.brand === '스타벅스'
                              ? 'bg-[#00704A] hover:bg-[#008257] text-white'
                              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                          }`}
                        >
                          {food.brand === '다이소'
                            ? '배치·사용 📦'
                            : food.brand === '스타벅스'
                            ? '커피 한잔 ☕'
                            : '맛있게 식사 😋'}
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-black/50 border border-dashed border-white/20 text-center text-xs text-slate-300">
                    현재 식탁·탁자 위에 배달된 물품이나 음식이 없습니다. 버거킹, 맥도날드, 스타벅스, 다이소를 주문해보세요!
                  </div>
                )}
              </div>

              {/* Fast Food & Starbucks Coffee Order Buttons Right in the Room */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('버거킹');
                    setSelectedMenuCategory('전체');
                    setDeliveryModalOpen(true);
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/30 transition-all min-h-[42px]"
                >
                  <img
                    src={BURGER_KING_LOGO_PATH}
                    alt="버거킹"
                    className="w-4 h-4 object-contain drop-shadow"
                  />
                  <span>버거킹 배달 🍔</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('맥도날드');
                    setSelectedMenuCategory('전체');
                    setDeliveryModalOpen(true);
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all min-h-[42px]"
                >
                  <img
                    src={MCDONALD_LOGO_PATH}
                    alt="맥도날드"
                    className="w-4 h-4 object-contain drop-shadow"
                  />
                  <span>맥도날드 배달 🍟</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('스타벅스');
                    setSelectedMenuCategory('전체');
                    setDeliveryModalOpen(true);
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#00704A] hover:bg-[#008257] text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-900/40 transition-all min-h-[42px]"
                >
                  <img
                    src={STARBUCKS_LOGO_PATH}
                    alt="스타벅스"
                    className="w-4 h-4 object-contain rounded-full bg-white p-0.5 drop-shadow"
                  />
                  <span>스타벅스 커피 배달 ☕</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrand('다이소');
                    setSelectedMenuCategory('전체');
                    setDeliveryModalOpen(true);
                  }}
                  className="px-3.5 py-2.5 rounded-2xl bg-[#e60012] hover:bg-red-500 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all min-h-[42px]"
                >
                  <img
                    src={DAISO_LOGO_PATH}
                    alt="다이소"
                    referrerPolicy="no-referrer"
                    className="w-4 h-4 object-contain rounded bg-white/10 drop-shadow"
                  />
                  <span>다이소 배달 🛍️</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. House Details & Real Estate Asset Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-bold">주소 및 행정구역</span>
          <p className="text-sm font-black text-white">{activeHouse.address}</p>
          <span className="text-[11px] text-amber-400 font-bold block">
            {activeHouse.district === '일산구' ? '👑 발해제국 수도 일산구 관할' : '🛡️ 발해제국 덕양구 관할'}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-bold">주택 규모 및 유형</span>
          <p className="text-sm font-black text-white">
            전용 {activeHouse.areaPyeong}평 ({Math.round(activeHouse.areaPyeong * 3.3)}㎡) · {activeHouse.houseType}
          </p>
          <span className="text-[11px] text-slate-400">
            소유자: <strong>{activeHouse.ownerNickname}</strong> ({currentUser.nickname})
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-bold">현재 공식 평가 시세</span>
          <p className="text-lg font-black text-amber-300 font-mono">
            {(finalPrice / 100000000).toFixed(2)}억원
          </p>
          <span className="text-[11px] text-emerald-400 font-bold">
            {isRoyalDefaultHouseGranted(activeHouse, currentUser)
              ? '👑 황족·황제 기본 하사 궁전 (영구 귀속 · 매각 불가)'
              : '황제 통합 부동산 지수 연동 완료'}
          </span>
        </div>
      </div>

      {/* --- Fast Food Delivery Modal --- */}
      {deliveryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl animate-in zoom-in-95 my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <span>🛵 [{activeHouse.name}] 식탁으로 배달 주문</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    주문 즉시 라이더가 출발하여 내 집 식탁 위에 정갈하게 배달됩니다.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDeliveryModalOpen(false)}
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
                  setSelectedBrand('버거킹');
                  setSelectedMenuCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedBrand === '버거킹'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BURGER_KING_LOGO_PATH}
                  alt="버거킹"
                  className="h-6 w-auto object-contain"
                />
                <span className="text-xs sm:text-sm truncate">버거킹</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('맥도날드');
                  setSelectedMenuCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedBrand === '맥도날드'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MCDONALD_LOGO_PATH}
                  alt="맥도날드"
                  className="h-6 w-auto object-contain"
                />
                <span className="text-xs sm:text-sm truncate">맥도날드</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('스타벅스');
                  setSelectedMenuCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedBrand === '스타벅스'
                    ? 'bg-[#00704A] text-white shadow-lg shadow-emerald-900/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={STARBUCKS_LOGO_PATH}
                  alt="스타벅스"
                  className="h-6 w-6 object-contain rounded-full bg-white p-0.5"
                />
                <span className="text-xs sm:text-sm truncate">스타벅스</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedBrand('다이소');
                  setSelectedMenuCategory('전체');
                }}
                className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-xs font-black transition-all min-h-[48px] ${
                  selectedBrand === '다이소'
                    ? 'bg-[#e60012] text-white shadow-lg shadow-red-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={DAISO_LOGO_PATH}
                  alt="다이소"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6 object-contain rounded"
                />
                <span className="text-xs sm:text-sm truncate">다이소</span>
              </button>
            </div>

            {/* Category Filter Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === selectedBrand).map((m) => m.category)))].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedMenuCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                      selectedMenuCategory === cat
                        ? selectedBrand === '스타벅스'
                          ? 'bg-[#00704A] text-white shadow'
                          : selectedBrand === '다이소'
                          ? 'bg-[#e60012] text-white shadow'
                          : selectedBrand === '맥도날드'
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
                    혼다 PCX 배달 스쿠터가 {activeHouse.name} 식탁으로 신속하게 이동 중...
                  </span>
                </div>
              </div>
            )}

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {FAST_FOOD_MENUS.filter(
                (m) =>
                  m.brand === selectedBrand &&
                  (selectedMenuCategory === '전체' || m.category === selectedMenuCategory)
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
                      selectedBrand === '스타벅스'
                        ? 'bg-[#00704A] hover:bg-[#008257] text-white'
                        : selectedBrand === '다이소'
                        ? 'bg-[#e60012] hover:bg-red-500 text-white'
                        : selectedBrand === '맥도날드'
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
              * 주문 즉시 잔액에서 결제되며, {activeHouse.name} 식탁에 배달되어 바로 식사하실 수 있습니다.
            </div>
          </div>
        </div>
      )}

      {/* --- Remodel Interior Customizer Modal --- */}
      {remodelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-indigo-500/50 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95 my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 flex items-center justify-center">
                  <Paintbrush className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">
                    [{activeHouse.name}] 인테리어 리모델링
                  </h3>
                  <p className="text-xs text-slate-400">
                    벽지, 바닥재, 가구, 조명을 취향에 맞게 자유롭게 조합하세요.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRemodelModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Presets */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300">추천 인테리어 테마 프리셋:</span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => handleApplyPreset('korean_palace')}
                  className="p-2.5 rounded-xl border border-amber-400/70 bg-gradient-to-br from-red-950/60 to-amber-950/50 text-amber-300 text-xs font-black hover:border-amber-300"
                >
                  🏯 한국 전통 궁궐
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('royal')}
                  className="p-2.5 rounded-xl border border-amber-500/50 bg-amber-950/40 text-amber-300 text-xs font-bold hover:bg-amber-900/40"
                >
                  👑 황실 궁궐
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('penthouse')}
                  className="p-2.5 rounded-xl border border-slate-600 bg-slate-800 text-slate-200 text-xs font-bold hover:bg-slate-700"
                >
                  🏙️ 펜트하우스
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('supercar')}
                  className="p-2.5 rounded-xl border border-cyan-500/50 bg-cyan-950/40 text-cyan-300 text-xs font-bold hover:bg-cyan-900/40"
                >
                  🏎️ 슈퍼카 라운지
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyPreset('natural')}
                  className="p-2.5 rounded-xl border border-emerald-500/50 bg-emerald-950/40 text-emerald-300 text-xs font-bold hover:bg-emerald-900/40"
                >
                  🌿 내추럴 힐링
                </button>
              </div>
            </div>

            {/* Select Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">벽지 / 궁궐 내장 스타일:</label>
                <select
                  value={editWallpaper}
                  onChange={(e) => setEditWallpaper(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="korean_palace_dancheong">🏯 한국 전통 궁궐 단청 &amp; 일월오봉도 (행주궁 기본)</option>
                  <option value="royal_gold_silk">대발해 황실 골드 자수 실크</option>
                  <option value="dark_marble_luxury">다크 마블 럭셔리 스톤</option>
                  <option value="modern_cream">모던 크림 베이지 실크</option>
                  <option value="cyber_neon">사이버펑크 네온 인더스트리얼</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">바닥재 마감:</label>
                <select
                  value={editFlooring}
                  onChange={(e) => setEditFlooring(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="korean_daechungmaru">전통 소나무 흑단 대청마루 (온돌)</option>
                  <option value="bianco_marble">이탈리아 최고급 비앙코 카라라 대리석</option>
                  <option value="herringbone_teak">헤링본 패턴 티크 프리미엄 우드</option>
                  <option value="oak_wood">최고급 오크 내추럴 원목 마루</option>
                  <option value="rustic_slate">러스틱 다크 슬레이트 타일</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">메인 가구:</label>
                <select
                  value={editFurniture}
                  onChange={(e) => setEditFurniture(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="royal_eojwa_throne">용상(어좌) &amp; 나전칠기 소반 좌식 세트</option>
                  <option value="royal_king_bed">황제 킹사이즈 로열 헤븐 침대</option>
                  <option value="luxury_leather_sofa">최고급 천연가죽 모션 리클라이너 소파</option>
                  <option value="marble_dining_table">이탈리아 천연 대리석 8인용 다이닝 테이블</option>
                  <option value="minimal_wood_sofa">스칸디나비아 미니멀 원목 소파</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">조명 분위기:</label>
                <select
                  value={editLighting}
                  onChange={(e) => setEditLighting(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                >
                  <option value="hanji_cheongsachorong">전통 청사초롱 &amp; 한지 등불 은은등</option>
                  <option value="crystal_chandelier">오스트리아 크리스탈 샹들리에</option>
                  <option value="warm_ambient">3000K 은은한 웜 앰비언트 간접등</option>
                  <option value="aurora_rgb">오로라 스마트 컬러 RGB 스트립</option>
                  <option value="line_minimal">모던 미니멀 라인 조명</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-300">인테리어 명칭:</label>
              <input
                type="text"
                value={editAtmosphere}
                onChange={(e) => setEditAtmosphere(e.target.value)}
                placeholder="예: 👑 대발해제국 황실 궁궐 스타일"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setRemodelModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSaveRemodel}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black text-xs shadow-lg"
              >
                인테리어 저장 적용
              </button>
            </div>
          </div>
        </div>
      )}

      <HouseTvModalLauncher
        house={guestTvHouse}
        onClose={() => setGuestTvHouse(null)}
        onSuccessNotice={onSuccessNotice}
        initialChannel="imperial"
      />
    </div>
  );
};
