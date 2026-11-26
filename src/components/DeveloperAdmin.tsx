import React, { useState } from 'react';
import {
  useSimulationStore,
  AVANTE_IMAGE_PATH,
  FILANTE_IMAGE_PATH,
  TRAX_IMAGE_PATH,
  TRAILBLAZER_IMAGE_PATH,
  ELECTRA_IMAGE_PATH,
  FORD_IMAGE_PATH,
  ATLAS_IMAGE_PATH,
  GOLF_IMAGE_PATH,
  ID4_IMAGE_PATH,
  ID5_IMAGE_PATH,
  CAMRY_IMAGE_PATH,
  PRIUS_IMAGE_PATH,
  TACOMA_IMAGE_PATH,
  SIENNA_IMAGE_PATH,
  ALPHARD_IMAGE_PATH,
  CROWN_IMAGE_PATH,
  RAV4_IMAGE_PATH,
  PCX_IMAGE_PATH,
  ACCORD_IMAGE_PATH,
  CRV_IMAGE_PATH,
  PILOT_IMAGE_PATH,
  GRAND_KOLEOS_IMAGE_PATH,
  ARKANA_IMAGE_PATH,
  HYUNDAI_LOGO_PATH,
  RENAULT_LOGO_PATH,
  CHEVROLET_LOGO_PATH,
  BUICK_LOGO_PATH,
  FORD_LOGO_PATH,
  VOLKSWAGEN_LOGO_PATH,
  TOYOTA_LOGO_PATH,
  HONDA_LOGO_PATH,
  MCDONALD_LOGO_PATH,
  ACADIA_IMAGE_PATH,
  SIERRA_IMAGE_PATH,
  CANYON_IMAGE_PATH,
  HUMMER_EV_IMAGE_PATH,
  GMC_LOGO_PATH,
  ESCALADE_IMAGE_PATH,
  CADILLAC_LOGO_PATH,
  MODEL3_HIGHLAND_IMAGE_PATH,
  MODEL_Y_IMAGE_PATH,
  TESLA_LOGO_PATH,
  BMW5_IMAGE_PATH,
  BMW_X4_IMAGE_PATH,
  BMW_I4_IMAGE_PATH,
  BMW_LOGO_PATH,
  IONIQ5_IMAGE_PATH,
  IONIQ6_IMAGE_PATH,
  IONIQ9_IMAGE_PATH,
  SONATA_IMAGE_PATH,
  GRANDEUR_IMAGE_PATH,
  TUCSON_IMAGE_PATH,
  SANTAFE_IMAGE_PATH,
  PALISADE_IMAGE_PATH,
  STARIA_IMAGE_PATH,
  CASPER_IMAGE_PATH,
  SONATA_TAXI_IMAGE_PATH,
  UNIVERSE_IMAGE_PATH,
  SCANIA_TOURING_IMAGE_PATH,
  SCANIA_LOGO_PATH,
  VOLVO_9700_IMAGE_PATH,
  VOLVO_LOGO_PATH,
  MAN_LIONS_COACH_IMAGE_PATH,
  MAN_LOGO_PATH,
  AUDI_A6_IMAGE_PATH,
  AUDI_LOGO_PATH,
  BENZ_C_CLASS_IMAGE_PATH,
  BENZ_E_CLASS_IMAGE_PATH,
  BENZ_GLB_IMAGE_PATH,
  BENZ_EQS_IMAGE_PATH,
  MERCEDES_BENZ_LOGO_PATH,
  LEXUS_ES_IMAGE_PATH,
  LEXUS_RX_IMAGE_PATH,
  LEXUS_LX_IMAGE_PATH,
  LEXUS_LOGO_PATH,
  MORNING_IMAGE_PATH,
  SELTOS_IMAGE_PATH,
  EV4_IMAGE_PATH,
  PV5_IMAGE_PATH,
  KIA_LOGO_PATH,
  BYD_DOLPHIN_IMAGE_PATH,
  BYD_ATTO3_IMAGE_PATH,
  BYD_SEALION06_IMAGE_PATH,
  BYD_SEAL_IMAGE_PATH,
  BYD_SEALION7_IMAGE_PATH,
  BYD_LOGO_PATH,
  ZEEKR_7X_IMAGE_PATH,
  ZEEKR_007GT_IMAGE_PATH,
  ZEEKR_LOGO_PATH,
  MG_ZS_EV_IMAGE_PATH,
  MG_LOGO_PATH,
  YUANCHENG_SEA_IMAGE_PATH,
  YUANCHENG_LOGO_PATH,
  EM_AUTO_NO1_IMAGE_PATH,
  EM_AUTO_NO0_IMAGE_PATH,
  EM_AUTO_NO2_IMAGE_PATH,
  EM_AUTO_NO3_IMAGE_PATH,
  EM_AUTO_LOGO_PATH,
  COMMONER_JOBS,
} from '../store/simulationStore';
import { CarModel, CarBrand, MarketEvent, SocialRank, CommonerJob } from '../types';
import {
  ShieldCheck,
  Crown,
  Coins,
  Sliders,
  Users,
  Send,
  Sparkles,
  Clock,
  CheckCircle,
  ArrowRightLeft,
  Banknote,
  Car,
  Tag,
  ToggleLeft,
  ToggleRight,
  Trash2,
  Plus,
  Flame,
  Percent,
  Home,
  Building2,
  MapPin,
  Coffee,
} from 'lucide-react';

interface DeveloperAdminProps {
  onSuccessNotice: (msg: string) => void;
  onOpenAuth: () => void;
  onGoToShowroom: () => void;
  onOpenTaxCenter?: (tab?: 'bills' | 'ledger' | 'admin') => void;
  onOpenRoyalLife?: (tab?: 'routine' | 'court' | 'dynasty' | 'titles') => void;
  onOpenEmperorLife?: (
    tab?: 'daily' | 'office' | 'budget' | 'projects' | 'succession' | 'throne' | 'edicts'
  ) => void;
}

