import React, { useState } from 'react';
import {
  useSimulationStore,
  getCarImage,
  getBrandLogo,
  getVehiclePowertrain,
  getVehicleEfficiency,
  BALHAE_GAS_STATIONS,
  BALHAE_REPAIR_SHOPS,
} from '../store/simulationStore';
import { OwnedCar } from '../types';
import {
  Car,
  KeyRound,
  Tag,
  ArrowRight,
  Calendar,
  X,
  Store,
  Compass,
  Navigation,
  Fuel,
  BatteryCharging,
  Wrench,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

interface MyGarageProps {
  onSuccessNotice: (msg: string) => void;
  onGoToShowroom: () => void;
  onGoToMarket: () => void;
  onGoToDrive: () => void;
  onOpenIntercityBusModal?: () => void;
}

export const MyGarage: React.FC<MyGarageProps> = ({
  onSuccessNotice,
  onGoToShowroom,
  onGoToMarket,
  onGoToDrive,
  onOpenIntercityBusModal,
}) => {
  const {
    currentUser,
    isDeveloper,
    ownedCars,
    driveCar,
    listCarForSale,
    cancelListing,
    currentFuelLiters,
    fuelCapacityLiters,
    consumeFuel,
    refuel,
    currentBatteryKWh,
    batteryCapacityKWh,
    consumeBattery,
    rechargeEV,
    evStations,
    repairCar,
    triggerCarFault,
  } = useSimulationStore();

  const [listingModalCar, setListingModalCar] = useState<OwnedCar | null>(null);
  const [askingPriceInput, setAskingPriceInput] = useState<number>(20000000);
  const [listingDescription, setListingDescription] = useState('');
  const [drivingCarId, setDrivingCarId] = useState<string | null>(null);
  const [stationModalOpen, setStationModalOpen] = useState<boolean>(false);
  const [stationModalTab, setStationModalTab] = useState<'gas' | 'ev'>('gas');
  const [repairModalCarId, setRepairModalCarId] = useState<string | null>(null);
  const [selectedRepairShopId, setSelectedRepairShopId] = useState<string>(BALHAE_REPAIR_SHOPS[0].id);

  const myCars = ownedCars.filter((c) => c.ownerId === currentUser.id);
  const liveRepairCar = repairModalCarId ? myCars.find((c) => c.id === repairModalCarId) || null : null;

  const handleOpenListingModal = (car: OwnedCar) => {
    setListingModalCar(car);
    const suggested = Math.floor(car.purchasePrice * 0.9);
    setAskingPriceInput(suggested);
    setListingDescription(`무사고 실주행 ${car.mileageKm.toLocaleString()}km ${car.model} 급처합니다.`);
  };

  const handleSubmitListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listingModalCar) return;

    const res = listCarForSale(listingModalCar.id, askingPriceInput, listingDescription);
    if (!res.success) {
      onSuccessNotice(res.message ?? '중고 장터 등록에 실패했습니다.');
      return;
    }

    onSuccessNotice(
      `[${listingModalCar.plateNumber}] ${listingModalCar.model} 차량이 ${askingPriceInput.toLocaleString()}원에 중고 장터에 등록되었습니다!`
    );
    setListingModalCar(null);
  };

  const handleDrive = (car: OwnedCar) => {
    if (car.activeFault?.requiresStop) {
      onSuccessNotice(`🚨 [${car.model}] 중대 고장(${car.activeFault.title})으로 시운전할 수 없습니다! 먼저 정비소에서 수리해 주세요.`);
      setRepairModalCarId(car.id);
      return;
    }
    const distanceKm = 35;
    const powertrain = getVehiclePowertrain(car.model, car);
    const eff = getVehicleEfficiency(car.model, car);

    if (powertrain === 'EV') {
      const kwhNeeded = distanceKm / (eff.evKmPerKWh || 5.4);
      if (currentBatteryKWh <= 0.5) {
        onSuccessNotice('⚡ 배터리가 부족하여 시운전할 수 없습니다. [주유소/충전소 방문] 버튼을 눌러 충전해 주세요!');
        setStationModalTab('ev');
        setStationModalOpen(true);
        return;
      }
      const actualConsume = Math.min(currentBatteryKWh, kwhNeeded);
      consumeBattery(actualConsume);
      setDrivingCarId(car.id);
      driveCar(car.id, distanceKm);
      setTimeout(() => {
        setDrivingCarId(null);
        onSuccessNotice(
          `⚡ ${car.model} 시운전 완료! (+${distanceKm}km 주행 · 배터리 -${actualConsume.toFixed(1)}kWh 소모)`
        );
      }, 700);
      return;
    }

    if (powertrain === 'PHEV' && currentBatteryKWh > 0.5) {
      const kwhNeeded = distanceKm / (eff.evKmPerKWh || 5.0);
      const actualConsume = Math.min(currentBatteryKWh, kwhNeeded);
      consumeBattery(actualConsume);
      setDrivingCarId(car.id);
      driveCar(car.id, distanceKm);
      setTimeout(() => {
        setDrivingCarId(null);
        onSuccessNotice(
          `🔌 ${car.model} EV모드 시운전 완료! (+${distanceKm}km 주행 · 배터리 -${actualConsume.toFixed(1)}kWh 소모)`
        );
      }, 700);
      return;
    }

    const fuelNeeded = distanceKm / (eff.fuelKmPerL || 13.2);
    if (currentFuelLiters <= 0.3) {
      onSuccessNotice('⛽ 연료가 부족하여 시운전할 수 없습니다. [주유소/충전소 방문] 버튼을 눌러 주유해 주세요!');
      setStationModalTab('gas');
      setStationModalOpen(true);
      return;
    }
    const actualFuelConsume = Math.min(currentFuelLiters, fuelNeeded);
    consumeFuel(actualFuelConsume);
    setDrivingCarId(car.id);
    driveCar(car.id, distanceKm);
    setTimeout(() => {
      setDrivingCarId(null);
      onSuccessNotice(
        `⛽ ${car.model} 시운전 완료! (+${distanceKm}km 주행 · 연료 -${actualFuelConsume.toFixed(1)}L 소모)`
      );
    }, 700);
  };

  const handleCancelListing = (listingId: string, plateNumber: string) => {
    const res = cancelListing(listingId);
    if (res.success) {
      onSuccessNotice(`[${plateNumber}] 차량의 장터 판매 등록이 취소되어 차고로 복귀했습니다.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header & Stats Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold mb-1">
            <Car className="w-4 h-4" />
            <span>대발해제국 차량 등록소</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>{currentUser.nickname}님의 전용 차고</span>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                currentUser.socialRank === '황제'
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : currentUser.socialRank === '황족'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {currentUser.socialRank === '황제'
                ? '👑 황제'
                : currentUser.socialRank === '황족'
                ? '⚜️ 황족'
                : '🌾 평민'}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40">
              💼 직업: {currentUser.employedCompanyName ? `${currentUser.employedCompanyName} (${currentUser.employedPosition})` : currentUser.job || (currentUser.role === 'developer' ? '황제' : '평민(무직업)')}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            대발해제국 공식 출고 차량(현대 아반떼·쏘나타·그랜저·투싼·싼타페·팰리세이드·스타리아·캐스퍼·쏘나타 택시·유니버스 시외버스·아이오닉5·아이오닉6·아이오닉9, 스카니아 투어링·볼보 9700·만 라이온스 코치 시외버스, EM오토 NO.0·NO.1·NO.2·NO.3, 기아 모닝·셀토스·EV4·PV5, BYD 아토 3·돌핀·씨라이언06·씰·씨라이언 7, 지커 7X·007GT, MG ZS EV, 위안청 쎄아, 르노 그랑 콜레오스·필랑트·아르카나, 쉐보레 트랙스·트레일블레이저, 뷰익, 포드, 폭스바겐 아틀라스·골프·ID.4·ID.5, 토요타 캠리·크라운·프리우스·라브4·시에나·알파드·타코마, 렉서스 ES·RX·LX, 혼다 PCX·어코드·CR-V·파일럿, GMC 아카디아·시에라·캐니언·허머EV, 캐딜락 에스컬레이드, 테슬라 모델3 하이랜드·모델 Y, BMW 5시리즈·X4·i4, 메르세데스 벤츠 C클래스·E클래스·GLB·EQS, 아우디 A6)을 관리하고 시운전 및 중고 판매할 수 있습니다.
          </p>
        </div>

        {/* Quick Garage Metrics */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-2xl">
            <span className="text-[10px] text-slate-400 block">연료 / 배터리</span>
            <span className="text-xs font-bold font-mono text-amber-300 tabular-nums">
              ⛽ {currentFuelLiters.toFixed(1)}L · ⚡ {currentBatteryKWh.toFixed(1)}kWh
            </span>
          </div>

          <button
            type="button"
            onClick={() => setStationModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-2xl text-xs transition-colors shadow-lg shadow-amber-500/20 min-h-[44px]"
          >
            <Fuel className="w-4 h-4" />
            <span>주유소/충전소 방문</span>
          </button>

          <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl">
            <span className="text-[11px] text-slate-400 block">보유 대수</span>
            <span className="text-xl font-bold font-mono text-white tabular-nums">
              {myCars.length}
              <span className="text-xs text-slate-400 font-sans ml-1 font-normal">대</span>
            </span>
          </div>

          <button
            onClick={onGoToShowroom}
            className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-2xl text-xs transition-colors shadow-lg shadow-cyan-500/20 min-h-[44px]"
          >
            <Store className="w-4 h-4" />
            <span>신차 추가 구매</span>
          </button>
        </div>
      </div>

      {/* Car List */}
      {myCars.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-10 sm:p-12 text-center max-w-lg mx-auto space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400">
            <KeyRound className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">아직 보유한 차량이 없습니다</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              공식 플래그십 전시장으로 이동하여 세련된 현대 아반떼 또는 르노 필랑트 신차를 출고해보세요.
              자금이 부족하다면 개발자에게 월급을 요청할 수 있습니다!
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={onGoToShowroom}
              className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center gap-2 min-h-[44px]"
            >
              <span>전시장 바로가기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onGoToMarket}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl transition-colors min-h-[44px]"
            >
              <span>중고차 장터 둘러보기</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCars.map((car) => {
            const isDriving = drivingCarId === car.id;
            const carImage = getCarImage(car.model);
            const brandLogo = getBrandLogo(car.brand);

            return (
              <div
                key={car.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col group hover:border-slate-700 transition-all"
              >
                {/* Photo & Badge */}
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
                  <img
                    src={carImage}
                    alt={car.model}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Brand & Plate Overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div
                      className={`px-2.5 py-1 rounded-lg backdrop-blur-md border text-xs font-mono font-bold tracking-wider flex items-center gap-1.5 ${
                        car.isIntercityBus || car.model === '현대 유니버스' || car.model === '스카니아 투어링' || car.model === '볼보 9700' || car.model === '만 라이온스 코치'
                          ? 'bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white border-rose-300 font-black shadow-md'
                          : car.isTaxi || car.model === '현대 쏘나타 택시'
                          ? 'bg-amber-400 text-slate-950 border-amber-200 font-black shadow-md'
                          : 'bg-black/75 border-white/20 text-white'
                      }`}
                    >
                      <img
                        src={brandLogo}
                        alt={car.brand}
                        referrerPolicy="no-referrer"
                        className={`h-3.5 w-auto object-contain ${
                          car.brand === '스카니아' || car.brand === '볼보' || car.brand === '만'
                            ? 'bg-white/95 rounded px-1 py-0.5'
                            : car.isIntercityBus || car.model === '현대 유니버스'
                            ? 'brightness-0 invert'
                            : car.isTaxi || car.model === '현대 쏘나타 택시'
                            ? 'brightness-0'
                            : car.brand === '아우디' || car.brand === '렉서스'
                            ? 'invert brightness-200'
                            : car.brand === '메르세데스 벤츠'
                            ? 'bg-white/95 rounded-full p-0.5'
                            : car.brand === '기아' || car.brand === 'BYD' || car.brand === '지커' || car.brand === 'MG' || car.brand === '위안청' || car.brand === '캐딜락' || car.brand === 'EM오토'
                            ? 'bg-white/95 rounded px-1 py-0.5'
                            : 'brightness-150'
                        }`}
                      />
                      <span>{car.plateNumber}</span>
                    </div>
                  </div>

                  <div className="absolute top-3 right-3">
                    {car.isListedForSale ? (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/90 text-slate-950 text-[11px] font-bold shadow-md">
                        장터 판매중
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/90 text-slate-950 text-[11px] font-bold shadow-md">
                        차고 보관중
                      </span>
                    )}
                  </div>

                  {/* Color & Trim */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-xs text-slate-300">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-sm"
                      style={{ backgroundColor: car.colorHex }}
                    />
                    <span className="font-medium text-white">{car.colorName}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-cyan-400 font-semibold">{car.trim}</span>
                  </div>
                </div>

                {/* Specs & Information */}
                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 truncate">
                        <span className="truncate">{car.model}</span>
                        {(car.model === 'EM오토 NO.1' || car.model === 'EM오토 NO.0' || car.model === 'EM오토 NO.2' || car.model === 'EM오토 NO.3') && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 border ${
                              car.powertrain === 'EV' || car.trim.includes('순수전기') || car.trim.includes('완전 소프트웨어')
                                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                                : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            }`}
                          >
                            {car.powertrain === 'EV' || car.trim.includes('순수전기') || car.trim.includes('완전 소프트웨어')
                              ? '🤖 완전-SW 순수전기'
                              : '🤖 반-SW 내연기관'}
                          </span>
                        )}
                        {car.model === 'BMW 5시리즈' && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                              car.powertrain === 'EV' || car.trim.includes('전기') || car.trim.includes('i5')
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            }`}
                          >
                            {car.powertrain === 'EV' || car.trim.includes('전기') || car.trim.includes('i5')
                              ? '⚡ 순수 전기'
                              : '⛽ 가솔린'}
                          </span>
                        )}
                        {car.model === '렉서스 ES' && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                              car.powertrain === 'EV' || car.trim.includes('전기') || car.trim.includes('350e') || car.trim.includes('500e')
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            }`}
                          >
                            {car.powertrain === 'EV' || car.trim.includes('전기') || car.trim.includes('350e') || car.trim.includes('500e')
                              ? '⚡ 순수 전기'
                              : '🌿 하이브리드'}
                          </span>
                        )}
                        {car.model === '렉서스 RX' && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                              car.powertrain === 'PHEV' || car.trim.includes('PHEV') || car.trim.includes('450h+')
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            }`}
                          >
                            {car.powertrain === 'PHEV' || car.trim.includes('PHEV') || car.trim.includes('450h+')
                              ? '🔌 PHEV (450h+)'
                              : '🌿 하이브리드'}
                          </span>
                        )}
                        {car.model === '현대 팰리세이드' && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                              car.powertrain === 'HEV' || car.trim.includes('하이브리드')
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            }`}
                          >
                            {car.powertrain === 'HEV' || car.trim.includes('하이브리드')
                              ? '🌿 2.5T 하이브리드'
                              : '⛽ 2.5T 가솔린'}
                          </span>
                        )}
                        {car.model === '현대 스타리아' && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                              car.powertrain === 'EV' || car.trim.includes('EV') || car.trim.includes('전기')
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : car.powertrain === 'HEV' || car.trim.includes('하이브리드')
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            }`}
                          >
                            {car.powertrain === 'EV' || car.trim.includes('EV') || car.trim.includes('전기')
                              ? '⚡ 순수 전기 (EV)'
                              : car.powertrain === 'HEV' || car.trim.includes('하이브리드')
                              ? '🌿 1.6T 하이브리드'
                              : '⛽ 일반 (디젤·LPi)'}
                          </span>
                        )}
                        {(car.model === '현대 아이오닉5' || car.model === '현대 아이오닉6' || car.model === '현대 아이오닉9' || car.model === '기아 EV4' || car.model === '기아 PV5' || car.model === 'BYD 돌핀' || car.model === 'BYD 아토 3' || car.model === 'BYD 씰' || car.model === 'BYD 씨라이언 7' || car.model === '지커 7X' || car.model === '지커 007GT' || car.model === 'MG ZS EV' || car.model === '위안청 쎄아' || car.model === '테슬라 모델3 하이랜드' || car.model === '테슬라 모델 Y' || car.model === 'BMW i4' || car.model === '폭스바겐 ID.4' || car.model === '폭스바겐 ID.5' || car.model === '벤츠 EQS' || car.model === 'GMC 허머EV') && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                            ⚡ 순수 전기
                          </span>
                        )}
                        {(car.model === '뷰익 엘렉트라 E7' || car.model === 'BYD 씨라이언 06 DM-i') && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            🔌 PHEV
                          </span>
                        )}
                        {(car.isTaxi || car.model === '현대 쏘나타 택시') && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 bg-amber-400 text-slate-950 border border-amber-300">
                            🚖 {car.taxiLicenseType || '영업용 택시'}
                          </span>
                        )}
                        {(car.isIntercityBus || car.model === '현대 유니버스' || car.model === '스카니아 투어링' || car.model === '볼보 9700' || car.model === '만 라이온스 코치') && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white border border-rose-300/60">
                            🚌 {car.intercityBusLicenseType || '시외직통버스'}
                          </span>
                        )}
                      </span>
                      <span className="text-xs font-mono text-slate-400 shrink-0">
                        {car.mileageKm.toLocaleString()} km
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{car.id}</p>

                    <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-slate-300">
                      <div className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800">
                        <span className="text-slate-500 block text-[10px]">출고 당시 가격</span>
                        <span className="font-mono font-semibold text-white">
                          {car.purchasePrice.toLocaleString()}원
                        </span>
                      </div>
                      <div className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800">
                        <span className="text-slate-500 block text-[10px]">출고 일자</span>
                        <span className="font-mono text-slate-300 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          <span>{new Date(car.purchaseDate).toLocaleDateString('ko-KR')}</span>
                        </span>
                      </div>
                    </div>

                    {/* Vehicle Condition & Fault Status */}
                    {(() => {
                      const cond = car.conditionPercent ?? 100;
                      const fault = car.activeFault ?? null;
                      return (
                        <div className="mt-3 p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-slate-400 flex items-center gap-1">
                              <Wrench className="w-3 h-3 text-sky-400" />
                              <span>차량 컨디션</span>
                            </span>
                            <span
                              className={`font-black ${
                                fault
                                  ? 'text-rose-400'
                                  : cond >= 80
                                  ? 'text-emerald-400'
                                  : cond >= 55
                                  ? 'text-amber-400'
                                  : 'text-rose-400'
                              }`}
                            >
                              {cond}% {fault ? `· ${fault.severity} 고장` : ''}
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all ${
                                cond >= 80 ? 'bg-emerald-400' : cond >= 55 ? 'bg-amber-400' : 'bg-rose-500'
                              }`}
                              style={{ width: `${cond}%` }}
                            />
                          </div>
                          {fault && (
                            <div className="text-[10px] text-rose-300 font-bold flex items-center gap-1 truncate">
                              <AlertTriangle className="w-3 h-3 shrink-0" />
                              <span className="truncate">{fault.title}</span>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>

                    {/* Test Drive, Goyang Drive & Repair Shop Launcher */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDrive(car)}
                        disabled={isDriving || car.isListedForSale}
                        className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border min-h-[44px] ${
                          car.isListedForSale
                            ? 'bg-slate-950 text-slate-600 border-slate-800 cursor-not-allowed'
                            : isDriving
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400 animate-pulse'
                            : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-cyan-400 hover:text-white'
                        }`}
                      >
                        <Compass className={`w-3.5 h-3.5 ${isDriving ? 'animate-spin' : 'text-cyan-400'}`} />
                        <span>시운전 (+35km)</span>
                      </button>

                      <button
                        type="button"
                        onClick={onGoToDrive}
                        className="py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-cyan-500/50 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/50 hover:text-white min-h-[44px]"
                      >
                        <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                        <span>고양시 드라이브</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setRepairModalCarId(car.id)}
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border min-h-[42px] ${
                        car.activeFault
                          ? 'bg-rose-600/20 hover:bg-rose-600/30 border-rose-500 text-rose-300 animate-pulse'
                          : 'bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/40 text-sky-300'
                      }`}
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>
                        {car.activeFault
                          ? `🚨 정비소 입고 · 고장 수리 (${car.activeFault.severity})`
                          : `🔧 정비소 입고 / 정기 점검 (컨디션 ${car.conditionPercent ?? 100}%)`}
                      </span>
                    </button>

                    {(car.isIntercityBus || car.model === '현대 유니버스' || car.model === '스카니아 투어링' || car.model === '볼보 9700' || car.model === '만 라이온스 코치') && onOpenIntercityBusModal && (
                      <button
                        type="button"
                        onClick={onOpenIntercityBusModal}
                        className="w-full py-2.5 px-3 rounded-xl text-xs font-black transition-colors flex items-center justify-center gap-1.5 border border-rose-500/50 bg-gradient-to-r from-rose-950/60 to-fuchsia-950/60 hover:from-rose-900/70 hover:to-fuchsia-900/70 text-rose-200 min-h-[42px]"
                      >
                        <span>🛣️ 시외버스 노선 개설 · AI 6정류장 배차</span>
                      </button>
                    )}

                    {/* Listing or Cancel Listing */}
                    {car.isListedForSale ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={onGoToMarket}
                          className="flex-1 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded-xl transition-colors min-h-[44px]"
                        >
                          장터 매물 보기
                        </button>
                        <button
                          type="button"
                          onClick={() => car.listingId && handleCancelListing(car.listingId, car.plateNumber)}
                          className="py-2 px-3 bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-300 text-xs font-semibold rounded-xl transition-colors min-h-[44px]"
                        >
                          판매 취소
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenListingModal(car)}
                        className="w-full py-2.5 px-3 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                      >
                        <Tag className="w-3.5 h-3.5" />
                        <span>중고차 장터에 판매 등록</span>
                      </button>
                    )}
                  </div>
                </div>
            );
          })}
        </div>
      )}

      {/* Sell to Used Market Modal */}
      {listingModalCar && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-750 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-400" />
                <span>중고차 장터 판매 등록</span>
              </h3>
              <button
                onClick={() => setListingModalCar(null)}
                className="text-slate-400 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between font-semibold text-white">
                <span>{listingModalCar.model} ({listingModalCar.trim})</span>
                <span className="font-mono text-cyan-400">{listingModalCar.plateNumber}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-mono">
                <span>주행거리: {listingModalCar.mileageKm.toLocaleString()} km</span>
                <span>출고가: {listingModalCar.purchasePrice.toLocaleString()}원</span>
              </div>
            </div>

            <form onSubmit={handleSubmitListing} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  판매 희망 가격 (원)
                </label>
                <input
                  type="number"
                  value={askingPriceInput}
                  onChange={(e) => setAskingPriceInput(Math.max(0, parseInt(e.target.value) || 0))}
                  step={100000}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-sm focus:outline-none focus:border-amber-400 tabular-nums min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  매물 설명 및 특이사항
                </label>
                <textarea
                  value={listingDescription}
                  onChange={(e) => setListingDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                  placeholder="차량 관리 상태, 튜닝 여부, 급처 사유 등을 입력하세요."
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setListingModalCar(null)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl min-h-[44px]"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-amber-500/20 min-h-[44px]"
                >
                  장터에 판매 등록 완료
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Garage Station Visit Modal (주유소/충전소 방문) */}
      {stationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                {stationModalTab === 'ev' ? (
                  <BatteryCharging className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Fuel className="w-5 h-5 text-amber-400" />
                )}
                <h3 className="text-base font-extrabold">주유소 / 충전소 방문</h3>
              </div>
              <button
                type="button"
                onClick={() => setStationModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setStationModalTab('gas')}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all ${
                  stationModalTab === 'gas'
                    ? 'bg-amber-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ⛽ 주유소 (휘발유)
              </button>
              <button
                type="button"
                onClick={() => setStationModalTab('ev')}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all ${
                  stationModalTab === 'ev'
                    ? 'bg-emerald-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ⚡ 충전소 (전기차)
              </button>
            </div>

            {stationModalTab === 'gas' ? (() => {
              const station = BALHAE_GAS_STATIONS[0];
              const neededL = Math.max(0, fuelCapacityLiters - currentFuelLiters);
              const fullCost = Math.round(neededL * station.gasolinePricePerLiter);
              const pct = Math.min(100, Math.max(0, (currentFuelLiters / fuelCapacityLiters) * 100));
              return (
                <div className="space-y-3">
                  <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-300">{station.name}</span>
                      <span className="text-amber-300 font-mono">{station.gasolinePricePerLiter.toLocaleString()}원/L</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400">현재 연료 상태</span>
                      <span className="text-amber-400 font-bold">{currentFuelLiters.toFixed(1)} / {fuelCapacityLiters} L ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-amber-400 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono text-right">
                      보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const res = refuel(neededL, station.gasolinePricePerLiter, station.name);
                      if (res.success) {
                        onSuccessNotice(`⛽ [${station.name}] 가득 주유 완료! (-${(res.totalCost || 0).toLocaleString()}원 결제)`);
                        setStationModalOpen(false);
                      } else {
                        onSuccessNotice(res.message || '주유에 실패했습니다.');
                      }
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-between"
                  >
                    <span>⛽ 가득 주유하기 (100% 회복)</span>
                    <span className="font-mono">{neededL <= 0.05 ? '가득참' : `-${fullCost.toLocaleString()}원`}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const liters = 30000 / station.gasolinePricePerLiter;
                      const res = refuel(liters, station.gasolinePricePerLiter, station.name);
                      if (res.success) {
                        onSuccessNotice(`⛽ 30,000원 주유 완료! (+${(res.litersAdded || liters).toFixed(1)}L 회복)`);
                        setStationModalOpen(false);
                      } else {
                        onSuccessNotice(res.message || '주유에 실패했습니다.');
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-between border border-slate-700"
                  >
                    <span>30,000원 주유하기</span>
                    <span className="font-mono text-amber-300">+{(30000 / station.gasolinePricePerLiter).toFixed(1)} L</span>
                  </button>
                </div>
              );
            })() : (() => {
              const station = evStations[0];
              const neededKwh = Math.max(0, batteryCapacityKWh - currentBatteryKWh);
              const fullCost = Math.round(neededKwh * station.pricePerKWh);
              const pct = Math.min(100, Math.max(0, (currentBatteryKWh / batteryCapacityKWh) * 100));
              return (
                <div className="space-y-3">
                  <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-300 truncate">{station.name}</span>
                      <span className="text-emerald-300 font-mono shrink-0">{station.pricePerKWh.toLocaleString()}원/kWh</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400">현재 배터리 상태</span>
                      <span className="text-emerald-400 font-bold">{currentBatteryKWh.toFixed(1)} / {batteryCapacityKWh} kWh ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-emerald-400 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono text-right">
                      보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const res = rechargeEV(neededKwh, station.pricePerKWh, station.name);
                      if (res.success) {
                        onSuccessNotice(`⚡ [${station.name}] 100% 완충 완료! (-${(res.totalCost || 0).toLocaleString()}원 결제)`);
                        setStationModalOpen(false);
                      } else {
                        onSuccessNotice(res.message || '충전에 실패했습니다.');
                      }
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-between"
                  >
                    <span>⚡ 100% 완충하기 (배터리 회복)</span>
                    <span className="font-mono">{neededKwh <= 0.05 ? '완충됨' : `-${fullCost.toLocaleString()}원`}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const kwh = 10000 / station.pricePerKWh;
                      const res = rechargeEV(kwh, station.pricePerKWh, station.name);
                      if (res.success) {
                        onSuccessNotice(`⚡ 10,000원 급속충전 완료! (+${(res.kWhAdded || kwh).toFixed(1)}kWh 회복)`);
                        setStationModalOpen(false);
                      } else {
                        onSuccessNotice(res.message || '충전에 실패했습니다.');
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-between border border-slate-700"
                  >
                    <span>10,000원 정액 충전하기</span>
                    <span className="font-mono text-emerald-300">+{(10000 / station.pricePerKWh).toFixed(1)} kWh</span>
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Garage Repair Shop & Maintenance Modal */}
      {liveRepairCar && (() => {
        const shop =
          BALHAE_REPAIR_SHOPS.find((s) => s.id === selectedRepairShopId) || BALHAE_REPAIR_SHOPS[0];
        const cond = liveRepairCar.conditionPercent ?? 100;
        const fault = liveRepairCar.activeFault ?? null;
        const faultFee = fault ? (isDeveloper ? 0 : fault.repairCostKRW) : 0;
        const checkupFee = isDeveloper ? 0 : shop.checkupFeeKRW;
        const overhaulFee = isDeveloper ? 0 : shop.overhaulFeeKRW;

        const runRepair = (type: 'fault_repair' | 'preventive_check' | 'full_overhaul') => {
          const res = repairCar(liveRepairCar.id, type, shop.id);
          onSuccessNotice(res.message);
        };

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 text-white space-y-4 max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-sky-400" />
                  <div>
                    <h3 className="text-base font-extrabold">차고 정비소 입고 & 점검</h3>
                    <p className="text-[11px] text-slate-400">
                      {liveRepairCar.model} · {liveRepairCar.plateNumber}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRepairModalCarId(null)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-300 block">정비소 지점 선택</label>
                <select
                  value={shop.id}
                  onChange={(e) => setSelectedRepairShopId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:border-sky-400"
                >
                  {BALHAE_REPAIR_SHOPS.map((rs) => (
                    <option key={rs.id} value={rs.id}>
                      {rs.name} ({rs.district})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400">{shop.specialty}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">차량 컨디션</span>
                  <span
                    className={`font-black ${
                      cond >= 80 ? 'text-emerald-400' : cond >= 55 ? 'text-amber-400' : 'text-rose-400'
                    }`}
                  >
                    {cond}% / 100%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all ${
                      cond >= 80 ? 'bg-emerald-400' : cond >= 55 ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                    style={{ width: `${cond}%` }}
                  />
                </div>
                {fault ? (
                  <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 space-y-1">
                    <div className="flex justify-between font-black text-rose-300">
                      <span>🚨 {fault.title}</span>
                      <span className="font-mono text-[10px]">{fault.code}</span>
                    </div>
                    <p className="text-[11px] text-slate-300">{fault.description}</p>
                    <p className="text-[10px] text-amber-300 font-bold">증상: {fault.symptom}</p>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>고장 코드 없음 · 정상 주행 가능</span>
                  </div>
                )}
                <div className="text-[11px] text-slate-400 font-mono text-right">
                  보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}
                </div>
              </div>

              <div className="space-y-2">
                {fault && (
                  <button
                    type="button"
                    onClick={() => runRepair('fault_repair')}
                    className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-between"
                  >
                    <span>🔧 고장 부위 정밀 수리 ({fault.severity})</span>
                    <span className="font-mono">
                      {faultFee === 0 ? '국고 무료' : `-${faultFee.toLocaleString()}원`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => runRepair('preventive_check')}
                  className="w-full py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center justify-between"
                >
                  <span>🛠️ 정기 점검 & 소모품 교환 (100% 회복)</span>
                  <span className="font-mono">
                    {checkupFee === 0 ? '국고 무료' : `-${checkupFee.toLocaleString()}원`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => runRepair('full_overhaul')}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-between"
                >
                  <span>✨ 프리미엄 풀 오버홀 (전 항목 수리 · 100% 복구)</span>
                  <span className="font-mono">
                    {overhaulFee === 0 ? '국고 무료' : `-${overhaulFee.toLocaleString()}원`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const pt = getVehiclePowertrain(liveRepairCar.model, liveRepairCar);
                    const res = triggerCarFault(liveRepairCar.id, pt);
                    if (res.fault) {
                      onSuccessNotice(`🎲 [고장 시뮬레이션] '${res.fault.title}' (${res.fault.severity}) 발생!`);
                    }
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-[11px] flex items-center justify-center gap-1.5 border border-slate-700"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>🎲 드문 고장 시뮬레이션 발생 테스트</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