export const DeveloperAdmin: React.FC<DeveloperAdminProps> = ({
  onSuccessNotice,
  onOpenAuth,
  onGoToShowroom,
  onOpenTaxCenter,
  onOpenRoyalLife,
  onOpenEmperorLife,
}) => {
  const {
    taxSettings,
    imperialTaxTreasuryKRW,
    territoryTaxTotals,
    collectTerritoryTaxes,
    taxBills,
    officialPriceAvante,
    officialPriceIoniq5,
    officialPriceIoniq6,
    officialPriceIoniq9,
    officialPriceSonata,
    officialPriceGrandeur,
    officialPriceTucson,
    officialPriceSantafe,
    officialPricePalisade,
    officialPriceStaria,
    officialPriceCasper,
    officialPriceSonataTaxi,
    officialPriceUniverse,
    officialPriceScaniaTouring,
    officialPriceVolvo9700,
    officialPriceManLionsCoach,
    officialPriceFilante,
    officialPriceTrax,
    officialPriceTrailblazer,
    officialPriceElectra,
    officialPriceFord,
    officialPriceAtlas,
    officialPriceGolf,
    officialPriceId4,
    officialPriceId5,
    officialPriceCamry,
    officialPricePrius,
    officialPriceRav4,
    officialPriceTacoma,
    officialPriceSienna,
    officialPriceAlphard,
    officialPriceCrown,
    officialPricePcx,
    officialPriceAccord,
    officialPriceCrv,
    officialPricePilot,
    officialPriceGrandKoleos,
    officialPriceArkana,
    officialPriceAcadia,
    officialPriceSierra,
    officialPriceCanyon,
    officialPriceHummerEv,
    officialPriceEscalade,
    officialPriceModel3,
    officialPriceModelY,
    officialPriceBmw5,
    officialPriceBmwX4,
    officialPriceBmwI4,
    officialPriceBenzCClass,
    officialPriceBenzEClass,
    officialPriceBenzGlb,
    officialPriceBenzEqs,
    officialPriceLexusEs,
    officialPriceLexusRx,
    officialPriceLexusLx,
    officialPriceAudiA6,
    officialPriceMorning,
    officialPriceSeltos,
    officialPriceEv4,
    officialPricePv5,
    officialPriceBydDolphin,
    officialPriceBydAtto3,
    officialPriceBydSealion06,
    officialPriceBydSeal,
    officialPriceBydSealion7,
    officialPriceZeekr7x,
    officialPriceZeekr007Gt,
    officialPriceMgZsEv,
    officialPriceYuanchengSea,
    officialPriceEmNo1,
    officialPriceEmNo0,
    officialPriceEmNo2,
    officialPriceEmNo3,
    ilsanPriceIndex,
    deogyangPriceIndex,
    setDistrictPriceIndex,
    borderTaxKRW,
    setBorderTaxKRW,
    uberQuestEnabled,
    toggleUberQuestEnabled,
    uberEatsEnabled,
    toggleUberEatsEnabled,
    deliveryQuestEnabled,
    toggleDeliveryQuestEnabled,
    deliveryQuests,
    marketEvents,
    createMarketEvent,
    toggleMarketEvent,
    deleteMarketEvent,
    getModelPriceBreakdown,
    users,
    currentUser,
    isDeveloper,
    ownedCars,
    salaryLogs,
    updateOfficialPrice,
    updateUserSocialRank,
    updateUserJob,
    giveSalaryToAll,
    giveSalaryToUser,
    switchUserById,
    leisureActivities,
    createLeisureActivity,
    toggleLeisureActivity,
    deleteLeisureActivity,
    updateLeisureActivityPricing,
    royalProfiles,
  } = useSimulationStore();

  // Price adjustment states for all car models
  const [selectedPriceModel, setSelectedPriceModel] = useState<CarModel>('현대 아반떼');
  const [avantePriceInput, setAvantePriceInput] = useState<number>(officialPriceAvante);
  const [ioniq5PriceInput, setIoniq5PriceInput] = useState<number>(officialPriceIoniq5);
  const [ioniq6PriceInput, setIoniq6PriceInput] = useState<number>(officialPriceIoniq6);
  const [ioniq9PriceInput, setIoniq9PriceInput] = useState<number>(officialPriceIoniq9);
  const [sonataPriceInput, setSonataPriceInput] = useState<number>(officialPriceSonata);
  const [grandeurPriceInput, setGrandeurPriceInput] = useState<number>(officialPriceGrandeur);
  const [tucsonPriceInput, setTucsonPriceInput] = useState<number>(officialPriceTucson);
  const [santafePriceInput, setSantafePriceInput] = useState<number>(officialPriceSantafe);
  const [palisadePriceInput, setPalisadePriceInput] = useState<number>(officialPricePalisade);
  const [stariaPriceInput, setStariaPriceInput] = useState<number>(officialPriceStaria);
  const [casperPriceInput, setCasperPriceInput] = useState<number>(officialPriceCasper);
  const [sonataTaxiPriceInput, setSonataTaxiPriceInput] = useState<number>(officialPriceSonataTaxi);
  const [universePriceInput, setUniversePriceInput] = useState<number>(officialPriceUniverse);
  const [scaniaTouringPriceInput, setScaniaTouringPriceInput] = useState<number>(officialPriceScaniaTouring);
  const [volvo9700PriceInput, setVolvo9700PriceInput] = useState<number>(officialPriceVolvo9700);
  const [manLionsCoachPriceInput, setManLionsCoachPriceInput] = useState<number>(officialPriceManLionsCoach);
  const [filantePriceInput, setFilantePriceInput] = useState<number>(officialPriceFilante);
  const [koleosPriceInput, setKoleosPriceInput] = useState<number>(officialPriceGrandKoleos);
  const [arkanaPriceInput, setArkanaPriceInput] = useState<number>(officialPriceArkana);
  const [traxPriceInput, setTraxPriceInput] = useState<number>(officialPriceTrax);
  const [trailblazerPriceInput, setTrailblazerPriceInput] = useState<number>(officialPriceTrailblazer);
  const [electraPriceInput, setElectraPriceInput] = useState<number>(officialPriceElectra);
  const [fordPriceInput, setFordPriceInput] = useState<number>(officialPriceFord);
  const [atlasPriceInput, setAtlasPriceInput] = useState<number>(officialPriceAtlas);
  const [golfPriceInput, setGolfPriceInput] = useState<number>(officialPriceGolf);
  const [id4PriceInput, setId4PriceInput] = useState<number>(officialPriceId4);
  const [id5PriceInput, setId5PriceInput] = useState<number>(officialPriceId5);
  const [camryPriceInput, setCamryPriceInput] = useState<number>(officialPriceCamry);
  const [priusPriceInput, setPriusPriceInput] = useState<number>(officialPricePrius);
  const [rav4PriceInput, setRav4PriceInput] = useState<number>(officialPriceRav4);
  const [tacomaPriceInput, setTacomaPriceInput] = useState<number>(officialPriceTacoma);
  const [siennaPriceInput, setSiennaPriceInput] = useState<number>(officialPriceSienna);
  const [alphardPriceInput, setAlphardPriceInput] = useState<number>(officialPriceAlphard);
  const [crownPriceInput, setCrownPriceInput] = useState<number>(officialPriceCrown);
  const [pcxPriceInput, setPcxPriceInput] = useState<number>(officialPricePcx);
  const [accordPriceInput, setAccordPriceInput] = useState<number>(officialPriceAccord);
  const [crvPriceInput, setCrvPriceInput] = useState<number>(officialPriceCrv);
  const [pilotPriceInput, setPilotPriceInput] = useState<number>(officialPricePilot);
  const [acadiaPriceInput, setAcadiaPriceInput] = useState<number>(officialPriceAcadia);
  const [sierraPriceInput, setSierraPriceInput] = useState<number>(officialPriceSierra);
  const [canyonPriceInput, setCanyonPriceInput] = useState<number>(officialPriceCanyon);
  const [hummerEvPriceInput, setHummerEvPriceInput] = useState<number>(officialPriceHummerEv);
  const [escaladePriceInput, setEscaladePriceInput] = useState<number>(officialPriceEscalade);
  const [model3PriceInput, setModel3PriceInput] = useState<number>(officialPriceModel3);
  const [modelYPriceInput, setModelYPriceInput] = useState<number>(officialPriceModelY);
  const [bmw5PriceInput, setBmw5PriceInput] = useState<number>(officialPriceBmw5);
  const [bmwX4PriceInput, setBmwX4PriceInput] = useState<number>(officialPriceBmwX4);
  const [bmwI4PriceInput, setBmwI4PriceInput] = useState<number>(officialPriceBmwI4);
  const [benzCClassPriceInput, setBenzCClassPriceInput] = useState<number>(officialPriceBenzCClass);
  const [benzEClassPriceInput, setBenzEClassPriceInput] = useState<number>(officialPriceBenzEClass);
  const [benzGlbPriceInput, setBenzGlbPriceInput] = useState<number>(officialPriceBenzGlb);
  const [benzEqsPriceInput, setBenzEqsPriceInput] = useState<number>(officialPriceBenzEqs);
  const [lexusEsPriceInput, setLexusEsPriceInput] = useState<number>(officialPriceLexusEs);
  const [lexusRxPriceInput, setLexusRxPriceInput] = useState<number>(officialPriceLexusRx);
  const [lexusLxPriceInput, setLexusLxPriceInput] = useState<number>(officialPriceLexusLx);
  const [audiA6PriceInput, setAudiA6PriceInput] = useState<number>(officialPriceAudiA6);
  const [morningPriceInput, setMorningPriceInput] = useState<number>(officialPriceMorning);
  const [seltosPriceInput, setSeltosPriceInput] = useState<number>(officialPriceSeltos);
  const [ev4PriceInput, setEv4PriceInput] = useState<number>(officialPriceEv4);
  const [pv5PriceInput, setPv5PriceInput] = useState<number>(officialPricePv5);
  const [bydDolphinPriceInput, setBydDolphinPriceInput] = useState<number>(officialPriceBydDolphin);
  const [bydAtto3PriceInput, setBydAtto3PriceInput] = useState<number>(officialPriceBydAtto3);
  const [bydSealion06PriceInput, setBydSealion06PriceInput] = useState<number>(officialPriceBydSealion06);
  const [bydSealPriceInput, setBydSealPriceInput] = useState<number>(officialPriceBydSeal);
  const [bydSealion7PriceInput, setBydSealion7PriceInput] = useState<number>(officialPriceBydSealion7);
  const [zeekr7xPriceInput, setZeekr7xPriceInput] = useState<number>(officialPriceZeekr7x);
  const [zeekr007GtPriceInput, setZeekr007GtPriceInput] = useState<number>(officialPriceZeekr007Gt);
  const [mgZsEvPriceInput, setMgZsEvPriceInput] = useState<number>(officialPriceMgZsEv);
  const [yuanchengSeaPriceInput, setYuanchengSeaPriceInput] = useState<number>(officialPriceYuanchengSea);
  const [emNo1PriceInput, setEmNo1PriceInput] = useState<number>(officialPriceEmNo1);
  const [emNo0PriceInput, setEmNo0PriceInput] = useState<number>(officialPriceEmNo0);
  const [emNo2PriceInput, setEmNo2PriceInput] = useState<number>(officialPriceEmNo2);
  const [emNo3PriceInput, setEmNo3PriceInput] = useState<number>(officialPriceEmNo3);
  const [borderTaxInput, setBorderTaxInput] = useState<number>(borderTaxKRW);

  // New Event creation states
  const [eventTitle, setEventTitle] = useState<string>('');
  const [eventDesc, setEventDesc] = useState<string>('');
  const [eventBrand, setEventBrand] = useState<CarBrand | 'ALL'>('ALL');
  const [eventChangeType, setEventChangeType] = useState<'decrease' | 'increase'>('decrease');
  const [eventPriceDelta, setEventPriceDelta] = useState<number>(3000000);
  const [eventPercentChange, setEventPercentChange] = useState<number>(0);
  const [eventBadge, setEventBadge] = useState<string>('특별 할인');

  // Salary states
  const [allSalaryAmount, setAllSalaryAmount] = useState<number>(5000000); // 500만원
  const [allSalaryMemo, setAllSalaryMemo] = useState<string>('대발해제국 정기 시민 월급');

  const [selectedTargetUser, setSelectedTargetUser] = useState<string>(
    users.find((u) => u.role !== 'developer')?.id || ''
  );
  const [singleSalaryAmount, setSingleSalaryAmount] = useState<number>(10000000);
  const [singleSalaryMemo, setSingleSalaryMemo] = useState<string>('개발자 직속 특별 성과급');

  // Emperor Leisure Activity creation states
  const [leisureTitle, setLeisureTitle] = useState<string>('');
  const [leisureIcon, setLeisureIcon] = useState<string>('☕');
  const [leisureLocation, setLeisureLocation] = useState<string>('일산 호수공원');
  const [leisureDesc, setLeisureDesc] = useState<string>('');
  const [leisureMoodTag, setLeisureMoodTag] = useState<string>('힐링·여유');
  const [leisureCost, setLeisureCost] = useState<number>(0);
  const [leisureReward, setLeisureReward] = useState<number>(0);
  const [leisureRankMode, setLeisureRankMode] = useState<'ALL' | 'ROYAL' | 'COMMONER'>('ALL');
  const [leisureFeeEdits, setLeisureFeeEdits] = useState<Record<string, { costKRW: number; rewardKRW: number }>>({});

  // Handle Price Update
  const handlePriceUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const targetPrice =
      selectedPriceModel === '현대 아이오닉5'
        ? ioniq5PriceInput
        : selectedPriceModel === '현대 아이오닉6'
        ? ioniq6PriceInput
        : selectedPriceModel === '현대 아이오닉9'
        ? ioniq9PriceInput
        : selectedPriceModel === '현대 쏘나타'
        ? sonataPriceInput
        : selectedPriceModel === '현대 그랜저'
        ? grandeurPriceInput
        : selectedPriceModel === '현대 투싼'
        ? tucsonPriceInput
        : selectedPriceModel === '현대 싼타페'
        ? santafePriceInput
        : selectedPriceModel === '현대 팰리세이드'
        ? palisadePriceInput
        : selectedPriceModel === '현대 스타리아'
        ? stariaPriceInput
        : selectedPriceModel === '현대 캐스퍼'
        ? casperPriceInput
        : selectedPriceModel === '현대 쏘나타 택시'
        ? sonataTaxiPriceInput
        : selectedPriceModel === '현대 유니버스'
        ? universePriceInput
        : selectedPriceModel === '스카니아 투어링'
        ? scaniaTouringPriceInput
        : selectedPriceModel === '볼보 9700'
        ? volvo9700PriceInput
        : selectedPriceModel === '만 라이온스 코치'
        ? manLionsCoachPriceInput
        : selectedPriceModel === '르노 필랑트'
        ? filantePriceInput
        : selectedPriceModel === '르노 그랑 콜레오스'
        ? koleosPriceInput
        : selectedPriceModel === '르노 아르카나'
        ? arkanaPriceInput
        : selectedPriceModel === '쉐보레 트랙스 크로스오버'
        ? traxPriceInput
        : selectedPriceModel === '쉐보레 트레일블레이저'
        ? trailblazerPriceInput
        : selectedPriceModel === '뷰익 엘렉트라 E7'
        ? electraPriceInput
        : selectedPriceModel === '포드 익스플로러'
        ? fordPriceInput
        : selectedPriceModel === '폭스바겐 아틀라스'
        ? atlasPriceInput
        : selectedPriceModel === '폭스바겐 골프'
        ? golfPriceInput
        : selectedPriceModel === '폭스바겐 ID.4'
        ? id4PriceInput
        : selectedPriceModel === '폭스바겐 ID.5'
        ? id5PriceInput
        : selectedPriceModel === '토요타 캠리'
        ? camryPriceInput
        : selectedPriceModel === '토요타 프리우스'
        ? priusPriceInput
        : selectedPriceModel === '토요타 라브4'
        ? rav4PriceInput
        : selectedPriceModel === '토요타 타코마'
        ? tacomaPriceInput
        : selectedPriceModel === '토요타 시에나'
        ? siennaPriceInput
        : selectedPriceModel === '토요타 알파드'
        ? alphardPriceInput
        : selectedPriceModel === '토요타 크라운'
        ? crownPriceInput
        : selectedPriceModel === '혼다 PCX'
        ? pcxPriceInput
        : selectedPriceModel === '혼다 어코드'
        ? accordPriceInput
        : selectedPriceModel === '혼다 CR-V'
        ? crvPriceInput
        : selectedPriceModel === '혼다 파일럿'
        ? pilotPriceInput
        : selectedPriceModel === 'GMC 아카디아'
        ? acadiaPriceInput
        : selectedPriceModel === 'GMC 시에라'
        ? sierraPriceInput
        : selectedPriceModel === 'GMC 캐니언'
        ? canyonPriceInput
        : selectedPriceModel === 'GMC 허머EV'
        ? hummerEvPriceInput
        : selectedPriceModel === '캐딜락 에스컬레이드'
        ? escaladePriceInput
        : selectedPriceModel === '테슬라 모델3 하이랜드'
        ? model3PriceInput
        : selectedPriceModel === '테슬라 모델 Y'
        ? modelYPriceInput
        : selectedPriceModel === 'BMW 5시리즈'
        ? bmw5PriceInput
        : selectedPriceModel === 'BMW X4'
        ? bmwX4PriceInput
        : selectedPriceModel === 'BMW i4'
        ? bmwI4PriceInput
        : selectedPriceModel === '벤츠 C클래스'
        ? benzCClassPriceInput
        : selectedPriceModel === '벤츠 E클래스'
        ? benzEClassPriceInput
        : selectedPriceModel === '벤츠 GLB'
        ? benzGlbPriceInput
        : selectedPriceModel === '벤츠 EQS'
        ? benzEqsPriceInput
        : selectedPriceModel === '렉서스 ES'
        ? lexusEsPriceInput
        : selectedPriceModel === '렉서스 RX'
        ? lexusRxPriceInput
        : selectedPriceModel === '렉서스 LX'
        ? lexusLxPriceInput
        : selectedPriceModel === '아우디 A6'
        ? audiA6PriceInput
        : selectedPriceModel === '기아 모닝'
        ? morningPriceInput
        : selectedPriceModel === '기아 셀토스'
        ? seltosPriceInput
        : selectedPriceModel === '기아 EV4'
        ? ev4PriceInput
        : selectedPriceModel === '기아 PV5'
        ? pv5PriceInput
        : selectedPriceModel === 'BYD 돌핀'
        ? bydDolphinPriceInput
        : selectedPriceModel === 'BYD 아토 3'
        ? bydAtto3PriceInput
        : selectedPriceModel === 'BYD 씨라이언 06 DM-i'
        ? bydSealion06PriceInput
        : selectedPriceModel === 'BYD 씰'
        ? bydSealPriceInput
        : selectedPriceModel === 'BYD 씨라이언 7'
        ? bydSealion7PriceInput
        : selectedPriceModel === '지커 7X'
        ? zeekr7xPriceInput
        : selectedPriceModel === '지커 007GT'
        ? zeekr007GtPriceInput
        : selectedPriceModel === 'MG ZS EV'
        ? mgZsEvPriceInput
        : selectedPriceModel === '위안청 쎄아'
        ? yuanchengSeaPriceInput
        : selectedPriceModel === 'EM오토 NO.1'
        ? emNo1PriceInput
        : selectedPriceModel === 'EM오토 NO.0'
        ? emNo0PriceInput
        : selectedPriceModel === 'EM오토 NO.2'
        ? emNo2PriceInput
        : selectedPriceModel === 'EM오토 NO.3'
        ? emNo3PriceInput
        : avantePriceInput;
    const res = updateOfficialPrice(targetPrice, selectedPriceModel);
    if (!res.success) {
      onSuccessNotice(res.message ?? '출고가 변경에 실패했습니다.');
      return;
    }
    onSuccessNotice(
      `[${selectedPriceModel}] 신차 출고가가 ${targetPrice.toLocaleString()}원으로 성공적으로 변경되었습니다!`
    );
  };

  const handleBorderTaxUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setBorderTaxKRW(borderTaxInput);
    onSuccessNotice(`발해제국-대한민국 국경세가 ${borderTaxInput.toLocaleString()}원으로 변경되었습니다.`);
  };

  // Quick adjust price helpers
  const handleQuickPrice = (delta: number) => {
    if (selectedPriceModel === '현대 아이오닉5') {
      const updated = Math.max(1000000, ioniq5PriceInput + delta);
      setIoniq5PriceInput(updated);
      updateOfficialPrice(updated, '현대 아이오닉5');
      onSuccessNotice(`현대 아이오닉5 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 아이오닉6') {
      const updated = Math.max(1000000, ioniq6PriceInput + delta);
      setIoniq6PriceInput(updated);
      updateOfficialPrice(updated, '현대 아이오닉6');
      onSuccessNotice(`현대 아이오닉6 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 아이오닉9') {
      const updated = Math.max(1000000, ioniq9PriceInput + delta);
      setIoniq9PriceInput(updated);
      updateOfficialPrice(updated, '현대 아이오닉9');
      onSuccessNotice(`현대 아이오닉9 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 쏘나타') {
      const updated = Math.max(1000000, sonataPriceInput + delta);
      setSonataPriceInput(updated);
      updateOfficialPrice(updated, '현대 쏘나타');
      onSuccessNotice(`현대 쏘나타 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 그랜저') {
      const updated = Math.max(1000000, grandeurPriceInput + delta);
      setGrandeurPriceInput(updated);
      updateOfficialPrice(updated, '현대 그랜저');
      onSuccessNotice(`현대 그랜저 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 투싼') {
      const updated = Math.max(1000000, tucsonPriceInput + delta);
      setTucsonPriceInput(updated);
      updateOfficialPrice(updated, '현대 투싼');
      onSuccessNotice(`현대 투싼 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 싼타페') {
      const updated = Math.max(1000000, santafePriceInput + delta);
      setSantafePriceInput(updated);
      updateOfficialPrice(updated, '현대 싼타페');
      onSuccessNotice(`현대 싼타페 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 팰리세이드') {
      const updated = Math.max(1000000, palisadePriceInput + delta);
      setPalisadePriceInput(updated);
      updateOfficialPrice(updated, '현대 팰리세이드');
      onSuccessNotice(`현대 팰리세이드 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 스타리아') {
      const updated = Math.max(1000000, stariaPriceInput + delta);
      setStariaPriceInput(updated);
      updateOfficialPrice(updated, '현대 스타리아');
      onSuccessNotice(`현대 스타리아 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 캐스퍼') {
      const updated = Math.max(1000000, casperPriceInput + delta);
      setCasperPriceInput(updated);
      updateOfficialPrice(updated, '현대 캐스퍼');
      onSuccessNotice(`현대 캐스퍼 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 쏘나타 택시') {
      const updated = Math.max(1000000, sonataTaxiPriceInput + delta);
      setSonataTaxiPriceInput(updated);
      updateOfficialPrice(updated, '현대 쏘나타 택시');
      onSuccessNotice(`현대 쏘나타 택시 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '현대 유니버스') {
      const updated = Math.max(1000000, universePriceInput + delta);
      setUniversePriceInput(updated);
      updateOfficialPrice(updated, '현대 유니버스');
      onSuccessNotice(`현대 유니버스 시외버스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '스카니아 투어링') {
      const updated = Math.max(1000000, scaniaTouringPriceInput + delta);
      setScaniaTouringPriceInput(updated);
      updateOfficialPrice(updated, '스카니아 투어링');
      onSuccessNotice(`스카니아 투어링 시외버스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '볼보 9700') {
      const updated = Math.max(1000000, volvo9700PriceInput + delta);
      setVolvo9700PriceInput(updated);
      updateOfficialPrice(updated, '볼보 9700');
      onSuccessNotice(`볼보 9700 시외버스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '만 라이온스 코치') {
      const updated = Math.max(1000000, manLionsCoachPriceInput + delta);
      setManLionsCoachPriceInput(updated);
      updateOfficialPrice(updated, '만 라이온스 코치');
      onSuccessNotice(`만 라이온스 코치 시외버스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '르노 필랑트') {
      const updated = Math.max(1000000, filantePriceInput + delta);
      setFilantePriceInput(updated);
      updateOfficialPrice(updated, '르노 필랑트');
      onSuccessNotice(`르노 필랑트 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '르노 그랑 콜레오스') {
      const updated = Math.max(1000000, koleosPriceInput + delta);
      setKoleosPriceInput(updated);
      updateOfficialPrice(updated, '르노 그랑 콜레오스');
      onSuccessNotice(`르노 그랑 콜레오스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '르노 아르카나') {
      const updated = Math.max(1000000, arkanaPriceInput + delta);
      setArkanaPriceInput(updated);
      updateOfficialPrice(updated, '르노 아르카나');
      onSuccessNotice(`르노 아르카나 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '쉐보레 트랙스 크로스오버') {
      const updated = Math.max(1000000, traxPriceInput + delta);
      setTraxPriceInput(updated);
      updateOfficialPrice(updated, '쉐보레 트랙스 크로스오버');
      onSuccessNotice(`쉐보레 트랙스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '쉐보레 트레일블레이저') {
      const updated = Math.max(1000000, trailblazerPriceInput + delta);
      setTrailblazerPriceInput(updated);
      updateOfficialPrice(updated, '쉐보레 트레일블레이저');
      onSuccessNotice(`쉐보레 트레일블레이저 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '뷰익 엘렉트라 E7') {
      const updated = Math.max(1000000, electraPriceInput + delta);
      setElectraPriceInput(updated);
      updateOfficialPrice(updated, '뷰익 엘렉트라 E7');
      onSuccessNotice(`뷰익 엘렉트라 E7 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '포드 익스플로러') {
      const updated = Math.max(1000000, fordPriceInput + delta);
      setFordPriceInput(updated);
      updateOfficialPrice(updated, '포드 익스플로러');
      onSuccessNotice(`포드 익스플로러 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '폭스바겐 아틀라스') {
      const updated = Math.max(1000000, atlasPriceInput + delta);
      setAtlasPriceInput(updated);
      updateOfficialPrice(updated, '폭스바겐 아틀라스');
      onSuccessNotice(`폭스바겐 아틀라스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '폭스바겐 골프') {
      const updated = Math.max(1000000, golfPriceInput + delta);
      setGolfPriceInput(updated);
      updateOfficialPrice(updated, '폭스바겐 골프');
      onSuccessNotice(`폭스바겐 골프 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '폭스바겐 ID.4') {
      const updated = Math.max(1000000, id4PriceInput + delta);
      setId4PriceInput(updated);
      updateOfficialPrice(updated, '폭스바겐 ID.4');
      onSuccessNotice(`폭스바겐 ID.4 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '폭스바겐 ID.5') {
      const updated = Math.max(1000000, id5PriceInput + delta);
      setId5PriceInput(updated);
      updateOfficialPrice(updated, '폭스바겐 ID.5');
      onSuccessNotice(`폭스바겐 ID.5 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 캠리') {
      const updated = Math.max(1000000, camryPriceInput + delta);
      setCamryPriceInput(updated);
      updateOfficialPrice(updated, '토요타 캠리');
      onSuccessNotice(`토요타 캠리 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 프리우스') {
      const updated = Math.max(1000000, priusPriceInput + delta);
      setPriusPriceInput(updated);
      updateOfficialPrice(updated, '토요타 프리우스');
      onSuccessNotice(`토요타 프리우스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 라브4') {
      const updated = Math.max(1000000, rav4PriceInput + delta);
      setRav4PriceInput(updated);
      updateOfficialPrice(updated, '토요타 라브4');
      onSuccessNotice(`토요타 라브4 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 타코마') {
      const updated = Math.max(1000000, tacomaPriceInput + delta);
      setTacomaPriceInput(updated);
      updateOfficialPrice(updated, '토요타 타코마');
      onSuccessNotice(`토요타 타코마 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 시에나') {
      const updated = Math.max(1000000, siennaPriceInput + delta);
      setSiennaPriceInput(updated);
      updateOfficialPrice(updated, '토요타 시에나');
      onSuccessNotice(`토요타 시에나 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 알파드') {
      const updated = Math.max(1000000, alphardPriceInput + delta);
      setAlphardPriceInput(updated);
      updateOfficialPrice(updated, '토요타 알파드');
      onSuccessNotice(`토요타 알파드 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '토요타 크라운') {
      const updated = Math.max(1000000, crownPriceInput + delta);
      setCrownPriceInput(updated);
      updateOfficialPrice(updated, '토요타 크라운');
      onSuccessNotice(`토요타 크라운 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '혼다 PCX') {
      const updated = Math.max(500000, pcxPriceInput + delta);
      setPcxPriceInput(updated);
      updateOfficialPrice(updated, '혼다 PCX');
      onSuccessNotice(`혼다 PCX 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '혼다 어코드') {
      const updated = Math.max(1000000, accordPriceInput + delta);
      setAccordPriceInput(updated);
      updateOfficialPrice(updated, '혼다 어코드');
      onSuccessNotice(`혼다 어코드 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '혼다 CR-V') {
      const updated = Math.max(1000000, crvPriceInput + delta);
      setCrvPriceInput(updated);
      updateOfficialPrice(updated, '혼다 CR-V');
      onSuccessNotice(`혼다 CR-V 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '혼다 파일럿') {
      const updated = Math.max(1000000, pilotPriceInput + delta);
      setPilotPriceInput(updated);
      updateOfficialPrice(updated, '혼다 파일럿');
      onSuccessNotice(`혼다 파일럿 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'GMC 아카디아') {
      const updated = Math.max(1000000, acadiaPriceInput + delta);
      setAcadiaPriceInput(updated);
      updateOfficialPrice(updated, 'GMC 아카디아');
      onSuccessNotice(`GMC 아카디아 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'GMC 시에라') {
      const updated = Math.max(1000000, sierraPriceInput + delta);
      setSierraPriceInput(updated);
      updateOfficialPrice(updated, 'GMC 시에라');
      onSuccessNotice(`GMC 시에라 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'GMC 캐니언') {
      const updated = Math.max(1000000, canyonPriceInput + delta);
      setCanyonPriceInput(updated);
      updateOfficialPrice(updated, 'GMC 캐니언');
      onSuccessNotice(`GMC 캐니언 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'GMC 허머EV') {
      const updated = Math.max(1000000, hummerEvPriceInput + delta);
      setHummerEvPriceInput(updated);
      updateOfficialPrice(updated, 'GMC 허머EV');
      onSuccessNotice(`GMC 허머EV 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '캐딜락 에스컬레이드') {
      const updated = Math.max(1000000, escaladePriceInput + delta);
      setEscaladePriceInput(updated);
      updateOfficialPrice(updated, '캐딜락 에스컬레이드');
      onSuccessNotice(`캐딜락 에스컬레이드 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '테슬라 모델3 하이랜드') {
      const updated = Math.max(1000000, model3PriceInput + delta);
      setModel3PriceInput(updated);
      updateOfficialPrice(updated, '테슬라 모델3 하이랜드');
      onSuccessNotice(`테슬라 모델3 하이랜드 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '테슬라 모델 Y') {
      const updated = Math.max(1000000, modelYPriceInput + delta);
      setModelYPriceInput(updated);
      updateOfficialPrice(updated, '테슬라 모델 Y');
      onSuccessNotice(`테슬라 모델 Y 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BMW 5시리즈') {
      const updated = Math.max(1000000, bmw5PriceInput + delta);
      setBmw5PriceInput(updated);
      updateOfficialPrice(updated, 'BMW 5시리즈');
      onSuccessNotice(`BMW 5시리즈 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BMW X4') {
      const updated = Math.max(1000000, bmwX4PriceInput + delta);
      setBmwX4PriceInput(updated);
      updateOfficialPrice(updated, 'BMW X4');
      onSuccessNotice(`BMW X4 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BMW i4') {
      const updated = Math.max(1000000, bmwI4PriceInput + delta);
      setBmwI4PriceInput(updated);
      updateOfficialPrice(updated, 'BMW i4');
      onSuccessNotice(`BMW i4 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '벤츠 C클래스') {
      const updated = Math.max(1000000, benzCClassPriceInput + delta);
      setBenzCClassPriceInput(updated);
      updateOfficialPrice(updated, '벤츠 C클래스');
      onSuccessNotice(`벤츠 C클래스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '벤츠 E클래스') {
      const updated = Math.max(1000000, benzEClassPriceInput + delta);
      setBenzEClassPriceInput(updated);
      updateOfficialPrice(updated, '벤츠 E클래스');
      onSuccessNotice(`벤츠 E클래스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '벤츠 GLB') {
      const updated = Math.max(1000000, benzGlbPriceInput + delta);
      setBenzGlbPriceInput(updated);
      updateOfficialPrice(updated, '벤츠 GLB');
      onSuccessNotice(`벤츠 GLB 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '벤츠 EQS') {
      const updated = Math.max(1000000, benzEqsPriceInput + delta);
      setBenzEqsPriceInput(updated);
      updateOfficialPrice(updated, '벤츠 EQS');
      onSuccessNotice(`벤츠 EQS 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '렉서스 ES') {
      const updated = Math.max(1000000, lexusEsPriceInput + delta);
      setLexusEsPriceInput(updated);
      updateOfficialPrice(updated, '렉서스 ES');
      onSuccessNotice(`렉서스 ES 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '렉서스 RX') {
      const updated = Math.max(1000000, lexusRxPriceInput + delta);
      setLexusRxPriceInput(updated);
      updateOfficialPrice(updated, '렉서스 RX');
      onSuccessNotice(`렉서스 RX 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '렉서스 LX') {
      const updated = Math.max(1000000, lexusLxPriceInput + delta);
      setLexusLxPriceInput(updated);
      updateOfficialPrice(updated, '렉서스 LX');
      onSuccessNotice(`렉서스 LX 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '아우디 A6') {
      const updated = Math.max(1000000, audiA6PriceInput + delta);
      setAudiA6PriceInput(updated);
      updateOfficialPrice(updated, '아우디 A6');
      onSuccessNotice(`아우디 A6 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '기아 모닝') {
      const updated = Math.max(1000000, morningPriceInput + delta);
      setMorningPriceInput(updated);
      updateOfficialPrice(updated, '기아 모닝');
      onSuccessNotice(`기아 모닝 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '기아 셀토스') {
      const updated = Math.max(1000000, seltosPriceInput + delta);
      setSeltosPriceInput(updated);
      updateOfficialPrice(updated, '기아 셀토스');
      onSuccessNotice(`기아 셀토스 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '기아 EV4') {
      const updated = Math.max(1000000, ev4PriceInput + delta);
      setEv4PriceInput(updated);
      updateOfficialPrice(updated, '기아 EV4');
      onSuccessNotice(`기아 EV4 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '기아 PV5') {
      const updated = Math.max(1000000, pv5PriceInput + delta);
      setPv5PriceInput(updated);
      updateOfficialPrice(updated, '기아 PV5');
      onSuccessNotice(`기아 PV5 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BYD 돌핀') {
      const updated = Math.max(1000000, bydDolphinPriceInput + delta);
      setBydDolphinPriceInput(updated);
      updateOfficialPrice(updated, 'BYD 돌핀');
      onSuccessNotice(`BYD 돌핀 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BYD 아토 3') {
      const updated = Math.max(1000000, bydAtto3PriceInput + delta);
      setBydAtto3PriceInput(updated);
      updateOfficialPrice(updated, 'BYD 아토 3');
      onSuccessNotice(`BYD 아토 3 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BYD 씨라이언 06 DM-i') {
      const updated = Math.max(1000000, bydSealion06PriceInput + delta);
      setBydSealion06PriceInput(updated);
      updateOfficialPrice(updated, 'BYD 씨라이언 06 DM-i');
      onSuccessNotice(`BYD 씨라이언 06 DM-i 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BYD 씰') {
      const updated = Math.max(1000000, bydSealPriceInput + delta);
      setBydSealPriceInput(updated);
      updateOfficialPrice(updated, 'BYD 씰');
      onSuccessNotice(`BYD 씰 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'BYD 씨라이언 7') {
      const updated = Math.max(1000000, bydSealion7PriceInput + delta);
      setBydSealion7PriceInput(updated);
      updateOfficialPrice(updated, 'BYD 씨라이언 7');
      onSuccessNotice(`BYD 씨라이언 7 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '지커 7X') {
      const updated = Math.max(1000000, zeekr7xPriceInput + delta);
      setZeekr7xPriceInput(updated);
      updateOfficialPrice(updated, '지커 7X');
      onSuccessNotice(`지커 7X 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '지커 007GT') {
      const updated = Math.max(1000000, zeekr007GtPriceInput + delta);
      setZeekr007GtPriceInput(updated);
      updateOfficialPrice(updated, '지커 007GT');
      onSuccessNotice(`지커 007GT 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'MG ZS EV') {
      const updated = Math.max(1000000, mgZsEvPriceInput + delta);
      setMgZsEvPriceInput(updated);
      updateOfficialPrice(updated, 'MG ZS EV');
      onSuccessNotice(`MG ZS EV 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === '위안청 쎄아') {
      const updated = Math.max(1000000, yuanchengSeaPriceInput + delta);
      setYuanchengSeaPriceInput(updated);
      updateOfficialPrice(updated, '위안청 쎄아');
      onSuccessNotice(`위안청 쎄아 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'EM오토 NO.1') {
      const updated = Math.max(1000000, emNo1PriceInput + delta);
      setEmNo1PriceInput(updated);
      updateOfficialPrice(updated, 'EM오토 NO.1');
      onSuccessNotice(`EM오토 NO.1 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'EM오토 NO.2') {
      const updated = Math.max(1000000, emNo2PriceInput + delta);
      setEmNo2PriceInput(updated);
      updateOfficialPrice(updated, 'EM오토 NO.2');
      onSuccessNotice(`EM오토 NO.2 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'EM오토 NO.3') {
      const updated = Math.max(1000000, emNo3PriceInput + delta);
      setEmNo3PriceInput(updated);
      updateOfficialPrice(updated, 'EM오토 NO.3');
      onSuccessNotice(`EM오토 NO.3 출고가 변경: ${updated.toLocaleString()}원`);
    } else if (selectedPriceModel === 'EM오토 NO.0') {
      const updated = Math.max(1000000, emNo0PriceInput + delta);
      setEmNo0PriceInput(updated);
      updateOfficialPrice(updated, 'EM오토 NO.0');
      onSuccessNotice(`EM오토 NO.0 출고가 변경: ${updated.toLocaleString()}원`);
    } else {
      const updated = Math.max(1000000, avantePriceInput + delta);
      setAvantePriceInput(updated);
      updateOfficialPrice(updated, '현대 아반떼');
      onSuccessNotice(`현대 아반떼 출고가 변경: ${updated.toLocaleString()}원`);
    }
  };

  // Create Custom Developer Event
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim()) {
      onSuccessNotice('이벤트 제목을 입력해주세요.');
      return;
    }
    const res = createMarketEvent({
      title: eventTitle.trim(),
      description: eventDesc.trim() || '대발해제국 개발자 직속 공식 시장 프로모션',
      badge: eventBadge.trim() || '이벤트',
      affectedBrand: eventBrand,
      priceChangeType: eventChangeType,
      priceDelta: eventPriceDelta,
      percentChange: eventPercentChange,
      active: true,
    });
    if (res.success) {
      onSuccessNotice(`🎉 [이벤트 즉시 발행] '${eventTitle}' 이벤트가 등록되어 즉시 신차 및 전시장 가격에 반영되었습니다!`);
      setEventTitle('');
      setEventDesc('');
    }
  };

  // Handle Universal Salary Payout
  const handleGiveSalaryToAll = (e: React.FormEvent) => {
    e.preventDefault();
    const res = giveSalaryToAll(allSalaryAmount, allSalaryMemo);
    if (!res.success) {
      onSuccessNotice(res.message || '월급 지급에 실패했습니다.');
      return;
    }
    onSuccessNotice(
      `[월급 지급 완료] 전체 ${res.count}명의 시민에게 각각 ${allSalaryAmount.toLocaleString()}원씩 지급 완료! (개발자 자금: 무한대)`
    );
  };

  // Handle Single User Salary Payout
  const handleGiveSalaryToUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTargetUser) {
      onSuccessNotice('월급을 지급할 유저를 선택해주세요.');
      return;
    }
    const res = giveSalaryToUser(selectedTargetUser, singleSalaryAmount, singleSalaryMemo);
    if (!res.success) {
      onSuccessNotice(res.message || '개별 월급 지급에 실패했습니다.');
      return;
    }
    onSuccessNotice(
      `[개별 월급 지급] [${res.targetNickname}]님에게 ${singleSalaryAmount.toLocaleString()}원 지급 완료!`
    );
  };

  // Handle Emperor Leisure Program Creation
  const handleCreateLeisure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leisureTitle.trim()) {
      onSuccessNotice('여가 프로그램 제목을 입력해주세요.');
      return;
    }
    const allowedRanks: SocialRank[] | 'ALL' =
      leisureRankMode === 'ROYAL'
        ? ['황족', '황제']
        : leisureRankMode === 'COMMONER'
        ? ['평민']
        : 'ALL';

    const res = createLeisureActivity({
      title: leisureTitle.trim(),
      icon: leisureIcon,
      locationName: leisureLocation.trim() || '대발해제국 일산구',
      description:
        leisureDesc.trim() ||
        '운영진(황제)이 시민들의 재충전과 여유로운 삶을 위해 지정한 공식 여가 활동입니다.',
      moodTag: leisureMoodTag.trim() || '여가·휴식',
      costKRW: Math.max(0, Number(leisureCost) || 0),
      rewardKRW: Math.max(0, Number(leisureReward) || 0),
      allowedRanks,
      active: true,
    });
    if (res.success) {
      onSuccessNotice(res.message);
      setLeisureTitle('');
      setLeisureDesc('');
    }
  };

  const nonDevUsers = users.filter((u) => u.role !== 'developer');

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Emperor Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-amber-900/40">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-bold mb-1.5 uppercase tracking-wider">
            <Crown className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>IMPERIAL THRONE ROOM & CONTROL CONSOLE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span>대발해제국 황제 집무실</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black">
              👑 최고존엄 황제
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            황제 폐하의 어명으로 10대 차량의 출고가 책정, 시장 이벤트 발행, 평민 ↔ 황족 신분제 품계 책봉, 무제한 국고 자금 하사 권한을 행사합니다.
          </p>
        </div>

        {/* Emperor Infinite Treasury Card */}
        <div className="bg-gradient-to-r from-amber-900/80 via-amber-950/70 to-slate-900 border border-amber-500/60 p-4 rounded-2xl flex items-center gap-4 shrink-0 shadow-xl shadow-amber-950/40">
          <div className="w-12 h-12 rounded-xl bg-amber-500/30 border border-amber-400/60 flex items-center justify-center text-amber-300">
            <Crown className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-200 font-bold">황제 국고 황금 자금</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black shadow-sm">
                황제 전용 무제한
              </span>
            </div>
            <div className="text-2xl font-black text-white font-mono tracking-tight mt-0.5 flex items-center gap-1.5">
              <span>∞</span>
              <span className="text-xs text-amber-300 font-sans font-semibold">(국고 무한대)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 2 Primary Dev Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Car Price Control & Salary System (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* SECTION 1: Dual Car Price Control */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <div>
                  <h2 className="text-base font-bold text-white">차량 공식 신차 출고가 설정</h2>
                  <p className="text-xs text-slate-400">
                    개발자가 지정한 가격이 공식 전시장 및 시장 기준가로 즉시 적용됩니다.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoToShowroom}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold min-h-[44px]"
              >
                <span>전시장 보기</span>
                <Car className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Model Selector Tabs (12 Models across 9 Brands) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-1.5 p-1.5 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 아반떼')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 아반떼'
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 아반떼' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">아반떼</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 아이오닉5')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 아이오닉5'
                    ? 'bg-sky-400 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 아이오닉5"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 아이오닉5' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">아이오닉5 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 아이오닉6')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 아이오닉6'
                    ? 'bg-sky-400 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 아이오닉6"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 아이오닉6' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">아이오닉6 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 아이오닉9')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 아이오닉9'
                    ? 'bg-sky-400 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 아이오닉9"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 아이오닉9' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">아이오닉9 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 쏘나타')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 쏘나타'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 쏘나타"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 쏘나타' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">쏘나타</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 그랜저')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 그랜저'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 그랜저"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 그랜저' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">그랜저 👑</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 투싼')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 투싼'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 투싼"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 투싼' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">투싼</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 싼타페')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 싼타페'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 싼타페"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 싼타페' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">싼타페 🏕️</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 팰리세이드')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 팰리세이드'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 팰리세이드"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 팰리세이드' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">팰리세이드 👑</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 스타리아')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 스타리아'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 스타리아"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 스타리아' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">스타리아 🚐</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 캐스퍼')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 캐스퍼'
                    ? 'bg-slate-200 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 캐스퍼"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 캐스퍼' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">캐스퍼 🚙</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 쏘나타 택시')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 쏘나타 택시'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                    : 'text-amber-300/80 hover:text-amber-200'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 쏘나타 택시"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 쏘나타 택시' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">쏘나타 택시 🚖</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('현대 유니버스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '현대 유니버스'
                    ? 'bg-rose-500 text-white shadow-md font-black'
                    : 'text-rose-300/80 hover:text-rose-200'
                }`}
              >
                <img
                  src={HYUNDAI_LOGO_PATH}
                  alt="현대 유니버스"
                  className={`h-3 w-auto ${selectedPriceModel === '현대 유니버스' ? 'brightness-0 invert' : 'brightness-125'}`}
                />
                <span className="truncate">유니버스 🚌</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('스카니아 투어링')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '스카니아 투어링'
                    ? 'bg-rose-600 text-white shadow-md font-black'
                    : 'text-rose-300/80 hover:text-rose-200'
                }`}
              >
                <img
                  src={SCANIA_LOGO_PATH}
                  alt="스카니아 투어링"
                  className="h-3.5 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">투어링 🚌</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('볼보 9700')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '볼보 9700'
                    ? 'bg-amber-600 text-white shadow-md font-black'
                    : 'text-amber-300/80 hover:text-amber-200'
                }`}
              >
                <img
                  src={VOLVO_LOGO_PATH}
                  alt="볼보 9700"
                  className="h-3.5 w-auto object-contain bg-white/95 rounded-full p-0.5"
                />
                <span className="truncate">볼보 9700 🚌</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('만 라이온스 코치')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '만 라이온스 코치'
                    ? 'bg-sky-600 text-white shadow-md font-black'
                    : 'text-sky-300/80 hover:text-sky-200'
                }`}
              >
                <img
                  src={MAN_LOGO_PATH}
                  alt="만 라이온스 코치"
                  className="h-3.5 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">라이온스 코치 🚌</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('EM오토 NO.0')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'EM오토 NO.0'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={EM_AUTO_LOGO_PATH}
                  alt="EM오토"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">EM NO.0</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('EM오토 NO.1')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'EM오토 NO.1'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={EM_AUTO_LOGO_PATH}
                  alt="EM오토"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">EM NO.1</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('EM오토 NO.2')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'EM오토 NO.2'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={EM_AUTO_LOGO_PATH}
                  alt="EM오토"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">EM NO.2</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('EM오토 NO.3')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'EM오토 NO.3'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={EM_AUTO_LOGO_PATH}
                  alt="EM오토"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">EM NO.3</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('르노 필랑트')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '르노 필랑트'
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={RENAULT_LOGO_PATH}
                  alt="르노"
                  className={`h-3 w-auto ${selectedPriceModel === '르노 필랑트' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">필랑트</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('르노 그랑 콜레오스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '르노 그랑 콜레오스'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                    : 'text-amber-400/80 hover:text-amber-200'
                }`}
              >
                <img
                  src={RENAULT_LOGO_PATH}
                  alt="르노"
                  className={`h-3 w-auto ${selectedPriceModel === '르노 그랑 콜레오스' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">콜레오스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('르노 아르카나')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '르노 아르카나'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                    : 'text-amber-400/80 hover:text-amber-200'
                }`}
              >
                <img
                  src={RENAULT_LOGO_PATH}
                  alt="르노"
                  className={`h-3 w-auto ${selectedPriceModel === '르노 아르카나' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">아르카나</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('쉐보레 트랙스 크로스오버')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '쉐보레 트랙스 크로스오버'
                    ? 'bg-yellow-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={CHEVROLET_LOGO_PATH}
                  alt="쉐보레"
                  className={`h-3 w-auto ${selectedPriceModel === '쉐보레 트랙스 크로스오버' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">트랙스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('쉐보레 트레일블레이저')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '쉐보레 트레일블레이저'
                    ? 'bg-yellow-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={CHEVROLET_LOGO_PATH}
                  alt="쉐보레"
                  className={`h-3 w-auto ${selectedPriceModel === '쉐보레 트레일블레이저' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">트레일블레이저</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('뷰익 엘렉트라 E7')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '뷰익 엘렉트라 E7'
                    ? 'bg-sky-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BUICK_LOGO_PATH}
                  alt="뷰익"
                  className={`h-3 w-auto ${selectedPriceModel === '뷰익 엘렉트라 E7' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">엘렉트라</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('포드 익스플로러')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '포드 익스플로러'
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={FORD_LOGO_PATH}
                  alt="포드"
                  className={`h-3 w-auto ${selectedPriceModel === '포드 익스플로러' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">익스플로러</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('폭스바겐 아틀라스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '폭스바겐 아틀라스'
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={VOLKSWAGEN_LOGO_PATH}
                  alt="폭스바겐"
                  className={`h-3 w-auto ${selectedPriceModel === '폭스바겐 아틀라스' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">아틀라스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('폭스바겐 골프')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '폭스바겐 골프'
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={VOLKSWAGEN_LOGO_PATH}
                  alt="폭스바겐"
                  className={`h-3 w-auto ${selectedPriceModel === '폭스바겐 골프' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">골프</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('폭스바겐 ID.4')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '폭스바겐 ID.4'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={VOLKSWAGEN_LOGO_PATH}
                  alt="폭스바겐 ID.4"
                  className={`h-3 w-auto ${selectedPriceModel === '폭스바겐 ID.4' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">ID.4 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('폭스바겐 ID.5')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '폭스바겐 ID.5'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={VOLKSWAGEN_LOGO_PATH}
                  alt="폭스바겐 ID.5"
                  className={`h-3 w-auto ${selectedPriceModel === '폭스바겐 ID.5' ? 'brightness-0' : 'brightness-125'}`}
                />
                <span className="truncate">ID.5 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 캠리')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 캠리'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 캠리' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">캠리</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 프리우스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 프리우스'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 프리우스"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 프리우스' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">프리우스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 타코마')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 타코마'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 타코마"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 타코마' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">타코마</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 시에나')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 시에나'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 시에나"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 시에나' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">시에나</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 알파드')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 알파드'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 알파드"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 알파드' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">알파드</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 크라운')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 크라운'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 크라운"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 크라운' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">크라운 👑</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('토요타 라브4')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '토요타 라브4'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TOYOTA_LOGO_PATH}
                  alt="토요타 라브4"
                  className={`h-3 w-auto ${selectedPriceModel === '토요타 라브4' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">라브4</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('혼다 PCX')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '혼다 PCX'
                    ? 'bg-rose-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HONDA_LOGO_PATH}
                  alt="혼다"
                  className={`h-3 w-auto ${selectedPriceModel === '혼다 PCX' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">PCX</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('혼다 어코드')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '혼다 어코드'
                    ? 'bg-rose-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HONDA_LOGO_PATH}
                  alt="혼다 어코드"
                  className={`h-3 w-auto ${selectedPriceModel === '혼다 어코드' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">어코드</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('혼다 CR-V')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '혼다 CR-V'
                    ? 'bg-rose-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HONDA_LOGO_PATH}
                  alt="혼다 CR-V"
                  className={`h-3 w-auto ${selectedPriceModel === '혼다 CR-V' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">CR-V</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('혼다 파일럿')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '혼다 파일럿'
                    ? 'bg-rose-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={HONDA_LOGO_PATH}
                  alt="혼다 파일럿"
                  className={`h-3 w-auto ${selectedPriceModel === '혼다 파일럿' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">파일럿</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('GMC 아카디아')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'GMC 아카디아'
                    ? 'bg-red-700 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={GMC_LOGO_PATH}
                  alt="GMC"
                  className={`h-3 w-auto ${selectedPriceModel === 'GMC 아카디아' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">아카디아</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('GMC 시에라')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'GMC 시에라'
                    ? 'bg-red-700 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={GMC_LOGO_PATH}
                  alt="GMC"
                  className={`h-3 w-auto ${selectedPriceModel === 'GMC 시에라' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">시에라</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('GMC 캐니언')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'GMC 캐니언'
                    ? 'bg-red-700 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={GMC_LOGO_PATH}
                  alt="GMC"
                  className={`h-3 w-auto ${selectedPriceModel === 'GMC 캐니언' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">캐니언</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('GMC 허머EV')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'GMC 허머EV'
                    ? 'bg-red-700 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={GMC_LOGO_PATH}
                  alt="GMC"
                  className={`h-3 w-auto ${selectedPriceModel === 'GMC 허머EV' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">허머EV ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('캐딜락 에스컬레이드')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '캐딜락 에스컬레이드'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={CADILLAC_LOGO_PATH}
                  alt="캐딜락"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">에스컬레이드</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('테슬라 모델3 하이랜드')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '테슬라 모델3 하이랜드'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TESLA_LOGO_PATH}
                  alt="테슬라"
                  className={`h-3 w-auto ${selectedPriceModel === '테슬라 모델3 하이랜드' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">모델3 EV</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('테슬라 모델 Y')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '테슬라 모델 Y'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={TESLA_LOGO_PATH}
                  alt="테슬라 모델 Y"
                  className={`h-3 w-auto ${selectedPriceModel === '테슬라 모델 Y' ? 'brightness-150' : 'brightness-125'}`}
                />
                <span className="truncate">모델 Y EV</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BMW 5시리즈')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BMW 5시리즈'
                    ? 'bg-blue-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BMW_LOGO_PATH}
                  alt="BMW"
                  className="h-3.5 w-auto"
                />
                <span className="truncate">5시리즈</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BMW X4')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BMW X4'
                    ? 'bg-blue-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BMW_LOGO_PATH}
                  alt="BMW X4"
                  className="h-3.5 w-auto"
                />
                <span className="truncate">X4 SAC</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BMW i4')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BMW i4'
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BMW_LOGO_PATH}
                  alt="BMW i4"
                  className="h-3.5 w-auto"
                />
                <span className="truncate">i4 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('벤츠 C클래스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '벤츠 C클래스'
                    ? 'bg-slate-200 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MERCEDES_BENZ_LOGO_PATH}
                  alt="벤츠 C클래스"
                  className="h-3.5 w-3.5 object-contain bg-white/95 rounded-full p-0.5"
                />
                <span className="truncate">벤츠 C클래스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('벤츠 E클래스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '벤츠 E클래스'
                    ? 'bg-slate-200 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MERCEDES_BENZ_LOGO_PATH}
                  alt="메르세데스 벤츠"
                  className="h-3.5 w-3.5 object-contain bg-white/95 rounded-full p-0.5"
                />
                <span className="truncate">벤츠 E클래스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('벤츠 GLB')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '벤츠 GLB'
                    ? 'bg-slate-200 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MERCEDES_BENZ_LOGO_PATH}
                  alt="벤츠 GLB"
                  className="h-3.5 w-3.5 object-contain bg-white/95 rounded-full p-0.5"
                />
                <span className="truncate">벤츠 GLB ⛽</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('벤츠 EQS')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '벤츠 EQS'
                    ? 'bg-slate-200 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MERCEDES_BENZ_LOGO_PATH}
                  alt="벤츠 EQS"
                  className="h-3.5 w-3.5 object-contain bg-white/95 rounded-full p-0.5"
                />
                <span className="truncate">벤츠 EQS ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('렉서스 ES')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '렉서스 ES'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={LEXUS_LOGO_PATH}
                  alt="렉서스 ES"
                  className={`h-3 w-auto object-contain ${
                    selectedPriceModel === '렉서스 ES' ? '' : 'invert brightness-200'
                  }`}
                />
                <span className="truncate">렉서스 ES</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('렉서스 RX')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '렉서스 RX'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={LEXUS_LOGO_PATH}
                  alt="렉서스 RX"
                  className={`h-3 w-auto object-contain ${
                    selectedPriceModel === '렉서스 RX' ? '' : 'invert brightness-200'
                  }`}
                />
                <span className="truncate">렉서스 RX 🌿</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('렉서스 LX')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '렉서스 LX'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={LEXUS_LOGO_PATH}
                  alt="렉서스 LX"
                  className={`h-3 w-auto object-contain ${
                    selectedPriceModel === '렉서스 LX' ? '' : 'invert brightness-200'
                  }`}
                />
                <span className="truncate">렉서스 LX 👑</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('아우디 A6')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '아우디 A6'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={AUDI_LOGO_PATH}
                  alt="아우디"
                  className={`h-2.5 w-auto object-contain ${
                    selectedPriceModel === '아우디 A6' ? '' : 'invert brightness-200'
                  }`}
                />
                <span className="truncate">A6</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('기아 모닝')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '기아 모닝'
                    ? 'bg-slate-100 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={KIA_LOGO_PATH}
                  alt="기아"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">모닝</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('기아 셀토스')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '기아 셀토스'
                    ? 'bg-emerald-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={KIA_LOGO_PATH}
                  alt="기아 셀토스"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">셀토스</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('기아 EV4')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '기아 EV4'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={KIA_LOGO_PATH}
                  alt="기아"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">EV4 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('기아 PV5')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '기아 PV5'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={KIA_LOGO_PATH}
                  alt="기아 PV5"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">PV5 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BYD 돌핀')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BYD 돌핀'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BYD_LOGO_PATH}
                  alt="BYD"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">돌핀 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BYD 아토 3')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BYD 아토 3'
                    ? 'bg-sky-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BYD_LOGO_PATH}
                  alt="BYD 아토 3"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">아토 3 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BYD 씰')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BYD 씰'
                    ? 'bg-sky-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BYD_LOGO_PATH}
                  alt="BYD 씰"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">씰 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BYD 씨라이언 7')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BYD 씨라이언 7'
                    ? 'bg-cyan-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BYD_LOGO_PATH}
                  alt="BYD 씨라이언 7"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">씨라이언7 ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('BYD 씨라이언 06 DM-i')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'BYD 씨라이언 06 DM-i'
                    ? 'bg-emerald-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={BYD_LOGO_PATH}
                  alt="BYD"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">씨라이언06 🔌</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('지커 7X')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '지커 7X'
                    ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={ZEEKR_LOGO_PATH}
                  alt="지커"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">지커 7X ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('지커 007GT')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '지커 007GT'
                    ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={ZEEKR_LOGO_PATH}
                  alt="지커"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">지커 007GT ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('MG ZS EV')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === 'MG ZS EV'
                    ? 'bg-red-600 text-white font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={MG_LOGO_PATH}
                  alt="MG"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">MG ZS EV ⚡</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPriceModel('위안청 쎄아')}
                className={`flex items-center justify-center gap-1.5 py-2.5 px-1 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                  selectedPriceModel === '위안청 쎄아'
                    ? 'bg-sky-500 text-slate-950 font-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <img
                  src={YUANCHENG_LOGO_PATH}
                  alt="위안청"
                  className="h-3 w-auto object-contain bg-white/95 rounded px-0.5"
                />
                <span className="truncate">위안청 쎄아 🚐</span>
              </button>
            </div>

            <form onSubmit={handlePriceUpdate} className="space-y-4">
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">
                    현재 적용 중인 [{selectedPriceModel}] 출고가
                  </span>
                  <span className="text-2xl font-black text-cyan-400 font-mono tabular-nums">
                    {(selectedPriceModel === '현대 아이오닉5'
                      ? officialPriceIoniq5
                      : selectedPriceModel === '현대 아이오닉6'
                      ? officialPriceIoniq6
                      : selectedPriceModel === '현대 아이오닉9'
                      ? officialPriceIoniq9
                      : selectedPriceModel === '현대 쏘나타'
                      ? officialPriceSonata
                      : selectedPriceModel === '현대 그랜저'
                      ? officialPriceGrandeur
                      : selectedPriceModel === '현대 투싼'
                      ? officialPriceTucson
                      : selectedPriceModel === '현대 싼타페'
                      ? officialPriceSantafe
                      : selectedPriceModel === '현대 팰리세이드'
                      ? officialPricePalisade
                      : selectedPriceModel === '현대 스타리아'
                      ? officialPriceStaria
                      : selectedPriceModel === '현대 캐스퍼'
                      ? officialPriceCasper
                      : selectedPriceModel === '현대 쏘나타 택시'
                      ? officialPriceSonataTaxi
                      : selectedPriceModel === '현대 유니버스'
                      ? officialPriceUniverse
                      : selectedPriceModel === '스카니아 투어링'
                      ? officialPriceScaniaTouring
                      : selectedPriceModel === '볼보 9700'
                      ? officialPriceVolvo9700
                      : selectedPriceModel === '만 라이온스 코치'
                      ? officialPriceManLionsCoach
                      : selectedPriceModel === '르노 필랑트'
                      ? officialPriceFilante
                      : selectedPriceModel === '르노 그랑 콜레오스'
                      ? officialPriceGrandKoleos
                      : selectedPriceModel === '르노 아르카나'
                      ? officialPriceArkana
                      : selectedPriceModel === '쉐보레 트랙스 크로스오버'
                      ? officialPriceTrax
                      : selectedPriceModel === '쉐보레 트레일블레이저'
                      ? officialPriceTrailblazer
                      : selectedPriceModel === '뷰익 엘렉트라 E7'
                      ? officialPriceElectra
                      : selectedPriceModel === '포드 익스플로러'
                      ? officialPriceFord
                      : selectedPriceModel === '폭스바겐 아틀라스'
                      ? officialPriceAtlas
                      : selectedPriceModel === '폭스바겐 골프'
                      ? officialPriceGolf
                      : selectedPriceModel === '폭스바겐 ID.4'
                      ? officialPriceId4
                      : selectedPriceModel === '폭스바겐 ID.5'
                      ? officialPriceId5
                      : selectedPriceModel === '토요타 캠리'
                      ? officialPriceCamry
                      : selectedPriceModel === '토요타 프리우스'
                      ? officialPricePrius
                      : selectedPriceModel === '토요타 라브4'
                      ? officialPriceRav4
                      : selectedPriceModel === '토요타 타코마'
                      ? officialPriceTacoma
                      : selectedPriceModel === '토요타 시에나'
                      ? officialPriceSienna
                      : selectedPriceModel === '토요타 알파드'
                      ? officialPriceAlphard
                      : selectedPriceModel === '토요타 크라운'
                      ? officialPriceCrown
                      : selectedPriceModel === '혼다 PCX'
                      ? officialPricePcx
                      : selectedPriceModel === '혼다 어코드'
                      ? officialPriceAccord
                      : selectedPriceModel === '혼다 CR-V'
                      ? officialPriceCrv
                      : selectedPriceModel === '혼다 파일럿'
                      ? officialPricePilot
                      : selectedPriceModel === 'GMC 아카디아'
                      ? officialPriceAcadia
                      : selectedPriceModel === 'GMC 시에라'
                      ? officialPriceSierra
                      : selectedPriceModel === 'GMC 캐니언'
                      ? officialPriceCanyon
                      : selectedPriceModel === 'GMC 허머EV'
                      ? officialPriceHummerEv
                      : selectedPriceModel === '캐딜락 에스컬레이드'
                      ? officialPriceEscalade
                      : selectedPriceModel === '테슬라 모델3 하이랜드'
                      ? officialPriceModel3
                      : selectedPriceModel === '테슬라 모델 Y'
                      ? officialPriceModelY
                      : selectedPriceModel === 'BMW 5시리즈'
                      ? officialPriceBmw5
                      : selectedPriceModel === 'BMW X4'
                      ? officialPriceBmwX4
                      : selectedPriceModel === 'BMW i4'
                      ? officialPriceBmwI4
                      : selectedPriceModel === '벤츠 C클래스'
                      ? officialPriceBenzCClass
                      : selectedPriceModel === '벤츠 E클래스'
                      ? officialPriceBenzEClass
                      : selectedPriceModel === '벤츠 GLB'
                      ? officialPriceBenzGlb
                      : selectedPriceModel === '벤츠 EQS'
                      ? officialPriceBenzEqs
                      : selectedPriceModel === '렉서스 ES'
                      ? officialPriceLexusEs
                      : selectedPriceModel === '렉서스 RX'
                      ? officialPriceLexusRx
                      : selectedPriceModel === '렉서스 LX'
                      ? officialPriceLexusLx
                      : selectedPriceModel === '아우디 A6'
                      ? officialPriceAudiA6
                      : selectedPriceModel === '기아 모닝'
                      ? officialPriceMorning
                      : selectedPriceModel === '기아 셀토스'
                      ? officialPriceSeltos
                      : selectedPriceModel === '기아 EV4'
                      ? officialPriceEv4
                      : selectedPriceModel === '기아 PV5'
                      ? officialPricePv5
                      : selectedPriceModel === 'BYD 돌핀'
                      ? officialPriceBydDolphin
                      : selectedPriceModel === 'BYD 아토 3'
                      ? officialPriceBydAtto3
                      : selectedPriceModel === 'BYD 씨라이언 06 DM-i'
                      ? officialPriceBydSealion06
                      : selectedPriceModel === 'BYD 씰'
                      ? officialPriceBydSeal
                      : selectedPriceModel === 'BYD 씨라이언 7'
                      ? officialPriceBydSealion7
                      : selectedPriceModel === '지커 7X'
                      ? officialPriceZeekr7x
                      : selectedPriceModel === '지커 007GT'
                      ? officialPriceZeekr007Gt
                      : selectedPriceModel === 'MG ZS EV'
                      ? officialPriceMgZsEv
                      : selectedPriceModel === '위안청 쎄아'
                      ? officialPriceYuanchengSea
                      : selectedPriceModel === 'EM오토 NO.1'
                      ? officialPriceEmNo1
                      : selectedPriceModel === 'EM오토 NO.0'
                      ? officialPriceEmNo0
                      : selectedPriceModel === 'EM오토 NO.2'
                      ? officialPriceEmNo2
                      : selectedPriceModel === 'EM오토 NO.3'
                      ? officialPriceEmNo3
                      : officialPriceAvante
                    ).toLocaleString()}
                    <span className="text-xs text-slate-300 font-sans font-normal ml-1">원</span>
                  </span>
                </div>
                <img
                  src={
                    selectedPriceModel === '현대 아이오닉5'
                      ? IONIQ5_IMAGE_PATH
                      : selectedPriceModel === '현대 아이오닉6'
                      ? IONIQ6_IMAGE_PATH
                      : selectedPriceModel === '현대 아이오닉9'
                      ? IONIQ9_IMAGE_PATH
                      : selectedPriceModel === '현대 쏘나타'
                      ? SONATA_IMAGE_PATH
                      : selectedPriceModel === '현대 그랜저'
                      ? GRANDEUR_IMAGE_PATH
                      : selectedPriceModel === '현대 투싼'
                      ? TUCSON_IMAGE_PATH
                      : selectedPriceModel === '현대 싼타페'
                      ? SANTAFE_IMAGE_PATH
                      : selectedPriceModel === '현대 팰리세이드'
                      ? PALISADE_IMAGE_PATH
                      : selectedPriceModel === '현대 스타리아'
                      ? STARIA_IMAGE_PATH
                      : selectedPriceModel === '현대 캐스퍼'
                      ? CASPER_IMAGE_PATH
                      : selectedPriceModel === '현대 쏘나타 택시'
                      ? SONATA_TAXI_IMAGE_PATH
                      : selectedPriceModel === '현대 유니버스'
                      ? UNIVERSE_IMAGE_PATH
                      : selectedPriceModel === '스카니아 투어링'
                      ? SCANIA_TOURING_IMAGE_PATH
                      : selectedPriceModel === '볼보 9700'
                      ? VOLVO_9700_IMAGE_PATH
                      : selectedPriceModel === '만 라이온스 코치'
                      ? MAN_LIONS_COACH_IMAGE_PATH
                      : selectedPriceModel === '르노 필랑트'
                      ? FILANTE_IMAGE_PATH
                      : selectedPriceModel === '르노 그랑 콜레오스'
                      ? GRAND_KOLEOS_IMAGE_PATH
                      : selectedPriceModel === '르노 아르카나'
                      ? ARKANA_IMAGE_PATH
                      : selectedPriceModel === '쉐보레 트랙스 크로스오버'
                      ? TRAX_IMAGE_PATH
                      : selectedPriceModel === '쉐보레 트레일블레이저'
                      ? TRAILBLAZER_IMAGE_PATH
                      : selectedPriceModel === '뷰익 엘렉트라 E7'
                      ? ELECTRA_IMAGE_PATH
                      : selectedPriceModel === '포드 익스플로러'
                      ? FORD_IMAGE_PATH
                      : selectedPriceModel === '폭스바겐 아틀라스'
                      ? ATLAS_IMAGE_PATH
                      : selectedPriceModel === '폭스바겐 골프'
                      ? GOLF_IMAGE_PATH
                      : selectedPriceModel === '폭스바겐 ID.4'
                      ? ID4_IMAGE_PATH
                      : selectedPriceModel === '폭스바겐 ID.5'
                      ? ID5_IMAGE_PATH
                      : selectedPriceModel === '토요타 캠리'
                      ? CAMRY_IMAGE_PATH
                      : selectedPriceModel === '토요타 프리우스'
                      ? PRIUS_IMAGE_PATH
                      : selectedPriceModel === '토요타 라브4'
                      ? RAV4_IMAGE_PATH
                      : selectedPriceModel === '토요타 타코마'
                      ? TACOMA_IMAGE_PATH
                      : selectedPriceModel === '토요타 시에나'
                      ? SIENNA_IMAGE_PATH
                      : selectedPriceModel === '토요타 알파드'
                      ? ALPHARD_IMAGE_PATH
                      : selectedPriceModel === '토요타 크라운'
                      ? CROWN_IMAGE_PATH
                      : selectedPriceModel === '혼다 PCX'
                      ? PCX_IMAGE_PATH
                      : selectedPriceModel === '혼다 어코드'
                      ? ACCORD_IMAGE_PATH
                      : selectedPriceModel === '혼다 CR-V'
                      ? CRV_IMAGE_PATH
                      : selectedPriceModel === '혼다 파일럿'
                      ? PILOT_IMAGE_PATH
                      : selectedPriceModel === 'GMC 아카디아'
                      ? ACADIA_IMAGE_PATH
                      : selectedPriceModel === 'GMC 시에라'
                      ? SIERRA_IMAGE_PATH
                      : selectedPriceModel === 'GMC 캐니언'
                      ? CANYON_IMAGE_PATH
                      : selectedPriceModel === 'GMC 허머EV'
                      ? HUMMER_EV_IMAGE_PATH
                      : selectedPriceModel === '캐딜락 에스컬레이드'
                      ? ESCALADE_IMAGE_PATH
                      : selectedPriceModel === '테슬라 모델3 하이랜드'
                      ? MODEL3_HIGHLAND_IMAGE_PATH
                      : selectedPriceModel === '테슬라 모델 Y'
                      ? MODEL_Y_IMAGE_PATH
                      : selectedPriceModel === 'BMW 5시리즈'
                      ? BMW5_IMAGE_PATH
                      : selectedPriceModel === 'BMW X4'
                      ? BMW_X4_IMAGE_PATH
                      : selectedPriceModel === 'BMW i4'
                      ? BMW_I4_IMAGE_PATH
                      : selectedPriceModel === '벤츠 C클래스'
                      ? BENZ_C_CLASS_IMAGE_PATH
                      : selectedPriceModel === '벤츠 E클래스'
                      ? BENZ_E_CLASS_IMAGE_PATH
                      : selectedPriceModel === '벤츠 GLB'
                      ? BENZ_GLB_IMAGE_PATH
                      : selectedPriceModel === '벤츠 EQS'
                      ? BENZ_EQS_IMAGE_PATH
                      : selectedPriceModel === '렉서스 ES'
                      ? LEXUS_ES_IMAGE_PATH
                      : selectedPriceModel === '렉서스 RX'
                      ? LEXUS_RX_IMAGE_PATH
                      : selectedPriceModel === '렉서스 LX'
                      ? LEXUS_LX_IMAGE_PATH
                      : selectedPriceModel === '아우디 A6'
                      ? AUDI_A6_IMAGE_PATH
                      : selectedPriceModel === '기아 모닝'
                      ? MORNING_IMAGE_PATH
                      : selectedPriceModel === '기아 셀토스'
                      ? SELTOS_IMAGE_PATH
                      : selectedPriceModel === '기아 EV4'
                      ? EV4_IMAGE_PATH
                      : selectedPriceModel === '기아 PV5'
                      ? PV5_IMAGE_PATH
                      : selectedPriceModel === 'BYD 돌핀'
                      ? BYD_DOLPHIN_IMAGE_PATH
                      : selectedPriceModel === 'BYD 아토 3'
                      ? BYD_ATTO3_IMAGE_PATH
                      : selectedPriceModel === 'BYD 씨라이언 06 DM-i'
                      ? BYD_SEALION06_IMAGE_PATH
                      : selectedPriceModel === 'BYD 씰'
                      ? BYD_SEAL_IMAGE_PATH
                      : selectedPriceModel === 'BYD 씨라이언 7'
                      ? BYD_SEALION7_IMAGE_PATH
                      : selectedPriceModel === '지커 7X'
                      ? ZEEKR_7X_IMAGE_PATH
                      : selectedPriceModel === '지커 007GT'
                      ? ZEEKR_007GT_IMAGE_PATH
                      : selectedPriceModel === 'MG ZS EV'
                      ? MG_ZS_EV_IMAGE_PATH
                      : selectedPriceModel === '위안청 쎄아'
                      ? YUANCHENG_SEA_IMAGE_PATH
                      : selectedPriceModel === 'EM오토 NO.1'
                      ? EM_AUTO_NO1_IMAGE_PATH
                      : selectedPriceModel === 'EM오토 NO.0'
                      ? EM_AUTO_NO0_IMAGE_PATH
                      : selectedPriceModel === 'EM오토 NO.2'
                      ? EM_AUTO_NO2_IMAGE_PATH
                      : selectedPriceModel === 'EM오토 NO.3'
                      ? EM_AUTO_NO3_IMAGE_PATH
                      : AVANTE_IMAGE_PATH
                  }
                  alt={selectedPriceModel}
                  referrerPolicy="no-referrer"
                  className="w-20 h-12 object-cover rounded-lg border border-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  새로운 출고가 입력 (원 단위)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="number"
                    value={
                      selectedPriceModel === '현대 아이오닉5'
                        ? ioniq5PriceInput
                        : selectedPriceModel === '현대 아이오닉6'
                        ? ioniq6PriceInput
                        : selectedPriceModel === '현대 아이오닉9'
                        ? ioniq9PriceInput
                        : selectedPriceModel === '현대 쏘나타'
                        ? sonataPriceInput
                        : selectedPriceModel === '현대 그랜저'
                        ? grandeurPriceInput
                        : selectedPriceModel === '현대 투싼'
                        ? tucsonPriceInput
                        : selectedPriceModel === '현대 싼타페'
                        ? santafePriceInput
                        : selectedPriceModel === '현대 팰리세이드'
                        ? palisadePriceInput
                        : selectedPriceModel === '현대 스타리아'
                        ? stariaPriceInput
                        : selectedPriceModel === '현대 캐스퍼'
                        ? casperPriceInput
                        : selectedPriceModel === '현대 쏘나타 택시'
                        ? sonataTaxiPriceInput
                        : selectedPriceModel === '현대 유니버스'
                        ? universePriceInput
                        : selectedPriceModel === '스카니아 투어링'
                        ? scaniaTouringPriceInput
                        : selectedPriceModel === '볼보 9700'
                        ? volvo9700PriceInput
                        : selectedPriceModel === '만 라이온스 코치'
                        ? manLionsCoachPriceInput
                        : selectedPriceModel === '르노 필랑트'
                        ? filantePriceInput
                        : selectedPriceModel === '르노 그랑 콜레오스'
                        ? koleosPriceInput
                        : selectedPriceModel === '르노 아르카나'
                        ? arkanaPriceInput
                        : selectedPriceModel === '쉐보레 트랙스 크로스오버'
                        ? traxPriceInput
                        : selectedPriceModel === '쉐보레 트레일블레이저'
                        ? trailblazerPriceInput
                        : selectedPriceModel === '뷰익 엘렉트라 E7'
                        ? electraPriceInput
                        : selectedPriceModel === '포드 익스플로러'
                        ? fordPriceInput
                        : selectedPriceModel === '폭스바겐 아틀라스'
                        ? atlasPriceInput
                        : selectedPriceModel === '폭스바겐 골프'
                        ? golfPriceInput
                        : selectedPriceModel === '폭스바겐 ID.4'
                        ? id4PriceInput
                        : selectedPriceModel === '폭스바겐 ID.5'
                        ? id5PriceInput
                        : selectedPriceModel === '토요타 캠리'
                        ? camryPriceInput
                        : selectedPriceModel === '토요타 프리우스'
                        ? priusPriceInput
                        : selectedPriceModel === '토요타 라브4'
                        ? rav4PriceInput
                        : selectedPriceModel === '토요타 타코마'
                        ? tacomaPriceInput
                        : selectedPriceModel === '토요타 시에나'
                        ? siennaPriceInput
                        : selectedPriceModel === '토요타 알파드'
                        ? alphardPriceInput
                        : selectedPriceModel === '토요타 크라운'
                        ? crownPriceInput
                        : selectedPriceModel === '혼다 PCX'
                        ? pcxPriceInput
                        : selectedPriceModel === '혼다 어코드'
                        ? accordPriceInput
                        : selectedPriceModel === '혼다 CR-V'
                        ? crvPriceInput
                        : selectedPriceModel === '혼다 파일럿'
                        ? pilotPriceInput
                        : selectedPriceModel === 'GMC 아카디아'
                        ? acadiaPriceInput
                        : selectedPriceModel === 'GMC 시에라'
                        ? sierraPriceInput
                        : selectedPriceModel === 'GMC 캐니언'
                        ? canyonPriceInput
                        : selectedPriceModel === 'GMC 허머EV'
                        ? hummerEvPriceInput
                        : selectedPriceModel === '캐딜락 에스컬레이드'
                        ? escaladePriceInput
                        : selectedPriceModel === '테슬라 모델3 하이랜드'
                        ? model3PriceInput
                        : selectedPriceModel === '테슬라 모델 Y'
                        ? modelYPriceInput
                        : selectedPriceModel === 'BMW 5시리즈'
                        ? bmw5PriceInput
                        : selectedPriceModel === 'BMW X4'
                        ? bmwX4PriceInput
                        : selectedPriceModel === 'BMW i4'
                        ? bmwI4PriceInput
                        : selectedPriceModel === '벤츠 C클래스'
                        ? benzCClassPriceInput
                        : selectedPriceModel === '벤츠 E클래스'
                        ? benzEClassPriceInput
                        : selectedPriceModel === '벤츠 GLB'
                        ? benzGlbPriceInput
                        : selectedPriceModel === '벤츠 EQS'
                        ? benzEqsPriceInput
                        : selectedPriceModel === '렉서스 ES'
                        ? lexusEsPriceInput
                        : selectedPriceModel === '렉서스 RX'
                        ? lexusRxPriceInput
                        : selectedPriceModel === '렉서스 LX'
                        ? lexusLxPriceInput
                        : selectedPriceModel === '아우디 A6'
                        ? audiA6PriceInput
                        : selectedPriceModel === '기아 모닝'
                        ? morningPriceInput
                        : selectedPriceModel === '기아 셀토스'
                        ? seltosPriceInput
                        : selectedPriceModel === '기아 EV4'
                        ? ev4PriceInput
                        : selectedPriceModel === '기아 PV5'
                        ? pv5PriceInput
                        : selectedPriceModel === 'BYD 돌핀'
                        ? bydDolphinPriceInput
                        : selectedPriceModel === 'BYD 아토 3'
                        ? bydAtto3PriceInput
                        : selectedPriceModel === 'BYD 씨라이언 06 DM-i'
                        ? bydSealion06PriceInput
                        : selectedPriceModel === 'BYD 씰'
                        ? bydSealPriceInput
                        : selectedPriceModel === 'BYD 씨라이언 7'
                        ? bydSealion7PriceInput
                        : selectedPriceModel === '지커 7X'
                        ? zeekr7xPriceInput
                        : selectedPriceModel === '지커 007GT'
                        ? zeekr007GtPriceInput
                        : selectedPriceModel === 'MG ZS EV'
                        ? mgZsEvPriceInput
                        : selectedPriceModel === '위안청 쎄아'
                        ? yuanchengSeaPriceInput
                        : selectedPriceModel === 'EM오토 NO.1'
                        ? emNo1PriceInput
                        : selectedPriceModel === 'EM오토 NO.0'
                        ? emNo0PriceInput
                        : selectedPriceModel === 'EM오토 NO.2'
                        ? emNo2PriceInput
                        : selectedPriceModel === 'EM오토 NO.3'
                        ? emNo3PriceInput
                        : avantePriceInput
                    }
                    onChange={(e) => {
                      const val = Math.max(500000, parseInt(e.target.value) || 0);
                      if (selectedPriceModel === '현대 아이오닉5') {
                        setIoniq5PriceInput(val);
                      } else if (selectedPriceModel === '현대 아이오닉6') {
                        setIoniq6PriceInput(val);
                      } else if (selectedPriceModel === '현대 아이오닉9') {
                        setIoniq9PriceInput(val);
                      } else if (selectedPriceModel === '현대 쏘나타') {
                        setSonataPriceInput(val);
                      } else if (selectedPriceModel === '현대 그랜저') {
                        setGrandeurPriceInput(val);
                      } else if (selectedPriceModel === '현대 투싼') {
                        setTucsonPriceInput(val);
                      } else if (selectedPriceModel === '현대 싼타페') {
                        setSantafePriceInput(val);
                      } else if (selectedPriceModel === '현대 팰리세이드') {
                        setPalisadePriceInput(val);
                      } else if (selectedPriceModel === '현대 스타리아') {
                        setStariaPriceInput(val);
                      } else if (selectedPriceModel === '현대 캐스퍼') {
                        setCasperPriceInput(val);
                      } else if (selectedPriceModel === '현대 쏘나타 택시') {
                        setSonataTaxiPriceInput(val);
                      } else if (selectedPriceModel === '현대 유니버스') {
                        setUniversePriceInput(val);
                      } else if (selectedPriceModel === '스카니아 투어링') {
                        setScaniaTouringPriceInput(val);
                      } else if (selectedPriceModel === '볼보 9700') {
                        setVolvo9700PriceInput(val);
                      } else if (selectedPriceModel === '만 라이온스 코치') {
                        setManLionsCoachPriceInput(val);
                      } else if (selectedPriceModel === '르노 필랑트') {
                        setFilantePriceInput(val);
                      } else if (selectedPriceModel === '르노 그랑 콜레오스') {
                        setKoleosPriceInput(val);
                      } else if (selectedPriceModel === '르노 아르카나') {
                        setArkanaPriceInput(val);
                      } else if (selectedPriceModel === '쉐보레 트랙스 크로스오버') {
                        setTraxPriceInput(val);
                      } else if (selectedPriceModel === '쉐보레 트레일블레이저') {
                        setTrailblazerPriceInput(val);
                      } else if (selectedPriceModel === '뷰익 엘렉트라 E7') {
                        setElectraPriceInput(val);
                      } else if (selectedPriceModel === '포드 익스플로러') {
                        setFordPriceInput(val);
                      } else if (selectedPriceModel === '폭스바겐 아틀라스') {
                        setAtlasPriceInput(val);
                      } else if (selectedPriceModel === '폭스바겐 골프') {
                        setGolfPriceInput(val);
                      } else if (selectedPriceModel === '폭스바겐 ID.4') {
                        setId4PriceInput(val);
                      } else if (selectedPriceModel === '폭스바겐 ID.5') {
                        setId5PriceInput(val);
                      } else if (selectedPriceModel === '토요타 캠리') {
                        setCamryPriceInput(val);
                      } else if (selectedPriceModel === '토요타 프리우스') {
                        setPriusPriceInput(val);
                      } else if (selectedPriceModel === '토요타 라브4') {
                        setRav4PriceInput(val);
                      } else if (selectedPriceModel === '토요타 타코마') {
                        setTacomaPriceInput(val);
                      } else if (selectedPriceModel === '토요타 시에나') {
                        setSiennaPriceInput(val);
                      } else if (selectedPriceModel === '토요타 알파드') {
                        setAlphardPriceInput(val);
                      } else if (selectedPriceModel === '토요타 크라운') {
                        setCrownPriceInput(val);
                      } else if (selectedPriceModel === '혼다 PCX') {
                        setPcxPriceInput(val);
                      } else if (selectedPriceModel === '혼다 어코드') {
                        setAccordPriceInput(val);
                      } else if (selectedPriceModel === '혼다 CR-V') {
                        setCrvPriceInput(val);
                      } else if (selectedPriceModel === '혼다 파일럿') {
                        setPilotPriceInput(val);
                      } else if (selectedPriceModel === 'GMC 아카디아') {
                        setAcadiaPriceInput(val);
                      } else if (selectedPriceModel === 'GMC 시에라') {
                        setSierraPriceInput(val);
                      } else if (selectedPriceModel === 'GMC 캐니언') {
                        setCanyonPriceInput(val);
                      } else if (selectedPriceModel === 'GMC 허머EV') {
                        setHummerEvPriceInput(val);
                      } else if (selectedPriceModel === '캐딜락 에스컬레이드') {
                        setEscaladePriceInput(val);
                      } else if (selectedPriceModel === '테슬라 모델3 하이랜드') {
                        setModel3PriceInput(val);
                      } else if (selectedPriceModel === '테슬라 모델 Y') {
                        setModelYPriceInput(val);
                      } else if (selectedPriceModel === 'BMW 5시리즈') {
                        setBmw5PriceInput(val);
                      } else if (selectedPriceModel === 'BMW X4') {
                        setBmwX4PriceInput(val);
                      } else if (selectedPriceModel === 'BMW i4') {
                        setBmwI4PriceInput(val);
                      } else if (selectedPriceModel === '벤츠 C클래스') {
                        setBenzCClassPriceInput(val);
                      } else if (selectedPriceModel === '벤츠 E클래스') {
                        setBenzEClassPriceInput(val);
                      } else if (selectedPriceModel === '벤츠 GLB') {
                        setBenzGlbPriceInput(val);
                      } else if (selectedPriceModel === '벤츠 EQS') {
                        setBenzEqsPriceInput(val);
                      } else if (selectedPriceModel === '렉서스 ES') {
                        setLexusEsPriceInput(val);
                      } else if (selectedPriceModel === '렉서스 RX') {
                        setLexusRxPriceInput(val);
                      } else if (selectedPriceModel === '렉서스 LX') {
                        setLexusLxPriceInput(val);
                      } else if (selectedPriceModel === '아우디 A6') {
                        setAudiA6PriceInput(val);
                      } else if (selectedPriceModel === '기아 모닝') {
                        setMorningPriceInput(val);
                      } else if (selectedPriceModel === '기아 셀토스') {
                        setSeltosPriceInput(val);
                      } else if (selectedPriceModel === '기아 EV4') {
                        setEv4PriceInput(val);
                      } else if (selectedPriceModel === '기아 PV5') {
                        setPv5PriceInput(val);
                      } else if (selectedPriceModel === 'BYD 돌핀') {
                        setBydDolphinPriceInput(val);
                      } else if (selectedPriceModel === 'BYD 아토 3') {
                        setBydAtto3PriceInput(val);
                      } else if (selectedPriceModel === 'BYD 씨라이언 06 DM-i') {
                        setBydSealion06PriceInput(val);
                      } else if (selectedPriceModel === 'BYD 씰') {
                        setBydSealPriceInput(val);
                      } else if (selectedPriceModel === 'BYD 씨라이언 7') {
                        setBydSealion7PriceInput(val);
                      } else if (selectedPriceModel === '지커 7X') {
                        setZeekr7xPriceInput(val);
                      } else if (selectedPriceModel === '지커 007GT') {
                        setZeekr007GtPriceInput(val);
                      } else if (selectedPriceModel === 'MG ZS EV') {
                        setMgZsEvPriceInput(val);
                      } else if (selectedPriceModel === '위안청 쎄아') {
                        setYuanchengSeaPriceInput(val);
                      } else if (selectedPriceModel === 'EM오토 NO.1') {
                        setEmNo1PriceInput(val);
                      } else if (selectedPriceModel === 'EM오토 NO.0') {
                        setEmNo0PriceInput(val);
                      } else if (selectedPriceModel === 'EM오토 NO.2') {
                        setEmNo2PriceInput(val);
                      } else if (selectedPriceModel === 'EM오토 NO.3') {
                        setEmNo3PriceInput(val);
                      } else {
                        setAvantePriceInput(val);
                      }
                    }}
                    step={100000}
                    className="flex-1 px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-base font-bold focus:outline-none focus:border-cyan-400 tabular-nums min-h-[44px]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-colors shadow-lg shadow-cyan-500/20 whitespace-nowrap min-h-[44px]"
                  >
                    가격 확정 변경
                  </button>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs text-slate-500 py-1 mr-1">빠른 조절:</span>
                <button
                  type="button"
                  onClick={() => handleQuickPrice(-1000000)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 min-h-[36px]"
                >
                  -100만
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPrice(+1000000)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 min-h-[36px]"
                >
                  +100만
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPrice(+5000000)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 min-h-[36px]"
                >
                  +500만
                </button>
                {selectedPriceModel === '현대 아반떼' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAvantePriceInput(19900000);
                        updateOfficialPrice(19900000, '현대 아반떼');
                        onSuccessNotice('아반떼 출고가 1,990만원 설정');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1,990만 (특판가)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAvantePriceInput(25000000);
                        updateOfficialPrice(25000000, '현대 아반떼');
                        onSuccessNotice('아반떼 출고가 2,500만원 설정');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,500만 (풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 아이오닉5' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq5PriceInput(47000000);
                        updateOfficialPrice(47000000, '현대 아이오닉5');
                        onSuccessNotice('현대 아이오닉5 출고가 4,700만원 설정 (스탠다드 2WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,700만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq5PriceInput(52400000);
                        updateOfficialPrice(52400000, '현대 아이오닉5');
                        onSuccessNotice('현대 아이오닉5 출고가 5,240만원 설정 (롱레인지 2WD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-300 font-bold min-h-[36px]"
                    >
                      5,240만 (롱레인지 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq5PriceInput(58850000);
                        updateOfficialPrice(58850000, '현대 아이오닉5');
                        onSuccessNotice('현대 아이오닉5 출고가 5,885만원 설정 (프레스티지 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,885만 (프레스티지 AWD)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 아이오닉6' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq6PriceInput(46950000);
                        updateOfficialPrice(46950000, '현대 아이오닉6');
                        onSuccessNotice('현대 아이오닉6 출고가 4,695만원 설정 (E-Value+ 스탠다드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-300 font-bold min-h-[36px]"
                    >
                      4,695만 (스탠다드 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq6PriceInput(50600000);
                        updateOfficialPrice(50600000, '현대 아이오닉6');
                        onSuccessNotice('현대 아이오닉6 출고가 5,060만원 설정 (익스클루시브 롱레인지)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,060만 (롱레인지 인기)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq6PriceInput(57350000);
                        updateOfficialPrice(57350000, '현대 아이오닉6');
                        onSuccessNotice('현대 아이오닉6 출고가 5,735만원 설정 (프레스티지 AWD N Line)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      5,735만 (AWD 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 아이오닉9' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq9PriceInput(67150000);
                        updateOfficialPrice(67150000, '현대 아이오닉9');
                        onSuccessNotice('현대 아이오닉9 출고가 6,715만원 설정 (익스클루시브 2WD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-300 font-bold min-h-[36px]"
                    >
                      6,715만 (익스클루시브 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq9PriceInput(73150000);
                        updateOfficialPrice(73150000, '현대 아이오닉9');
                        onSuccessNotice('현대 아이오닉9 출고가 7,315만원 설정 (프레스티지 AWD 6인승)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,315만 (프레스티지 AWD)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoniq9PriceInput(79410000);
                        updateOfficialPrice(79410000, '현대 아이오닉9');
                        onSuccessNotice('현대 아이오닉9 출고가 7,941만원 설정 (캘리그래피 퍼포먼스 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      7,941만 (캘리그래피 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 쏘나타' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSonataPriceInput(28310000);
                        updateOfficialPrice(28310000, '현대 쏘나타');
                        onSuccessNotice('현대 쏘나타 출고가 2,831만원 설정 (프리미엄 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      2,831만 (프리미엄 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSonataPriceInput(32080000);
                        updateOfficialPrice(32080000, '현대 쏘나타');
                        onSuccessNotice('현대 쏘나타 출고가 3,208만원 설정 (익스클루시브)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      3,208만 (익스클루시브)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSonataPriceInput(35560000);
                        updateOfficialPrice(35560000, '현대 쏘나타');
                        onSuccessNotice('현대 쏘나타 출고가 3,556만원 설정 (인스퍼레이션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,556만 (인스퍼레이션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 그랜저' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setGrandeurPriceInput(37680000);
                        updateOfficialPrice(37680000, '현대 그랜저');
                        onSuccessNotice('현대 그랜저 출고가 3,768만원 설정 (프리미엄 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      3,768만 (프리미엄 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGrandeurPriceInput(42580000);
                        updateOfficialPrice(42580000, '현대 그랜저');
                        onSuccessNotice('현대 그랜저 출고가 4,258만원 설정 (익스클루시브)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      4,258만 (익스클루시브)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGrandeurPriceInput(48450000);
                        updateOfficialPrice(48450000, '현대 그랜저');
                        onSuccessNotice('현대 그랜저 출고가 4,845만원 설정 (캘리그래피)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      4,845만 (캘리그래피)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 투싼' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setTucsonPriceInput(27710000);
                        updateOfficialPrice(27710000, '현대 투싼');
                        onSuccessNotice('현대 투싼 출고가 2,771만원 설정 (모던 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      2,771만 (모던 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTucsonPriceInput(31200000);
                        updateOfficialPrice(31200000, '현대 투싼');
                        onSuccessNotice('현대 투싼 출고가 3,120만원 설정 (인스퍼레이션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      3,120만 (인스퍼레이션)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTucsonPriceInput(35800000);
                        updateOfficialPrice(35800000, '현대 투싼');
                        onSuccessNotice('현대 투싼 출고가 3,580만원 설정 (N Line HTRAC 4WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,580만 (HTRAC 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 싼타페' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSantafePriceInput(35460000);
                        updateOfficialPrice(35460000, '현대 싼타페');
                        onSuccessNotice('현대 싼타페 출고가 3,546만원 설정 (익스클루시브 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      3,546만 (익스클루시브 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSantafePriceInput(37940000);
                        updateOfficialPrice(37940000, '현대 싼타페');
                        onSuccessNotice('현대 싼타페 출고가 3,794만원 설정 (프레스티지)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      3,794만 (프레스티지)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSantafePriceInput(43730000);
                        updateOfficialPrice(43730000, '현대 싼타페');
                        onSuccessNotice('현대 싼타페 출고가 4,373만원 설정 (캘리그래피 HTRAC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      4,373만 (캘리그래피 HTRAC)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 팰리세이드' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPalisadePriceInput(43830000);
                        updateOfficialPrice(43830000, '현대 팰리세이드');
                        onSuccessNotice('현대 팰리세이드 출고가 4,383만원 설정 (2.5 가솔린 익스클루시브 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      4,383만 (가솔린 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPalisadePriceInput(53820000);
                        updateOfficialPrice(53820000, '현대 팰리세이드');
                        onSuccessNotice('현대 팰리세이드 출고가 5,382만원 설정 (프레스티지 2.5 터보 하이브리드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      5,382만 (프레스티지 HEV)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPalisadePriceInput(63260000);
                        updateOfficialPrice(63260000, '현대 팰리세이드');
                        onSuccessNotice('현대 팰리세이드 출고가 6,326만원 설정 (캘리그래피 하이브리드 HTRAC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      6,326만 (캘리그래피 HEV)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 스타리아' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setStariaPriceInput(28470000);
                        updateOfficialPrice(28470000, '현대 스타리아');
                        onSuccessNotice('현대 스타리아 출고가 2,847만원 설정 (모던 3.5 LPi/2.2 디젤 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      2,847만 (일반 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStariaPriceInput(34330000);
                        updateOfficialPrice(34330000, '현대 스타리아');
                        onSuccessNotice('현대 스타리아 출고가 3,433만원 설정 (1.6 터보 하이브리드 대표)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      3,433만 (하이브리드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStariaPriceInput(52500000);
                        updateOfficialPrice(52500000, '현대 스타리아');
                        onSuccessNotice('현대 스타리아 출고가 5,250만원 설정 (더 뉴 스타리아 EV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      5,250만 (스타리아 EV)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 캐스퍼' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCasperPriceInput(14600000);
                        updateOfficialPrice(14600000, '현대 캐스퍼');
                        onSuccessNotice('현대 캐스퍼 출고가 1,460만원 설정 (1.0 가솔린 스마트 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      1,460만 (스마트 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCasperPriceInput(16800000);
                        updateOfficialPrice(16800000, '현대 캐스퍼');
                        onSuccessNotice('현대 캐스퍼 출고가 1,680만원 설정 (디 에센셜 대표)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      1,680만 (디 에센셜)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCasperPriceInput(19800000);
                        updateOfficialPrice(19800000, '현대 캐스퍼');
                        onSuccessNotice('현대 캐스퍼 출고가 1,980만원 설정 (인스퍼레이션 터보)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      1,980만 (인스퍼레이션)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 쏘나타 택시' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSonataTaxiPriceInput(24800000);
                        updateOfficialPrice(24800000, '현대 쏘나타 택시');
                        onSuccessNotice('쏘나타 택시 출고가 2,480만원 설정 (비즈니스 면세)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      2,480만 (비즈니스 면세)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSonataTaxiPriceInput(26900000);
                        updateOfficialPrice(26900000, '현대 쏘나타 택시');
                        onSuccessNotice('쏘나타 택시 출고가 2,690만원 설정 (VIP 모범)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,690만 (VIP 모범)
                    </button>
                  </>
                ) : selectedPriceModel === '현대 유니버스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setUniversePriceInput(195000000);
                        updateOfficialPrice(195000000, '현대 유니버스');
                        onSuccessNotice('현대 유니버스 출고가 1억 9,500만원 설정 (스탠다드 45석)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 9,500만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUniversePriceInput(218000000);
                        updateOfficialPrice(218000000, '현대 유니버스');
                        onSuccessNotice('현대 유니버스 출고가 2억 1,800만원 설정 (프레스티지 우등 28석 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 font-bold min-h-[36px]"
                    >
                      2억 1,800만 (우등 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUniversePriceInput(245000000);
                        updateOfficialPrice(245000000, '현대 유니버스');
                        onSuccessNotice('현대 유니버스 출고가 2억 4,500만원 설정 (노블 프리미엄 21석)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      2억 4,500만 (프리미엄)
                    </button>
                  </>
                ) : selectedPriceModel === '스카니아 투어링' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setScaniaTouringPriceInput(229000000);
                        updateOfficialPrice(229000000, '스카니아 투어링');
                        onSuccessNotice('스카니아 투어링 출고가 2억 2,900만원 설정 (HD 스탠다드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2억 2,900만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScaniaTouringPriceInput(248000000);
                        updateOfficialPrice(248000000, '스카니아 투어링');
                        onSuccessNotice('스카니아 투어링 출고가 2억 4,800만원 설정 (HD 우등 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 font-bold min-h-[36px]"
                    >
                      2억 4,800만 (우등 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScaniaTouringPriceInput(278000000);
                        updateOfficialPrice(278000000, '스카니아 투어링');
                        onSuccessNotice('스카니아 투어링 출고가 2억 7,800만원 설정 (럭셔리 스위트 VIP)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      2억 7,800만 (VIP 스위트)
                    </button>
                  </>
                ) : selectedPriceModel === '볼보 9700' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setVolvo9700PriceInput(242000000);
                        updateOfficialPrice(242000000, '볼보 9700');
                        onSuccessNotice('볼보 9700 출고가 2억 4,200만원 설정 (스탠다드 우등)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2억 4,200만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVolvo9700PriceInput(265000000);
                        updateOfficialPrice(265000000, '볼보 9700');
                        onSuccessNotice('볼보 9700 출고가 2억 6,500만원 설정 (DD 3축 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      2억 6,500만 (9700 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVolvo9700PriceInput(298000000);
                        updateOfficialPrice(298000000, '볼보 9700');
                        onSuccessNotice('볼보 9700 출고가 2억 9,800만원 설정 (DD 황실 스위트 VIP)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      2억 9,800만 (DD 스위트)
                    </button>
                  </>
                ) : selectedPriceModel === '만 라이온스 코치' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setManLionsCoachPriceInput(235000000);
                        updateOfficialPrice(235000000, '만 라이온스 코치');
                        onSuccessNotice('만 라이온스 코치 출고가 2억 3,500만원 설정 (스탠다드 우등)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2억 3,500만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setManLionsCoachPriceInput(254000000);
                        updateOfficialPrice(254000000, '만 라이온스 코치');
                        onSuccessNotice('만 라이온스 코치 출고가 2억 5,400만원 설정 (유로6 3축 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-300 font-bold min-h-[36px]"
                    >
                      2억 5,400만 (라이온스 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setManLionsCoachPriceInput(282000000);
                        updateOfficialPrice(282000000, '만 라이온스 코치');
                        onSuccessNotice('만 라이온스 코치 출고가 2억 8,200만원 설정 (R08 럭셔리 스위트 VIP)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      2억 8,200만 (R08 VIP)
                    </button>
                  </>
                ) : selectedPriceModel === '쉐보레 트랙스 크로스오버' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setTraxPriceInput(21880000);
                        updateOfficialPrice(21880000, '쉐보레 트랙스 크로스오버');
                        onSuccessNotice('트랙스 출고가 2,188만원 설정 (LS 엔트리)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,188만 (LS 기본)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTraxPriceInput(25300000);
                        updateOfficialPrice(25300000, '쉐보레 트랙스 크로스오버');
                        onSuccessNotice('트랙스 출고가 2,530만원 설정 (RS/ACTIV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,530만 (RS 스포츠)
                    </button>
                  </>
                ) : selectedPriceModel === '쉐보레 트레일블레이저' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setTrailblazerPriceInput(27990000);
                        updateOfficialPrice(27990000, '쉐보레 트레일블레이저');
                        onSuccessNotice('트레일블레이저 출고가 2,799만원 설정 (Premier)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,799만 (Premier)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTrailblazerPriceInput(30990000);
                        updateOfficialPrice(30990000, '쉐보레 트레일블레이저');
                        onSuccessNotice('트레일블레이저 출고가 3,099만원 설정 (ACTIV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,099만 (ACTIV)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTrailblazerPriceInput(31990000);
                        updateOfficialPrice(31990000, '쉐보레 트레일블레이저');
                        onSuccessNotice('트레일블레이저 출고가 3,199만원 설정 (RS 투톤)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-yellow-300 min-h-[36px]"
                    >
                      3,199만 (RS 투톤)
                    </button>
                  </>
                ) : selectedPriceModel === '뷰익 엘렉트라 E7' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setElectraPriceInput(48000000);
                        updateOfficialPrice(48000000, '뷰익 엘렉트라 E7');
                        onSuccessNotice('뷰익 엘렉트라 E7 출고가 4,800만원 설정 (프리퍼드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,800만 (프리퍼드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setElectraPriceInput(55000000);
                        updateOfficialPrice(55000000, '뷰익 엘렉트라 E7');
                        onSuccessNotice('뷰익 엘렉트라 E7 출고가 5,500만원 설정 (아베니르)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,500만 (아베니르 플래그십)
                    </button>
                  </>
                ) : selectedPriceModel === '르노 필랑트' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setFilantePriceInput(35000000);
                        updateOfficialPrice(35000000, '르노 필랑트');
                        onSuccessNotice('필랑트 출고가 3,500만원 설정');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,500만 (엔트리)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFilantePriceInput(42000000);
                        updateOfficialPrice(42000000, '르노 필랑트');
                        onSuccessNotice('필랑트 출고가 4,200만원 설정');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,200만 (알핀 플래그십)
                    </button>
                  </>
                ) : selectedPriceModel === '르노 그랑 콜레오스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setKoleosPriceInput(37770000);
                        updateOfficialPrice(37770000, '르노 그랑 콜레오스');
                        onSuccessNotice('그랑 콜레오스 출고가 3,777만원 설정 (테크노)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,777만 (테크노 엔트리)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setKoleosPriceInput(41520000);
                        updateOfficialPrice(41520000, '르노 그랑 콜레오스');
                        onSuccessNotice('그랑 콜레오스 출고가 4,152만원 설정 (아이코닉)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      4,152만 (아이코닉 베스트)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setKoleosPriceInput(43520000);
                        updateOfficialPrice(43520000, '르노 그랑 콜레오스');
                        onSuccessNotice('그랑 콜레오스 출고가 4,352만원 설정 (에스프리 알핀)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,352만 (알핀 플래그십)
                    </button>
                  </>
                ) : selectedPriceModel === '르노 아르카나' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setArkanaPriceInput(28450000);
                        updateOfficialPrice(28450000, '르노 아르카나');
                        onSuccessNotice('아르카나 출고가 2,845만원 설정 (테크노)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,845만 (테크노 엔트리)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArkanaPriceInput(31020000);
                        updateOfficialPrice(31020000, '르노 아르카나');
                        onSuccessNotice('아르카나 출고가 3,102만원 설정 (아이코닉)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      3,102만 (아이코닉 베스트)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArkanaPriceInput(34010000);
                        updateOfficialPrice(34010000, '르노 아르카나');
                        onSuccessNotice('아르카나 출고가 3,401만원 설정 (에스프리 알핀)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,401만 (에스프리 알핀)
                    </button>
                  </>
                ) : selectedPriceModel === '포드 익스플로러' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setFordPriceInput(64000000);
                        updateOfficialPrice(64000000, '포드 익스플로러');
                        onSuccessNotice('포드 익스플로러 출고가 6,400만원 설정 (리미티드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,400만 (리미티드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFordPriceInput(68600000);
                        updateOfficialPrice(68600000, '포드 익스플로러');
                        onSuccessNotice('포드 익스플로러 출고가 6,860만원 설정 (플래티넘 4WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,860만 (플래티넘 4WD)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFordPriceInput(73000000);
                        updateOfficialPrice(73000000, '포드 익스플로러');
                        onSuccessNotice('포드 익스플로러 출고가 7,300만원 설정 (ST-Line)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,300만 (ST-Line 스포츠)
                    </button>
                  </>
                ) : selectedPriceModel === '폭스바겐 골프' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setGolfPriceInput(35500000);
                        updateOfficialPrice(35500000, '폭스바겐 골프');
                        onSuccessNotice('폭스바겐 골프 출고가 3,550만원 설정 (프리미엄 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,550만 (프리미엄)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGolfPriceInput(39800000);
                        updateOfficialPrice(39800000, '폭스바겐 골프');
                        onSuccessNotice('폭스바겐 골프 출고가 3,980만원 설정 (프레스티지 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,980만 (프레스티지)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGolfPriceInput(44500000);
                        updateOfficialPrice(44500000, '폭스바겐 골프');
                        onSuccessNotice('폭스바겐 골프 출고가 4,450만원 설정 (R-Line GTD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,450만 (R-Line 스포츠)
                    </button>
                  </>
                ) : selectedPriceModel === '폭스바겐 아틀라스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAtlasPriceInput(54000000);
                        updateOfficialPrice(54000000, '폭스바겐 아틀라스');
                        onSuccessNotice('폭스바겐 아틀라스 출고가 5,400만원 설정 (SE)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,400만 (SE 기본)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAtlasPriceInput(59800000);
                        updateOfficialPrice(59800000, '폭스바겐 아틀라스');
                        onSuccessNotice('폭스바겐 아틀라스 출고가 5,980만원 설정 (SEL 프리미엄)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,980만 (SEL 프리미엄)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAtlasPriceInput(64500000);
                        updateOfficialPrice(64500000, '폭스바겐 아틀라스');
                        onSuccessNotice('폭스바겐 아틀라스 출고가 6,450만원 설정 (R-Line 플래그십)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,450만 (R-Line 최상위)
                    </button>
                  </>
                ) : selectedPriceModel === '폭스바겐 ID.5' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setId5PriceInput(56900000);
                        updateOfficialPrice(56900000, '폭스바겐 ID.5');
                        onSuccessNotice('폭스바겐 ID.5 출고가 5,690만원 설정 (Pro Lite)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,690만 (Pro Lite)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setId5PriceInput(60990000);
                        updateOfficialPrice(60990000, '폭스바겐 ID.5');
                        onSuccessNotice('폭스바겐 ID.5 출고가 6,099만원 설정 (Pro 쿠페 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,099만 (Pro 쿠페 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setId5PriceInput(69900000);
                        updateOfficialPrice(69900000, '폭스바겐 ID.5');
                        onSuccessNotice('폭스바겐 ID.5 출고가 6,990만원 설정 (GTX 4MOTION AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,990만 (GTX AWD)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 캠리' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCamryPriceInput(38800000);
                        updateOfficialPrice(38800000, '토요타 캠리');
                        onSuccessNotice('토요타 캠리 출고가 3,880만원 설정 (LE)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,880만 (LE 기본)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCamryPriceInput(44500000);
                        updateOfficialPrice(44500000, '토요타 캠리');
                        onSuccessNotice('토요타 캠리 출고가 4,450만원 설정 (XLE 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,450만 (XLE 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCamryPriceInput(49900000);
                        updateOfficialPrice(49900000, '토요타 캠리');
                        onSuccessNotice('토요타 캠리 출고가 4,990만원 설정 (XSE 스포츠)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,990만 (XSE 스포츠)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 프리우스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPriusPriceInput(39900000);
                        updateOfficialPrice(39900000, '토요타 프리우스');
                        onSuccessNotice('토요타 프리우스 출고가 3,990만원 설정 (HEV LE 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      3,990만 (HEV LE 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPriusPriceInput(43700000);
                        updateOfficialPrice(43700000, '토요타 프리우스');
                        onSuccessNotice('토요타 프리우스 출고가 4,370만원 설정 (HEV XLE)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,370만 (HEV XLE)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPriusPriceInput(49900000);
                        updateOfficialPrice(49900000, '토요타 프리우스');
                        onSuccessNotice('토요타 프리우스 출고가 4,990만원 설정 (PHEV XSE)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      4,990만 (PHEV XSE)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 타코마' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setTacomaPriceInput(58900000);
                        updateOfficialPrice(58900000, '토요타 타코마');
                        onSuccessNotice('토요타 타코마 출고가 5,890만원 설정 (SR5/TRD 스포츠)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,890만 (TRD 스포츠)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTacomaPriceInput(64500000);
                        updateOfficialPrice(64500000, '토요타 타코마');
                        onSuccessNotice('토요타 타코마 출고가 6,450만원 설정 (TRD 오프로드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      6,450만 (TRD 오프로드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTacomaPriceInput(76900000);
                        updateOfficialPrice(76900000, '토요타 타코마');
                        onSuccessNotice('토요타 타코마 출고가 7,690만원 설정 (트레일헌터)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      7,690만 (트레일헌터)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 시에나' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSiennaPriceInput(66500000);
                        updateOfficialPrice(66500000, '토요타 시에나');
                        onSuccessNotice('토요타 시에나 출고가 6,650만원 설정 (XLE FWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,650만 (XLE FWD)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSiennaPriceInput(70500000);
                        updateOfficialPrice(70500000, '토요타 시에나');
                        onSuccessNotice('토요타 시에나 출고가 7,050만원 설정 (XSE AWD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      7,050만 (XSE AWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSiennaPriceInput(76900000);
                        updateOfficialPrice(76900000, '토요타 시에나');
                        onSuccessNotice('토요타 시에나 출고가 7,690만원 설정 (E-Four 플래티넘 VIP)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      7,690만 (플래티넘 VIP)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 알파드' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAlphardPriceInput(89500000);
                        updateOfficialPrice(89500000, '토요타 알파드');
                        onSuccessNotice('토요타 알파드 출고가 8,950만원 설정 (Z 하이브리드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      8,950만 (Z 트림)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAlphardPriceInput(99200000);
                        updateOfficialPrice(99200000, '토요타 알파드');
                        onSuccessNotice('토요타 알파드 출고가 9,920만원 설정 (이그제큐티브 라운지 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      9,920만 (라운지 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAlphardPriceInput(115000000);
                        updateOfficialPrice(115000000, '토요타 알파드');
                        onSuccessNotice('토요타 알파드 출고가 1억 1,500만원 설정 (로얄 라운지 4인승 VIP)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      1억 1,500만 (로얄 4인승 VIP)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 크라운' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCrownPriceInput(56700000);
                        updateOfficialPrice(56700000, '토요타 크라운');
                        onSuccessNotice('토요타 크라운 출고가 5,670만원 설정 (2.5 하이브리드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      5,670만 (2.5 HEV 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCrownPriceInput(61500000);
                        updateOfficialPrice(61500000, '토요타 크라운');
                        onSuccessNotice('토요타 크라운 출고가 6,150만원 설정 (프레셔스 바이톤)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,150만 (바이톤 패키지)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCrownPriceInput(64800000);
                        updateOfficialPrice(64800000, '토요타 크라운');
                        onSuccessNotice('토요타 크라운 출고가 6,480만원 설정 (2.4 듀얼 부스트 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      6,480만 (2.4 듀얼부스트)
                    </button>
                  </>
                ) : selectedPriceModel === '토요타 라브4' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setRav4PriceInput(44500000);
                        updateOfficialPrice(44500000, '토요타 라브4');
                        onSuccessNotice('토요타 라브4 출고가 4,450만원 설정 (XLE 2WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,450만 (XLE 2WD)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRav4PriceInput(46800000);
                        updateOfficialPrice(46800000, '토요타 라브4');
                        onSuccessNotice('토요타 라브4 출고가 4,680만원 설정 (XLE AWD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      4,680만 (XLE AWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRav4PriceInput(53800000);
                        updateOfficialPrice(53800000, '토요타 라브4');
                        onSuccessNotice('토요타 라브4 출고가 5,380만원 설정 (리미티드·GR 스포츠)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      5,380만 (리미티드·GR 스포츠)
                    </button>
                  </>
                ) : selectedPriceModel === '혼다 PCX' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPcxPriceInput(3900000);
                        updateOfficialPrice(3900000, '혼다 PCX');
                        onSuccessNotice('혼다 PCX 출고가 390만원 설정 (스탠다드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      390만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPcxPriceInput(4350000);
                        updateOfficialPrice(4350000, '혼다 PCX');
                        onSuccessNotice('혼다 PCX 출고가 435만원 설정 (공식 권장가)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 font-bold min-h-[36px]"
                    >
                      435만 (공식 권장)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPcxPriceInput(4800000);
                        updateOfficialPrice(4800000, '혼다 PCX');
                        onSuccessNotice('혼다 PCX 출고가 480만원 설정 (맥딜리버리 라이더 에디션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      480만 (라이더 패키지)
                    </button>
                  </>
                ) : selectedPriceModel === '혼다 어코드' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAccordPriceInput(43900000);
                        updateOfficialPrice(43900000, '혼다 어코드');
                        onSuccessNotice('혼다 어코드 출고가 4,390만원 설정 (1.5 터보 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,390만 (1.5 터보)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccordPriceInput(53400000);
                        updateOfficialPrice(53400000, '혼다 어코드');
                        onSuccessNotice('혼다 어코드 출고가 5,340만원 설정 (하이브리드 투어링 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 font-bold min-h-[36px]"
                    >
                      5,340만 (e:HEV 투어링 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccordPriceInput(55900000);
                        updateOfficialPrice(55900000, '혼다 어코드');
                        onSuccessNotice('혼다 어코드 출고가 5,590만원 설정 (어번 블랙 에디션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      5,590만 (어번 블랙 에디션)
                    </button>
                  </>
                ) : selectedPriceModel === '혼다 CR-V' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCrvPriceInput(41900000);
                        updateOfficialPrice(41900000, '혼다 CR-V');
                        onSuccessNotice('혼다 CR-V 출고가 4,190만원 설정 (1.5 터보 2WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,190만 (1.5 터보)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCrvPriceInput(52400000);
                        updateOfficialPrice(52400000, '혼다 CR-V');
                        onSuccessNotice('혼다 CR-V 출고가 5,240만원 설정 (e:HEV 2WD 투어링 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 font-bold min-h-[36px]"
                    >
                      5,240만 (e:HEV 2WD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCrvPriceInput(55900000);
                        updateOfficialPrice(55900000, '혼다 CR-V');
                        onSuccessNotice('혼다 CR-V 출고가 5,590만원 설정 (e:HEV 4WD 투어링)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      5,590만 (e:HEV 4WD AWD)
                    </button>
                  </>
                ) : selectedPriceModel === '혼다 파일럿' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPilotPriceInput(66900000);
                        updateOfficialPrice(66900000, '혼다 파일럿');
                        onSuccessNotice('혼다 파일럿 출고가 6,690만원 설정 (투어링 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,690만 (투어링)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPilotPriceInput(69900000);
                        updateOfficialPrice(69900000, '혼다 파일럿');
                        onSuccessNotice('혼다 파일럿 출고가 6,990만원 설정 (엘리트 공식 대표)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 font-bold min-h-[36px]"
                    >
                      6,990만 (엘리트 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPilotPriceInput(70900000);
                        updateOfficialPrice(70900000, '혼다 파일럿');
                        onSuccessNotice('혼다 파일럿 출고가 7,090만원 설정 (블랙 에디션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      7,090만 (블랙 에디션)
                    </button>
                  </>
                ) : selectedPriceModel === 'GMC 아카디아' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAcadiaPriceInput(66900000);
                        updateOfficialPrice(66900000, 'GMC 아카디아');
                        onSuccessNotice('GMC 아카디아 출고가 6,690만원 설정 (엘레베이션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,690만 (엘레베이션)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAcadiaPriceInput(72900000);
                        updateOfficialPrice(72900000, 'GMC 아카디아');
                        onSuccessNotice('GMC 아카디아 출고가 7,290만원 설정 (AT4 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      7,290만 (AT4 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAcadiaPriceInput(82500000);
                        updateOfficialPrice(82500000, 'GMC 아카디아');
                        onSuccessNotice('GMC 아카디아 출고가 8,250만원 설정 (드날리 얼티밋)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      8,250만 (드날리 얼티밋)
                    </button>
                  </>
                ) : selectedPriceModel === 'GMC 시에라' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSierraPriceInput(93300000);
                        updateOfficialPrice(93300000, 'GMC 시에라');
                        onSuccessNotice('GMC 시에라 출고가 9,330만원 설정 (드날리 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      9,330만 (드날리 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSierraPriceInput(95000000);
                        updateOfficialPrice(95000000, 'GMC 시에라');
                        onSuccessNotice('GMC 시에라 출고가 9,500만원 설정 (드날리-X 스페셜)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      9,500만 (드날리-X)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSierraPriceInput(105000000);
                        updateOfficialPrice(105000000, 'GMC 시에라');
                        onSuccessNotice('GMC 시에라 출고가 1억 500만원 설정 (드날리 얼티밋)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 500만 (얼티밋)
                    </button>
                  </>
                ) : selectedPriceModel === 'GMC 캐니언' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCanyonPriceInput(56900000);
                        updateOfficialPrice(56900000, 'GMC 캐니언');
                        onSuccessNotice('GMC 캐니언 출고가 5,690만원 설정 (엘레베이션 4WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,690만 (엘레베이션)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCanyonPriceInput(64900000);
                        updateOfficialPrice(64900000, 'GMC 캐니언');
                        onSuccessNotice('GMC 캐니언 출고가 6,490만원 설정 (AT4X 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      6,490만 (AT4X 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCanyonPriceInput(76900000);
                        updateOfficialPrice(76900000, 'GMC 캐니언');
                        onSuccessNotice('GMC 캐니언 출고가 7,690만원 설정 (AT4X AEV 에디션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,690만 (AEV 에디션)
                    </button>
                  </>
                ) : selectedPriceModel === 'GMC 허머EV' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setHummerEvPriceInput(135000000);
                        updateOfficialPrice(135000000, 'GMC 허머EV');
                        onSuccessNotice('GMC 허머EV 출고가 1억 3,500만원 설정 (EV2X 듀얼 모터)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 3,500만 (EV2X)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHummerEvPriceInput(149000000);
                        updateOfficialPrice(149000000, 'GMC 허머EV');
                        onSuccessNotice('GMC 허머EV 출고가 1억 4,900만원 설정 (EV3X 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      1억 4,900만 (EV3X 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHummerEvPriceInput(165000000);
                        updateOfficialPrice(165000000, 'GMC 허머EV');
                        onSuccessNotice('GMC 허머EV 출고가 1억 6,500만원 설정 (에디션 1)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 6,500만 (에디션 1)
                    </button>
                  </>
                ) : selectedPriceModel === '캐딜락 에스컬레이드' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEscaladePriceInput(159000000);
                        updateOfficialPrice(159000000, '캐딜락 에스컬레이드');
                        onSuccessNotice('캐딜락 에스컬레이드 출고가 1억 5,900만원 설정 (스포츠 플래티넘 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      1억 5,900만 (플래티넘 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEscaladePriceInput(168000000);
                        updateOfficialPrice(168000000, '캐딜락 에스컬레이드');
                        onSuccessNotice('캐딜락 에스컬레이드 출고가 1억 6,800만원 설정 (ESV 롱휠베이스)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 6,800만 (ESV 롱바디)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEscaladePriceInput(185000000);
                        updateOfficialPrice(185000000, '캐딜락 에스컬레이드');
                        onSuccessNotice('캐딜락 에스컬레이드 출고가 1억 8,500만원 설정 (V-시리즈 슈퍼차저)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-400 font-bold min-h-[36px]"
                    >
                      1억 8,500만 (에스컬레이드-V)
                    </button>
                  </>
                ) : selectedPriceModel === '테슬라 모델3 하이랜드' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setModel3PriceInput(51990000);
                        updateOfficialPrice(51990000, '테슬라 모델3 하이랜드');
                        onSuccessNotice('테슬라 모델3 하이랜드 출고가 5,199만원 설정 (RWD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      5,199만 (RWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModel3PriceInput(59990000);
                        updateOfficialPrice(59990000, '테슬라 모델3 하이랜드');
                        onSuccessNotice('테슬라 모델3 하이랜드 출고가 5,999만원 설정 (롱 레인지 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      5,999만 (롱 레인지)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModel3PriceInput(69390000);
                        updateOfficialPrice(69390000, '테슬라 모델3 하이랜드');
                        onSuccessNotice('테슬라 모델3 하이랜드 출고가 6,939만원 설정 (퍼포먼스)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,939만 (퍼포먼스)
                    </button>
                  </>
                ) : selectedPriceModel === '테슬라 모델 Y' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setModelYPriceInput(52990000);
                        updateOfficialPrice(52990000, '테슬라 모델 Y');
                        onSuccessNotice('테슬라 모델 Y 출고가 5,299만원 설정 (RWD 주니퍼 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      5,299만 (RWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModelYPriceInput(63140000);
                        updateOfficialPrice(63140000, '테슬라 모델 Y');
                        onSuccessNotice('테슬라 모델 Y 출고가 6,314만원 설정 (롱 레인지 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,314만 (롱 레인지)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModelYPriceInput(72990000);
                        updateOfficialPrice(72990000, '테슬라 모델 Y');
                        onSuccessNotice('테슬라 모델 Y 출고가 7,299만원 설정 (퍼포먼스 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,299만 (퍼포먼스)
                    </button>
                  </>
                ) : selectedPriceModel === 'BMW 5시리즈' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBmw5PriceInput(68800000);
                        updateOfficialPrice(68800000, 'BMW 5시리즈');
                        onSuccessNotice('BMW 5시리즈 출고가 6,880만원 설정 (520i 가솔린)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-blue-400 font-bold min-h-[36px]"
                    >
                      6,880만 (520i 가솔린)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmw5PriceInput(84200000);
                        updateOfficialPrice(84200000, 'BMW 5시리즈');
                        onSuccessNotice('BMW 5시리즈 출고가 8,420만원 설정 (530i xDrive)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      8,420만 (530i)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmw5PriceInput(93900000);
                        updateOfficialPrice(93900000, 'BMW 5시리즈');
                        onSuccessNotice('BMW 5시리즈 출고가 9,390만원 설정 (i5 순수 전기)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      9,390만 (i5 전기)
                    </button>
                  </>
                ) : selectedPriceModel === 'BMW X4' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwX4PriceInput(71800000);
                        updateOfficialPrice(71800000, 'BMW X4');
                        onSuccessNotice('BMW X4 출고가 7,180만원 설정 (xDrive20i xLine)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,180만 (xLine)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwX4PriceInput(75200000);
                        updateOfficialPrice(75200000, 'BMW X4');
                        onSuccessNotice('BMW X4 출고가 7,520만원 설정 (xDrive20i M Sport 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-blue-400 font-bold min-h-[36px]"
                    >
                      7,520만 (M Sport 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwX4PriceInput(104900000);
                        updateOfficialPrice(104900000, 'BMW X4');
                        onSuccessNotice('BMW X4 출고가 1억 490만원 설정 (M40i 3.0 직렬6기통)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      1억 490만 (M40i)
                    </button>
                  </>
                ) : selectedPriceModel === 'BMW i4' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwI4PriceInput(78300000);
                        updateOfficialPrice(78300000, 'BMW i4');
                        onSuccessNotice('BMW i4 출고가 7,830만원 설정 (eDrive40 M Sport 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      7,830만 (eDrive40 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwI4PriceInput(84900000);
                        updateOfficialPrice(84900000, 'BMW i4');
                        onSuccessNotice('BMW i4 출고가 8,490만원 설정 (eDrive40 M Sport Pro)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      8,490만 (M Sport Pro)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBmwI4PriceInput(91600000);
                        updateOfficialPrice(91600000, 'BMW i4');
                        onSuccessNotice('BMW i4 출고가 9,160만원 설정 (M50 xDrive 544마력)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-blue-300 min-h-[36px]"
                    >
                      9,160만 (M50 xDrive)
                    </button>
                  </>
                ) : selectedPriceModel === '벤츠 C클래스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzCClassPriceInput(62800000);
                        updateOfficialPrice(62800000, '벤츠 C클래스');
                        onSuccessNotice('벤츠 C클래스 출고가 6,280만원 설정 (C 200 아방가르드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 font-bold min-h-[36px]"
                    >
                      6,280만 (C 200 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzCClassPriceInput(68800000);
                        updateOfficialPrice(68800000, '벤츠 C클래스');
                        onSuccessNotice('벤츠 C클래스 출고가 6,880만원 설정 (C 200 AMG 라인)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,880만 (C 200 AMG 라인)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzCClassPriceInput(76500000);
                        updateOfficialPrice(76500000, '벤츠 C클래스');
                        onSuccessNotice('벤츠 C클래스 출고가 7,650만원 설정 (C 300 4MATIC AMG 라인)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      7,650만 (C 300 4MATIC)
                    </button>
                  </>
                ) : selectedPriceModel === '벤츠 E클래스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEClassPriceInput(73900000);
                        updateOfficialPrice(73900000, '벤츠 E클래스');
                        onSuccessNotice('벤츠 E클래스 출고가 7,390만원 설정 (E 200 아방가르드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 font-bold min-h-[36px]"
                    >
                      7,390만 (E 200 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEClassPriceInput(89900000);
                        updateOfficialPrice(89900000, '벤츠 E클래스');
                        onSuccessNotice('벤츠 E클래스 출고가 8,990만원 설정 (E 300 4MATIC AMG 라인)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      8,990만 (E 300 AMG 라인)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEClassPriceInput(123000000);
                        updateOfficialPrice(123000000, '벤츠 E클래스');
                        onSuccessNotice('벤츠 E클래스 출고가 1억 2,300만원 설정 (E 450 4MATIC 익스클루시브)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      1억 2,300만 (E 450)
                    </button>
                  </>
                ) : selectedPriceModel === '벤츠 GLB' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzGlbPriceInput(62800000);
                        updateOfficialPrice(62800000, '벤츠 GLB');
                        onSuccessNotice('벤츠 GLB 출고가 6,280만원 설정 (GLB 200 가솔린 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 font-bold min-h-[36px]"
                    >
                      6,280만 (GLB 200 가솔린)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzGlbPriceInput(69800000);
                        updateOfficialPrice(69800000, '벤츠 GLB');
                        onSuccessNotice('벤츠 GLB 출고가 6,980만원 설정 (GLB 250 4MATIC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      6,980만 (GLB 250 4MATIC)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzGlbPriceInput(82900000);
                        updateOfficialPrice(82900000, '벤츠 GLB');
                        onSuccessNotice('벤츠 GLB 출고가 8,290만원 설정 (AMG GLB 35 4MATIC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      8,290만 (AMG GLB 35)
                    </button>
                  </>
                ) : selectedPriceModel === '벤츠 EQS' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEqsPriceInput(163900000);
                        updateOfficialPrice(163900000, '벤츠 EQS');
                        onSuccessNotice('벤츠 EQS 출고가 1억 6,390만원 설정 (EQS 450+ 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 font-bold min-h-[36px]"
                    >
                      1억 6,390만 (EQS 450+)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEqsPriceInput(179000000);
                        updateOfficialPrice(179000000, '벤츠 EQS');
                        onSuccessNotice('벤츠 EQS 출고가 1억 7,900만원 설정 (EQS 450 4MATIC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 7,900만 (450 4MATIC)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBenzEqsPriceInput(198000000);
                        updateOfficialPrice(198000000, '벤츠 EQS');
                        onSuccessNotice('벤츠 EQS 출고가 1억 9,800만원 설정 (EQS 580 4MATIC)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      1억 9,800만 (EQS 580)
                    </button>
                  </>
                ) : selectedPriceModel === '렉서스 ES' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusEsPriceInput(68900000);
                        updateOfficialPrice(68900000, '렉서스 ES');
                        onSuccessNotice('렉서스 ES 출고가 6,890만원 설정 (ES 350h 하이브리드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 font-bold min-h-[36px]"
                    >
                      6,890만 (350h 하이브리드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusEsPriceInput(74900000);
                        updateOfficialPrice(74900000, '렉서스 ES');
                        onSuccessNotice('렉서스 ES 출고가 7,490만원 설정 (ES 350e 순수 전기 EV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      7,490만 (350e 순수 전기)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusEsPriceInput(83900000);
                        updateOfficialPrice(83900000, '렉서스 ES');
                        onSuccessNotice('렉서스 ES 출고가 8,390만원 설정 (ES 500e DIRECT4 VIP EV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      8,390만 (500e AWD EV)
                    </button>
                  </>
                ) : selectedPriceModel === '렉서스 RX' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusRxPriceInput(97400000);
                        updateOfficialPrice(97400000, '렉서스 RX');
                        onSuccessNotice('렉서스 RX 출고가 9,740만원 설정 (RX 350h 럭셔리 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 font-bold min-h-[36px]"
                    >
                      9,740만 (350h 하이브리드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusRxPriceInput(109300000);
                        updateOfficialPrice(109300000, '렉서스 RX');
                        onSuccessNotice('렉서스 RX 출고가 1억 930만원 설정 (RX 450h+ PHEV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      1억 930만 (450h+ PHEV)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusRxPriceInput(116800000);
                        updateOfficialPrice(116800000, '렉서스 RX');
                        onSuccessNotice('렉서스 RX 출고가 1억 1,680만원 설정 (RX 500h F SPORT)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      1억 1,680만 (500h F SPORT)
                    </button>
                  </>
                ) : selectedPriceModel === '렉서스 LX' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusLxPriceInput(148000000);
                        updateOfficialPrice(148000000, '렉서스 LX');
                        onSuccessNotice('렉서스 LX 출고가 1억 4,800만원 설정 (LX 500d 럭셔리)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1억 4,800만 (500d 럭셔리)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusLxPriceInput(158000000);
                        updateOfficialPrice(158000000, '렉서스 LX');
                        onSuccessNotice('렉서스 LX 출고가 1억 5,800만원 설정 (LX 500d·600 오토만 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      1억 5,800만 (오토만 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLexusLxPriceInput(182000000);
                        updateOfficialPrice(182000000, '렉서스 LX');
                        onSuccessNotice('렉서스 LX 출고가 1억 8,200만원 설정 (LX 600 VIP 4인승)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      1억 8,200만 (LX 600 VIP 4인승)
                    </button>
                  </>
                ) : selectedPriceModel === '아우디 A6' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setAudiA6PriceInput(72400000);
                        updateOfficialPrice(72400000, '아우디 A6');
                        onSuccessNotice('아우디 A6 출고가 7,240만원 설정 (45 TFSI 콰트로)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 font-bold min-h-[36px]"
                    >
                      7,240만 (45 TFSI 콰트로)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAudiA6PriceInput(79400000);
                        updateOfficialPrice(79400000, '아우디 A6');
                        onSuccessNotice('아우디 A6 출고가 7,940만원 설정 (45 TFSI 프리미엄)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      7,940만 (프리미엄)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAudiA6PriceInput(91500000);
                        updateOfficialPrice(91500000, '아우디 A6');
                        onSuccessNotice('아우디 A6 출고가 9,150만원 설정 (55 TFSI S라인)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      9,150만 (55 TFSI S라인)
                    </button>
                  </>
                ) : selectedPriceModel === '기아 모닝' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMorningPriceInput(13250000);
                        updateOfficialPrice(13250000, '기아 모닝');
                        onSuccessNotice('기아 모닝 출고가 1,325만원 설정 (트렌디)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      1,325만 (트렌디)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMorningPriceInput(13950000);
                        updateOfficialPrice(13950000, '기아 모닝');
                        onSuccessNotice('기아 모닝 출고가 1,395만원 설정 (프레스티지 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 font-bold min-h-[36px]"
                    >
                      1,395만 (프레스티지 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMorningPriceInput(16550000);
                        updateOfficialPrice(16550000, '기아 모닝');
                        onSuccessNotice('기아 모닝 출고가 1,655만원 설정 (시그니처 GT-line)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      1,655만 (GT-line)
                    </button>
                  </>
                ) : selectedPriceModel === '기아 셀토스' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSeltosPriceInput(22900000);
                        updateOfficialPrice(22900000, '기아 셀토스');
                        onSuccessNotice('기아 셀토스 출고가 2,290만원 설정 (트렌디 1.6 터보)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      2,290만 (트렌디)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSeltosPriceInput(24800000);
                        updateOfficialPrice(24800000, '기아 셀토스');
                        onSuccessNotice('기아 셀토스 출고가 2,480만원 설정 (프레스티지 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 font-bold min-h-[36px]"
                    >
                      2,480만 (프레스티지 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSeltosPriceInput(29900000);
                        updateOfficialPrice(29900000, '기아 셀토스');
                        onSuccessNotice('기아 셀토스 출고가 2,990만원 설정 (시그니처 X-Line 4WD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      2,990만 (X-Line 4WD)
                    </button>
                  </>
                ) : selectedPriceModel === '기아 EV4' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEv4PriceInput(41920000);
                        updateOfficialPrice(41920000, '기아 EV4');
                        onSuccessNotice('기아 EV4 출고가 4,192만원 설정 (에어 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      4,192만 (에어 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEv4PriceInput(46690000);
                        updateOfficialPrice(46690000, '기아 EV4');
                        onSuccessNotice('기아 EV4 출고가 4,669만원 설정 (어스 롱레인지)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      4,669만 (어스)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEv4PriceInput(50430000);
                        updateOfficialPrice(50430000, '기아 EV4');
                        onSuccessNotice('기아 EV4 출고가 5,043만원 설정 (GT-line 최상위)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      5,043만 (GT-line)
                    </button>
                  </>
                ) : selectedPriceModel === '기아 PV5' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setPv5PriceInput(42000000);
                        updateOfficialPrice(42000000, '기아 PV5');
                        onSuccessNotice('기아 PV5 출고가 4,200만원 설정 (카고 스탠다드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      4,200만 (카고 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPv5PriceInput(45400000);
                        updateOfficialPrice(45400000, '기아 PV5');
                        onSuccessNotice('기아 PV5 출고가 4,540만원 설정 (패신저 5인승 롱레인지)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      4,540만 (패신저 인기)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPv5PriceInput(47090000);
                        updateOfficialPrice(47090000, '기아 PV5');
                        onSuccessNotice('기아 PV5 출고가 4,709만원 설정 (하이루프 풀옵션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      4,709만 (하이루프 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === 'BYD 돌핀' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBydDolphinPriceInput(29800000);
                        updateOfficialPrice(29800000, 'BYD 돌핀');
                        onSuccessNotice('BYD 돌핀 출고가 2,980만원 설정 (액티브 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      2,980만 (액티브 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydDolphinPriceInput(32500000);
                        updateOfficialPrice(32500000, 'BYD 돌핀');
                        onSuccessNotice('BYD 돌핀 출고가 3,250만원 설정 (다이나믹 롱레인지)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      3,250만 (다이나믹)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydDolphinPriceInput(35800000);
                        updateOfficialPrice(35800000, 'BYD 돌핀');
                        onSuccessNotice('BYD 돌핀 출고가 3,580만원 설정 (디자인 익스텐디드)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      3,580만 (디자인)
                    </button>
                  </>
                ) : selectedPriceModel === 'BYD 씰' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealPriceInput(43900000);
                        updateOfficialPrice(43900000, 'BYD 씰');
                        onSuccessNotice('BYD 씰 출고가 4,390만원 설정 (RWD 라이트)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,390만 (RWD 라이트)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealPriceInput(46900000);
                        updateOfficialPrice(46900000, 'BYD 씰');
                        onSuccessNotice('BYD 씰 출고가 4,690만원 설정 (다이나믹 RWD 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      4,690만 (RWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealPriceInput(52500000);
                        updateOfficialPrice(52500000, 'BYD 씰');
                        onSuccessNotice('BYD 씰 출고가 5,250만원 설정 (퍼포먼스 AWD 530마력)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-blue-300 min-h-[36px]"
                    >
                      5,250만 (AWD 530마력)
                    </button>
                  </>
                ) : selectedPriceModel === 'BYD 씨라이언 7' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion7PriceInput(44900000);
                        updateOfficialPrice(44900000, 'BYD 씨라이언 7');
                        onSuccessNotice('BYD 씨라이언 7 출고가 4,490만원 설정 (RWD 스탠다드 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      4,490만 (RWD 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion7PriceInput(47900000);
                        updateOfficialPrice(47900000, 'BYD 씨라이언 7');
                        onSuccessNotice('BYD 씨라이언 7 출고가 4,790만원 설정 (다이내믹 플러스)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,790만 (다이내믹+)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion7PriceInput(52900000);
                        updateOfficialPrice(52900000, 'BYD 씨라이언 7');
                        onSuccessNotice('BYD 씨라이언 7 출고가 5,290만원 설정 (엑설런스 AWD 530마력)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-blue-300 min-h-[36px]"
                    >
                      5,290만 (AWD 530마력)
                    </button>
                  </>
                ) : selectedPriceModel === 'BYD 아토 3' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBydAtto3PriceInput(29900000);
                        updateOfficialPrice(29900000, 'BYD 아토 3');
                        onSuccessNotice('BYD 아토 3 출고가 2,990만원 설정 (보조금 특가)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-400 min-h-[36px]"
                    >
                      2,990만 (보조금 특가)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydAtto3PriceInput(31500000);
                        updateOfficialPrice(31500000, 'BYD 아토 3');
                        onSuccessNotice('BYD 아토 3 출고가 3,150만원 설정 (아토 3 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      3,150만 (아토 3 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydAtto3PriceInput(33300000);
                        updateOfficialPrice(33300000, 'BYD 아토 3');
                        onSuccessNotice('BYD 아토 3 출고가 3,330만원 설정 (아토 3 플러스)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-rose-300 min-h-[36px]"
                    >
                      3,330만 (플러스)
                    </button>
                  </>
                ) : selectedPriceModel === 'BYD 씨라이언 06 DM-i' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion06PriceInput(38900000);
                        updateOfficialPrice(38900000, 'BYD 씨라이언 06 DM-i');
                        onSuccessNotice('BYD 씨라이언 06 DM-i 출고가 3,890만원 설정 (어반 120 DM-i)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 font-bold min-h-[36px]"
                    >
                      3,890만 (어반 120 DM-i)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion06PriceInput(42900000);
                        updateOfficialPrice(42900000, 'BYD 씨라이언 06 DM-i');
                        onSuccessNotice('BYD 씨라이언 06 DM-i 출고가 4,290만원 설정 (컴포트 150 DM-i)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      4,290만 (컴포트 150)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBydSealion06PriceInput(46500000);
                        updateOfficialPrice(46500000, 'BYD 씨라이언 06 DM-i');
                        onSuccessNotice('BYD 씨라이언 06 DM-i 출고가 4,650만원 설정 (플래그십)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 min-h-[36px]"
                    >
                      4,650만 (플래그십)
                    </button>
                  </>
                ) : selectedPriceModel === '지커 7X' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr7xPriceInput(52900000);
                        updateOfficialPrice(52900000, '지커 7X');
                        onSuccessNotice('지커 7X 출고가 5,290만원 설정 (후륜 스탠다드 75kWh)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      5,290만 (스탠다드 75kWh)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr7xPriceInput(58900000);
                        updateOfficialPrice(58900000, '지커 7X');
                        onSuccessNotice('지커 7X 출고가 5,890만원 설정 (롱레인지 100kWh)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      5,890만 (롱레인지 100kWh)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr7xPriceInput(64900000);
                        updateOfficialPrice(64900000, '지커 7X');
                        onSuccessNotice('지커 7X 출고가 6,490만원 설정 (퍼포먼스 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      6,490만 (퍼포먼스 AWD)
                    </button>
                  </>
                ) : selectedPriceModel === '지커 007GT' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr007GtPriceInput(51900000);
                        updateOfficialPrice(51900000, '지커 007GT');
                        onSuccessNotice('지커 007GT 출고가 5,190만원 설정 (RWD 75kWh 골든 브릭)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      5,190만 (RWD 75kWh)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr007GtPriceInput(57900000);
                        updateOfficialPrice(57900000, '지커 007GT');
                        onSuccessNotice('지커 007GT 출고가 5,790만원 설정 (롱레인지 RWD 100kWh)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      5,790만 (롱레인지 100kWh)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZeekr007GtPriceInput(65900000);
                        updateOfficialPrice(65900000, '지커 007GT');
                        onSuccessNotice('지커 007GT 출고가 6,590만원 설정 (GT 퍼포먼스 AWD)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      6,590만 (GT 퍼포먼스 AWD)
                    </button>
                  </>
                ) : selectedPriceModel === 'MG ZS EV' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMgZsEvPriceInput(36900000);
                        updateOfficialPrice(36900000, 'MG ZS EV');
                        onSuccessNotice('MG ZS EV 출고가 3,690만원 설정 (Excite 스탠다드 51.1kWh)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      3,690만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMgZsEvPriceInput(39800000);
                        updateOfficialPrice(39800000, 'MG ZS EV');
                        onSuccessNotice('MG ZS EV 출고가 3,980만원 설정 (Exclusive 롱레인지 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-red-400 font-bold min-h-[36px]"
                    >
                      3,980만 (롱레인지 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMgZsEvPriceInput(43900000);
                        updateOfficialPrice(43900000, 'MG ZS EV');
                        onSuccessNotice('MG ZS EV 출고가 4,390만원 설정 (Trophy 커넥트 풀옵션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      4,390만 (Trophy 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === '위안청 쎄아' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setYuanchengSeaPriceInput(45900000);
                        updateOfficialPrice(45900000, '위안청 쎄아');
                        onSuccessNotice('위안청 쎄아 출고가 4,590만원 설정 (카고 스탠다드 66.8kWh)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 min-h-[36px]"
                    >
                      4,590만 (스탠다드)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setYuanchengSeaPriceInput(48500000);
                        updateOfficialPrice(48500000, '위안청 쎄아');
                        onSuccessNotice('위안청 쎄아 출고가 4,850만원 설정 (롱카고 비즈니스 공식)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-400 font-bold min-h-[36px]"
                    >
                      4,850만 (롱카고 공식)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setYuanchengSeaPriceInput(52900000);
                        updateOfficialPrice(52900000, '위안청 쎄아');
                        onSuccessNotice('위안청 쎄아 출고가 5,290만원 설정 (프로 딜리버리 V2L 풀옵션)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 min-h-[36px]"
                    >
                      5,290만 (프로 V2L 풀옵션)
                    </button>
                  </>
                ) : selectedPriceModel === 'EM오토 NO.1' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo1PriceInput(16900000);
                        updateOfficialPrice(16900000, 'EM오토 NO.1');
                        onSuccessNotice('EM오토 NO.1 출고가 1,690만원 설정 (반-SW 내연기관 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      1,690만 (반-SW 내연기관)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo1PriceInput(17900000);
                        updateOfficialPrice(17900000, 'EM오토 NO.1');
                        onSuccessNotice('EM오토 NO.1 출고가 1,790만원 설정 (공식 표준 SDV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      1,790만 (공식 표준)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo1PriceInput(21500000);
                        updateOfficialPrice(21500000, 'EM오토 NO.1');
                        onSuccessNotice('EM오토 NO.1 출고가 2,150만원 설정 (완전-SW 순수전기)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      2,150만 (완전-SW 순수전기)
                    </button>
                  </>
                ) : selectedPriceModel === 'EM오토 NO.2' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo2PriceInput(27900000);
                        updateOfficialPrice(27900000, 'EM오토 NO.2');
                        onSuccessNotice('EM오토 NO.2 출고가 2,790만원 설정 (반-SW 내연기관 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      2,790만 (반-SW 내연기관)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo2PriceInput(29800000);
                        updateOfficialPrice(29800000, 'EM오토 NO.2');
                        onSuccessNotice('EM오토 NO.2 출고가 2,980만원 설정 (공식 표준 SDV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      2,980만 (공식 표준)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo2PriceInput(36500000);
                        updateOfficialPrice(36500000, 'EM오토 NO.2');
                        onSuccessNotice('EM오토 NO.2 출고가 3,650만원 설정 (완전-SW 순수전기)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      3,650만 (완전-SW 순수전기)
                    </button>
                  </>
                ) : selectedPriceModel === 'EM오토 NO.3' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo3PriceInput(51900000);
                        updateOfficialPrice(51900000, 'EM오토 NO.3');
                        onSuccessNotice('EM오토 NO.3 출고가 5,190만원 설정 (반-SW 내연기관 기본)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      5,190만 (반-SW 내연기관)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo3PriceInput(54900000);
                        updateOfficialPrice(54900000, 'EM오토 NO.3');
                        onSuccessNotice('EM오토 NO.3 출고가 5,490만원 설정 (공식 표준 SDV)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      5,490만 (공식 표준)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo3PriceInput(64900000);
                        updateOfficialPrice(64900000, 'EM오토 NO.3');
                        onSuccessNotice('EM오토 NO.3 출고가 6,490만원 설정 (완전-SW 순수전기)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      6,490만 (완전-SW 순수전기)
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo0PriceInput(15400000);
                        updateOfficialPrice(15400000, 'EM오토 NO.0');
                        onSuccessNotice('EM오토 NO.0 출고가 1,540만원 설정 (반-SW 내연기관 밴)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-amber-300 font-bold min-h-[36px]"
                    >
                      1,540만 (반-SW 내연기관)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo0PriceInput(16400000);
                        updateOfficialPrice(16400000, 'EM오토 NO.0');
                        onSuccessNotice('EM오토 NO.0 출고가 1,640만원 설정 (공식 표준 SDV 밴)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-bold min-h-[36px]"
                    >
                      1,640만 (공식 표준)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmNo0PriceInput(19900000);
                        updateOfficialPrice(19900000, 'EM오토 NO.0');
                        onSuccessNotice('EM오토 NO.0 출고가 1,990만원 설정 (완전-SW 순수전기 밴)');
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-emerald-300 min-h-[36px]"
                    >
                      1,990만 (완전-SW 순수전기)
                    </button>
                  </>
                )}
              </div>
            </form>
          </div>

          {/* SECTION 1-B: 발해제국-대한민국 국경세 & 우버 퀘스트 통제실 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <div>
                  <h2 className="text-base font-bold text-white">국경세 & 우버 퀘스트 통제실</h2>
                  <p className="text-xs text-slate-400">
                    발해제국(고양시) ↔ 대한민국 국경 통과세 및 우버 승객 운송 퀘스트 시스템 통제
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                  국고 누적 {imperialTaxTreasuryKRW.toLocaleString()}원 · 일산 {(territoryTaxTotals?.ilsanKRW || 0).toLocaleString()} · 덕양 {(territoryTaxTotals?.deogyangKRW || 0).toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const res = collectTerritoryTaxes('ALL');
                    onSuccessNotice(res.message);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition-colors whitespace-nowrap shadow"
                >
                  🏛️ 황토 전역 세금 걷기
                </button>
                {onOpenTaxCenter && (
                  <button
                    type="button"
                    onClick={() => onOpenTaxCenter('admin')}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    국세청 세정 통제실 열기 ({taxBills.filter((b) => b.status === 'unpaid').length}건 미납)
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Part 1: Border Tax Setter */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">발해제국-대한민국 국경세 조정</span>
                  <span className="text-xs font-mono text-cyan-400 font-bold">
                    현재: {borderTaxKRW.toLocaleString()}원
                  </span>
                </div>
                <form onSubmit={handleBorderTaxUpdate} className="flex gap-2">
                  <input
                    type="number"
                    value={borderTaxInput}
                    onChange={(e) => setBorderTaxInput(Math.max(0, parseInt(e.target.value) || 0))}
                    step={100}
                    className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-xs font-bold"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors shadow"
                  >
                    적용
                  </button>
                </form>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setBorderTaxInput(0);
                      setBorderTaxKRW(0);
                      onSuccessNotice('국경세 0원 (전면 무관세) 적용 완료');
                    }}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300"
                  >
                    0원 (개방)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBorderTaxInput(500);
                      setBorderTaxKRW(500);
                      onSuccessNotice('국경세 500원 (50% 감면) 적용 완료');
                    }}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300"
                  >
                    500원
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBorderTaxInput(1000);
                      setBorderTaxKRW(1000);
                      onSuccessNotice('국경세 표준 1,000원 적용 완료');
                    }}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-cyan-400 font-bold"
                  >
                    1,000원 (표준)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBorderTaxInput(2000);
                      setBorderTaxKRW(2000);
                      onSuccessNotice('국경세 특별 관세 2,000원 적용 완료');
                    }}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300"
                  >
                    2,000원
                  </button>
                </div>
              </div>

              {/* Part 2: Uber Quest Switch */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-300">우버 영업 퀘스트 시스템</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      uberQuestEnabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {uberQuestEnabled ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    승객을 목적지까지 운송하고 보수(최대 95,000원)를 획득하는 우버 모드를 끄거나 켭니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleUberQuestEnabled();
                    onSuccessNotice(`우버 퀘스트 기능이 [${!uberQuestEnabled ? '켜짐' : '꺼짐'}] 상태로 변경되었습니다.`);
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all min-h-[42px] ${
                    uberQuestEnabled
                      ? 'bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow'
                  }`}
                >
                  <Car className="w-4 h-4" />
                  <span>{uberQuestEnabled ? '우버 퀘스트 끄기' : '우버 퀘스트 켜기'}</span>
                </button>
              </div>

              {/* Part 3: McDonald's Delivery Quest Switch */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-red-950/60 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <img src={MCDONALD_LOGO_PATH} alt="맥도날드" className="w-4 h-4 object-contain rounded" />
                      <span className="text-xs font-bold text-white">맥딜리버리 배달 퀘스트</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      deliveryQuestEnabled ? 'bg-red-500/20 text-red-300' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {deliveryQuestEnabled ? '배달 ON' : '배달 OFF'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    맥도날드 매장에서 음식을 픽업하여 배달 완료 시 수익을 얻습니다. (혼다 PCX 오토바이 운전 시 +20% 기동성 보너스)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleDeliveryQuestEnabled();
                    onSuccessNotice(`맥도날드 배달 퀘스트가 [${!deliveryQuestEnabled ? '켜짐' : '꺼짐'}] 상태로 변경되었습니다.`);
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all min-h-[42px] ${
                    deliveryQuestEnabled
                      ? 'bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30'
                      : 'bg-red-600 hover:bg-red-500 text-white shadow'
                  }`}
                >
                  <img src={MCDONALD_LOGO_PATH} alt="맥도날드" className="w-3.5 h-3.5 object-contain" />
                  <span>{deliveryQuestEnabled ? '맥딜리버리 퀘스트 끄기' : '맥딜리버리 퀘스트 켜기'}</span>
                </button>
              </div>

              {/* Part 4: Uber Eats Restaurant Delivery Switch */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-emerald-950/60 space-y-3 flex flex-col justify-between md:col-span-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">🥡</span>
                      <span className="text-xs font-bold text-white">우버잇츠(Uber Eats) 고양시 구글지도 맛집 배달 시스템</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        uberEatsEnabled ? 'bg-[#06C167]/20 text-[#06C167]' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {uberEatsEnabled ? '우버잇츠 ON' : '우버잇츠 OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      구글지도 기반 고양시(일산구·덕양구) 전역 맛집을 우버잇츠로 배달해 수익을 얻습니다. (우버잇츠 기사 직업 +20%, 혼다 PCX +20% 보너스)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleUberEatsEnabled();
                      onSuccessNotice(`우버잇츠 고양시 맛집 배달 모드가 [${!uberEatsEnabled ? '켜짐' : '꺼짐'}] 상태로 변경되었습니다.`);
                    }}
                    className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all min-h-[42px] shrink-0 ${
                      uberEatsEnabled
                        ? 'bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30'
                        : 'bg-[#06C167] hover:bg-emerald-400 text-slate-950 shadow'
                    }`}
                  >
                    <span>{uberEatsEnabled ? '우버잇츠 배달 끄기' : '우버잇츠 배달 켜기'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 1-C: 발해제국 행정구역(일산구/덕양구) 통합 집값 통제실 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Home className="w-5 h-5 text-indigo-400" />
                <div>
                  <h2 className="text-base font-bold text-white">발해제국 행정구역 부동산 통합 집값 정책 통제실</h2>
                  <p className="text-xs text-slate-400">
                    발해제국 수도 [일산구(일산서구·동구 통합)] 및 [덕양구]의 전체 부동산 시세 지수를 실시간 조정합니다.
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-bold">
                실시간 시세 연동
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 일산구 (발해제국 수도) 집값 조정 */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-indigo-950/60 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                      발해제국 수도
                    </span>
                    <span className="text-xs font-bold text-white">일산구 (일산동구·서구 통합)</span>
                  </div>
                  <span className="text-sm font-mono font-extrabold text-indigo-400">
                    {(ilsanPriceIndex * 100).toFixed(0)}% ({ilsanPriceIndex.toFixed(2)}배)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  킨텍스, 호수공원, 주엽·마두·백석 학군지 및 고급 펜트하우스 아파트 통합 시세에 배율이 즉각 적용됩니다.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { label: '0.8x (-20%)', val: 0.8 },
                    { label: '0.9x (-10%)', val: 0.9 },
                    { label: '1.0x (기준)', val: 1.0 },
                    { label: '1.15x (+15%)', val: 1.15 },
                    { label: '1.3x (+30%)', val: 1.3 },
                    { label: '1.5x (+50%)', val: 1.5 },
                    { label: '2.0x (2배 폭등)', val: 2.0 },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => {
                        setDistrictPriceIndex('일산구', preset.val);
                        onSuccessNotice(`일산구(수도) 부동산 시세가 ${(preset.val * 100).toFixed(0)}%로 조정되었습니다.`);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all min-h-[32px] ${
                        Math.abs(ilsanPriceIndex - preset.val) < 0.01
                          ? 'bg-indigo-600 text-white font-bold shadow'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 덕양구 집값 조정 */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-emerald-950/60 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      발해제국 관문
                    </span>
                    <span className="text-xs font-bold text-white">덕양구 (삼송·원흥·화정·지축)</span>
                  </div>
                  <span className="text-sm font-mono font-extrabold text-emerald-400">
                    {(deogyangPriceIndex * 100).toFixed(0)}% ({deogyangPriceIndex.toFixed(2)}배)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  스타필드 고양 인근 대단지, 북한산 뷰 타운하우스, 덕은지구 신축 등 덕양구 전 지역 통합 시세에 반영됩니다.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { label: '0.8x (-20%)', val: 0.8 },
                    { label: '0.9x (-10%)', val: 0.9 },
                    { label: '1.0x (기준)', val: 1.0 },
                    { label: '1.15x (+15%)', val: 1.15 },
                    { label: '1.3x (+30%)', val: 1.3 },
                    { label: '1.5x (+50%)', val: 1.5 },
                    { label: '2.0x (2배 폭등)', val: 2.0 },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => {
                        setDistrictPriceIndex('덕양구', preset.val);
                        onSuccessNotice(`덕양구 부동산 시세가 ${(preset.val * 100).toFixed(0)}%로 조정되었습니다.`);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all min-h-[32px] ${
                        Math.abs(deogyangPriceIndex - preset.val) < 0.01
                          ? 'bg-emerald-600 text-white font-bold shadow'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Developer Salary Distribution */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
              <Banknote className="w-5 h-5 text-amber-400" />
              <div>
                <h2 className="text-base font-bold text-white">개발자 월급 지급 시스템</h2>
                <p className="text-xs text-slate-400">
                  개발자의 무한 자금 금고에서 시민들에게 정기/특별 월급을 즉시 송금합니다.
                </p>
              </div>
            </div>

            {/* Part A: Universal Payout */}
            <div className="p-4 sm:p-5 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-bold text-white">
                    01. 전체 유저 일괄 월급 지급 ({nonDevUsers.length}명 대상)
                  </span>
                </div>
                <span className="text-xs text-amber-400 font-mono">무한 자금 사용</span>
              </div>

              <form onSubmit={handleGiveSalaryToAll} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      1인당 지급 월급 (원)
                    </label>
                    <input
                      type="number"
                      value={allSalaryAmount}
                      onChange={(e) => setAllSalaryAmount(Math.max(100000, parseInt(e.target.value) || 0))}
                      step={500000}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-sm tabular-nums focus:outline-none focus:border-amber-400 min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      월급 지급 사유 / 메모
                    </label>
                    <input
                      type="text"
                      value={allSalaryMemo}
                      onChange={(e) => setAllSalaryMemo(e.target.value)}
                      placeholder="예: 2026년 정기 월급"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400 min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setAllSalaryAmount(3000000)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs"
                  >
                    300만원
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllSalaryAmount(5000000)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs"
                  >
                    500만원
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllSalaryAmount(10000000)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs"
                  >
                    1,000만원
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAllSalaryAmount(22000000);
                      setAllSalaryMemo('쉐보레 트랙스 크로스오버 신차 구매 지원금');
                    }}
                    className="px-2.5 py-1 rounded bg-yellow-950/60 border border-yellow-600/40 text-yellow-300 font-mono text-xs"
                  >
                    2,200만원 (쉐보레 트랙스 신차 지원)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAllSalaryAmount(40000000);
                      setAllSalaryMemo('르노 필랑트 신차 구매 지원금');
                    }}
                    className="px-2.5 py-1 rounded bg-amber-950/60 border border-amber-600/40 text-amber-300 font-mono text-xs"
                  >
                    4,000만원 (르노 필랑트 지원)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAllSalaryAmount(50000000);
                      setAllSalaryMemo('뷰익 엘렉트라 E7 순수전기 SUV 구매 지원금');
                    }}
                    className="px-2.5 py-1 rounded bg-sky-950/60 border border-sky-600/40 text-sky-300 font-mono text-xs"
                  >
                    5,000만원 (뷰익 E7 지원)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAllSalaryAmount(70000000);
                      setAllSalaryMemo('포드 익스플로러 플래티넘 신차 전액 지원금');
                    }}
                    className="px-2.5 py-1 rounded bg-blue-950/60 border border-blue-600/40 text-blue-300 font-mono text-xs"
                  >
                    7,000만원 (포드 익스플로러 신차 지원)
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    전체 시민({nonDevUsers.length}명)에게 {allSalaryAmount.toLocaleString()}원씩 일괄 월급 지급
                  </span>
                </button>
              </form>
            </div>

            {/* Part B: Individual User Payout */}
            <div className="p-4 sm:p-5 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold text-white">02. 개별 유저 지정 월급 지급</span>
                </div>
                <span className="text-xs text-slate-400">특정 시민 선택 송금</span>
              </div>

              <form onSubmit={handleGiveSalaryToUser} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">대상 유저 선택</label>
                    <select
                      value={selectedTargetUser}
                      onChange={(e) => setSelectedTargetUser(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                    >
                      {nonDevUsers.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.nickname} ({u.balance.toLocaleString()}원)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">지급액 (원)</label>
                    <input
                      type="number"
                      value={singleSalaryAmount}
                      onChange={(e) =>
                        setSingleSalaryAmount(Math.max(100000, parseInt(e.target.value) || 0))
                      }
                      step={500000}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-sm tabular-nums focus:outline-none focus:border-cyan-400 min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">지급 사유</label>
                    <input
                      type="text"
                      value={singleSalaryMemo}
                      onChange={(e) => setSingleSalaryMemo(e.target.value)}
                      placeholder="사유 입력"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Send className="w-3.5 h-3.5 text-cyan-400" />
                  <span>지정 유저에게 개인 월급 송금하기</span>
                </button>
              </form>
            </div>
          </div>

          {/* SECTION 3: Developer Market Event Console (User Requirement) */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-white">개발자 시장 이벤트 발행 및 자동차 가격 통제실</h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 font-mono font-bold border border-rose-500/40">
                      NEW FEATURE
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    이벤트에 따라 개발자가 자동차 가격을 자유롭게 인하(할인)하거나 인상할 수 있습니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Real-time Price Impact Matrix across 10 Models */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>이벤트 적용 후 19대 브랜드 35개 차종/이륜차/시외버스 실시간 출고가 현황</span>
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                {(
                  [
                    '현대 아반떼',
                    '현대 쏘나타',
                    '현대 그랜저',
                    '현대 투싼',
                    '현대 싼타페',
                    '현대 팰리세이드',
                    '현대 스타리아',
                    '현대 캐스퍼',
                    '현대 쏘나타 택시',
                    '현대 유니버스',
                    '스카니아 투어링',
                    '볼보 9700',
                    '만 라이온스 코치',
                    '현대 아이오닉5',
                    '현대 아이오닉6',
                    '현대 아이오닉9',
                    'EM오토 NO.0',
                    'EM오토 NO.1',
                    'EM오토 NO.2',
                    'EM오토 NO.3',
                    '기아 모닝',
                    '기아 셀토스',
                    '기아 EV4',
                    '기아 PV5',
                    'BYD 돌핀',
                    'BYD 아토 3',
                    'BYD 씨라이언 06 DM-i',
                    'BYD 씰',
                    'BYD 씨라이언 7',
                    '지커 7X',
                    '지커 007GT',
                    '르노 필랑트',
                    '르노 그랑 콜레오스',
                    '르노 아르카나',
                    '쉐보레 트랙스 크로스오버',
                    '쉐보레 트레일블레이저',
                    '뷰익 엘렉트라 E7',
                    '포드 익스플로러',
                    '폭스바겐 아틀라스',
                    '폭스바겐 골프',
                    '폭스바겐 ID.4',
                    '폭스바겐 ID.5',
                    '토요타 캠리',
                    '토요타 프리우스',
                    '토요타 라브4',
                    '토요타 시에나',
                    '토요타 알파드',
                    '토요타 크라운',
                    '토요타 타코마',
                    '혼다 PCX',
                    '혼다 어코드',
                    '혼다 CR-V',
                    '혼다 파일럿',
                    'GMC 아카디아',
                    'GMC 시에라',
                    'GMC 캐니언',
                    'GMC 허머EV',
                    '캐딜락 에스컬레이드',
                    '테슬라 모델3 하이랜드',
                    '테슬라 모델 Y',
                    'BMW 5시리즈',
                    'BMW X4',
                    'BMW i4',
                    '벤츠 C클래스',
                    '벤츠 E클래스',
                    '벤츠 GLB',
                    '벤츠 EQS',
                    '렉서스 ES',
                    '렉서스 RX',
                    '렉서스 LX',
                    '아우디 A6',
                    'MG ZS EV',
                    '위안청 쎄아',
                  ] as CarModel[]
                ).map((m) => {
                  const b = getModelPriceBreakdown(m);
                  return (
                    <div
                      key={`matrix-${m}`}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1"
                    >
                      <span className="text-[11px] font-bold text-white block truncate">{m}</span>
                      {b.totalAdjustment !== 0 && (
                        <div className="text-[10px] line-through text-slate-500 font-mono">
                          정가 {b.basePrice.toLocaleString()}원
                        </div>
                      )}
                      <div className="text-xs font-black font-mono text-cyan-400 tabular-nums">
                        {b.finalPrice.toLocaleString()}원
                      </div>
                      {b.totalAdjustment !== 0 ? (
                        <span
                          className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold inline-block ${
                            b.totalAdjustment < 0
                              ? 'bg-emerald-950 text-emerald-400'
                              : 'bg-rose-950 text-rose-400'
                          }`}
                        >
                          {b.totalAdjustment < 0
                            ? `${b.totalAdjustment.toLocaleString()}원`
                            : `+${b.totalAdjustment.toLocaleString()}원`}
                        </span>
                      ) : (
                        <span className="text-[9px] text-slate-600 block">정가 판매 중</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick 1-Click Event Launcher Presets */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 block">
                ⚡ 빠른 이벤트 프리셋 즉시 등록:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    createMarketEvent({
                      title: '대발해 건국 기념 전 차종 15% 대특가 환원 세일',
                      description: '대발해제국 건국 경축 주간을 맞아 모든 브랜드 신차 15% 일괄 할인!',
                      badge: '건국 15% 환원',
                      affectedBrand: 'ALL',
                      priceChangeType: 'decrease',
                      priceDelta: 0,
                      percentChange: 15,
                      active: true,
                    });
                    onSuccessNotice('대특가 15% 환원 세일 이벤트가 즉시 전 차종에 적용되었습니다!');
                  }}
                  className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition-all min-h-[44px]"
                >
                  <span className="text-xs font-bold text-emerald-400 block">
                    🎁 전 차종 15% 특별 환원 세일
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    모든 5개 브랜드 출고가 15% 일괄 인하
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    createMarketEvent({
                      title: '포드 익스플로러 출시 기념 700만원 특별 지원금',
                      description: '미국 정통 7인승 대형 SUV 포드 익스플로러 공식 런칭 기념 700만원 통큰 지원!',
                      badge: '포드 700만 지원',
                      affectedBrand: '포드',
                      priceChangeType: 'decrease',
                      priceDelta: 7000000,
                      percentChange: 0,
                      active: true,
                    });
                    onSuccessNotice('포드 익스플로러 700만원 지원금 이벤트가 적용되었습니다!');
                  }}
                  className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition-all min-h-[44px]"
                >
                  <span className="text-xs font-bold text-blue-400 block">
                    🚙 포드 익스플로러 700만원 지원
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    포드 익스플로러 신차 가격 700만원 즉시 감면
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    createMarketEvent({
                      title: '고양특례시 뷰익 전기차 보조금 500만원 확대',
                      description: '고양시 청정 친환경 모빌리티 보조금 지급으로 뷰익 엘렉트라 E7 500만원 할인!',
                      badge: 'EV 보조금 500만',
                      affectedBrand: '뷰익',
                      priceChangeType: 'decrease',
                      priceDelta: 5000000,
                      percentChange: 0,
                      active: true,
                    });
                    onSuccessNotice('뷰익 500만원 보조금 지원 이벤트가 적용되었습니다!');
                  }}
                  className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition-all min-h-[44px]"
                >
                  <span className="text-xs font-bold text-sky-400 block">
                    ⚡ 뷰익 전기차 보조금 500만원
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    뷰익 엘렉트라 E7 전용 500만원 인하
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    createMarketEvent({
                      title: '국제 원자재 및 배터리 공급난 긴급 200만원 인상',
                      description: '글로벌 원자재 급등에 따라 전 차종 출고가 200만원 긴급 인상 조치',
                      badge: '긴급 원가 인상',
                      affectedBrand: 'ALL',
                      priceChangeType: 'increase',
                      priceDelta: 2000000,
                      percentChange: 0,
                      active: true,
                    });
                    onSuccessNotice('원자재 긴급 인상 이벤트가 적용되어 차량 가격이 200만원 인상되었습니다.');
                  }}
                  className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition-all min-h-[44px]"
                >
                  <span className="text-xs font-bold text-rose-400 block">
                    📈 전 차종 200만원 긴급 인상
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    원자재 급등 대응 전 차종 200만원 인상
                  </span>
                </button>
              </div>
            </div>

            {/* Create Custom Event Form */}
            <form onSubmit={handleCreateEvent} className="p-4 sm:p-5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-white block">
                ✍️ 개발자 맞춤형 신규 이벤트 직접 작성 및 발행
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-slate-400 mb-1">
                    이벤트 제목 (예: 대발해제국 봄맞이 전 차종 300만원 특별 할인)
                  </label>
                  <input
                    type="text"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="이벤트 제목을 입력하세요"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">대상 브랜드</label>
                  <select
                    value={eventBrand}
                    onChange={(e) => setEventBrand(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  >
                    <option value="ALL">전체 브랜드 (ALL)</option>
                    <option value="현대">현대 (아반떼 / 쏘나타 / 그랜저 / 투싼 / 싼타페 / 팰리세이드 / 스타리아 / 캐스퍼 / 아이오닉 EV)</option>
                    <option value="EM오토">EM오토 (이엠오토 NO.0 · NO.1 · NO.2 · NO.3 SDV 스마트카)</option>
                    <option value="기아">기아 (모닝 / 셀토스 / EV4)</option>
                    <option value="BYD">BYD (아토 3 · 돌핀 · 씰 · 씨라이언 7 EV / 씨라이언 06 DM-i PHEV)</option>
                    <option value="지커">지커 (7X 순수 전기 SUV · 007GT 슈팅브레이크)</option>
                    <option value="MG">MG (ZS EV 순수 전기 SUV ⚡)</option>
                    <option value="위안청">위안청 (쎄아 SE-A 순수 전기 상용밴 ⚡🚐)</option>
                    <option value="스카니아">스카니아 (투어링 시외직통 리무진 버스)</option>
                    <option value="볼보">볼보 (9700 3축 더블데커 시외버스)</option>
                    <option value="만">만 (MAN 라이온스 코치 유로6 리무진 시외버스)</option>
                    <option value="르노">르노 (필랑트 / 그랑 콜레오스 / 아르카나)</option>
                    <option value="쉐보레">쉐보레 (트랙스 크로스오버 / 트레일블레이저)</option>
                    <option value="뷰익">뷰익 (엘렉트라 E7 PHEV)</option>
                    <option value="포드">포드 (익스플로러)</option>
                    <option value="폭스바겐">폭스바겐 (아틀라스 / 골프 / ID.4 / ID.5 ⚡)</option>
                    <option value="토요타">토요타 (캠리 / 크라운 / 프리우스 / 라브4 / 시에나 / 알파드 / 타코마)</option>
                    <option value="렉서스">렉서스 (ES 하이브리드·EV / RX 하이브리드·PHEV SUV / LX 플래그십 SUV 👑)</option>
                    <option value="혼다">혼다 (PCX 스쿠터 · 어코드 · CR-V e:HEV · 파일럿)</option>
                    <option value="GMC">GMC (아카디아 · 시에라 · 캐니언 · 허머EV ⚡)</option>
                    <option value="캐딜락">캐딜락 (에스컬레이드 V8 플래그십 SUV 👑)</option>
                    <option value="테슬라">테슬라 (모델3 하이랜드 · 모델 Y EV)</option>
                    <option value="BMW">BMW (5시리즈 가솔린·i5 전기 / X4 / i4 ⚡)</option>
                    <option value="메르세데스 벤츠">메르세데스 벤츠 (C클래스 / E클래스 / GLB / EQS ⚡)</option>
                    <option value="아우디">아우디 (A6 콰트로 세단)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">가격 변동 유형</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEventChangeType('decrease')}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all min-h-[44px] ${
                        eventChangeType === 'decrease'
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-300 font-black'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      📉 가격 인하 (할인)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEventChangeType('increase')}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all min-h-[44px] ${
                        eventChangeType === 'increase'
                          ? 'bg-rose-950 border-rose-400 text-rose-300 font-black'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      📈 가격 인상 (할증)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    변동 금액 (원 단위, 0 입력 시 비율 적용)
                  </label>
                  <input
                    type="number"
                    value={eventPriceDelta}
                    onChange={(e) => setEventPriceDelta(parseInt(e.target.value) || 0)}
                    step={500000}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-sm tabular-nums focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    변동 비율 (% 단위, 금액 대신 퍼센트 적용 시 입력)
                  </label>
                  <input
                    type="number"
                    value={eventPercentChange}
                    onChange={(e) => setEventPercentChange(Math.max(0, parseInt(e.target.value) || 0))}
                    placeholder="0"
                    min={0}
                    max={90}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-sm tabular-nums focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">배지 라벨</label>
                  <input
                    type="text"
                    value={eventBadge}
                    onChange={(e) => setEventBadge(e.target.value)}
                    placeholder="예: 특별 세일"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">이벤트 상세 설명</label>
                  <input
                    type="text"
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    placeholder="이벤트 배경 및 혜택 설명"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-slate-950 font-extrabold rounded-xl text-xs transition-all shadow-lg shadow-rose-500/20 flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                <span>새 개발자 시장 이벤트 발행하기 (차량 가격 즉시 변동)</span>
              </button>
            </form>

            {/* Current Active/Inactive Events List */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-white block">
                📋 등록된 시장 이벤트 목록 ({marketEvents.length}개)
              </span>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {marketEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      evt.active
                        ? evt.priceChangeType === 'decrease'
                          ? 'bg-emerald-950/40 border-emerald-500/50'
                          : 'bg-rose-950/40 border-rose-500/50'
                        : 'bg-slate-950/60 border-slate-800 opacity-60'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            evt.priceChangeType === 'decrease'
                              ? 'bg-emerald-900 text-emerald-300'
                              : 'bg-rose-900 text-rose-300'
                          }`}
                        >
                          [{evt.badge}] {evt.priceChangeType === 'decrease' ? '가격 인하' : '가격 인상'}
                        </span>
                        <span className="text-xs font-extrabold text-white">{evt.title}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          대상: {evt.affectedBrand}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{evt.description}</p>
                      <div className="text-[11px] font-mono font-bold text-cyan-300">
                        적용 효과:{' '}
                        {evt.percentChange && evt.percentChange > 0
                          ? `${evt.percentChange}% ${evt.priceChangeType === 'decrease' ? '할인' : '인상'}`
                          : `${evt.priceDelta.toLocaleString()}원 ${evt.priceChangeType === 'decrease' ? '인하' : '인상'}`}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const res = toggleMarketEvent(evt.id);
                          if (res.success) {
                            onSuccessNotice(
                              `[${evt.title}] 이벤트가 ${res.active ? '활성화' : '비활성화'}되었습니다!`
                            );
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 min-h-[36px] ${
                          evt.active
                            ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-400'
                        }`}
                      >
                        {evt.active ? (
                          <>
                            <ToggleRight className="w-4 h-4" />
                            <span>활성 (ON)</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-4 h-4" />
                            <span>꺼짐 (OFF)</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          deleteMarketEvent(evt.id);
                          onSuccessNotice(`[${evt.title}] 이벤트가 삭제되었습니다.`);
                        }}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-red-950 hover:text-red-400 text-slate-400 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        title="이벤트 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Imperial Social Rank Control & Registered Users Roster (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* SECTION 4: Imperial Social Rank Control (신분제 품계 통제소) */}
          <div className="bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-amber-800/40">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                    <span>대발해제국 신분제 품계 통제소</span>
                  </h3>
                  <p className="text-[11px] text-amber-300/80">
                    황제 임의조정 가능 • 평민 ↔ 황족 책봉
                  </p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold">
                어명 집행실
              </span>
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-amber-500/20 text-xs text-slate-300 space-y-1.5">
              <p className="font-semibold text-amber-200">
                📜 대발해제국 품계 규정:
              </p>
              <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-0.5">
                <li><strong className="text-white">평민 (기본 등급):</strong> 모든 신규 시민은 처음 평민으로 시작합니다.</li>
                <li><strong className="text-amber-300">황족 (높은 등급):</strong> 황제에게 충성을 바치고 국경세 면세 혜택을 받는 고위 황실 귀족.</li>
                <li><strong className="text-yellow-400">황제 (최고존엄):</strong> 국고 및 품계 전권을 행사하는 제국 통치자.</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {onOpenEmperorLife && (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenEmperorLife('daily')}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1 transition-colors"
                  >
                    <Crown className="w-3.5 h-3.5 shrink-0" />
                    <span>황제 생활</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEmperorLife('office')}
                    className="w-full py-2.5 px-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-black text-xs flex items-center justify-center gap-1 transition-colors"
                  >
                    <Crown className="w-3.5 h-3.5 shrink-0" />
                    <span>6조 결재 집무</span>
                  </button>
                </div>
              )}

              {onOpenRoyalLife && (
                <button
                  type="button"
                  onClick={() => onOpenRoyalLife('titles')}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/40 font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Crown className="w-4 h-4" />
                  <span>황족 인생 · 작위·청원 관리 열기</span>
                </button>
              )}
            </div>

            {/* Citizens Rank Management List */}
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {nonDevUsers.map((u) => {
                const isRoyal = u.socialRank === '황족';
                const uRoyalProfile = royalProfiles?.[u.id];
                return (
                  <div
                    key={`rank-mgmt-${u.id}`}
                    className={`p-3 rounded-2xl border text-xs flex items-center justify-between transition-all ${
                      isRoyal
                        ? 'bg-amber-950/20 border-amber-500/50 shadow-sm shadow-amber-950/30'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: u.avatarColor }}
                      >
                        {u.nickname.slice(0, 1)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-white text-sm">{u.nickname}</span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                              isRoyal
                                ? 'bg-amber-500 text-slate-950 shadow-sm'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {isRoyal ? `⚜️ 황족 · ${uRoyalProfile?.royalTitle || '정3품 군·현주'}` : '🌾 평민'}
                          </span>
                          {!isRoyal && uRoyalProfile?.petitionStatus === 'pending' && (
                            <span className="text-[10px] text-cyan-300 font-bold">
                              · 청원 상소 중
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">
                          잔액 {u.balance.toLocaleString()}원
                        </span>
                      </div>
                    </div>

                    {/* Emperor Rank & Job Adjustment Controls */}
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <select
                        value={u.job || '평민(무직업)'}
                        onChange={(e) => {
                          const newJob = e.target.value as CommonerJob;
                          const res = updateUserJob(u.id, newJob);
                          if (res.success) {
                            onSuccessNotice(`[황제 어명] ${res.message}`);
                          }
                        }}
                        className="px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-cyan-300 font-bold text-[11px] min-h-[36px]"
                        title="평민 직업 임명"
                      >
                        {COMMONER_JOBS.map((j) => (
                          <option key={j.id} value={j.id}>
                            {j.icon} {j.name}
                          </option>
                        ))}
                      </select>

                      {isRoyal ? (
                        <button
                          type="button"
                          onClick={() => {
                            const res = updateUserSocialRank(u.id, '평민');
                            if (res.success) {
                              onSuccessNotice(`[황제 어명] ${u.nickname}님을 '평민'으로 강등 조치하였습니다.`);
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs transition-colors border border-slate-700 min-h-[36px]"
                        >
                          🌾 평민 강등
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const res = updateUserSocialRank(u.id, '황족');
                            if (res.success) {
                              onSuccessNotice(`👑 [황제 어명] ${u.nickname}님을 대발해제국 '황족'으로 전격 책봉하였습니다!`);
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs transition-colors shadow-md shadow-amber-500/20 min-h-[36px]"
                        >
                          ⚜️ 황족 책봉
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: Emperor Leisure Time Management (여가는 운영진(황제)가 정하기) */}
          <div className="bg-gradient-to-b from-violet-950/35 via-slate-900 to-slate-900 border border-violet-500/40 rounded-3xl p-5 sm:p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-violet-800/40">
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-violet-400" />
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                    <span>운영진(황제) 여가시간 프로그램 설정</span>
                  </h3>
                  <p className="text-[11px] text-violet-300/80">
                    전계급(평민·황족·황제) 여가시간 메뉴를 황제가 직접 정하고 관리합니다.
                  </p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/40 font-bold">
                활성 {leisureActivities.filter((a) => a.active).length}종
              </span>
            </div>

            {/* Quick Leisure Presets */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-300 block">
                황제 빠른 여가 추가 프리셋
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    icon: '⛳',
                    title: '고양 황실 골프 라운딩',
                    locationName: '고양 스프링힐스 CC',
                    description: '푸른 잔디 위에서 제국 귀빈 및 시민들과 라운딩을 즐깁니다.',
                    moodTag: '스포츠·레저',
                    costKRW: 50000,
                    rewardKRW: 0,
                    allowedRanks: 'ALL' as const,
                  },
                  {
                    icon: '🎡',
                    title: '일산 원마운트 스노우/워터파크',
                    locationName: '일산서구 한류월드 원마운트',
                    description: '가족 및 동료들과 시원한 물놀이와 어트랙션을 만끽합니다.',
                    moodTag: '테마파크',
                    costKRW: 25000,
                    rewardKRW: 0,
                    allowedRanks: 'ALL' as const,
                  },
                  {
                    icon: '🍽️',
                    title: '황제 하사 로얄 뷔페 만찬',
                    locationName: '정발산 그랜드 팰리스 홀',
                    description: '황제 폐하가 전 계급 시민에게 베푸는 무료 특선 만찬 여가입니다.',
                    moodTag: '황실·만찬',
                    costKRW: 0,
                    rewardKRW: 30000,
                    allowedRanks: 'ALL' as const,
                  },
                  {
                    icon: '🏕️',
                    title: '북한산 글램핑 & 별빛 캠프',
                    locationName: '덕양구 북한산 힐링캠프',
                    description: '자연 속에서 바비큐와 모닥불을 쬐며 지친 마음을 쉬어갑니다.',
                    moodTag: '캠핑·힐링',
                    costKRW: 20000,
                    rewardKRW: 0,
                    allowedRanks: 'ALL' as const,
                  },
                ].map((preset) => (
                  <button
                    key={preset.title}
                    type="button"
                    onClick={() => {
                      const res = createLeisureActivity({ ...preset, active: true });
                      if (res.success) onSuccessNotice(res.message);
                    }}
                    className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-violet-500/60 text-left transition-all text-[11px]"
                  >
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span>{preset.icon}</span>
                      <span className="truncate">{preset.title}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 flex items-center justify-between">
                      <span>{preset.costKRW === 0 ? '무료' : `${preset.costKRW.toLocaleString()}원`}</span>
                      <span className="text-violet-300 font-semibold">+ 즉시 추가</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Leisure Activity Creation Form */}
            <form onSubmit={handleCreateLeisure} className="space-y-3 p-3.5 rounded-2xl bg-slate-950/75 border border-slate-800">
              <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                <span>황제 직속 새 여가시간 만들기</span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">아이콘</label>
                  <select
                    value={leisureIcon}
                    onChange={(e) => setLeisureIcon(e.target.value)}
                    className="w-full px-2 py-2 bg-slate-900 border border-slate-700 rounded-xl text-sm text-center"
                  >
                    {['☕', '🎬', '♨️', '🥐', '🎵', '⛳', '🎮', '🎡', '🏕️', '🍽️', '📚', '⛵'].map((ic) => (
                      <option key={ic} value={ic}>{ic}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-3">
                  <label className="block text-[10px] text-slate-400 mb-1">여가 프로그램명</label>
                  <input
                    type="text"
                    value={leisureTitle}
                    onChange={(e) => setLeisureTitle(e.target.value)}
                    placeholder="예: 라페스타 야시장 먹방 투어"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-violet-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">장소</label>
                  <input
                    type="text"
                    value={leisureLocation}
                    onChange={(e) => setLeisureLocation(e.target.value)}
                    placeholder="예: 일산동구 라페스타"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-violet-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">테마 태그</label>
                  <input
                    type="text"
                    value={leisureMoodTag}
                    onChange={(e) => setLeisureMoodTag(e.target.value)}
                    placeholder="예: 힐링·여유"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-violet-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">이용 비용 (원)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={leisureCost}
                    onChange={(e) => setLeisureCost(Number(e.target.value))}
                    className="w-full px-2.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">보상/장려금 (원)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={leisureReward}
                    onChange={(e) => setLeisureReward(Number(e.target.value))}
                    className="w-full px-2.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">이용 계급</label>
                  <select
                    value={leisureRankMode}
                    onChange={(e) => setLeisureRankMode(e.target.value as 'ALL' | 'ROYAL' | 'COMMONER')}
                    className="w-full px-2 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-violet-200 font-semibold"
                  >
                    <option value="ALL">전계급 개방</option>
                    <option value="ROYAL">황족·황제 전용</option>
                    <option value="COMMONER">평민 전용</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1">여가 설명</label>
                <input
                  type="text"
                  value={leisureDesc}
                  onChange={(e) => setLeisureDesc(e.target.value)}
                  placeholder="시민들에게 보여줄 여가 안내 문구"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-violet-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-violet-500/20 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>여가 프로그램 등록하기</span>
              </button>
            </form>

            {/* Current Emperor Leisure List with Inline Fee Adjustment */}
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {leisureActivities.map((act) => {
                const draft = leisureFeeEdits[act.id] || {
                  costKRW: act.costKRW,
                  rewardKRW: act.rewardKRW,
                };
                const isEdited =
                  draft.costKRW !== act.costKRW || draft.rewardKRW !== act.rewardKRW;

                return (
                  <div
                    key={act.id}
                    className={`p-3 rounded-2xl border space-y-2 text-xs ${
                      act.active
                        ? 'bg-slate-950/80 border-violet-500/35'
                        : 'bg-slate-950/40 border-slate-800/70 opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span>{act.icon}</span>
                          <span className="font-bold text-white truncate">{act.title}</span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                            {act.allowedRanks === 'ALL' ? '전계급' : act.allowedRanks.join('·')}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 font-mono">
                          {act.locationName} · 현재 요금:{' '}
                          {act.costKRW === 0 ? '무료' : `${act.costKRW.toLocaleString()}원`}
                          {act.rewardKRW > 0 ? ` · 장려금 +${act.rewardKRW.toLocaleString()}원` : ''}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const res = toggleLeisureActivity(act.id);
                            if (res.message) onSuccessNotice(res.message);
                          }}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 min-h-[32px] ${
                            act.active
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                              : 'bg-slate-800 text-slate-400 border border-slate-700'
                          }`}
                        >
                          {act.active ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                          <span>{act.active ? 'ON' : 'OFF'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const res = deleteLeisureActivity(act.id);
                            if (res.message) onSuccessNotice(res.message);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-950 hover:text-red-400 text-slate-400 transition-colors min-h-[32px] min-w-[32px] flex items-center justify-center"
                          title="여가 삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Inline Fee & Reward Adjustment */}
                    <div className="grid grid-cols-12 gap-1.5 items-center pt-1.5 border-t border-slate-800/80">
                      <div className="col-span-5">
                        <label className="block text-[9px] text-slate-400 mb-0.5">이용 요금(원)</label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={draft.costKRW}
                          onChange={(e) =>
                            setLeisureFeeEdits((prev) => ({
                              ...prev,
                              [act.id]: {
                                costKRW: Math.max(0, Number(e.target.value) || 0),
                                rewardKRW: draft.rewardKRW,
                              },
                            }))
                          }
                          className="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-[11px] font-mono text-white"
                        />
                      </div>
                      <div className="col-span-4">
                        <label className="block text-[9px] text-slate-400 mb-0.5">장려금(원)</label>
                        <input
                          type="number"
                          min={0}
                          step={1000}
                          value={draft.rewardKRW}
                          onChange={(e) =>
                            setLeisureFeeEdits((prev) => ({
                              ...prev,
                              [act.id]: {
                                costKRW: draft.costKRW,
                                rewardKRW: Math.max(0, Number(e.target.value) || 0),
                              },
                            }))
                          }
                          className="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded-lg text-[11px] font-mono text-emerald-300"
                        />
                      </div>
                      <div className="col-span-3 pt-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            const res = updateLeisureActivityPricing(
                              act.id,
                              draft.costKRW,
                              draft.rewardKRW
                            );
                            if (res.success) {
                              onSuccessNotice(res.message);
                            }
                          }}
                          className={`w-full py-1.5 px-2 rounded-lg text-[11px] font-bold transition-colors ${
                            isEdited
                              ? 'bg-violet-500 hover:bg-violet-400 text-white shadow-sm'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                          }`}
                        >
                          요금 적용
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Registered Citizens Roster */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">등록 시민 명단 ({users.length}명)</h3>
              </div>
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold min-h-[44px] flex items-center"
              >
                + 새 시민 등록
              </button>
            </div>

            <p className="text-xs text-slate-400">
              * [전환] 버튼을 클릭하면 해당 시민/황제 계정으로 즉시 시뮬레이션을 체험할 수 있습니다.
            </p>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {users.map((u) => {
                const isCurrent = u.id === currentUser.id;
                const isDev = u.role === 'developer';
                const userCarCount = ownedCars.filter((c) => c.ownerId === u.id).length;

                return (
                  <div
                    key={u.id}
                    className={`p-3 rounded-2xl border text-xs flex items-center justify-between transition-all ${
                      isCurrent
                        ? 'bg-amber-950/30 border-amber-500/80'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: u.avatarColor }}
                      >
                        {u.nickname.slice(0, 1)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-white text-sm">{u.nickname}</span>
                          {isDev ? (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black shadow-sm">
                              👑 황제
                            </span>
                          ) : (
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                u.socialRank === '황족'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                  : 'bg-slate-800 text-slate-300'
                              }`}
                            >
                              {u.socialRank === '황족' ? '⚜️ 황족' : '🌾 평민'}
                            </span>
                          )}
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 font-bold">
                            직업: {u.employedCompanyName ? `${u.employedCompanyName}` : (u.job || (isDev ? '황제' : '평민(무직업)'))}
                          </span>
                          {!isDev && (
                            <span className="text-[10px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                              보유 {userCarCount}대
                            </span>
                          )}
                        </div>
                        <span className="text-cyan-400 font-mono font-semibold tabular-nums">
                          {isDev ? '황제 국고: ∞ (무한)' : `${u.balance.toLocaleString()}원`}
                        </span>
                      </div>
                    </div>

                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => {
                          switchUserById(u.id);
                          onSuccessNotice(`[${u.nickname}] 계정으로 전환되었습니다.`);
                        }}
                        className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 min-h-[36px]"
                      >
                        <ArrowRightLeft className="w-3 h-3 text-cyan-400" />
                        <span>전환</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Salary Payout History Log */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Clock className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white">월급 지급 로그 내역</h3>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {salaryLogs.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-6">
                  아직 지급된 월급 내역이 없습니다.
                </div>
              ) : (
                salaryLogs.map((log) => {
                  const safeAmt = Number.isFinite(Number(log.amount)) ? Number(log.amount) : 0;
                  const parsedTime = Date.parse(log.timestamp);
                  const timeLabel = Number.isNaN(parsedTime)
                    ? '시각 미상'
                    : new Date(parsedTime).toLocaleTimeString('ko-KR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      });
                  return (
                    <div
                      key={log.id}
                      className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-xl text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{log.targetNickname}</span>
                        <span className="font-mono font-bold text-amber-400 tabular-nums">
                          +{safeAmt.toLocaleString()}원
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{log.memo}</span>
                        <span className="text-slate-500 font-mono">{timeLabel}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
