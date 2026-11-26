import { useState, useEffect } from 'react';
import {
  User,
  OwnedCar,
  UsedListing,
  SalaryLog,
  TransactionRecord,
  CarBrand,
  CarModel,
  AppTheme,
  MarketEvent,
  UberQuest,
  HouseProperty,
  GasStation,
  EVChargingStation,
  McDonaldStore,
  BurgerKingStore,
  StarbucksStore,
  DaisoStore,
  DeliveryQuest,
  SocialRank,
  CommonerJob,
  HouseDecoration,
  DeliveredFoodItem,
  LeisureActivity,
  BuddhistPrayerType,
  BuddhistPrayerLog,
  BuddhistLifestyleSettings,
  NationalBuddhistTemple,
  TemplePrayerRitualType,
  GoyangGoogleRestaurant,
  UberEatsQuest,
  JobPosting,
  JobPostingCategory,
  JobPostingTerritory,
  CompanyScale,
  RegisteredBusiness,
  BusinessRegistrationKind,
  BusinessIndustry,
  ImperialBroadcastNews,
  ImperialBroadcastCategory,
  RepairShop,
  CarFaultSeverity,
  CarFaultInfo,
  TaxSettings,
  TaxBillCategory,
  TaxBillRecord,
  HoldingsTaxEstimate,
  BalhaeTaxCollectionZone,
  TerritoryTaxTotals,
  IntercityBusRegion,
  IntercityBusStop,
  IntercityBusRoute,
  CharacterCategory,
  CharacterRarity,
  CharacterBondRelation,
  RegisteredCharacter,
  CharacterBondLink,
  FortuneConsultationRecord,
  RoyalTitleRank,
  RoyalHeirFocus,
  RoyalFiefEstate,
  RoyalCourtEvent,
  RoyalLifeLog,
  RoyalStats,
  RoyalLifeProfile,
  CommonerTierRank,
  CommonerChildFocus,
  CommonerTradeHolding,
  CommonerFolkEvent,
  CommonerExamQuestion,
  CommonerLifeLog,
  CommonerStats,
  CommonerLifeProfile,
  EmperorPrestigeRank,
  EmperorHeirFocus,
  EmperorProject,
  EmperorStateEvent,
  EmperorTimeSlot,
  EmperorMinistryKey,
  EmperorApprovalDocument,
  EmperorBudgetAllocation,
  EmperorMinisterRecord,
  EmperorLifeLog,
  EmperorStats,
  EmperorLifeProfile,
} from '../types';

let idSequence = 0;

export function createUniqueId(prefix: string): string {
  idSequence += 1;
  return `${prefix}-${Date.now()}-${idSequence}-${Math.random().toString(36).slice(2, 6)}`;
}

function dedupeItemsById<T extends { id?: unknown }>(
  items: unknown,
  fallbackPrefix: string
): T[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const rawId = typeof (item as { id?: unknown }).id === 'string' ? (item as { id: string }).id.trim() : '';
    const nextId = !rawId || seen.has(rawId) ? createUniqueId(fallbackPrefix) : rawId;
    seen.add(nextId);
    result.push({ ...(item as T), id: nextId });
  }
  return result;
}

function sanitizeIsoTimestamp(value: unknown, fallbackIso: string): string {
  if (typeof value === 'string' && !Number.isNaN(Date.parse(value))) {
    return value;
  }
  return fallbackIso;
}

function sanitizeFiniteNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Object.is(num, -0) ? 0 : num;
}

export interface IntercityBusRegionPreset {
  region: IntercityBusRegion;
  shortLabel: string;
  territoryTag: '발해제국' | '대한민국';
  stops: Array<{
    name: string;
    addressOrLandmark: string;
    lat: number;
    lng: number;
  }>;
}

export const INTERCITY_BUS_REGION_OPTIONS: IntercityBusRegionPreset[] = [
  {
    region: '발해제국 (경기도 고양시)',
    shortLabel: '발해제국 (고양시)',
    territoryTag: '발해제국',
    stops: [
      { name: '고양종합터미널 (백석)', addressOrLandmark: '발해제국 일산구 중앙로 1036', lat: 37.6435, lng: 126.7875 },
      { name: '화정시외버스터미널', addressOrLandmark: '발해제국 덕양구 화중로 104번길', lat: 37.6347, lng: 126.8325 },
      { name: '대화역 광역환승정류소 (킨텍스)', addressOrLandmark: '발해제국 일산구 킨텍스·대화역', lat: 37.6761, lng: 126.7475 },
      { name: '삼송·원흥역 시외정류소', addressOrLandmark: '발해제국 덕양구 통일로 환승거점', lat: 37.6531, lng: 126.8955 },
    ],
  },
  {
    region: '대한민국 서울특별시 (대한민국 수도)',
    shortLabel: '서울특별시 (수도)',
    territoryTag: '대한민국',
    stops: [
      { name: '서울고속버스터미널 (강남 경부선)', addressOrLandmark: '서울특별시 서초구 신반포로 194', lat: 37.5048, lng: 127.0049 },
      { name: '동서울종합터미널 (강변역)', addressOrLandmark: '서울특별시 광진구 강변역로 50', lat: 37.5346, lng: 127.0942 },
      { name: '서울남부터미널 (서초)', addressOrLandmark: '서울특별시 서초구 효령로 292', lat: 37.4849, lng: 127.0161 },
      { name: '서울역 버스환승센터', addressOrLandmark: '서울특별시 용산구 한강대로 405', lat: 37.5547, lng: 126.9707 },
    ],
  },
  {
    region: '대한민국 인천광역시',
    shortLabel: '인천광역시',
    territoryTag: '대한민국',
    stops: [
      { name: '인천종합터미널 (구월동)', addressOrLandmark: '인천광역시 미추홀구 연남로 35', lat: 37.4419, lng: 126.7007 },
      { name: '인천국제공항 제1여객터미널', addressOrLandmark: '인천광역시 중구 공항로 272', lat: 37.4492, lng: 126.4512 },
      { name: '송도컨벤시아 시외정류소', addressOrLandmark: '인천광역시 연수구 센트럴로 123', lat: 37.3886, lng: 126.6458 },
      { name: '부평역 시외정류장', addressOrLandmark: '인천광역시 부평구 광장로 16', lat: 37.4895, lng: 126.7244 },
    ],
  },
  {
    region: '대한민국 경기도 전역',
    shortLabel: '경기도 전역',
    territoryTag: '대한민국',
    stops: [
      { name: '수원종합버스터미널 (권선)', addressOrLandmark: '경기도 수원시 권선구 경수대로 270', lat: 37.2512, lng: 127.0205 },
      { name: '성남종합버스터미널 (야탑역)', addressOrLandmark: '경기도 성남시 분당구 성남대로 925번길 16', lat: 37.4128, lng: 127.1292 },
      { name: '의정부시외버스터미널', addressOrLandmark: '경기도 의정부시 동일로 640', lat: 37.7434, lng: 127.0545 },
      { name: '안산종합버스터미널', addressOrLandmark: '경기도 안산시 상록구 항가울로 410', lat: 37.3177, lng: 126.8453 },
      { name: '평택고속·시외버스터미널', addressOrLandmark: '경기도 평택시 평택로 31', lat: 36.9923, lng: 127.0879 },
      { name: '용인공용버스터미널', addressOrLandmark: '경기도 용인시 처인구 중부대로 1486', lat: 37.2328, lng: 127.2099 },
    ],
  },
  {
    region: '대한민국 강원도 춘천시',
    shortLabel: '강원도 춘천시',
    territoryTag: '대한민국',
    stops: [
      { name: '춘천시외버스터미널 (온의동)', addressOrLandmark: '강원특별자치도 춘천시 경춘로 2341', lat: 37.8634, lng: 127.7186 },
      { name: '남춘천역 시외환승정류소', addressOrLandmark: '강원특별자치도 춘천시 영서로 2260', lat: 37.8641, lng: 127.7238 },
    ],
  },
  {
    region: '대한민국 강원도 철원군',
    shortLabel: '강원도 철원군',
    territoryTag: '대한민국',
    stops: [
      { name: '동송시외버스터미널', addressOrLandmark: '강원특별자치도 철원군 동송읍 이평로 46', lat: 38.2096, lng: 127.2179 },
      { name: '신철원시외버스터미널', addressOrLandmark: '강원특별자치도 철원군 갈말읍 삼부연로 32', lat: 38.1469, lng: 127.3133 },
      { name: '와수리시외버스터미널', addressOrLandmark: '강원특별자치도 철원군 서면 와수로 181', lat: 38.2392, lng: 127.4384 },
    ],
  },
  {
    region: '대한민국 충청남도 천안시',
    shortLabel: '충청남도 천안시',
    territoryTag: '대한민국',
    stops: [
      { name: '천안종합버스터미널 (신부동)', addressOrLandmark: '충청남도 천안시 동남구 만남로 43', lat: 36.8195, lng: 127.1565 },
      { name: '천안아산역 KTX 광장정류소', addressOrLandmark: '충청남도 천안시·아산시 경계 광장로', lat: 36.7945, lng: 127.1045 },
    ],
  },
  {
    region: '대한민국 충청남도 아산시',
    shortLabel: '충청남도 아산시',
    territoryTag: '대한민국',
    stops: [
      { name: '아산온양시외버스터미널', addressOrLandmark: '충청남도 아산시 번영로 225', lat: 36.7834, lng: 127.0124 },
      { name: '배방·탕정역 시외정류소', addressOrLandmark: '충청남도 아산시 배방읍 온천대로', lat: 36.7777, lng: 127.0531 },
    ],
  },
  {
    region: '대한민국 세종특별자치시',
    shortLabel: '세종특별자치시',
    territoryTag: '대한민국',
    stops: [
      { name: '세종고속시외버스터미널 (대평동)', addressOrLandmark: '세종특별자치시 갈매로 37-12', lat: 36.4701, lng: 127.2747 },
      { name: '정부세종청사 시외버스정류소', addressOrLandmark: '세종특별자치시 도움6로 11', lat: 36.5041, lng: 127.2623 },
      { name: '조치원공용버스터미널', addressOrLandmark: '세종특별자치시 조치원읍 새내로 112', lat: 36.6015, lng: 127.2981 },
    ],
  },
];

export const COMMONER_JOB_PAYOUT_KRW = 500000; // 전 직종 동일 근무 수당: 500,000원

export interface CommonerJobInfo {
  id: CommonerJob;
  name: CommonerJob;
  icon: string;
  badge: string;
  payoutKRW: number;
  actionLabel: string;
  description: string;
}

export const COMMONER_JOBS: CommonerJobInfo[] = [
  {
    id: '황제',
    name: '황제',
    icon: '👑',
    badge: '최고 통치자',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '대발해제국 황실 국정 총괄 및 어명 결재 완료',
    description: '대발해제국의 최고 통치자이자 국가 원수 그 자체인 황제 직책입니다. 국정 운영, 신분 책봉, 경제·사법·외교 전권을 수행합니다.',
  },
  {
    id: '평민(무직업)',
    name: '평민(무직업)',
    icon: '🌾',
    badge: '기초 수당',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '제국 일일 노역 및 기초 생활 활동',
    description: '특정 직종에 소속되지 않은 평민 시민. 다른 직업과 동일한 500,000원 수당을 받습니다.',
  },
  {
    id: '배달기사',
    name: '배달기사',
    icon: '🛵',
    badge: '신속 배달',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '음식·물품 신속 배달 근무 완료',
    description: '맥도날드·버거킹·스타벅스 등 제국 전역으로 신속 배달을 수행하는 기사입니다.',
  },
  {
    id: '우버기사',
    name: '우버기사',
    icon: '🚘',
    badge: '우버 운행',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '우버 호출 승객 운송 근무 완료',
    description: '수도 일산구와 서울을 오가며 우버 승객을 안전하게 모시는 드라이버입니다.',
  },
  {
    id: '우버잇츠 기사',
    name: '우버잇츠 기사',
    icon: '🥡',
    badge: 'Uber Eats',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '고양시 우버잇츠 맛집 배달 근무 완료',
    description: '고양시 구글지도 맛집 음식을 우버잇츠(Uber Eats)로 픽업·배달해 돈을 버는 파트너 기사입니다. (우버잇츠 배달 시 +20% 파트너 보너스)',
  },
  {
    id: '택시기사',
    name: '택시기사',
    icon: '🚕',
    badge: '모범 택시',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '발해 모범 택시 여객 운송 근무 완료',
    description: '고양특례시와 국경 관문을 누비는 발해제국 공식 모범 택시 기사입니다.',
  },
  {
    id: '경무관',
    name: '경무관',
    icon: '🚓',
    badge: '제국 치안',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '제국 치안 순찰 및 교통 단속 완료',
    description: '대발해제국 치안 유지와 국경 질서·교통 안전을 수호하는 경찰 간부입니다.',
  },
  {
    id: '소방관',
    name: '소방관',
    icon: '🚒',
    badge: '인명 구조',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '긴급 화재 진압 및 시민 구조 완료',
    description: '화재 현장과 재난 상황에서 제국 시민의 생명을 구하는 영웅입니다.',
  },
  {
    id: '출퇴근러/생산직',
    name: '출퇴근러/생산직',
    icon: '🏭',
    badge: '제조·생산',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '정시 출퇴근 및 제국 산업 생산 근무 완료',
    description: '고양 산업단지와 도심을 오가며 성실히 생산 라인을 가동하는 직장인입니다.',
  },
  {
    id: '농민',
    name: '농민',
    icon: '🚜',
    badge: '제국 농업',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '친환경 농작물 경작 및 수확 근무 완료',
    description: '일산·덕양 들판에서 신선한 농작물을 길러 제국 식량을 책임지는 농민입니다.',
  },
  {
    id: '자영업/개인사업',
    name: '자영업/개인사업',
    icon: '🏪',
    badge: '개인 사업',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '매장 영업 및 개인 사업 정산 완료',
    description: '일산 상권과 동네 골목에서 나만의 점포·사업체를 운영하는 사장님입니다.',
  },
  {
    id: '알바/일용직',
    name: '알바/일용직',
    icon: '👷',
    badge: '단기 근무',
    payoutKRW: COMMONER_JOB_PAYOUT_KRW,
    actionLabel: '단기 알바 및 현장 일용직 근무 완료',
    description: '카페·물류·현장 등 손길이 필요한 곳에서 땀 흘려 일하는 다재다능한 시민입니다.',
  },
];

export const BALHAE_FLAG_PATH = '/assets/aistudio/image_06873162.png';
export const AVANTE_IMAGE_PATH = '/assets/aistudio/image_e96c8d83.webp';
export const HYUNDAI_LOGO_PATH = '/assets/aistudio/image_773799f7.webp';
export const FILANTE_IMAGE_PATH = '/assets/aistudio/image_16ecd64d.webp';
export const RENAULT_LOGO_PATH = '/assets/aistudio/image_39e43f3b.webp';
export const TRAX_IMAGE_PATH = '/assets/aistudio/image_64e8e430.webp';
export const TRAILBLAZER_IMAGE_PATH = '/assets/aistudio/image_d8ad8976.webp';
export const CHEVROLET_LOGO_PATH = '/assets/aistudio/image_a1225800.webp';
export const ELECTRA_IMAGE_PATH = '/assets/aistudio/image_419017ca.webp';
export const BUICK_LOGO_PATH = '/assets/aistudio/image_c215cd3e.webp';
export const FORD_IMAGE_PATH = '/assets/aistudio/image_200203d0.webp';
export const FORD_LOGO_PATH = '/assets/aistudio/image_1bd0842d.webp';
export const ATLAS_IMAGE_PATH = '/assets/aistudio/image_d0ea1fb2.webp';
export const GOLF_IMAGE_PATH = '/assets/aistudio/image_1fe051b4.webp';
export const ID4_IMAGE_PATH = '/assets/aistudio/image_413f6895.webp';
export const ID5_IMAGE_PATH = '/assets/aistudio/image_149ee77c.webp';
export const VOLKSWAGEN_LOGO_PATH = '/assets/aistudio/image_f828dc5b.webp';
export const CAMRY_IMAGE_PATH = '/assets/aistudio/______-1_24b9d6d9.webp';
export const PRIUS_IMAGE_PATH = '/assets/aistudio/image_9b8e082c.webp';
export const TACOMA_IMAGE_PATH = '/assets/aistudio/image_a5194280.webp';
export const SIENNA_IMAGE_PATH = '/assets/aistudio/image_a61858c5.webp';
export const ALPHARD_IMAGE_PATH = '/assets/aistudio/image_34d95a63.webp';
export const CROWN_IMAGE_PATH = '/assets/aistudio/image_0e70621c.webp';
export const RAV4_IMAGE_PATH = '/assets/aistudio/image_6781dc5b.webp';
export const TOYOTA_LOGO_PATH = '/assets/aistudio/______-3_89c9c1be.webp';
export const PCX_IMAGE_PATH = '/assets/aistudio/image_e388d944.webp';
export const ACCORD_IMAGE_PATH = '/assets/aistudio/image_8dda0d24.webp';
export const CRV_IMAGE_PATH = '/assets/aistudio/image_da61f623.webp';
export const PILOT_IMAGE_PATH = '/assets/aistudio/image_9abd1926.webp';
export const HONDA_LOGO_PATH = '/assets/aistudio/image_5b4ecbee.webp';
export const MCDONALD_LOGO_PATH = '/assets/aistudio/image_bb7e4692.webp';
export const BURGER_KING_LOGO_PATH = '/assets/aistudio/image_7488b878.webp';
export const STARBUCKS_LOGO_PATH = '/assets/aistudio/image_b0dbadc7.webp';
export const DAISO_LOGO_PATH = '/assets/aistudio/image_7446768f.webp';
export const GRAND_KOLEOS_IMAGE_PATH = '/assets/aistudio/image_6bb25184.webp';
export const ARKANA_IMAGE_PATH = '/assets/aistudio/image_e3965a68.webp';
export const ACADIA_IMAGE_PATH = '/assets/aistudio/image_05e6c4d1.webp';
export const SIERRA_IMAGE_PATH = '/assets/aistudio/image_21e61d17.webp';
export const CANYON_IMAGE_PATH = '/assets/aistudio/image_a6ca7f7d.webp';
export const HUMMER_EV_IMAGE_PATH = '/assets/aistudio/image_1830021f.webp';
export const GMC_LOGO_PATH = '/assets/aistudio/image_b24061c0.webp';
export const ESCALADE_IMAGE_PATH = '/assets/aistudio/image_7b6e4249.webp';
export const CADILLAC_LOGO_PATH = '/assets/aistudio/image_c8dcecc1.webp';
export const MODEL3_HIGHLAND_IMAGE_PATH = '/assets/aistudio/image_64dfb440.webp';
export const MODEL_Y_IMAGE_PATH = '/assets/aistudio/image_8efde306.webp';
export const TESLA_LOGO_PATH = '/assets/aistudio/image_28587123.webp';
export const BMW5_IMAGE_PATH = '/assets/aistudio/image_4fdb43eb.webp';
export const BMW_X4_IMAGE_PATH = '/assets/aistudio/image_73ffd325.webp';
export const BMW_I4_IMAGE_PATH = '/assets/aistudio/image_e0684af5.webp';
export const BMW_LOGO_PATH = '/assets/aistudio/image_74a90a29.webp';
export const IONIQ5_IMAGE_PATH = '/assets/aistudio/image_0cd2819b.webp';
export const IONIQ6_IMAGE_PATH = '/assets/aistudio/image_0b4e5306.webp';
export const IONIQ9_IMAGE_PATH = '/assets/aistudio/image_10dd5680.webp';
export const SONATA_IMAGE_PATH = '/assets/aistudio/image_972cc414.webp';
export const GRANDEUR_IMAGE_PATH = '/assets/aistudio/image_8dcd8fb3.webp';
export const TUCSON_IMAGE_PATH = '/assets/aistudio/image_9906e6fe.webp';
export const SANTAFE_IMAGE_PATH = '/assets/aistudio/image_c6982923.webp';
export const PALISADE_IMAGE_PATH = '/assets/aistudio/image_468a40aa.webp';
export const STARIA_IMAGE_PATH = '/assets/aistudio/image_4c3ef8f3.webp';
export const CASPER_IMAGE_PATH = '/assets/aistudio/image_f98af29f.webp';
export const SONATA_TAXI_IMAGE_PATH = '/assets/aistudio/image_16001178.webp';
export const UNIVERSE_IMAGE_PATH = '/assets/aistudio/image_ddab9022.webp';
export const SCANIA_TOURING_IMAGE_PATH = '/assets/aistudio/image_3bc9307c.webp';
export const SCANIA_LOGO_PATH = '/assets/aistudio/image_9e9ff00a.webp';
export const VOLVO_9700_IMAGE_PATH = '/assets/aistudio/image_f4348e7d.webp';
export const VOLVO_LOGO_PATH = '/assets/aistudio/image_3006d5cc.webp';
export const MAN_LIONS_COACH_IMAGE_PATH = '/assets/aistudio/images_8ced419e.webp';
export const MAN_LOGO_PATH = '/assets/aistudio/image_6e002712.webp';
export const AUDI_A6_IMAGE_PATH = '/assets/aistudio/image_4e39479c.webp';
export const AUDI_LOGO_PATH = '/assets/aistudio/image_84414404.webp';
export const BENZ_C_CLASS_IMAGE_PATH = '/assets/aistudio/image_2854cb60.webp';
export const BENZ_E_CLASS_IMAGE_PATH = '/assets/aistudio/image_231b91d2.webp';
export const BENZ_GLB_IMAGE_PATH = '/assets/aistudio/image_8c163df3.webp';
export const BENZ_EQS_IMAGE_PATH = '/assets/aistudio/image_b081c77b.webp';
export const MERCEDES_BENZ_LOGO_PATH = '/assets/aistudio/image_de714d2d.webp';
export const LEXUS_ES_IMAGE_PATH = '/assets/aistudio/image_d1257420.webp';
export const LEXUS_RX_IMAGE_PATH = '/assets/aistudio/image_bce33c36.webp';
export const LEXUS_LX_IMAGE_PATH = '/assets/aistudio/image_52bc0cf0.webp';
export const LEXUS_LOGO_PATH = '/assets/aistudio/image_530ee621.webp';
export const MORNING_IMAGE_PATH = '/assets/aistudio/image_fa3c083b.webp';
export const SELTOS_IMAGE_PATH = '/assets/aistudio/image_a0ffd6bf.webp';
export const EV4_IMAGE_PATH = '/assets/aistudio/image_272693cf.webp';
export const PV5_IMAGE_PATH = '/assets/aistudio/image_b3bc9ead.webp';
export const KIA_LOGO_PATH = '/assets/aistudio/image_87976c8f.webp';
export const BYD_DOLPHIN_IMAGE_PATH = '/assets/aistudio/image_3d34dbd2.webp';
export const BYD_ATTO3_IMAGE_PATH = '/assets/aistudio/image_4c3a223d.webp';
export const BYD_SEALION06_IMAGE_PATH = '/assets/aistudio/image_5a231a9e.webp';
export const BYD_SEAL_IMAGE_PATH = '/assets/aistudio/image_699e51c0.webp';
export const BYD_SEALION7_IMAGE_PATH = '/assets/aistudio/image_ecc4f31b.webp';
export const BYD_LOGO_PATH = '/assets/aistudio/image_2be69895.webp';
export const ZEEKR_7X_IMAGE_PATH = '/assets/aistudio/image_74654bf3.webp';
export const ZEEKR_007GT_IMAGE_PATH = '/assets/aistudio/image_db78a046.webp';
export const ZEEKR_LOGO_PATH = '/assets/aistudio/image_33387eac.webp';
export const MG_ZS_EV_IMAGE_PATH = '/assets/aistudio/image_6ec54e75.webp';
export const MG_LOGO_PATH = '/assets/aistudio/image_7292621f.webp';
export const YUANCHENG_SEA_IMAGE_PATH = '/assets/aistudio/image_2c9e2909.webp';
export const YUANCHENG_LOGO_PATH = '/assets/aistudio/image_4f040bc6.webp';
export const EM_AUTO_NO1_IMAGE_PATH = '/assets/aistudio/Gemini_Generated_Image__1__e045aaa6.webp';
export const EM_AUTO_NO0_IMAGE_PATH = '/assets/aistudio/Gemini_Generated_Image_8pb5m8pb5m8pb5m8_e92dfbab.webp';
export const EM_AUTO_NO2_IMAGE_PATH = '/assets/aistudio/Gemini_Generated_Image_48zfk648zfk648zf_055cedc3.webp';
export const EM_AUTO_NO3_IMAGE_PATH = '/assets/aistudio/Gemini_Generated_Image_azzwgdazzwgdazzw_30dc52e5.webp';
export const EM_AUTO_LOGO_PATH = '/assets/aistudio/image_a32150cd.webp';
export const HAENGJUGUNG_IMAGE_PATH = '/assets/aistudio/Gemini_Generated_Image__1__0da08efa.webp';

export function getCarImage(model: CarModel): string {
  if (model === '현대 아이오닉5') return IONIQ5_IMAGE_PATH;
  if (model === '현대 아이오닉6') return IONIQ6_IMAGE_PATH;
  if (model === '현대 아이오닉9') return IONIQ9_IMAGE_PATH;
  if (model === '현대 쏘나타') return SONATA_IMAGE_PATH;
  if (model === '현대 그랜저') return GRANDEUR_IMAGE_PATH;
  if (model === '현대 투싼') return TUCSON_IMAGE_PATH;
  if (model === '현대 싼타페') return SANTAFE_IMAGE_PATH;
  if (model === '현대 팰리세이드') return PALISADE_IMAGE_PATH;
  if (model === '현대 스타리아') return STARIA_IMAGE_PATH;
  if (model === '현대 캐스퍼') return CASPER_IMAGE_PATH;
  if (model === '현대 쏘나타 택시') return SONATA_TAXI_IMAGE_PATH;
  if (model === '현대 유니버스') return UNIVERSE_IMAGE_PATH;
  if (model === '스카니아 투어링') return SCANIA_TOURING_IMAGE_PATH;
  if (model === '볼보 9700') return VOLVO_9700_IMAGE_PATH;
  if (model === '만 라이온스 코치') return MAN_LIONS_COACH_IMAGE_PATH;
  if (model === 'EM오토 NO.1') return EM_AUTO_NO1_IMAGE_PATH;
  if (model === 'EM오토 NO.0') return EM_AUTO_NO0_IMAGE_PATH;
  if (model === 'EM오토 NO.2') return EM_AUTO_NO2_IMAGE_PATH;
  if (model === 'EM오토 NO.3') return EM_AUTO_NO3_IMAGE_PATH;
  if (model === '폭스바겐 ID.4') return ID4_IMAGE_PATH;
  if (model === '폭스바겐 ID.5') return ID5_IMAGE_PATH;
  if (model === '르노 그랑 콜레오스') return GRAND_KOLEOS_IMAGE_PATH;
  if (model === '르노 필랑트') return FILANTE_IMAGE_PATH;
  if (model === '르노 아르카나') return ARKANA_IMAGE_PATH;
  if (model === '쉐보레 트랙스 크로스오버') return TRAX_IMAGE_PATH;
  if (model === '쉐보레 트레일블레이저') return TRAILBLAZER_IMAGE_PATH;
  if (model === '뷰익 엘렉트라 E7') return ELECTRA_IMAGE_PATH;
  if (model === '포드 익스플로러') return FORD_IMAGE_PATH;
  if (model === '폭스바겐 아틀라스') return ATLAS_IMAGE_PATH;
  if (model === '폭스바겐 골프') return GOLF_IMAGE_PATH;
  if (model === '토요타 캠리') return CAMRY_IMAGE_PATH;
  if (model === '토요타 프리우스') return PRIUS_IMAGE_PATH;
  if (model === '토요타 라브4') return RAV4_IMAGE_PATH;
  if (model === '토요타 타코마') return TACOMA_IMAGE_PATH;
  if (model === '토요타 시에나') return SIENNA_IMAGE_PATH;
  if (model === '토요타 알파드') return ALPHARD_IMAGE_PATH;
  if (model === '토요타 크라운') return CROWN_IMAGE_PATH;
  if (model === '혼다 PCX') return PCX_IMAGE_PATH;
  if (model === '혼다 어코드') return ACCORD_IMAGE_PATH;
  if (model === '혼다 CR-V') return CRV_IMAGE_PATH;
  if (model === '혼다 파일럿') return PILOT_IMAGE_PATH;
  if (model === 'GMC 아카디아') return ACADIA_IMAGE_PATH;
  if (model === 'GMC 시에라') return SIERRA_IMAGE_PATH;
  if (model === 'GMC 캐니언') return CANYON_IMAGE_PATH;
  if (model === 'GMC 허머EV') return HUMMER_EV_IMAGE_PATH;
  if (model === '캐딜락 에스컬레이드') return ESCALADE_IMAGE_PATH;
  if (model === '테슬라 모델3 하이랜드') return MODEL3_HIGHLAND_IMAGE_PATH;
  if (model === '테슬라 모델 Y') return MODEL_Y_IMAGE_PATH;
  if (model === 'BMW 5시리즈') return BMW5_IMAGE_PATH;
  if (model === 'BMW X4') return BMW_X4_IMAGE_PATH;
  if (model === 'BMW i4') return BMW_I4_IMAGE_PATH;
  if (model === '벤츠 C클래스') return BENZ_C_CLASS_IMAGE_PATH;
  if (model === '벤츠 E클래스') return BENZ_E_CLASS_IMAGE_PATH;
  if (model === '벤츠 GLB') return BENZ_GLB_IMAGE_PATH;
  if (model === '벤츠 EQS') return BENZ_EQS_IMAGE_PATH;
  if (model === '렉서스 ES') return LEXUS_ES_IMAGE_PATH;
  if (model === '렉서스 RX') return LEXUS_RX_IMAGE_PATH;
  if (model === '렉서스 LX') return LEXUS_LX_IMAGE_PATH;
  if (model === '아우디 A6') return AUDI_A6_IMAGE_PATH;
  if (model === '기아 모닝') return MORNING_IMAGE_PATH;
  if (model === '기아 셀토스') return SELTOS_IMAGE_PATH;
  if (model === '기아 EV4') return EV4_IMAGE_PATH;
  if (model === '기아 PV5') return PV5_IMAGE_PATH;
  if (model === 'BYD 돌핀') return BYD_DOLPHIN_IMAGE_PATH;
  if (model === 'BYD 아토 3') return BYD_ATTO3_IMAGE_PATH;
  if (model === 'BYD 씨라이언 06 DM-i') return BYD_SEALION06_IMAGE_PATH;
  if (model === 'BYD 씰') return BYD_SEAL_IMAGE_PATH;
  if (model === 'BYD 씨라이언 7') return BYD_SEALION7_IMAGE_PATH;
  if (model === '지커 7X') return ZEEKR_7X_IMAGE_PATH;
  if (model === '지커 007GT') return ZEEKR_007GT_IMAGE_PATH;
  if (model === 'MG ZS EV') return MG_ZS_EV_IMAGE_PATH;
  if (model === '위안청 쎄아') return YUANCHENG_SEA_IMAGE_PATH;
  return AVANTE_IMAGE_PATH;
}

export function getBrandLogo(brand: CarBrand): string {
  if (brand === 'EM오토') return EM_AUTO_LOGO_PATH;
  if (brand === '기아') return KIA_LOGO_PATH;
  if (brand === 'BYD') return BYD_LOGO_PATH;
  if (brand === '지커') return ZEEKR_LOGO_PATH;
  if (brand === 'MG') return MG_LOGO_PATH;
  if (brand === '위안청') return YUANCHENG_LOGO_PATH;
  if (brand === '스카니아') return SCANIA_LOGO_PATH;
  if (brand === '볼보') return VOLVO_LOGO_PATH;
  if (brand === '만') return MAN_LOGO_PATH;
  if (brand === '르노') return RENAULT_LOGO_PATH;
  if (brand === '쉐보레') return CHEVROLET_LOGO_PATH;
  if (brand === '뷰익') return BUICK_LOGO_PATH;
  if (brand === '포드') return FORD_LOGO_PATH;
  if (brand === '폭스바겐') return VOLKSWAGEN_LOGO_PATH;
  if (brand === '토요타') return TOYOTA_LOGO_PATH;
  if (brand === '혼다') return HONDA_LOGO_PATH;
  if (brand === 'GMC') return GMC_LOGO_PATH;
  if (brand === '캐딜락') return CADILLAC_LOGO_PATH;
  if (brand === '테슬라') return TESLA_LOGO_PATH;
  if (brand === 'BMW') return BMW_LOGO_PATH;
  if (brand === '메르세데스 벤츠') return MERCEDES_BENZ_LOGO_PATH;
  if (brand === '렉서스') return LEXUS_LOGO_PATH;
  if (brand === '아우디') return AUDI_LOGO_PATH;
  return HYUNDAI_LOGO_PATH;
}

// Vehicle powertrain helper (supports selectable ICE/EV models like BMW 5시리즈 & EM오토 NO.1)
export function getVehiclePowertrain(
  model: CarModel,
  carOrTrim?: string | { powertrain?: 'ICE' | 'HEV' | 'PHEV' | 'EV'; trim?: string }
): 'ICE' | 'HEV' | 'PHEV' | 'EV' {
  if (model === '벤츠 GLB') return 'ICE';
  if (carOrTrim && typeof carOrTrim === 'object') {
    if (carOrTrim.powertrain) return carOrTrim.powertrain;
    if (
      carOrTrim.trim &&
      (carOrTrim.trim.includes('순수전기') ||
        carOrTrim.trim.includes('완전 소프트웨어') ||
        carOrTrim.trim.includes('Full-SDV') ||
        carOrTrim.trim.includes('전기') ||
        carOrTrim.trim.includes('i5') ||
        carOrTrim.trim.includes('EV'))
    ) {
      return 'EV';
    }
  } else if (typeof carOrTrim === 'string') {
    if (carOrTrim === 'EV' || carOrTrim === 'ICE' || carOrTrim === 'HEV' || carOrTrim === 'PHEV') {
      return carOrTrim;
    }
    if (
      carOrTrim.includes('순수전기') ||
      carOrTrim.includes('완전 소프트웨어') ||
      carOrTrim.includes('Full-SDV') ||
      carOrTrim.includes('전기') ||
      carOrTrim.includes('i5') ||
      carOrTrim.includes('EV')
    ) {
      return 'EV';
    }
  }
  if (
    typeof carOrTrim === 'object' &&
    carOrTrim?.trim &&
    (carOrTrim.trim.includes('PHEV') || carOrTrim.trim.includes('플러그인'))
  ) {
    return 'PHEV';
  }
  if (
    typeof carOrTrim === 'string' &&
    (carOrTrim.includes('PHEV') || carOrTrim.includes('플러그인'))
  ) {
    return 'PHEV';
  }
  if (
    (typeof carOrTrim === 'object' && carOrTrim?.trim && (carOrTrim.trim.includes('하이브리드') || carOrTrim.trim.includes('HEV'))) ||
    (typeof carOrTrim === 'string' && (carOrTrim.includes('하이브리드') || carOrTrim.includes('HEV')))
  ) {
    return 'HEV';
  }
  if (model === '현대 아이오닉5' || model === '현대 아이오닉6' || model === '현대 아이오닉9' || model === '기아 EV4' || model === '기아 PV5' || model === 'BYD 돌핀' || model === 'BYD 아토 3' || model === 'BYD 씰' || model === 'BYD 씨라이언 7' || model === '지커 7X' || model === '지커 007GT' || model === 'MG ZS EV' || model === '위안청 쎄아' || model === '폭스바겐 ID.4' || model === '폭스바겐 ID.5' || model === '테슬라 모델3 하이랜드' || model === '테슬라 모델 Y' || model === 'BMW i4' || model === '벤츠 EQS' || model === 'GMC 허머EV') return 'EV';
  if (model === '뷰익 엘렉트라 E7' || model === 'BYD 씨라이언 06 DM-i') return 'PHEV';
  if (model === '르노 그랑 콜레오스' || model === '르노 아르카나' || model === '토요타 캠리' || model === '토요타 프리우스' || model === '토요타 라브4' || model === '토요타 시에나' || model === '토요타 알파드' || model === '토요타 크라운' || model === '혼다 어코드' || model === '혼다 CR-V' || model === '렉서스 ES' || model === '렉서스 RX') return 'HEV';
  return 'ICE';
}

export interface VehicleEfficiencySpec {
  powertrain: 'ICE' | 'HEV' | 'PHEV' | 'EV';
  fuelKmPerL: number;
  evKmPerKWh: number;
  primaryLabel: string;
}

// Distance-proportional fuel & battery efficiency per vehicle model
export function getVehicleEfficiency(
  model: CarModel,
  carOrTrim?: string | { powertrain?: 'ICE' | 'HEV' | 'PHEV' | 'EV'; trim?: string }
): VehicleEfficiencySpec {
  const powertrain = getVehiclePowertrain(model, carOrTrim);

  if (powertrain === 'EV') {
    const evKmPerKWh =
      model === 'EM오토 NO.1'
        ? 6.4
        : model === 'EM오토 NO.0'
        ? 5.9
        : model === 'EM오토 NO.2'
        ? 5.8
        : model === 'EM오토 NO.3'
        ? 5.2
        : model === '현대 아이오닉6'
        ? 6.2
        : model === '테슬라 모델3 하이랜드'
        ? 6.1
        : model === '테슬라 모델 Y'
        ? 5.6
        : model === '렉서스 ES'
        ? 5.5
        : model === '기아 EV4'
        ? 5.8
        : model === 'BYD 돌핀'
        ? 5.6
        : model === 'BYD 아토 3'
        ? 5.5
        : model === 'MG ZS EV'
        ? 5.4
        : model === '현대 아이오닉5'
        ? 5.4
        : model === '지커 007GT'
        ? 5.6
        : model === '지커 7X'
        ? 5.3
        : model === 'BYD 씰'
        ? 5.3
        : model === 'BMW 5시리즈'
        ? 5.2
        : model === '폭스바겐 ID.5'
        ? 5.2
        : model === 'BMW i4'
        ? 5.1
        : model === 'BYD 씨라이언 7'
        ? 4.9
        : model === '벤츠 EQS'
        ? 4.8
        : model === '기아 PV5'
        ? 4.8
        : model === '현대 스타리아'
        ? 4.7
        : model === '위안청 쎄아'
        ? 4.4
        : model === '현대 아이오닉9'
        ? 4.3
        : model === 'GMC 허머EV'
        ? 2.8
        : 5.1; // 폭스바겐 ID.4
    return {
      powertrain: 'EV',
      fuelKmPerL: 0,
      evKmPerKWh,
      primaryLabel:
        model === 'EM오토 NO.1'
          ? `Full-SDV 전비 ${evKmPerKWh.toFixed(1)} km/kWh`
          : model === 'EM오토 NO.0'
          ? `Full-SDV 밴 전비 ${evKmPerKWh.toFixed(1)} km/kWh`
          : model === 'EM오토 NO.2'
          ? `Full-SDV 중형 전비 ${evKmPerKWh.toFixed(1)} km/kWh`
          : model === 'EM오토 NO.3'
          ? `Full-SDV 대형 전비 ${evKmPerKWh.toFixed(1)} km/kWh`
          : `전비 ${evKmPerKWh.toFixed(1)} km/kWh`,
    };
  }

  if (powertrain === 'PHEV') {
    if (model === 'BYD 씨라이언 06 DM-i') {
      return {
        powertrain: 'PHEV',
        fuelKmPerL: 16.5,
        evKmPerKWh: 5.4,
        primaryLabel: '전비 5.4 km/kWh · DM-i 연비 16.5 km/L',
      };
    }
    if (model === '토요타 프리우스') {
      return {
        powertrain: 'PHEV',
        fuelKmPerL: 19.4,
        evKmPerKWh: 5.7,
        primaryLabel: '전비 5.7 km/kWh · PHEV 연비 19.4 km/L',
      };
    }
    if (model === '렉서스 RX') {
      return {
        powertrain: 'PHEV',
        fuelKmPerL: 14.0,
        evKmPerKWh: 4.8,
        primaryLabel: '전비 4.8 km/kWh · PHEV 연비 14.0 km/L',
      };
    }
    return {
      powertrain: 'PHEV',
      fuelKmPerL: 14.5,
      evKmPerKWh: 5.0,
      primaryLabel: '전비 5.0 km/kWh · 연비 14.5 km/L',
    };
  }

  if (powertrain === 'HEV') {
    const fuelKmPerL =
      model === '토요타 프리우스'
        ? 20.9
        : model === '토요타 캠리'
        ? 18.2
        : model === '렉서스 ES'
        ? 17.8
        : model === '르노 아르카나'
        ? 17.4
        : model === '토요타 크라운'
        ? 17.2
        : model === '혼다 어코드'
        ? 16.7
        : model === '토요타 라브4'
        ? 16.2
        : model === '토요타 시에나'
        ? 14.5
        : model === '현대 팰리세이드'
        ? 14.1
        : model === '혼다 CR-V'
        ? 15.1
        : model === '렉서스 RX'
        ? 13.6
        : model === '토요타 알파드'
        ? 13.5
        : model === '현대 스타리아'
        ? 13.0
        : 15.7;
    return {
      powertrain: 'HEV',
      fuelKmPerL,
      evKmPerKWh: 0,
      primaryLabel: `복합연비 ${fuelKmPerL.toFixed(1)} km/L`,
    };
  }

  // ICE models
  if (model === '혼다 PCX') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 45.0,
      evKmPerKWh: 0,
      primaryLabel: '이륜차 연비 45.0 km/L',
    };
  }

  if (model === '캐딜락 에스컬레이드') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 7.0,
      evKmPerKWh: 0,
      primaryLabel: '6.2L V8 플래그십 SUV 연비 7.0 km/L',
    };
  }

  if (model === '렉서스 LX') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 9.1,
      evKmPerKWh: 0,
      primaryLabel: 'V6 3.3 트윈터보 플래그십 SUV 연비 9.1 km/L',
    };
  }

  if (model === '혼다 파일럿') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 8.4,
      evKmPerKWh: 0,
      primaryLabel: 'V6 3.5 8인승 대형 SUV 연비 8.4 km/L',
    };
  }

  if (model === 'GMC 아카디아' || model === '포드 익스플로러' || model === '폭스바겐 아틀라스') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 9.2,
      evKmPerKWh: 0,
      primaryLabel: '대형 SUV 연비 9.2 km/L',
    };
  }

  if (model === 'GMC 시에라') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 6.9,
      evKmPerKWh: 0,
      primaryLabel: '6.2L V8 픽업트럭 연비 6.9 km/L',
    };
  }

  if (model === 'GMC 캐니언') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 8.8,
      evKmPerKWh: 0,
      primaryLabel: '2.7L 터보맥스 4WD 픽업 연비 8.8 km/L',
    };
  }

  if (model === '토요타 타코마') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 10.8,
      evKmPerKWh: 0,
      primaryLabel: 'i-FORCE 터보 4WD 연비 10.8 km/L',
    };
  }

  if (model === 'BMW X4') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 10.6,
      evKmPerKWh: 0,
      primaryLabel: 'xDrive20i/M40i 가솔린 쿠페 SUV 연비 10.6 km/L',
    };
  }

  if (model === '벤츠 C클래스') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.8,
      evKmPerKWh: 0,
      primaryLabel: 'C 200·300 48V MHEV 연비 12.8 km/L',
    };
  }

  if (model === '벤츠 E클래스') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.4,
      evKmPerKWh: 0,
      primaryLabel: 'E 300 4MATIC 48V MHEV 연비 12.4 km/L',
    };
  }

  if (model === '벤츠 GLB') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 11.4,
      evKmPerKWh: 0,
      primaryLabel: 'GLB 250 4MATIC 2.0 터보 가솔린 연비 11.4 km/L',
    };
  }

  if (model === '아우디 A6') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.6,
      evKmPerKWh: 0,
      primaryLabel: '45 TFSI 콰트로 연비 12.6 km/L',
    };
  }

  if (model === '기아 모닝') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 15.1,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 1.0 연비 15.1 km/L',
    };
  }

  if (model === '기아 셀토스') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.8,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 1.6 T-GDi 연비 12.8 km/L',
    };
  }

  if (model === 'EM오토 NO.1') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 17.4,
      evKmPerKWh: 0,
      primaryLabel: 'Semi-SDV 1.0 터보 연비 17.4 km/L',
    };
  }

  if (model === 'EM오토 NO.0') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 15.8,
      evKmPerKWh: 0,
      primaryLabel: 'Semi-SDV 밴 1.0 터보 연비 15.8 km/L',
    };
  }

  if (model === 'EM오토 NO.2') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 14.6,
      evKmPerKWh: 0,
      primaryLabel: 'Semi-SDV 1.6 터보 연비 14.6 km/L',
    };
  }

  if (model === 'EM오토 NO.3') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 11.8,
      evKmPerKWh: 0,
      primaryLabel: 'Semi-SDV 2.5 터보 연비 11.8 km/L',
    };
  }

  if (model === '현대 쏘나타') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 13.5,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 G2.0/1.6T 연비 13.5 km/L',
    };
  }

  if (model === '현대 그랜저') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 11.7,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 G2.5/3.5 플래그십 연비 11.7 km/L',
    };
  }

  if (model === '현대 투싼') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.5,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 1.6 T-GDi SUV 연비 12.5 km/L',
    };
  }

  if (model === '현대 싼타페') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 11.0,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 G2.5 T-GDi 중형 SUV 연비 11.0 km/L',
    };
  }

  if (model === '현대 팰리세이드') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 9.7,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 G2.5 터보 대형 SUV 연비 9.7 km/L',
    };
  }

  if (model === '현대 스타리아') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 10.8,
      evKmPerKWh: 0,
      primaryLabel: '2.2 디젤 / 3.5 LPi MPV 연비 10.8 km/L',
    };
  }

  if (model === '현대 캐스퍼') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 14.3,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 G1.0 경형 SUV 연비 14.3 km/L',
    };
  }

  if (model === '현대 쏘나타 택시') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 9.5,
      evKmPerKWh: 0,
      primaryLabel: '스마트스트림 LPG 2.0 LPi 연비 9.5 km/L',
    };
  }

  if (model === '현대 유니버스') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 4.5,
      evKmPerKWh: 0,
      primaryLabel: 'D6CC 12.7L 440PS 유로6 디젤 시외버스 연비 4.5 km/L',
    };
  }

  if (model === '스카니아 투어링') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 4.3,
      evKmPerKWh: 0,
      primaryLabel: 'DC13 13L 450PS 유로6 디젤 시외버스 연비 4.3 km/L',
    };
  }

  if (model === '볼보 9700') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 4.2,
      evKmPerKWh: 0,
      primaryLabel: '볼보 D11K/D13K 460PS I-Shift 3축 리무진 시외버스 연비 4.2 km/L',
    };
  }

  if (model === '만 라이온스 코치') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 4.4,
      evKmPerKWh: 0,
      primaryLabel: '만 D2676 470PS TipMatic 12단 리무진 시외버스 연비 4.4 km/L',
    };
  }

  if (model === '쉐보레 트레일블레이저') {
    return {
      powertrain: 'ICE',
      fuelKmPerL: 12.6,
      evKmPerKWh: 0,
      primaryLabel: '1.35 E-Turbo 스위처블 AWD 연비 12.6 km/L',
    };
  }

  return {
    powertrain: 'ICE',
    fuelKmPerL: 13.2,
    evKmPerKWh: 0,
    primaryLabel: '공인연비 13.2 km/L',
  };
}

const STORAGE_KEY = 'balhae_car_simulation_v12';

interface SimulationState {
  officialPriceAvante: number; // Hyundai Avante price
  officialPriceIoniq5: number; // Hyundai IONIQ 5 EV price
  officialPriceIoniq6: number; // Hyundai IONIQ 6 streamliner EV sedan price
  officialPriceIoniq9: number; // Hyundai IONIQ 9 flagship 3-row EV SUV price
  officialPriceSonata: number; // Hyundai Sonata The Edge mid-size sedan price
  officialPriceGrandeur: number; // Hyundai Grandeur GN7 flagship sedan price
  officialPriceTucson: number; // Hyundai Tucson compact-mid SUV price
  officialPriceSantafe: number; // Hyundai Santa Fe MX5 mid-size SUV price
  officialPricePalisade: number; // Hyundai Palisade LX3 flagship SUV price
  officialPriceStaria: number; // Hyundai Staria (ICE / HEV / EV) multi-purpose MPV price
  officialPriceCasper: number; // Hyundai Casper compact entry SUV price
  officialPriceSonataTaxi: number; // Hyundai Sonata Taxi LPi commercial taxi price
  officialPriceUniverse: number; // Hyundai Universe intercity express coach bus price
  officialPriceScaniaTouring: number; // Scania Touring HD intercity express coach bus price
  officialPriceVolvo9700: number; // Volvo 9700 intercity express coach bus price
  officialPriceManLionsCoach: number; // MAN Lion's Coach intercity express coach bus price
  officialPriceEmNo1: number; // EM Auto (Balhae-Hyundai JV) NO.1 Compact SDV Smart Sedan price
  officialPriceEmNo0: number; // EM Auto (Balhae-Hyundai JV) NO.0 Compact SDV Smart Van price
  officialPriceEmNo2: number; // EM Auto (Balhae-Hyundai JV) NO.2 Mid-size SDV Smart Sedan price
  officialPriceEmNo3: number; // EM Auto (Balhae-Hyundai JV) NO.3 Full-size Flagship SDV Sedan price
  officialPriceMorning: number; // Kia Morning city car price
  officialPriceSeltos: number; // Kia Seltos compact SUV price
  officialPriceEv4: number; // Kia EV4 pure electric fastback sedan price
  officialPricePv5: number; // Kia PV5 pure electric PBV modular van price
  officialPriceBydDolphin: number; // BYD Dolphin pure electric hatchback price
  officialPriceBydAtto3: number; // BYD Atto 3 pure electric compact SUV price
  officialPriceBydSealion06: number; // BYD Sealion 06 DM-i Plug-in Hybrid SUV price
  officialPriceBydSeal: number; // BYD SEAL pure electric performance sedan price
  officialPriceBydSealion7: number; // BYD Sealion 7 pure electric coupe SUV price
  officialPriceZeekr7x: number; // Zeekr 7X pure electric SUV price
  officialPriceZeekr007Gt: number; // Zeekr 007GT pure electric shooting brake GT price
  officialPriceMgZsEv: number; // MG ZS EV pure electric compact SUV price
  officialPriceYuanchengSea: number; // Yuancheng (Farizon) SE-A pure electric commercial van price
  officialPriceFilante: number; // Renault Filante price
  officialPriceGrandKoleos: number; // Renault Grand Koleos price
  officialPriceArkana: number; // Renault Arkana E-Tech Hybrid Coupe SUV price
  officialPriceTrax: number; // Chevrolet Trax Crossover price
  officialPriceTrailblazer: number; // Chevrolet Trailblazer SUV price
  officialPriceElectra: number; // Buick Electra E7 price
  officialPriceFord: number; // Ford Explorer price
  officialPriceAtlas: number; // Volkswagen Atlas price
  officialPriceGolf: number; // Volkswagen Golf price
  officialPriceId4: number; // Volkswagen ID.4 pure EV price
  officialPriceId5: number; // Volkswagen ID.5 pure EV coupe SUV price
  officialPriceCamry: number; // Toyota Camry price
  officialPricePrius: number; // Toyota Prius 5th Gen Hybrid price
  officialPriceRav4: number; // Toyota RAV4 6th Gen Hybrid E-Four SUV price
  officialPriceTacoma: number; // Toyota Tacoma pickup truck price
  officialPriceSienna: number; // Toyota Sienna Hybrid minivan price
  officialPriceAlphard: number; // Toyota Alphard Executive Lounge Hybrid MPV price
  officialPriceCrown: number; // Toyota Crown Crossover Hybrid flagship price
  officialPricePcx: number; // Honda PCX motorcycle price
  officialPriceAccord: number; // Honda Accord 11th Gen Hybrid sedan price
  officialPriceCrv: number; // Honda CR-V 6th Gen Hybrid SUV price
  officialPricePilot: number; // Honda Pilot 4th Gen V6 8-seater SUV price
  officialPriceAcadia: number; // GMC Acadia SUV price
  officialPriceSierra: number; // GMC Sierra Denali V8 pickup truck price
  officialPriceCanyon: number; // GMC Canyon AT4X off-road pickup truck price
  officialPriceHummerEv: number; // GMC Hummer EV electric super SUV price
  officialPriceEscalade: number; // Cadillac Escalade full-size flagship SUV price
  officialPriceModel3: number; // Tesla Model 3 Highland pure EV price
  officialPriceModelY: number; // Tesla Model Y pure EV SUV price
  officialPriceBmw5: number; // BMW 5 Series (Gasoline / i5 EV) price
  officialPriceBmwX4: number; // BMW X4 Sports Activity Coupe SUV price
  officialPriceBmwI4: number; // BMW i4 pure EV Gran Coupe price
  officialPriceBenzCClass: number; // Mercedes-Benz C-Class W206 sedan price
  officialPriceBenzEClass: number; // Mercedes-Benz E-Class sedan price
  officialPriceBenzGlb: number; // Mercedes-Benz GLB Gasoline SUV price
  officialPriceBenzEqs: number; // Mercedes-Benz EQS Flagship EV Sedan price
  officialPriceLexusEs: number; // Lexus ES (HEV / EV) luxury sedan price
  officialPriceLexusRx: number; // Lexus RX (HEV / PHEV) luxury mid-size SUV price
  officialPriceLexusLx: number; // Lexus LX 500d / 600 flagship SUV price
  officialPriceAudiA6: number; // Audi A6 quattro sedan price
  borderTaxKRW: number; // Cross-border toll between Balhae & Korea (default 1,000 KRW)
  uberQuestEnabled: boolean; // Uber ride-hailing quest mode toggle
  uberQuests: UberQuest[]; // Real passenger ride quests
  uberEatsEnabled: boolean; // Uber Eats Goyang-si restaurant delivery toggle
  uberEatsQuests: UberEatsQuest[]; // Uber Eats delivery quests from Goyang Google Maps restaurants
  uberEatsCompletedCount: number;
  uberEatsTotalEarnedKRW: number;
  deliveryQuestEnabled: boolean; // McDonald's/BurgerKing/Starbucks delivery quest toggle
  deliveryQuests: DeliveryQuest[]; // Food & cafe delivery quests
  mcdonalds: McDonaldStore[]; // McDonald's store locations in Goyang & Korea
  burgerKings: BurgerKingStore[]; // Burger King store locations in Goyang & Korea
  starbucksStores: StarbucksStore[]; // Starbucks store locations in Goyang & Korea
  daisoStores: DaisoStore[]; // Daiso store locations in Goyang & Korea
  evStations: EVChargingStation[]; // EV Charging stations in Goyang & Korea
  marketEvents: MarketEvent[]; // Developer dynamic events
  ilsanPriceIndex: number; // Real Estate index for Ilsan-gu (Balhae Capital, default 1.0)
  deogyangPriceIndex: number; // Real Estate index for Deogyang-gu (default 1.0)
  houses: HouseProperty[]; // Real estate residential properties
  fuelCapacityLiters: number; // 60L (ICE/HEV/PHEV)
  currentFuelLiters: number; // Current vehicle fuel in Liters
  batteryCapacityKWh: number; // 82kWh (Pure EV ID.4) / 25kWh (PHEV Electra)
  currentBatteryKWh: number; // Current battery charge in kWh
  theme: AppTheme; // 'dark' | 'light'
  users: User[];
  currentUserId: string;
  ownedCars: OwnedCar[];
  usedListings: UsedListing[];
  salaryLogs: SalaryLog[];
  transactions: TransactionRecord[];
  leisureActivities: LeisureActivity[];
  buddhistLifestyle: BuddhistLifestyleSettings;
  jobPostings: JobPosting[];
  businesses: RegisteredBusiness[];
  imperialNews: ImperialBroadcastNews[];
  taxSettings: TaxSettings;
  taxBills: TaxBillRecord[];
  imperialTaxTreasuryKRW: number;
  territoryTaxTotals: TerritoryTaxTotals;
  intercityBusRoutes: IntercityBusRoute[];
  registeredCharacters: RegisteredCharacter[];
  characterBonds: CharacterBondLink[];
  activePartyByUser: Record<string, string[]>;
  fortuneHistory: FortuneConsultationRecord[];
  royalProfiles: Record<string, RoyalLifeProfile>;
  pendingRoyalEventByUser: Record<string, RoyalCourtEvent | null>;
  commonerProfiles: Record<string, CommonerLifeProfile>;
  pendingCommonerEventByUser: Record<string, CommonerFolkEvent | null>;
  emperorProfiles: Record<string, EmperorLifeProfile>;
  pendingEmperorEventByUser: Record<string, EmperorStateEvent | null>;
}

export const DEFAULT_TAX_SETTINGS: TaxSettings = {
  enabled: true,
  incomeTaxRatePct: 3.3,
  carAcquisitionTaxRatePct: 7,
  realEstateTaxRatePct: 4,
  propertyTaxRatePct: 0.3,
  vehicleAnnualTaxKRW: 120000,
  businessTaxPerBizKRW: 80000,
  territoryLandTaxKRW: 50000,
  consumptionVatRatePct: 5,
  domesticTollKRW: 500,
  royalDiscountPct: 50,
  emperorExempt: true,
};

function getUserTaxMultiplier(
  user: User,
  taxSettings: TaxSettings
): { multiplier: number; discountPct: number; isExempt: boolean } {
  if (!taxSettings.enabled) {
    return { multiplier: 0, discountPct: 100, isExempt: true };
  }
  if ((user.role === 'developer' || user.socialRank === '황제') && taxSettings.emperorExempt) {
    return { multiplier: 0, discountPct: 100, isExempt: true };
  }
  if (user.socialRank === '황족') {
    const discountPct = Math.max(0, Math.min(100, taxSettings.royalDiscountPct));
    const multiplier = (100 - discountPct) / 100;
    return { multiplier, discountPct, isExempt: discountPct >= 100 };
  }
  return { multiplier: 1, discountPct: 0, isExempt: false };
}

function computeWithholdingTax(user: User, grossAmount: number, taxSettings: TaxSettings) {
  const { multiplier, isExempt } = getUserTaxMultiplier(user, taxSettings);
  if (user.role === 'developer' || isExempt || grossAmount <= 0 || taxSettings.incomeTaxRatePct <= 0) {
    return { grossAmount, taxAmount: 0, netAmount: grossAmount, effectiveRatePct: 0 };
  }
  const effectiveRatePct = Math.max(0, parseFloat((taxSettings.incomeTaxRatePct * multiplier).toFixed(2)));
  const taxAmount = Math.max(0, Math.round((grossAmount * effectiveRatePct) / 100));
  const netAmount = Math.max(0, grossAmount - taxAmount);
  return { grossAmount, taxAmount, netAmount, effectiveRatePct };
}

function computeAcquisitionTax(
  user: User,
  basePrice: number,
  baseRatePct: number,
  taxSettings: TaxSettings
) {
  const { multiplier, isExempt } = getUserTaxMultiplier(user, taxSettings);
  if (user.role === 'developer' || isExempt || basePrice <= 0 || baseRatePct <= 0) {
    return { taxAmount: 0, effectiveRatePct: 0 };
  }
  const effectiveRatePct = Math.max(0, parseFloat((baseRatePct * multiplier).toFixed(2)));
  const taxAmount = Math.max(0, Math.round((basePrice * effectiveRatePct) / 100));
  return { taxAmount, effectiveRatePct };
}

function computeConsumptionTax(
  user: User,
  baseAmount: number,
  taxSettings: TaxSettings
) {
  const { multiplier, isExempt } = getUserTaxMultiplier(user, taxSettings);
  const vatRate = taxSettings.consumptionVatRatePct ?? 0;
  if (user.role === 'developer' || isExempt || baseAmount <= 0 || vatRate <= 0) {
    return { taxAmount: 0, effectiveRatePct: 0 };
  }
  const effectiveRatePct = Math.max(0, parseFloat((vatRate * multiplier).toFixed(2)));
  const taxAmount = Math.max(0, Math.round((baseAmount * effectiveRatePct) / 100));
  return { taxAmount, effectiveRatePct };
}

function getCitizenTerritoryDistrict(
  user: User,
  houses: HouseProperty[],
  businesses: RegisteredBusiness[]
): '일산구' | '덕양구' {
  const ownedHouse = houses.find((h) => h.ownerId === user.id);
  if (ownedHouse) return ownedHouse.district;
  const ownedBiz = businesses.find((b) => b.ownerId === user.id && b.territory === '발해제국');
  if (ownedBiz) {
    return ownedBiz.location.includes('덕양') || ownedBiz.location.includes('행주') ? '덕양구' : '일산구';
  }
  const hash = user.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return hash % 2 === 0 ? '일산구' : '덕양구';
}

export const INITIAL_BUSINESSES: RegisteredBusiness[] = [
  {
    id: 'biz-init-1',
    businessNumber: '128-81-77012',
    kind: '기업등록',
    name: '발해 스마트 모빌리티(주)',
    ownerId: 'dev-master',
    ownerNickname: '황제 (대발해)',
    territory: '발해제국',
    location: '발해제국 일산구 장항동 엠시티타워',
    scale: '가상 기업',
    industry: '모빌리티·운수',
    icon: '🚘',
    capitalKRW: 50000000,
    revenuePerCycleKRW: 950000,
    projectSummary: 'EM오토 SDV 스마트카 관제 및 고양시 자율주행 셔틀·택시 플랫폼 운영 법인',
    hiringEnabled: true,
    hiringPosition: '모빌리티 운영 매니저',
    hiringCategory: '구인구직',
    hiringPayoutKRW: 650000,
    linkedPostingId: 'job-balhae-emauto-1',
    status: '영업중',
    totalEarnedKRW: 2850000,
    operationCount: 3,
    createdAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'biz-init-2',
    businessNumber: '128-24-40918',
    kind: '자영업',
    name: '일산 호수공원 로스터리 카페',
    ownerId: 'citizen-1',
    ownerNickname: '김발해',
    territory: '발해제국',
    location: '발해제국 일산구 호수로 595',
    scale: '자영업',
    industry: '외식·카페·맛집',
    icon: '☕',
    capitalKRW: 15000000,
    revenuePerCycleKRW: 580000,
    projectSummary: '호수공원 산책객과 우버잇츠 배달 주문을 동시에 소화하는 스페셜티 개인 카페',
    hiringEnabled: false,
    status: '영업중',
    totalEarnedKRW: 1740000,
    operationCount: 3,
    createdAt: '2026-11-15T12:30:00.000Z',
  },
  {
    id: 'biz-init-3',
    businessNumber: 'BAL-APP-2026-01',
    kind: '사업신청',
    name: '고양-서울 광역 택시·배달 연계 사업',
    ownerId: 'dev-master',
    ownerNickname: '황제 (대발해)',
    territory: '대한민국',
    location: '대한민국 경기도 고양시 ~ 서울 마포구',
    scale: '스타트업',
    industry: 'IT·소프트웨어',
    icon: '📑',
    capitalKRW: 20000000,
    revenuePerCycleKRW: 820000,
    projectSummary: '현대 쏘나타 택시 및 우버잇츠 배달망을 실시간 연결하는 국경 간 모빌리티 신규 인허가 사업',
    hiringEnabled: false,
    status: '승인완료',
    totalEarnedKRW: 1640000,
    operationCount: 2,
    createdAt: '2026-11-16T01:20:00.000Z',
  },
];

export const INITIAL_IMPERIAL_NEWS: ImperialBroadcastNews[] = [
  {
    id: 'imp-news-1',
    category: '황제 칙령',
    headline: '황제 어명: 고양특례시 일산·덕양 전역 스마트 모빌리티·주거 인프라 확충',
    body: '대발해제국 황실정부는 수도 일산구와 덕양구 행주궁 일대의 도로망, EV 초급속 충전소 및 100인치 스마트 TV 언론망 연동을 전면 완료했다고 공식 발표했습니다.',
    anchorName: '👑 황제 (대발해)',
    authorId: 'dev-master',
    isUrgent: true,
    publishedAt: '2026-11-16T03:30:00.000Z',
  },
  {
    id: 'imp-news-2',
    category: '정부 발표',
    headline: '발해제국-대한민국 통합 구직·채용관 공식 개청…클릭 즉시 취직 시행',
    body: '현실 대기업·가상 기업·중소기업·스타트업·자영업을 총망라한 통합 일자리 포털이 가동되어 모든 시민이 구인구직·일용직·알바에 즉시 취직할 수 있습니다.',
    anchorName: '황실공보처',
    authorId: 'dev-master',
    isUrgent: false,
    publishedAt: '2026-11-16T02:15:00.000Z',
  },
  {
    id: 'imp-news-3',
    category: '경제·부동산',
    headline: 'EM오토 NO.0·NO.1 양산 돌입 및 고양시 우버잇츠 배달 경제 호황',
    body: '발해-현대 합작 브랜드 EM오토의 경형 SDV 스마트카 출고 확대와 함께 고양시 맛집 우버잇츠 파트너 기사의 일일 수익이 사상 최고치를 경신했습니다.',
    anchorName: '황실경제부',
    authorId: 'dev-master',
    isUrgent: false,
    publishedAt: '2026-11-16T01:00:00.000Z',
  },
];

export const INITIAL_JOB_POSTINGS: JobPosting[] = [
  {
    id: 'job-balhae-emperor-1',
    territory: '발해제국',
    location: '발해제국 덕양구 행주궁 황실 집무실',
    companyName: '대발해제국 황실',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '황제 (대발해제국 국가 원수 · 최고 통치자)',
    mappedJob: '황제',
    payoutKRW: 3000000,
    payLabel: '1회 국정 정산 3,000,000원 (황실 내탕금)',
    badgeIcon: '👑',
    requirements: '제국 통치 철학 · 신분제·경제·부동산 총괄 역량',
    description: '황제 그 자체가 하나의 직업! 대발해제국 국정 결재, 신분 책봉, 공시가 조정, 행주궁 집무를 직접 수행합니다.',
    postedAgo: '상시 임명',
    urgent: true,
  },
  {
    id: 'job-balhae-emauto-1',
    territory: '발해제국',
    location: '발해제국 일산구 킨텍스 모빌리티밸리',
    companyName: 'EM오토 (발해·현대 합작)',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: 'NO.1 · NO.0 SDV 소프트웨어 전장 엔지니어',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1350000,
    payLabel: '1회 정산 1,350,000원 (정규직)',
    badgeIcon: '🚘',
    requirements: '차량 제어 SW·OTA·스마트카 관심자 우대',
    description: '발해제국과 현대자동차 합작 브랜드 EM오토의 경형 SDV 스마트카 OTA 및 전장 통합 개발 직무.',
    postedAgo: '방금 전',
    urgent: true,
  },
  {
    id: 'job-rok-samsung-1',
    territory: '대한민국',
    location: '대한민국 경기도 화성·평택 캠퍼스',
    companyName: '삼성전자',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: 'DS부문 파운드리·HBM 설비 오퍼레이터',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1550000,
    payLabel: '1회 정산 1,550,000원 (대기업 정규)',
    badgeIcon: '💠',
    requirements: '교대 근무 가능자 · 초대졸/학사 이상',
    description: '대한민국 대표 반도체 메가 팹에서 차세대 AI 메모리 및 초미세 공정 라인을 운영합니다.',
    postedAgo: '5분 전',
    urgent: true,
  },
  {
    id: 'job-balhae-cafe-alba',
    territory: '발해제국',
    location: '발해제국 일산구 정발산 밤리단길',
    companyName: '정발산 로스터리 카페',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '주말·오후 스페셜티 바리스타 & 홀 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 115000,
    payLabel: '시프트 115,000원 (시급 13,500원)',
    badgeIcon: '☕',
    requirements: '초보 가능 · 밝은 미소 · 음료 제조 교육 제공',
    description: '일산 밤리단길 핫플레이스 로스터리 카페에서 핸드드립과 디저트 서빙을 맡을 알바생 모집.',
    postedAgo: '11분 전',
  },
  {
    id: 'job-rok-coupang-daily',
    territory: '대한민국',
    location: '대한민국 경기도 고양·인천 물류센터',
    companyName: '쿠팡풀필먼트서비스',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '일용직',
    positionTitle: '단기 입고·출고·피킹 당일 일용직 (셔틀 운행)',
    mappedJob: '알바/일용직',
    payoutKRW: 210000,
    payLabel: '일당 210,000원 (당일 즉시 지급)',
    badgeIcon: '📦',
    requirements: '신분증 지참 · 초보 환영 · 1일 단위 근무',
    description: '일산·덕양 무료 셔틀버스 지원! 바코드 스캔 및 상품 분류 당일 정산 일용직입니다.',
    postedAgo: '14분 전',
    urgent: true,
  },
  {
    id: 'job-balhae-hyundai-motor',
    territory: '대한민국',
    location: '대한민국 경기도 화성·서울 양재',
    companyName: '현대자동차',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: '전동화 플랫폼·아이오닉 품질 검증 스페셜리스트',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1480000,
    payLabel: '1회 정산 1,480,000원 (정규직)',
    badgeIcon: '🚙',
    requirements: '자동차·배터리 제어 이해 · 운전면허 필수',
    description: '현대자동차 및 발해-현대 합작 EV 라인업의 주행 성능과 충전 품질을 검증하는 핵심 직군.',
    postedAgo: '18분 전',
  },
  {
    id: 'job-balhae-bamridan-startup',
    territory: '발해제국',
    location: '발해제국 일산구 마두동 호수테크타워',
    companyName: '밤리단AI모빌리티',
    companyScale: '스타트업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '고양시 로드맵 자율주행 데이터 풀스택 개발자',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1180000,
    payLabel: '1회 정산 1,180,000원 (스톡옵션)',
    badgeIcon: '🚀',
    requirements: 'TypeScript/React 또는 모빌리티 관제 경험',
    description: '발해제국 일산·덕양 실시간 도로 데이터 및 배달 라우팅 AI를 개발하는 급성장 스타트업.',
    postedAgo: '22분 전',
  },
  {
    id: 'job-balhae-haengju-daily',
    territory: '발해제국',
    location: '발해제국 덕양구 행주동 행주궁',
    companyName: '행주궁 황실조경관리단',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '일용직',
    positionTitle: '황실 정원·청룡문 대광장 보수 및 조경 일용직',
    mappedJob: '알바/일용직',
    payoutKRW: 260000,
    payLabel: '일당 260,000원 (황실 식권 포함)',
    badgeIcon: '🏯',
    requirements: '신체 건강한 시민·황족 누구나 당일 지원 가능',
    description: '대발해제국 황실 정식 궁궐 행주궁의 전통 소나무·연못 및 궁궐 전각 주변 정비를 맡습니다.',
    postedAgo: '27분 전',
  },
  {
    id: 'job-rok-pangyo-startup',
    territory: '대한민국',
    location: '대한민국 성남시 분당구 판교테크노밸리',
    companyName: '판교하이퍼AI',
    companyScale: '스타트업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: 'LLM 에이전트 서비스 프로덕트 매니저 (PM)',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1220000,
    payLabel: '1회 정산 1,220,000원 (유연근무)',
    badgeIcon: '🧠',
    requirements: 'AI 서비스 기획 또는 데이터 분석 경험자',
    description: '판교 유망 AI 스타트업에서 B2B 엔터프라이즈 자동화 솔루션을 총괄할 PM을 채용합니다.',
    postedAgo: '32분 전',
  },
  {
    id: 'job-balhae-goyang-sme',
    territory: '발해제국',
    location: '발해제국 덕양구 삼송 테크노밸리',
    companyName: '(주)고양정밀오토파츠',
    companyScale: '중소기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '전기차 감속기·브레이크 정밀 CNC 가공 기술직',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 880000,
    payLabel: '1회 정산 880,000원 (주5일)',
    badgeIcon: '⚙️',
    requirements: '기계 가공 경력 우대 · 신입 사내 교육 완비',
    description: 'EM오토 및 국내 완성차에 핵심 섀시 부품을 납품하는 발해제국 강소 중소기업입니다.',
    postedAgo: '38분 전',
  },
  {
    id: 'job-rok-hongdae-alba',
    territory: '대한민국',
    location: '대한민국 서울 마포구 홍대입구 연남동',
    companyName: '홍대 인디북스 & 에스프레소바',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '독립서점 카운터 관리 및 야간 에스프레소 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 125000,
    payLabel: '시프트 125,000원 (주휴수당 포함)',
    badgeIcon: '📚',
    requirements: '책과 음악을 좋아하는 분 · 단기/장기 모두 가능',
    description: '연남동 골목 감성 서점 겸 에스프레소바에서 손님 응대 및 도서 진열을 도와주세요.',
    postedAgo: '44분 전',
  },
  {
    id: 'job-balhae-starfield-hyundai',
    territory: '발해제국',
    location: '발해제국 덕양구 삼송 스타필드',
    companyName: '스타필드 고양',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '플래그십 팝업스토어 고객 안내·매장 스태프 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 138000,
    payLabel: '시프트 138,000원 (식대 별도)',
    badgeIcon: '🏬',
    requirements: '주말 근무 가능자 · 대학생/프리터 환영',
    description: '스타필드 고양 중앙 아트리움 대형 브랜드 팝업스토어 안내 및 재고 관리 스태프.',
    postedAgo: '50분 전',
  },
  {
    id: 'job-rok-naver-1',
    territory: '대한민국',
    location: '대한민국 성남시 분당구 정자동 1784',
    companyName: '네이버 (NAVER)',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: '네이버 지도·플레이스 백엔드 플랫폼 엔지니어',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1520000,
    payLabel: '1회 정산 1,520,000원 (정규직)',
    badgeIcon: '💚',
    requirements: '대규모 트래픽 분산 처리 및 위치 기반 API 경력',
    description: '대한민국 1위 지도·검색 플랫폼 네이버 1784 본사에서 초정밀 공간 데이터 시스템을 구축합니다.',
    postedAgo: '56분 전',
  },
  {
    id: 'job-balhae-burger-shop',
    territory: '발해제국',
    location: '발해제국 일산구 라페스타 중앙로',
    companyName: '밤리단길 수제버거 공방',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '스매쉬 버거 그릴 보조 & 우버잇츠 포장 알바',
    mappedJob: '배달기사',
    payoutKRW: 128000,
    payLabel: '시프트 128,000원 (버거 식사 제공)',
    badgeIcon: '🍔',
    requirements: '보건증 소지(입사 후 발급 가능) · 책임감 있는 분',
    description: '고양시 우버잇츠 주문 폭주 맛집! 그릴 보조 및 배달 라이더 픽업대 패킹을 담당합니다.',
    postedAgo: '1시간 전',
  },
  {
    id: 'job-balhae-royal-mobility',
    territory: '발해제국',
    location: '발해제국 일산구 백석역 황실교통청',
    companyName: '발해황실모빌리티공사',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '고양-서울 자유로 광역 VIP·우버 호출 전담 기사',
    mappedJob: '우버기사',
    payoutKRW: 1050000,
    payLabel: '1회 정산 1,050,000원 (국영 공사)',
    badgeIcon: '👑',
    requirements: '1종/2종 보통 면허 · 무사고 운전자 우대',
    description: '발해제국 황실 및 국빈, 대기업 임원의 일산-서울 국경 검문소 논스톱 의전 운행을 담당합니다.',
    postedAgo: '1시간 전',
  },
  {
    id: 'job-rok-seoul-construct',
    territory: '대한민국',
    location: '대한민국 서울 마곡·여의도 현장',
    companyName: '서울메가시티 건설단',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '일용직',
    positionTitle: '수도권 GTX·복합환승센터 마감 자재 양중 일용직',
    mappedJob: '알바/일용직',
    payoutKRW: 290000,
    payLabel: '일당 290,000원 (안전화 지급)',
    badgeIcon: '🏗️',
    requirements: '기초안전보건교육 이수자 우대 · 당일 현금성 정산',
    description: '서울·수도권 대심도 교통망과 초고층 랜드마크 현장 자재 정리 및 지원 인력 모집.',
    postedAgo: '1시간 전',
  },
  {
    id: 'job-balhae-energy-corp',
    territory: '발해제국',
    location: '발해제국 일산구 대화동 초급속충전단지',
    companyName: '대발해에너지',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '350kW 초급속 EV 충전 인프라 관제·안전 기사',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1120000,
    payLabel: '1회 정산 1,120,000원 (공기업)',
    badgeIcon: '⚡',
    requirements: '전기·에너지 설비 점검 가능자 우대',
    description: '고양특례시 전역 친환경 EV 충전소 및 수소·태양광 스마트 그리드 통합 관제 업무.',
    postedAgo: '1시간 전',
  },
  {
    id: 'job-rok-skhynix-1',
    territory: '대한민국',
    location: '대한민국 경기도 이천시 부발읍',
    companyName: 'SK하이닉스',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: 'AI 차세대 HBM4 패키징 테스트 엔지니어',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1500000,
    payLabel: '1회 정산 1,500,000원 (성과급 별도)',
    badgeIcon: '🔬',
    requirements: '전자·반도체 공학 및 클린룸 공정 이해',
    description: '글로벌 AI 메모리 선도 기업 SK하이닉스 이천 본사에서 초고대역폭 메모리 수율을 혁신합니다.',
    postedAgo: '2시간 전',
  },
  {
    id: 'job-balhae-cjenm-alba',
    territory: '발해제국',
    location: '발해제국 일산구 장항동 빛마루·CJ 스튜디오',
    companyName: 'CJ ENM 일산 스튜디오',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '일용직',
    positionTitle: '생방송·드라마 세트장 촬영 보조 및 장비 이동 일용직',
    mappedJob: '알바/일용직',
    payoutKRW: 235000,
    payLabel: '일당 235,000원 (야간 수당 별도)',
    badgeIcon: '🎬',
    requirements: '방송 현장 체험 희망자 · 체력 우수자 환영',
    description: '대발해제국 일산 미디어 시티 스튜디오의 대형 예능·드라마 세트 세팅 및 현장 스태프 지원.',
    postedAgo: '2시간 전',
  },
  {
    id: 'job-rok-seongsu-sme',
    territory: '대한민국',
    location: '대한민국 서울 성동구 성수동2가',
    companyName: '성수패션물류(주)',
    companyScale: '중소기업',
    isVirtualCompany: false,
    category: '일용직',
    positionTitle: '디자이너 브랜드 의류 검수·택배 출고 일용직',
    mappedJob: '배달기사',
    payoutKRW: 185000,
    payLabel: '일당 185,000원 (성수역 도보 5분)',
    badgeIcon: '👕',
    requirements: '꼼꼼한 성격 · 단기 1일 근무 가능',
    description: '성수동 인기 K-패션 브랜드 물류센터에서 신상 의류 스팀·검품 및 송장 부착 작업을 수행합니다.',
    postedAgo: '2시간 전',
  },
  {
    id: 'job-balhae-hwanglip-cinema',
    territory: '발해제국',
    location: '발해제국 일산구 주엽동 황립시네마타워',
    companyName: '황립시네마 미디어그룹',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '알바',
    positionTitle: '황립 IMAX 극장 매점·티켓 검표 드리미 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 118000,
    payLabel: '시프트 118,000원 (무료 관람권 제공)',
    badgeIcon: '🍿',
    requirements: '영화 마니아 환영 · 주 2~5일 선택 근무',
    description: '발해제국 최고급 황립시네마 멀티플렉스 상영관 안내 및 시그니처 팝콘 스태프.',
    postedAgo: '2시간 전',
  },
  {
    id: 'job-rok-gangnam-gukbap',
    territory: '대한민국',
    location: '대한민국 서울 강남구 역삼동 강남역',
    companyName: '강남역 종로할매국밥',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '점심 피크타임 홀 서빙 & 테이블 세팅 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 132000,
    payLabel: '시프트 132,000원 (든든한 식사 제공)',
    badgeIcon: '🍲',
    requirements: '오전 11시~오후 3시 집중 타임 · 즉시 출근 우대',
    description: '강남역 직장인들의 성지! 회전율 빠른 점심 타임 손님 응대 및 반찬 리필 알바입니다.',
    postedAgo: '3시간 전',
  },
  {
    id: 'job-rok-quantum-semi',
    territory: '대한민국',
    location: '대한민국 경기도 용인·수원 광교',
    companyName: '(주)한강퀀텀반도체',
    companyScale: '가상 기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '양자 컴퓨팅 칩셋 패키징 연구원',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1420000,
    payLabel: '1회 정산 1,420,000원 (정규직)',
    badgeIcon: '⚛️',
    requirements: '물리·전자·재료 관련 관심자 및 연구 지원자',
    description: '대한민국 차세대 양자 프로세서 상용화를 이끄는 R&D 중심 하이테크 기업.',
    postedAgo: '3시간 전',
  },
  {
    id: 'job-balhae-biomed-sme',
    territory: '발해제국',
    location: '발해제국 일산구 풍동 바이오단지',
    companyName: '일산바이오메드(주)',
    companyScale: '중소기업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '체외진단 키트 QC 품질관리 및 검수 사원',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 840000,
    payLabel: '1회 정산 840,000원 (정규직)',
    badgeIcon: '🧬',
    requirements: '초보자 교육 지원 · 쾌적한 실내 연구소 환경',
    description: '고양시 바이오 메디컬 클러스터 내 수출 강소기업에서 진단 시약 품질 검수를 담당합니다.',
    postedAgo: '3시간 전',
  },
  {
    id: 'job-balhae-eel-shop',
    territory: '발해제국',
    location: '발해제국 덕양구 행주산성 먹거리촌',
    companyName: '행주산성 황금장어 본가',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '주말 숯불 장어구이 홀 서빙 & 발렛 안내',
    mappedJob: '알바/일용직',
    payoutKRW: 145000,
    payLabel: '시프트 145,000원 (보양식 제공)',
    badgeIcon: '🔥',
    requirements: '운전면허 소지 시 추가 우대 · 친절한 서비스 마인드',
    description: '대발해제국 미식가들이 찾는 행주산성 명소! 주말 방문객 안내 및 숯불 세팅 알바.',
    postedAgo: '4시간 전',
  },
  {
    id: 'job-rok-kakao-1',
    territory: '대한민국',
    location: '대한민국 성남시 판교 아지트',
    companyName: '카카오 (Kakao)',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: '카카오 T 모빌리티 서비스 운영 및 배차 매니저',
    mappedJob: '우버기사',
    payoutKRW: 1290000,
    payLabel: '1회 정산 1,290,000원 (정규직)',
    badgeIcon: '💛',
    requirements: '모빌리티·배달 생태계 이해 및 데이터 분석 능력',
    description: '판교 아지트에서 실시간 택시·대리·퀵 배차 효율화 및 기사 파트너 지원 정책을 운영합니다.',
    postedAgo: '4시간 전',
  },
  {
    id: 'job-balhae-ubereats-partner',
    territory: '발해제국',
    location: '발해제국 일산구·덕양구 전역 (구글지도 맛집)',
    companyName: '우버잇츠 고양 파트너스',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '고양시 맛집 즉시 픽업·배달 플렉스 라이더',
    mappedJob: '우버잇츠 기사',
    payoutKRW: 165000,
    payLabel: '시프트 165,000원 (+배달 건별 별도)',
    badgeIcon: '🥡',
    requirements: '자전거·PCX 오토바이·자차 모두 가능',
    description: '원하는 시간에만 자유롭게 켜고 일산·덕양 구글지도 맛집 음식을 배달해 수익을 올리세요!',
    postedAgo: '4시간 전',
    urgent: true,
  },
  {
    id: 'job-rok-fintech-startup',
    territory: '대한민국',
    location: '대한민국 서울 강남구 테헤란로',
    companyName: '강남넥스트핀테크',
    companyScale: '스타트업',
    isVirtualCompany: true,
    category: '구인구직',
    positionTitle: '원화-발해화 실시간 환전 API 백엔드 개발자',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1260000,
    payLabel: '1회 정산 1,260,000원 (스톡옵션)',
    badgeIcon: '💳',
    requirements: '결제 시스템·보안 프로토콜 관심자 우대',
    description: '대한민국과 발해제국 간 초고속 국경 결제망 및 스마트카 페이먼트를 개발하는 핀테크 팀.',
    postedAgo: '5시간 전',
  },
  {
    id: 'job-balhae-hosu-cloud',
    territory: '발해제국',
    location: '발해제국 일산구 호수공원 앞 오피스타워',
    companyName: '호수클라우드랩',
    companyScale: '스타트업',
    isVirtualCompany: true,
    category: '알바',
    positionTitle: '스타트업 데이터 라벨링·QA 테스트 단기 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 110000,
    payLabel: '시프트 110,000원 (재택 병행 가능)',
    badgeIcon: '💻',
    requirements: '노트북 사용 가능자 · 대학생/취준생 인기',
    description: '일산 호수공원 뷰 오피스에서 AI 학습용 이미지 태깅 및 웹 서비스 QA 테스트를 진행합니다.',
    postedAgo: '5시간 전',
  },
  {
    id: 'job-rok-paju-sme',
    territory: '대한민국',
    location: '대한민국 경기도 파주시 월롱 LCD단지',
    companyName: '(주)파주정밀디스플레이',
    companyScale: '중소기업',
    isVirtualCompany: false,
    category: '일용직',
    positionTitle: '클린룸 검사 보조 및 포장 라인 단기 일용직',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 195000,
    payLabel: '일당 195,000원 (일산 셔틀 운행)',
    badgeIcon: '🖥️',
    requirements: '방진복 착용 가능자 · 경의중앙선 출퇴근 편리',
    description: '차량용 OLED 디스플레이 모듈 육안 검사 및 보호 필름 부착 작업 일용직을 모집합니다.',
    postedAgo: '6시간 전',
  },
  {
    id: 'job-balhae-hwajeong-mart',
    territory: '발해제국',
    location: '발해제국 덕양구 화정역 로데오거리',
    companyName: '화정역 24시 황금마트',
    companyScale: '자영업',
    isVirtualCompany: false,
    category: '알바',
    positionTitle: '야간·주말 포스(POS) 계산 및 진열 보충 알바',
    mappedJob: '알바/일용직',
    payoutKRW: 122000,
    payLabel: '시프트 122,000원 (폐기 간식 지원)',
    badgeIcon: '🏪',
    requirements: '화정·원당·행신 거주자 우대 · 친절한 응대',
    description: '화정역 2번 출구 바로 앞 지역 밀착형 24시 마트! 쾌적하고 조용한 야간/주말 근무입니다.',
    postedAgo: '6시간 전',
  },
  {
    id: 'job-balhae-kintex-dept',
    territory: '발해제국',
    location: '발해제국 일산구 대화역 현대백화점 킨텍스점',
    companyName: '현대백화점 킨텍스점',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '일용직',
    positionTitle: '대형 페어 행사장 안내 및 VIP 라운지 물류 지원',
    mappedJob: '알바/일용직',
    payoutKRW: 205000,
    payLabel: '일당 205,000원 (당일 마감 정산)',
    badgeIcon: '🛍️',
    requirements: '단정한 복장 · 일일 행사 스태프 경험자 우대',
    description: '현대백화점 킨텍스점 시즌 대축제 행사장 부스 세팅 및 고객 동선 안내 일용직.',
    postedAgo: '7시간 전',
  },
  {
    id: 'job-rok-lg-1',
    territory: '대한민국',
    location: '대한민국 서울 강서구 마곡 사이언스파크',
    companyName: 'LG전자',
    companyScale: '현실 대기업',
    isVirtualCompany: false,
    category: '구인구직',
    positionTitle: 'VS사업본부 차량용 인포테인먼트·HUD 연구원',
    mappedJob: '출퇴근러/생산직',
    payoutKRW: 1440000,
    payLabel: '1회 정산 1,440,000원 (정규직)',
    badgeIcon: '📺',
    requirements: '임베디드 리눅스·차량용 디스플레이 관심자',
    description: '마곡 LG사이언스파크에서 글로벌 완성차와 EM오토에 탑재되는 차세대 전장 솔루션을 개발합니다.',
    postedAgo: '8시간 전',
  },
];

function buildFreshDynamicJobPostings(count = 6): JobPosting[] {
  const templates: Array<Omit<JobPosting, 'id' | 'postedAgo'>> = [
    {
      territory: '발해제국',
      location: '발해제국 일산구 백석역 요진와이시티',
      companyName: '기아 (Kia)',
      companyScale: '현실 대기업',
      isVirtualCompany: false,
      category: '구인구직',
      positionTitle: 'EV4·목적기반모빌리티(PBV) 일산 플래그십 어드바이저',
      mappedJob: '출퇴근러/생산직',
      payoutKRW: 1320000,
      payLabel: '1회 정산 1,320,000원 (정규직)',
      badgeIcon: '🚗',
      requirements: '전기차 상품 지식 · 고객 시승 안내 가능자',
      description: '기아 일산 거점에서 EV4 및 상용 PBV 차량 시승 상담과 스마트 커넥티비티 안내를 전담합니다.',
    },
    {
      territory: '대한민국',
      location: '대한민국 서울 강남구 신사동 가로수길',
      companyName: '이태원·가로수 선셋 루프탑 키친',
      companyScale: '자영업',
      isVirtualCompany: false,
      category: '알바',
      positionTitle: '저녁 디너 타임 논알콜 칵테일 바텐더 보조 알바',
      mappedJob: '알바/일용직',
      payoutKRW: 142000,
      payLabel: '시프트 142,000원 (팁 별도 정산)',
      badgeIcon: '🍹',
      requirements: '트렌디한 감각 · 초보 교육 후 즉시 투입',
      description: '야경 맛집 루프탑 다이닝에서 음료 제조 보조 및 테이블 플레이팅을 도와주실 크루 모집.',
    },
    {
      territory: '발해제국',
      location: '발해제국 덕양구 창릉 스마트시티 건설지구',
      companyName: '고양황실건설(주)',
      companyScale: '가상 기업',
      isVirtualCompany: true,
      category: '일용직',
      positionTitle: '발해 신도시 스마트 도로 신호등·센서 설치 보조 일용직',
      mappedJob: '알바/일용직',
      payoutKRW: 275000,
      payLabel: '일당 275,000원 (중식·간식 제공)',
      badgeIcon: '🚧',
      requirements: '현장 안전 수칙 준수 · 당일 퇴근 즉시 입금',
      description: '대발해제국 덕양구 창릉 신도시 스마트 교통 인프라 구축 현장 신호·센서 지원 업무.',
    },
    {
      territory: '대한민국',
      location: '대한민국 인천광역시 연수구 송도국제도시',
      companyName: '송도셀바이오(주)',
      companyScale: '중소기업',
      isVirtualCompany: true,
      category: '구인구직',
      positionTitle: '바이오의약품 배양 공정 오퍼레이터 (신입 가능)',
      mappedJob: '출퇴근러/생산직',
      payoutKRW: 920000,
      payLabel: '1회 정산 920,000원 (기숙사 지원)',
      badgeIcon: '🧪',
      requirements: '꼼꼼한 기록 관리 · GMP 기초 교육 제공',
      description: '송도 바이오 클러스터 유망 중소기업에서 글로벌 위탁생산 공정을 담당합니다.',
    },
    {
      territory: '발해제국',
      location: '발해제국 일산구 탄현·대화동',
      companyName: '일산자율주행데이터랩',
      companyScale: '스타트업',
      isVirtualCompany: true,
      category: '일용직',
      positionTitle: 'EM오토 실도로 주행 데이터 수집 드라이버 (당일 정산)',
      mappedJob: '우버기사',
      payoutKRW: 250000,
      payLabel: '일당 250,000원 (차량 제공)',
      badgeIcon: '🛰️',
      requirements: '운전면허 보유자 · 고양시 지리 숙지자 우대',
      description: '자유로·호수로 일대를 정속 주행하며 LiDAR·카메라 주행 데이터를 수집하는 단기 미션.',
    },
    {
      territory: '대한민국',
      location: '대한민국 경기도 김포시 고촌 물류단지',
      companyName: '대한통운·수도권 퀵 허브',
      companyScale: '현실 대기업',
      isVirtualCompany: false,
      category: '일용직',
      positionTitle: '야간 소형 택배 상하차 및 분류 일용직',
      mappedJob: '배달기사',
      payoutKRW: 230000,
      payLabel: '일당 230,000원 (다음날 오전 입금)',
      badgeIcon: '🚚',
      requirements: '야간 근무 가능자 · 셔틀버스 무료 탑승',
      description: '고양·김포 연결 광역 허브에서 경량 이커머스 물품 분류를 담당하는 단기 일용직.',
    },
    {
      territory: '발해제국',
      location: '발해제국 일산구 풍산동 농협 하나로마트 앞',
      companyName: '풍산 황금쌀 직거래 농원',
      companyScale: '자영업',
      isVirtualCompany: false,
      category: '일용직',
      positionTitle: '고양 로컬푸드 수확·소포장 당일 일손 돕기',
      mappedJob: '농민',
      payoutKRW: 190000,
      payLabel: '일당 190,000원 (갓 지은 새참 제공)',
      badgeIcon: '🌾',
      requirements: '초보자 환영 · 편한 복장 지참',
      description: '대발해제국 일산구 친환경 스마트 온실에서 쌈채소·딸기 수확 및 박스 포장을 돕습니다.',
    },
    {
      territory: '대한민국',
      location: '대한민국 서울 영등포구 여의도 금융가',
      companyName: '여의도퀀트자산운용',
      companyScale: '스타트업',
      isVirtualCompany: true,
      category: '구인구직',
      positionTitle: '알고리즘 트레이딩 리서치 인턴·주니어',
      mappedJob: '출퇴근러/생산직',
      payoutKRW: 1240000,
      payLabel: '1회 정산 1,240,000원 (인센티브)',
      badgeIcon: '📈',
      requirements: '금융 시장 데이터 분석에 흥미 있는 분',
      description: '서울·발해 증시 및 원자재/유가 변동 모델링을 수행하는 퀀트 핀테크 스타트업.',
    },
  ];

  const shuffled = [...templates].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map((tpl, idx) => ({
    ...tpl,
    id: createUniqueId(`job-dyn-${idx}`),
    postedAgo: '방금 올라옴',
    urgent: idx < 2,
  }));
}

const INITIAL_DEV_USER: User = {
  id: 'dev-master',
  nickname: '황제 (대발해)',
  role: 'developer',
  socialRank: '황제',
  job: '황제',
  balance: 999999999999999, // Infinite developer funds (Imperial Treasury)
  registeredAt: '2026-01-01T00:00:00.000Z',
  avatarColor: '#eab308',
};

const INITIAL_CITIZENS: User[] = [
  {
    id: 'user-citizen-1',
    nickname: '대발해시민1',
    role: 'user',
    socialRank: '평민',
    job: '평민(무직업)',
    balance: 45000000,
    registeredAt: '2026-03-10T10:00:00.000Z',
    avatarColor: '#3b82f6',
  },
  {
    id: 'user-citizen-2',
    nickname: '아반떼매니아',
    role: 'user',
    socialRank: '평민',
    job: '택시기사',
    balance: 22000000,
    registeredAt: '2026-03-12T14:30:00.000Z',
    avatarColor: '#8b5cf6',
  },
  {
    id: 'user-citizen-3',
    nickname: '르노프렌치오너',
    role: 'user',
    socialRank: '황족', // Initial promoted aristocratic citizen
    job: '평민(무직업)',
    balance: 39000000,
    registeredAt: '2026-03-15T09:15:00.000Z',
    avatarColor: '#10b981',
  },
  {
    id: 'user-citizen-4',
    nickname: '일산트랙스러버',
    role: 'user',
    socialRank: '평민',
    job: '우버기사',
    balance: 28000000,
    registeredAt: '2026-03-18T11:00:00.000Z',
    avatarColor: '#f59e0b',
  },
  {
    id: 'user-citizen-5',
    nickname: '뷰익얼티엄오너',
    role: 'user',
    socialRank: '평민',
    job: '경무관',
    balance: 55000000,
    registeredAt: '2026-03-21T09:00:00.000Z',
    avatarColor: '#0ea5e9',
  },
  {
    id: 'user-citizen-6',
    nickname: '일산포드캠퍼',
    role: 'user',
    socialRank: '평민',
    job: '소방관',
    balance: 78000000,
    registeredAt: '2026-03-23T11:00:00.000Z',
    avatarColor: '#2563eb',
  },
  {
    id: 'user-citizen-7',
    nickname: '폭스바겐매니아',
    role: 'user',
    socialRank: '평민',
    job: '평민(무직업)',
    balance: 85000000,
    registeredAt: '2026-03-24T14:00:00.000Z',
    avatarColor: '#0284c7',
  },
  {
    id: 'user-citizen-8',
    nickname: '캠리하이브리더',
    role: 'user',
    socialRank: '평민',
    job: '택시기사',
    balance: 62000000,
    registeredAt: '2026-03-25T16:00:00.000Z',
    avatarColor: '#ef4444',
  },
  {
    id: 'user-citizen-9',
    nickname: '혼다라이더',
    role: 'user',
    socialRank: '평민',
    job: '배달기사',
    balance: 38000000,
    registeredAt: '2026-03-26T18:00:00.000Z',
    avatarColor: '#e11d48',
  },
];

const INITIAL_CARS: OwnedCar[] = [
  {
    id: 'VIN-AVT-2026-001',
    ownerId: 'user-citizen-1',
    brand: '현대',
    model: '현대 아반떼',
    plateNumber: '17소 8821',
    colorName: '사이버 그레이 메탈릭',
    colorHex: '#94a3b8',
    trim: '인스퍼레이션',
    purchasePrice: 22800000,
    purchaseDate: '2026-03-11T12:00:00.000Z',
    mileageKm: 3420,
    isListedForSale: true,
    listingId: 'list-001',
  },
  {
    id: 'VIN-AVT-2026-002',
    ownerId: 'user-citizen-2',
    brand: '현대',
    model: '현대 아반떼',
    plateNumber: '34구 1104',
    colorName: '아틀라스 화이트',
    colorHex: '#f8fafc',
    trim: '모던',
    purchasePrice: 21500000,
    purchaseDate: '2026-03-13T16:00:00.000Z',
    mileageKm: 1250,
    isListedForSale: false,
  },
  {
    id: 'VIN-RN-FIL-2026-003',
    ownerId: 'user-citizen-3',
    brand: '르노',
    model: '르노 필랑트',
    plateNumber: '08발 9901',
    colorName: '새틴 미네랄 그레이',
    colorHex: '#475569',
    trim: '에스프리 알핀 (Esprit Alpine)',
    purchasePrice: 41500000,
    purchaseDate: '2026-03-16T15:00:00.000Z',
    mileageKm: 890,
    isListedForSale: true,
    listingId: 'list-002',
  },
  {
    id: 'VIN-CH-TRX-2026-004',
    ownerId: 'user-citizen-4',
    brand: '쉐보레',
    model: '쉐보레 트랙스 크로스오버',
    plateNumber: '55고 7812',
    colorName: '스털링 그레이 메탈릭',
    colorHex: '#9ca3af',
    trim: 'RS (랠리 스포츠)',
    purchasePrice: 25300000,
    purchaseDate: '2026-03-19T10:00:00.000Z',
    mileageKm: 2100,
    isListedForSale: true,
    listingId: 'list-003',
  },
  {
    id: 'VIN-BK-ELE-2026-005',
    ownerId: 'user-citizen-5',
    brand: '뷰익',
    model: '뷰익 엘렉트라 E7',
    plateNumber: '89발 7007',
    colorName: '샴페인 골드 펄',
    colorHex: '#d8c4a5',
    trim: '아베니르 (Avenir) AWD',
    purchasePrice: 48000000,
    purchaseDate: '2026-03-21T09:00:00.000Z',
    mileageKm: 650,
    isListedForSale: true,
    listingId: 'list-004',
  },
  {
    id: 'VIN-FD-EXP-2026-006',
    ownerId: 'user-citizen-6',
    brand: '포드',
    model: '포드 익스플로러',
    plateNumber: '92포 4519',
    colorName: '베이퍼 블루 메탈릭',
    colorHex: '#3b82f6',
    trim: '플래티넘 (Platinum) 4WD',
    purchasePrice: 68600000,
    purchaseDate: '2026-03-23T12:00:00.000Z',
    mileageKm: 420,
    isListedForSale: true,
    listingId: 'list-005',
  },
  {
    id: 'VIN-VW-ATL-2026-007',
    ownerId: 'user-citizen-7',
    brand: '폭스바겐',
    model: '폭스바겐 아틀라스',
    plateNumber: '55폭 7819',
    colorName: '플래티넘 그레이 메탈릭',
    colorHex: '#64748b',
    trim: 'R-Line 4MOTION 프리미엄 7인승',
    purchasePrice: 59800000,
    purchaseDate: '2026-03-24T14:30:00.000Z',
    mileageKm: 310,
    isListedForSale: true,
    listingId: 'list-006',
  },
  {
    id: 'VIN-VW-GLF-2026-008',
    ownerId: 'user-citizen-7',
    brand: '폭스바겐',
    model: '폭스바겐 골프',
    plateNumber: '88골 1984',
    colorName: '퓨어 화이트',
    colorHex: '#ffffff',
    trim: '2.0 TDI Style (아이코닉 해치백)',
    purchasePrice: 39800000,
    purchaseDate: '2026-03-25T11:00:00.000Z',
    mileageKm: 180,
    isListedForSale: true,
    listingId: 'list-007',
  },
  {
    id: 'VIN-TYT-CMR-2026-009',
    ownerId: 'user-citizen-8',
    brand: '토요타',
    model: '토요타 캠리',
    plateNumber: '77토 2026',
    colorName: '플래티넘 화이트 펄',
    colorHex: '#f8fafc',
    trim: '2.5 하이브리드 XLE 프리미엄',
    purchasePrice: 44500000,
    purchaseDate: '2026-03-26T10:00:00.000Z',
    mileageKm: 120,
    isListedForSale: true,
    listingId: 'list-008',
  },
  {
    id: 'VIN-HND-PCX-2026-010',
    ownerId: 'user-citizen-9',
    brand: '혼다',
    model: '혼다 PCX',
    plateNumber: '고양 가 1250',
    colorName: '매트 갤럭시 블랙 / 실버',
    colorHex: '#334155',
    trim: '125 스마트 ABS (배달 전용 세팅)',
    purchasePrice: 4350000,
    purchaseDate: '2026-03-26T18:30:00.000Z',
    mileageKm: 450,
    isListedForSale: true,
    listingId: 'list-009',
  },
  {
    id: 'VIN-RN-KOL-2026-011',
    ownerId: 'user-citizen-3',
    brand: '르노',
    model: '르노 그랑 콜레오스',
    plateNumber: '발해 77로 9923',
    colorName: '루프탑 그레이 샴페인',
    colorHex: '#8b7355',
    trim: 'E-Tech 하이브리드 에스프리 알핀',
    purchasePrice: 43520000,
    purchaseDate: '2026-03-27T10:00:00.000Z',
    mileageKm: 520,
    isListedForSale: true,
    listingId: 'list-010',
  },
  {
    id: 'VIN-VW-ID4-2026-012',
    ownerId: 'user-citizen-7',
    brand: '폭스바겐',
    model: '폭스바겐 ID.4',
    plateNumber: '발해 88도 2026',
    colorName: '글레이셔 화이트 메탈릭',
    colorHex: '#f1f5f9',
    trim: 'ID.4 Pro 82kWh 순수전기 SUV',
    purchasePrice: 56900000,
    purchaseDate: '2026-03-27T14:00:00.000Z',
    mileageKm: 320,
    isListedForSale: true,
    listingId: 'list-011',
  },
];

const INITIAL_LISTINGS: UsedListing[] = [
  {
    id: 'list-011',
    carId: 'VIN-VW-ID4-2026-012',
    sellerId: 'user-citizen-7',
    sellerNickname: '폭스바겐매니아',
    car: {
      id: 'VIN-VW-ID4-2026-012',
      ownerId: 'user-citizen-7',
      brand: '폭스바겐',
      model: '폭스바겐 ID.4',
      plateNumber: '발해 88도 2026',
      colorName: '글레이셔 화이트 메탈릭',
      colorHex: '#f1f5f9',
      trim: 'ID.4 Pro 82kWh 순수전기 SUV',
      purchasePrice: 56900000,
      purchaseDate: '2026-03-27T14:00:00.000Z',
      mileageKm: 320,
      isListedForSale: true,
      listingId: 'list-011',
    },
    price: 52500000,
    description: '폭스바겐의 최신 순수 전기 SUV ID.4 Pro! 82kWh 대용량 배터리, 1회 충전 421km, IQ.드라이브 및 첨단 주행 보조 완비.',
    createdAt: '2026-03-27T14:30:00.000Z',
    isSold: false,
  },
  {
    id: 'list-010',
    carId: 'VIN-RN-KOL-2026-011',
    sellerId: 'user-citizen-3',
    sellerNickname: '르노프렌치오너',
    car: {
      id: 'VIN-RN-KOL-2026-011',
      ownerId: 'user-citizen-3',
      brand: '르노',
      model: '르노 그랑 콜레오스',
      plateNumber: '발해 77로 9923',
      colorName: '루프탑 그레이 샴페인',
      colorHex: '#8b7355',
      trim: 'E-Tech 하이브리드 에스프리 알핀',
      purchasePrice: 43520000,
      purchaseDate: '2026-03-27T10:00:00.000Z',
      mileageKm: 520,
      isListedForSale: true,
      listingId: 'list-010',
    },
    price: 39500000,
    description: '르노 최신작 그랑 콜레오스 E-Tech 하이브리드 풀옵션! openR 파노라마 스크린 탑재, 황족·평민 누구나 시승 가능합니다.',
    createdAt: '2026-03-27T11:00:00.000Z',
    isSold: false,
  },
  {
    id: 'list-001',
    carId: 'VIN-AVT-2026-001',
    sellerId: 'user-citizen-1',
    sellerNickname: '대발해시민1',
    car: INITIAL_CARS[0],
    price: 19800000,
    description: '비흡연 1인 신조 현대 아반떼입니다. 썬팅 및 블랙박스 완비, 상태 최상급입니다.',
    createdAt: '2026-03-14T11:20:00.000Z',
    isSold: false,
  },
  {
    id: 'list-002',
    carId: 'VIN-RN-FIL-2026-003',
    sellerId: 'user-citizen-3',
    sellerNickname: '르노프렌치오너',
    car: INITIAL_CARS[2],
    price: 36800000,
    description: '르노 플래그십 필랑트 에스프리 알핀 최상위 트림입니다. 신차급 컨디션 급처분!',
    createdAt: '2026-03-17T09:40:00.000Z',
    isSold: false,
  },
  {
    id: 'list-003',
    carId: 'VIN-CH-TRX-2026-004',
    sellerId: 'user-citizen-4',
    sellerNickname: '일산트랙스러버',
    car: INITIAL_CARS[3],
    price: 22500000,
    description: '고양시 출퇴근용으로 아끼던 트랙스 크로스오버 RS입니다. 연비 우수하고 주행성능 최고!',
    createdAt: '2026-03-20T14:10:00.000Z',
    isSold: false,
  },
  {
    id: 'list-004',
    carId: 'VIN-BK-ELE-2026-005',
    sellerId: 'user-citizen-5',
    sellerNickname: '뷰익얼티엄오너',
    car: INITIAL_CARS[4],
    price: 43500000,
    description: '뷰익 순수전기 플래그십 SUV 엘렉트라 E7 아베니르 풀옵션입니다. 얼티엄 배터리 100% 무사고!',
    createdAt: '2026-03-22T10:30:00.000Z',
    isSold: false,
  },
  {
    id: 'list-005',
    carId: 'VIN-FD-EXP-2026-006',
    sellerId: 'user-citizen-6',
    sellerNickname: '일산포드캠퍼',
    car: INITIAL_CARS[5],
    price: 61500000,
    description: '포드 플래그십 대형 패밀리 SUV 익스플로러 플래티넘 4WD 풀옵션입니다. 차박 캠핑 세팅 완료!',
    createdAt: '2026-03-24T08:30:00.000Z',
    isSold: false,
  },
  {
    id: 'list-006',
    carId: 'VIN-VW-ATL-2026-007',
    sellerId: 'user-citizen-7',
    sellerNickname: '폭스바겐매니아',
    car: INITIAL_CARS[6],
    price: 54500000,
    description: '독일 명품 대형 패밀리 7인승 SUV 폭스바겐 아틀라스 R-Line 풀옵션입니다. 신차급 무사고 상태입니다.',
    createdAt: '2026-03-24T15:00:00.000Z',
    isSold: false,
  },
  {
    id: 'list-007',
    carId: 'VIN-VW-GLF-2026-008',
    sellerId: 'user-citizen-7',
    sellerNickname: '폭스바겐매니아',
    car: INITIAL_CARS[7],
    price: 36500000,
    description: '전 세계 해치백의 교과서! 폭스바겐 8세대 골프 화이트입니다. 완벽한 주행감과 핸들링을 자랑합니다.',
    createdAt: '2026-03-25T12:00:00.000Z',
    isSold: false,
  },
  {
    id: 'list-008',
    carId: 'VIN-TYT-CMR-2026-009',
    sellerId: 'user-citizen-8',
    sellerNickname: '캠리하이브리더',
    car: INITIAL_CARS[8],
    price: 41800000,
    description: '2026 최신형 토요타 캠리 2.5 하이브리드 XLE입니다. 압도적 복합연비 18.1km/L 및 세계 최고 내구성!',
    createdAt: '2026-03-26T11:00:00.000Z',
    isSold: false,
  },
  {
    id: 'list-009',
    carId: 'VIN-HND-PCX-2026-010',
    sellerId: 'user-citizen-9',
    sellerNickname: '혼다라이더',
    car: INITIAL_CARS[9],
    price: 3950000,
    description: '대한민국 & 발해제국 최고의 배달 스쿠터 혼다 PCX 125! eSP+ 엔진, 연비 55km/L, 탑박스 브라켓 장착 완료.',
    createdAt: '2026-03-26T19:00:00.000Z',
    isSold: false,
  },
];

// 발해제국 및 수도권 공식 주유소 목록
export const BALHAE_GAS_STATIONS: GasStation[] = [
  {
    id: 'gas-kintex',
    name: 'GS칼텍스 발해 킨텍스 주유소',
    brand: 'GS칼텍스',
    district: '일산구',
    roadName: '킨텍스로 198',
    lat: 37.6695,
    lng: 126.7490,
    gasolinePricePerLiter: 1645,
  },
  {
    id: 'gas-lake',
    name: 'SK에너지 발해 호수공원 셀프주유소',
    brand: 'SK에너지',
    district: '일산구',
    roadName: '호수로 420',
    lat: 37.6535,
    lng: 126.7680,
    gasolinePricePerLiter: 1650,
  },
  {
    id: 'gas-jungbalsan',
    name: 'S-OIL 발해 정발산 주유소',
    brand: 'S-OIL',
    district: '일산구',
    roadName: '중앙로 1250',
    lat: 37.6600,
    lng: 126.7760,
    gasolinePricePerLiter: 1638,
  },
  {
    id: 'gas-hwajeong',
    name: 'HD현대오일뱅크 발해 화정 주유소',
    brand: 'HD현대오일뱅크',
    district: '덕양구',
    roadName: '화중로 88',
    lat: 37.6340,
    lng: 126.8320,
    gasolinePricePerLiter: 1640,
  },
  {
    id: 'gas-samsong',
    name: 'GS칼텍스 발해 삼송 스타필드 주유소',
    brand: 'GS칼텍스',
    district: '덕양구',
    roadName: '고양대로 1970',
    lat: 37.6480,
    lng: 126.9010,
    gasolinePricePerLiter: 1660,
  },
  {
    id: 'gas-haengsin',
    name: '알뜰주유소 발해 행신 KTX점',
    brand: '알뜰주유소',
    district: '덕양구',
    roadName: '소원로 120',
    lat: 37.6180,
    lng: 126.8370,
    gasolinePricePerLiter: 1615,
  },
  {
    id: 'gas-seoul-gangbyeon',
    name: 'SK에너지 서울 강변북로 하행 주유소',
    brand: 'SK에너지',
    district: '대한민국',
    roadName: '강변북로 140',
    lat: 37.5510,
    lng: 126.9020,
    gasolinePricePerLiter: 1680,
  },
  {
    id: 'gas-seoul-olympic',
    name: 'GS칼텍스 올림픽대로 김포방면 주유소',
    brand: 'GS칼텍스',
    district: '대한민국',
    roadName: '올림픽대로 210',
    lat: 37.5450,
    lng: 126.8400,
    gasolinePricePerLiter: 1675,
  },
];

// 발해제국 및 수도권 공식 초급속/급속 전기차 충전소 목록
export const BALHAE_EV_STATIONS: EVChargingStation[] = [
  {
    id: 'ev-kintex',
    name: '킨텍스 현대 E-pit & 발해 초급속 전기차 충전소',
    district: '일산구',
    address: '발해제국 수도 일산구 킨텍스로 217-60 제2전시장 지하주차장 P3',
    roadName: '킨텍스로 217-60',
    lat: 37.6688,
    lng: 126.7455,
    speedKw: 350,
    chargerType: '초급속 (350kW)',
    pricePerKWh: 340,
  },
  {
    id: 'ev-lake',
    name: '일산호수공원 공영주차장 전기차 급속 충전소',
    district: '일산구',
    address: '발해제국 수도 일산구 호수로 595 호수공원 2주차장',
    roadName: '호수로 595',
    lat: 37.6565,
    lng: 126.7645,
    speedKw: 100,
    chargerType: '급속 (100kW)',
    pricePerKWh: 320,
  },
  {
    id: 'ev-starfield',
    name: '고양 스타필드 수퍼차저 & 급속 전기차 충전소',
    district: '덕양구',
    address: '발해제국 덕양구 고양대로 1955 스타필드 지하 2층',
    roadName: '고양대로 1955',
    lat: 37.6465,
    lng: 126.8950,
    speedKw: 350,
    chargerType: '초급속 (350kW)',
    pricePerKWh: 345,
  },
  {
    id: 'ev-hwajeong',
    name: '화정역 복합환승센터 한전 전기차 급속 충전소',
    district: '덕양구',
    address: '발해제국 덕양구 화정동 1098 환승주차장 1층',
    roadName: '화정로 88',
    lat: 37.6345,
    lng: 126.8340,
    speedKw: 100,
    chargerType: '급속 (100kW)',
    pricePerKWh: 325,
  },
  {
    id: 'ev-paju',
    name: '파주 운정 호수공원 환경부 급속 충전소 (대한민국)',
    district: '대한민국',
    address: '대한민국 경기도 파주시 경의로 1004',
    roadName: '경의로 1004',
    lat: 37.7210,
    lng: 126.7550,
    speedKw: 100,
    chargerType: '급속 (100kW)',
    pricePerKWh: 335,
  },
];

// 발해제국 및 수도권 공식 종합 자동차 정비소 목록
export const BALHAE_REPAIR_SHOPS: RepairShop[] = [
  {
    id: 'repair-ilsan-imperial',
    name: '발해 황실 지정 킨텍스 프리미엄 오토서비스',
    specialty: '국산·수입·하이브리드·EV 종합 정밀진단 및 오버홀',
    district: '일산구',
    address: '발해제국 수도 일산구 킨텍스로 240 정비단지 1동',
    roadName: '킨텍스로 240',
    lat: 37.6675,
    lng: 126.7495,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
  {
    id: 'repair-jeongbalsan',
    name: '정발산 중앙 블루핸즈·오토큐 종합정비센터',
    specialty: '엔진·미션·서스펜션·타이어 휠 얼라인먼트 전문',
    district: '일산구',
    address: '발해제국 수도 일산구 중앙로 1265',
    roadName: '중앙로 1265',
    lat: 37.6598,
    lng: 126.7738,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
  {
    id: 'repair-daehwa-ev',
    name: '대화 일산하이테크 EV·배터리 특수 정비공업사',
    specialty: '고전압 배터리·인버터·SDV 전장 시스템 전문',
    district: '일산구',
    address: '발해제국 수도 일산구 고양대로 1045',
    roadName: '고양대로 1045',
    lat: 37.6778,
    lng: 126.7438,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
  {
    id: 'repair-hwajeong',
    name: '덕양 화정 마스터 카센터 & 판금도장',
    specialty: '브레이크·냉각계통·하체 부싱·긴급 출동 수리',
    district: '덕양구',
    address: '발해제국 덕양구 화중로 112',
    roadName: '화중로 112',
    lat: 37.6362,
    lng: 126.8305,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
  {
    id: 'repair-samsong',
    name: '삼송·원흥 스타필드 로드 1급 종합공업사',
    specialty: '일반 정비·정기 점검·소모품 패키지 교환',
    district: '덕양구',
    address: '발해제국 덕양구 삼송로 188',
    roadName: '삼송로 188',
    lat: 37.6512,
    lng: 126.8902,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
  {
    id: 'repair-seoul-sangam',
    name: '서울 상암·마포 광역 오토메디컬 센터 (대한민국)',
    specialty: '자유로·강변북로 인접 긴급 견인 및 24시 응급 수리',
    district: '대한민국',
    address: '대한민국 서울특별시 마포구 월드컵북로 396',
    roadName: '월드컵북로 396',
    lat: 37.5795,
    lng: 126.8895,
    checkupFeeKRW: 85000,
    overhaulFeeKRW: 220000,
    towFeeKRW: 60000,
  },
];

export interface CarFaultTemplate {
  code: string;
  title: string;
  severity: CarFaultSeverity;
  powertrainFilter: 'ALL' | 'ICE' | 'EV';
  description: string;
  symptom: string;
  repairCostKRW: number;
  conditionDrop: number;
  requiresStop: boolean;
}

export const CAR_FAULT_CATALOG: CarFaultTemplate[] = [
  {
    code: 'FLT-TPMS-01',
    title: '타이어 공기압 급감 / 미세 펑크',
    severity: '경미',
    powertrainFilter: 'ALL',
    description: '노면 이물질로 인한 타이어 미세 손상으로 공기압 경고등이 점등되었습니다.',
    symptom: '주행 중 진동 증가 · 안전 속도 50km/h 제한',
    repairCostKRW: 45000,
    conditionDrop: 10,
    requiresStop: false,
  },
  {
    code: 'FLT-BRK-02',
    title: '브레이크 패드 마모 & 센서 경고',
    severity: '경미',
    powertrainFilter: 'ALL',
    description: '전륜 브레이크 패드 수명이 한계치에 도달하여 제동 시 소음이 발생합니다.',
    symptom: '제동 거리 소폭 증가 · 안전 속도 50km/h 제한',
    repairCostKRW: 95000,
    conditionDrop: 14,
    requiresStop: false,
  },
  {
    code: 'FLT-ENG-03',
    title: '점화 코일 · 엔진 체크 경고등 (림프 모드)',
    severity: '주의',
    powertrainFilter: 'ICE',
    description: '실린더 점화 타이밍 이상이 감지되어 ECU가 출력 제한 보호 모드를 작동했습니다.',
    symptom: '가속 둔화 · 출력 제한 50km/h 주행 모드',
    repairCostKRW: 165000,
    conditionDrop: 22,
    requiresStop: false,
  },
  {
    code: 'FLT-EV-04',
    title: '고전압 인버터 냉각 펌프 출력 저하',
    severity: '주의',
    powertrainFilter: 'EV',
    description: '구동 모터·인버터 냉각 순환 유량이 감소하여 거북이(Turtle) 출력 제한등이 점등되었습니다.',
    symptom: '회생제동 약화 · 안전 속도 50km/h 제한',
    repairCostKRW: 190000,
    conditionDrop: 20,
    requiresStop: false,
  },
  {
    code: 'FLT-CLT-05',
    title: '냉각수 호스 파열 및 엔진 과열 비상정차',
    severity: '심각',
    powertrainFilter: 'ICE',
    description: '라디에이터 냉각수 압력 누설로 수온이 한계치를 초과해 즉시 차량을 멈춰야 합니다.',
    symptom: '주행 불가 (즉시 정차) · 견인 또는 출동 수리 필수',
    repairCostKRW: 280000,
    conditionDrop: 35,
    requiresStop: true,
  },
  {
    code: 'FLT-BAT-06',
    title: '고전압 배터리 릴레이 / BMS 차단 비상정차',
    severity: '심각',
    powertrainFilter: 'EV',
    description: '주행 중 BMS 안전 보호 로직이 작동하여 고전압 전력을 비상 차단했습니다.',
    symptom: '주행 불가 (즉시 정차) · EV 전문 정비소 견인 필수',
    repairCostKRW: 340000,
    conditionDrop: 38,
    requiresStop: true,
  },
  {
    code: 'FLT-ALT-07',
    title: '발전기(알터네이터) · 12V 전원 계통 단선',
    severity: '심각',
    powertrainFilter: 'ALL',
    description: '차량 전장 계통 전원 공급 이상으로 전자제어 시스템이 안전 정차했습니다.',
    symptom: '계기판 전장 경고 · 견인 후 정비소 입고 필요',
    repairCostKRW: 250000,
    conditionDrop: 32,
    requiresStop: true,
  },
];

// 발해제국 및 수도권 공식 버거킹 매장 목록
export const INITIAL_BURGER_KINGS: BurgerKingStore[] = [
  {
    id: 'bk-ilsan-deogi',
    name: '버거킹 일산덕이점 (발해수도 DT)',
    district: '일산구',
    address: '발해제국 수도 일산구 경의로 917',
    lat: 37.6912,
    lng: 126.7510,
    isDriveThru: true,
    menuSpecial: '직화 와퍼 & 콰트로치즈와퍼 세트',
  },
  {
    id: 'bk-ilsan-hugok',
    name: '버거킹 일산후곡점',
    district: '일산구',
    address: '발해제국 수도 일산구 일산로 558',
    lat: 37.6820,
    lng: 126.7620,
    isDriveThru: false,
    menuSpecial: '몬스터와퍼 & 트러플머쉬룸와퍼',
  },
  {
    id: 'bk-goyang-starfield',
    name: '버거킹 고양스타필드점',
    district: '덕양구',
    address: '발해제국 덕양구 고양대로 1955 3층 푸드코트',
    lat: 37.6470,
    lng: 126.8940,
    isDriveThru: false,
    menuSpecial: '갈릭불고기와퍼 & 크리미모짜볼',
  },
  {
    id: 'bk-goyang-hwajeong',
    name: '버거킹 고양화정점',
    district: '덕양구',
    address: '발해제국 덕양구 화신로 272번길 3',
    lat: 37.6335,
    lng: 126.8335,
    isDriveThru: false,
    menuSpecial: '통새우와퍼 세트 & 너겟킹 8조각',
  },
  {
    id: 'bk-paju-unjeong',
    name: '버거킹 파주운정점 (대한민국)',
    district: '대한민국',
    address: '대한민국 경기도 파주시 청암로17번길 53',
    lat: 37.7175,
    lng: 126.7525,
    isDriveThru: true,
    menuSpecial: '롱치킨버거 & 리얼 바닐라 쉐이크',
  },
];

export interface FastFoodMenuItem {
  id: string;
  brand: '버거킹' | '맥도날드' | '스타벅스' | '다이소';
  name: string;
  category:
    | '버거 세트'
    | '프리미엄 버거'
    | '단품'
    | '사이드'
    | '음료/디저트'
    | '커피/음료'
    | '커피/에스프레소'
    | '티/프라푸치노'
    | '베이커리/디저트'
    | '베이커리/샌드위치'
    | '브런치 세트'
    | '생활/수납'
    | '주방/욕실'
    | '뷰티/소품'
    | '문구/완구'
    | '차량/캠핑';
  price: number;
  description: string;
  icon: string;
  tag?: string;
}

export const FAST_FOOD_MENUS: FastFoodMenuItem[] = [
  // Burger King (버거킹) - 버거 세트 / 프리미엄 / 사이드 / 음료·디저트
  {
    id: 'bk-whopper-set',
    brand: '버거킹',
    name: '직화 와퍼 세트',
    category: '버거 세트',
    price: 9800,
    description: '100% 순소고기 불맛 직화 패티와 신선한 토마토·양상추 와퍼 + 프렌치프라이 + 콜라',
    icon: '🍔',
    tag: '시그니처',
  },
  {
    id: 'bk-quattro-set',
    brand: '버거킹',
    name: '콰트로치즈와퍼 세트',
    category: '버거 세트',
    price: 10900,
    description: '모짜렐라·아메리칸·파마산·체다 4가지 깊고 진한 치즈의 풍미 폭발 세트',
    icon: '🧀',
    tag: '인기 1위',
  },
  {
    id: 'bk-shrimp-whopper-set',
    brand: '버거킹',
    name: '통새우와퍼 세트',
    category: '버거 세트',
    price: 10400,
    description: '직화 순소고기 패티 위에 탱글탱글한 갈릭페퍼 통새우와 스파이시 토마토 소스',
    icon: '🍤',
    tag: '베스트',
  },
  {
    id: 'bk-monster-set',
    brand: '버거킹',
    name: '몬스터와퍼 세트',
    category: '프리미엄 버거',
    price: 11500,
    description: '소고기 패티 + 크리스피 치킨 패티 + 베이컨 + 매콤한 디아블로 소스 압도적 볼륨',
    icon: '🥓',
    tag: '대용량',
  },
  {
    id: 'bk-truffle-set',
    brand: '버거킹',
    name: '트러플머쉬룸와퍼 세트',
    category: '프리미엄 버거',
    price: 10500,
    description: '깊은 풍미의 트러플 크림 소스와 구운 버섯 4종의 황실 프리미엄 버거',
    icon: '🍄',
    tag: '프리미엄',
  },
  {
    id: 'bk-garlic-bulgogi-set',
    brand: '버거킹',
    name: '갈릭불고기와퍼 세트',
    category: '버거 세트',
    price: 9900,
    description: '한국인 입맛에 딱 맞춘 달콤짭짤한 불고기 소스와 바삭한 갈릭 칩의 조화',
    icon: '🧄',
  },
  {
    id: 'bk-cheese-whopper',
    brand: '버거킹',
    name: '치즈와퍼 세트',
    category: '버거 세트',
    price: 10200,
    description: '직화 순쇠고기 패티에 고소한 아메리칸 치즈 2장이 사르르 녹아내리는 스테디셀러',
    icon: '🧀',
  },
  {
    id: 'bk-long-chicken-set',
    brand: '버거킹',
    name: '롱치킨버거 세트',
    category: '버거 세트',
    price: 7900,
    description: '바삭하게 튀긴 통치킨 패티와 신선한 양상추, 부드러운 마요 소스의 롱버거 세트',
    icon: '🍗',
  },
  {
    id: 'bk-whopper-jr',
    brand: '버거킹',
    name: '와퍼 주니어 세트',
    category: '버거 세트',
    price: 6500,
    description: '작지만 꽉 찬 순소고기 불맛 패티의 와퍼 주니어 + 프렌치프라이 + 콜라',
    icon: '🍔',
    tag: '가성비',
  },
  {
    id: 'bk-nugget',
    brand: '버거킹',
    name: '너겟킹 8조각 & 머스타드',
    category: '사이드',
    price: 4500,
    description: '바삭하게 튀겨낸 겉바속촉 닭안심 치킨너겟 8조각',
    icon: '🍗',
  },
  {
    id: 'bk-onion-ring',
    brand: '버거킹',
    name: '리얼 어니언링 & 치즈프라이',
    category: '사이드',
    price: 4800,
    description: '달콤한 양파의 풍미 가득한 바삭 어니언링과 진한 치즈 소스 감자튀김',
    icon: '🧅',
  },
  {
    id: 'bk-mozzaball',
    brand: '버거킹',
    name: '크리미모짜볼 5조각',
    category: '사이드',
    price: 3600,
    description: '한입 베어 물면 고소한 크림치즈와 모짜렐라가 부드럽게 터지는 찹쌀볼',
    icon: '🟡',
  },
  {
    id: 'bk-basakking',
    brand: '버거킹',
    name: '바삭킹 4조각 & 디아블로 소스',
    category: '사이드',
    price: 5400,
    description: '매콤바삭한 치킨 윙·봉 4조각과 화끈한 디아블로 디핑 소스',
    icon: '🔥',
  },
  {
    id: 'bk-shake',
    brand: '버거킹',
    name: '리얼 바닐라 쉐이크',
    category: '음료/디저트',
    price: 3500,
    description: '신선한 우유로 만든 진하고 부드러운 오리지널 밀크쉐이크',
    icon: '🥤',
  },
  {
    id: 'bk-choco-sundae',
    brand: '버거킹',
    name: '기라델리 딥초코 선데',
    category: '음료/디저트',
    price: 3200,
    description: '프리미엄 기라델리 초콜릿 소스가 듬뿍 올라간 소프트 아이스크림',
    icon: '🍨',
  },
  {
    id: 'bk-americano-pie',
    brand: '버거킹',
    name: '킹 아메리카노 & 코코넛 파이',
    category: '음료/디저트',
    price: 4200,
    description: '깊은 풍미의 킹 아메리카노와 바삭달콤한 열대 코코넛 파이 페어링',
    icon: '☕',
  },

  // McDonald's (맥도날드) - 버거 세트 / 프리미엄 / 사이드 / 음료·디저트
  {
    id: 'mcd-bigmac-set',
    brand: '맥도날드',
    name: '빅맥 세트',
    category: '버거 세트',
    price: 8500,
    description: '100% 순쇠고기 패티 2장, 특별한 빅맥 소스, 치즈, 양상추 + 후렌치후라이 + 코카콜라',
    icon: '🍔',
    tag: '시그니처',
  },
  {
    id: 'mcd-1955-set',
    brand: '맥도날드',
    name: '1955 버거 세트',
    category: '프리미엄 버거',
    price: 9200,
    description: '113g 두툼한 순쇠고기 패티와 그릴드 어니언, 스모키 1955 특제 소스',
    icon: '🥩',
    tag: '인기',
  },
  {
    id: 'mcd-btd-set',
    brand: '맥도날드',
    name: '베이컨 토마토 디럭스 세트',
    category: '버거 세트',
    price: 8900,
    description: '순쇠고기 패티 2장에 베이컨, 신선한 토마토와 스위트 칠리 소스의 환상 조합',
    icon: '🥓',
  },
  {
    id: 'mcd-shanghai-set',
    brand: '맥도날드',
    name: '맥스파이시 상하이 버거 세트',
    category: '버거 세트',
    price: 8200,
    description: '매콤하게 시즈닝된 100% 닭가슴살 통살 패티와 아삭한 양상추',
    icon: '🍗',
    tag: '인기 1위',
  },
  {
    id: 'mcd-double-quarter-set',
    brand: '맥도날드',
    name: '더블 쿼터파운더 치즈 세트',
    category: '프리미엄 버거',
    price: 9500,
    description: '두 배로 두툼한 쿼터파운더 패티 2장과 진한 치즈의 육즙 폭발',
    icon: '🧀',
    tag: '더블육즙',
  },
  {
    id: 'mcd-mccrispy-set',
    brand: '맥도날드',
    name: '맥크리스피 디럭스 버거 세트',
    category: '프리미엄 버거',
    price: 9100,
    description: '100% 통닭다리살 케이준 패티와 폭신한 포테이토 브리오슈 번의 조화',
    icon: '🍗',
  },
  {
    id: 'mcd-shrimp-set',
    brand: '맥도날드',
    name: '슈슈 버거 (슈프림 슈림프) 세트',
    category: '버거 세트',
    price: 8100,
    description: '탱글한 통새우살 패티와 매콤새콤한 어니언 소스가 어우러진 새우버거 세트',
    icon: '🍤',
  },
  {
    id: 'mcd-egg-bulgogi-set',
    brand: '맥도날드',
    name: '에그 불고기 버거 세트',
    category: '버거 세트',
    price: 6800,
    description: '달콤한 한국식 불고기 패티에 신선한 국내산 1+등급 계란을 올린 든든 세트',
    icon: '🍳',
    tag: '가성비',
  },
  {
    id: 'mcd-snack-wrap',
    brand: '맥도날드',
    name: '상하이 치킨 스낵랩 세트',
    category: '버거 세트',
    price: 5500,
    description: '바삭한 치킨 텐더와 양상추, 화이트 마요 소스를 쫄깃한 또띠아로 감싼 세트',
    icon: '🌯',
  },
  {
    id: 'mcd-mcmuffin-combo',
    brand: '맥도날드',
    name: '베이컨 에그 맥머핀 & 해쉬브라운',
    category: '사이드',
    price: 4900,
    description: '부드러운 잉글리시 머핀에 베이컨과 계란, 바삭한 해쉬브라운 모닝 콤보',
    icon: '🥐',
    tag: '브런치',
  },
  {
    id: 'mcd-mcnugget',
    brand: '맥도날드',
    name: '맥너겟 10조각 & 스위트칠리',
    category: '사이드',
    price: 6000,
    description: '바삭바삭 골든 맥너겟 10조각과 달콤매콤 스위트칠리 소스',
    icon: '🍟',
  },
  {
    id: 'mcd-cheese-sticks',
    brand: '맥도날드',
    name: '골든 모짜렐라 치즈스틱 4조각',
    category: '사이드',
    price: 4200,
    description: '자연산 모짜렐라 치즈가 가득 차 쭉쭉 늘어나는 고소한 치즈스틱',
    icon: '🧀',
  },
  {
    id: 'mcd-coleslaw-fries',
    brand: '맥도날드',
    name: '코울슬로 & 후렌치후라이 L',
    category: '사이드',
    price: 4300,
    description: '아삭상큼한 양배추 코울슬로와 갓 튀긴 라지 사이즈 후렌치후라이',
    icon: '🥗',
  },
  {
    id: 'mcd-mcflurry',
    brand: '맥도날드',
    name: '오레오 맥플러리',
    category: '음료/디저트',
    price: 3800,
    description: '신선한 우유 아이스크림에 바삭한 오레오 쿠키가 듬뿍 블렌딩된 디저트',
    icon: '🍦',
  },
  {
    id: 'mcd-plum-chiller',
    brand: '맥도날드',
    name: '자두 칠러 M',
    category: '음료/디저트',
    price: 3600,
    description: '상큼달콤한 국내산 자두 과즙이 시원하게 씹히는 시그니처 슬러시 음료',
    icon: '🥤',
  },
  {
    id: 'mcd-apple-pie',
    brand: '맥도날드',
    name: '따뜻한 애플파이 & 드립커피',
    category: '음료/디저트',
    price: 3900,
    description: '바삭한 파이 크러스트 속에 달콤한 시나몬 사과 과육이 가득한 클래식 파이',
    icon: '🥧',
  },

  // Starbucks (스타벅스) - 커피/에스프레소, 티/프라푸치노, 베이커리/샌드위치, 브런치 세트
  {
    id: 'sbx-iced-americano',
    brand: '스타벅스',
    name: '아이스 카페 아메리카노 T',
    category: '커피/에스프레소',
    price: 4500,
    description: '진한 에스프레소에 시원한 정수물과 얼음을 더한 스타벅스 시그니처 블랙 커피',
    icon: '☕',
    tag: '대표 인기',
  },
  {
    id: 'sbx-hot-americano',
    brand: '스타벅스',
    name: '따뜻한 카페 아메리카노 T',
    category: '커피/에스프레소',
    price: 4500,
    description: '다크 로스트 에스프레소의 깊은 풍미와 구수한 크레마를 느끼는 핫 아메리카노',
    icon: '☕',
  },
  {
    id: 'sbx-iced-latte',
    brand: '스타벅스',
    name: '아이스 카페 라떼 T',
    category: '커피/에스프레소',
    price: 5000,
    description: '풍부하고 진한 에스프레소와 신선하고 고소한 우유의 클래식 밸런스',
    icon: '🥛',
  },
  {
    id: 'sbx-dolce-latte',
    brand: '스타벅스',
    name: '아이스 스타벅스 돌체 라떼 T',
    category: '커피/에스프레소',
    price: 5900,
    description: '깊은 에스프레소와 깔끔한 무지방 우유, 달콤한 연유 소스가 어우러진 베스트 라떼',
    icon: '🧋',
    tag: '인기 1위',
  },
  {
    id: 'sbx-vanilla-coldbrew',
    brand: '스타벅스',
    name: '바닐라 크림 콜드 브루 T',
    category: '커피/에스프레소',
    price: 5800,
    description: '콜드 브루 위에 달콤하고 부드러운 바닐라 크림 폼이 폭포처럼 흐르는 시그니처',
    icon: '🧊',
    tag: '베스트',
  },
  {
    id: 'sbx-caramel-macchiato',
    brand: '스타벅스',
    name: '카라멜 마키아또 T',
    category: '커피/에스프레소',
    price: 5900,
    description: '향긋한 바닐라 시럽과 부드러운 우유 위에 에스프레소와 달콤한 카라멜 드리즐',
    icon: '☕',
  },
  {
    id: 'sbx-reserve-espresso',
    brand: '스타벅스',
    name: '리저브 바닐라빈 라떼 T',
    category: '커피/에스프레소',
    price: 7000,
    description: '스페셜티 리저브 싱글 오리진 원두와 마다가스카르 바닐라 빈의 고급 라떼',
    icon: '👑',
    tag: '리저브',
  },
  {
    id: 'sbx-java-chip',
    brand: '스타벅스',
    name: '자바 칩 프라푸치노 G',
    category: '티/프라푸치노',
    price: 6800,
    description: '커피, 모카 소스, 진한 초콜릿 칩이 입안 가득 어우러지는 달콤한 블렌디드 음료',
    icon: '🥤',
    tag: '인기',
  },
  {
    id: 'sbx-matcha-latte',
    brand: '스타벅스',
    name: '제주 말차 라떼 T',
    category: '티/프라푸치노',
    price: 6100,
    description: '100% 제주산 유기농 말차와 신선한 우유가 조화로운 깊고 진한 그린티 라떼',
    icon: '🍵',
  },
  {
    id: 'sbx-grapefruit-honey-tea',
    brand: '스타벅스',
    name: '아이스 자몽 허니 블랙 티 T',
    category: '티/프라푸치노',
    price: 5700,
    description: '새콤달콤한 리얼 자몽과 꿀에 그윽한 블랙 티가 블렌딩된 스타벅스 스테디셀러',
    icon: '🍊',
    tag: '베스트',
  },
  {
    id: 'sbx-strawberry-yogurt',
    brand: '스타벅스',
    name: '딸기 딜라이트 요거트 블렌디드 T',
    category: '티/프라푸치노',
    price: 6300,
    description: '달콤한 딸기 과육과 상큼한 요거트가 어우러진 핑크빛 블렌디드 음료',
    icon: '🍓',
  },
  {
    id: 'sbx-yuja-mint-tea',
    brand: '스타벅스',
    name: '유자 민트 티 T',
    category: '티/프라푸치노',
    price: 5900,
    description: '달콤향긋한 국내산 고흥 유자와 산뜻한 민트 티·생강이 어우러진 힐링 티',
    icon: '🍋',
  },
  {
    id: 'sbx-basil-bagel',
    brand: '스타벅스',
    name: '바질 토마토 크림치즈 베이글',
    category: '베이커리/샌드위치',
    price: 5300,
    description: '향긋한 바질 크림치즈와 썬드라이 토마토가 듬뿍 들어간 쫄깃한 브런치 베이글',
    icon: '🥯',
  },
  {
    id: 'sbx-castella',
    brand: '스타벅스',
    name: '부드러운 생크림 카스텔라',
    category: '베이커리/샌드위치',
    price: 4500,
    description: '촉촉한 카스텔라 속에 달콤하고 부드러운 생크림이 듬뿍 채워진 클래식 디저트',
    icon: '🍰',
    tag: '디저트 1위',
  },
  {
    id: 'sbx-melting-sandwich',
    brand: '스타벅스',
    name: '멜팅 치즈 베이컨 샌드위치',
    category: '베이커리/샌드위치',
    price: 6700,
    description: '바삭하게 구운 식빵 사이에 체다·모짜렐라 치즈와 훈제 베이컨이 가득한 핫 샌드위치',
    icon: '🥪',
  },
  {
    id: 'sbx-brunch-set',
    brand: '스타벅스',
    name: '아메리카노 & 클라우드 치즈케이크 세트',
    category: '브런치 세트',
    price: 10900,
    description: '아이스 카페 아메리카노 1잔 + 진한 풍미의 클라우드 치즈케이크 디저트 세트',
    icon: '🥐',
    tag: '추천 세트',
  },
  // Daiso (다이소) - 1,000원 ~ 5,000원 국민 균일가 생활용품
  {
    id: 'daiso-folding-basket',
    brand: '다이소',
    name: '접이식 멀티 수납 바스켓 (중)',
    category: '생활/수납',
    price: 3000,
    description: '옷장·책상·트렁크 정리까지 활용도 만점인 다이소 베스트 접이식 리빙박스',
    icon: '🧺',
    tag: '인기 1위',
  },
  {
    id: 'daiso-sensor-moodlight',
    brand: '다이소',
    name: 'LED 인체감지 센서 무드등',
    category: '생활/수납',
    price: 5000,
    description: '자석 부착형으로 현관·침대·복도에 간편 설치 가능한 은은한 감성 무드등',
    icon: '💡',
    tag: '가성비 최고',
  },
  {
    id: 'daiso-compression-bag',
    brand: '다이소',
    name: '밸브형 의류 압축팩 2매입',
    category: '생활/수납',
    price: 2000,
    description: '계절 이불과 두꺼운 외투 부피를 절반 이하로 줄여주는 실용 수납 아이템',
    icon: '🗜️',
  },
  {
    id: 'daiso-silica-gel',
    brand: '다이소',
    name: '옷장용 대용량 제습제 3입',
    category: '생활/수납',
    price: 3000,
    description: '습기·곰팡이 걱정 없이 쾌적한 드레스룸과 방 환경을 유지하는 필수템',
    icon: '💧',
  },
  {
    id: 'daiso-ceramic-mug',
    brand: '다이소',
    name: '파스텔 세라믹 머그컵',
    category: '주방/욕실',
    price: 2000,
    description: '두툼한 도자기 재질로 홈카페 감성을 더해주는 데일리 350ml 머그컵',
    icon: '☕',
  },
  {
    id: 'daiso-silicone-spatula',
    brand: '다이소',
    name: '올실리콘 주방 조리도구 2종 세트',
    category: '주방/욕실',
    price: 3000,
    description: '프라이팬 코팅 손상 없이 위생적으로 사용할 수 있는 내열 실리콘 뒤집개·알뜰주걱',
    icon: '🍳',
  },
  {
    id: 'daiso-shower-filter',
    brand: '다이소',
    name: '비타민 수압상승 샤워기 헤드',
    category: '주방/욕실',
    price: 5000,
    description: '미세 살수판으로 수압을 높이고 불순물을 걸러주는 다이소 욕실 히트 상품',
    icon: '🚿',
    tag: '품절대란',
  },
  {
    id: 'daiso-reedle-shot',
    brand: '다이소',
    name: 'VT 리들샷 100 6입 스틱파우치',
    category: '뷰티/소품',
    price: 3000,
    description: '전국 다이소 품절 대란을 일으킨 1회용 위생 스틱형 스킨 부스팅 앰플',
    icon: '✨',
    tag: '오픈런 필수',
  },
  {
    id: 'daiso-tag-shading',
    brand: '다이소',
    name: '투쿨포스쿨 태그 쉐딩 브러쉬 세트',
    category: '뷰티/소품',
    price: 5000,
    description: '자연스러운 윤곽 음영 메이크업을 완성하는 다이소 뷰티 베스트셀러',
    icon: '💄',
    tag: '뷰티 추천',
  },
  {
    id: 'daiso-lip-balm',
    brand: '다이소',
    name: '허니 모이스처 립밤 2입',
    category: '뷰티/소품',
    price: 2000,
    description: '건조한 계절 입술 보습을 촉촉하게 지켜주는 가성비 데일리 립케어',
    icon: '🧴',
  },
  {
    id: 'daiso-desk-organizer',
    brand: '다이소',
    name: '모듈형 데스크 서랍 정리 트레이',
    category: '문구/완구',
    price: 3000,
    description: '책상 위 펜·메모지·케이블을 깔끔하게 정돈하는 다칸 수납 오거나이저',
    icon: '🗂️',
  },
  {
    id: 'daiso-spring-note',
    brand: '다이소',
    name: '모눈 크라프트 스프링 노트 3권 세트',
    category: '문구/완구',
    price: 2000,
    description: '필기감이 부드러운 고급 백상지를 사용한 학생·직장인 필수 필기 노트',
    icon: '📓',
  },
  {
    id: 'daiso-car-mount',
    brand: '다이소',
    name: '송풍구 원터치 차량용 스마트폰 거치대',
    category: '차량/캠핑',
    price: 5000,
    description: '한 손 거치와 360도 각도 조절이 가능한 가성비 최강 내비게이션 거치대',
    icon: '📱',
    tag: '드라이버 필수',
  },
  {
    id: 'daiso-microfiber-towel',
    brand: '다이소',
    name: '초극세사 양면 세차 타월 (특대)',
    category: '차량/캠핑',
    price: 3000,
    description: '도장면 잔기스 없이 물기를 한 번에 닦아내는 도톰한 고밀도 드라잉 타월',
    icon: '🧽',
  },
  {
    id: 'daiso-car-freshener',
    brand: '다이소',
    name: '블랙체리 차량용 송풍구 방향제',
    category: '차량/캠핑',
    price: 3000,
    description: '차량 실내를 달콤하고 산뜻한 블랙체리 향으로 채워주는 인기 카 케어 용품',
    icon: '🍒',
  },
];

export function isRoyalDefaultHouseGranted(house: HouseProperty, user: User): boolean {
  const effectiveRank: SocialRank = user.role === 'developer' ? '황제' : (user.socialRank || '평민');
  return (
    (house.isRoyalDefaultGrant === true || house.id === 'house-deogyang-haengjugung') &&
    (effectiveRank === '황족' || effectiveRank === '황제')
  );
}

export function isHouseOwnedOrGranted(house: HouseProperty, user: User): boolean {
  if (house.ownerId === user.id) return true;
  return isRoyalDefaultHouseGranted(house, user);
}

export function isHouseUnsellableRoyalGrant(house: HouseProperty, user?: User | null): boolean {
  if (house.isRoyalDefaultGrant === true || house.id === 'house-deogyang-haengjugung') return true;
  if (user && isRoyalDefaultHouseGranted(house, user)) return true;
  return false;
}

// 발해제국 행정구역별 공식 승인 주거지 매물 목록
export const INITIAL_HOUSES: HouseProperty[] = [
  // 행주산성 황실 궁전 - 행주궁 (황족 / 황실 / 황제 계급 기본 하사 궁전)
  {
    id: 'house-deogyang-haengjugung',
    name: '행주궁 (행주산성 대발해 황실 궁전)',
    district: '덕양구',
    address: '발해제국 덕양구 행주산성로 141-1 (행주산성 정상부)',
    lat: 37.5988,
    lng: 126.8245,
    houseType: '궁전',
    basePrice: 5000000000, // 50억원 (황실 공식 분봉 궁전 평가 가치)
    areaPyeong: 350,
    description:
      '행주산성 한강 조망 정상부에 자리한 대발해제국 공식 황실 궁전. 황족·황실·황제 계급에게는 별도 매입 없이 기본 어전 궁전으로 자동 하사되며, 황실 어전과 전통 누각, 대발해 국기 게양대, 한강 파노라마 야경을 갖추고 있습니다.',
    ownerId: 'state',
    ownerNickname: '황족·황실·황제 기본 하사 궁전',
    isForSale: false,
    registeredByDev: false,
    registeredAt: '2026-03-20T00:00:00.000Z',
    allowedRanks: ['황족', '황제'],
    isRoyalDefaultGrant: true,
    imageUrl: HAENGJUGUNG_IMAGE_PATH,
    decoration: {
      theme: 'imperial',
      wallpaper: 'korean_palace_dancheong',
      flooring: 'korean_daechungmaru',
      furniture: 'royal_eojwa_throne',
      lighting: 'hanji_cheongsachorong',
      accentItems: ['일월오봉도 병풍', '나전칠기 궤짝', '청자 매병'],
      atmosphere: '🏯 행주궁 한국식 전통 황실 어전 (단청 · 일월오봉도)',
      deliveredFoods: [],
    },
  },
  // 일산구 (발해제국 수도 - 일산서구/일산동구 통합)
  {
    id: 'house-ilsan-001',
    name: '킨텍스 원시티 105동 펜트하우스',
    district: '일산구',
    address: '발해제국 수도 일산구 킨텍스로 217-24',
    lat: 37.6660,
    lng: 126.7485,
    houseType: '펜트하우스',
    basePrice: 1450000000,
    areaPyeong: 58,
    description: '킨텍스 초역세권 파노라마 뷰, 최고급 인테리어 및 전용 루프탑 테라스 완비',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-01T00:00:00.000Z',
  },
  {
    id: 'house-ilsan-002',
    name: '일산 호수마을 현대 203동 1201호',
    district: '일산구',
    address: '발해제국 수도 일산구 호수로 490',
    lat: 37.6540,
    lng: 126.7720,
    houseType: '아파트',
    basePrice: 780000000,
    areaPyeong: 34,
    description: '일산호수공원 정면 조망, 남향 올수리 로얄층, 마두역 도보 5분',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-05T00:00:00.000Z',
  },
  {
    id: 'house-ilsan-003',
    name: '정발산 비버리힐즈 최고급 단독주택',
    district: '일산구',
    address: '발해제국 수도 일산구 정발산로 120',
    lat: 37.6625,
    lng: 126.7780,
    houseType: '단독주택',
    basePrice: 1890000000,
    areaPyeong: 82,
    description: '개인 정원 80평, 지하 전용 주차장(차량 4대), 정발산 숲세권 명품 저택',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-08T00:00:00.000Z',
  },
  {
    id: 'house-ilsan-004',
    name: '웨스턴돔 센트럴 오피스텔 804호',
    district: '일산구',
    address: '발해제국 수도 일산구 정발산로 24',
    lat: 37.6565,
    lng: 126.7735,
    houseType: '오피스텔',
    basePrice: 320000000,
    areaPyeong: 22,
    description: '웨스턴돔·라페스타 도보 1분 중심상권, 풀옵션 빌트인 수익형 부동산',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-10T00:00:00.000Z',
  },

  // 덕양구
  {
    id: 'house-deogyang-001',
    name: '삼송 스타필드 라피아노 테라스 103동',
    district: '덕양구',
    address: '발해제국 덕양구 고양대로 1955',
    lat: 37.6490,
    lng: 126.8995,
    houseType: '아파트',
    basePrice: 950000000,
    areaPyeong: 42,
    description: '스타필드 고양 몰세권 도보 3분, 단독 테라스 가든 및 쾌적한 주거환경',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-12T00:00:00.000Z',
  },
  {
    id: 'house-deogyang-002',
    name: '화정 옥빛마을 16단지 1604동',
    district: '덕양구',
    address: '발해제국 덕양구 화중로 104',
    lat: 37.6325,
    lng: 126.8340,
    houseType: '아파트',
    basePrice: 490000000,
    areaPyeong: 31,
    description: '화정역 초역세권, 로데오거리 및 대형마트 인접, 발해제국 최고의 가성비 아파트',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-14T00:00:00.000Z',
  },
  {
    id: 'house-deogyang-003',
    name: '지축역 센트럴푸르지오 102동 1801호',
    district: '덕양구',
    address: '발해제국 덕양구 지축로 60',
    lat: 37.6510,
    lng: 126.9160,
    houseType: '아파트',
    basePrice: 820000000,
    areaPyeong: 34,
    description: '북한산 영구 뷰, 대한민국 국경 검문소 인접, 신축 대단지 프리미엄',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-16T00:00:00.000Z',
  },
  {
    id: 'house-deogyang-004',
    name: '원흥 도래울 센트럴 더포레 405동',
    district: '덕양구',
    address: '발해제국 덕양구 원흥1로 35',
    lat: 37.6380,
    lng: 126.8680,
    houseType: '아파트',
    basePrice: 630000000,
    areaPyeong: 33,
    description: '이케아 고양점 인접, 창릉천 수변공원 산책로 연결, 신혼부부 강력 추천',
    ownerId: 'state',
    ownerNickname: '대발해제국 국유재산청',
    isForSale: true,
    registeredByDev: false,
    registeredAt: '2026-03-18T00:00:00.000Z',
  },
];

export const INITIAL_UBER_QUESTS: UberQuest[] = [
  {
    id: 'quest-1',
    passengerName: '김상무 이사',
    passengerAvatar: '👨‍💼',
    passengerNote: '강남 비즈니스 투자 포럼 참석으로 급합니다! 편안하고 안전한 주행 부탁드립니다.',
    originName: '킨텍스 제1전시장',
    originTerritory: '발해제국',
    destName: '서울 강남역 테헤란로',
    destTerritory: '대한민국',
    fare: 48000,
    distanceKm: 34.5,
    isCrossBorder: true,
    status: 'available',
  },
  {
    id: 'quest-2',
    passengerName: '이지은 여행객',
    passengerAvatar: '✈️',
    passengerNote: '제주도행 비행기 탑승 시간 맞추려 합니다. 트렁크에 캐리어 2개 싣고 갑니다!',
    originName: '행주산성 역사공원',
    originTerritory: '발해제국',
    destName: '김포국제공항 국내선',
    destTerritory: '대한민국',
    fare: 29000,
    distanceKm: 14.8,
    isCrossBorder: true,
    status: 'available',
  },
  {
    id: 'quest-3',
    passengerName: '최유진 인플루언서',
    passengerAvatar: '🛍️',
    passengerNote: '명동 쇼핑 후 고양 스타필드 팝업스토어로 이동합니다. 국경 통과 인증샷도 찍을 예정이에요!',
    originName: '서울 명동 쇼핑거리',
    originTerritory: '대한민국',
    destName: '스타필드 고양',
    destTerritory: '발해제국',
    fare: 41000,
    distanceKm: 27.2,
    isCrossBorder: true,
    status: 'available',
  },
  {
    id: 'quest-4',
    passengerName: '박대리 공무원',
    passengerAvatar: '💼',
    passengerNote: '발해제국 고양 특별행정령 청사 민원 방문입니다. 조용한 클래식 음악 부탁드려요.',
    originName: '일산호수공원 노래하는 분수대',
    originTerritory: '발해제국',
    destName: '고양시청 행정복합타운',
    destTerritory: '발해제국',
    fare: 18000,
    distanceKm: 8.6,
    isCrossBorder: false,
    status: 'available',
  },
  {
    id: 'quest-5',
    passengerName: '강태우 연구원',
    passengerAvatar: '🧑‍💻',
    passengerNote: '판교 테크노밸리 AI 세미나 발표 출장입니다. 고속도로 정속 주행 부탁드립니다.',
    originName: '인천 송도 센트럴파크',
    originTerritory: '대한민국',
    destName: '판교 테크노밸리',
    destTerritory: '대한민국',
    fare: 54000,
    distanceKm: 42.1,
    isCrossBorder: false,
    status: 'available',
  },
  {
    id: 'quest-6',
    passengerName: '정해운 바다여행자',
    passengerAvatar: '🏖️',
    passengerNote: '부산 해운대에서 대구 동성로까지 영남권 장거리 이동입니다. 휴게소 1번 들러주세요!',
    originName: '부산 해운대 해수욕장',
    originTerritory: '대한민국',
    destName: '대구 동성로 로데오거리',
    destTerritory: '대한민국',
    fare: 95000,
    distanceKm: 118.0,
    isCrossBorder: false,
    status: 'available',
  },
];

// 발해제국(고양시) 및 수도권 공식 맥도날드 매장 목록 (구글맵 연동)
export const INITIAL_MCDONALDS: McDonaldStore[] = [
  {
    id: 'mcd-ilsan-sk',
    name: '맥도날드 일산SK DT점',
    district: '일산구',
    address: '발해제국 수도 일산구 백마로 34 (SK주유소 결합)',
    lat: 37.6482,
    lng: 126.7915,
    isDriveThru: true,
    menuSpecial: '빅맥 & 맥스파이시 상하이 버거 세트',
  },
  {
    id: 'mcd-ilsan-hugok',
    name: '맥도날드 일산후곡 DT점',
    district: '일산구',
    address: '발해제국 수도 일산구 일산로 542',
    lat: 37.6803,
    lng: 126.7649,
    isDriveThru: true,
    menuSpecial: '1955 버거 & 에그 불고기 버거',
  },
  {
    id: 'mcd-goyang-samsong',
    name: '맥도날드 고양삼송 DT점',
    district: '덕양구',
    address: '발해제국 덕양구 삼송로 194 (스타필드 인근)',
    lat: 37.6521,
    lng: 126.8967,
    isDriveThru: true,
    menuSpecial: '더블 쿼터파운더 치즈 세트',
  },
  {
    id: 'mcd-goyang-wondang',
    name: '맥도날드 고양원당 DT점',
    district: '덕양구',
    address: '발해제국 덕양구 호국로 790번길 3',
    lat: 37.6548,
    lng: 126.8398,
    isDriveThru: true,
    menuSpecial: '맥너겟 10조각 & 골든 모짜렐라 치즈스틱',
  },
  {
    id: 'mcd-goyang-hwajeong',
    name: '맥도날드 고양화정점',
    district: '덕양구',
    address: '발해제국 덕양구 화신로 260번길 26 (화정역 로데오)',
    lat: 37.6322,
    lng: 126.8329,
    isDriveThru: false,
    menuSpecial: '맥스파이시 상하이 치킨랩 & 오레오 맥플러리',
  },
  {
    id: 'mcd-paju-unjeong',
    name: '맥도날드 파주운정 DT점 (대한민국 관문)',
    district: '대한민국',
    address: '대한민국 경기도 파주시 와석순환로 507',
    lat: 37.7188,
    lng: 126.7582,
    isDriveThru: true,
    menuSpecial: '베이컨 토마토 디럭스 버거 세트',
  },
  {
    id: 'mcd-seoul-dmc',
    name: '맥도날드 상암DMC점 (대한민국 서울 관문)',
    district: '대한민국',
    address: '대한민국 서울 마포구 월드컵북로 402',
    lat: 37.5794,
    lng: 126.8899,
    isDriveThru: false,
    menuSpecial: '행복의 나라 스낵랩 & 프리미엄 로스트 원두커피',
  },
];

// 발해제국(고양시) 및 수도권 공식 스타벅스 매장 목록 (구글맵 & 딜리버스 연동)
export const INITIAL_STARBUCKS: StarbucksStore[] = [
  {
    id: 'sbx-ilsan-lake',
    name: '스타벅스 일산호수공원 리저브점',
    district: '일산구',
    address: '발해제국 수도 일산구 호수로 595 호수공원 수변데크',
    lat: 37.6572,
    lng: 126.7665,
    isDriveThru: false,
    menuSpecial: '리저브 에스프레소 & 아이스 돌체 라떼',
  },
  {
    id: 'sbx-kintex-emart',
    name: '스타벅스 킨텍스 이마트타운점',
    district: '일산구',
    address: '발해제국 수도 일산구 킨텍스로 171',
    lat: 37.6642,
    lng: 126.7422,
    isDriveThru: false,
    menuSpecial: '자바 칩 프라푸치노 & 바질 토마토 베이글',
  },
  {
    id: 'sbx-ilsan-pungsan-dt',
    name: '스타벅스 일산풍산역 DT점',
    district: '일산구',
    address: '발해제국 수도 일산구 경의로 545',
    lat: 37.6725,
    lng: 126.7865,
    isDriveThru: true,
    menuSpecial: '드라이브스루 아메리카노 & 생크림 카스텔라',
  },
  {
    id: 'sbx-goyang-starfield',
    name: '스타벅스 고양스타필드점',
    district: '덕양구',
    address: '발해제국 덕양구 고양대로 1955 1층',
    lat: 37.6462,
    lng: 126.8955,
    isDriveThru: false,
    menuSpecial: '제주 말차 라떼 & 클라우드 치즈케이크',
  },
  {
    id: 'sbx-goyang-hwajeong',
    name: '스타벅스 화정역 로데오점',
    district: '덕양구',
    address: '발해제국 덕양구 화중로 102',
    lat: 37.6352,
    lng: 126.8315,
    isDriveThru: false,
    menuSpecial: '카라멜 마키아또 & 브런치 샌드위치',
  },
  {
    id: 'sbx-bukhansan-dt',
    name: '스타벅스 더북한산점 (대한민국 관문 DT)',
    district: '대한민국',
    address: '대한민국 서울 은평구 대서문길 24',
    lat: 37.6588,
    lng: 126.9410,
    isDriveThru: true,
    menuSpecial: '더북한산 전용 시그니처 & 리저브 브루',
  },
  {
    id: 'sbx-seoul-dmc',
    name: '스타벅스 상암DMC점 (대한민국 서울)',
    district: '대한민국',
    address: '대한민국 서울 마포구 성암로 189',
    lat: 37.5782,
    lng: 126.8925,
    isDriveThru: false,
    menuSpecial: '콜드 브루 & 멜팅 치즈 케이크',
  },
];

// 발해제국(고양시) 및 수도권 공식 다이소 매장 목록 (구글맵 & 생활용품 배송 연동)
export const INITIAL_DAISO_STORES: DaisoStore[] = [
  {
    id: 'daiso-ilsan-lafesta',
    name: '다이소 일산 라페스타 본점',
    district: '일산구',
    address: '발해제국 수도 일산구 중앙로 1275번길 38-21',
    lat: 37.6612,
    lng: 126.7662,
    isDriveThru: false,
    menuSpecial: 'VT 리들샷 100 & 대형 리빙 수납 풀라인업',
  },
  {
    id: 'daiso-ilsan-westerndom',
    name: '다이소 정발산 웨스턴돔점',
    district: '일산구',
    address: '발해제국 수도 일산구 정발산로 24 웨스턴돔 B동',
    lat: 37.6562,
    lng: 126.7732,
    isDriveThru: false,
    menuSpecial: '홈카페 세라믹 머그 & 문구·팬시 2층 대형매장',
  },
  {
    id: 'daiso-kintex-homeplus',
    name: '다이소 킨텍스 홈플러스점',
    district: '일산구',
    address: '발해제국 수도 일산구 호수로 817',
    lat: 37.6692,
    lng: 126.7520,
    isDriveThru: false,
    menuSpecial: '초극세사 세차타월 · 차량용품 & 캠핑 코너',
  },
  {
    id: 'daiso-goyang-hwajeong',
    name: '다이소 고양 화정중앙점',
    district: '덕양구',
    address: '발해제국 덕양구 화정로 52 화정역 로데오',
    lat: 37.6345,
    lng: 126.8332,
    isDriveThru: false,
    menuSpecial: '비타민 샤워기 & LED 센서 무드등 특화',
  },
  {
    id: 'daiso-goyang-samsong',
    name: '다이소 고양 삼송역점',
    district: '덕양구',
    address: '발해제국 덕양구 삼송로 185',
    lat: 37.6535,
    lng: 126.8942,
    isDriveThru: false,
    menuSpecial: '접이식 수납바스켓 & 원룸 생활용품 전문',
  },
  {
    id: 'daiso-seoul-yeonshinnae',
    name: '다이소 연신내역점 (대한민국 서울)',
    district: '대한민국',
    address: '대한민국 서울 은평구 통일로 855-1',
    lat: 37.6192,
    lng: 126.9212,
    isDriveThru: false,
    menuSpecial: '뷰티·메이크업 핫템 & 주방 조리도구 풀스톡',
  },
];

// 맥도날드·버거킹·스타벅스·다이소 배달대행 퀘스트 목록 (혼다 PCX 이륜차 기동성 보너스 연동)
export const INITIAL_DELIVERY_QUESTS: DeliveryQuest[] = [
  {
    id: 'deliv-1',
    orderNumber: 'MCD-2026-0881',
    storeId: 'mcd-ilsan-hugok',
    storeName: '맥도날드 일산후곡 DT점',
    storeLat: 37.6803,
    storeLng: 126.7649,
    destinationName: '후곡마을 9단지 롯데아파트 902동',
    destinationAddress: '발해제국 수도 일산구 일산로 517',
    destinationLat: 37.6775,
    destinationLng: 126.7670,
    items: ['빅맥 라지 세트 2개', '상하이 치킨 스낵랩 1개', '바닐라 쉐이크 M'],
    rewardKRW: 9500,
    distanceKm: 1.8,
    status: 'available',
    customerNote: '문 앞에 두고 벨 눌러주세요! 감자튀김 눅눅해지지 않게 빠른 배달 부탁드립니다.',
  },
  {
    id: 'deliv-2',
    orderNumber: 'MCD-2026-0882',
    storeId: 'mcd-ilsan-sk',
    storeName: '맥도날드 일산SK DT점',
    storeLat: 37.6482,
    storeLng: 126.7915,
    destinationName: '킨텍스 원시티 105동 펜트하우스',
    destinationAddress: '발해제국 수도 일산구 킨텍스로 217-24',
    destinationLat: 37.6660,
    destinationLng: 126.7485,
    items: ['1955 버거 세트 3개', '골든 모짜렐라 치즈스틱 4조각', '제로콜라 L 3개'],
    rewardKRW: 14000,
    distanceKm: 4.6,
    status: 'available',
    customerNote: '공동현관 호출 시 맥딜리버리라고 말씀해주세요. 혼다 PCX 이륜차 환영!',
  },
  {
    id: 'deliv-3',
    orderNumber: 'MCD-2026-0883',
    storeId: 'mcd-goyang-samsong',
    storeName: '맥도날드 고양삼송 DT점',
    storeLat: 37.6521,
    storeLng: 126.8967,
    destinationName: '삼송 2차 원흥역 동원로얄듀크 103동',
    destinationAddress: '발해제국 덕양구 권율대로 656',
    destinationLat: 37.6505,
    destinationLng: 126.8790,
    items: ['더블 쿼터파운더 치즈 라지 세트', '맥너겟 20조각 (스위트칠리/케이준)'],
    rewardKRW: 11000,
    distanceKm: 2.4,
    status: 'available',
    customerNote: '지하주차장 오토바이 전용구역에 주차하시고 엘리베이터 이용하시면 빠릅니다.',
  },
  {
    id: 'deliv-4',
    orderNumber: 'MCD-2026-0884',
    storeId: 'mcd-goyang-hwajeong',
    storeName: '맥도날드 고양화정점',
    storeLat: 37.6322,
    storeLng: 126.8329,
    destinationName: '화정 별빛마을 7단지 현대아파트 708동',
    destinationAddress: '발해제국 덕양구 화신로 233',
    destinationLat: 37.6300,
    destinationLng: 126.8350,
    items: ['맥스파이시 상하이 버거 4개', '치즈스틱 6조각', '오레오 맥플러리 2개'],
    rewardKRW: 8500,
    distanceKm: 1.2,
    status: 'available',
    customerNote: '아이스크림(맥플러리) 녹지 않게 신속 배달 부탁드립니다. 감사합니다!',
  },
  {
    id: 'deliv-5',
    orderNumber: 'MCD-2026-0885',
    storeId: 'mcd-goyang-samsong',
    storeName: '맥도날드 고양삼송 DT점',
    storeLat: 37.6521,
    storeLng: 126.8967,
    destinationName: '서울 은평뉴타운 우물골 2단지 (국경 통과)',
    destinationAddress: '대한민국 서울 은평구 진관1로 21-39',
    destinationLat: 37.6380,
    destinationLng: 126.9230,
    items: ['슈비 버거 세트 2개', '불고기 버거 단품 2개', '맥너겟 10조각'],
    rewardKRW: 21000,
    distanceKm: 5.8,
    status: 'available',
    customerNote: '국경 검문소 통과 배달입니다. 국경세 지원 포함된 높은 배달료 지급!',
  },
  {
    id: 'deliv-sbx-1',
    orderNumber: 'SBX-2026-0901',
    storeId: 'sbx-ilsan-lake',
    storeName: '스타벅스 일산호수공원 리저브점',
    storeLat: 37.6572,
    storeLng: 126.7665,
    destinationName: '일산 호수마을 현대 203동 1201호',
    destinationAddress: '발해제국 수도 일산구 호수로 490',
    destinationLat: 37.6540,
    destinationLng: 126.7720,
    items: ['아이스 카페 아메리카노 T 2잔', '아이스 돌체 라떼 T 1잔', '부드러운 생크림 카스텔라 1개'],
    rewardKRW: 10500,
    distanceKm: 1.5,
    status: 'available',
    customerNote: '커피 쏟지 않게 캐리어 단단히 고정해서 안전 배달 부탁드려요!',
  },
  {
    id: 'deliv-sbx-2',
    orderNumber: 'SBX-2026-0902',
    storeId: 'sbx-kintex-emart',
    storeName: '스타벅스 킨텍스 이마트타운점',
    storeLat: 37.6642,
    storeLng: 126.7422,
    destinationName: '킨텍스 원시티 105동 펜트하우스',
    destinationAddress: '발해제국 수도 일산구 킨텍스로 217-24',
    destinationLat: 37.6660,
    destinationLng: 126.7485,
    items: ['자바 칩 프라푸치노 G 2잔', '바질 토마토 크림치즈 베이글 2개'],
    rewardKRW: 12500,
    distanceKm: 2.1,
    status: 'available',
    customerNote: '프라푸치노 휘핑 많이 옵션입니다. 로비 컨시어지 통해 전달해 주세요!',
  },
  {
    id: 'deliv-sbx-3',
    orderNumber: 'SBX-2026-0903',
    storeId: 'sbx-goyang-starfield',
    storeName: '스타벅스 고양스타필드점',
    storeLat: 37.6462,
    storeLng: 126.8955,
    destinationName: '삼송 스타필드 라피아노 테라스 103동',
    destinationAddress: '발해제국 덕양구 고양대로 1955',
    destinationLat: 37.6490,
    destinationLng: 126.8995,
    items: ['제주 말차 라떼 T 2잔', '클라우드 치즈케이크 세트 2개'],
    rewardKRW: 13500,
    distanceKm: 1.9,
    status: 'available',
    customerNote: '얼음 많이 요청 주문입니다. 스타벅스 딜리버스 신속 배달 부탁드립니다!',
  },
  {
    id: 'deliv-daiso-1',
    orderNumber: 'DAISO-2026-0911',
    storeId: 'daiso-ilsan-lafesta',
    storeName: '다이소 일산 라페스타 본점',
    storeLat: 37.6612,
    storeLng: 126.7662,
    destinationName: '일산 호수마을 현대 203동 1201호',
    destinationAddress: '발해제국 수도 일산구 호수로 490',
    destinationLat: 37.6540,
    destinationLng: 126.7720,
    items: ['접이식 멀티 수납 바스켓 2개', 'LED 인체감지 센서 무드등 1개', 'VT 리들샷 100 파우치 3팩'],
    rewardKRW: 11500,
    distanceKm: 1.7,
    status: 'available',
    customerNote: '다이소 오늘배송! 파손 주의 스티커 확인 후 문 앞에 안전하게 배송 부탁드립니다.',
  },
  {
    id: 'deliv-daiso-2',
    orderNumber: 'DAISO-2026-0912',
    storeId: 'daiso-goyang-samsong',
    storeName: '다이소 고양 삼송역점',
    storeLat: 37.6535,
    storeLng: 126.8942,
    destinationName: '삼송 스타필드 라피아노 테라스 103동',
    destinationAddress: '발해제국 덕양구 고양대로 1955',
    destinationLat: 37.6490,
    destinationLng: 126.8995,
    items: ['초극세사 세차 타월 2장', '차량용 스마트폰 거치대 1개', '비타민 샤워기 헤드 1개'],
    rewardKRW: 12000,
    distanceKm: 1.5,
    status: 'available',
    customerNote: '부피가 약간 있으니 안전 적재 후 배송 완료 버튼 눌러주세요!',
  },
];

const INITIAL_MARKET_EVENTS: MarketEvent[] = [
  {
    id: 'evt-1',
    title: '대발해제국 건국 기념 전 차종 10% 특별 환원',
    description: '황실 재정위원회 주관 대발해제국 건국 경축으로 전 차종 신차 가격 10% 특별 감면을 단행합니다.',
    badge: '대발해 10% 환원',
    affectedBrand: 'ALL',
    priceChangeType: 'decrease',
    priceDelta: 0,
    percentChange: 10,
    active: true,
    createdAt: '2026-03-24T00:00:00.000Z',
  },
  {
    id: 'evt-2',
    title: '폭스바겐 아틀라스 런칭 & 국경 개방 기념 400만원 특별 지원',
    description: '독일 명품 대형 SUV 폭스바겐 아틀라스 발해제국 공식 출시 기념 400만원 특별 할인!',
    badge: '아틀라스 400만 지원',
    affectedBrand: '폭스바겐',
    priceChangeType: 'decrease',
    priceDelta: 4000000,
    percentChange: 0,
    active: true,
    createdAt: '2026-03-24T00:30:00.000Z',
  },
  {
    id: 'evt-3',
    title: '포드 익스플로러 고양 공식 상륙 기념 500만원 특별 지원',
    description: '미국 정통 프리미엄 대형 SUV 포드 익스플로러 라인업 런칭 기념 특별 프로모션 지원금 500만원 지원!',
    badge: '포드 500만 지원',
    affectedBrand: '포드',
    priceChangeType: 'decrease',
    priceDelta: 5000000,
    percentChange: 0,
    active: true,
    createdAt: '2026-03-24T01:00:00.000Z',
  },
  {
    id: 'evt-4',
    title: '고양특례시 뷰익 플러그인 하이브리드(PHEV) 친환경 보조금 300만원',
    description: '발해제국 고양시 청정 대기질 조성 사업에 따른 뷰익 엘렉트라 E7 플러그인 하이브리드(PHEV) 구매 보조금 300만원 지급!',
    badge: 'PHEV 보조금 300만',
    affectedBrand: '뷰익',
    priceChangeType: 'decrease',
    priceDelta: 3000000,
    percentChange: 0,
    active: true,
    createdAt: '2026-03-23T09:00:00.000Z',
  },
  {
    id: 'evt-5',
    title: '글로벌 원자재 급등 긴급 원가 반영',
    description: '국제 원자재 공급망 이슈에 대응한 부품 원가 100만원 긴급 인상 조치 (개발자 비활성화 중)',
    badge: '원가 인상 예고',
    affectedBrand: '현대',
    priceChangeType: 'increase',
    priceDelta: 1000000,
    percentChange: 0,
    active: false,
    createdAt: '2026-03-22T08:00:00.000Z',
  },
];

const INITIAL_LEISURE_ACTIVITIES: LeisureActivity[] = [
  {
    id: 'leisure-lake-walk',
    title: '일산 호수공원 황실 산책 & 티타임',
    icon: '☕',
    description: '호수공원 수변 데크를 거닐며 여유롭게 차를 마시는 전계급 기본 힐링 여가 시간입니다.',
    locationName: '일산 호수공원 주제광장',
    costKRW: 0,
    rewardKRW: 0,
    moodTag: '힐링·산책',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-10T09:00:00.000Z',
  },
  {
    id: 'leisure-hwanglip-cinema',
    title: '수도 일산 황립영화관 대작 관람',
    icon: '🎞️',
    description: '대발해제국 수도 일산구 중앙로에 위치한 국립 황립영화관(IMAX 황실관·돌비 애트모스)에서 최신 대작을 감상합니다.',
    locationName: '발해제국 수도 일산구 황립영화관 (중앙로 1275)',
    costKRW: 14000,
    rewardKRW: 0,
    moodTag: '황립·영화관',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-11T09:30:00.000Z',
  },
  {
    id: 'leisure-kintex-cinema',
    title: '킨텍스 로얄 IMAX 시네마 관람',
    icon: '🎬',
    description: '고양 킨텍스 프리미엄 상영관에서 최신 대발해제국 블록버스터 영화를 감상합니다.',
    locationName: '고양 킨텍스 로얄 시네마',
    costKRW: 15000,
    rewardKRW: 0,
    moodTag: '문화·영화',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-11T10:00:00.000Z',
  },
  {
    id: 'leisure-imperial-spa',
    title: '정발산 황실 온천 스파 & 사우나',
    icon: '♨️',
    description: '피로를 씻어내는 따뜻한 온천욕과 아로마 테라피로 최상의 컨디션을 회복합니다.',
    locationName: '정발산 황실 스파 라운지',
    costKRW: 30000,
    rewardKRW: 0,
    moodTag: '휴식·스파',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-12T11:00:00.000Z',
  },
  {
    id: 'leisure-cafe-brunch',
    title: '일산 밤리단길 카페 & 디저트 투어',
    icon: '🥐',
    description: '감성 가득한 밤리단길 로스터리 카페에서 갓 구운 크루아상과 커피를 즐깁니다.',
    locationName: '일산동구 밤리단길 카페거리',
    costKRW: 12000,
    rewardKRW: 0,
    moodTag: '미식·카페',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-13T12:00:00.000Z',
  },
  {
    id: 'leisure-hangang-concert',
    title: '행주산성 한강 피크닉 & 제국 음악회',
    icon: '🎵',
    description: '황제 폐하가 전 계급 시민을 위해 주최한 한강 야외 음악회에 참여해 문화 장려금을 받습니다.',
    locationName: '덕양구 행주산성 수변공원',
    costKRW: 0,
    rewardKRW: 50000,
    moodTag: '축제·장려금',
    allowedRanks: 'ALL',
    active: true,
    createdAt: '2026-03-14T15:00:00.000Z',
  },
];

const INITIAL_SALARY_LOGS: SalaryLog[] = [
  {
    id: 'sal-init-1',
    targetUserId: 'ALL',
    targetNickname: '전체 유저 일괄',
    amount: 5000000,
    timestamp: '2026-03-10T09:00:00.000Z',
    memo: '대발해제국 건국 기념 정기 월급 지급',
  },
];

export interface BuddhistPrayerScheduleItem {
  type: BuddhistPrayerType;
  label: string;
  shortLabel: string;
  scheduledTimeLabel: string;
  hour24: number;
  minute: number;
  icon: string;
  chantTitle: string;
  chantVerse: string;
  description: string;
  meritPoints: number;
  isYoutubeSutraAutoPlay?: boolean;
}

export const BUDDHIST_PRAYER_SCHEDULE: BuddhistPrayerScheduleItem[] = [
  {
    type: 'morning',
    label: '아침 기도 (조석 예불)',
    shortLabel: '아침 기도',
    scheduledTimeLabel: '10:00 AM',
    hour24: 10,
    minute: 0,
    icon: '🌅',
    chantTitle: '아침 예불 · 관세음보살 정근',
    chantVerse: '마하반야바라밀다심경 · 관자재보살 행심반야바라밀다시 조견오온개공 도일체고액',
    description: '오전 10시 맑은 마음으로 하루의 평안과 자비를 발원하는 아침 기도 시간입니다.',
    meritPoints: 108,
  },
  {
    type: 'noon',
    label: '점심 기도 (사시 마지)',
    shortLabel: '점심 기도',
    scheduledTimeLabel: '12:00 PM',
    hour24: 12,
    minute: 0,
    icon: '☀️',
    chantTitle: '사시마지 · 공양 발원 기도',
    chantVerse: '나무 석가모니불 · 삼계도사 사생자부 시아본사 석가모니불',
    description: '정오 12시 공양 전 감사와 선업 회향을 기원하는 점심 기도 시간입니다.',
    meritPoints: 108,
  },
  {
    type: 'evening',
    label: '저녁 기도 (저녁 예불)',
    shortLabel: '저녁 기도',
    scheduledTimeLabel: '8:00 PM',
    hour24: 20,
    minute: 0,
    icon: '🌙',
    chantTitle: '저녁 예불 · 참회 발원',
    chantVerse: '아석소조제악업 개유무시탐진치 종신구의지소생 일체아금개참회',
    description: '밤 8시 하루를 돌아보며 마음을 고요히 가라앉히는 저녁 기도 시간입니다.',
    meritPoints: 108,
  },
  {
    type: 'midnight_sutra',
    label: '새벽 12시 자시(子時) 불경 독송',
    shortLabel: '새벽 불경',
    scheduledTimeLabel: '12:00 AM',
    hour24: 0,
    minute: 0,
    icon: '🪷',
    chantTitle: '유튜브 불경 자동 재생 (자시 수행)',
    chantVerse: '일체유위법 여몽환포영 여로역여전 응작여시관 (금강경 사구게)',
    description: '매일 새벽 12:00 AM(자정)이 되면 설정된 유튜브 불경 독송이 자동으로 재생됩니다.',
    meritPoints: 300,
    isYoutubeSutraAutoPlay: true,
  },
];

export interface BuddhistYoutubeSutraPreset {
  id: string;
  videoId: string;
  title: string;
  monkOrChannel: string;
  durationLabel: string;
  description: string;
}

export const BUDDHIST_YOUTUBE_SUTRAS: BuddhistYoutubeSutraPreset[] = [
  {
    id: 'sutra-yeongin-heart',
    videoId: 'xsGpZ8pa4IY',
    title: '천수경 · 반야심경 · 이산혜연선사발원문 (영인스님 염송)',
    monkOrChannel: '영인스님 불경 모음',
    durationLabel: '연속 독송',
    description: '맑고 경건한 음성으로 이어지는 대한민국 대표 사찰 예불 핵심 불경 모음입니다.',
  },
  {
    id: 'sutra-hwaam-yebul',
    videoId: 'FIRO2yBSaVY',
    title: '예불 · 천수경 · 반야심경 · 화엄경 약찬게 (화암스님 독송)',
    monkOrChannel: 'SereneSky 적천 / 화암스님',
    durationLabel: '전통 독경',
    description: '사찰 법회 순서에 맞춘 차분하고 깊은 음성의 경전 연속 독송입니다.',
  },
  {
    id: 'sutra-bbs-diamond',
    videoId: 'ge0bwN5U2-o',
    title: '[BBS 불교방송] 금강경 독송 (영인스님 · 한글/한문 자막)',
    monkOrChannel: 'BBS 불교방송',
    durationLabel: '매일기도 추천',
    description: '한글·한문 자막과 함께 마음을 맑게 비우는 대승불교 핵심 금강반야바라밀경입니다.',
  },
];

// 국가공인 불교 사찰 지정 (고양시 일산·덕양 국가공인 4대 도량)
export const NATIONAL_BUDDHIST_TEMPLES: NationalBuddhistTemple[] = [
  {
    id: 'temple-ilsan-yeoraesa',
    name: '일산 여래사 (국가공인 전통포교사찰)',
    shortName: '일산 여래사',
    designation: '대발해제국 국가공인 불교 사찰 제1호',
    designationNumber: '국가공인 제1호',
    certAuthority: '문화체육관광부 · 대발해제국 종무처 공인',
    sect: '대한불교조계종 통도사 일산포교당',
    district: '일산구',
    address: '경기도 고양시 일산동구 정발산로 127 (마두동 810 · 발해 수도 일산구)',
    lat: 37.6604,
    lng: 126.7865,
    mainHall: '대웅전 · 약사여래보전',
    meritReward: 150,
    features: [
      '국가공인 사찰 제1호',
      '수도 일산 도심 예불·기도 본산',
      '정발산 자락 108배 참회 도량',
      '연등 발원 및 불경 독송 법회',
    ],
    description:
      '고양시 일산구 정발산로(마두동)에 자리한 대발해제국 국가공인 불교 사찰 제1호로, 아침·점심·저녁 예불과 새벽 불경 수행의 중심 도량입니다.',
  },
  {
    id: 'temple-deogyang-heungguksa',
    name: '덕양 흥국사 (국가공인 전통 천년고찰)',
    shortName: '덕양 흥국사',
    designation: '대발해제국 국가공인 불교 사찰 제2호',
    designationNumber: '국가공인 제2호',
    certAuthority: '문화체육관광부 전통사찰 제15호 · 국가문화유산 공인',
    sect: '대한불교조계종 (전통 천년고찰)',
    district: '덕양구',
    address: '경기도 고양시 덕양구 흥국사길 82 (지축동 203 · 발해 덕양구 한미산)',
    lat: 37.6636,
    lng: 126.9400,
    mainHall: '약사전 · 대방 · 극락구품도',
    meritReward: 180,
    features: [
      '국가공인 사찰 제2호',
      '신라 진흥왕 창건 천년 호국 고찰',
      '한미산 산사 범종 타종 체험',
      '약사여래 가피 치유·평안 기도',
    ],
    description:
      '고양시 덕양구 지축동 한미산 자락에 위치한 천년 호국 사찰이자 국가공인 불교 사찰 제2호로, 장엄한 범종과 함께 깊은 산사 명상을 올릴 수 있는 성지입니다.',
  },
  {
    id: 'temple-ilsan-wongaksa',
    name: '일산 원각사 (국가공인 관음기도 도량)',
    shortName: '일산 원각사',
    designation: '대발해제국 국가공인 불교 사찰 제3호',
    designationNumber: '국가공인 제3호',
    certAuthority: '문화체육관광부 · 조계종 정식 등록 공인 도량',
    sect: '대한불교조계종 원각사 도량',
    district: '일산구',
    address: '경기도 고양시 일산동구 경의로 491-22 (풍동 · 발해 수도 일산구)',
    lat: 37.6745,
    lng: 126.7892,
    mainHall: '관음전 · 극락보전',
    meritReward: 165,
    features: [
      '국가공인 사찰 제3호',
      '가족 평안 · 소원 성취 관음기도',
      '도심 속 고요한 석가모니 염불당',
      '무사고 안전운전 발원 연등 봉안',
    ],
    description:
      '일산동구 풍동 숲길에 자리한 국가공인 관음 기도 도량으로, 차분한 목탁 소리와 함께 마음의 소원을 발원하기 좋은 사찰입니다.',
  },
  {
    id: 'temple-bukhansan-taegosa',
    name: '북한산 태고사 (국가공인 전통사찰 · 보물 성지)',
    shortName: '북한산 태고사',
    designation: '대발해제국 국가공인 불교 사찰 제4호',
    designationNumber: '국가공인 제4호',
    certAuthority: '문화체육관광부 전통사찰 · 국가보물 원증국사탑비',
    sect: '대한불교조계종 북한산 호국사찰',
    district: '덕양구',
    address: '경기도 고양시 덕양구 북한산로 484번길 120 (북한동 · 발해 덕양구)',
    lat: 37.6562,
    lng: 126.9718,
    mainHall: '대웅전 · 원증국사 부도전',
    meritReward: 220,
    features: [
      '국가공인 사찰 제4호',
      '고려 말 태고 보우국사 창건 호국 성지',
      '국가보물 원증국사탑비 친견 기도',
      '산신각·대웅전 최고 대길 공덕 순례',
    ],
    description:
      '북한산 중흥 계곡 깊은 숲에 자리한 국가공인 전통사찰 제4호로, 드라이브로 산사 입구까지 찾아와 큰 발원과 108배를 올리는 최고 영험 성지입니다.',
  },
];

export function parseYoutubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').slice(0, 11);
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
    const embedMatch = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
    const shortsMatch = url.pathname.match(/\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];
  } catch {
    const regexMatch = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (regexMatch) return regexMatch[1];
  }
  return null;
}

const INITIAL_BUDDHIST_LIFESTYLE: BuddhistLifestyleSettings = {
  enabled: true,
  soundAlertEnabled: true,
  autoPlayMidnightSutra: true,
  selectedSutraId: BUDDHIST_YOUTUBE_SUTRAS[0].id,
  customYoutubeUrl: '',
  meritPoints: 0,
  lastTriggeredByDate: {},
  prayerLogs: [],
};

const INITIAL_INTERCITY_BUS_ROUTES: IntercityBusRoute[] = [
  {
    id: 'bus-route-goyang-sejong-8100',
    routeNumber: '8100 직통',
    routeName: '고양백석 ➔ 정부세종청사 시외직통',
    originRegion: '발해제국 (경기도 고양시)',
    originStop: '고양종합터미널 (백석)',
    destinationRegion: '대한민국 세종특별자치시',
    destinationStop: '정부세종청사 시외버스정류소',
    stops: [
      {
        order: 1,
        name: '고양종합터미널 (백석)',
        region: '발해제국 (경기도 고양시)',
        addressOrLandmark: '발해제국 일산구 중앙로 1036 · 출발 터미널',
        lat: 37.6435,
        lng: 126.7875,
        etaMinutesFromStart: 0,
        isOrigin: true,
      },
      {
        order: 2,
        name: '화정시외버스터미널',
        region: '발해제국 (경기도 고양시)',
        addressOrLandmark: '발해제국 덕양구 화중로 경유',
        lat: 37.6347,
        lng: 126.8325,
        etaMinutesFromStart: 12,
      },
      {
        order: 3,
        name: '성남(판교역) 시외환승정류소',
        region: '대한민국 경기도 전역',
        addressOrLandmark: '경부고속도로 대왕판교IC 환승 거점',
        lat: 37.3948,
        lng: 127.1112,
        etaMinutesFromStart: 52,
      },
      {
        order: 4,
        name: '평택고속·시외버스터미널',
        region: '대한민국 경기도 전역',
        addressOrLandmark: '경기도 남부 평택역 시외환승장',
        lat: 36.9923,
        lng: 127.0879,
        etaMinutesFromStart: 88,
      },
      {
        order: 5,
        name: '천안종합버스터미널 (신부동)',
        region: '대한민국 충청남도 천안시',
        addressOrLandmark: '천안IC 직결 충남 북부 핵심 터미널',
        lat: 36.8195,
        lng: 127.1565,
        etaMinutesFromStart: 108,
      },
      {
        order: 6,
        name: '정부세종청사 시외버스정류소',
        region: '대한민국 세종특별자치시',
        addressOrLandmark: '세종특별자치시 도움6로 11 · 종착',
        lat: 36.5041,
        lng: 127.2623,
        etaMinutesFromStart: 140,
        isDestination: true,
      },
    ],
    totalDistanceKm: 152.4,
    estimatedDurationMin: 140,
    fareKRW: 16400,
    ownerId: 'dev-master',
    ownerNickname: '황제 (대발해)',
    recommendedByGemini: true,
    geminiRationale: '발해제국 고양에서 외곽순환·경부고속도로를 따라 경기 남부(판교·평택)와 충남 천안을 거쳐 세종청사까지 최단 6정류장으로 연결하는 황실 표준 시외직통 노선',
    dispatchCount: 1,
    totalEarnedKRW: 360800,
    active: true,
    createdAt: '2026-11-16T08:00:00.000Z',
  },
];

const INITIAL_REGISTERED_CHARACTERS: RegisteredCharacter[] = [
  {
    id: 'char-owner-emperor',
    ownerUserId: 'dev-master',
    ownerNickname: '황제 (대발해)',
    name: '황실 대표 아스란',
    category: '오너캐',
    originTitle: '대발해제국 일상 서버',
    rarity: 'OC',
    roleClass: '대표 오너캐 · 드라이버',
    tagline: '대발해제국 고양시에서 일상을 즐기는 대표 오너캐',
    bio: '일산과 덕양을 오가며 드라이브와 부동산, 다양한 캐릭터 친구들과의 일상을 기록하는 대표 오너캐입니다.',
    greetingLine: '오늘도 일산 호수공원 한 바퀴 돌고 커피 한잔할까?',
    avatarBadge: '👑',
    accentColor: '#f59e0b',
    includeInGachaPool: false,
    breakthroughLevel: 0,
    bondLevel: 5,
    affectionPoints: 220,
    createdAt: '2026-11-18T09:00:00.000Z',
  },
  {
    id: 'char-gacha-init-sera',
    ownerUserId: 'dev-master',
    ownerNickname: '황제 (대발해)',
    name: '서킷 드라이버 세라',
    category: '자캐',
    originTitle: '자유로 드라이빙 클럽',
    rarity: 'OC',
    roleClass: '테스트 드라이버',
    tagline: '신차 주행 테스트와 코너링 세팅을 즐기는 자동차 마니아',
    bio: '전기차부터 세단·SUV까지 시승 리뷰를 쓰는 드라이버. 주행할 때 옆자리에서 즐겁게 대화를 나눕니다.',
    greetingLine: '오늘 시승 코스 진짜 좋네요! 드라이브 제대로 즐겨봐요.',
    avatarBadge: '🏎️',
    accentColor: '#06b6d4',
    includeInGachaPool: false,
    breakthroughLevel: 0,
    bondLevel: 3,
    affectionPoints: 110,
    createdAt: '2026-11-18T09:10:00.000Z',
  },
  {
    id: 'char-oc-init-baekho',
    ownerUserId: 'user-2',
    ownerNickname: '김발해',
    name: '카페 사장 은호',
    category: '자캐',
    originTitle: '일산 일상 창작 OC',
    rarity: 'OC',
    roleClass: '브런치 카페 오너',
    tagline: '정발산 골목에서 브런치 카페를 운영하는 다정한 자캐',
    bio: '낮에는 카페를 운영하고 저녁에는 오토바이나 세단으로 자유로 드라이브를 즐기는 시민 김발해의 창작 자캐입니다.',
    greetingLine: '쉬고 싶을 때 언제든 들러. 따뜻한 라떼 내려줄게.',
    avatarBadge: '🦊',
    accentColor: '#10b981',
    includeInGachaPool: false,
    breakthroughLevel: 0,
    bondLevel: 2,
    affectionPoints: 65,
    createdAt: '2026-11-18T09:20:00.000Z',
  },
];

const INITIAL_CHARACTER_BONDS: CharacterBondLink[] = [
  {
    id: 'bond-init-1',
    userId: 'dev-master',
    sourceCharacterId: 'char-owner-emperor',
    targetCharacterId: 'char-gacha-init-sera',
    relationLabel: '단짝·파트너',
    storyMemo: '자유로 야간 드라이브와 신차 시승을 함께 즐기는 드라이브 단짝',
    synergyBonusPct: 20,
    jointMissionCount: 2,
    createdAt: '2026-11-18T09:15:00.000Z',
  },
];

export interface RoyalTitleTierMeta {
  rank: RoyalTitleRank;
  allowanceKRW: number;
  fiefSlots: number;
  minPrestige: number;
  minGrace: number;
  minDiplomacy: number;
  minPublicFavor: number;
  privilegeSummary: string;
}

export const ROYAL_TITLE_LADDER: RoyalTitleTierMeta[] = [
  {
    rank: '준황족(공작후)',
    allowanceKRW: 12000000,
    fiefSlots: 1,
    minPrestige: 0,
    minGrace: 0,
    minDiplomacy: 0,
    minPublicFavor: 0,
    privilegeSummary: '행주궁 별원 출입 및 분기 세비 1,200만 원 지급',
  },
  {
    rank: '정3품 군·현주',
    allowanceKRW: 18000000,
    fiefSlots: 2,
    minPrestige: 40,
    minGrace: 40,
    minDiplomacy: 35,
    minPublicFavor: 35,
    privilegeSummary: '분기 세비 1,800만 원 · 일산/덕양 봉토 2곳 경영 가능',
  },
  {
    rank: '정2품 공작·옹주',
    allowanceKRW: 26000000,
    fiefSlots: 3,
    minPrestige: 60,
    minGrace: 55,
    minDiplomacy: 55,
    minPublicFavor: 50,
    privilegeSummary: '분기 세비 2,600만 원 · 황실 직할 수변·목장 봉토 개방',
  },
  {
    rank: '종1품 친왕·공주',
    allowanceKRW: 36000000,
    fiefSlots: 4,
    minPrestige: 78,
    minGrace: 70,
    minDiplomacy: 72,
    minPublicFavor: 68,
    privilegeSummary: '분기 세비 3,600만 원 · 고양-파주 접경 관세 영지 개방',
  },
  {
    rank: '정1품 황태제·황태녀',
    allowanceKRW: 50000000,
    fiefSlots: 5,
    minPrestige: 90,
    minGrace: 85,
    minDiplomacy: 85,
    minPublicFavor: 82,
    privilegeSummary: '분기 세비 5,000만 원 · 제국 최고 품계 및 전체 황실 봉토 경영',
  },
];

export const ROYAL_FIEF_CATALOG: RoyalFiefEstate[] = [
  {
    id: 'fief-haengju-annex',
    name: '행주산성 황실 별원 영지',
    district: '덕양구',
    description: '한강 하류를 내려다보는 행주궁 부속 전통 영지. 황실 농산과 관광객 의전 수익이 발생합니다.',
    level: 1,
    baseYieldKRW: 4200000,
    upgradeCostKRW: 6000000,
    requiredTitle: '준황족(공작후)',
    specialty: '한강 조망·전통 누각 세수',
  },
  {
    id: 'fief-ilsan-lake-garden',
    name: '일산 호수공원 황실 수변원',
    district: '일산구',
    description: '발해제국 수도 일산구 중심부에 위치한 황실 직영 정원 및 문화 상업 지구입니다.',
    level: 1,
    baseYieldKRW: 6500000,
    upgradeCostKRW: 9000000,
    requiredTitle: '정3품 군·현주',
    specialty: '수도권 문화행사·관광 세수',
  },
  {
    id: 'fief-samsong-stud',
    name: '덕양 삼송 왕실 승마·모빌리티원',
    district: '덕양구',
    description: '전통 황실 마장과 최신 SDV·슈퍼카 황실 의전 차고지가 결합된 복합 영지입니다.',
    level: 1,
    baseYieldKRW: 8500000,
    upgradeCostKRW: 12000000,
    requiredTitle: '정2품 공작·옹주',
    specialty: '황실 의전·모빌리티 박람회 수익',
  },
  {
    id: 'fief-jayuro-customs',
    name: '자유로 국경 황실 관세 특구',
    district: '접경특구',
    description: '대발해제국과 대한민국을 연결하는 자유로 관문의 황실 지분 영지입니다.',
    level: 1,
    baseYieldKRW: 11500000,
    upgradeCostKRW: 16000000,
    requiredTitle: '종1품 친왕·공주',
    specialty: '국경 교역·특급 물류 관세 지분',
  },
  {
    id: 'fief-kintex-palace-hall',
    name: '킨텍스 대발해 황실 국제전당',
    district: '일산구',
    description: '국빈 만찬, 국제 외교 회담, 글로벌 오토쇼가 열리는 황실 최고위 직할 영지입니다.',
    level: 1,
    baseYieldKRW: 15500000,
    upgradeCostKRW: 22000000,
    requiredTitle: '정1품 황태제·황태녀',
    specialty: '국제 외교 서밋·대형 전람 수익',
  },
];

export interface RoyalDailyRoutine {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  summary: string;
  outcomeMessage: string;
  balanceDeltaKRW: number;
  prestigeDelta: number;
  graceDelta: number;
  diplomacyDelta: number;
  publicFavorDelta: number;
  palaceHarmonyDelta: number;
  stressDelta: number;
  grantsBuddhistMerit?: number;
  broadcastHeadline?: string;
}

export const ROYAL_DAILY_ROUTINES: RoyalDailyRoutine[] = [
  {
    id: 'routine-court-audience',
    icon: '📜',
    title: '어전 조회 참석 (국정 자문)',
    subtitle: '정무 +5 · 위엄 +4 · 피로 +8',
    summary: '행주궁 정전에서 제국 현안을 심의하고 국고 자문 포상금을 수령합니다.',
    outcomeMessage: '제국 의안 심의를 마쳐 어전 위엄과 정무 신뢰도가 상승했습니다 (+1,500,000원).',
    balanceDeltaKRW: 1500000,
    prestigeDelta: 4,
    graceDelta: 1,
    diplomacyDelta: 5,
    publicFavorDelta: 2,
    palaceHarmonyDelta: 2,
    stressDelta: 8,
  },
  {
    id: 'routine-people-tour',
    icon: '🌾',
    title: '일산·덕양 백성 위문 순행',
    subtitle: '민심 +7 · 품격 +3 · 피로 +6',
    summary: '일산 시장과 덕양 마을을 직접 순찰하며 민생을 살피고 격려금을 나눕니다.',
    outcomeMessage: '백성들의 열렬한 환호 속에 민심이 크게 올랐습니다.',
    balanceDeltaKRW: -500000,
    prestigeDelta: 2,
    graceDelta: 3,
    diplomacyDelta: 2,
    publicFavorDelta: 7,
    palaceHarmonyDelta: 2,
    stressDelta: 6,
    broadcastHeadline: '⚜️ 황족 민생 위문 순행 성료, 일산·덕양 시민 호평',
  },
  {
    id: 'routine-royal-banquet',
    icon: '🥂',
    title: '행주궁 황실 만찬 주최',
    subtitle: '화합 +8 · 품격 +5 · 피로 -6',
    summary: '종친과 내외 귀빈을 초청해 전통 다과와 국악이 어우러진 연회를 엽니다.',
    outcomeMessage: '황실 종친 간의 유대가 깊어지고 연회 호스트의 품격이 빛났습니다.',
    balanceDeltaKRW: -2500000,
    prestigeDelta: 3,
    graceDelta: 5,
    diplomacyDelta: 4,
    publicFavorDelta: 1,
    palaceHarmonyDelta: 8,
    stressDelta: -6,
  },
  {
    id: 'routine-tea-meditation',
    icon: '🍵',
    title: '다도·불교 사찰 명상 수양',
    subtitle: '피로 -22 · 품격 +5 · 화합 +3',
    summary: '고요한 정자에서 차를 음미하며 마음의 평온을 되찾고 공덕을 쌓습니다.',
    outcomeMessage: '정무 피로가 말끔히 씻겨 나가고 고아한 황실 품격이 다져졌습니다.',
    balanceDeltaKRW: 0,
    prestigeDelta: 0,
    graceDelta: 5,
    diplomacyDelta: 1,
    publicFavorDelta: 1,
    palaceHarmonyDelta: 3,
    stressDelta: -22,
    grantsBuddhistMerit: 5,
  },
  {
    id: 'routine-car-parade',
    icon: '🚘',
    title: '황실 의전 차량 사열 및 자유로 순찰',
    subtitle: '위엄 +6 · 민심 +3 · 피로 -10',
    summary: '보유한 황실 의전 차량으로 고양특례시 대로를 품위 있게 순찰합니다.',
    outcomeMessage: '당당한 황실 의전 행렬로 제국의 위용을 과시하고 기분을 전환했습니다.',
    balanceDeltaKRW: -300000,
    prestigeDelta: 6,
    graceDelta: 2,
    diplomacyDelta: 0,
    publicFavorDelta: 3,
    palaceHarmonyDelta: 1,
    stressDelta: -10,
  },
  {
    id: 'routine-korea-diplomacy',
    icon: '🌏',
    title: '대한민국 외교 특사 회담',
    subtitle: '외교 +8 · 위엄 +5 · 피로 +12',
    summary: '서울·세종 접견실에서 대한민국 대표단과 경제·모빌리티 협약을 조율합니다.',
    outcomeMessage: '우호 통상 협약을 성사시켜 특사 외교 수당(+3,500,000원)을 받았습니다.',
    balanceDeltaKRW: 3500000,
    prestigeDelta: 5,
    graceDelta: 2,
    diplomacyDelta: 8,
    publicFavorDelta: 2,
    palaceHarmonyDelta: 0,
    stressDelta: 12,
    broadcastHeadline: '🌏 대발해-대한민국 황실 특사단 모빌리티·교역 협정 체결',
  },
];

export const ROYAL_COURT_EVENTS: RoyalCourtEvent[] = [
  {
    id: 'rc-event-housing-aid',
    category: '국정·민생',
    title: '일산구 신혼·청년 주거 안정 기금 출연 청원',
    description: '일산구 시민 대표단이 신혼부부와 평민 청년들을 위한 황실 무이자 주거 보증 기금 출연을 청원했습니다.',
    proposer: '일산구 민정관 · 시민대표',
    choices: [
      {
        id: 'housing-donate',
        label: '황실 사재 300만 원 쾌척 지원',
        summary: '민심과 황실 위엄이 크게 상승하고 국영 방송에 미담이 보도됩니다.',
        balanceDeltaKRW: -3000000,
        prestigeDelta: 6,
        graceDelta: 4,
        diplomacyDelta: 2,
        publicFavorDelta: 12,
        palaceHarmonyDelta: 3,
        stressDelta: 4,
        newsHeadline: '🏡 황실, 일산구 청년 주거 안정 기금 특별 하사',
      },
      {
        id: 'housing-tax-policy',
        label: '국고 임대료 상한 권고안 상정',
        summary: '사재를 아끼고 정무적 중재안을 제시해 안정적으로 처리합니다.',
        balanceDeltaKRW: 0,
        prestigeDelta: 2,
        graceDelta: 2,
        diplomacyDelta: 5,
        publicFavorDelta: 4,
        palaceHarmonyDelta: 2,
        stressDelta: 6,
      },
    ],
  },
  {
    id: 'rc-event-haengju-renovation',
    category: '황실·종친',
    title: '행주궁 전통 단청 및 일월오봉도 대보수 안건',
    description: '황실 내무부에서 행주궁 어전의 단청을 새로 올리고 한강 전망 누각을 증축하자는 예산안을 올렸습니다.',
    proposer: '황실 내무부 대감',
    choices: [
      {
        id: 'haengju-grand',
        label: '최고급 전통 장인 초빙 (500만 원 투자)',
        summary: '행주궁의 품격과 황실 위엄이 대폭 격상됩니다.',
        balanceDeltaKRW: -5000000,
        prestigeDelta: 10,
        graceDelta: 9,
        diplomacyDelta: 0,
        publicFavorDelta: 3,
        palaceHarmonyDelta: 6,
        stressDelta: -4,
        newsHeadline: '🏯 행주궁 어전 단청 대보수 완료, 천년 황실 품격 선포',
      },
      {
        id: 'haengju-frugal',
        label: '검소한 보수 및 민생 예산 절감',
        summary: '검약한 황족의 면모를 보여 민심을 얻고 지출을 최소화합니다.',
        balanceDeltaKRW: -1000000,
        prestigeDelta: 2,
        graceDelta: 4,
        diplomacyDelta: 2,
        publicFavorDelta: 6,
        palaceHarmonyDelta: 2,
        stressDelta: 2,
      },
    ],
  },
  {
    id: 'rc-event-border-customs',
    category: '외교·통상',
    title: '자유로 대발해-대한민국 통상 박람회 주재 요청',
    description: 'EM오토·현대·BYD·테슬라 등 주요 모빌리티 기업들이 참여하는 국경 무역 박람회의 황실 주재를 요청받았습니다.',
    proposer: '상무부 장관 · 외교 사절단',
    choices: [
      {
        id: 'expo-keynote',
        label: '기조연설 및 황실 투자 유치 성사',
        summary: '외교력과 위엄이 크게 오르고 박람회 홍보 배당금(+450만 원)을 받습니다.',
        balanceDeltaKRW: 4500000,
        prestigeDelta: 7,
        graceDelta: 3,
        diplomacyDelta: 10,
        publicFavorDelta: 4,
        palaceHarmonyDelta: 2,
        stressDelta: 10,
        newsHeadline: '🚘 대발해 황실 주재 자유로 모빌리티 통상 박람회 대성황',
      },
      {
        id: 'expo-delegate',
        label: '실무 대리인 파견 후 종친 간담회 참석',
        summary: '피로도를 아끼고 황실 내부 화합에 집중합니다.',
        balanceDeltaKRW: 1000000,
        prestigeDelta: 1,
        graceDelta: 3,
        diplomacyDelta: 2,
        publicFavorDelta: 1,
        palaceHarmonyDelta: 6,
        stressDelta: -5,
      },
    ],
  },
  {
    id: 'rc-event-temple-lantern',
    category: '문화·불교',
    title: '흥국사·보광사 대발해 연등 법회 시주 청원',
    description: '제국 원찰 큰스님께서 국태민안과 황실의 평안을 기원하는 연등 법회 후원을 요청하셨습니다.',
    proposer: '대발해 불교 종단 종정',
    choices: [
      {
        id: 'lantern-sponsor',
        label: '황실 대형 연등 봉헌 (200만 원 시주)',
        summary: '불심 깊은 황족으로서 품격·화합·민심이 두루 상승하고 심신이 안정됩니다.',
        balanceDeltaKRW: -2000000,
        prestigeDelta: 4,
        graceDelta: 8,
        diplomacyDelta: 1,
        publicFavorDelta: 7,
        palaceHarmonyDelta: 7,
        stressDelta: -12,
      },
      {
        id: 'lantern-attend',
        label: '직접 참배하여 백성과 함께 발원',
        summary: '비용 없이 소박하게 동참해 친서민적 인상을 남깁니다.',
        balanceDeltaKRW: 0,
        prestigeDelta: 2,
        graceDelta: 4,
        diplomacyDelta: 0,
        publicFavorDelta: 6,
        palaceHarmonyDelta: 4,
        stressDelta: -6,
      },
    ],
  },
  {
    id: 'rc-event-clan-dispute',
    category: '황실·종친',
    title: '종친회 내 영지 경계 및 예우 갈등 중재',
    description: '덕양구 별원 종친들 사이에 의전 서열과 봉토 경계를 둔 가벼운 언쟁이 벌어져 중재가 필요합니다.',
    proposer: '황실 종친회 원로',
    choices: [
      {
        id: 'clan-mediate-grace',
        label: '공정한 법도 제시 및 중재 다과회 개최',
        summary: '황실 화합과 외교·품격이 동시에 상승합니다.',
        balanceDeltaKRW: -1200000,
        prestigeDelta: 5,
        graceDelta: 6,
        diplomacyDelta: 6,
        publicFavorDelta: 2,
        palaceHarmonyDelta: 11,
        stressDelta: 5,
      },
      {
        id: 'clan-firm-decree',
        label: '엄격한 품계 원칙으로 단호히 종결',
        summary: '위엄은 크게 서지만 정무 피로도가 소폭 증가합니다.',
        balanceDeltaKRW: 0,
        prestigeDelta: 8,
        graceDelta: 1,
        diplomacyDelta: 3,
        publicFavorDelta: 0,
        palaceHarmonyDelta: 3,
        stressDelta: 9,
      },
    ],
  },
  {
    id: 'rc-event-goyang-charity-drive',
    category: '국정·민생',
    title: '고양시 전역 황실 자선 모빌리티 퍼레이드',
    description: '호수공원부터 행주산성까지 시민과 황족이 함께 달리는 자선 드라이브 축제 개최가 제안되었습니다.',
    proposer: '고양특례시 문화체육국',
    choices: [
      {
        id: 'charity-lead',
        label: '선두 의전차량으로 직접 주행 참관',
        summary: '민심과 위엄이 크게 오르고 후원 협찬 수익(+200만 원)이 정산됩니다.',
        balanceDeltaKRW: 2000000,
        prestigeDelta: 6,
        graceDelta: 4,
        diplomacyDelta: 2,
        publicFavorDelta: 9,
        palaceHarmonyDelta: 4,
        stressDelta: -4,
        newsHeadline: '🚗 호수공원~행주산성 황실 자선 드라이브 퍼레이드 성황',
      },
      {
        id: 'charity-patron',
        label: '축사만 전달하고 후계자·가족과 휴식',
        summary: '피로도를 크게 낮추고 황실 가족애를 다집니다.',
        balanceDeltaKRW: -500000,
        prestigeDelta: 2,
        graceDelta: 3,
        diplomacyDelta: 1,
        publicFavorDelta: 3,
        palaceHarmonyDelta: 7,
        stressDelta: -14,
      },
    ],
  },
];

function clampRoyalStat(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function formatRoyalSeasonLabel(seasonIndex: number): string {
  const safe = Math.max(1, Math.floor(seasonIndex || 1));
  const year = Math.floor((safe - 1) / 4) + 1;
  const quarterNames = ['춘계(봄)', '하계(여름)', '추계(가을)', '동계(겨울)'];
  const quarter = quarterNames[(safe - 1) % 4];
  return `제${year}년 ${quarter}`;
}

export function createDefaultRoyalProfile(user: User): RoyalLifeProfile {
  const isEmperor = user.role === 'developer' || user.socialRank === '황제';
  const isRoyal = user.socialRank === '황족';
  const nowIso = new Date().toISOString();

  if (isEmperor) {
    return {
      userId: user.id,
      royalTitle: '정1품 황태제·황태녀',
      clanBranch: '대발해 대씨 황실 본가 · 어전 정통',
      royalCoatEmoji: '👑',
      royalAge: 28,
      seasonIndex: 1,
      stats: {
        prestige: 95,
        grace: 92,
        diplomacy: 90,
        publicFavor: 88,
        palaceHarmony: 90,
        stress: 18,
      },
      fiefs: [
        { ...ROYAL_FIEF_CATALOG[0], level: 3 },
        { ...ROYAL_FIEF_CATALOG[1], level: 2 },
      ],
      royalDutiesCompleted: 5,
      totalRoyalIncomeKRW: 45000000,
      marriagePartnerName: '황후 대가람',
      marriagePartnerTitle: '정궁 황후',
      heirName: '황태자 대무예',
      heirAge: 10,
      heirFocus: '제왕학',
      heirCompetence: 72,
      petitionStatus: 'approved',
      lifeLogs: [
        {
          id: createUniqueId('rlog-init'),
          seasonLabel: '제1년 춘계(봄)',
          category: '작위·책봉',
          title: '👑 대발해제국 황실 정통 개창',
          summary: '행주궁 어전에 올라 제국의 안녕과 황족 품계를 통할하고 계십니다.',
          timestamp: nowIso,
        },
      ],
      updatedAt: nowIso,
    };
  }

  if (isRoyal) {
    return {
      userId: user.id,
      royalTitle: '정3품 군·현주',
      clanBranch: '대발해 종친회 · 행주궁 별원',
      royalCoatEmoji: '⚜️',
      royalAge: 24,
      seasonIndex: 1,
      stats: {
        prestige: 52,
        grace: 55,
        diplomacy: 48,
        publicFavor: 54,
        palaceHarmony: 58,
        stress: 15,
      },
      fiefs: [{ ...ROYAL_FIEF_CATALOG[0], level: 1 }],
      royalDutiesCompleted: 1,
      totalRoyalIncomeKRW: 18000000,
      petitionStatus: 'approved',
      lifeLogs: [
        {
          id: createUniqueId('rlog-init'),
          seasonLabel: '제1년 춘계(봄)',
          category: '작위·책봉',
          title: '⚜️ 대발해 황족 작위 서훈',
          summary: '황제 폐하의 어명으로 행주궁 별원과 첫 황실 봉토를 하사받았습니다.',
          timestamp: nowIso,
        },
      ],
      updatedAt: nowIso,
    };
  }

  return {
    userId: user.id,
    royalTitle: '준황족(공작후)',
    clanBranch: '대발해 예비 공신 가문',
    royalCoatEmoji: '🌿',
    royalAge: 22,
    seasonIndex: 1,
    stats: {
      prestige: 20,
      grace: 25,
      diplomacy: 20,
      publicFavor: 30,
      palaceHarmony: 30,
      stress: 10,
    },
    fiefs: [],
    royalDutiesCompleted: 0,
    totalRoyalIncomeKRW: 0,
    petitionStatus: 'none',
    lifeLogs: [],
    updatedAt: nowIso,
  };
}

function buildInitialRoyalProfiles(userList: User[]): Record<string, RoyalLifeProfile> {
  const map: Record<string, RoyalLifeProfile> = {};
  for (const u of userList) {
    map[u.id] = createDefaultRoyalProfile(u);
  }
  return map;
}

export interface CommonerTierMeta {
  rank: CommonerTierRank;
  seasonalStipendKRW: number;
  minDiligence: number;
  minCraft: number;
  minLiteracy: number;
  minNeighborBond: number;
  minKarma: number;
  perkSummary: string;
}

export const COMMONER_TIER_LADDER: CommonerTierMeta[] = [
  {
    rank: '유랑민(초야 백성)',
    seasonalStipendKRW: 600000,
    minDiligence: 0,
    minCraft: 0,
    minLiteracy: 0,
    minNeighborBond: 0,
    minKarma: 0,
    perkSummary: '막 고을에 발을 들인 백성 · 텃밭·품앗이로 절기당 60만 원 기반 확보',
  },
  {
    rank: '정착 양민(호적 등재)',
    seasonalStipendKRW: 1200000,
    minDiligence: 35,
    minCraft: 30,
    minLiteracy: 20,
    minNeighborBond: 30,
    minKarma: 25,
    perkSummary: '정식 호적 등재 · 옹기·한지 공방 가업 개방 및 절기 지원 120만 원',
  },
  {
    rank: '숙련 장인·상인(행수)',
    seasonalStipendKRW: 2000000,
    minDiligence: 52,
    minCraft: 55,
    minLiteracy: 35,
    minNeighborBond: 48,
    minKarma: 40,
    perkSummary: '저잣거리 주막·객주 개업 및 소과(생원시) 급제 우대',
  },
  {
    rank: '향약 유생·면리장(향원)',
    seasonalStipendKRW: 3200000,
    minDiligence: 68,
    minCraft: 65,
    minLiteracy: 60,
    minNeighborBond: 68,
    minKarma: 60,
    perkSummary: '행주나루 수운 조합 운영 · 고을 두레 대표로 절기 배당 320만 원',
  },
  {
    rank: '모범 공신·천거인',
    seasonalStipendKRW: 4800000,
    minDiligence: 82,
    minCraft: 78,
    minLiteracy: 75,
    minNeighborBond: 80,
    minKarma: 78,
    perkSummary: '대발해 경강상단 지부 운영 · 황제 폐하께 황족 작위 서훈 천거 자격 획득',
  },
];

export const COMMONER_TRADE_CATALOG: CommonerTradeHolding[] = [
  {
    id: 'holding-ilsan-farmland',
    name: '일산 장항동 비옥 논·밭 전답',
    region: '일산 고을',
    description: '한강 물길이 닿는 기름진 평야의 전답. 절기마다 곡식과 채소가 풍성히 자랍니다.',
    level: 1,
    baseYieldKRW: 1500000,
    upgradeCostKRW: 2500000,
    requiredTier: '유랑민(초야 백성)',
    craftSpecialty: '벼농사·전통 약초 재배',
  },
  {
    id: 'holding-goyang-craftshop',
    name: '고양 전통 옹기·한지 공방',
    region: '덕양 저잣거리',
    description: '장인의 손길로 빚은 옹기와 고운 닥나무 한지를 빚어 고을과 궁궐에 납품합니다.',
    level: 1,
    baseYieldKRW: 2200000,
    upgradeCostKRW: 3600000,
    requiredTier: '정착 양민(호적 등재)',
    craftSpecialty: '백자·옹기·전통 한지 제작',
  },
  {
    id: 'holding-baekseok-jumak',
    name: '백석 저잣거리 국밥·객주 주막',
    region: '덕양 저잣거리',
    description: '길손과 보부상들이 모이는 정겨운 동양식 주막 겸 숙박 객주입니다.',
    level: 1,
    baseYieldKRW: 3000000,
    upgradeCostKRW: 4800000,
    requiredTier: '숙련 장인·상인(행수)',
    craftSpecialty: '장터 국밥·전통주·상단 숙박',
  },
  {
    id: 'holding-haengju-ferry',
    name: '행주나루 한강 어선·수운 조합',
    region: '행주나루',
    description: '한강 물길을 따라 신선한 강물고기와 소금·곡식을 실어 나르는 나루터 조합입니다.',
    level: 1,
    baseYieldKRW: 4200000,
    upgradeCostKRW: 6800000,
    requiredTier: '향약 유생·면리장(향원)',
    craftSpecialty: '한강 나루 수운·어물 교역',
  },
  {
    id: 'holding-balhae-merchant-guild',
    name: '대발해 경강상단 일산 도매본점',
    region: '일산 고을',
    description: '발해제국과 대한민국을 잇는 비단·인삼·모빌리티 부품을 거래하는 거대 대상단입니다.',
    level: 1,
    baseYieldKRW: 5800000,
    upgradeCostKRW: 9500000,
    requiredTier: '모범 공신·천거인',
    craftSpecialty: '양국 무역·거상 상단 운용',
  },
];

export interface CommonerEasternRoutine {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  summary: string;
  outcomeMessage: string;
  balanceDeltaKRW: number;
  diligenceDelta: number;
  craftDelta: number;
  literacyDelta: number;
  neighborBondDelta: number;
  karmaDelta: number;
  fatigueDelta: number;
  grantsBuddhistMerit?: number;
}

export const COMMONER_EASTERN_ROUTINES: CommonerEasternRoutine[] = [
  {
    id: 'cm-routine-farming',
    icon: '🌾',
    title: '전답 논밭 갈기 및 절기 농사',
    subtitle: '근면 +6 · 기예 +3 · 노고 +10',
    summary: '이른 새벽부터 논밭을 일구고 김을 매며 정직한 땀방울로 곡식을 수확합니다.',
    outcomeMessage: '풍성한 곡식 수확으로 900,000원의 농가 소득을 올렸습니다.',
    balanceDeltaKRW: 900000,
    diligenceDelta: 6,
    craftDelta: 3,
    literacyDelta: 0,
    neighborBondDelta: 2,
    karmaDelta: 1,
    fatigueDelta: 10,
  },
  {
    id: 'cm-routine-craftwork',
    icon: '🏺',
    title: '전통 공방 도자기·한지 수공예',
    subtitle: '기예 +7 · 근면 +3 · 노고 +9',
    summary: '물레를 돌려 청자·옹기를 빚거나 전통 한지를 떠서 장터에 내다 팝니다.',
    outcomeMessage: '정교한 공예품이 높은 값을 받아 1,400,000원을 벌었습니다.',
    balanceDeltaKRW: 1400000,
    diligenceDelta: 3,
    craftDelta: 7,
    literacyDelta: 1,
    neighborBondDelta: 1,
    karmaDelta: 1,
    fatigueDelta: 9,
  },
  {
    id: 'cm-routine-peddler',
    icon: '🏮',
    title: '저잣거리 보부상·객주 장사',
    subtitle: '인심 +5 · 기예 +5 · 노고 +11',
    summary: '일산 오일장과 행주나루를 오가며 물자를 교역하고 상단 인맥을 넓힙니다.',
    outcomeMessage: '목 좋은 저잣거리 흥정이 성공해 1,800,000원의 매매 차익을 거뒀습니다.',
    balanceDeltaKRW: 1800000,
    diligenceDelta: 3,
    craftDelta: 5,
    literacyDelta: 1,
    neighborBondDelta: 5,
    karmaDelta: 0,
    fatigueDelta: 11,
  },
  {
    id: 'cm-routine-seodang',
    icon: '📜',
    title: '고양 향교·서당 글공부 (사서오경)',
    subtitle: '학식 +8 · 덕행 +3 · 노고 +7',
    summary: '훈장님께 논어·맹자와 대발해 역사를 배우며 과거시험과 입신양명을 준비합니다.',
    outcomeMessage: '경전 암송과 시문 수련으로 학식과 예법이 한층 깊어졌습니다 (-400,000원).',
    balanceDeltaKRW: -400000,
    diligenceDelta: 2,
    craftDelta: 0,
    literacyDelta: 8,
    neighborBondDelta: 1,
    karmaDelta: 3,
    fatigueDelta: 7,
  },
  {
    id: 'cm-routine-jumak-rest',
    icon: '🍲',
    title: '주막 따끈한 국밥 & 전통 찻집 휴식',
    subtitle: '노고 -24 · 인심 +4 · 덕행 +1',
    summary: '뜨끈한 장터 국밥과 쌍화차를 나누며 동네 벗들과 정담을 나누고 피로를 풉니다.',
    outcomeMessage: '고된 몸의 피로가 씻은 듯 사라지고 이웃들과 정이 돈독해졌습니다.',
    balanceDeltaKRW: -150000,
    diligenceDelta: 0,
    craftDelta: 0,
    literacyDelta: 0,
    neighborBondDelta: 4,
    karmaDelta: 1,
    fatigueDelta: -24,
  },
  {
    id: 'cm-routine-pumasi',
    icon: '🪔',
    title: '고을 두레 품앗이 & 원찰 등불 보시',
    subtitle: '덕행 +8 · 인심 +7 · 노고 +6',
    summary: '이웃집 초가지붕 잇기를 돕고 흥국사·보광사에 작은 등불을 공양해 음덕을 쌓습니다.',
    outcomeMessage: '고을 사람들이 칭송하며 하늘의 공덕과 음덕이 쌓였습니다.',
    balanceDeltaKRW: -300000,
    diligenceDelta: 2,
    craftDelta: 0,
    literacyDelta: 1,
    neighborBondDelta: 7,
    karmaDelta: 8,
    fatigueDelta: 6,
    grantsBuddhistMerit: 5,
  },
];

export const COMMONER_FOLK_EVENTS: CommonerFolkEvent[] = [
  {
    id: 'cm-evt-reservoir',
    category: '농상·절기',
    title: '봄 가뭄 대비 고을 저수지 두레 보수',
    description: '모내기를 앞두고 고을 저수지 둑이 허물어져 마을 어르신들이 장정들의 품앗이를 청했습니다.',
    speaker: '일산 밤가시골 이장 어르신',
    choices: [
      {
        id: 'reservoir-help',
        label: '소매 걷고 둑 보수 앞장서기',
        summary: '노고는 늘지만 이웃 인심과 덕행이 크게 오르고 마을 감사 사례금을 받습니다.',
        balanceDeltaKRW: 600000,
        diligenceDelta: 6,
        craftDelta: 2,
        literacyDelta: 0,
        neighborBondDelta: 11,
        karmaDelta: 8,
        fatigueDelta: 12,
        newsHeadline: '🌾 일산 고을 주민들, 두레 품앗이로 저수지 보수 완공',
      },
      {
        id: 'reservoir-fund',
        label: '자재비 50만 원 대신 기부하기',
        summary: '체력을 아끼면서 마을 덕망을 지킵니다.',
        balanceDeltaKRW: -500000,
        diligenceDelta: 1,
        craftDelta: 0,
        literacyDelta: 0,
        neighborBondDelta: 6,
        karmaDelta: 6,
        fatigueDelta: -2,
      },
    ],
  },
  {
    id: 'cm-evt-silk-caravan',
    category: '저잣거리·상업',
    title: '행주나루 비단·도자기 상단 공동 투자',
    description: '경강상단 행수가 나루터로 들어온 귀한 비단과 청자를 일산 저잣거리에 독점 납품할 동업자를 찾습니다.',
    speaker: '행주나루 객주 행수',
    choices: [
      {
        id: 'caravan-invest',
        label: '밑천 150만 원 출자 후 직접 판매 주도',
        summary: '성공적인 흥정으로 순수익(+280만 원)과 상업 기예가 크게 증가합니다.',
        balanceDeltaKRW: 1300000,
        diligenceDelta: 4,
        craftDelta: 8,
        literacyDelta: 2,
        neighborBondDelta: 4,
        karmaDelta: 0,
        fatigueDelta: 10,
      },
      {
        id: 'caravan-broker',
        label: '위험 없이 거래처 중개만 돕기',
        summary: '안전하게 수수료(+50만 원)와 인맥을 챙깁니다.',
        balanceDeltaKRW: 500000,
        diligenceDelta: 2,
        craftDelta: 3,
        literacyDelta: 1,
        neighborBondDelta: 5,
        karmaDelta: 1,
        fatigueDelta: 4,
      },
    ],
  },
  {
    id: 'cm-evt-village-festival',
    category: '서당·향약',
    title: '추석·단오 맞이 고을 씨름·농악 잔치',
    description: '고을 광장에 천하장사 씨름판과 풍물패가 열렸습니다. 고을 대표로 참여하거나 국밥을 대접할 수 있습니다.',
    speaker: '덕양 저잣거리 풍물패 상쇠',
    choices: [
      {
        id: 'festival-treat',
        label: '마을 어르신·아이들에게 떡과 식혜 대접 (60만 원)',
        summary: '피로가 풀리고 고을 인심과 덕행이 폭발적으로 높아집니다.',
        balanceDeltaKRW: -600000,
        diligenceDelta: 0,
        craftDelta: 0,
        literacyDelta: 1,
        neighborBondDelta: 12,
        karmaDelta: 9,
        fatigueDelta: -15,
      },
      {
        id: 'festival-wrestle',
        label: '씨름판 출전해 장사 황소 상금 노리기',
        summary: '열심히 겨뤄 상금(+110만 원)을 타지만 몸이 고단해집니다.',
        balanceDeltaKRW: 1100000,
        diligenceDelta: 5,
        craftDelta: 3,
        literacyDelta: 0,
        neighborBondDelta: 5,
        karmaDelta: 1,
        fatigueDelta: 11,
      },
    ],
  },
  {
    id: 'cm-evt-herb-doctor',
    category: '선행·보시',
    title: '산사 앞 쓰러진 나그네와 한의원 구호',
    description: '북한산·행주산성 길목에서 열병으로 쓰러진 나그네를 발견했습니다. 약재를 사서 살려야 합니다.',
    speaker: '고양 향토 한의원 의관',
    choices: [
      {
        id: 'herb-save',
        label: '귀한 산삼·탕약(80만 원) 지어 정성껏 간호',
        summary: '나그네가 훗날 은혜를 갚는 명망 있는 선비로 밝혀져 덕행이 크게 오릅니다.',
        balanceDeltaKRW: -800000,
        diligenceDelta: 2,
        craftDelta: 1,
        literacyDelta: 4,
        neighborBondDelta: 8,
        karmaDelta: 14,
        fatigueDelta: 5,
        newsHeadline: '🏮 고양 백성 선행 미담, 길 잃은 학자 구호로 고을 감동',
      },
      {
        id: 'herb-escort',
        label: '마을 의원에게 안전히 인계하고 물심 돕기',
        summary: '큰 지출 없이 선행을 베풉니다.',
        balanceDeltaKRW: -100000,
        diligenceDelta: 1,
        craftDelta: 0,
        literacyDelta: 1,
        neighborBondDelta: 4,
        karmaDelta: 6,
        fatigueDelta: 3,
      },
    ],
  },
  {
    id: 'cm-evt-scholar-tutor',
    category: '서당·향약',
    title: '서당 훈장님의 특별 시문 강론',
    description: '저녁 등불 아래 훈장님이 향약 예법과 실학 경세론을 무료로 전수해 주겠다고 부르셨습니다.',
    speaker: '일산 향교 훈장',
    choices: [
      {
        id: 'scholar-night',
        label: '밤늦도록 필사하며 정독하기',
        summary: '학식과 덕행이 크게 오르며 과거시험 준비가 한층 탄탄해집니다.',
        balanceDeltaKRW: 0,
        diligenceDelta: 4,
        craftDelta: 0,
        literacyDelta: 11,
        neighborBondDelta: 2,
        karmaDelta: 4,
        fatigueDelta: 9,
      },
      {
        id: 'scholar-tea',
        label: '차 한 잔 올리며 핵심 가르침만 청해 듣기',
        summary: '무리하지 않고 균형 있게 식견을 넓힙니다.',
        balanceDeltaKRW: -150000,
        diligenceDelta: 1,
        craftDelta: 0,
        literacyDelta: 6,
        neighborBondDelta: 3,
        karmaDelta: 3,
        fatigueDelta: -4,
      },
    ],
  },
];

export const COMMONER_EXAM_QUESTIONS: CommonerExamQuestion[] = [
  {
    id: 'exam-q1',
    levelLabel: '소과(생원시)',
    prompt: '동양 전통에서 사계절이 바뀌는 24절기 중, 밤과 낮의 길이가 같아지고 봄 농사가 본격적으로 시작되는 절기는?',
    options: ['입동(立冬)', '춘분(春分)', '하지(夏至)', '대한(大寒)'],
    correctIndex: 1,
    explanation: '춘분은 낮과 밤의 길이가 같아지고 만물이 소생해 밭갈이와 씨뿌리기를 본격화하는 봄 절기입니다.',
    rewardKRW: 2500000,
  },
  {
    id: 'exam-q2',
    levelLabel: '소과(생원시)',
    prompt: '조선·대발해 향촌 사회에서 이웃 간에 어려운 일(농사·혼상제·재해)을 서로 돕던 자치 규약을 무엇이라 하는가?',
    options: ['향약(鄕約)', '금난전권', '대동법', '균역법'],
    correctIndex: 0,
    explanation: '향약은 덕업상권·과실상규·예속상교·환난상휼을 바탕으로 마을 공동체를 이끈 대표적 향촌 자치 규약입니다.',
    rewardKRW: 2500000,
  },
  {
    id: 'exam-q3',
    levelLabel: '대과(문과 급제)',
    prompt: '대발해제국의 역사를 이은 본래 고대 발해(渤海)를 건국하여 "해동성국"의 기틀을 세운 시조 대조영의 연호 또는 시호는?',
    options: ['고왕(高王)', '광개토대왕', '태조 왕건', '무열왕'],
    correctIndex: 0,
    explanation: '698년 동모산에서 발해를 건국한 대조영은 훗날 고왕(高王)으로 추존되어 동북아 강국 발해의 기틀을 열었습니다.',
    rewardKRW: 4000000,
  },
  {
    id: 'exam-q4',
    levelLabel: '대과(문과 급제)',
    prompt: '논어(論語)에서 "배운 것을 때때로 익히면 또한 기쁘지 아니한가"를 뜻하는 사자성어·구절은?',
    options: ['유비무환(有備無患)', '학이시습(學而時習)', '사필귀정(事必歸正)', '새옹지마(塞翁之馬)'],
    correctIndex: 1,
    explanation: '논어 학이편 첫 구절인 학이시습지 불역열호(學而時習之 不亦說乎)에서 유래했습니다.',
    rewardKRW: 4000000,
  },
];

const EASTERN_SOLAR_TERMS = [
  '입춘·춘분(봄)',
  '입하·하지(여름)',
  '입추·추분(가을)',
  '입동·동지(겨울)',
];

export function formatCommonerSolarTermLabel(seasonIndex: number): string {
  const safe = Math.max(1, Math.floor(seasonIndex || 1));
  const year = Math.floor((safe - 1) / 4) + 1;
  const term = EASTERN_SOLAR_TERMS[(safe - 1) % 4];
  return `제${year}년 ${term}`;
}

export function createDefaultCommonerProfile(user: User): CommonerLifeProfile {
  const nowIso = new Date().toISOString();
  const isStarter = user.id === 'user-citizen-1' || user.id === 'user-citizen-2';

  return {
    userId: user.id,
    commonerTier: isStarter ? '정착 양민(호적 등재)' : '유랑민(초야 백성)',
    hometownName: user.id.includes('3') || user.id.includes('5') ? '덕양 행주마을' : '일산 밤가시골',
    familyCrestEmoji: '🌾',
    age: 20,
    seasonIndex: 1,
    stats: {
      diligence: isStarter ? 38 : 26,
      craft: isStarter ? 34 : 24,
      literacy: isStarter ? 28 : 20,
      neighborBond: isStarter ? 36 : 25,
      karma: isStarter ? 30 : 22,
      fatigue: 12,
    },
    holdings: isStarter ? [{ ...COMMONER_TRADE_CATALOG[0], level: 1 }] : [],
    workDaysCompleted: isStarter ? 2 : 0,
    totalEarnedKRW: isStarter ? 1800000 : 0,
    passedExamCount: 0,
    lifeLogs: [
      {
        id: createUniqueId('clog-init'),
        seasonLabel: '제1년 입춘·춘분(봄)',
        category: '신분·과거',
        title: '🌾 대발해제국 고을 호적 입적',
        summary: '따스한 봄바람과 함께 정직한 땀과 덕행으로 입신양명을 꿈꾸며 일상을 시작했습니다.',
        timestamp: nowIso,
      },
    ],
    updatedAt: nowIso,
  };
}

function buildInitialCommonerProfiles(userList: User[]): Record<string, CommonerLifeProfile> {
  const map: Record<string, CommonerLifeProfile> = {};
  for (const u of userList) {
    map[u.id] = createDefaultCommonerProfile(u);
  }
  return map;
}

export interface EmperorPrestigeMeta {
  rank: EmperorPrestigeRank;
  treasuryDividendKRW: number;
  minAuthority: number;
  minStatecraft: number;
  minProsperity: number;
  minMilitary: number;
  minHarmony: number;
  perkSummary: string;
}

export const EMPEROR_PRESTIGE_LADDER: EmperorPrestigeMeta[] = [
  {
    rank: '신규 등극 천자',
    treasuryDividendKRW: 50000000,
    minAuthority: 0,
    minStatecraft: 0,
    minProsperity: 0,
    minMilitary: 0,
    minHarmony: 0,
    perkSummary: '행주궁 어전 등극 · 국고 세입 결산 5,000만 원 기반',
  },
  {
    rank: '치세의 명군',
    treasuryDividendKRW: 120000000,
    minAuthority: 72,
    minStatecraft: 70,
    minProsperity: 68,
    minMilitary: 65,
    minHarmony: 68,
    perkSummary: '삼부 육조 정무 안정 · 일산-세종 교통 대역사 개방',
  },
  {
    rank: '태평성대 성군',
    treasuryDividendKRW: 240000000,
    minAuthority: 84,
    minStatecraft: 82,
    minProsperity: 80,
    minMilitary: 78,
    minHarmony: 80,
    perkSummary: '백성 칭송과 국부 융성 · 대발해 국경 관세·성균관 개방',
  },
  {
    rank: '천하제일 대황제',
    treasuryDividendKRW: 500000000,
    minAuthority: 92,
    minStatecraft: 90,
    minProsperity: 88,
    minMilitary: 88,
    minHarmony: 88,
    perkSummary: '해동성국 천년 영광 달성 · 모든 국책 대역사 및 전 시민 은사 전권',
  },
];

export const EMPEROR_PROJECT_CATALOG: EmperorProject[] = [
  {
    id: 'emp-proj-grand-hall',
    name: '행주산성 황궁 대정전 · 어전 중건',
    region: '덕양구 행주궁',
    description: '한강 하류를 내려다보는 대발해제국 정전과 일월오봉도 어좌를 천년 도읍 위용에 맞게 중건합니다.',
    level: 1,
    baseTreasuryIncomeKRW: 25000000,
    upgradeCostKRW: 0,
    requiredRank: '신규 등극 천자',
    nationalBenefit: '황권·조정 화합 상승 및 연호 결산 국고 세입 증가',
  },
  {
    id: 'emp-proj-mobility-axis',
    name: '일산-세종 황실 초고속 모빌리티 대동맥',
    region: '수도 일산구',
    description: '수도 일산에서 대한민국 세종까지 친환경 전기차와 우등 시외버스가 쾌속으로 달리는 황실 대로를 구축합니다.',
    level: 1,
    baseTreasuryIncomeKRW: 45000000,
    upgradeCostKRW: 0,
    requiredRank: '치세의 명군',
    nationalBenefit: '상업·모빌리티 민생 국부 대폭 상승',
  },
  {
    id: 'emp-proj-guard-corps',
    name: '덕양 대발해 호국 친위·기갑 사단',
    region: '덕양구 행주궁',
    description: '자유로와 서부 접경을 철통같이 수호하는 제국 최정예 친위군단과 첨단 방어 관제소입니다.',
    level: 1,
    baseTreasuryIncomeKRW: 35000000,
    upgradeCostKRW: 0,
    requiredRank: '치세의 명군',
    nationalBenefit: '국방력 및 국경 치안 안정 극대화',
  },
  {
    id: 'emp-proj-grand-canal-customs',
    name: '경강·자유로 황실 대운하 관세청',
    region: '국경·전국',
    description: '발해제국과 대한민국 간 국제 물류와 경강상단의 교역 관세를 통괄하는 핵심 재무 거점입니다.',
    level: 1,
    baseTreasuryIncomeKRW: 70000000,
    upgradeCostKRW: 0,
    requiredRank: '태평성대 성군',
    nationalBenefit: '제국 국고 세수 및 외교 통상 영향력 증대',
  },
  {
    id: 'emp-proj-academy',
    name: '대발해 성균관 · 왕립 미래과학원',
    region: '수도 일산구',
    description: '전통 유학 인재와 미래형 SDV 공학 인재를 함께 양성하는 제국 최고 학부입니다.',
    level: 1,
    baseTreasuryIncomeKRW: 90000000,
    upgradeCostKRW: 0,
    requiredRank: '천하제일 대황제',
    nationalBenefit: '경세 통치력 및 백성 과거 급제·인재 배출 극대화',
  },
];

export interface EmperorImperialRoutine {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  summary: string;
  outcomeMessage: string;
  citizenGrantKRW?: number;
  treasuryDeltaKRW: number;
  authorityDelta: number;
  statecraftDelta: number;
  prosperityDelta: number;
  militaryDelta: number;
  harmonyDelta: number;
  strainDelta: number;
  grantsBuddhistMerit?: number;
  newsHeadline?: string;
}

export const EMPEROR_IMPERIAL_ROUTINES: EmperorImperialRoutine[] = [
  {
    id: 'emp-rt-morning-court',
    icon: '📜',
    title: '새벽 경연 및 어전 국정 회의 주재',
    subtitle: '통치 +6 · 황권 +4 · 화합 +3 · 노고 +9',
    summary: '좌우 정승과 육조 판서들의 상소를 친히 결재하고 국가 대계를 세웁니다.',
    outcomeMessage: '어전 회의에서 주요 국정을 명쾌히 결단하여 통치력과 황권이 올랐습니다.',
    treasuryDeltaKRW: 12000000,
    authorityDelta: 4,
    statecraftDelta: 6,
    prosperityDelta: 2,
    militaryDelta: 1,
    harmonyDelta: 3,
    strainDelta: 9,
  },
  {
    id: 'emp-rt-hidden-inspection',
    icon: '🏮',
    title: '일산·덕양 암행 순찰 및 민생 위문',
    subtitle: '민생 +8 · 화합 +4 · 통치 +3 · 노고 +7',
    summary: '신분을 감추고 저잣거리와 민가를 시찰해 백성들의 실제 고충을 듣습니다.',
    outcomeMessage: '고양시 백성들의 생생한 목소리를 듣고 민정 기강을 바로잡았습니다.',
    treasuryDeltaKRW: 0,
    authorityDelta: 2,
    statecraftDelta: 3,
    prosperityDelta: 8,
    militaryDelta: 0,
    harmonyDelta: 4,
    strainDelta: 7,
    newsHeadline: '🏮 황제 폐하 일산·덕양 저잣거리 깜짝 민생 시찰, 시민들 감격',
  },
  {
    id: 'emp-rt-military-review',
    icon: '⚔️',
    title: '자유로 국경 수비대 친림 대사열',
    subtitle: '국방 +9 · 황권 +6 · 노고 +10',
    summary: '행주산성과 자유로 검문소의 호국 장병들을 친히 사열하고 격려합니다.',
    outcomeMessage: '제국 친위군과 국경 수비대의 사기가 하늘을 찌르고 황권이 굳건해졌습니다.',
    treasuryDeltaKRW: 0,
    authorityDelta: 6,
    statecraftDelta: 1,
    prosperityDelta: 0,
    militaryDelta: 9,
    harmonyDelta: 2,
    strainDelta: 10,
  },
  {
    id: 'emp-rt-royal-bounty',
    icon: '🪙',
    title: '천자 대사면 및 전 시민 은사금 하사',
    subtitle: '전 시민 +100만 원 · 민생 +10 · 화합 +6 · 황권 +4',
    summary: '무한 국고를 열어 대발해제국의 평민·황족 모두에게 은사금을 골고루 내립니다.',
    outcomeMessage: '대발해제국 모든 시민에게 100만 원의 황실 은사금이 지급되었습니다!',
    citizenGrantKRW: 1000000,
    treasuryDeltaKRW: 0,
    authorityDelta: 4,
    statecraftDelta: 2,
    prosperityDelta: 10,
    militaryDelta: 0,
    harmonyDelta: 6,
    strainDelta: 4,
    newsHeadline: '👑 [황제 칙령] 천자 대은사 선포, 전 시민 100만 원 특사 하사금 지급',
  },
  {
    id: 'emp-rt-temple-zen',
    icon: '🍵',
    title: '행주궁 정원 정관 다도 · 호국 불공 명상',
    subtitle: '노고 -25 · 화합 +5 · 황권 +2 · 공덕 +10',
    summary: '정사의 무게를 잠시 내려놓고 흥국사 고승과 차담을 나누며 옥체를 돌봅니다.',
    outcomeMessage: '마음이 맑아지며 옥체 노고가 크게 풀렸고 호국 불공 공덕이 쌓였습니다.',
    treasuryDeltaKRW: 0,
    authorityDelta: 2,
    statecraftDelta: 2,
    prosperityDelta: 1,
    militaryDelta: 0,
    harmonyDelta: 5,
    strainDelta: -25,
    grantsBuddhistMerit: 10,
  },
  {
    id: 'emp-rt-diplomatic-summit',
    icon: '🌏',
    title: '대한민국 정상회담 · 국빈 만찬 주재',
    subtitle: '통치 +5 · 민생 +5 · 국고 세입 +3,000만 원 · 노고 +8',
    summary: '대한민국 특사단을 행주궁으로 맞이해 통상·모빌리티·문화 교류 협약을 맺습니다.',
    outcomeMessage: '한-발해 우호 통상 협약으로 국고 세입이 늘고 국제 위상이 높아졌습니다.',
    treasuryDeltaKRW: 30000000,
    authorityDelta: 4,
    statecraftDelta: 5,
    prosperityDelta: 5,
    militaryDelta: 2,
    harmonyDelta: 3,
    strainDelta: 8,
    newsHeadline: '🌏 대발해 황제-대한민국 특사단 국빈 만찬 성료, 경제 교역 확대',
  },
];

export const EMPEROR_STATE_EVENTS: EmperorStateEvent[] = [
  {
    id: 'emp-evt-tax-relief',
    category: '민생·진휼',
    title: '일산·덕양 상인 및 농민들의 절기 세금 경감 상소',
    description: '이상 기후로 수확과 장사가 다소 주춤하자 백성 대표들이 임시 감세와 진휼 하사금을 청원했습니다.',
    ministerName: '호조판서 · 민정대신',
    choices: [
      {
        id: 'evt-grant-citizens',
        label: '국고 진휼금 전 시민 150만 원 즉시 하사',
        summary: '백성 민생과 조정 화합이 크게 치솟고 제국 뉴스에 성덕이 실립니다.',
        citizenGrantKRW: 1500000,
        authorityDelta: 5,
        statecraftDelta: 3,
        prosperityDelta: 12,
        militaryDelta: 0,
        harmonyDelta: 8,
        strainDelta: 4,
        newsHeadline: '🌾 황제 폐하, 백성 위해 전 시민 150만 원 진휼 은사금 전격 하사',
      },
      {
        id: 'evt-targeted-reform',
        label: '장인·농민 대상 저리 대여 및 세법 정비',
        summary: '합리적인 제도 개편으로 통치력과 국부 균형을 다집니다.',
        citizenGrantKRW: 300000,
        authorityDelta: 3,
        statecraftDelta: 8,
        prosperityDelta: 6,
        militaryDelta: 0,
        harmonyDelta: 4,
        strainDelta: 6,
      },
    ],
  },
  {
    id: 'emp-evt-border-envoy',
    category: '국방·외교',
    title: '자유로 국경 관문 무역 특사단 통관 협상',
    description: '국경 교역 물량이 급증하면서 관세 우대와 친위군 경비 강화를 두고 조정 내 의견이 갈렸습니다.',
    ministerName: '병조판서 · 외무대신',
    choices: [
      {
        id: 'evt-border-power',
        label: '친위군 경비 증강 및 당당한 자주 관세 선포',
        summary: '황권과 국방력이 크게 상승하고 대외 위엄을 세웁니다.',
        citizenGrantKRW: 0,
        authorityDelta: 9,
        statecraftDelta: 4,
        prosperityDelta: 2,
        militaryDelta: 10,
        harmonyDelta: 2,
        strainDelta: 8,
        newsHeadline: '🛡️ 황제, 자유로 국경 황실 친위 경비 강화 및 자주 관세 칙령 발포',
      },
      {
        id: 'evt-border-trade',
        label: '상호 호혜 통관 개방으로 양국 교역 대확대',
        summary: '민생 국부와 경세 통치력이 크게 성장합니다.',
        citizenGrantKRW: 500000,
        authorityDelta: 3,
        statecraftDelta: 7,
        prosperityDelta: 10,
        militaryDelta: 2,
        harmonyDelta: 5,
        strainDelta: 5,
      },
    ],
  },
  {
    id: 'emp-evt-royal-clan-council',
    category: '황실·과거',
    title: '종친회 황족 작위 서훈 및 성균관 특별 대과 청원',
    description: '예조에서 공덕이 높은 평민 인재를 발굴해 과거로 등용하고 황족 예우를 재정비하자고 아뢰었습니다.',
    ministerName: '예조판서 · 종친회 원로',
    choices: [
      {
        id: 'evt-merit-exam',
        label: '특별 과거시험 어전 친림 및 인재 대발탁',
        summary: '통치력과 조정 화합, 민생 희망이 두루 상승합니다.',
        citizenGrantKRW: 500000,
        authorityDelta: 5,
        statecraftDelta: 9,
        prosperityDelta: 6,
        militaryDelta: 2,
        harmonyDelta: 8,
        strainDelta: 7,
        newsHeadline: '🎓 황제 어전 친림 특별 과거시험 개최, 성균관·평민 인재 대거 등용',
      },
      {
        id: 'evt-clan-discipline',
        label: '종친 기강 확립 및 왕실 의전 품격 강화',
        summary: '황실 권위와 내부 결속을 단단히 다집니다.',
        citizenGrantKRW: 0,
        authorityDelta: 8,
        statecraftDelta: 4,
        prosperityDelta: 1,
        militaryDelta: 4,
        harmonyDelta: 7,
        strainDelta: 4,
      },
    ],
  },
  {
    id: 'emp-evt-mobility-expo',
    category: '국정·조세',
    title: '국산 SDV·전기 모빌리티 황실 특허 보급 사업',
    description: '공조에서 EM오토·현대·기아 등 제국 내 첨단 차량 보급을 위한 도로·충전소 대확충안을 보고했습니다.',
    ministerName: '공조판서 · 상무대신',
    choices: [
      {
        id: 'evt-ev-subsidy',
        label: '전 국민 모빌리티 장려금 80만 원 하사 및 도로 확충',
        summary: '민생과 경세, 황실 위신이 동시에 오릅니다.',
        citizenGrantKRW: 800000,
        authorityDelta: 5,
        statecraftDelta: 6,
        prosperityDelta: 10,
        militaryDelta: 2,
        harmonyDelta: 5,
        strainDelta: 5,
        newsHeadline: '🚘 황제 칙령, 대발해 스마트 모빌리티 장려금 전격 지급',
      },
      {
        id: 'evt-infra-focus',
        label: '고양시 초급속 인프라와 국방 수송망 집중 투자',
        summary: '국방과 국가 기반 통치력이 견고해집니다.',
        citizenGrantKRW: 0,
        authorityDelta: 4,
        statecraftDelta: 7,
        prosperityDelta: 4,
        militaryDelta: 7,
        harmonyDelta: 3,
        strainDelta: 6,
      },
    ],
  },
];

export interface EmperorTimeSlotMeta {
  id: EmperorTimeSlot;
  clockRange: string;
  palaceHall: string;
  summary: string;
}

export const EMPEROR_TIME_SLOTS: EmperorTimeSlotMeta[] = [
  {
    id: '묘시·새벽조회',
    clockRange: '05:30 - 08:30',
    palaceHall: '행주궁 대정전',
    summary: '백관들의 새벽 인사를 받고 전일 상소·조세 보고를 청취하는 시간입니다.',
  },
  {
    id: '진사시·어전집무',
    clockRange: '09:00 - 11:30',
    palaceHall: '승정원 어전 집무실',
    summary: '6조 판서들이 올린 기안 서류를 심사하고 옥새로 윤허·반려를 내립니다.',
  },
  {
    id: '오시·수라휴식',
    clockRange: '12:00 - 14:00',
    palaceHall: '수라간 · 정원 다실',
    summary: '어수라상을 들고 잠시 옥체의 긴장을 풀며 오후 정사를 준비합니다.',
  },
  {
    id: '신시·어명순행',
    clockRange: '14:30 - 17:30',
    palaceHall: '고양수도 일산 · 덕양 일원',
    summary: '황실 어가 또는 친위 차량을 타고 국책 현장과 백성의 삶을 직접 시찰합니다.',
  },
  {
    id: '유시·국빈접견',
    clockRange: '18:00 - 20:30',
    palaceHall: '경회루 · 영빈관',
    summary: '종친과 외교 사절, 모빌리티·산업계 공신들을 접견하고 국빈 만찬을 주재합니다.',
  },
  {
    id: '해시·침전휴식',
    clockRange: '21:00 - 23:30',
    palaceHall: '강녕전 · 장서각',
    summary: '중전·황태자와 담소하거나 장서각 독서·흥국사 명상 후 침전에서 기력을 회복합니다.',
  },
];

export interface EmperorMealOption {
  id: string;
  name: string;
  description: string;
  vitalityGain: number;
  strainDelta: number;
  serenityDelta: number;
  harmonyDelta: number;
  buddhistMerit?: number;
}

export const EMPEROR_IMPERIAL_MEALS: EmperorMealOption[] = [
  {
    id: 'meal-surasang',
    name: '궁중 12첩 수라상',
    description: '일산·행주 특산 한우와 제철 나물, 맑은 탕으로 차린 정통 황실 수라상입니다.',
    vitalityGain: 18,
    strainDelta: -8,
    serenityDelta: 6,
    harmonyDelta: 2,
  },
  {
    id: 'meal-abalone-congee',
    name: '용봉 인삼 전복 보양죽',
    description: '집무로 지친 성상의 기력을 빠르게 보충하는 따뜻한 궁중 보양 어선입니다.',
    vitalityGain: 26,
    strainDelta: -12,
    serenityDelta: 5,
    harmonyDelta: 1,
  },
  {
    id: 'meal-temple-veg',
    name: '흥국사 호국 사찰 소식 공양',
    description: '육식을 피하고 정갈한 산채와 연잎밥으로 심신을 맑히는 발해 호국 공양상입니다.',
    vitalityGain: 14,
    strainDelta: -10,
    serenityDelta: 12,
    harmonyDelta: 3,
    buddhistMerit: 8,
  },
  {
    id: 'meal-banquet',
    name: '한-발해 국빈 어전 다과상',
    description: '황후·황태자와 함께 나누는 궁중 약과·수정과·제철 과실 다과상입니다.',
    vitalityGain: 15,
    strainDelta: -6,
    serenityDelta: 9,
    harmonyDelta: 5,
  },
];

export interface EmperorTourDestination {
  id: string;
  name: string;
  district: string;
  focusText: string;
  prosperityDelta: number;
  militaryDelta: number;
  authorityDelta: number;
  harmonyDelta: number;
  buddhistMerit?: number;
}

export const EMPEROR_TOUR_DESTINATIONS: EmperorTourDestination[] = [
  {
    id: 'tour-ilsan-lake',
    name: '수도 일산 호수공원 · 라페스타 민정 시찰',
    district: '수도 일산구',
    focusText: '수도 상권과 시민 생활 현장을 둘러보며 민생 체감 경기를 살핍니다.',
    prosperityDelta: 6,
    militaryDelta: 0,
    authorityDelta: 3,
    harmonyDelta: 4,
  },
  {
    id: 'tour-haengju-fort',
    name: '덕양 행주산성 친위 사열 · 자유로 관문',
    district: '덕양구 행주궁',
    focusText: '서부 국경 검문소와 호국 친위군 방어 태세를 직접 점검합니다.',
    prosperityDelta: 1,
    militaryDelta: 7,
    authorityDelta: 5,
    harmonyDelta: 1,
  },
  {
    id: 'tour-heungguksa',
    name: '한산 흥국사 호국 대참배 · 범종 타종',
    district: '덕양구 지축',
    focusText: '국태민안을 기원하며 호국 대찰 흥국사에서 예불과 불공을 올립니다.',
    prosperityDelta: 2,
    militaryDelta: 1,
    authorityDelta: 3,
    harmonyDelta: 6,
    buddhistMerit: 12,
  },
  {
    id: 'tour-mobility-hub',
    name: '고양 모빌리티 전시장 · 시외버스 터미널',
    district: '수도 일산구',
    focusText: '제국 교통망과 SDV·전기차 보급 현황을 시찰하고 운수 종사자를 격려합니다.',
    prosperityDelta: 5,
    militaryDelta: 1,
    authorityDelta: 2,
    harmonyDelta: 4,
  },
];

export interface EmperorPalaceActivityMeta {
  id: string;
  title: string;
  palaceHall: string;
  summary: string;
  vitalityDelta: number;
  serenityDelta: number;
  strainDelta: number;
  authorityDelta: number;
  statecraftDelta: number;
  harmonyDelta: number;
  buddhistMerit?: number;
  resetsToNextDay?: boolean;
}

export const EMPEROR_PALACE_LIFE_ACTIONS: EmperorPalaceActivityMeta[] = [
  {
    id: 'life-inner-tea',
    title: '중전·황태자와 내전 정원 차담',
    palaceHall: '중궁전 · 후원 정자',
    summary: '중전 황후와 황태자의 근황을 듣고 화목한 황실 가풍을 다집니다.',
    vitalityDelta: 8,
    serenityDelta: 10,
    strainDelta: -10,
    authorityDelta: 1,
    statecraftDelta: 1,
    harmonyDelta: 6,
  },
  {
    id: 'life-library-study',
    title: '장서각 경서·제왕학 야간 독서',
    palaceHall: '행주궁 장서각',
    summary: '고금의 치세 기록과 현대 경제·모빌리티 보고서를 대조하며 경륜을 넓힙니다.',
    vitalityDelta: -6,
    serenityDelta: 6,
    strainDelta: 3,
    authorityDelta: 2,
    statecraftDelta: 6,
    harmonyDelta: 1,
  },
  {
    id: 'life-temple-meditation',
    title: '궁내 불당 정진 · 목탁 좌선',
    palaceHall: '내불당',
    summary: '고요한 목탁 소리에 호흡을 맞추며 번뇌를 비우고 호국 공덕을 쌓습니다.',
    vitalityDelta: 10,
    serenityDelta: 16,
    strainDelta: -14,
    authorityDelta: 2,
    statecraftDelta: 2,
    harmonyDelta: 5,
    buddhistMerit: 10,
  },
  {
    id: 'life-imperial-sleep',
    title: '강녕전 침전 숙면 (하루 일과 마감)',
    palaceHall: '강녕전 침전',
    summary: '하루의 집무를 마치고 깊은 숙면을 취해 다음 날 새벽 묘시를 맑은 기력으로 맞습니다.',
    vitalityDelta: 45,
    serenityDelta: 15,
    strainDelta: -32,
    authorityDelta: 1,
    statecraftDelta: 0,
    harmonyDelta: 2,
    resetsToNextDay: true,
  },
];

export const EMPEROR_APPROVAL_DOCUMENTS: EmperorApprovalDocument[] = [
  {
    id: 'doc-tax-rebate',
    docNumber: '호조-2026-011',
    ministry: '호조',
    drafterName: '호조판서 서정훈',
    title: '일산·덕양 소상공인 절기 활력 장려금 집행안',
    summary: '최근 상권 활성화를 위해 전 시민과 상인에게 황실 국고에서 균등 지원금을 지급하고 세제 혜택을 안내하는 안건입니다.',
    urgency: '민생 청원',
    treasuryImpactKRW: 0,
    citizenGrantKRW: 600000,
    approveLabel: '어필 윤허 (60만 원 하사)',
    approveSummary: '전 시민 +60만 원 지급, 민생·화합 대폭 상승',
    rejectLabel: '유보·반려 (재정 비축)',
    rejectSummary: '국고 +2,000만 원 유보 확보, 황권 소폭 상승·민생 소폭 하락',
    reviseLabel: '선별 감면 수정 지시',
    reviseSummary: '전 시민 +20만 원 지급, 경세 통치력 +5 상승',
    approveDeltas: { authority: 3, statecraft: 2, prosperity: 8, military: 0, harmony: 6, strain: 4, vitality: -4 },
    rejectDeltas: { authority: 2, statecraft: 3, prosperity: -3, military: 0, harmony: -2, strain: 3, vitality: -2 },
    reviseDeltas: { authority: 2, statecraft: 5, prosperity: 4, military: 0, harmony: 3, strain: 5, vitality: -3 },
    newsHeadlineOnApprove: '📜 [어전 결재] 호조 기안 일산·덕양 민생 활력 장려금(60만 원) 윤허 발효',
  },
  {
    id: 'doc-ev-corridor',
    docNumber: '공조-2026-024',
    ministry: '공조',
    drafterName: '공조판서 강민재',
    title: '자유로·일산 초급속 충전망 및 친환경 버스 보조안',
    summary: '국산 SDV 및 전기 시외버스 운행 편의를 높이기 위해 관내 충전 인프라와 운수 정비를 확충하는 안건입니다.',
    urgency: '정기 상신',
    treasuryImpactKRW: 18000000,
    citizenGrantKRW: 0,
    approveLabel: '어필 윤허 (인프라 확충)',
    approveSummary: '국고 통행·산업 세수 +1,800만 원, 민생 +6 · 통치 +4',
    rejectLabel: '예산 재검토 반려',
    rejectSummary: '노고 부담 최소화, 현행 유지',
    reviseLabel: '민관 합동 투자 수정 지시',
    reviseSummary: '국고 세입 +1,000만 원, 통치 +6 · 화합 +3',
    approveDeltas: { authority: 2, statecraft: 4, prosperity: 6, military: 1, harmony: 3, strain: 5, vitality: -4 },
    rejectDeltas: { authority: 1, statecraft: 1, prosperity: -1, military: 0, harmony: -1, strain: 2, vitality: -1 },
    reviseDeltas: { authority: 2, statecraft: 6, prosperity: 4, military: 1, harmony: 3, strain: 5, vitality: -3 },
    newsHeadlineOnApprove: '⚡ [어전 결재] 공조 자유로·일산 초급속 충전망 대확충 계획 재가',
  },
  {
    id: 'doc-border-patrol',
    docNumber: '병조-2026-009',
    ministry: '병조',
    drafterName: '병조판서 최무영',
    title: '행주산성 친위사단 야간 방공·국경 관제 현대화',
    summary: '자유로 국경 검문소와 한강 하구 방어선을 첨단 레이더·기갑 순찰 체계로 보강하는 국방 안건입니다.',
    urgency: '긴급 어명',
    treasuryImpactKRW: -8000000,
    citizenGrantKRW: 0,
    approveLabel: '어필 윤허 (전면 현대화)',
    approveSummary: '국방 +8 · 황권 +5 상승 (설비 예산 800만 원 집행)',
    rejectLabel: '현 경계 태세 유지 반려',
    rejectSummary: '예산 절감, 국방 -2',
    reviseLabel: '단계별 합동 훈련 수정 지시',
    reviseSummary: '국방 +5 · 통치 +4 · 노고 부담 완화',
    approveDeltas: { authority: 5, statecraft: 2, prosperity: 0, military: 8, harmony: 2, strain: 6, vitality: -5 },
    rejectDeltas: { authority: -1, statecraft: 1, prosperity: 1, military: -2, harmony: 0, strain: 2, vitality: -1 },
    reviseDeltas: { authority: 3, statecraft: 4, prosperity: 1, military: 5, harmony: 2, strain: 4, vitality: -3 },
    newsHeadlineOnApprove: '🛡️ [어전 결재] 병조 행주산성 친위·국경 관제 현대화 어명 하달',
  },
  {
    id: 'doc-royal-academy',
    docNumber: '예조-2026-031',
    ministry: '예조',
    drafterName: '예조판서 윤서연',
    title: '성균관 추계 대과 특별 장학 및 흥국사 호국대재',
    summary: '평민 인재 등용을 위한 과거시험 상금을 확충하고, 국가 안녕을 비는 흥국사 호국대재를 봉행합니다.',
    urgency: '정기 상신',
    treasuryImpactKRW: 5000000,
    citizenGrantKRW: 300000,
    approveLabel: '어필 윤허 (인재 등용·대재)',
    approveSummary: '전 시민 +30만 원 격려금, 화합 +7 · 통치 +5',
    rejectLabel: '일정 연기 반려',
    rejectSummary: '의전 비용 절약, 화합 소폭 하락',
    reviseLabel: '지방 향교 동시 개방 지시',
    reviseSummary: '통치 +6 · 화합 +5 · 민생 +3',
    approveDeltas: { authority: 3, statecraft: 5, prosperity: 4, military: 0, harmony: 7, strain: 4, vitality: -3 },
    rejectDeltas: { authority: 1, statecraft: 0, prosperity: 0, military: 0, harmony: -3, strain: 2, vitality: -1 },
    reviseDeltas: { authority: 2, statecraft: 6, prosperity: 3, military: 0, harmony: 5, strain: 4, vitality: -3 },
    newsHeadlineOnApprove: '🎓 [어전 결재] 성균관 특별 장학 및 흥국사 호국대재 어명 윤허',
  },
  {
    id: 'doc-market-fairness',
    docNumber: '형조-2026-017',
    ministry: '형조',
    drafterName: '형조판서 박도현',
    title: '중고차·부동산 P2P 거래 투명성 감찰 및 허위매물 근절안',
    summary: '일산·덕양 부동산 및 유저 중고차 시장에서 허위 시세와 폭리를 단속해 공정한 상거래 질서를 세웁니다.',
    urgency: '긴급 어명',
    treasuryImpactKRW: 15000000,
    citizenGrantKRW: 0,
    approveLabel: '어필 윤허 (엄정 감찰)',
    approveSummary: '과징금 세입 +1,500만 원, 황권 +4 · 민생 +5 · 통치 +4',
    rejectLabel: '자율 정화 권고 반려',
    rejectSummary: '시장 자율 존중, 화합 +1',
    reviseLabel: '거래 인증제 도입 수정 지시',
    reviseSummary: '국고 +800만 원, 통치 +6 · 민생 +4',
    approveDeltas: { authority: 4, statecraft: 4, prosperity: 5, military: 1, harmony: 2, strain: 5, vitality: -4 },
    rejectDeltas: { authority: -1, statecraft: 0, prosperity: -2, military: 0, harmony: 1, strain: 2, vitality: -1 },
    reviseDeltas: { authority: 2, statecraft: 6, prosperity: 4, military: 0, harmony: 4, strain: 4, vitality: -3 },
    newsHeadlineOnApprove: '⚖️ [어전 결재] 형조, 고양 부동산·중고차 시장 공정거래 감찰 칙령 발동',
  },
  {
    id: 'doc-merit-promotion',
    docNumber: '이조-2026-042',
    ministry: '이조',
    drafterName: '이조판서 한세진',
    title: '모범 공직자 및 지역 공로 시민 훈장 서훈 인사안',
    summary: '고양시 발전과 세수 납부, 시외버스 운행에 기여한 모범 인사들을 표창하고 인재를 천거합니다.',
    urgency: '정기 상신',
    treasuryImpactKRW: 10000000,
    citizenGrantKRW: 250000,
    approveLabel: '어필 윤허 (서훈 및 격려금)',
    approveSummary: '전 시민 +25만 원 경축금, 화합 +6 · 황권 +4',
    rejectLabel: '공적 재심사 반려',
    rejectSummary: '엄격한 인사 기준 천명, 황권 +2',
    reviseLabel: '현장 실무자 우선 포상 지시',
    reviseSummary: '민생 +5 · 화합 +5 · 통치 +4',
    approveDeltas: { authority: 4, statecraft: 3, prosperity: 4, military: 1, harmony: 6, strain: 3, vitality: -2 },
    rejectDeltas: { authority: 2, statecraft: 2, prosperity: -1, military: 0, harmony: -2, strain: 2, vitality: -1 },
    reviseDeltas: { authority: 3, statecraft: 4, prosperity: 5, military: 0, harmony: 5, strain: 3, vitality: -2 },
  },
];

export const DEFAULT_EMPEROR_BUDGET: EmperorBudgetAllocation = {
  welfarePct: 30,
  defensePct: 25,
  industryPct: 25,
  culturePct: 20,
};

export const DEFAULT_EMPEROR_MINISTERS: EmperorMinisterRecord[] = [
  {
    ministry: '이조',
    roleTitle: '이조판서 (인사·서훈)',
    ministerName: '한세진',
    trait: '청렴·공정 인사',
    competence: 82,
    loyalty: 86,
  },
  {
    ministry: '호조',
    roleTitle: '호조판서 (재정·조세)',
    ministerName: '서정훈',
    trait: '세수 균형·경세',
    competence: 85,
    loyalty: 84,
  },
  {
    ministry: '예조',
    roleTitle: '예조판서 (학술·의전)',
    ministerName: '윤서연',
    trait: '유학·호국 불교 조화',
    competence: 81,
    loyalty: 88,
  },
  {
    ministry: '병조',
    roleTitle: '병조판서 (국방·친위)',
    ministerName: '최무영',
    trait: '자유로 철통 방위',
    competence: 84,
    loyalty: 90,
  },
  {
    ministry: '형조',
    roleTitle: '형조판서 (사법·질서)',
    ministerName: '박도현',
    trait: '엄정 시장 감찰',
    competence: 79,
    loyalty: 82,
  },
  {
    ministry: '공조',
    roleTitle: '공조판서 (모빌리티·토목)',
    ministerName: '강민재',
    trait: 'SDV·철도 혁신',
    competence: 86,
    loyalty: 83,
  },
];

const EMPEROR_MINISTER_CANDIDATES: Record<
  EmperorMinistryKey,
  Array<{ ministerName: string; trait: string }>
> = {
  이조: [
    { ministerName: '김유신', trait: '인재 등용·기강 확립' },
    { ministerName: '정약용', trait: '실학 개혁 인사' },
    { ministerName: '한세진', trait: '청렴·공정 인사' },
  ],
  호조: [
    { ministerName: '안재현', trait: '상업·세제 진흥' },
    { ministerName: '이원익', trait: '대동법 민생 재정' },
    { ministerName: '서정훈', trait: '세수 균형·경세' },
  ],
  예조: [
    { ministerName: '성현아', trait: '왕실 예법·문화 외교' },
    { ministerName: '최치원', trait: '문장·국제 의전' },
    { ministerName: '윤서연', trait: '유학·호국 불교 조화' },
  ],
  병조: [
    { ministerName: '대중상', trait: '발해 기마·기갑 돌격' },
    { ministerName: '이순신', trait: '불패 수륙 방위' },
    { ministerName: '최무영', trait: '자유로 철통 방위' },
  ],
  형조: [
    { ministerName: '조광조', trait: '원칙·공정 사법' },
    { ministerName: '유성룡', trait: '안정 치안·민정' },
    { ministerName: '박도현', trait: '엄정 시장 감찰' },
  ],
  공조: [
    { ministerName: '장영실', trait: '첨단 기기·자동화 발명' },
    { ministerName: '홍대용', trait: '천문·모빌리티 공학' },
    { ministerName: '강민재', trait: 'SDV·철도 혁신' },
  ],
};

function buildInitialApprovalQueue(seedOffset = 0): EmperorApprovalDocument[] {
  const result: EmperorApprovalDocument[] = [];
  for (let i = 0; i < 3; i += 1) {
    const template = EMPEROR_APPROVAL_DOCUMENTS[(seedOffset + i) % EMPEROR_APPROVAL_DOCUMENTS.length];
    result.push({
      ...template,
      id: createUniqueId('emp-doc'),
    });
  }
  return result;
}

export function formatEmperorEraLabel(eraName: string, seasonIndex: number): string {
  const safeEra = (eraName || '대흥(大興)').trim();
  const safe = Math.max(1, Math.floor(seasonIndex || 1));
  const year = Math.floor((safe - 1) / 4) + 1;
  const seasonNames = ['춘(봄) 조회', '하(여름) 조회', '추(가을) 조회', '동(겨울) 조회'];
  const season = seasonNames[(safe - 1) % 4];
  return `${safeEra} ${year}년 ${season}`;
}

export function createDefaultEmperorProfile(user: User): EmperorLifeProfile {
  const nowIso = new Date().toISOString();
  const isEmperor = user.role === 'developer' || user.socialRank === '황제';

  return {
    userId: user.id,
    prestigeRank: isEmperor ? '치세의 명군' : '신규 등극 천자',
    eraName: '대흥(大興)',
    reignTitle: isEmperor ? '대발해제국 성무대황제' : `${user.nickname} 천자`,
    emperorSealEmoji: '👑',
    emperorAge: isEmperor ? 32 : 25,
    seasonIndex: 1,
    dayCount: 1,
    currentTimeSlot: '묘시·새벽조회',
    vitality: 90,
    serenity: 82,
    lastMealName: '궁중 12첩 수라상',
    lastTourLocation: '행주궁 대정전',
    stats: {
      authority: isEmperor ? 82 : 55,
      statecraft: isEmperor ? 78 : 50,
      prosperity: isEmperor ? 75 : 50,
      military: isEmperor ? 76 : 50,
      harmony: isEmperor ? 79 : 52,
      strain: 14,
    },
    projects: [
      { ...EMPEROR_PROJECT_CATALOG[0], level: isEmperor ? 2 : 1 },
      { ...EMPEROR_PROJECT_CATALOG[1], level: 1 },
    ],
    dutiesCompleted: isEmperor ? 4 : 0,
    decreesIssuedCount: isEmperor ? 2 : 0,
    approvedDocsCount: isEmperor ? 3 : 0,
    rejectedDocsCount: 0,
    approvalQueue: buildInitialApprovalQueue(0),
    budget: { ...DEFAULT_EMPEROR_BUDGET },
    ministers: DEFAULT_EMPEROR_MINISTERS.map((m) => ({ ...m })),
    empressName: '황후 대가람',
    crownHeirName: '황태자 대무예',
    crownHeirAge: 11,
    crownHeirFocus: '제왕 통치학',
    crownHeirReadiness: 76,
    lifeLogs: [
      {
        id: createUniqueId('elog-init'),
        eraLabel: '대흥(大興) 1년 춘(봄) 조회',
        category: '제위·계승',
        title: '👑 행주궁 정전 어좌 등극 및 연호 반포',
        summary: '고양특례시 수도 일산과 행주궁을 중심으로 대발해제국의 새 연호와 태평성대를 선포했습니다.',
        timestamp: nowIso,
      },
    ],
    updatedAt: nowIso,
  };
}

function buildInitialEmperorProfiles(userList: User[]): Record<string, EmperorLifeProfile> {
  const map: Record<string, EmperorLifeProfile> = {};
  for (const u of userList) {
    map[u.id] = createDefaultEmperorProfile(u);
  }
  return map;
}

function getInitialState(): SimulationState {
  const defaultState: SimulationState = {
    officialPriceAvante: 21500000, // 2,150만원
    officialPriceIoniq5: 52400000, // 5,240만원 (현대 아이오닉5 순수 전기차)
    officialPriceIoniq6: 46950000, // 4,695만원 (현대 아이오닉6 순수 전기 스트림라이너 세단)
    officialPriceIoniq9: 67150000, // 6,715만원 (현대 아이오닉9 대형 플래그십 3열 전기 SUV)
    officialPriceSonata: 28310000, // 2,831만원 (현대 쏘나타 디 엣지 중형 세단)
    officialPriceGrandeur: 37680000, // 3,768만원 (현대 그랜저 GN7 플래그십 준대형 세단)
    officialPriceTucson: 27710000, // 2,771만원 (현대 투싼 차세대 SUV)
    officialPriceSantafe: 35460000, // 3,546만원 (현대 디 올 뉴 싼타페 MX5 중형 SUV)
    officialPricePalisade: 43830000, // 4,383만원 (현대 디 올 뉴 팰리세이드 LX3 플래그십 대형 SUV)
    officialPriceStaria: 28470000, // 2,847만원 (현대 스타리아 일반·하이브리드·EV)
    officialPriceCasper: 14600000, // 1,460만원 (현대 더 뉴 캐스퍼 1.0 가솔린 경형 SUV)
    officialPriceSonataTaxi: 24800000, // 2,480만원 (현대 쏘나타 택시 LPG LPi 면세 출고가)
    officialPriceUniverse: 218000000, // 2억 1,800만원 (현대 유니버스 시외직통 우등버스)
    officialPriceScaniaTouring: 248000000, // 2억 4,800만원 (스카니아 투어링 프리미엄 리무진 버스)
    officialPriceVolvo9700: 265000000, // 2억 6,500만원 (볼보 9700 3축 더블데커/하이데커 리무진 버스)
    officialPriceManLionsCoach: 254000000, // 2억 5,400만원 (만 라이온스 코치 유로6 리무진 시외버스)
    officialPriceEmNo1: 17900000, // 1,790만원 (EM오토 NO.1 발해·현대 합작 경형 스마트 세단)
    officialPriceEmNo0: 16400000, // 1,640만원 (EM오토 NO.0 발해·현대 합작 경형 스마트 밴)
    officialPriceEmNo2: 29800000, // 2,980만원 (EM오토 NO.2 발해·현대 합작 중형 스마트 세단)
    officialPriceEmNo3: 54900000, // 5,490만원 (EM오토 NO.3 발해·현대 합작 대형 플래그십 스마트 세단)
    officialPriceMorning: 13950000, // 1,395만원 (기아 모닝 실용 경차)
    officialPriceSeltos: 24800000, // 2,480만원 (기아 셀토스 콤팩트 SUV)
    officialPriceEv4: 41920000, // 4,192만원 (기아 EV4 순수 전기 패스트백 세단)
    officialPricePv5: 42000000, // 4,200만원 (기아 PV5 순수 전기 목적기반 모빌리티 PBV)
    officialPriceBydDolphin: 29800000, // 2,980만원 (BYD 돌핀 순수 전기 콤팩트 해치백)
    officialPriceBydAtto3: 31500000, // 3,150만원 (BYD 아토 3 순수 전기 콤팩트 SUV)
    officialPriceBydSealion06: 38900000, // 3,890만원 (BYD 씨라이언 06 DM-i 플러그인 하이브리드 SUV)
    officialPriceBydSeal: 46900000, // 4,690만원 (BYD 씰 CTB 순수 전기 퍼포먼스 세단)
    officialPriceBydSealion7: 44900000, // 4,490만원 (BYD 씨라이언 7 순수 전기 쿠페 SUV)
    officialPriceZeekr7x: 52900000, // 5,290만원 (지커 7X 800V 순수 전기 프리미엄 중형 SUV)
    officialPriceZeekr007Gt: 51900000, // 5,190만원 (지커 007GT 800V 순수 전기 슈팅브레이크 왜건 GT)
    officialPriceMgZsEv: 39800000, // 3,980만원 (MG ZS EV 순수 전기 콤팩트 패밀리 SUV)
    officialPriceYuanchengSea: 48500000, // 4,850만원 (위안청 쎄아 SE-A 순수 전기 상용밴)
    officialPriceFilante: 38500000, // 3,850만원
    officialPriceGrandKoleos: 37770000, // 3,777만원 (르노 그랑 콜레오스 E-Tech)
    officialPriceArkana: 28450000, // 2,845만원 (르노 아르카나 E-Tech 하이브리드)
    officialPriceTrax: 21880000, // 2,188만원
    officialPriceTrailblazer: 27990000, // 2,799만원 (쉐보레 트레일블레이저 E-Turbo SUV)
    officialPriceElectra: 48000000, // 4,800만원 (뷰익 엘렉트라 E7)
    officialPriceFord: 68600000, // 6,860만원 (포드 익스플로러)
    officialPriceAtlas: 59800000, // 5,980만원 (폭스바겐 아틀라스)
    officialPriceGolf: 39800000, // 3,980만원 (폭스바겐 골프)
    officialPriceId4: 56900000, // 5,690만원 (폭스바겐 ID.4 순수 전기차)
    officialPriceId5: 60990000, // 6,099만원 (폭스바겐 ID.5 순수 전기 에어로 쿠페 SUV)
    officialPriceCamry: 44500000, // 4,450만원 (토요타 캠리)
    officialPricePrius: 39900000, // 3,990만원 (토요타 프리우스 5세대 하이브리드)
    officialPriceRav4: 46800000, // 4,680만원 (토요타 라브4 6세대 하이브리드 E-Four SUV)
    officialPriceTacoma: 64500000, // 6,450만원 (토요타 타코마 오프로드 픽업)
    officialPriceSienna: 70500000, // 7,050만원 (토요타 시에나 하이브리드 프리미엄 미니밴)
    officialPriceAlphard: 99200000, // 9,920만원 (토요타 알파드 이그제큐티브 라운지 하이브리드 의전 미니밴)
    officialPriceCrown: 56700000, // 5,670만원 (토요타 크라운 크로스오버 하이브리드 플래그십)
    officialPricePcx: 4350000, // 435만원 (혼다 PCX 이륜차)
    officialPriceAccord: 53400000, // 5,340만원 (혼다 어코드 11세대 e:HEV 하이브리드 세단)
    officialPriceCrv: 52400000, // 5,240만원 (혼다 CR-V 6세대 e:HEV 하이브리드 SUV)
    officialPricePilot: 69900000, // 6,990만원 (혼다 파일럿 4세대 V6 3.5L 8인승 대형 SUV)
    officialPriceAcadia: 72900000, // 7,290만원 (GMC 아카디아 프리미엄 대형 SUV)
    officialPriceSierra: 93300000, // 9,330만원 (GMC 시에라 드날리 풀사이즈 V8 픽업트럭)
    officialPriceCanyon: 64900000, // 6,490만원 (GMC 캐니언 AT4X 중형 오프로드 픽업트럭)
    officialPriceHummerEv: 149000000, // 1억 4,900만원 (GMC 허머EV 트라이모터 슈퍼 일렉트릭 SUV)
    officialPriceEscalade: 159000000, // 1억 5,900만원 (캐딜락 에스컬레이드 6.2 V8 플래그십 SUV)
    officialPriceModel3: 51990000, // 5,199만원 (테슬라 모델3 하이랜드 순수 전기 세단)
    officialPriceModelY: 52990000, // 5,299만원 (테슬라 모델 Y 순수 전기 패밀리 SUV)
    officialPriceBmw5: 68800000, // 6,880만원 (BMW 5시리즈 가솔린 / 전기 선택 가능)
    officialPriceBmwX4: 75200000, // 7,520만원 (BMW X4 xDrive20i M Sport 쿠페형 SAC SUV)
    officialPriceBmwI4: 78300000, // 7,830만원 (BMW i4 eDrive40 M Sport 순수 전기 그란 쿠페)
    officialPriceBenzCClass: 62800000, // 6,280만원 (메르세데스-벤츠 C클래스 W206 48V MHEV 세단)
    officialPriceBenzEClass: 73900000, // 7,390만원 (메르세데스-벤츠 E클래스 48V MHEV 세단)
    officialPriceBenzGlb: 62800000, // 6,280만원 (메르세데스-벤츠 GLB 200·250 4MATIC 가솔린 SUV)
    officialPriceBenzEqs: 163900000, // 1억 6,390만원 (메르세데스-벤츠 EQS 플래그십 순수 전기 세단)
    officialPriceLexusEs: 68900000, // 6,890만원 (렉서스 ES 하이브리드 / 순수 전기 선택 가능)
    officialPriceLexusRx: 97400000, // 9,740만원 (렉서스 RX 350h / 450h+ / 500h 프리미엄 하이브리드 SUV)
    officialPriceLexusLx: 158000000, // 1억 5,800만원 (렉서스 LX 500d / LX 600 플래그십 럭셔리 SUV)
    officialPriceAudiA6: 72400000, // 7,240만원 (아우디 A6 45 TFSI 콰트로 세단)
    borderTaxKRW: 1000, // 국경세 기본 1,000원
    uberQuestEnabled: true, // 우버 퀘스트 기본 활성화
    uberQuests: INITIAL_UBER_QUESTS,
    uberEatsEnabled: true, // 우버잇츠 맛집 배달 기본 활성화
    uberEatsQuests: [],
    uberEatsCompletedCount: 0,
    uberEatsTotalEarnedKRW: 0,
    deliveryQuestEnabled: true, // 배달 퀘스트 기본 활성화
    deliveryQuests: INITIAL_DELIVERY_QUESTS,
    mcdonalds: INITIAL_MCDONALDS,
    burgerKings: INITIAL_BURGER_KINGS,
    starbucksStores: INITIAL_STARBUCKS,
    daisoStores: INITIAL_DAISO_STORES,
    evStations: BALHAE_EV_STATIONS,
    marketEvents: INITIAL_MARKET_EVENTS,
    ilsanPriceIndex: 1.0, // 일산구 (발해수도) 집값 지수 기본 1.0
    deogyangPriceIndex: 1.0, // 덕양구 집값 지수 기본 1.0
    houses: INITIAL_HOUSES,
    fuelCapacityLiters: 60,
    currentFuelLiters: 55,
    batteryCapacityKWh: 82, // 82 kWh
    currentBatteryKWh: 78,
    theme: 'dark',
    users: [INITIAL_DEV_USER, ...INITIAL_CITIZENS],
    currentUserId: 'dev-master',
    ownedCars: INITIAL_CARS,
    usedListings: INITIAL_LISTINGS,
    salaryLogs: INITIAL_SALARY_LOGS,
    transactions: [],
    leisureActivities: INITIAL_LEISURE_ACTIVITIES,
    buddhistLifestyle: INITIAL_BUDDHIST_LIFESTYLE,
    jobPostings: INITIAL_JOB_POSTINGS,
    businesses: INITIAL_BUSINESSES,
    imperialNews: INITIAL_IMPERIAL_NEWS,
    taxSettings: DEFAULT_TAX_SETTINGS,
    taxBills: [],
    imperialTaxTreasuryKRW: 0,
    territoryTaxTotals: {
      ilsanKRW: 0,
      deogyangKRW: 0,
      directTerritoryKRW: 0,
      consumptionKRW: 0,
      borderAndTollKRW: 0,
    },
    intercityBusRoutes: INITIAL_INTERCITY_BUS_ROUTES,
    registeredCharacters: INITIAL_REGISTERED_CHARACTERS,
    characterBonds: INITIAL_CHARACTER_BONDS,
    activePartyByUser: {
      'dev-master': ['char-owner-emperor', 'char-gacha-init-sera'],
      'user-2': ['char-oc-init-baekho'],
    },
    fortuneHistory: [],
    royalProfiles: buildInitialRoyalProfiles([INITIAL_DEV_USER, ...INITIAL_CITIZENS]),
    pendingRoyalEventByUser: {
      'dev-master': ROYAL_COURT_EVENTS[0],
      'user-citizen-3': ROYAL_COURT_EVENTS[1],
    },
    commonerProfiles: buildInitialCommonerProfiles([INITIAL_DEV_USER, ...INITIAL_CITIZENS]),
    pendingCommonerEventByUser: {
      'dev-master': COMMONER_FOLK_EVENTS[0],
      'user-citizen-1': COMMONER_FOLK_EVENTS[0],
      'user-citizen-2': COMMONER_FOLK_EVENTS[1],
    },
    emperorProfiles: buildInitialEmperorProfiles([INITIAL_DEV_USER, ...INITIAL_CITIZENS]),
    pendingEmperorEventByUser: {
      'dev-master': EMPEROR_STATE_EVENTS[0],
    },
  };

  if (typeof window === 'undefined') {
    return defaultState;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.officialPriceAudiA6) parsed.officialPriceAudiA6 = 72400000;
      if (!parsed.officialPriceLexusEs) parsed.officialPriceLexusEs = 68900000;
      if (!parsed.officialPriceLexusRx) parsed.officialPriceLexusRx = 97400000;
      if (!parsed.officialPriceLexusLx) parsed.officialPriceLexusLx = 158000000;
      if (!parsed.officialPriceBenzCClass) parsed.officialPriceBenzCClass = 62800000;
      if (!parsed.officialPriceBenzEClass) parsed.officialPriceBenzEClass = 73900000;
      if (!parsed.officialPriceBenzGlb) parsed.officialPriceBenzGlb = 62800000;
      if (!parsed.officialPriceBenzEqs) parsed.officialPriceBenzEqs = 163900000;
      if (!parsed.officialPriceUniverse) parsed.officialPriceUniverse = 218000000;
      if (!parsed.officialPriceScaniaTouring) parsed.officialPriceScaniaTouring = 248000000;
      if (!parsed.officialPriceVolvo9700) parsed.officialPriceVolvo9700 = 265000000;
      if (!parsed.officialPriceManLionsCoach) parsed.officialPriceManLionsCoach = 254000000;
      if (!parsed.officialPriceBmw5) parsed.officialPriceBmw5 = 68800000;
      if (!parsed.officialPriceBmwX4) parsed.officialPriceBmwX4 = 75200000;
      if (!parsed.officialPriceBmwI4) parsed.officialPriceBmwI4 = 78300000;
      if (!parsed.officialPriceModel3) parsed.officialPriceModel3 = 51990000;
      if (!parsed.officialPriceModelY) parsed.officialPriceModelY = 52990000;
      if (!parsed.officialPriceAcadia) parsed.officialPriceAcadia = 72900000;
      if (!parsed.officialPriceSierra) parsed.officialPriceSierra = 93300000;
      if (!parsed.officialPriceCanyon) parsed.officialPriceCanyon = 64900000;
      if (!parsed.officialPriceHummerEv) parsed.officialPriceHummerEv = 149000000;
      if (!parsed.officialPriceEscalade) parsed.officialPriceEscalade = 159000000;
      if (!parsed.officialPriceId4) parsed.officialPriceId4 = 56900000;
      if (!parsed.officialPriceId5) parsed.officialPriceId5 = 60990000;
      if (!parsed.officialPriceGrandKoleos) parsed.officialPriceGrandKoleos = 37770000;
      if (!parsed.officialPriceArkana) parsed.officialPriceArkana = 28450000;
      if (!parsed.officialPricePcx) parsed.officialPricePcx = 4350000;
      if (!parsed.officialPriceAccord) parsed.officialPriceAccord = 53400000;
      if (!parsed.officialPriceCrv) parsed.officialPriceCrv = 52400000;
      if (!parsed.officialPricePilot) parsed.officialPricePilot = 69900000;
      if (!parsed.officialPriceTacoma) parsed.officialPriceTacoma = 64500000;
      if (!parsed.officialPriceSienna) parsed.officialPriceSienna = 70500000;
      if (!parsed.officialPriceAlphard) parsed.officialPriceAlphard = 99200000;
      if (!parsed.officialPriceCrown) parsed.officialPriceCrown = 56700000;
      if (!parsed.officialPricePrius) parsed.officialPricePrius = 39900000;
      if (!parsed.officialPriceRav4) parsed.officialPriceRav4 = 46800000;
      if (!parsed.officialPriceCamry) parsed.officialPriceCamry = 44500000;
      if (!parsed.officialPriceGolf) parsed.officialPriceGolf = 39800000;
      if (!parsed.officialPriceAtlas) parsed.officialPriceAtlas = 59800000;
      if (!parsed.officialPriceFord) parsed.officialPriceFord = 68600000;
      if (!parsed.officialPriceElectra) parsed.officialPriceElectra = 48000000;
      if (!parsed.officialPriceTrax) parsed.officialPriceTrax = 21880000;
      if (!parsed.officialPriceTrailblazer) parsed.officialPriceTrailblazer = 27990000;
      if (!parsed.officialPriceFilante) parsed.officialPriceFilante = 38500000;
      if (!parsed.officialPriceEv4) parsed.officialPriceEv4 = 41920000;
      if (!parsed.officialPricePv5) parsed.officialPricePv5 = 42000000;
      if (!parsed.officialPriceBydDolphin) parsed.officialPriceBydDolphin = 29800000;
      if (!parsed.officialPriceBydAtto3) parsed.officialPriceBydAtto3 = 31500000;
      if (!parsed.officialPriceBydSealion06) parsed.officialPriceBydSealion06 = 38900000;
      if (!parsed.officialPriceBydSeal) parsed.officialPriceBydSeal = 46900000;
      if (!parsed.officialPriceBydSealion7) parsed.officialPriceBydSealion7 = 44900000;
      if (!parsed.officialPriceZeekr7x) parsed.officialPriceZeekr7x = 52900000;
      if (!parsed.officialPriceZeekr007Gt) parsed.officialPriceZeekr007Gt = 51900000;
      if (!parsed.officialPriceMgZsEv) parsed.officialPriceMgZsEv = 39800000;
      if (!parsed.officialPriceYuanchengSea) parsed.officialPriceYuanchengSea = 48500000;
      if (!parsed.officialPriceSeltos) parsed.officialPriceSeltos = 24800000;
      if (!parsed.officialPriceMorning) parsed.officialPriceMorning = 13950000;
      if (!parsed.officialPriceSonata) parsed.officialPriceSonata = 28310000;
      if (!parsed.officialPriceGrandeur) parsed.officialPriceGrandeur = 37680000;
      if (!parsed.officialPriceTucson) parsed.officialPriceTucson = 27710000;
      if (!parsed.officialPriceSantafe) parsed.officialPriceSantafe = 35460000;
      if (!parsed.officialPricePalisade) parsed.officialPricePalisade = 43830000;
      if (!parsed.officialPriceStaria) parsed.officialPriceStaria = 28470000;
      if (!parsed.officialPriceCasper) parsed.officialPriceCasper = 14600000;
      if (!parsed.officialPriceSonataTaxi) parsed.officialPriceSonataTaxi = 24800000;
      if (!parsed.officialPriceIoniq5) parsed.officialPriceIoniq5 = 52400000;
      if (!parsed.officialPriceIoniq6) parsed.officialPriceIoniq6 = 46950000;
      if (!parsed.officialPriceIoniq9) parsed.officialPriceIoniq9 = 67150000;
      if (!parsed.officialPriceEmNo1) parsed.officialPriceEmNo1 = 17900000;
      if (!parsed.officialPriceEmNo0) parsed.officialPriceEmNo0 = 16400000;
      if (!parsed.officialPriceEmNo2) parsed.officialPriceEmNo2 = 29800000;
      if (!parsed.officialPriceEmNo3) parsed.officialPriceEmNo3 = 54900000;
      if (!parsed.officialPriceAvante) parsed.officialPriceAvante = 21500000;
      if (parsed.borderTaxKRW === undefined) parsed.borderTaxKRW = 1000;
      if (parsed.uberQuestEnabled === undefined) parsed.uberQuestEnabled = true;
      if (parsed.uberEatsEnabled === undefined) parsed.uberEatsEnabled = true;
      if (!Array.isArray(parsed.uberEatsQuests)) parsed.uberEatsQuests = [];
      if (typeof parsed.uberEatsCompletedCount !== 'number') parsed.uberEatsCompletedCount = 0;
      if (typeof parsed.uberEatsTotalEarnedKRW !== 'number') parsed.uberEatsTotalEarnedKRW = 0;
      if (parsed.deliveryQuestEnabled === undefined) parsed.deliveryQuestEnabled = true;
      if (!parsed.deliveryQuests || !Array.isArray(parsed.deliveryQuests) || parsed.deliveryQuests.length === 0) {
        parsed.deliveryQuests = INITIAL_DELIVERY_QUESTS;
      } else {
        const missingSpecialQuests = INITIAL_DELIVERY_QUESTS.filter(
          (iq) =>
            (iq.id.startsWith('deliv-sbx') || iq.id.startsWith('deliv-daiso')) &&
            !parsed.deliveryQuests.some((pq: DeliveryQuest) => pq.id === iq.id)
        );
        if (missingSpecialQuests.length > 0) {
          parsed.deliveryQuests = [...parsed.deliveryQuests, ...missingSpecialQuests];
        }
      }
      if (!parsed.mcdonalds || !Array.isArray(parsed.mcdonalds) || parsed.mcdonalds.length === 0) {
        parsed.mcdonalds = INITIAL_MCDONALDS;
      }
      if (!parsed.burgerKings || !Array.isArray(parsed.burgerKings) || parsed.burgerKings.length === 0) {
        parsed.burgerKings = INITIAL_BURGER_KINGS;
      }
      if (!parsed.starbucksStores || !Array.isArray(parsed.starbucksStores) || parsed.starbucksStores.length === 0) {
        parsed.starbucksStores = INITIAL_STARBUCKS;
      }
      if (!parsed.daisoStores || !Array.isArray(parsed.daisoStores) || parsed.daisoStores.length === 0) {
        parsed.daisoStores = INITIAL_DAISO_STORES;
      }
      if (!parsed.evStations || !Array.isArray(parsed.evStations) || parsed.evStations.length === 0) {
        parsed.evStations = BALHAE_EV_STATIONS;
      }
      if (parsed.ilsanPriceIndex === undefined) parsed.ilsanPriceIndex = 1.0;
      if (parsed.deogyangPriceIndex === undefined) parsed.deogyangPriceIndex = 1.0;
      if (!parsed.houses || !Array.isArray(parsed.houses) || parsed.houses.length === 0) {
        parsed.houses = INITIAL_HOUSES;
      } else {
        const haengjugungTemplate = INITIAL_HOUSES.find((h) => h.id === 'house-deogyang-haengjugung');
        if (haengjugungTemplate) {
          const existingIdx = parsed.houses.findIndex((h: HouseProperty) => h.id === 'house-deogyang-haengjugung');
          if (existingIdx === -1) {
            parsed.houses = [haengjugungTemplate, ...parsed.houses];
          } else {
            const existingDeco = parsed.houses[existingIdx].decoration;
            const shouldUpgradeToKoreanPalace =
              !existingDeco ||
              (existingDeco.wallpaper === 'royal_gold_silk' &&
                existingDeco.flooring === 'bianco_marble' &&
                existingDeco.furniture === 'royal_king_bed');
            parsed.houses[existingIdx] = {
              ...parsed.houses[existingIdx],
              allowedRanks: haengjugungTemplate.allowedRanks,
              imageUrl: haengjugungTemplate.imageUrl,
              houseType: '궁전',
              isRoyalDefaultGrant: true,
              isForSale: false,
              ownerNickname:
                parsed.houses[existingIdx].ownerId === 'state'
                  ? haengjugungTemplate.ownerNickname
                  : parsed.houses[existingIdx].ownerNickname,
              decoration: shouldUpgradeToKoreanPalace
                ? {
                    ...haengjugungTemplate.decoration!,
                    deliveredFoods: existingDeco?.deliveredFoods || [],
                  }
                : existingDeco,
            };
          }
        }
      }
      if (parsed.fuelCapacityLiters === undefined) parsed.fuelCapacityLiters = 60;
      if (parsed.currentFuelLiters === undefined) parsed.currentFuelLiters = 55;
      if (parsed.batteryCapacityKWh === undefined) parsed.batteryCapacityKWh = 82;
      if (parsed.currentBatteryKWh === undefined) parsed.currentBatteryKWh = 78;
      if (!parsed.uberQuests || !Array.isArray(parsed.uberQuests) || parsed.uberQuests.length === 0) {
        parsed.uberQuests = INITIAL_UBER_QUESTS;
      }
      if (!parsed.marketEvents || !Array.isArray(parsed.marketEvents) || parsed.marketEvents.length === 0) {
        parsed.marketEvents = INITIAL_MARKET_EVENTS;
      }
      if (!parsed.leisureActivities || !Array.isArray(parsed.leisureActivities) || parsed.leisureActivities.length === 0) {
        parsed.leisureActivities = INITIAL_LEISURE_ACTIVITIES;
      } else {
        const hwanglipCinema = INITIAL_LEISURE_ACTIVITIES.find((a) => a.id === 'leisure-hwanglip-cinema');
        if (hwanglipCinema && !parsed.leisureActivities.some((a: LeisureActivity) => a.id === 'leisure-hwanglip-cinema')) {
          parsed.leisureActivities = [hwanglipCinema, ...parsed.leisureActivities];
        }
      }
      const nowFallbackIso = new Date().toISOString();
      if (!parsed.buddhistLifestyle) {
        parsed.buddhistLifestyle = INITIAL_BUDDHIST_LIFESTYLE;
      } else {
        const sanitizedPrayerLogs = dedupeItemsById<BuddhistPrayerLog>(
          parsed.buddhistLifestyle.prayerLogs,
          'prayer'
        )
          .slice(0, 30)
          .map((log) => ({
            ...log,
            title: typeof log.title === 'string' && log.title ? log.title : '불교 수행 정진',
            scheduledTimeLabel:
              typeof log.scheduledTimeLabel === 'string' ? log.scheduledTimeLabel : '정진',
            meritEarned: sanitizeFiniteNumber(log.meritEarned, 0),
            timestamp: sanitizeIsoTimestamp(log.timestamp, nowFallbackIso),
          }));
        parsed.buddhistLifestyle = {
          ...INITIAL_BUDDHIST_LIFESTYLE,
          ...parsed.buddhistLifestyle,
          lastTriggeredByDate: parsed.buddhistLifestyle.lastTriggeredByDate || {},
          prayerLogs: sanitizedPrayerLogs,
        };
      }
      if (!parsed.theme) parsed.theme = 'dark';
      if (!Array.isArray(parsed.users) || parsed.users.length === 0) {
        parsed.users = [INITIAL_DEV_USER, ...INITIAL_CITIZENS];
      } else {
        parsed.users = parsed.users
          .filter((u: unknown) => Boolean(u && typeof u === 'object'))
          .map((u: User) => {
            const nextRank = u.role === 'developer' ? '황제' : (u.socialRank || '평민');
            const nextJob: CommonerJob =
              (u.id === 'dev-master' || u.role === 'developer' || nextRank === '황제') &&
              (!u.job || u.job === '평민(무직업)')
                ? '황제'
                : (u.job || '평민(무직업)');
            return {
              ...u,
              socialRank: nextRank,
              job: nextJob,
              balance: sanitizeFiniteNumber(u.balance, u.role === 'developer' ? 999999999999999 : 0),
              nickname: u.id === 'dev-master' ? '황제 (대발해)' : (u.nickname || '발해시민'),
            };
          });
      }
      if (!parsed.users.some((u: User) => u.id === 'dev-master')) {
        parsed.users.unshift(INITIAL_DEV_USER);
      }
      if (!parsed.currentUserId || !parsed.users.some((u: User) => u.id === parsed.currentUserId)) {
        parsed.currentUserId = parsed.users[0]?.id || 'dev-master';
      }
      if (!Array.isArray(parsed.ownedCars)) {
        parsed.ownedCars = INITIAL_CARS;
      } else {
        parsed.ownedCars = dedupeItemsById<OwnedCar>(parsed.ownedCars, 'car');
      }
      if (!Array.isArray(parsed.usedListings)) {
        parsed.usedListings = INITIAL_LISTINGS;
      } else {
        parsed.usedListings = dedupeItemsById<UsedListing>(parsed.usedListings, 'list');
      }
      parsed.salaryLogs = dedupeItemsById<SalaryLog>(parsed.salaryLogs, 'sal')
        .slice(0, 200)
        .map((log) => ({
          ...log,
          targetNickname:
            typeof log.targetNickname === 'string' && log.targetNickname ? log.targetNickname : '시민',
          amount: sanitizeFiniteNumber(log.amount, 0),
          memo: typeof log.memo === 'string' ? log.memo : '월급 지급',
          timestamp: sanitizeIsoTimestamp(log.timestamp, nowFallbackIso),
        }));
      parsed.transactions = dedupeItemsById<TransactionRecord>(parsed.transactions, 'tx')
        .slice(0, 500)
        .map((tx) => ({
          ...tx,
          title: typeof tx.title === 'string' && tx.title ? tx.title : '거래 내역',
          amount: sanitizeFiniteNumber(tx.amount, 0),
          balanceAfter: sanitizeFiniteNumber(tx.balanceAfter, 0),
          timestamp: sanitizeIsoTimestamp(tx.timestamp, nowFallbackIso),
          details: typeof tx.details === 'string' ? tx.details : '',
        }));
      if (!Array.isArray(parsed.jobPostings) || parsed.jobPostings.length === 0) {
        parsed.jobPostings = INITIAL_JOB_POSTINGS;
      } else {
        const emperorPosting = INITIAL_JOB_POSTINGS.find((p) => p.id === 'job-balhae-emperor-1');
        if (emperorPosting && !parsed.jobPostings.some((p: JobPosting) => p.id === 'job-balhae-emperor-1')) {
          parsed.jobPostings = [emperorPosting, ...parsed.jobPostings];
        }
      }
      if (!Array.isArray(parsed.businesses) || parsed.businesses.length === 0) {
        parsed.businesses = INITIAL_BUSINESSES;
      }
      if (!Array.isArray(parsed.imperialNews) || parsed.imperialNews.length === 0) {
        parsed.imperialNews = INITIAL_IMPERIAL_NEWS;
      } else {
        parsed.imperialNews = dedupeItemsById<ImperialBroadcastNews>(parsed.imperialNews, 'imp-news').slice(0, 50);
      }
      if (!parsed.taxSettings || typeof parsed.taxSettings !== 'object') {
        parsed.taxSettings = { ...DEFAULT_TAX_SETTINGS };
      } else {
        parsed.taxSettings = { ...DEFAULT_TAX_SETTINGS, ...parsed.taxSettings };
      }
      parsed.taxBills = dedupeItemsById<TaxBillRecord>(parsed.taxBills, 'bill').map((bill) => ({
        ...bill,
        amountKRW: sanitizeFiniteNumber(bill.amountKRW, 0),
        issuedAt: sanitizeIsoTimestamp(bill.issuedAt, nowFallbackIso),
        paidAt: bill.paidAt ? sanitizeIsoTimestamp(bill.paidAt, nowFallbackIso) : undefined,
        title: typeof bill.title === 'string' && bill.title ? bill.title : '세금 고지서',
        details: typeof bill.details === 'string' ? bill.details : '',
      }));
      if (typeof parsed.imperialTaxTreasuryKRW !== 'number' || !Number.isFinite(parsed.imperialTaxTreasuryKRW)) {
        parsed.imperialTaxTreasuryKRW = 0;
      }
      if (!parsed.territoryTaxTotals || typeof parsed.territoryTaxTotals !== 'object') {
        parsed.territoryTaxTotals = {
          ilsanKRW: 0,
          deogyangKRW: 0,
          directTerritoryKRW: 0,
          consumptionKRW: 0,
          borderAndTollKRW: 0,
        };
      } else {
        parsed.territoryTaxTotals = {
          ilsanKRW: 0,
          deogyangKRW: 0,
          directTerritoryKRW: 0,
          consumptionKRW: 0,
          borderAndTollKRW: 0,
          ...parsed.territoryTaxTotals,
        };
      }
      if (!Array.isArray(parsed.intercityBusRoutes) || parsed.intercityBusRoutes.length === 0) {
        parsed.intercityBusRoutes = INITIAL_INTERCITY_BUS_ROUTES;
      } else {
        parsed.intercityBusRoutes = dedupeItemsById<IntercityBusRoute>(parsed.intercityBusRoutes, 'bus-route');
      }
      if (!Array.isArray(parsed.registeredCharacters) || parsed.registeredCharacters.length === 0) {
        parsed.registeredCharacters = INITIAL_REGISTERED_CHARACTERS;
      } else {
        parsed.registeredCharacters = dedupeItemsById<RegisteredCharacter>(parsed.registeredCharacters, 'char');
      }
      if (!Array.isArray(parsed.characterBonds)) {
        parsed.characterBonds = INITIAL_CHARACTER_BONDS;
      } else {
        parsed.characterBonds = dedupeItemsById<CharacterBondLink>(parsed.characterBonds, 'bond');
      }
      if (!parsed.activePartyByUser || typeof parsed.activePartyByUser !== 'object') {
        parsed.activePartyByUser = { 'dev-master': ['char-owner-emperor', 'char-gacha-init-sera'] };
      }
      if (!Array.isArray(parsed.fortuneHistory)) {
        parsed.fortuneHistory = [];
      } else {
        parsed.fortuneHistory = dedupeItemsById<FortuneConsultationRecord>(
          parsed.fortuneHistory,
          'fortune'
        ).slice(0, 40);
      }
      if (!parsed.royalProfiles || typeof parsed.royalProfiles !== 'object') {
        parsed.royalProfiles = buildInitialRoyalProfiles(parsed.users || [INITIAL_DEV_USER, ...INITIAL_CITIZENS]);
      } else {
        const seeded = buildInitialRoyalProfiles(parsed.users || []);
        parsed.royalProfiles = { ...seeded, ...parsed.royalProfiles };
      }
      if (!parsed.pendingRoyalEventByUser || typeof parsed.pendingRoyalEventByUser !== 'object') {
        parsed.pendingRoyalEventByUser = {
          'dev-master': ROYAL_COURT_EVENTS[0],
          'user-citizen-3': ROYAL_COURT_EVENTS[1],
        };
      }
      if (!parsed.commonerProfiles || typeof parsed.commonerProfiles !== 'object') {
        parsed.commonerProfiles = buildInitialCommonerProfiles(parsed.users || [INITIAL_DEV_USER, ...INITIAL_CITIZENS]);
      } else {
        const seededCommoners = buildInitialCommonerProfiles(parsed.users || []);
        parsed.commonerProfiles = { ...seededCommoners, ...parsed.commonerProfiles };
      }
      if (!parsed.pendingCommonerEventByUser || typeof parsed.pendingCommonerEventByUser !== 'object') {
        parsed.pendingCommonerEventByUser = {
          'user-citizen-1': COMMONER_FOLK_EVENTS[0],
          'user-citizen-2': COMMONER_FOLK_EVENTS[1],
        };
      }
      if (!parsed.emperorProfiles || typeof parsed.emperorProfiles !== 'object') {
        parsed.emperorProfiles = buildInitialEmperorProfiles(parsed.users || [INITIAL_DEV_USER, ...INITIAL_CITIZENS]);
      } else {
        const seededEmperors = buildInitialEmperorProfiles(parsed.users || []);
        const mergedEmperors: Record<string, EmperorLifeProfile> = { ...seededEmperors, ...parsed.emperorProfiles };
        for (const uid of Object.keys(mergedEmperors)) {
          const prof = mergedEmperors[uid];
          if (prof) {
            mergedEmperors[uid] = {
              ...prof,
              dayCount: prof.dayCount ?? 1,
              currentTimeSlot: prof.currentTimeSlot ?? '묘시·새벽조회',
              vitality: prof.vitality ?? 90,
              serenity: prof.serenity ?? 82,
              lastMealName: prof.lastMealName ?? '궁중 12첩 수라상',
              lastTourLocation: prof.lastTourLocation ?? '행주궁 대정전',
              approvedDocsCount: prof.approvedDocsCount ?? 0,
              rejectedDocsCount: prof.rejectedDocsCount ?? 0,
              approvalQueue: Array.isArray(prof.approvalQueue)
                ? prof.approvalQueue
                : buildInitialApprovalQueue(0),
              budget: prof.budget ?? { ...DEFAULT_EMPEROR_BUDGET },
              ministers:
                Array.isArray(prof.ministers) && prof.ministers.length > 0
                  ? prof.ministers
                  : DEFAULT_EMPEROR_MINISTERS.map((m) => ({ ...m })),
            };
          }
        }
        parsed.emperorProfiles = mergedEmperors;
      }
      if (!parsed.pendingEmperorEventByUser || typeof parsed.pendingEmperorEventByUser !== 'object') {
        parsed.pendingEmperorEventByUser = {
          'dev-master': EMPEROR_STATE_EVENTS[0],
        };
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to parse simulation state', e);
  }

  return defaultState;
}

let globalState: SimulationState = getInitialState();
// Session-only memory store for live Google Maps Places results (not persisted to localStorage per GMP Terms)
let sessionGoyangGoogleRestaurants: GoyangGoogleRestaurant[] = [];
const listeners = new Set<() => void>();

function calcGoyangDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(1.2, parseFloat((km * 1.25).toFixed(1)));
}

const GOYANG_UBEREATS_CUSTOMER_NOTES = [
  '문 앞에 놓아주세요 (벨 누르지 말아주세요).',
  '현관문 비밀번호: 1234# · 1층 로비 호출 부탁드려요.',
  '따뜻할 때 빠른 배달 감사합니다! 맛있게 먹을게요.',
  '수저·포크 꼭 챙겨주시면 감사하겠습니다!',
  '도착 1분 전 전화 또는 노크 부탁드립니다.',
  '안전 운전하세요! 팁 소액 추가했습니다.',
];

function buildUberEatsQuestFromRestaurant(restaurant: GoyangGoogleRestaurant): UberEatsQuest {
  const goyangDropTargets = globalState.houses.filter(
    (h) => h.district === '일산구' || h.district === '덕양구'
  );
  const fallbackTargets = [
    { name: '킨텍스 꿈에그린 아파트', address: '고양시 일산서구 킨텍스로 240', lat: 37.6665, lng: 126.7485 },
    { name: '일산 요진와이시티', address: '고양시 일산동구 중앙로 1036', lat: 37.6432, lng: 126.7872 },
    { name: '정발산 밤가시마을 단지', address: '고양시 일산동구 일산로 380번길', lat: 37.6712, lng: 126.7834 },
    { name: '화정 달빛마을 1단지', address: '고양시 덕양구 화중로 152', lat: 37.6382, lng: 126.8321 },
    { name: '삼송 아이파크 2차', address: '고양시 덕양구 삼송로 222', lat: 37.6542, lng: 126.8895 },
    { name: '행신 햇빛마을 21단지', address: '고양시 덕양구 충장로 110', lat: 37.6185, lng: 126.8365 },
    { name: '대화 현대아이파크', address: '고양시 일산서구 대산로 210', lat: 37.6775, lng: 126.7540 },
    { name: '마두 강촌마을 5단지', address: '고양시 일산동구 강송로 125', lat: 37.6518, lng: 126.7790 },
  ];

  const candidatePool =
    goyangDropTargets.length > 0
      ? goyangDropTargets.map((h) => ({
          name: h.name,
          address: h.address,
          lat: h.lat,
          lng: h.lng,
        }))
      : fallbackTargets;

  const pickedTarget = candidatePool[Math.floor(Math.random() * candidatePool.length)];
  const distKm = calcGoyangDistanceKm(restaurant.lat, restaurant.lng, pickedTarget.lat, pickedTarget.lng);
  const basePayKRW = Math.min(24000, Math.max(5800, Math.round((4500 + distKm * 1350) / 100) * 100));
  const ratingBonus = (restaurant.rating || 4.0) >= 4.4 ? 1500 : 500;
  const tipKRW = Math.round((1000 + ratingBonus + Math.floor(Math.random() * 2000)) / 100) * 100;
  const orderCode = `UE-${Math.floor(1000 + Math.random() * 9000)}`;
  const customerNote =
    GOYANG_UBEREATS_CUSTOMER_NOTES[Math.floor(Math.random() * GOYANG_UBEREATS_CUSTOMER_NOTES.length)];

  return {
    id: createUniqueId('ue'),
    orderCode,
    restaurantPlaceId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantCategory: restaurant.categoryLabel || '고양 맛집',
    restaurantDistrict: restaurant.district,
    restaurantLat: restaurant.lat,
    restaurantLng: restaurant.lng,
    restaurantRating: restaurant.rating ?? null,
    destinationName: pickedTarget.name,
    destinationAddress: pickedTarget.address,
    destinationLat: pickedTarget.lat,
    destinationLng: pickedTarget.lng,
    distanceKm: distKm,
    basePayKRW,
    tipKRW,
    status: 'available',
    customerNote,
  };
}

function capStateLogs(state: SimulationState, txLimit = 500, salaryLimit = 200, paidBillLimit = 200): SimulationState {
  const transactions = state.transactions.length > txLimit ? state.transactions.slice(0, txLimit) : state.transactions;
  const salaryLogs = state.salaryLogs.length > salaryLimit ? state.salaryLogs.slice(0, salaryLimit) : state.salaryLogs;
  let taxBills = state.taxBills;
  if (taxBills.length > paidBillLimit + 100) {
    const unpaid = taxBills.filter((b) => b.status === 'unpaid');
    const paid = taxBills.filter((b) => b.status !== 'unpaid').slice(0, paidBillLimit);
    taxBills = [...unpaid, ...paid];
  }
  if (transactions === state.transactions && salaryLogs === state.salaryLogs && taxBills === state.taxBills) {
    return state;
  }
  return { ...state, transactions, salaryLogs, taxBills };
}

function notify() {
  globalState = capStateLogs(globalState, 500, 200, 200);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(globalState));
    } catch {
      try {
        globalState = capStateLogs(globalState, 120, 60, 60);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(globalState));
      } catch (e) {
        console.error('Failed to persist simulation state to localStorage', e);
      }
    }
  }
  listeners.forEach((listener) => listener());
}

export function useSimulationStore() {
  const [state, setState] = useState<SimulationState>(globalState);
  const [goyangGoogleRestaurants, setGoyangGoogleRestaurants] = useState<GoyangGoogleRestaurant[]>(
    sessionGoyangGoogleRestaurants
  );

  useEffect(() => {
    const listener = () => {
      setState({ ...globalState });
      setGoyangGoogleRestaurants([...sessionGoyangGoogleRestaurants]);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const currentUser =
    state.users.find((u) => u.id === state.currentUserId) ||
    state.users.find((u) => u.id === 'dev-master') ||
    INITIAL_DEV_USER;

  const isDeveloper = currentUser.role === 'developer';

  const getBasePriceForModel = (model: CarModel): number => {
    if (model === '현대 아이오닉5') return state.officialPriceIoniq5;
    if (model === '현대 아이오닉6') return state.officialPriceIoniq6;
    if (model === '현대 아이오닉9') return state.officialPriceIoniq9;
    if (model === '현대 쏘나타') return state.officialPriceSonata;
    if (model === '현대 그랜저') return state.officialPriceGrandeur;
    if (model === '현대 투싼') return state.officialPriceTucson;
    if (model === '현대 싼타페') return state.officialPriceSantafe;
    if (model === '현대 팰리세이드') return state.officialPricePalisade;
    if (model === '현대 스타리아') return state.officialPriceStaria;
    if (model === '현대 캐스퍼') return state.officialPriceCasper;
    if (model === '현대 쏘나타 택시') return state.officialPriceSonataTaxi;
    if (model === '현대 유니버스') return state.officialPriceUniverse;
    if (model === '스카니아 투어링') return state.officialPriceScaniaTouring;
    if (model === '볼보 9700') return state.officialPriceVolvo9700;
    if (model === '만 라이온스 코치') return state.officialPriceManLionsCoach;
    if (model === 'EM오토 NO.1') return state.officialPriceEmNo1;
    if (model === 'EM오토 NO.0') return state.officialPriceEmNo0;
    if (model === 'EM오토 NO.2') return state.officialPriceEmNo2;
    if (model === 'EM오토 NO.3') return state.officialPriceEmNo3;
    if (model === '기아 모닝') return state.officialPriceMorning;
    if (model === '기아 셀토스') return state.officialPriceSeltos;
    if (model === '기아 EV4') return state.officialPriceEv4;
    if (model === '기아 PV5') return state.officialPricePv5;
    if (model === 'BYD 돌핀') return state.officialPriceBydDolphin;
    if (model === 'BYD 아토 3') return state.officialPriceBydAtto3;
    if (model === 'BYD 씨라이언 06 DM-i') return state.officialPriceBydSealion06;
    if (model === 'BYD 씰') return state.officialPriceBydSeal;
    if (model === 'BYD 씨라이언 7') return state.officialPriceBydSealion7;
    if (model === '지커 7X') return state.officialPriceZeekr7x;
    if (model === '지커 007GT') return state.officialPriceZeekr007Gt;
    if (model === 'MG ZS EV') return state.officialPriceMgZsEv;
    if (model === '위안청 쎄아') return state.officialPriceYuanchengSea;
    if (model === '르노 그랑 콜레오스') return state.officialPriceGrandKoleos;
    if (model === '르노 필랑트') return state.officialPriceFilante;
    if (model === '르노 아르카나') return state.officialPriceArkana;
    if (model === '쉐보레 트랙스 크로스오버') return state.officialPriceTrax;
    if (model === '쉐보레 트레일블레이저') return state.officialPriceTrailblazer;
    if (model === '뷰익 엘렉트라 E7') return state.officialPriceElectra;
    if (model === '포드 익스플로러') return state.officialPriceFord;
    if (model === '폭스바겐 아틀라스') return state.officialPriceAtlas;
    if (model === '폭스바겐 골프') return state.officialPriceGolf;
    if (model === '폭스바겐 ID.4') return state.officialPriceId4;
    if (model === '폭스바겐 ID.5') return state.officialPriceId5;
    if (model === '토요타 캠리') return state.officialPriceCamry;
    if (model === '토요타 프리우스') return state.officialPricePrius;
    if (model === '토요타 라브4') return state.officialPriceRav4;
    if (model === '토요타 타코마') return state.officialPriceTacoma;
    if (model === '토요타 시에나') return state.officialPriceSienna;
    if (model === '토요타 알파드') return state.officialPriceAlphard;
    if (model === '토요타 크라운') return state.officialPriceCrown;
    if (model === '혼다 PCX') return state.officialPricePcx;
    if (model === '혼다 어코드') return state.officialPriceAccord;
    if (model === '혼다 CR-V') return state.officialPriceCrv;
    if (model === '혼다 파일럿') return state.officialPricePilot;
    if (model === 'GMC 아카디아') return state.officialPriceAcadia;
    if (model === 'GMC 시에라') return state.officialPriceSierra;
    if (model === 'GMC 캐니언') return state.officialPriceCanyon;
    if (model === 'GMC 허머EV') return state.officialPriceHummerEv;
    if (model === '캐딜락 에스컬레이드') return state.officialPriceEscalade;
    if (model === '테슬라 모델3 하이랜드') return state.officialPriceModel3;
    if (model === '테슬라 모델 Y') return state.officialPriceModelY;
    if (model === 'BMW 5시리즈') return state.officialPriceBmw5;
    if (model === 'BMW X4') return state.officialPriceBmwX4;
    if (model === 'BMW i4') return state.officialPriceBmwI4;
    if (model === '벤츠 C클래스') return state.officialPriceBenzCClass;
    if (model === '벤츠 E클래스') return state.officialPriceBenzEClass;
    if (model === '벤츠 GLB') return state.officialPriceBenzGlb;
    if (model === '벤츠 EQS') return state.officialPriceBenzEqs;
    if (model === '렉서스 ES') return state.officialPriceLexusEs;
    if (model === '렉서스 RX') return state.officialPriceLexusRx;
    if (model === '렉서스 LX') return state.officialPriceLexusLx;
    if (model === '아우디 A6') return state.officialPriceAudiA6;
    return state.officialPriceAvante;
  };

  const getModelPriceBreakdown = (model: CarModel) => {
    const basePrice = getBasePriceForModel(model);
    let brand: CarBrand = '현대';
    if (model === '스카니아 투어링') brand = '스카니아';
    else if (model === '볼보 9700') brand = '볼보';
    else if (model === '만 라이온스 코치') brand = '만';
    else if (model === 'EM오토 NO.1' || model === 'EM오토 NO.0' || model === 'EM오토 NO.2' || model === 'EM오토 NO.3') brand = 'EM오토';
    else if (model === '기아 모닝' || model === '기아 셀토스' || model === '기아 EV4' || model === '기아 PV5') brand = '기아';
    else if (model === 'BYD 돌핀' || model === 'BYD 아토 3' || model === 'BYD 씨라이언 06 DM-i' || model === 'BYD 씰' || model === 'BYD 씨라이언 7') brand = 'BYD';
    else if (model === '지커 7X' || model === '지커 007GT') brand = '지커';
    else if (model === 'MG ZS EV') brand = 'MG';
    else if (model === '위안청 쎄아') brand = '위안청';
    else if (model === '르노 필랑트' || model === '르노 그랑 콜레오스' || model === '르노 아르카나') brand = '르노';
    else if (model === '쉐보레 트랙스 크로스오버' || model === '쉐보레 트레일블레이저') brand = '쉐보레';
    else if (model === '뷰익 엘렉트라 E7') brand = '뷰익';
    else if (model === '포드 익스플로러') brand = '포드';
    else if (model === '폭스바겐 아틀라스' || model === '폭스바겐 골프' || model === '폭스바겐 ID.4' || model === '폭스바겐 ID.5') brand = '폭스바겐';
    else if (model === '토요타 캠리' || model === '토요타 프리우스' || model === '토요타 라브4' || model === '토요타 타코마' || model === '토요타 시에나' || model === '토요타 알파드' || model === '토요타 크라운') brand = '토요타';
    else if (model === '혼다 PCX' || model === '혼다 어코드' || model === '혼다 CR-V' || model === '혼다 파일럿') brand = '혼다';
    else if (model === 'GMC 아카디아' || model === 'GMC 시에라' || model === 'GMC 캐니언' || model === 'GMC 허머EV') brand = 'GMC';
    else if (model === '캐딜락 에스컬레이드') brand = '캐딜락';
    else if (model === '테슬라 모델3 하이랜드' || model === '테슬라 모델 Y') brand = '테슬라';
    else if (model === 'BMW 5시리즈' || model === 'BMW X4' || model === 'BMW i4') brand = 'BMW';
    else if (model === '벤츠 C클래스' || model === '벤츠 E클래스' || model === '벤츠 GLB' || model === '벤츠 EQS') brand = '메르세데스 벤츠';
    else if (model === '렉서스 ES' || model === '렉서스 RX' || model === '렉서스 LX') brand = '렉서스';
    else if (model === '아우디 A6') brand = '아우디';

    const activeEvents = state.marketEvents.filter(
      (e) => e.active && (e.affectedBrand === 'ALL' || e.affectedBrand === brand)
    );

    let totalAdjustment = 0;
    for (const evt of activeEvents) {
      let delta = evt.priceDelta;
      if (evt.percentChange && evt.percentChange > 0) {
        delta = Math.round(basePrice * (evt.percentChange / 100));
      }
      if (evt.priceChangeType === 'decrease') {
        totalAdjustment -= delta;
      } else {
        totalAdjustment += delta;
      }
    }

    const finalPrice = Math.max(1000000, basePrice + totalAdjustment);
    return {
      basePrice,
      finalPrice,
      totalAdjustment,
      activeEvents,
    };
  };

  const getPriceForModel = (model: CarModel): number => {
    return getModelPriceBreakdown(model).finalPrice;
  };

  return {
    ...state,
    officialPrice: state.officialPriceAvante, // legacy backwards compatibility
    currentUser,
    isDeveloper,
    getBasePriceForModel,
    getModelPriceBreakdown,
    getPriceForModel,

    // Developer Market Events Management
    createMarketEvent: (eventData: Omit<MarketEvent, 'id' | 'createdAt'>) => {
      const newEvent: MarketEvent = {
        ...eventData,
        id: createUniqueId('evt'),
        createdAt: new Date().toISOString(),
      };
      globalState = {
        ...globalState,
        marketEvents: [newEvent, ...globalState.marketEvents],
      };
      notify();
      return { success: true, event: newEvent };
    },

    toggleMarketEvent: (eventId: string) => {
      const target = globalState.marketEvents.find((e) => e.id === eventId);
      if (!target) return { success: false, message: '이벤트를 찾을 수 없습니다.' };
      globalState = {
        ...globalState,
        marketEvents: globalState.marketEvents.map((e) =>
          e.id === eventId ? { ...e, active: !e.active } : e
        ),
      };
      notify();
      return { success: true, active: !target.active };
    },

    deleteMarketEvent: (eventId: string) => {
      globalState = {
        ...globalState,
        marketEvents: globalState.marketEvents.filter((e) => e.id !== eventId),
      };
      notify();
      return { success: true };
    },

    // Theme Management
    setTheme: (theme: AppTheme) => {
      globalState = { ...globalState, theme };
      notify();
    },
    toggleTheme: () => {
      const next = globalState.theme === 'dark' ? 'light' : 'dark';
      globalState = { ...globalState, theme: next };
      notify();
    },

    // Auth & User Management
    registerUser: (nickname: string) => {
      const trimmed = nickname.trim();
      if (!trimmed) {
        return { success: false, message: '닉네임을 입력해주세요.' };
      }
      const exists = globalState.users.some(
        (u) => u.nickname.toLowerCase() === trimmed.toLowerCase()
      );
      if (exists) {
        return { success: false, message: '이미 사용 중인 닉네임입니다. 다른 닉네임을 사용해주세요.' };
      }

      const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      const newUser: User = {
        id: createUniqueId('user'),
        nickname: trimmed,
        role: 'user',
        socialRank: '평민', // user requirement: 처음엔 평민으로 시작함
        job: '평민(무직업)',
        balance: 10000000,
        registeredAt: new Date().toISOString(),
        avatarColor: randomColor,
      };

      const welcomeTx: TransactionRecord = {
        id: createUniqueId('tx-welcome'),
        userId: newUser.id,
        type: 'salary',
        title: '신규 평민 시민 환영 정착금',
        amount: 10000000,
        balanceAfter: 10000000,
        timestamp: new Date().toISOString(),
        details: '대발해제국 인생서버 최초 닉네임 등록 완료 축하금',
      };

      globalState = {
        ...globalState,
        users: [...globalState.users, newUser],
        currentUserId: newUser.id,
        transactions: [welcomeTx, ...globalState.transactions],
      };
      notify();
      return { success: true, user: newUser };
    },

    loginUser: (nickname: string) => {
      const trimmed = nickname.trim();
      const target = globalState.users.find(
        (u) => u.nickname.toLowerCase() === trimmed.toLowerCase()
      );
      if (!target) {
        return { success: false, message: '등록되지 않은 닉네임입니다. 먼저 회원가입을 해주세요.' };
      }
      globalState = {
        ...globalState,
        currentUserId: target.id,
      };
      notify();
      return { success: true, user: target };
    },

    switchUserById: (userId: string) => {
      if (globalState.users.some((u) => u.id === userId)) {
        globalState = {
          ...globalState,
          currentUserId: userId,
        };
        notify();
      }
    },

    // Emperor / Developer Controls: Social Rank Management (신분 품계 조정: 평민 <-> 황족)
    updateUserSocialRank: (targetUserId: string, newRank: SocialRank) => {
      const user = globalState.users.find((u) => u.id === targetUserId);
      if (!user) return { success: false, message: '시민을 찾을 수 없습니다.' };
      if (user.id === 'dev-master' && newRank !== '황제') {
        return { success: false, message: '황제의 위엄은 강등될 수 없습니다.' };
      }

      const prevRank = user.socialRank || '평민';
      const updatedUsers = globalState.users.map((u) =>
        u.id === targetUserId ? { ...u, socialRank: newRank } : u
      );

      let nextRoyalProfiles = { ...(globalState.royalProfiles || {}) };
      if (newRank === '황족' || newRank === '황제') {
        const existingProfile = nextRoyalProfiles[user.id];
        if (!existingProfile) {
          nextRoyalProfiles[user.id] = createDefaultRoyalProfile({ ...user, socialRank: newRank });
        } else {
          nextRoyalProfiles[user.id] = {
            ...existingProfile,
            royalTitle:
              newRank === '황제'
                ? '정1품 황태제·황태녀'
                : existingProfile.royalTitle === '준황족(공작후)'
                ? '정3품 군·현주'
                : existingProfile.royalTitle,
            petitionStatus: 'approved',
            updatedAt: new Date().toISOString(),
            lifeLogs: [
              {
                id: createUniqueId('rlog'),
                seasonLabel: formatRoyalSeasonLabel(existingProfile.seasonIndex),
                category: '작위·책봉' as const,
                title: `황제 어명 · ${newRank} 책봉`,
                summary: `황제 폐하의 친서로 [${newRank}] 품계에 올라 행주궁 황실 적통에 등재되었습니다.`,
                timestamp: new Date().toISOString(),
              },
              ...(existingProfile.lifeLogs || []),
            ].slice(0, 40),
          };
        }
      }

      const rankTx: TransactionRecord = {
        id: createUniqueId('tx-rank'),
        userId: user.id,
        type: 'salary',
        title: `황제 어명: 신분 품계 변동 [${prevRank} ➔ ${newRank}]`,
        amount: 0,
        balanceAfter: user.balance,
        timestamp: new Date().toISOString(),
        details: `황제 폐하의 친서로 ${user.nickname}님의 신분이 [${newRank}](으)로 ${
          newRank === '황족' ? '승급(책봉)' : '조정'
        }되었습니다.`,
      };

      globalState = {
        ...globalState,
        users: updatedUsers,
        royalProfiles: nextRoyalProfiles,
        transactions: [rankTx, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        message: `${user.nickname}님의 신분이 [${newRank}] 품계로 승급/조정되었습니다.`,
      };
    },

    // Commoner Job Selection & Company Job Board Work System
    updateUserJob: (targetUserId: string, newJob: CommonerJob) => {
      const user = globalState.users.find((u) => u.id === targetUserId);
      if (!user) return { success: false, message: '시민을 찾을 수 없습니다.' };

      const updatedUsers = globalState.users.map((u) =>
        u.id === targetUserId
          ? {
              ...u,
              job: newJob,
              employedPostingId: undefined,
              employedCompanyName: undefined,
              employedPosition: undefined,
              employedTerritory: undefined,
              employedScale: undefined,
              employedCategory: undefined,
              employedPayoutKRW: undefined,
            }
          : u
      );

      globalState = {
        ...globalState,
        users: updatedUsers,
      };
      notify();
      return {
        success: true,
        message: `${user.nickname}님의 직업이 [${newJob}](으)로 변경되었습니다. (근무 보수: ${COMMONER_JOB_PAYOUT_KRW.toLocaleString()}원 동일)`,
      };
    },

    hireFromJobPosting: (postingId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const posting = globalState.jobPostings.find((p) => p.id === postingId);
      if (!posting) return { success: false, message: '해당 채용 공고를 찾을 수 없습니다.' };

      const timestamp = new Date().toISOString();
      const updatedUsers = globalState.users.map((u) =>
        u.id === user.id
          ? {
              ...u,
              job: posting.mappedJob,
              employedPostingId: posting.id,
              employedCompanyName: posting.companyName,
              employedPosition: posting.positionTitle,
              employedTerritory: posting.territory,
              employedScale: posting.companyScale,
              employedCategory: posting.category,
              employedPayoutKRW: posting.payoutKRW,
            }
          : u
      );

      const hireTx: TransactionRecord = {
        id: createUniqueId('tx-hire'),
        userId: user.id,
        type: 'job_income',
        title: `${posting.badgeIcon} [${posting.companyName}] 즉시 취직 완료`,
        amount: 0,
        balanceAfter: user.balance,
        timestamp,
        details: `${posting.territory} · ${posting.companyScale} · ${posting.category} | ${posting.positionTitle} (${posting.payLabel})`,
      };

      globalState = {
        ...globalState,
        users: updatedUsers,
        transactions: [hireTx, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        posting,
        message: `🎉 [${posting.territory} · ${posting.companyName}] "${posting.positionTitle}" (${posting.category})에 즉시 취직되었습니다!`,
      };
    },

    resignCompanyJob: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const prevCompany = user.employedCompanyName || user.job || '직업';
      const fallbackJob: CommonerJob =
        user.role === 'developer' || user.socialRank === '황제' ? '황제' : '평민(무직업)';
      const updatedUsers = globalState.users.map((u) =>
        u.id === user.id
          ? {
              ...u,
              job: fallbackJob,
              employedPostingId: undefined,
              employedCompanyName: undefined,
              employedPosition: undefined,
              employedTerritory: undefined,
              employedScale: undefined,
              employedCategory: undefined,
              employedPayoutKRW: undefined,
            }
          : u
      );

      globalState = {
        ...globalState,
        users: updatedUsers,
      };
      notify();
      return {
        success: true,
        message:
          fallbackJob === '황제'
            ? `[${prevCompany}]에서 퇴사하고 본업인 [👑 황제] 직책으로 복귀했습니다.`
            : `[${prevCompany}]에서 퇴사하고 자유 시민(평민)으로 복귀했습니다.`,
      };
    },

    generateMoreJobPostings: () => {
      const freshPostings = buildFreshDynamicJobPostings(6);
      const nextList = [...freshPostings, ...globalState.jobPostings].slice(0, 60);
      globalState = {
        ...globalState,
        jobPostings: nextList,
      };
      notify();
      return {
        success: true,
        addedCount: freshPostings.length,
        message: `🔄 발해제국 & 대한민국 신규 채용·일용직·알바 공고 ${freshPostings.length}건을 새로 불러왔습니다!`,
      };
    },

    registerBusiness: (input: {
      kind: BusinessRegistrationKind;
      name: string;
      territory: JobPostingTerritory;
      location: string;
      scale: CompanyScale;
      industry: BusinessIndustry;
      icon: string;
      capitalKRW: number;
      projectSummary: string;
      hiringEnabled: boolean;
      hiringPosition?: string;
      hiringCategory?: JobPostingCategory;
      hiringPayoutKRW?: number;
      assumeOwnerJob?: boolean;
    }) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const trimmedName = input.name.trim();
      const trimmedLoc = input.location.trim();
      if (!trimmedName) {
        return { success: false, message: '기업명 / 상호명 / 사업명을 입력해주세요.' };
      }
      if (!trimmedLoc) {
        return { success: false, message: '사업장 소재지(주소)를 입력해주세요.' };
      }

      const safeCapital = Math.max(0, Math.floor(input.capitalKRW || 0));
      const isDev = user.role === 'developer';
      if (safeCapital > 0 && !isDev && user.balance < safeCapital) {
        return {
          success: false,
          message: `초기 투입 자본금이 부족합니다! (보유: ${user.balance.toLocaleString()}원 / 자본금: ${safeCapital.toLocaleString()}원)`,
        };
      }

      const now = new Date().toISOString();
      const bizId = createUniqueId('biz');
      const numA = Math.floor(100 + Math.random() * 899);
      const numC = Math.floor(10000 + Math.random() * 89999);
      const businessNumber =
        input.kind === '기업등록'
          ? `${numA}-81-${numC}`
          : input.kind === '자영업'
          ? `${numA}-24-${numC}`
          : `${input.territory === '발해제국' ? 'BAL' : 'KOR'}-APP-${Math.floor(1000 + Math.random() * 9000)}`;

      const baseRevenue =
        input.kind === '기업등록'
          ? 850000
          : input.kind === '사업신청'
          ? 780000
          : 580000;
      const capitalBonus = Math.min(800000, Math.floor(safeCapital * 0.015));
      const revenuePerCycleKRW = baseRevenue + capitalBonus;

      const resolvedScale: CompanyScale =
        input.kind === '자영업' ? '자영업' : input.scale;
      const resolvedHiringCat: JobPostingCategory = input.hiringCategory || (input.kind === '자영업' ? '알바' : '구인구직');
      const resolvedHiringPos =
        (input.hiringPosition || '').trim() ||
        (input.kind === '자영업' ? '매장 매니저 · 스태프' : '신입/경력 운영 매니저');
      const resolvedHiringPayout = Math.max(
        350000,
        Math.floor(input.hiringPayoutKRW || (resolvedHiringCat === '구인구직' ? 620000 : 500000))
      );

      let linkedPostingId: string | undefined;
      let nextJobPostings = globalState.jobPostings;

      if (input.hiringEnabled) {
        linkedPostingId = createUniqueId('job-biz');
        const newPosting: JobPosting = {
          id: linkedPostingId,
          territory: input.territory,
          location: trimmedLoc,
          companyName: trimmedName,
          companyScale: resolvedScale,
          isVirtualCompany: resolvedScale === '가상 기업',
          category: resolvedHiringCat,
          positionTitle: resolvedHiringPos,
          mappedJob: input.kind === '자영업' ? '자영업/개인사업' : '출퇴근러/생산직',
          payoutKRW: resolvedHiringPayout,
          payLabel: `1회 근무 ${resolvedHiringPayout.toLocaleString()}원`,
          badgeIcon: input.icon || '🏢',
          requirements: `${input.industry} · ${input.kind} 등록 정식 사업장`,
          description:
            input.projectSummary.trim() ||
            `${trimmedName}에서 ${resolvedHiringCat} 인재를 모집합니다.`,
          postedAgo: '방금 등록',
          urgent: true,
        };
        nextJobPostings = [newPosting, ...globalState.jobPostings];
      }

      const newBusiness: RegisteredBusiness = {
        id: bizId,
        businessNumber,
        kind: input.kind,
        name: trimmedName,
        ownerId: user.id,
        ownerNickname: user.nickname,
        territory: input.territory,
        location: trimmedLoc,
        scale: resolvedScale,
        industry: input.industry,
        icon: input.icon || (input.kind === '기업등록' ? '🏢' : input.kind === '자영업' ? '🏪' : '📑'),
        capitalKRW: safeCapital,
        revenuePerCycleKRW,
        projectSummary:
          input.projectSummary.trim() ||
          `${input.territory} ${input.industry} 분야 ${input.kind} 사업 운영`,
        hiringEnabled: input.hiringEnabled,
        hiringPosition: input.hiringEnabled ? resolvedHiringPos : undefined,
        hiringCategory: input.hiringEnabled ? resolvedHiringCat : undefined,
        hiringPayoutKRW: input.hiringEnabled ? resolvedHiringPayout : undefined,
        linkedPostingId,
        status: input.kind === '사업신청' ? '승인완료' : '영업중',
        totalEarnedKRW: 0,
        operationCount: 0,
        createdAt: now,
      };

      const nextBalance = isDev ? user.balance : user.balance - safeCapital;
      const updatedUsers = globalState.users.map((u) => {
        if (u.id !== user.id) return u;
        if (!input.assumeOwnerJob) {
          return { ...u, balance: nextBalance };
        }
        return {
          ...u,
          balance: nextBalance,
          job: '자영업/개인사업' as CommonerJob,
          employedPostingId: linkedPostingId || bizId,
          employedCompanyName: trimmedName,
          employedPosition:
            input.kind === '기업등록'
              ? '대표이사 (CEO)'
              : input.kind === '자영업'
              ? '자영업 대표 사장님'
              : '사업 총괄 책임자',
          employedTerritory: input.territory,
          employedScale: resolvedScale,
          employedCategory: '구인구직' as JobPostingCategory,
          employedPayoutKRW: revenuePerCycleKRW,
        };
      });

      const tx: TransactionRecord = {
        id: createUniqueId('tx-biz-reg'),
        userId: user.id,
        type: 'business_revenue',
        title: `${newBusiness.icon} [${input.kind}] ${trimmedName} 등록 완료`,
        amount: safeCapital === 0 ? 0 : -safeCapital,
        balanceAfter: nextBalance,
        timestamp: now,
        details: `사업자번호 ${businessNumber} · ${input.territory} · ${input.industry}${
          input.hiringEnabled ? ' (채용관 자동 게시)' : ''
        }`,
      };

      globalState = {
        ...globalState,
        users: updatedUsers,
        businesses: [newBusiness, ...globalState.businesses],
        jobPostings: nextJobPostings,
        transactions: [tx, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        business: newBusiness,
        message: `${newBusiness.icon} [${input.kind}] "${trimmedName}" 등록 및 사업자번호(${businessNumber}) 발급이 완료되었습니다!${
          input.hiringEnabled ? ' (채용관에도 공고가 자동 등록되었습니다)' : ''
        }`,
      };
    },

    operateBusiness: (businessId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const biz = globalState.businesses.find((b) => b.id === businessId);
      if (!biz) return { success: false, message: '해당 사업장을 찾을 수 없습니다.' };

      const isDev = user.role === 'developer';
      if (biz.ownerId !== user.id && !isDev) {
        return { success: false, message: '본인이 등록한 기업·자영업·사업만 영업 정산할 수 있습니다.' };
      }

      const earned = biz.revenuePerCycleKRW;
      const taxCalc = computeWithholdingTax(user, earned, globalState.taxSettings);
      const netEarned = taxCalc.netAmount;
      const nextBalance = isDev ? user.balance : user.balance + netEarned;
      const now = new Date().toISOString();

      const updatedBusinesses = globalState.businesses.map((b) =>
        b.id === businessId
          ? {
              ...b,
              operationCount: b.operationCount + 1,
              totalEarnedKRW: b.totalEarnedKRW + earned,
            }
          : b
      );

      const grossBalanceAfter = isDev ? user.balance : user.balance + earned;
      const tx: TransactionRecord = {
        id: createUniqueId('tx-biz-op'),
        userId: user.id,
        type: 'business_revenue',
        title: `${biz.icon} [${biz.name}] ${biz.kind === '자영업' ? '일매출 정산' : biz.kind === '사업신청' ? '사업 성과금 정산' : '법인 영업 수익'}`,
        amount: earned,
        balanceAfter: grossBalanceAfter,
        timestamp: now,
        details: `${biz.territory} · ${biz.industry} (${biz.operationCount + 1}회차 정산)`,
      };

      const txs: TransactionRecord[] = [tx];
      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-wh-biz'),
          userId: user.id,
          type: 'tax_withheld',
          title: `사업소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: nextBalance,
          timestamp: now,
          details: `[${biz.name}] 정산액 ${earned.toLocaleString()}원 중 국세청 원천징수 납부`,
        });
      }

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        businesses: updatedBusinesses,
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        earned: netEarned,
        grossEarned: earned,
        taxWithheld: taxCalc.taxAmount,
        message:
          taxCalc.taxAmount > 0
            ? `${biz.icon} [${biz.name}] 정산 완료! 세전 ${earned.toLocaleString()}원 - 원천징수세 ${taxCalc.taxAmount.toLocaleString()}원 = 실수령 +${netEarned.toLocaleString()}원 입금`
            : `${biz.icon} [${biz.name}] 영업 정산 완료! +${earned.toLocaleString()}원이 입금되었습니다.`,
      };
    },

    toggleBusinessHiring: (businessId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const biz = globalState.businesses.find((b) => b.id === businessId);
      if (!biz) return { success: false, message: '해당 사업장을 찾을 수 없습니다.' };
      if (biz.ownerId !== user.id && user.role !== 'developer') {
        return { success: false, message: '대표자 본인만 채용 공고 상태를 변경할 수 있습니다.' };
      }

      if (biz.hiringEnabled && biz.linkedPostingId) {
        globalState = {
          ...globalState,
          businesses: globalState.businesses.map((b) =>
            b.id === businessId ? { ...b, hiringEnabled: false } : b
          ),
          jobPostings: globalState.jobPostings.filter((p) => p.id !== biz.linkedPostingId),
        };
        notify();
        return { success: true, message: `[${biz.name}] 채용 공고 게시를 중단했습니다.` };
      }

      const newPostingId = createUniqueId('job-biz');
      const cat: JobPostingCategory = biz.hiringCategory || (biz.kind === '자영업' ? '알바' : '구인구직');
      const pos = biz.hiringPosition || (biz.kind === '자영업' ? '매장 매니저 · 알바' : '운영 실무 매니저');
      const payout = biz.hiringPayoutKRW || 580000;
      const newPosting: JobPosting = {
        id: newPostingId,
        territory: biz.territory,
        location: biz.location,
        companyName: biz.name,
        companyScale: biz.scale,
        isVirtualCompany: biz.scale === '가상 기업',
        category: cat,
        positionTitle: pos,
        mappedJob: biz.kind === '자영업' ? '자영업/개인사업' : '출퇴근러/생산직',
        payoutKRW: payout,
        payLabel: `1회 근무 ${payout.toLocaleString()}원`,
        badgeIcon: biz.icon,
        requirements: `${biz.industry} · ${biz.kind} 정식 사업장`,
        description: biz.projectSummary,
        postedAgo: '방금 게시',
        urgent: true,
      };

      globalState = {
        ...globalState,
        businesses: globalState.businesses.map((b) =>
          b.id === businessId
            ? {
                ...b,
                hiringEnabled: true,
                hiringCategory: cat,
                hiringPosition: pos,
                hiringPayoutKRW: payout,
                linkedPostingId: newPostingId,
              }
            : b
        ),
        jobPostings: [newPosting, ...globalState.jobPostings],
      };
      notify();
      return {
        success: true,
        message: `📢 [${biz.name}] 채용 공고가 구인구직·일용직·알바 채용관에 게시되었습니다!`,
      };
    },

    deleteBusiness: (businessId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const biz = globalState.businesses.find((b) => b.id === businessId);
      if (!biz) return { success: false, message: '해당 사업장을 찾을 수 없습니다.' };
      if (biz.ownerId !== user.id && user.role !== 'developer') {
        return { success: false, message: '대표자 또는 황제만 폐업·해지할 수 있습니다.' };
      }

      globalState = {
        ...globalState,
        businesses: globalState.businesses.filter((b) => b.id !== businessId),
        jobPostings: biz.linkedPostingId
          ? globalState.jobPostings.filter((p) => p.id !== biz.linkedPostingId)
          : globalState.jobPostings,
      };
      notify();
      return { success: true, message: `[${biz.name}] 사업자 등록이 해지(폐업)되었습니다.` };
    },

    performCommonerJobWork: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, earned: 0, job: '평민(무직업)' as CommonerJob, message: '로그인이 필요합니다.' };

      const currentJob: CommonerJob = user.job || '평민(무직업)';
      const jobMeta = COMMONER_JOBS.find((j) => j.id === currentJob) || COMMONER_JOBS[0];
      const isCompanyEmployed = Boolean(user.employedCompanyName && user.employedPayoutKRW);
      const payout = isCompanyEmployed ? (user.employedPayoutKRW as number) : COMMONER_JOB_PAYOUT_KRW;
      const isDev = user.role === 'developer';
      const taxCalc = computeWithholdingTax(user, payout, globalState.taxSettings);
      const netPayout = taxCalc.netAmount;
      const updatedBalance = isDev ? user.balance : user.balance + netPayout;
      const timestamp = new Date().toISOString();

      const txTitle = isCompanyEmployed
        ? `${user.employedTerritory === '발해제국' ? '👑' : '🇰🇷'} [${user.employedCompanyName}] ${user.employedPosition} 급여 정산`
        : `${jobMeta.icon} [${currentJob}] 근무 수당 정산`;

      const txDetails = isCompanyEmployed
        ? `${user.employedTerritory} · ${user.employedScale} · ${user.employedCategory} | 근무 완료 보수 +${payout.toLocaleString()}원 지급`
        : `${jobMeta.actionLabel} (전 직종 동일 보수 ${payout.toLocaleString()}원 지급)`;

      const grossBalanceAfter = isDev ? user.balance : user.balance + payout;
      const jobTx: TransactionRecord = {
        id: createUniqueId('tx-job'),
        userId: user.id,
        type: 'job_income',
        title: txTitle,
        amount: payout,
        balanceAfter: grossBalanceAfter,
        timestamp,
        details: txDetails,
      };

      const txs: TransactionRecord[] = [jobTx];
      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-wh-job'),
          userId: user.id,
          type: 'tax_withheld',
          title: `근로소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `급여 ${payout.toLocaleString()}원 중 국세청 원천징수 납부`,
        });
      }

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: updatedBalance } : u
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        earned: netPayout,
        grossEarned: payout,
        taxWithheld: taxCalc.taxAmount,
        job: currentJob,
        message: isCompanyEmployed
          ? taxCalc.taxAmount > 0
            ? `💼 [${user.employedCompanyName}] 근무 완료! 세전 ${payout.toLocaleString()}원 - 원천징수 ${taxCalc.taxAmount.toLocaleString()}원 = 실수령 +${netPayout.toLocaleString()}원 입금`
            : `💼 [${user.employedCompanyName}] ${user.employedPosition} 근무 완료! +${netPayout.toLocaleString()}원이 입금되었습니다.`
          : taxCalc.taxAmount > 0
          ? `${jobMeta.icon} [${currentJob}] 완료! 세전 ${payout.toLocaleString()}원 - 세금 ${taxCalc.taxAmount.toLocaleString()}원 = 실수령 +${netPayout.toLocaleString()}원 입금`
          : `${jobMeta.icon} [${currentJob}] ${jobMeta.actionLabel}! +${netPayout.toLocaleString()}원이 입금되었습니다.`,
      };
    },

    // Emperor Controls: Official Car Prices for all models
    updateOfficialPrice: (newPrice: number, model: CarModel = '현대 아반떼') => {
      if (newPrice <= 0) return { success: false, message: '0원 이하로는 설정할 수 없습니다.' };
      const floored = Math.floor(newPrice);
      if (model === '현대 아이오닉5') {
        globalState = { ...globalState, officialPriceIoniq5: floored };
      } else if (model === '현대 아이오닉6') {
        globalState = { ...globalState, officialPriceIoniq6: floored };
      } else if (model === '현대 아이오닉9') {
        globalState = { ...globalState, officialPriceIoniq9: floored };
      } else if (model === '현대 쏘나타') {
        globalState = { ...globalState, officialPriceSonata: floored };
      } else if (model === '현대 그랜저') {
        globalState = { ...globalState, officialPriceGrandeur: floored };
      } else if (model === '현대 투싼') {
        globalState = { ...globalState, officialPriceTucson: floored };
      } else if (model === '현대 싼타페') {
        globalState = { ...globalState, officialPriceSantafe: floored };
      } else if (model === '현대 팰리세이드') {
        globalState = { ...globalState, officialPricePalisade: floored };
      } else if (model === '현대 스타리아') {
        globalState = { ...globalState, officialPriceStaria: floored };
      } else if (model === '현대 캐스퍼') {
        globalState = { ...globalState, officialPriceCasper: floored };
      } else if (model === '현대 쏘나타 택시') {
        globalState = { ...globalState, officialPriceSonataTaxi: floored };
      } else if (model === '현대 유니버스') {
        globalState = { ...globalState, officialPriceUniverse: floored };
      } else if (model === '스카니아 투어링') {
        globalState = { ...globalState, officialPriceScaniaTouring: floored };
      } else if (model === '볼보 9700') {
        globalState = { ...globalState, officialPriceVolvo9700: floored };
      } else if (model === '만 라이온스 코치') {
        globalState = { ...globalState, officialPriceManLionsCoach: floored };
      } else if (model === 'EM오토 NO.1') {
        globalState = { ...globalState, officialPriceEmNo1: floored };
      } else if (model === 'EM오토 NO.0') {
        globalState = { ...globalState, officialPriceEmNo0: floored };
      } else if (model === 'EM오토 NO.2') {
        globalState = { ...globalState, officialPriceEmNo2: floored };
      } else if (model === 'EM오토 NO.3') {
        globalState = { ...globalState, officialPriceEmNo3: floored };
      } else if (model === '기아 모닝') {
        globalState = { ...globalState, officialPriceMorning: floored };
      } else if (model === '기아 셀토스') {
        globalState = { ...globalState, officialPriceSeltos: floored };
      } else if (model === '기아 EV4') {
        globalState = { ...globalState, officialPriceEv4: floored };
      } else if (model === '기아 PV5') {
        globalState = { ...globalState, officialPricePv5: floored };
      } else if (model === 'BYD 돌핀') {
        globalState = { ...globalState, officialPriceBydDolphin: floored };
      } else if (model === 'BYD 아토 3') {
        globalState = { ...globalState, officialPriceBydAtto3: floored };
      } else if (model === 'BYD 씨라이언 06 DM-i') {
        globalState = { ...globalState, officialPriceBydSealion06: floored };
      } else if (model === 'BYD 씰') {
        globalState = { ...globalState, officialPriceBydSeal: floored };
      } else if (model === 'BYD 씨라이언 7') {
        globalState = { ...globalState, officialPriceBydSealion7: floored };
      } else if (model === '지커 7X') {
        globalState = { ...globalState, officialPriceZeekr7x: floored };
      } else if (model === '지커 007GT') {
        globalState = { ...globalState, officialPriceZeekr007Gt: floored };
      } else if (model === 'MG ZS EV') {
        globalState = { ...globalState, officialPriceMgZsEv: floored };
      } else if (model === '위안청 쎄아') {
        globalState = { ...globalState, officialPriceYuanchengSea: floored };
      } else if (model === '르노 그랑 콜레오스') {
        globalState = { ...globalState, officialPriceGrandKoleos: floored };
      } else if (model === '르노 필랑트') {
        globalState = { ...globalState, officialPriceFilante: floored };
      } else if (model === '르노 아르카나') {
        globalState = { ...globalState, officialPriceArkana: floored };
      } else if (model === '쉐보레 트랙스 크로스오버') {
        globalState = { ...globalState, officialPriceTrax: floored };
      } else if (model === '쉐보레 트레일블레이저') {
        globalState = { ...globalState, officialPriceTrailblazer: floored };
      } else if (model === '뷰익 엘렉트라 E7') {
        globalState = { ...globalState, officialPriceElectra: floored };
      } else if (model === '포드 익스플로러') {
        globalState = { ...globalState, officialPriceFord: floored };
      } else if (model === '폭스바겐 아틀라스') {
        globalState = { ...globalState, officialPriceAtlas: floored };
      } else if (model === '폭스바겐 골프') {
        globalState = { ...globalState, officialPriceGolf: floored };
      } else if (model === '폭스바겐 ID.4') {
        globalState = { ...globalState, officialPriceId4: floored };
      } else if (model === '폭스바겐 ID.5') {
        globalState = { ...globalState, officialPriceId5: floored };
      } else if (model === '토요타 캠리') {
        globalState = { ...globalState, officialPriceCamry: floored };
      } else if (model === '토요타 프리우스') {
        globalState = { ...globalState, officialPricePrius: floored };
      } else if (model === '토요타 라브4') {
        globalState = { ...globalState, officialPriceRav4: floored };
      } else if (model === '토요타 타코마') {
        globalState = { ...globalState, officialPriceTacoma: floored };
      } else if (model === '토요타 시에나') {
        globalState = { ...globalState, officialPriceSienna: floored };
      } else if (model === '토요타 알파드') {
        globalState = { ...globalState, officialPriceAlphard: floored };
      } else if (model === '토요타 크라운') {
        globalState = { ...globalState, officialPriceCrown: floored };
      } else if (model === '혼다 PCX') {
        globalState = { ...globalState, officialPricePcx: floored };
      } else if (model === '혼다 어코드') {
        globalState = { ...globalState, officialPriceAccord: floored };
      } else if (model === '혼다 CR-V') {
        globalState = { ...globalState, officialPriceCrv: floored };
      } else if (model === '혼다 파일럿') {
        globalState = { ...globalState, officialPricePilot: floored };
      } else if (model === 'GMC 아카디아') {
        globalState = { ...globalState, officialPriceAcadia: floored };
      } else if (model === 'GMC 시에라') {
        globalState = { ...globalState, officialPriceSierra: floored };
      } else if (model === 'GMC 캐니언') {
        globalState = { ...globalState, officialPriceCanyon: floored };
      } else if (model === 'GMC 허머EV') {
        globalState = { ...globalState, officialPriceHummerEv: floored };
      } else if (model === '캐딜락 에스컬레이드') {
        globalState = { ...globalState, officialPriceEscalade: floored };
      } else if (model === '테슬라 모델3 하이랜드') {
        globalState = { ...globalState, officialPriceModel3: floored };
      } else if (model === '테슬라 모델 Y') {
        globalState = { ...globalState, officialPriceModelY: floored };
      } else if (model === 'BMW 5시리즈') {
        globalState = { ...globalState, officialPriceBmw5: floored };
      } else if (model === 'BMW X4') {
        globalState = { ...globalState, officialPriceBmwX4: floored };
      } else if (model === 'BMW i4') {
        globalState = { ...globalState, officialPriceBmwI4: floored };
      } else if (model === '벤츠 C클래스') {
        globalState = { ...globalState, officialPriceBenzCClass: floored };
      } else if (model === '벤츠 E클래스') {
        globalState = { ...globalState, officialPriceBenzEClass: floored };
      } else if (model === '벤츠 GLB') {
        globalState = { ...globalState, officialPriceBenzGlb: floored };
      } else if (model === '벤츠 EQS') {
        globalState = { ...globalState, officialPriceBenzEqs: floored };
      } else if (model === '렉서스 ES') {
        globalState = { ...globalState, officialPriceLexusEs: floored };
      } else if (model === '렉서스 RX') {
        globalState = { ...globalState, officialPriceLexusRx: floored };
      } else if (model === '렉서스 LX') {
        globalState = { ...globalState, officialPriceLexusLx: floored };
      } else if (model === '아우디 A6') {
        globalState = { ...globalState, officialPriceAudiA6: floored };
      } else {
        globalState = { ...globalState, officialPriceAvante: floored };
      }
      notify();
      return { success: true, price: floored, model };
    },

    // Emperor Controls: Imperial Grants (하사금 / 월급)
    giveSalaryToAll: (amount: number, memo = '황제 폐하 전 시민 하사금 지급') => {
      if (amount <= 0) return { success: false, message: '월급 액수는 0원보다 커야 합니다.' };

      const timestamp = new Date().toISOString();
      const updatedUsers = globalState.users.map((u) => {
        if (u.role === 'developer') return u;
        return { ...u, balance: u.balance + amount };
      });

      const newSalaryLog: SalaryLog = {
        id: createUniqueId('sal'),
        targetUserId: 'ALL',
        targetNickname: '전체 유저 일괄',
        amount,
        timestamp,
        memo,
      };

      const newTxs: TransactionRecord[] = globalState.users
        .filter((u) => u.role !== 'developer')
        .map((u) => ({
          id: createUniqueId(`tx-sal-${u.id}`),
          userId: u.id,
          type: 'salary',
          title: '개발자 월급 입금',
          amount,
          balanceAfter: u.balance + amount,
          timestamp,
          details: memo,
        }));

      globalState = {
        ...globalState,
        users: updatedUsers,
        salaryLogs: [newSalaryLog, ...globalState.salaryLogs],
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();
      return { success: true, count: updatedUsers.length - 1, amount };
    },

    giveSalaryToUser: (targetUserId: string, amount: number, memo = '개발자 특별 월급 지급') => {
      if (amount <= 0) return { success: false, message: '월급 액수는 0원보다 커야 합니다.' };
      const target = globalState.users.find((u) => u.id === targetUserId);
      if (!target) return { success: false, message: '대상 유저를 찾을 수 없습니다.' };

      const timestamp = new Date().toISOString();
      const updatedUsers = globalState.users.map((u) => {
        if (u.id === targetUserId) {
          return { ...u, balance: u.balance + amount };
        }
        return u;
      });

      const newSalaryLog: SalaryLog = {
        id: createUniqueId('sal'),
        targetUserId: target.id,
        targetNickname: target.nickname,
        amount,
        timestamp,
        memo,
      };

      const newTx: TransactionRecord = {
        id: createUniqueId('tx-sal'),
        userId: target.id,
        type: 'salary',
        title: '개발자 개인 월급 입금',
        amount,
        balanceAfter: target.balance + amount,
        timestamp,
        details: memo,
      };

      globalState = {
        ...globalState,
        users: updatedUsers,
        salaryLogs: [newSalaryLog, ...globalState.salaryLogs],
        transactions: [newTx, ...globalState.transactions],
      };
      notify();
      return { success: true, targetNickname: target.nickname, amount };
    },

    // Buy New Car from Official Showroom
    buyNewCar: (
      brand: CarBrand,
      model: CarModel,
      colorName: string,
      colorHex: string,
      trim: string,
      customPlate?: string,
      powertrain?: 'ICE' | 'HEV' | 'PHEV' | 'EV',
      taxiLicenseType?: '개인택시' | '법인택시',
      intercityBusLicenseType?: '시외직통 우등 (28석)' | '시외직통 프리미엄 (21석)'
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      // Effective price with developer events applied!
      const price = getPriceForModel(model);
      let prefixVin = 'VIN-HY-AVT';
      if (model === '현대 아이오닉5') {
        prefixVin = 'VIN-HY-IQ5';
      } else if (model === '현대 아이오닉6') {
        prefixVin = 'VIN-HY-IQ6';
      } else if (model === '현대 아이오닉9') {
        prefixVin = 'VIN-HY-IQ9';
      } else if (model === '현대 쏘나타') {
        prefixVin = 'VIN-HY-SNT';
      } else if (model === '현대 그랜저') {
        prefixVin = 'VIN-HY-GDR';
      } else if (model === '현대 투싼') {
        prefixVin = 'VIN-HY-TCS';
      } else if (model === '현대 싼타페') {
        prefixVin = 'VIN-HY-STF';
      } else if (model === '현대 팰리세이드') {
        prefixVin = 'VIN-HY-PLS';
      } else if (model === '현대 스타리아') {
        prefixVin = 'VIN-HY-STR';
      } else if (model === '현대 캐스퍼') {
        prefixVin = 'VIN-HY-CSP';
      } else if (model === '현대 쏘나타 택시') {
        prefixVin = 'VIN-HY-TXI';
      } else if (model === '현대 유니버스') {
        prefixVin = 'VIN-HY-UNV';
      } else if (model === '스카니아 투어링') {
        prefixVin = 'VIN-SCN-TRG';
      } else if (model === '볼보 9700') {
        prefixVin = 'VIN-VLV-970';
      } else if (model === '만 라이온스 코치') {
        prefixVin = 'VIN-MAN-LCH';
      } else if (model === 'EM오토 NO.1') {
        prefixVin = 'VIN-EM-NO1';
      } else if (model === 'EM오토 NO.0') {
        prefixVin = 'VIN-EM-NO0';
      } else if (model === 'EM오토 NO.2') {
        prefixVin = 'VIN-EM-NO2';
      } else if (model === 'EM오토 NO.3') {
        prefixVin = 'VIN-EM-NO3';
      } else if (model === '기아 모닝') {
        prefixVin = 'VIN-KIA-MRN';
      } else if (model === '기아 셀토스') {
        prefixVin = 'VIN-KIA-SLT';
      } else if (model === '기아 EV4') {
        prefixVin = 'VIN-KIA-EV4';
      } else if (model === '기아 PV5') {
        prefixVin = 'VIN-KIA-PV5';
      } else if (model === 'BYD 돌핀') {
        prefixVin = 'VIN-BYD-DLP';
      } else if (model === 'BYD 아토 3') {
        prefixVin = 'VIN-BYD-AT3';
      } else if (model === 'BYD 씨라이언 06 DM-i') {
        prefixVin = 'VIN-BYD-SL6';
      } else if (model === 'BYD 씰') {
        prefixVin = 'VIN-BYD-SEL';
      } else if (model === 'BYD 씨라이언 7') {
        prefixVin = 'VIN-BYD-SL7';
      } else if (model === '지커 7X') {
        prefixVin = 'VIN-ZKR-07X';
      } else if (model === '지커 007GT') {
        prefixVin = 'VIN-ZKR-007';
      } else if (model === 'MG ZS EV') {
        prefixVin = 'VIN-MG-ZSE';
      } else if (model === '위안청 쎄아') {
        prefixVin = 'VIN-YC-SEA';
      } else if (model === '르노 그랑 콜레오스') {
        prefixVin = 'VIN-RN-KOL';
      } else if (model === '르노 필랑트') {
        prefixVin = 'VIN-RN-FIL';
      } else if (model === '르노 아르카나') {
        prefixVin = 'VIN-RN-ARK';
      } else if (model === '쉐보레 트랙스 크로스오버') {
        prefixVin = 'VIN-CH-TRX';
      } else if (model === '쉐보레 트레일블레이저') {
        prefixVin = 'VIN-CH-TRB';
      } else if (model === '뷰익 엘렉트라 E7') {
        prefixVin = 'VIN-BK-ELE';
      } else if (model === '포드 익스플로러') {
        prefixVin = 'VIN-FD-EXP';
      } else if (model === '폭스바겐 아틀라스') {
        prefixVin = 'VIN-VW-ATL';
      } else if (model === '폭스바겐 골프') {
        prefixVin = 'VIN-VW-GLF';
      } else if (model === '폭스바겐 ID.4') {
        prefixVin = 'VIN-VW-ID4';
      } else if (model === '폭스바겐 ID.5') {
        prefixVin = 'VIN-VW-ID5';
      } else if (model === '토요타 캠리') {
        prefixVin = 'VIN-TYT-CMR';
      } else if (model === '토요타 프리우스') {
        prefixVin = 'VIN-TYT-PRS';
      } else if (model === '토요타 라브4') {
        prefixVin = 'VIN-TYT-RV4';
      } else if (model === '토요타 타코마') {
        prefixVin = 'VIN-TYT-TCM';
      } else if (model === '토요타 시에나') {
        prefixVin = 'VIN-TYT-SNA';
      } else if (model === '토요타 알파드') {
        prefixVin = 'VIN-TYT-ALP';
      } else if (model === '토요타 크라운') {
        prefixVin = 'VIN-TYT-CRN';
      } else if (model === '혼다 PCX') {
        prefixVin = 'VIN-HND-PCX';
      } else if (model === '혼다 어코드') {
        prefixVin = 'VIN-HND-ACD';
      } else if (model === '혼다 CR-V') {
        prefixVin = 'VIN-HND-CRV';
      } else if (model === '혼다 파일럿') {
        prefixVin = 'VIN-HND-PLT';
      } else if (model === 'GMC 아카디아') {
        prefixVin = 'VIN-GMC-ACA';
      } else if (model === 'GMC 시에라') {
        prefixVin = 'VIN-GMC-SRA';
      } else if (model === 'GMC 캐니언') {
        prefixVin = 'VIN-GMC-CNY';
      } else if (model === 'GMC 허머EV') {
        prefixVin = 'VIN-GMC-HMR';
      } else if (model === '캐딜락 에스컬레이드') {
        prefixVin = 'VIN-CAD-ESC';
      } else if (model === '테슬라 모델3 하이랜드') {
        prefixVin = 'VIN-TSL-M3H';
      } else if (model === '테슬라 모델 Y') {
        prefixVin = 'VIN-TSL-MDY';
      } else if (model === 'BMW 5시리즈') {
        prefixVin = 'VIN-BMW-5SR';
      } else if (model === 'BMW X4') {
        prefixVin = 'VIN-BMW-X4S';
      } else if (model === 'BMW i4') {
        prefixVin = 'VIN-BMW-I4E';
      } else if (model === '벤츠 C클래스') {
        prefixVin = 'VIN-MBZ-CCL';
      } else if (model === '벤츠 E클래스') {
        prefixVin = 'VIN-MBZ-ECL';
      } else if (model === '벤츠 GLB') {
        prefixVin = 'VIN-MBZ-GLB';
      } else if (model === '벤츠 EQS') {
        prefixVin = 'VIN-MBZ-EQS';
      } else if (model === '렉서스 ES') {
        prefixVin = 'VIN-LEX-ES8';
      } else if (model === '렉서스 RX') {
        prefixVin = 'VIN-LEX-RX5';
      } else if (model === '렉서스 LX') {
        prefixVin = 'VIN-LEX-LX5';
      } else if (model === '아우디 A6') {
        prefixVin = 'VIN-AUD-A6S';
      }

      const isDev = user.role === 'developer';
      const acqTaxCalc = isDev
        ? { taxAmount: 0, effectiveRatePct: 0 }
        : computeAcquisitionTax(user, price, globalState.taxSettings.carAcquisitionTaxRatePct, globalState.taxSettings);
      const acqTax = acqTaxCalc.taxAmount;
      const totalRequired = price + acqTax;

      if (!isDev && user.balance < totalRequired) {
        return {
          success: false,
          message:
            acqTax > 0
              ? `잔액이 부족합니다! (보유: ${user.balance.toLocaleString()}원 / 차량가 ${price.toLocaleString()}원 + 취득세 ${acqTax.toLocaleString()}원 = ${totalRequired.toLocaleString()}원)`
              : `잔액이 부족합니다! (현재 잔액: ${user.balance.toLocaleString()}원 / 차량 가격: ${price.toLocaleString()}원)`,
        };
      }

      const isTaxiVehicle = model === '현대 쏘나타 택시' || Boolean(taxiLicenseType);
      const isBusVehicle =
        model === '현대 유니버스' ||
        model === '스카니아 투어링' ||
        model === '볼보 9700' ||
        model === '만 라이온스 코치' ||
        Boolean(intercityBusLicenseType);
      const randomPlateDigits = Math.floor(1000 + Math.random() * 9000);
      const hangulLetters = isTaxiVehicle || isBusVehicle
        ? ['바', '사', '아', '자']
        : ['가', '나', '다', '라', '마', '발', '해', '도', '로', '하', '호', '고', '양'];
      const randomLetter = hangulLetters[Math.floor(Math.random() * hangulLetters.length)];
      const prefixDigits = isBusVehicle
        ? Math.floor(70 + Math.random() * 9)
        : Math.floor(10 + Math.random() * 89);
      const generatedPlate =
        customPlate ||
        (isBusVehicle
          ? `고양${prefixDigits}${randomLetter} ${randomPlateDigits}`
          : isTaxiVehicle
          ? `고양${prefixDigits}${randomLetter} ${randomPlateDigits}`
          : `${prefixDigits}${randomLetter} ${randomPlateDigits}`);

      const resolvedPowertrain = powertrain || getVehiclePowertrain(model, trim);
      const resolvedTaxiType = isTaxiVehicle ? taxiLicenseType || '개인택시' : undefined;
      const resolvedBusType = isBusVehicle
        ? intercityBusLicenseType || '시외직통 우등 (28석)'
        : undefined;

      const newCar: OwnedCar = {
        id: createUniqueId(prefixVin),
        ownerId: user.id,
        brand,
        model,
        plateNumber: generatedPlate,
        colorName,
        colorHex,
        trim,
        powertrain: resolvedPowertrain,
        ...(isTaxiVehicle ? { isTaxi: true, taxiLicenseType: resolvedTaxiType } : {}),
        ...(isBusVehicle ? { isIntercityBus: true, intercityBusLicenseType: resolvedBusType } : {}),
        purchasePrice: price,
        purchaseDate: new Date().toISOString(),
        mileageKm: 0,
        isListedForSale: false,
      };

      const balanceAfterPrice = isDev ? user.balance : user.balance - price;
      const newBalance = isDev ? user.balance : user.balance - totalRequired;
      const updatedUsers = globalState.users.map((u) => {
        if (u.id === user.id) {
          return { ...u, balance: newBalance };
        }
        return u;
      });

      const nowIso = new Date().toISOString();
      const tx: TransactionRecord = {
        id: createUniqueId('tx-car-buy'),
        userId: user.id,
        type: 'car_buy',
        title: isBusVehicle
          ? `🚌 ${model} 시외버스 출고 (${newCar.plateNumber})`
          : isTaxiVehicle
          ? `🚖 ${model} 영업용 택시 출고 (${newCar.plateNumber})`
          : `${model} 신차 출고 (${newCar.plateNumber})`,
        amount: -price,
        balanceAfter: balanceAfterPrice,
        timestamp: nowIso,
        details: isBusVehicle
          ? `${brand} 시외버스구매란 출고 [${resolvedBusType} · ${trim} / ${colorName}]`
          : isTaxiVehicle
          ? `${brand} 택시구매란 출고 [${resolvedTaxiType} · ${trim} / ${colorName}]`
          : `${brand} 공식 플래그십 전시장 출고 [${trim} / ${colorName}]`,
      };

      const txs: TransactionRecord[] = [tx];
      if (acqTax > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-car'),
          userId: user.id,
          type: 'tax_payment',
          title: `신차 취득세 납부 (${model} · ${acqTaxCalc.effectiveRatePct}%)`,
          amount: -acqTax,
          balanceAfter: newBalance,
          timestamp: nowIso,
          details: `차량가 ${price.toLocaleString()}원 × 취득세율 ${acqTaxCalc.effectiveRatePct}% 국세청 징수`,
        });
      }

      globalState = {
        ...globalState,
        users: updatedUsers,
        ownedCars: [newCar, ...globalState.ownedCars],
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + acqTax,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return { success: true, car: newCar, taxPaid: acqTax, totalPaid: totalRequired };
    },

    // Drive Car (Increase Mileage & gradual realistic wear)
    driveCar: (carId: string, addKm = 50) => {
      const car = globalState.ownedCars.find((c) => c.id === carId);
      if (!car) return;
      const wearDrop = Math.max(1, Math.round(addKm * 0.04));
      const nextCondition = Math.max(5, (car.conditionPercent ?? 100) - wearDrop);
      globalState = {
        ...globalState,
        ownedCars: globalState.ownedCars.map((c) =>
          c.id === carId
            ? {
                ...c,
                mileageKm: c.mileageKm + addKm,
                conditionPercent: nextCondition,
              }
            : c
        ),
      };
      notify();
    },

    // Used Market: List Owned Car For Sale
    listCarForSale: (carId: string, askingPrice: number, description: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const car = globalState.ownedCars.find((c) => c.id === carId && c.ownerId === user.id);
      if (!car) return { success: false, message: '본인 소유의 차량만 판매 등록할 수 있습니다.' };
      if (car.isListedForSale) return { success: false, message: '이미 장터에 등록된 차량입니다.' };
      if (askingPrice <= 0) return { success: false, message: '판매 희망가는 0원보다 커야 합니다.' };

      const listingId = createUniqueId('list');
      const newListing: UsedListing = {
        id: listingId,
        carId: car.id,
        sellerId: user.id,
        sellerNickname: user.nickname,
        car: { ...car, isListedForSale: true, listingId },
        price: Math.floor(askingPrice),
        description: description.trim() || `${car.model} 중고 매물입니다.`,
        createdAt: new Date().toISOString(),
        isSold: false,
      };

      globalState = {
        ...globalState,
        ownedCars: globalState.ownedCars.map((c) =>
          c.id === car.id ? { ...c, isListedForSale: true, listingId } : c
        ),
        usedListings: [newListing, ...globalState.usedListings],
      };
      notify();
      return { success: true, listing: newListing };
    },

    // Used Market: Cancel Listing
    cancelListing: (listingId: string) => {
      const listing = globalState.usedListings.find((l) => l.id === listingId);
      if (!listing) return { success: false, message: '매물을 찾을 수 없습니다.' };

      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const isSeller = user && (user.id === listing.sellerId || user.role === 'developer');
      if (!isSeller) return { success: false, message: '판매자 본인 또는 개발자만 취소할 수 있습니다.' };

      globalState = {
        ...globalState,
        ownedCars: globalState.ownedCars.map((c) =>
          c.id === listing.carId ? { ...c, isListedForSale: false, listingId: undefined } : c
        ),
        usedListings: globalState.usedListings.filter((l) => l.id !== listingId),
      };
      notify();
      return { success: true };
    },

    // Used Market: Buy Used Car
    buyUsedCar: (listingId: string) => {
      const buyer = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!buyer) return { success: false, message: '로그인이 필요합니다.' };

      const listing = globalState.usedListings.find((l) => l.id === listingId && !l.isSold);
      if (!listing) return { success: false, message: '이미 판매되었거나 존재하지 않는 매물입니다.' };

      if (listing.sellerId === buyer.id) {
        return { success: false, message: '자신이 등록한 매물은 구매할 수 없습니다.' };
      }

      const price = listing.price;
      const isDev = buyer.role === 'developer';
      const acqTaxCalc = isDev
        ? { taxAmount: 0, effectiveRatePct: 0 }
        : computeAcquisitionTax(buyer, price, globalState.taxSettings.carAcquisitionTaxRatePct, globalState.taxSettings);
      const acqTax = acqTaxCalc.taxAmount;
      const totalRequired = price + acqTax;

      if (!isDev && buyer.balance < totalRequired) {
        return {
          success: false,
          message:
            acqTax > 0
              ? `잔액이 부족합니다! (보유: ${buyer.balance.toLocaleString()}원 / 차량가 ${price.toLocaleString()}원 + 취득세 ${acqTax.toLocaleString()}원 = ${totalRequired.toLocaleString()}원)`
              : `잔액이 부족합니다! (현재 잔액: ${buyer.balance.toLocaleString()}원 / 중고 매물 가격: ${price.toLocaleString()}원)`,
        };
      }

      const seller = globalState.users.find((u) => u.id === listing.sellerId);
      const timestamp = new Date().toISOString();
      const buyerBalanceAfterPrice = isDev ? buyer.balance : buyer.balance - price;
      const buyerFinalBalance = isDev ? buyer.balance : buyer.balance - totalRequired;

      // 1. Update balances
      const updatedUsers = globalState.users.map((u) => {
        if (u.id === buyer.id) {
          return { ...u, balance: buyerFinalBalance };
        }
        if (seller && u.id === seller.id) {
          return { ...u, balance: u.balance + price };
        }
        return u;
      });

      // 2. Transfer car ownership
      const updatedCars = globalState.ownedCars.map((c) => {
        if (c.id === listing.carId) {
          return {
            ...c,
            ownerId: buyer.id,
            isListedForSale: false,
            listingId: undefined,
          };
        }
        return c;
      });

      // 3. Mark listing as sold
      const updatedListings = globalState.usedListings.map((l) => {
        if (l.id === listingId) {
          return {
            ...l,
            isSold: true,
            buyerNickname: buyer.nickname,
            soldAt: timestamp,
          };
        }
        return l;
      });

      // 4. Create transactions
      const buyerTx: TransactionRecord = {
        id: createUniqueId('tx-used-buy'),
        userId: buyer.id,
        type: 'car_buy',
        title: `중고 ${listing.car.model} 구매 (${listing.car.plateNumber})`,
        amount: -price,
        balanceAfter: buyerBalanceAfterPrice,
        timestamp,
        details: `판매자 [${listing.sellerNickname}] 직거래 구매`,
      };

      const txs = [buyerTx];
      if (acqTax > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-usedcar'),
          userId: buyer.id,
          type: 'tax_payment',
          title: `중고차 취득세 납부 (${listing.car.model} · ${acqTaxCalc.effectiveRatePct}%)`,
          amount: -acqTax,
          balanceAfter: buyerFinalBalance,
          timestamp,
          details: `매매가 ${price.toLocaleString()}원 × 취득세율 ${acqTaxCalc.effectiveRatePct}% 국세청 징수`,
        });
      }
      if (seller) {
        const sellerTx: TransactionRecord = {
          id: createUniqueId('tx-used-sell'),
          userId: seller.id,
          type: 'car_sell',
          title: `중고 ${listing.car.model} 판매 완료 (${listing.car.plateNumber})`,
          amount: price,
          balanceAfter: seller.balance + price,
          timestamp,
          details: `구매자 [${buyer.nickname}] 직거래 입금`,
        };
        txs.push(sellerTx);
      }

      globalState = {
        ...globalState,
        users: updatedUsers,
        ownedCars: updatedCars,
        usedListings: updatedListings,
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + acqTax,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return { success: true, car: listing.car, taxPaid: acqTax, totalPaid: totalRequired };
    },

    // Cross-Border Tax & Border Toll
    getEffectiveBorderTax: () => {
      const activeBorderEvent = globalState.marketEvents.find(
        (e) => e.active && (e.title.includes('국경') || e.description.includes('국경') || e.badge.includes('국경'))
      );
      let tax = globalState.borderTaxKRW;
      if (activeBorderEvent) {
        if (activeBorderEvent.priceChangeType === 'decrease') {
          if (activeBorderEvent.percentChange && activeBorderEvent.percentChange > 0) {
            tax = Math.max(0, Math.round(tax * (1 - activeBorderEvent.percentChange / 100)));
          } else {
            tax = Math.max(0, tax - activeBorderEvent.priceDelta);
          }
        } else {
          tax = tax + activeBorderEvent.priceDelta;
        }
      }
      return tax;
    },

    payBorderTax: (fromTerritory: string, toTerritory: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, taxAmount: 0, message: '로그인이 필요합니다.' };

      const activeBorderEvent = globalState.marketEvents.find(
        (e) => e.active && (e.title.includes('국경') || e.description.includes('국경') || e.badge.includes('국경'))
      );

      let tax = globalState.borderTaxKRW || 1000;
      if (activeBorderEvent) {
        if (activeBorderEvent.priceChangeType === 'decrease') {
          if (activeBorderEvent.percentChange && activeBorderEvent.percentChange > 0) {
            tax = Math.max(0, Math.round(tax * (1 - activeBorderEvent.percentChange / 100)));
          } else {
            tax = Math.max(0, tax - activeBorderEvent.priceDelta);
          }
        } else {
          tax = tax + activeBorderEvent.priceDelta;
        }
      }

      const actualTax = Math.max(100, tax); // 국경세 정상 징수 (기본 1,000원 또는 이벤트 조정가)
      const timestamp = new Date().toISOString();
      const updatedBalance = Math.max(0, user.balance - actualTax);

      const tx: TransactionRecord = {
        id: createUniqueId('tx-toll'),
        userId: user.id,
        type: 'toll',
        title: `국경 통과세 납부 (${fromTerritory} ➔ ${toTerritory})`,
        amount: -actualTax,
        balanceAfter: updatedBalance,
        timestamp,
        details: `발해제국-대한민국 국경 세관 검문소 출입국 심사 통과세 ${actualTax.toLocaleString()}원 정상 징수 (소속 품계: ${user.socialRank})`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + actualTax,
        territoryTaxTotals: {
          ...(globalState.territoryTaxTotals || {
            ilsanKRW: 0,
            deogyangKRW: 0,
            directTerritoryKRW: 0,
            consumptionKRW: 0,
            borderAndTollKRW: 0,
          }),
          borderAndTollKRW: (globalState.territoryTaxTotals?.borderAndTollKRW || 0) + actualTax,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        taxAmount: actualTax,
        fromTerritory,
        toTerritory,
        isRoyalExempt: false,
      };
    },

    payTerritoryToll: (
      fromLabel: string,
      toLabel: string,
      zoneDistrict: '일산구' | '덕양구' = '일산구'
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, taxAmount: 0, message: '로그인이 필요합니다.' };

      const ts = globalState.taxSettings;
      const baseToll = Math.max(0, ts.domesticTollKRW ?? 0);
      const { multiplier, isExempt } = getUserTaxMultiplier(user, ts);
      if (!ts.enabled || isExempt || baseToll <= 0) {
        return { success: true, taxAmount: 0, zoneDistrict, isExempt: true };
      }

      const actualToll = Math.max(0, Math.round(baseToll * multiplier));
      if (actualToll <= 0) {
        return { success: true, taxAmount: 0, zoneDistrict, isExempt: true };
      }

      const collected = Math.min(user.balance, actualToll);
      const updatedBalance = Math.max(0, user.balance - collected);
      const timestamp = new Date().toISOString();

      const tx: TransactionRecord = {
        id: createUniqueId('tx-domtoll'),
        userId: user.id,
        type: 'toll',
        title: `🛣️ 발해제국 황토 전역 도로 통행세 [${zoneDistrict}]`,
        amount: collected === 0 ? 0 : -collected,
        balanceAfter: updatedBalance,
        timestamp,
        details: `${fromLabel} ➔ ${toLabel} (${zoneDistrict} 도로망 통행세 ${collected.toLocaleString()}원 국고 수납)`,
      };

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + collected,
        territoryTaxTotals: {
          ...prevTotals,
          ilsanKRW: prevTotals.ilsanKRW + (zoneDistrict === '일산구' ? collected : 0),
          deogyangKRW: prevTotals.deogyangKRW + (zoneDistrict === '덕양구' ? collected : 0),
          borderAndTollKRW: prevTotals.borderAndTollKRW + collected,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        taxAmount: collected,
        zoneDistrict,
        isExempt: false,
      };
    },

    setBorderTaxKRW: (newTax: number) => {
      globalState = {
        ...globalState,
        borderTaxKRW: Math.max(0, Math.floor(newTax)),
      };
      notify();
      return { success: true, borderTaxKRW: globalState.borderTaxKRW };
    },

    // Uber Quest Ride-Hailing System
    toggleUberQuestEnabled: () => {
      globalState = {
        ...globalState,
        uberQuestEnabled: !globalState.uberQuestEnabled,
      };
      notify();
      return { success: true, enabled: globalState.uberQuestEnabled };
    },

    completeUberQuest: (questId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, fareEarned: 0, message: '로그인이 필요합니다.' };

      const quest = globalState.uberQuests.find((q) => q.id === questId);
      if (!quest) return { success: false, fareEarned: 0, message: '퀘스트를 찾을 수 없습니다.' };

      const isDev = user.role === 'developer';
      const fare = quest.fare;
      const taxCalc = computeWithholdingTax(user, fare, globalState.taxSettings);
      const netFare = taxCalc.netAmount;
      const timestamp = new Date().toISOString();
      const grossBalanceAfter = isDev ? user.balance : user.balance + fare;
      const updatedBalance = isDev ? user.balance : user.balance + netFare;

      const tx: TransactionRecord = {
        id: createUniqueId('tx-quest'),
        userId: user.id,
        type: 'quest_reward',
        title: `우버 승객 운송 완료 (${quest.passengerName})`,
        amount: fare,
        balanceAfter: grossBalanceAfter,
        timestamp,
        details: `[${quest.originName}] ➔ [${quest.destName}] 승객 무사 하차 운임 정산`,
      };

      const txs: TransactionRecord[] = [tx];
      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-wh-uber'),
          userId: user.id,
          type: 'tax_withheld',
          title: `운송소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `우버 운임 ${fare.toLocaleString()}원 중 국세청 원천징수 납부`,
        });
      }

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        uberQuests: globalState.uberQuests.map((q) =>
          q.id === questId ? { ...q, status: 'completed' as const } : q
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        fareEarned: netFare,
        grossFare: fare,
        taxWithheld: taxCalc.taxAmount,
        passengerName: quest.passengerName,
      };
    },

    // --- Real Estate & Housing Trading System (발해제국 집 거래) ---
    getEffectiveHousePrice: (house: HouseProperty): number => {
      const index = house.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
      return Math.round(house.basePrice * index);
    },

    setDistrictPriceIndex: (district: '일산구' | '덕양구', newIndex: number) => {
      const clamped = Math.max(0.2, Math.min(5.0, parseFloat(newIndex.toFixed(2))));
      if (district === '일산구') {
        globalState = { ...globalState, ilsanPriceIndex: clamped };
      } else {
        globalState = { ...globalState, deogyangPriceIndex: clamped };
      }
      notify();
      return { success: true, district, index: clamped };
    },

    buyHouse: (houseId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const house = globalState.houses.find((h) => h.id === houseId);
      if (!house) return { success: false, message: '매물을 찾을 수 없습니다.' };
      if (isRoyalDefaultHouseGranted(house, user)) {
        return { success: false, message: '👑 행주궁은 황족·황실·황제 계급에게 기본으로 제공되는 황실 궁전입니다.' };
      }
      if (house.ownerId === user.id) return { success: false, message: '이미 본인이 소유한 부동산입니다.' };

      const userRank: SocialRank = user.role === 'developer' ? '황제' : (user.socialRank || '평민');
      if (house.allowedRanks && house.allowedRanks.length > 0 && !house.allowedRanks.includes(userRank)) {
        return {
          success: false,
          message: `👑 계급 제한: [${house.name}]은(는) 황족·황실·황제 계급에게만 기본 제공 및 거주가 허용됩니다. (현재 신분: ${userRank}) 개발자(황제) 통제실에서 '황족' 책봉 후 이용하세요.`,
        };
      }
      if (!house.isForSale) return { success: false, message: '현재 판매 중인 매물이 아닙니다.' };

      const index = house.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
      const finalPrice = Math.round(house.basePrice * index);

      const isDev = user.role === 'developer';
      const acqTaxCalc = isDev
        ? { taxAmount: 0, effectiveRatePct: 0 }
        : computeAcquisitionTax(user, finalPrice, globalState.taxSettings.realEstateTaxRatePct, globalState.taxSettings);
      const acqTax = acqTaxCalc.taxAmount;
      const totalRequired = finalPrice + acqTax;

      if (!isDev && user.balance < totalRequired) {
        return {
          success: false,
          message:
            acqTax > 0
              ? `잔액이 부족합니다. (보유: ${user.balance.toLocaleString()}원 / 매매가 ${finalPrice.toLocaleString()}원 + 취득세 ${acqTax.toLocaleString()}원 = ${totalRequired.toLocaleString()}원)`
              : `잔액이 부족합니다. (필요: ${finalPrice.toLocaleString()}원 / 보유: ${user.balance.toLocaleString()}원)`,
        };
      }

      const timestamp = new Date().toISOString();
      const balanceAfterPrice = isDev ? user.balance : user.balance - finalPrice;
      const updatedBalance = isDev ? user.balance : user.balance - totalRequired;

      // Credit previous owner if citizen
      let updatedUsers = globalState.users.map((u) => {
        if (u.id === user.id) return { ...u, balance: updatedBalance };
        if (u.id === house.ownerId && house.ownerId !== 'state' && u.role !== 'developer') {
          return { ...u, balance: u.balance + finalPrice };
        }
        return u;
      });

      const buyTx: TransactionRecord = {
        id: createUniqueId('tx-house-buy'),
        userId: user.id,
        type: 'house_buy',
        title: `부동산 매입 [${house.district}] ${house.name}`,
        amount: -finalPrice,
        balanceAfter: balanceAfterPrice,
        timestamp,
        details: `${house.address} (${house.areaPyeong}평 ${house.houseType}) 소유권 이전 완료`,
      };

      const txs: TransactionRecord[] = [buyTx];
      if (acqTax > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-house'),
          userId: user.id,
          type: 'tax_payment',
          title: `부동산 취득세 납부 (${house.name} · ${acqTaxCalc.effectiveRatePct}%)`,
          amount: -acqTax,
          balanceAfter: updatedBalance,
          timestamp,
          details: `매입가 ${finalPrice.toLocaleString()}원 × 취득세율 ${acqTaxCalc.effectiveRatePct}% 국세청 징수`,
        });
      }

      const updatedHouses = globalState.houses.map((h) => {
        if (h.id === houseId) {
          return {
            ...h,
            ownerId: user.id,
            ownerNickname: user.nickname,
            isForSale: false,
          };
        }
        return h;
      });

      globalState = {
        ...globalState,
        users: updatedUsers,
        houses: updatedHouses,
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + acqTax,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        houseName: house.name,
        price: finalPrice,
        taxPaid: acqTax,
        totalPaid: totalRequired,
      };
    },

    sellHouse: (houseId: string, sellPrice?: number) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const house = globalState.houses.find((h) => h.id === houseId);
      if (!house) return { success: false, message: '부동산을 찾을 수 없습니다.' };
      if (isHouseUnsellableRoyalGrant(house, user)) {
        return {
          success: false,
          message: '👑 황족·황제 계급에게 기본 하사된 궁전은 매각(판매)할 수 없습니다.',
        };
      }
      if (house.ownerId !== user.id && user.role !== 'developer') {
        return { success: false, message: '본인 소유의 부동산만 판매할 수 있습니다.' };
      }

      const index = house.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
      const targetPrice = sellPrice && sellPrice > 0 ? sellPrice : Math.round(house.basePrice * index);

      // Instant liquidation payout (90% value immediate liquidity)
      const instantPayout = Math.round(targetPrice * 0.9);
      const isDev = user.role === 'developer';
      const updatedBalance = isDev ? user.balance : user.balance + instantPayout;
      const timestamp = new Date().toISOString();

      const sellTx: TransactionRecord = {
        id: createUniqueId('tx-house-sell'),
        userId: user.id,
        type: 'house_sell',
        title: `부동산 매각 [${house.district}] ${house.name}`,
        amount: instantPayout,
        balanceAfter: updatedBalance,
        timestamp,
        details: `${house.name} 국유재산청 매각 정산 완료`,
      };

      const updatedHouses = globalState.houses.map((h) => {
        if (h.id === houseId) {
          return {
            ...h,
            ownerId: 'state',
            ownerNickname: h.id === 'house-deogyang-haengjugung' ? '대발해제국 황실 내무부' : '대발해제국 국유재산청',
            isForSale: true,
            basePrice: targetPrice,
          };
        }
        return h;
      });

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        houses: updatedHouses,
        transactions: [sellTx, ...globalState.transactions],
      };
      notify();
      return { success: true, houseName: house.name, payout: instantPayout };
    },

    registerHouse: (data: {
      name: string;
      district: '일산구' | '덕양구';
      address: string;
      lat: number;
      lng: number;
      houseType: any;
      basePrice: number;
      areaPyeong: number;
      description: string;
    }) => {
      const newHouse: HouseProperty = {
        id: createUniqueId('house'),
        name: data.name.trim(),
        district: data.district,
        address: data.address.trim(),
        lat: data.lat,
        lng: data.lng,
        houseType: data.houseType,
        basePrice: Math.max(10000000, data.basePrice),
        areaPyeong: data.areaPyeong,
        description: data.description.trim() || '대발해제국 공식 승인 명품 주거지',
        ownerId: 'state',
        ownerNickname: '대발해제국 국유재산청',
        isForSale: true,
        registeredByDev: true,
        registeredAt: new Date().toISOString(),
      };

      globalState = {
        ...globalState,
        houses: [newHouse, ...globalState.houses],
      };
      notify();
      return { success: true, house: newHouse };
    },

    // --- Fuel & Refueling Management (연료 소모 및 주유 기능) ---
    refuel: (liters: number, pricePerLiter = 1650, stationName?: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const current = globalState.currentFuelLiters;
      const capacity = globalState.fuelCapacityLiters;
      const neededLiters = Math.max(0, capacity - current);
      const actualLiters = Math.min(liters, neededLiters);

      if (actualLiters <= 0.01) {
        return { success: false, message: '이미 연료 탱크가 가득 차 있습니다.' };
      }

      const baseCost = Math.max(1, Math.round(actualLiters * pricePerLiter));
      const vatCalc = computeConsumptionTax(user, baseCost, globalState.taxSettings);
      const totalCost = baseCost + vatCalc.taxAmount;
      const isDev = user.role === 'developer';

      if (!isDev && user.balance < totalCost) {
        return { success: false, message: `주유 자금이 부족합니다. (필요: ${totalCost.toLocaleString()}원)` };
      }

      const updatedBalance = isDev ? user.balance : user.balance - totalCost;
      const rawUpdated = Math.min(capacity, current + actualLiters);
      const updatedFuel = capacity - rawUpdated < 0.05 ? capacity : parseFloat(rawUpdated.toFixed(2));
      const timestamp = new Date().toISOString();

      const fuelTx: TransactionRecord = {
        id: createUniqueId('tx-fuel'),
        userId: user.id,
        type: 'fuel',
        title: `${stationName ? `[${stationName}] ` : ''}주유소 휘발유 주유 (${actualLiters.toFixed(1)}L)`,
        amount: -baseCost,
        balanceAfter: isDev ? user.balance : user.balance - baseCost,
        timestamp,
        details: `리터당 ${pricePerLiter.toLocaleString()}원 주유 (현재 연료: ${updatedFuel.toFixed(1)}L / ${capacity}L)${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원 별도` : ''
        }`,
      };

      const txs: TransactionRecord[] = [fuelTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-fuel-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - 주유`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${stationName || '발해제국 주유소'} 주유액 ${baseCost.toLocaleString()}원 국고 납부`,
        });
      }

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        currentFuelLiters: updatedFuel,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return { success: true, litersAdded: actualLiters, totalCost, taxPaid: vatCalc.taxAmount, currentFuel: updatedFuel };
    },

    consumeFuel: (liters: number) => {
      const nextFuel = Math.max(0, globalState.currentFuelLiters - liters);
      globalState = {
        ...globalState,
        currentFuelLiters: parseFloat(nextFuel.toFixed(4)),
      };
      notify();
      return nextFuel;
    },

    // --- Delivery Quests (맥도날드 딜리버리 배달대행) ---
    toggleDeliveryQuestEnabled: () => {
      globalState = {
        ...globalState,
        deliveryQuestEnabled: !globalState.deliveryQuestEnabled,
      };
      notify();
    },

    completeDeliveryQuest: (questId: string, isMotorcycle = false) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, earned: 0, message: '로그인이 필요합니다.' };

      const quest = globalState.deliveryQuests.find((q) => q.id === questId);
      if (!quest) return { success: false, earned: 0, message: '배달 퀘스트를 찾을 수 없습니다.' };

      // 혼다 PCX 이륜차 기동성 보너스 20% 지급
      const bonusMultiplier = isMotorcycle ? 1.2 : 1.0;
      const finalReward = Math.round(quest.rewardKRW * bonusMultiplier);
      const isDev = user.role === 'developer';
      const taxCalc = computeWithholdingTax(user, finalReward, globalState.taxSettings);
      const netReward = taxCalc.netAmount;
      const grossBalanceAfter = isDev ? user.balance : user.balance + finalReward;
      const updatedBalance = isDev ? user.balance : user.balance + netReward;
      const timestamp = new Date().toISOString();

      const brandPrefix = quest.storeName.includes('다이소')
        ? '다이소 오늘배송'
        : quest.storeName.includes('스타벅스')
        ? '스타벅스 딜리버스'
        : quest.storeName.includes('버거킹')
        ? '버거킹 딜리버리'
        : '맥딜리버리';

      const deliveryTx: TransactionRecord = {
        id: createUniqueId('tx-deliv'),
        userId: user.id,
        type: 'delivery_reward',
        title: `${brandPrefix} 배달 완료 (${quest.orderNumber})`,
        amount: finalReward,
        balanceAfter: grossBalanceAfter,
        timestamp,
        details: `${quest.storeName} ➔ ${quest.destinationName} (${quest.distanceKm}km) ${
          isMotorcycle ? '[혼다 PCX 이륜차 기동성 보너스 +20% 적용]' : ''
        }`,
      };

      const txs: TransactionRecord[] = [deliveryTx];
      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-wh-deliv'),
          userId: user.id,
          type: 'tax_withheld',
          title: `배달소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${brandPrefix} 배달료 ${finalReward.toLocaleString()}원 중 국세청 원천징수 납부`,
        });
      }

      const updatedQuests = globalState.deliveryQuests.map((q) => {
        if (q.id === questId) {
          return { ...q, status: 'delivered' as const };
        }
        return q;
      });

      globalState = {
        ...globalState,
        deliveryQuests: updatedQuests,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return {
        success: true,
        earned: netReward,
        grossEarned: finalReward,
        taxWithheld: taxCalc.taxAmount,
        message:
          taxCalc.taxAmount > 0
            ? `${quest.destinationName} 배달 성공! 세전 ${finalReward.toLocaleString()}원 - 세금 ${taxCalc.taxAmount.toLocaleString()}원 = 실수령 +${netReward.toLocaleString()}원 입금!`
            : `${quest.destinationName} 배달 성공! 배달료 ${netReward.toLocaleString()}원 입금 완료!${
                isMotorcycle ? ' (혼다 PCX 기동성 보너스 +20% 포함)' : ''
              }`,
      };
    },

    // --- Uber Eats Goyang-si Real Google Maps Restaurants & Delivery Earnings ---
    goyangGoogleRestaurants,

    syncGoyangGoogleRestaurants: (restaurants: GoyangGoogleRestaurant[], append = true) => {
      const mergedObj: Record<string, GoyangGoogleRestaurant> = {};
      if (append) {
        sessionGoyangGoogleRestaurants.forEach((r) => {
          mergedObj[r.id] = r;
        });
      }
      restaurants.forEach((r) => {
        if (r.id && r.name && Number.isFinite(r.lat) && Number.isFinite(r.lng)) {
          mergedObj[r.id] = r;
        }
      });
      sessionGoyangGoogleRestaurants = Object.values(mergedObj);

      // Auto-seed Uber Eats delivery quests from real Goyang Google Maps restaurants when empty
      const activeAvailable = globalState.uberEatsQuests.filter((q) => q.status !== 'delivered');
      if (activeAvailable.length === 0 && sessionGoyangGoogleRestaurants.length > 0) {
        const shuffled = [...sessionGoyangGoogleRestaurants].sort(() => Math.random() - 0.5);
        const generated = shuffled.slice(0, Math.min(8, shuffled.length)).map(buildUberEatsQuestFromRestaurant);
        globalState = {
          ...globalState,
          uberEatsQuests: [...generated, ...globalState.uberEatsQuests].slice(0, 20),
        };
      }
      notify();
      return sessionGoyangGoogleRestaurants.length;
    },

    toggleUberEatsEnabled: () => {
      globalState = {
        ...globalState,
        uberEatsEnabled: !globalState.uberEatsEnabled,
      };
      notify();
    },

    refreshUberEatsQuests: (count = 6) => {
      if (sessionGoyangGoogleRestaurants.length === 0) {
        return { success: false, count: 0, message: '먼저 구글지도에서 고양시 맛집 데이터를 불러와 주세요.' };
      }
      const shuffled = [...sessionGoyangGoogleRestaurants].sort(() => Math.random() - 0.5);
      const freshQuests = shuffled.slice(0, Math.min(count, shuffled.length)).map(buildUberEatsQuestFromRestaurant);
      const preservedDelivered = globalState.uberEatsQuests.filter((q) => q.status === 'delivered').slice(0, 5);
      globalState = {
        ...globalState,
        uberEatsQuests: [...freshQuests, ...preservedDelivered],
      };
      notify();
      return {
        success: true,
        count: freshQuests.length,
        message: `🥡 구글지도 고양시 맛집 기준 우버잇츠 신규 배달 콜 ${freshQuests.length}건이 도착했습니다!`,
      };
    },

    createUberEatsQuestForRestaurant: (restaurant: GoyangGoogleRestaurant) => {
      const quest = buildUberEatsQuestFromRestaurant(restaurant);
      globalState = {
        ...globalState,
        uberEatsEnabled: true,
        uberEatsQuests: [quest, ...globalState.uberEatsQuests].slice(0, 20),
      };
      notify();
      return quest;
    },

    completeUberEatsQuest: (questId: string, isMotorcycle = false) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) {
        return {
          success: false,
          earned: 0,
          basePay: 0,
          tip: 0,
          jobBonus: 0,
          motoBonus: 0,
          message: '로그인이 필요합니다.',
        };
      }
      const quest = globalState.uberEatsQuests.find((q) => q.id === questId);
      if (!quest) {
        return {
          success: false,
          earned: 0,
          basePay: 0,
          tip: 0,
          jobBonus: 0,
          motoBonus: 0,
          message: '우버잇츠 배달 주문을 찾을 수 없습니다.',
        };
      }

      const isUberEatsDriverJob = user.job === '우버잇츠 기사';
      const baseAndTip = quest.basePayKRW + quest.tipKRW;
      const jobBonus = isUberEatsDriverJob ? Math.round(baseAndTip * 0.2) : 0;
      const motoBonus = isMotorcycle ? Math.round(baseAndTip * 0.2) : 0;
      const totalEarned = baseAndTip + jobBonus + motoBonus;

      const isDev = user.role === 'developer';
      const taxCalc = computeWithholdingTax(user, totalEarned, globalState.taxSettings);
      const netEarned = taxCalc.netAmount;
      const grossBalanceAfter = isDev ? user.balance : user.balance + totalEarned;
      const updatedBalance = isDev ? user.balance : user.balance + netEarned;
      const timestamp = new Date().toISOString();

      const bonusTags: string[] = [];
      if (isUberEatsDriverJob) bonusTags.push('우버잇츠 기사 +20%');
      if (isMotorcycle) bonusTags.push('혼다 PCX +20%');

      const tx: TransactionRecord = {
        id: createUniqueId('tx-ubereats'),
        userId: user.id,
        type: 'ubereats_reward',
        title: `🥡 우버잇츠 배달 완료 (${quest.restaurantName})`,
        amount: totalEarned,
        balanceAfter: grossBalanceAfter,
        timestamp,
        details: `[${quest.orderCode}] ${quest.restaurantName} ➔ ${quest.destinationName} (${quest.distanceKm}km) · 기본 ${quest.basePayKRW.toLocaleString()}원 + 팁 ${quest.tipKRW.toLocaleString()}원${
          bonusTags.length > 0 ? ` [${bonusTags.join(', ')}]` : ''
        }`,
      };

      const txs: TransactionRecord[] = [tx];
      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-tax-wh-ue'),
          userId: user.id,
          type: 'tax_withheld',
          title: `우버잇츠 소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `배달 수익 ${totalEarned.toLocaleString()}원 중 국세청 원천징수 납부`,
        });
      }

      let updatedQuests = globalState.uberEatsQuests.map((q) =>
        q.id === questId ? { ...q, status: 'delivered' as const } : q
      );

      // Keep queue replenished if fewer than 3 available orders remain
      const remainingAvail = updatedQuests.filter((q) => q.status === 'available').length;
      if (remainingAvail < 3 && sessionGoyangGoogleRestaurants.length > 0) {
        const extraPick =
          sessionGoyangGoogleRestaurants[Math.floor(Math.random() * sessionGoyangGoogleRestaurants.length)];
        updatedQuests = [buildUberEatsQuestFromRestaurant(extraPick), ...updatedQuests].slice(0, 20);
      }

      globalState = {
        ...globalState,
        uberEatsQuests: updatedQuests,
        uberEatsCompletedCount: (globalState.uberEatsCompletedCount || 0) + 1,
        uberEatsTotalEarnedKRW: (globalState.uberEatsTotalEarnedKRW || 0) + totalEarned,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        earned: netEarned,
        grossEarned: totalEarned,
        taxWithheld: taxCalc.taxAmount,
        basePay: quest.basePayKRW,
        tip: quest.tipKRW,
        jobBonus,
        motoBonus,
        message:
          taxCalc.taxAmount > 0
            ? `🥡 우버잇츠 [${quest.restaurantName}] 배달 완료! 세전 ${totalEarned.toLocaleString()}원 - 세금 ${taxCalc.taxAmount.toLocaleString()}원 = 실수령 +${netEarned.toLocaleString()}원 입금!`
            : `🥡 우버잇츠 [${quest.restaurantName}] ➔ ${quest.destinationName} 배달 완료! +${netEarned.toLocaleString()}원 정산 입금!`,
      };
    },

    // --- EV Charging Station Management (전기차 급속/완속 충전소) ---
    rechargeEV: (kWh: number, pricePerKWh = 350, stationName?: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const current = globalState.currentBatteryKWh;
      const capacity = globalState.batteryCapacityKWh;
      const neededKWh = Math.max(0, capacity - current);
      const actualKWh = Math.min(kWh, neededKWh);
      if (actualKWh <= 0.01) {
        return { success: false, message: '배터리가 이미 100% 완충 상태입니다.' };
      }
      const baseCost = Math.max(1, Math.round(actualKWh * pricePerKWh));
      const vatCalc = computeConsumptionTax(user, baseCost, globalState.taxSettings);
      const totalCost = baseCost + vatCalc.taxAmount;
      const isDev = user.role === 'developer';
      if (!isDev && user.balance < totalCost) {
        return { success: false, message: `충전 자금이 부족합니다. (필요: ${totalCost.toLocaleString()}원)` };
      }
      const updatedBalance = isDev ? user.balance : user.balance - totalCost;
      const rawUpdated = Math.min(capacity, current + actualKWh);
      const updatedBattery = capacity - rawUpdated < 0.05 ? capacity : parseFloat(rawUpdated.toFixed(2));
      const timestamp = new Date().toISOString();
      const chargeTx: TransactionRecord = {
        id: createUniqueId('tx-ev'),
        userId: user.id,
        type: 'ev_charge',
        title: `${stationName ? `[${stationName}] ` : ''}전기차 급속 충전 (${actualKWh.toFixed(1)} kWh)`,
        amount: -baseCost,
        balanceAfter: isDev ? user.balance : user.balance - baseCost,
        timestamp,
        details: `kWh당 ${pricePerKWh.toLocaleString()}원 급속충전 (충전 후 잔여 배터리: ${updatedBattery.toFixed(1)} / ${capacity} kWh)${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원 별도` : ''
        }`,
      };
      const txs: TransactionRecord[] = [chargeTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-ev-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - EV충전`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${stationName || '발해제국 EV 충전소'} 충전료 ${baseCost.toLocaleString()}원 국고 납부`,
        });
      }
      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };
      globalState = {
        ...globalState,
        currentBatteryKWh: updatedBattery,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      return { success: true, kWhAdded: actualKWh, totalCost, taxPaid: vatCalc.taxAmount, currentBattery: updatedBattery };
    },

    consumeBattery: (kWh: number) => {
      const nextBattery = Math.max(0, globalState.currentBatteryKWh - kWh);
      globalState = {
        ...globalState,
        currentBatteryKWh: parseFloat(nextBattery.toFixed(4)),
      };
      notify();
      return nextBattery;
    },

    // --- House Interior Decoration & Food Delivery (내 집 꾸미기 및 배달 음식) ---
    updateHouseDecoration: (houseId: string, decoration: Partial<HouseDecoration>) => {
      const house = globalState.houses.find((h) => h.id === houseId);
      if (!house) return { success: false, message: '주택을 찾을 수 없습니다.' };
      const currentDeco: HouseDecoration = house.decoration || {
        theme: 'imperial',
        wallpaper: 'imperial_gold',
        flooring: 'marble',
        furniture: 'luxury_leather_sofa',
        sofa: 'leather',
        tv: 'oled_100',
        lighting: 'chandelier',
        displayShelf: 'trophy',
        accentItems: ['55_oled_tv', 'air_purifier'],
        atmosphere: '모던 럭셔리 인테리어',
        deliveredFoods: [],
      };
      const updatedDeco: HouseDecoration = {
        ...currentDeco,
        ...decoration,
        accentItems: decoration.accentItems || currentDeco.accentItems,
      };
      const updatedHouses = globalState.houses.map((h) =>
        h.id === houseId ? { ...h, decoration: updatedDeco } : h
      );
      globalState = { ...globalState, houses: updatedHouses };
      notify();
      return { success: true, message: '집 꾸미기 인테리어가 성공적으로 적용되었습니다!' };
    },

    orderFastFoodToHouse: (
      houseId: string,
      brand: '버거킹' | '맥도날드' | '스타벅스' | '다이소',
      itemName: string,
      price: number
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const house = globalState.houses.find((h) => h.id === houseId);
      if (!house) return { success: false, message: '배달받을 주택을 찾을 수 없습니다.' };
      const isDev = user.role === 'developer';
      const vatCalc = computeConsumptionTax(user, price, globalState.taxSettings);
      const totalWithTax = price + vatCalc.taxAmount;
      if (!isDev && user.balance < totalWithTax) {
        return { success: false, message: `배달 주문 금액이 부족합니다. (${totalWithTax.toLocaleString()}원 필요)` };
      }
      const updatedBalance = isDev ? user.balance : user.balance - totalWithTax;
      const timestamp = new Date().toISOString();
      const orderTx: TransactionRecord = {
        id: createUniqueId('tx-food'),
        userId: user.id,
        type: 'food_order',
        title: `${brand} 홈 딜리버리 주문 (${itemName})`,
        amount: price === 0 ? 0 : -price,
        balanceAfter: isDev ? user.balance : user.balance - price,
        timestamp,
        details: `${house.name} (${house.district}) ${brand === '다이소' ? '현관/탁자' : '식탁'}으로 즉시 배달 완료${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원` : ''
        }`,
      };
      const txs: TransactionRecord[] = [orderTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-food-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - ${brand}`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${house.district} 배달 주문 ${price.toLocaleString()}원 국고 납부`,
        });
      }
      const newFood: DeliveredFoodItem = {
        id: createUniqueId('food'),
        brand,
        name: itemName,
        itemName,
        orderedAt: timestamp,
        price,
        isEaten: false,
      };
      const currentDeco: HouseDecoration = house.decoration || {
        theme: 'imperial',
        wallpaper: 'imperial_gold',
        flooring: 'marble',
        furniture: 'luxury_leather_sofa',
        sofa: 'leather',
        tv: 'oled_100',
        lighting: 'chandelier',
        displayShelf: 'trophy',
        accentItems: ['55_oled_tv'],
        atmosphere: '모던 럭셔리 인테리어',
        deliveredFoods: [],
      };
      const updatedDelivered = [newFood, ...(currentDeco.deliveredFoods || [])];
      const updatedHouses = globalState.houses.map((h) =>
        h.id === houseId ? { ...h, decoration: { ...currentDeco, deliveredFoods: updatedDelivered } } : h
      );
      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };
      globalState = {
        ...globalState,
        houses: updatedHouses,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          ilsanKRW: prevTotals.ilsanKRW + (house.district === '일산구' ? vatCalc.taxAmount : 0),
          deogyangKRW: prevTotals.deogyangKRW + (house.district === '덕양구' ? vatCalc.taxAmount : 0),
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      const emoji = brand === '스타벅스' ? '☕' : brand === '다이소' ? '🛍️' : '🍔';
      return {
        success: true,
        message: `${brand} '${itemName}'이(가) ${house.name}에 배달 완료되었습니다! ${emoji}${
          vatCalc.taxAmount > 0 ? ` (황토 소비세 ${vatCalc.taxAmount.toLocaleString()}원 국고 납부)` : ''
        }`,
      };
    },

    orderDriveThruMenu: (
      storeName: string,
      brand: '버거킹' | '맥도날드' | '스타벅스' | '다이소',
      itemName: string,
      price: number
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const vatCalc = computeConsumptionTax(user, price, globalState.taxSettings);
      const totalWithTax = price + vatCalc.taxAmount;
      if (!isDev && user.balance < totalWithTax) {
        return { success: false, message: `결제 잔액이 부족합니다. (${totalWithTax.toLocaleString()}원 필요)` };
      }
      const updatedBalance = isDev ? user.balance : user.balance - totalWithTax;
      const timestamp = new Date().toISOString();
      const orderTx: TransactionRecord = {
        id: createUniqueId('tx-dt'),
        userId: user.id,
        type: 'food_order',
        title: `${storeName} 현장/픽업 구매 (${itemName})`,
        amount: price === 0 ? 0 : -price,
        balanceAfter: isDev ? user.balance : user.balance - price,
        timestamp,
        details: `${brand} ${storeName} 매장 즉시 결제 및 수령 완료${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원` : ''
        }`,
      };
      const txs: TransactionRecord[] = [orderTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-dt-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - ${brand}`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${storeName} 이용금액 ${price.toLocaleString()}원 국고 납부`,
        });
      }
      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };
      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();
      const emoji = brand === '스타벅스' ? '☕' : brand === '다이소' ? '🛍️' : '🍔';
      return {
        success: true,
        message: `[${storeName}]에서 '${itemName}' (${price.toLocaleString()}원) 구매 완료! ${emoji}${
          vatCalc.taxAmount > 0 ? ` (황토 소비세 ${vatCalc.taxAmount.toLocaleString()}원 포함)` : ''
        }`,
      };
    },

    eatDeliveredFood: (houseId: string, foodId: string) => {
      const house = globalState.houses.find((h) => h.id === houseId);
      if (!house || !house.decoration) return { success: false, message: '주택을 찾을 수 없습니다.' };
      const targetItem = (house.decoration.deliveredFoods || []).find((f) => f.id === foodId);
      const remainingFoods = (house.decoration.deliveredFoods || []).filter((f) => f.id !== foodId);
      const updatedHouses = globalState.houses.map((h) =>
        h.id === houseId
          ? { ...h, decoration: { ...house.decoration!, deliveredFoods: remainingFoods } }
          : h
      );
      globalState = { ...globalState, houses: updatedHouses };
      notify();
      return {
        success: true,
        message:
          targetItem?.brand === '다이소'
            ? `'${targetItem.itemName}' 다이소 물품을 집 안에 깔끔하게 배치·사용했습니다! 🛍️`
            : '음식을 맛있게 식사하셨습니다! HP와 활력이 회복되었습니다. 😋',
      };
    },

    // --- Leisure Time System (전계급 여가시간 보내기 / 운영진(황제) 관리) ---
    createLeisureActivity: (data: Omit<LeisureActivity, 'id' | 'createdAt'>) => {
      const newActivity: LeisureActivity = {
        ...data,
        id: createUniqueId('leisure'),
        createdAt: new Date().toISOString(),
      };
      globalState = {
        ...globalState,
        leisureActivities: [newActivity, ...globalState.leisureActivities],
      };
      notify();
      return {
        success: true,
        activity: newActivity,
        message: `[황제 어명] '${newActivity.title}' 여가 프로그램이 등록되었습니다!`,
      };
    },

    toggleLeisureActivity: (activityId: string) => {
      const target = globalState.leisureActivities.find((a) => a.id === activityId);
      if (!target) return { success: false, message: '여가 프로그램을 찾을 수 없습니다.' };
      globalState = {
        ...globalState,
        leisureActivities: globalState.leisureActivities.map((a) =>
          a.id === activityId ? { ...a, active: !a.active } : a
        ),
      };
      notify();
      return {
        success: true,
        active: !target.active,
        message: `'${target.title}' 여가가 ${!target.active ? '활성(ON)' : '비활성(OFF)'} 전환되었습니다.`,
      };
    },

    deleteLeisureActivity: (activityId: string) => {
      const target = globalState.leisureActivities.find((a) => a.id === activityId);
      globalState = {
        ...globalState,
        leisureActivities: globalState.leisureActivities.filter((a) => a.id !== activityId),
      };
      notify();
      return {
        success: true,
        message: target ? `'${target.title}' 여가 프로그램이 삭제되었습니다.` : '삭제되었습니다.',
      };
    },

    updateLeisureActivityPricing: (activityId: string, costKRW: number, rewardKRW?: number) => {
      const target = globalState.leisureActivities.find((a) => a.id === activityId);
      if (!target) return { success: false, message: '여가 프로그램을 찾을 수 없습니다.' };

      const nextCost = Math.max(0, Math.floor(Number(costKRW) || 0));
      const nextReward =
        rewardKRW !== undefined ? Math.max(0, Math.floor(Number(rewardKRW) || 0)) : target.rewardKRW;

      globalState = {
        ...globalState,
        leisureActivities: globalState.leisureActivities.map((a) =>
          a.id === activityId ? { ...a, costKRW: nextCost, rewardKRW: nextReward } : a
        ),
      };
      notify();
      return {
        success: true,
        costKRW: nextCost,
        rewardKRW: nextReward,
        message: `'${target.title}' 여가 요금이 ${
          nextCost === 0 ? '무료(0원)' : `${nextCost.toLocaleString()}원`
        }${nextReward > 0 ? ` (장려금 +${nextReward.toLocaleString()}원)` : ''}(으)로 조정되었습니다!`,
      };
    },

    spendLeisureTime: (activityId: string, customCostKRW?: number) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const activity = globalState.leisureActivities.find((a) => a.id === activityId);
      if (!activity) return { success: false, message: '선택한 여가 활동을 찾을 수 없습니다.' };
      if (!activity.active) {
        return { success: false, message: '현재 운영진(황제)에 의해 일시 중단된 여가 활동입니다.' };
      }

      const userRank: SocialRank = user.role === 'developer' ? '황제' : user.socialRank || '평민';
      if (activity.allowedRanks !== 'ALL' && !activity.allowedRanks.includes(userRank)) {
        return {
          success: false,
          message: `이 여가는 [${activity.allowedRanks.join(', ')}] 계급 전용으로 지정되었습니다.`,
        };
      }

      const effectiveCost =
        customCostKRW !== undefined && !Number.isNaN(Number(customCostKRW))
          ? Math.max(0, Math.floor(Number(customCostKRW)))
          : activity.costKRW;

      const isDev = user.role === 'developer';
      const vatCalc = computeConsumptionTax(user, effectiveCost, globalState.taxSettings);
      const totalCharge = effectiveCost + vatCalc.taxAmount;
      if (!isDev && totalCharge > 0 && user.balance < totalCharge) {
        return {
          success: false,
          message: `여가 비용이 부족합니다. (조정 요금+소비세: ${totalCharge.toLocaleString()}원 필요)`,
        };
      }

      const netDelta = activity.rewardKRW - totalCharge;
      const updatedBalance = isDev ? user.balance : Math.max(0, user.balance + netDelta);
      const timestamp = new Date().toISOString();

      const leisureTx: TransactionRecord = {
        id: createUniqueId('tx-leisure'),
        userId: user.id,
        type: 'leisure',
        title: `${activity.icon} 여가시간: ${activity.title}`,
        amount: isDev ? 0 : activity.rewardKRW - effectiveCost,
        balanceAfter: isDev ? user.balance : Math.max(0, user.balance + (activity.rewardKRW - effectiveCost)),
        timestamp,
        details: `[${userRank}] ${activity.locationName} · 요금 ${
          effectiveCost === 0 ? '무료' : `${effectiveCost.toLocaleString()}원`
        }${activity.rewardKRW > 0 ? ` · 장려금 +${activity.rewardKRW.toLocaleString()}원` : ''}${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원` : ''
        }`,
      };

      const txs: TransactionRecord[] = [leisureTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-leisure-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - 여가`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${activity.title} 이용료 ${effectiveCost.toLocaleString()}원 국고 납부`,
        });
      }

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: updatedBalance } : u
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();

      const feeSummaryParts: string[] = [];
      if (effectiveCost === 0) {
        feeSummaryParts.push('무료 이용');
      } else if (isDev) {
        feeSummaryParts.push(`조정 요금 ${effectiveCost.toLocaleString()}원 (황제 국고 면제)`);
      } else {
        feeSummaryParts.push(`-${effectiveCost.toLocaleString()}원 결제`);
      }
      if (activity.rewardKRW > 0) {
        feeSummaryParts.push(`+${activity.rewardKRW.toLocaleString()}원 장려금`);
      }

      return {
        success: true,
        activity,
        effectiveCost,
        netDelta,
        message: `${activity.icon} [${userRank}] '${activity.title}'에서 여유로운 여가시간을 보냈습니다! (${feeSummaryParts.join(', ')})`,
      };
    },

    // --- Buddhist Lifestyle & Prayer/Sutra Schedule Management ---
    toggleBuddhistLifestyle: (enabled?: boolean) => {
      const nextEnabled = enabled !== undefined ? enabled : !globalState.buddhistLifestyle.enabled;
      globalState = {
        ...globalState,
        buddhistLifestyle: {
          ...globalState.buddhistLifestyle,
          enabled: nextEnabled,
        },
      };
      notify();
      return {
        success: true,
        enabled: nextEnabled,
        message: nextEnabled
          ? '☸️ 불교 생활양식이 활성화되었습니다. (아침 10:00 AM · 점심 12:00 PM · 저녁 8:00 PM 기도 & 새벽 12:00 AM 유튜브 불경)'
          : '☸️ 불교 생활양식 자동 알림이 일시 정지되었습니다.',
      };
    },

    updateBuddhistSettings: (partial: Partial<BuddhistLifestyleSettings>) => {
      globalState = {
        ...globalState,
        buddhistLifestyle: {
          ...globalState.buddhistLifestyle,
          ...partial,
        },
      };
      notify();
      return { success: true };
    },

    markBuddhistScheduleTriggered: (type: BuddhistPrayerType, dateKey: string) => {
      globalState = {
        ...globalState,
        buddhistLifestyle: {
          ...globalState.buddhistLifestyle,
          lastTriggeredByDate: {
            ...globalState.buddhistLifestyle.lastTriggeredByDate,
            [type]: dateKey,
          },
        },
      };
      notify();
    },

    completeBuddhistPrayer: (type: BuddhistPrayerType) => {
      const schedule =
        BUDDHIST_PRAYER_SCHEDULE.find((s) => s.type === type) || BUDDHIST_PRAYER_SCHEDULE[0];
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const timestamp = new Date().toISOString();
      const newLog: BuddhistPrayerLog = {
        id: createUniqueId('prayer'),
        type,
        title: schedule.label,
        scheduledTimeLabel: schedule.scheduledTimeLabel,
        meritEarned: schedule.meritPoints,
        timestamp,
      };
      const nextMerit = (globalState.buddhistLifestyle.meritPoints || 0) + schedule.meritPoints;
      const prayerTx: TransactionRecord | null = user
        ? {
            id: createUniqueId('tx-buddha'),
            userId: user.id,
            type: 'buddhist_prayer',
            title: `${schedule.icon} ${schedule.label}`,
            amount: 0,
            balanceAfter: user.balance,
            timestamp,
            details: `[불교 수행] ${schedule.scheduledTimeLabel} 정진 완료 · 공덕 +${schedule.meritPoints} 적립 (누적 ${nextMerit.toLocaleString()})`,
          }
        : null;

      globalState = {
        ...globalState,
        buddhistLifestyle: {
          ...globalState.buddhistLifestyle,
          meritPoints: nextMerit,
          prayerLogs: [newLog, ...globalState.buddhistLifestyle.prayerLogs].slice(0, 30),
        },
        transactions: prayerTx ? [prayerTx, ...globalState.transactions] : globalState.transactions,
      };
      notify();
      return {
        success: true,
        meritEarned: schedule.meritPoints,
        totalMerit: nextMerit,
        message: `🙏 [${schedule.scheduledTimeLabel}] ${schedule.label}을(를) 경건히 올렸습니다! (공덕 +${schedule.meritPoints} · 누적 ${nextMerit.toLocaleString()})`,
      };
    },

    completeTemplePilgrimage: (
      templeId: string,
      options?: {
        ritualType?: TemplePrayerRitualType;
        wishText?: string;
        offeringKRW?: number;
        arrivedByDrive?: boolean;
      }
    ) => {
      const temple = NATIONAL_BUDDHIST_TEMPLES.find((t) => t.id === templeId);
      if (!temple) {
        return {
          success: false,
          meritEarned: 0,
          totalMerit: globalState.buddhistLifestyle.meritPoints,
          message: '지정된 국가공인 사찰을 찾을 수 없습니다.',
        };
      }
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const isDev = user?.role === 'developer';
      const ritualType: TemplePrayerRitualType = options?.ritualType || '삼배_예불';
      const offeringKRW = Math.max(0, Math.floor(Number(options?.offeringKRW) || 0));
      const arrivedByDrive = Boolean(options?.arrivedByDrive);
      const trimmedWish = (options?.wishText || '').trim();

      if (user && !isDev && offeringKRW > 0 && user.balance < offeringKRW) {
        return {
          success: false,
          meritEarned: 0,
          totalMerit: globalState.buddhistLifestyle.meritPoints,
          message: `시주·연등 공양 금액이 부족합니다. (${offeringKRW.toLocaleString()}원 필요)`,
        };
      }

      const ritualMetaMap: Record<TemplePrayerRitualType, { label: string; bonus: number }> = {
        삼배_예불: { label: '🙏 경건한 삼배·예불', bonus: 0 },
        '108배_참회': { label: '🙇 108배 참회 정진', bonus: 50 },
        연등_공양: { label: '🏮 소원 연등 공양 발원', bonus: 70 },
        범종_타종: { label: '🔔 산사 범종 타종 기원', bonus: 60 },
      };

      const ritualMeta = ritualMetaMap[ritualType] || ritualMetaMap.삼배_예불;
      const offeringBonus = offeringKRW >= 30000 ? 60 : offeringKRW >= 10000 ? 30 : 0;
      const driveBonus = arrivedByDrive ? 50 : 0;
      const totalMeritEarned = temple.meritReward + ritualMeta.bonus + offeringBonus + driveBonus;

      const timestamp = new Date().toISOString();
      const newLog: BuddhistPrayerLog = {
        id: createUniqueId('prayer-temple'),
        type: 'morning',
        title: `☸️ ${temple.shortName} · ${ritualMeta.label} (${temple.designationNumber})`,
        scheduledTimeLabel: arrivedByDrive ? '직접 운전 순례' : '국가공인 사찰 참배',
        meritEarned: totalMeritEarned,
        templeName: temple.shortName,
        ritualLabel: ritualMeta.label,
        wishText: trimmedWish || undefined,
        arrivedByDrive,
        timestamp,
      };

      const nextMerit = (globalState.buddhistLifestyle.meritPoints || 0) + totalMeritEarned;
      const updatedBalance =
        user && !isDev && offeringKRW > 0 ? Math.max(0, user.balance - offeringKRW) : user?.balance || 0;

      const activeChar = user?.activeCharacterId
        ? globalState.registeredCharacters.find((c) => c.id === user.activeCharacterId)
        : undefined;

      const templeTx: TransactionRecord | null = user
        ? {
            id: createUniqueId('tx-temple'),
            userId: user.id,
            type: 'buddhist_prayer',
            title: `☸️ ${temple.shortName} ${ritualMeta.label}`,
            amount: isDev ? 0 : -offeringKRW,
            balanceAfter: updatedBalance,
            timestamp,
            details: `[${temple.designation}] ${temple.mainHall} · 공덕 +${totalMeritEarned}${
              arrivedByDrive ? ' (현장 운전도착 +50 포함)' : ''
            }${trimmedWish ? ` · 발원: "${trimmedWish}"` : ''}${
              offeringKRW > 0 ? ` · 시주 ${offeringKRW.toLocaleString()}원` : ''
            }`,
          }
        : null;

      const nextCharacters = activeChar
        ? globalState.registeredCharacters.map((c) => {
            if (c.id !== activeChar.id) return c;
            const nextAff = (c.affectionPoints || 0) + 10;
            return {
              ...c,
              affectionPoints: nextAff,
              bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
            };
          })
        : globalState.registeredCharacters;

      globalState = {
        ...globalState,
        users:
          user && !isDev && offeringKRW > 0
            ? globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u))
            : globalState.users,
        registeredCharacters: nextCharacters,
        buddhistLifestyle: {
          ...globalState.buddhistLifestyle,
          meritPoints: nextMerit,
          prayerLogs: [newLog, ...globalState.buddhistLifestyle.prayerLogs].slice(0, 30),
        },
        transactions: templeTx ? [templeTx, ...globalState.transactions] : globalState.transactions,
      };
      notify();

      return {
        success: true,
        meritEarned: totalMeritEarned,
        totalMerit: nextMerit,
        message: `☸️ [${temple.designationNumber}] ${temple.shortName} ${temple.mainHall}에서 ${ritualMeta.label}을(를) 올렸습니다! (공덕 +${totalMeritEarned}${
          arrivedByDrive ? ' · 현장도착 보너스' : ''
        }${activeChar ? ` · ${activeChar.name} 친밀도 +10` : ''} · 누적 ${nextMerit.toLocaleString()})`,
      };
    },

    publishImperialNews: (payload: {
      category: ImperialBroadcastCategory;
      headline: string;
      body: string;
      isUrgent?: boolean;
    }) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const trimmedHeadline = payload.headline.trim();
      const trimmedBody = payload.body.trim();
      if (!trimmedHeadline) {
        return { success: false, message: '뉴스 제목(헤드라인)을 입력해주세요.' };
      }

      const rankIcon =
        user?.socialRank === '황제'
          ? '👑 '
          : user?.socialRank === '황족'
          ? '⚜️ '
          : '';
      const anchorName = user ? `${rankIcon}${user.nickname}` : '황실 특파원';

      const newNews: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: payload.category,
        headline: trimmedHeadline,
        body:
          trimmedBody ||
          `${anchorName}님이 대발해제국 황실정부방송을 통해 긴급 보도했습니다.`,
        anchorName,
        authorId: user?.id || 'guest',
        isUrgent: Boolean(payload.isUrgent),
        publishedAt: new Date().toISOString(),
      };

      globalState = {
        ...globalState,
        imperialNews: [newNews, ...globalState.imperialNews].slice(0, 50),
      };
      notify();
      return {
        success: true,
        news: newNews,
        message: `📺 [황실정부방송] "${trimmedHeadline}" 뉴스가 전 가구 TV에 즉시 송출되었습니다!`,
      };
    },

    deleteImperialNews: (newsId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const target = globalState.imperialNews.find((n) => n.id === newsId);
      if (!target) return { success: false, message: '해당 방송 기사를 찾을 수 없습니다.' };
      const canDelete =
        user?.role === 'developer' ||
        user?.socialRank === '황제' ||
        target.authorId === user?.id;
      if (!canDelete) {
        return { success: false, message: '본인이 작성한 기사 또는 황제 권한만 삭제할 수 있습니다.' };
      }

      globalState = {
        ...globalState,
        imperialNews: globalState.imperialNews.filter((n) => n.id !== newsId),
      };
      notify();
      return {
        success: true,
        message: '해당 황실정부방송 기사가 편성표에서 내려졌습니다.',
      };
    },

    // --- Car Breakdown Simulation & Repair Shop Maintenance (자동차 고장 & 정비소 시스템) ---
    triggerCarFault: (
      carId: string | null,
      powertrainHint: 'ICE' | 'HEV' | 'PHEV' | 'EV' = 'ICE',
      customFaultCode?: string
    ) => {
      const targetCar = carId && carId !== 'DEMO_CAR'
        ? globalState.ownedCars.find((c) => c.id === carId) || null
        : null;
      const pt = targetCar ? getVehiclePowertrain(targetCar.model, targetCar) : powertrainHint;
      const isEvMode = pt === 'EV';

      const eligible = CAR_FAULT_CATALOG.filter((item) => {
        if (customFaultCode) return item.code === customFaultCode;
        if (item.powertrainFilter === 'ALL') return true;
        return isEvMode ? item.powertrainFilter === 'EV' : item.powertrainFilter === 'ICE';
      });
      const pool = eligible.length > 0 ? eligible : CAR_FAULT_CATALOG;
      const picked = pool[Math.floor(Math.random() * pool.length)];

      const fault: CarFaultInfo = {
        code: picked.code,
        title: picked.title,
        severity: picked.severity,
        description: picked.description,
        symptom: picked.symptom,
        repairCostKRW: picked.repairCostKRW,
        conditionDrop: picked.conditionDrop,
        requiresStop: picked.requiresStop,
        occurredAt: new Date().toISOString(),
      };

      if (targetCar) {
        const nextCond = Math.max(5, (targetCar.conditionPercent ?? 100) - picked.conditionDrop);
        globalState = {
          ...globalState,
          ownedCars: globalState.ownedCars.map((c) =>
            c.id === targetCar.id
              ? { ...c, activeFault: fault, conditionPercent: nextCond }
              : c
          ),
        };
        notify();
      }

      return { success: true, fault };
    },

    repairCar: (
      carId: string | null,
      repairType: 'fault_repair' | 'preventive_check' | 'full_overhaul',
      shopId: string
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const shop = BALHAE_REPAIR_SHOPS.find((s) => s.id === shopId) || BALHAE_REPAIR_SHOPS[0];
      const targetCar = carId && carId !== 'DEMO_CAR'
        ? globalState.ownedCars.find((c) => c.id === carId) || null
        : null;

      let baseCost = shop.checkupFeeKRW;
      let actionLabel = '정기 점검 & 소모품 교환';
      if (repairType === 'fault_repair') {
        baseCost = targetCar?.activeFault?.repairCostKRW || 120000;
        actionLabel = targetCar?.activeFault
          ? `고장 정밀 수리 (${targetCar.activeFault.title})`
          : '고장 부위 정밀 수리';
      } else if (repairType === 'full_overhaul') {
        baseCost = shop.overhaulFeeKRW;
        actionLabel = '프리미엄 풀 정비 · 오버홀';
      }

      const isDev = user.role === 'developer';
      const costPaid = isDev ? 0 : baseCost;
      const vatCalc = computeConsumptionTax(user, costPaid, globalState.taxSettings);
      const totalWithTax = costPaid + vatCalc.taxAmount;
      if (!isDev && user.balance < totalWithTax) {
        return {
          success: false,
          message: `정비 비용이 부족합니다. (필요: ${totalWithTax.toLocaleString()}원)`,
        };
      }

      const updatedBalance = isDev ? user.balance : user.balance - totalWithTax;
      const nowIso = new Date().toISOString();

      let nextCondition = 100;
      let nextFault: CarFaultInfo | null = null;
      if (targetCar) {
        const curCond = targetCar.conditionPercent ?? 100;
        if (repairType === 'fault_repair') {
          nextCondition = Math.min(100, Math.max(88, curCond + 35));
          nextFault = null;
        } else if (repairType === 'preventive_check') {
          nextCondition = 100;
          // 정기 점검 시 경미 고장은 함께 조치, 심각/주의 고장은 정밀 수리 권장
          nextFault =
            targetCar.activeFault && targetCar.activeFault.severity !== '경미'
              ? targetCar.activeFault
              : null;
        } else {
          // full_overhaul
          nextCondition = 100;
          nextFault = null;
        }
      }

      const carLabel = targetCar ? `${targetCar.model} (${targetCar.plateNumber})` : '시승 차량';
      const tx: TransactionRecord = {
        id: createUniqueId('tx-repair'),
        userId: user.id,
        type: 'car_repair',
        title: `[${shop.name}] ${actionLabel} - ${carLabel}`,
        amount: costPaid === 0 ? 0 : -costPaid,
        balanceAfter: isDev ? user.balance : user.balance - costPaid,
        timestamp: nowIso,
        details: isDev
          ? `황제 국고 지원으로 전액 무료 정비 완료 (차량 컨디션 ${nextCondition}% 회복)`
          : `정비 비용 ${costPaid.toLocaleString()}원 결제 완료 (차량 컨디션 ${nextCondition}% 회복)${
              vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원` : ''
            }`,
      };

      const txs: TransactionRecord[] = [tx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-repair-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - 차량정비`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp: nowIso,
          details: `[${shop.name}] 정비 비용 ${costPaid.toLocaleString()}원 국고 납부`,
        });
      }

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        ownedCars: targetCar
          ? globalState.ownedCars.map((c) =>
              c.id === targetCar.id
                ? {
                    ...c,
                    conditionPercent: nextCondition,
                    activeFault: nextFault,
                    lastMaintainedAt: nowIso,
                    repairCount: (c.repairCount ?? 0) + 1,
                  }
                : c
            )
          : globalState.ownedCars,
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          ilsanKRW: prevTotals.ilsanKRW + (shop.district === '일산구' ? vatCalc.taxAmount : 0),
          deogyangKRW: prevTotals.deogyangKRW + (shop.district === '덕양구' ? vatCalc.taxAmount : 0),
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        costPaid,
        shop,
        nextCondition,
        clearedFault: nextFault === null,
        message: isDev
          ? `🔧 [${shop.name}] 황제 국고 지원으로 '${actionLabel}' 정비를 완료했습니다! (컨디션 ${nextCondition}%)`
          : `🔧 [${shop.name}] '${actionLabel}' 완료! (-${costPaid.toLocaleString()}원 · 컨디션 ${nextCondition}%)`,
      };
    },

    towCarToRepairShop: (carId: string | null, shopId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const shop = BALHAE_REPAIR_SHOPS.find((s) => s.id === shopId) || BALHAE_REPAIR_SHOPS[0];
      const targetCar = carId && carId !== 'DEMO_CAR'
        ? globalState.ownedCars.find((c) => c.id === carId) || null
        : null;
      const isDev = user.role === 'developer';
      const costPaid = isDev ? 0 : shop.towFeeKRW;

      if (!isDev && user.balance < costPaid) {
        return {
          success: false,
          message: `긴급 견인 비용이 부족합니다. (필요: ${costPaid.toLocaleString()}원)`,
        };
      }

      const updatedBalance = isDev ? user.balance : user.balance - costPaid;
      const carLabel = targetCar ? `${targetCar.model} (${targetCar.plateNumber})` : '시승 차량';
      const tx: TransactionRecord = {
        id: createUniqueId('tx-tow'),
        userId: user.id,
        type: 'car_repair',
        title: `🚑 [${shop.name}] 긴급 견인차 출동 (${carLabel})`,
        amount: costPaid === 0 ? 0 : -costPaid,
        balanceAfter: updatedBalance,
        timestamp: new Date().toISOString(),
        details: isDev
          ? '황제 국고 지원으로 긴급 견인 무상 출동 완료'
          : `${shop.address}까지 안전 견인 입고 완료 (-${costPaid.toLocaleString()}원)`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: updatedBalance } : u)),
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        costPaid,
        shop,
        message: isDev
          ? `🚑 황제 긴급 견인차가 출동하여 [${shop.name}] 정비 베이로 입고했습니다! (무료)`
          : `🚑 긴급 견인 완료! [${shop.name}]으로 이동했습니다. (-${costPaid.toLocaleString()}원)`,
      };
    },

    // --- Balhae Empire National Tax Service (발해국세청 · 황토 전역 세금 시스템) ---
    getUserHoldingsTaxEstimate: (userId?: string): HoldingsTaxEstimate => {
      const target =
        (userId ? state.users.find((u) => u.id === userId) : currentUser) || currentUser;
      const { multiplier, discountPct, isExempt } = getUserTaxMultiplier(target, state.taxSettings);
      const myCars = state.ownedCars.filter((c) => c.ownerId === target.id);
      const vehicleCount = myCars.length;
      const rawVehicleTax = vehicleCount * Math.max(0, state.taxSettings.vehicleAnnualTaxKRW);

      const myTaxableHouses = state.houses.filter(
        (h) => h.ownerId === target.id && !isHouseUnsellableRoyalGrant(h, target)
      );
      const propertyCount = myTaxableHouses.length;
      const propertyValueKRW = myTaxableHouses.reduce((acc, h) => {
        const idx = h.district === '일산구' ? state.ilsanPriceIndex : state.deogyangPriceIndex;
        return acc + Math.round(h.basePrice * idx);
      }, 0);
      const rawPropertyTax = Math.round(
        propertyValueKRW * (Math.max(0, state.taxSettings.propertyTaxRatePct) / 100)
      );

      const myBusinesses = state.businesses.filter((b) => b.ownerId === target.id);
      const businessCount = myBusinesses.length;
      const rawBusinessTax = businessCount * Math.max(0, state.taxSettings.businessTaxPerBizKRW);
      const rawTerritoryTax = target.role === 'developer' ? 0 : Math.max(0, state.taxSettings.territoryLandTaxKRW || 0);

      const subtotalKRW = rawVehicleTax + rawPropertyTax + rawBusinessTax + rawTerritoryTax;
      const vehicleTaxKRW = isExempt ? 0 : Math.round(rawVehicleTax * multiplier);
      const propertyTaxKRW = isExempt ? 0 : Math.round(rawPropertyTax * multiplier);
      const businessTaxKRW = isExempt ? 0 : Math.round(rawBusinessTax * multiplier);
      const territoryTaxKRW = isExempt ? 0 : Math.round(rawTerritoryTax * multiplier);
      const totalKRW = vehicleTaxKRW + propertyTaxKRW + businessTaxKRW + territoryTaxKRW;

      return {
        vehicleCount,
        vehicleTaxKRW,
        propertyCount,
        propertyValueKRW,
        propertyTaxKRW,
        businessCount,
        businessTaxKRW,
        territoryTaxKRW,
        subtotalKRW,
        discountPct,
        isExempt,
        totalKRW,
      };
    },

    getEffectiveAcquisitionTax: (basePrice: number, kind: 'car' | 'realestate') => {
      const rate =
        kind === 'car'
          ? state.taxSettings.carAcquisitionTaxRatePct
          : state.taxSettings.realEstateTaxRatePct;
      return computeAcquisitionTax(currentUser, basePrice, rate, state.taxSettings);
    },

    issueTaxBillForCurrentUser: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const ts = globalState.taxSettings;
      if (!ts.enabled) {
        return { success: false, message: '현재 대발해제국 세금 제도가 비활성화(면세) 상태입니다.' };
      }

      const { multiplier, discountPct, isExempt } = getUserTaxMultiplier(user, ts);
      if (isExempt) {
        return { success: false, message: `현재 신분(${user.socialRank})은 전액 면세 대상입니다.` };
      }

      const myCars = globalState.ownedCars.filter((c) => c.ownerId === user.id);
      const myHouses = globalState.houses.filter(
        (h) => h.ownerId === user.id && !isHouseUnsellableRoyalGrant(h, user)
      );
      const myBusinesses = globalState.businesses.filter((b) => b.ownerId === user.id);

      const propVal = myHouses.reduce((acc, h) => {
        const idx = h.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
        return acc + Math.round(h.basePrice * idx);
      }, 0);

      const vehicleTaxKRW = Math.round(myCars.length * Math.max(0, ts.vehicleAnnualTaxKRW) * multiplier);
      const propertyTaxKRW = Math.round(propVal * (Math.max(0, ts.propertyTaxRatePct) / 100) * multiplier);
      const businessTaxKRW = Math.round(myBusinesses.length * Math.max(0, ts.businessTaxPerBizKRW) * multiplier);
      const territoryTaxKRW = Math.round(Math.max(0, ts.territoryLandTaxKRW || 0) * multiplier);
      const totalKRW = vehicleTaxKRW + propertyTaxKRW + businessTaxKRW + territoryTaxKRW;

      if (totalKRW <= 0) {
        return { success: false, message: '과세 대상 보유 자산 및 영토세가 없어 고지서가 산정되지 않았습니다.' };
      }

      const activeCats = [
        vehicleTaxKRW > 0 ? '자동차세' : null,
        propertyTaxKRW > 0 ? '재산세' : null,
        businessTaxKRW > 0 ? '사업자세' : null,
        territoryTaxKRW > 0 ? '영토세' : null,
      ].filter(Boolean) as TaxBillCategory[];

      const category: TaxBillCategory = activeCats.length === 1 ? activeCats[0] : '종합보유세';
      const nowIso = new Date().toISOString();
      const citizenDistrict = getCitizenTerritoryDistrict(user, globalState.houses, globalState.businesses);
      const bill: TaxBillRecord = {
        id: createUniqueId('bill'),
        userId: user.id,
        userNickname: user.nickname,
        category,
        title: `${category} 자진 신고 고지서 [${citizenDistrict}]`,
        details: `황토영토세 ${territoryTaxKRW.toLocaleString()}원 · 자동차세 ${vehicleTaxKRW.toLocaleString()}원 · 재산세 ${propertyTaxKRW.toLocaleString()}원 · 사업자세 ${businessTaxKRW.toLocaleString()}원`,
        amountKRW: totalKRW,
        breakdown: {
          vehicleTaxKRW,
          propertyTaxKRW,
          businessTaxKRW,
          territoryTaxKRW,
          discountRatePct: discountPct,
        },
        status: 'unpaid',
        issuedAt: nowIso,
      };

      globalState = {
        ...globalState,
        taxBills: [bill, ...globalState.taxBills],
      };
      notify();
      return {
        success: true,
        bill,
        message: `🧾 [${user.nickname}]님 앞으로 ${totalKRW.toLocaleString()}원 세금 고지서가 발부되었습니다.`,
      };
    },

    issueNationwideTaxBills: () => {
      const issuer = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!issuer || (issuer.role !== 'developer' && issuer.socialRank !== '황제')) {
        return {
          success: false,
          issuedCount: 0,
          totalBilledKRW: 0,
          message: '황제(개발자) 권한으로만 전 시민 일괄 과세를 부과할 수 있습니다.',
        };
      }

      const ts = globalState.taxSettings;
      if (!ts.enabled) {
        return {
          success: false,
          issuedCount: 0,
          totalBilledKRW: 0,
          message: '세금 시스템이 OFF 상태입니다. 먼저 세금 징수를 활성화해 주세요.',
        };
      }

      const nowIso = new Date().toISOString();
      const newBills: TaxBillRecord[] = [];
      let totalBilledKRW = 0;

      for (const u of globalState.users) {
        if (u.role === 'developer') continue;
        const { multiplier, discountPct, isExempt } = getUserTaxMultiplier(u, ts);
        if (isExempt) continue;

        const myCars = globalState.ownedCars.filter((c) => c.ownerId === u.id);
        const myHouses = globalState.houses.filter(
          (h) => h.ownerId === u.id && !isHouseUnsellableRoyalGrant(h, u)
        );
        const myBusinesses = globalState.businesses.filter((b) => b.ownerId === u.id);

        const propVal = myHouses.reduce((acc, h) => {
          const idx = h.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
          return acc + Math.round(h.basePrice * idx);
        }, 0);

        const vehicleTaxKRW = Math.round(myCars.length * Math.max(0, ts.vehicleAnnualTaxKRW) * multiplier);
        const propertyTaxKRW = Math.round(propVal * (Math.max(0, ts.propertyTaxRatePct) / 100) * multiplier);
        const businessTaxKRW = Math.round(myBusinesses.length * Math.max(0, ts.businessTaxPerBizKRW) * multiplier);
        const territoryTaxKRW = Math.round(Math.max(0, ts.territoryLandTaxKRW || 0) * multiplier);
        const amountKRW = vehicleTaxKRW + propertyTaxKRW + businessTaxKRW + territoryTaxKRW;

        if (amountKRW <= 0) continue;

        const activeCats = [
          vehicleTaxKRW > 0 ? '자동차세' : null,
          propertyTaxKRW > 0 ? '재산세' : null,
          businessTaxKRW > 0 ? '사업자세' : null,
          territoryTaxKRW > 0 ? '영토세' : null,
        ].filter(Boolean) as TaxBillCategory[];
        const category: TaxBillCategory = activeCats.length === 1 ? activeCats[0] : '종합보유세';
        const citizenDistrict = getCitizenTerritoryDistrict(u, globalState.houses, globalState.businesses);

        newBills.push({
          id: createUniqueId(`bill-${u.id}`),
          userId: u.id,
          userNickname: u.nickname,
          category,
          title: `정기 ${category} 납세 고지서 [${citizenDistrict}]`,
          details: `영토세 ${territoryTaxKRW.toLocaleString()}원 · 차량 ${myCars.length}대(${vehicleTaxKRW.toLocaleString()}원) · 부동산 ${myHouses.length}채(${propertyTaxKRW.toLocaleString()}원) · 사업 ${myBusinesses.length}곳(${businessTaxKRW.toLocaleString()}원)`,
          amountKRW,
          breakdown: {
            vehicleTaxKRW,
            propertyTaxKRW,
            businessTaxKRW,
            territoryTaxKRW,
            discountRatePct: discountPct,
          },
          status: 'unpaid',
          issuedAt: nowIso,
        });
        totalBilledKRW += amountKRW;
      }

      if (newBills.length === 0) {
        return {
          success: false,
          issuedCount: 0,
          totalBilledKRW: 0,
          message: '과세 가능한 시민이 없습니다.',
        };
      }

      globalState = {
        ...globalState,
        taxBills: [...newBills, ...globalState.taxBills],
      };
      notify();
      return {
        success: true,
        issuedCount: newBills.length,
        totalBilledKRW,
        message: `🏛️ 발해제국 전 시민 ${newBills.length}명에게 정기 종합·영토세 고지서 총 ${totalBilledKRW.toLocaleString()}원을 발부했습니다.`,
      };
    },

    collectTerritoryTaxes: (zone: BalhaeTaxCollectionZone = 'ALL') => {
      const issuer = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!issuer || (issuer.role !== 'developer' && issuer.socialRank !== '황제')) {
        return {
          success: false,
          collectedCount: 0,
          totalCollectedKRW: 0,
          ilsanKRW: 0,
          deogyangKRW: 0,
          directTerritoryKRW: 0,
          unpaidSettledKRW: 0,
          message: '황제(개발자) 권한으로만 발해제국 황토 전역 세금을 징수할 수 있습니다.',
        };
      }

      const ts = globalState.taxSettings;
      if (!ts.enabled) {
        return {
          success: false,
          collectedCount: 0,
          totalCollectedKRW: 0,
          ilsanKRW: 0,
          deogyangKRW: 0,
          directTerritoryKRW: 0,
          unpaidSettledKRW: 0,
          message: '세금 시스템이 OFF 상태입니다. 먼저 세금 징수를 활성화(ON)해 주세요.',
        };
      }

      const nowIso = new Date().toISOString();
      const userBalances = new Map<string, number>(
        globalState.users.map((u) => [u.id, u.balance])
      );
      const settledBillIds = new Set<string>();
      const newTxs: TransactionRecord[] = [];
      let totalCollectedKRW = 0;
      let ilsanKRW = 0;
      let deogyangKRW = 0;
      let directTerritoryKRW = 0;
      let unpaidSettledKRW = 0;
      let collectedCount = 0;

      // 1) 미납 고지서 일괄 강제 수납 ('ALL' 또는 'UNPAID_ONLY')
      if (zone === 'ALL' || zone === 'UNPAID_ONLY') {
        for (const bill of globalState.taxBills) {
          if (bill.status !== 'unpaid') continue;
          const owner = globalState.users.find((u) => u.id === bill.userId);
          if (!owner || owner.role === 'developer') continue;
          const curBal = userBalances.get(owner.id) ?? owner.balance;
          const collected = Math.min(curBal, bill.amountKRW);
          if (collected <= 0) continue;

          const nextBal = curBal - collected;
          userBalances.set(owner.id, nextBal);
          settledBillIds.add(bill.id);
          unpaidSettledKRW += collected;
          totalCollectedKRW += collected;
          collectedCount += 1;

          const ownerDistrict = getCitizenTerritoryDistrict(owner, globalState.houses, globalState.businesses);
          if (ownerDistrict === '일산구') ilsanKRW += collected;
          else deogyangKRW += collected;

          newTxs.push({
            id: createUniqueId(`tx-tax-settle-${bill.id}`),
            userId: owner.id,
            type: 'tax_payment',
            title: `🏛️ 황실 국세청 미납 고지서 징수 (${bill.category})`,
            amount: -collected,
            balanceAfter: nextBal,
            timestamp: nowIso,
            details: `${ownerDistrict} 관할 · [${bill.title}] ${collected.toLocaleString()}원 국고 강제 수납`,
          });
        }
      }

      // 2) 발해제국 황토(영토) 전역 정기·직할 징수 ('ALL' | '일산구' | '덕양구')
      if (zone !== 'UNPAID_ONLY') {
        for (const u of globalState.users) {
          if (u.role === 'developer') continue;
          const { multiplier, isExempt } = getUserTaxMultiplier(u, ts);
          if (isExempt) continue;

          const citizenDistrict = getCitizenTerritoryDistrict(u, globalState.houses, globalState.businesses);
          if (zone !== 'ALL' && citizenDistrict !== zone) continue;

          const myCars = globalState.ownedCars.filter((c) => c.ownerId === u.id);
          const myHouses = globalState.houses.filter(
            (h) =>
              h.ownerId === u.id &&
              !isHouseUnsellableRoyalGrant(h, u) &&
              (zone === 'ALL' || h.district === zone)
          );
          const myBusinesses = globalState.businesses.filter(
            (b) => b.ownerId === u.id && b.territory === '발해제국'
          );

          const propVal = myHouses.reduce((acc, h) => {
            const idx = h.district === '일산구' ? globalState.ilsanPriceIndex : globalState.deogyangPriceIndex;
            return acc + Math.round(h.basePrice * idx);
          }, 0);

          const territoryTaxKRW = Math.round(Math.max(0, ts.territoryLandTaxKRW || 0) * multiplier);
          const vehicleTaxKRW = Math.round(myCars.length * Math.max(0, ts.vehicleAnnualTaxKRW) * multiplier);
          const propertyTaxKRW = Math.round(propVal * (Math.max(0, ts.propertyTaxRatePct) / 100) * multiplier);
          const businessTaxKRW = Math.round(myBusinesses.length * Math.max(0, ts.businessTaxPerBizKRW) * multiplier);
          const dueKRW = territoryTaxKRW + vehicleTaxKRW + propertyTaxKRW + businessTaxKRW;

          if (dueKRW <= 0) continue;

          const curBal = userBalances.get(u.id) ?? u.balance;
          const collected = Math.min(curBal, dueKRW);
          if (collected <= 0) continue;

          const nextBal = curBal - collected;
          userBalances.set(u.id, nextBal);
          totalCollectedKRW += collected;
          collectedCount += 1;

          const directPortion = Math.min(collected, territoryTaxKRW);
          directTerritoryKRW += directPortion;
          if (citizenDistrict === '일산구') ilsanKRW += collected;
          else deogyangKRW += collected;

          newTxs.push({
            id: createUniqueId(`tx-tax-terr-${u.id}`),
            userId: u.id,
            type: 'tax_payment',
            title: `🏛️ 발해제국 황토 전역 세금 징수 [${citizenDistrict}]`,
            amount: -collected,
            balanceAfter: nextBal,
            timestamp: nowIso,
            details: `${citizenDistrict} 관할 · 영토세 ${territoryTaxKRW.toLocaleString()} + 자동차 ${vehicleTaxKRW.toLocaleString()} + 재산 ${propertyTaxKRW.toLocaleString()} + 사업 ${businessTaxKRW.toLocaleString()}원 국고 납부`,
          });
        }
      }

      if (totalCollectedKRW <= 0) {
        return {
          success: false,
          collectedCount: 0,
          totalCollectedKRW: 0,
          ilsanKRW: 0,
          deogyangKRW: 0,
          directTerritoryKRW: 0,
          unpaidSettledKRW: 0,
          message:
            zone === 'UNPAID_ONLY'
              ? '징수 가능한 미납 세금 고지서가 없습니다.'
              : `[${zone === 'ALL' ? '발해제국 황토 전역' : zone}]에서 징수 가능한 과세 대상 잔액이 없습니다.`,
        };
      }

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => {
          const nextBal = userBalances.get(u.id);
          return nextBal !== undefined ? { ...u, balance: nextBal } : u;
        }),
        taxBills: globalState.taxBills.map((b) =>
          settledBillIds.has(b.id) ? { ...b, status: 'paid', paidAt: nowIso } : b
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + totalCollectedKRW,
        territoryTaxTotals: {
          ...prevTotals,
          ilsanKRW: prevTotals.ilsanKRW + ilsanKRW,
          deogyangKRW: prevTotals.deogyangKRW + deogyangKRW,
          directTerritoryKRW: prevTotals.directTerritoryKRW + directTerritoryKRW,
        },
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();

      const zoneLabel =
        zone === 'ALL'
          ? '발해제국 황토 전역(일산구·덕양구·직할영토)'
          : zone === 'UNPAID_ONLY'
          ? '전국 미납 고지서 일괄'
          : `발해제국 ${zone} 전역`;

      return {
        success: true,
        collectedCount,
        totalCollectedKRW,
        ilsanKRW,
        deogyangKRW,
        directTerritoryKRW,
        unpaidSettledKRW,
        message: `🏛️ [${zoneLabel}] 세금 징수 완료! 총 ${collectedCount}건 · +${totalCollectedKRW.toLocaleString()}원이 국고로 입금되었습니다. (일산 ${ilsanKRW.toLocaleString()}원 · 덕양 ${deogyangKRW.toLocaleString()}원)`,
      };
    },

    payTaxBill: (billId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const bill = globalState.taxBills.find((b) => b.id === billId);
      if (!bill) return { success: false, message: '세금 고지서를 찾을 수 없습니다.' };
      if (bill.status === 'paid') return { success: false, message: '이미 납부가 완료된 고지서입니다.' };
      if (bill.userId !== user.id && user.role !== 'developer') {
        return { success: false, message: '본인 명의의 세금 고지서만 납부할 수 있습니다.' };
      }

      const isDev = user.role === 'developer';
      const targetPayer = globalState.users.find((u) => u.id === bill.userId) || user;
      const payerIsDev = targetPayer.role === 'developer';

      if (!payerIsDev && !isDev && targetPayer.balance < bill.amountKRW) {
        return {
          success: false,
          message: `납부 잔액이 부족합니다. (필요: ${bill.amountKRW.toLocaleString()}원 / 보유: ${targetPayer.balance.toLocaleString()}원)`,
        };
      }

      const actualDebit = isDev ? 0 : bill.amountKRW;
      const nextBalance = payerIsDev ? targetPayer.balance : targetPayer.balance - actualDebit;
      const nowIso = new Date().toISOString();

      const tx: TransactionRecord = {
        id: createUniqueId('tx-tax-pay'),
        userId: user.id,
        type: 'tax_payment',
        title: `🧾 ${bill.category} 납부 (${bill.userNickname})`,
        amount: actualDebit === 0 ? 0 : -actualDebit,
        balanceAfter: isDev ? user.balance : nextBalance,
        timestamp: nowIso,
        details: bill.details,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === targetPayer.id && !isDev ? { ...u, balance: nextBalance } : u
        ),
        taxBills: globalState.taxBills.map((b) =>
          b.id === billId ? { ...b, status: 'paid', paidAt: nowIso } : b
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + actualDebit,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        paidKRW: actualDebit,
        message:
          actualDebit > 0
            ? `🧾 ${bill.category} ${actualDebit.toLocaleString()}원 납부가 완료되었습니다!`
            : `👑 황제 면세/대납 처리로 고지서가 완납 처리되었습니다.`,
      };
    },

    payAllMyTaxBills: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, paidCount: 0, paidKRW: 0, message: '로그인이 필요합니다.' };

      const unpaid = globalState.taxBills.filter((b) => b.userId === user.id && b.status === 'unpaid');
      if (unpaid.length === 0) {
        return { success: false, paidCount: 0, paidKRW: 0, message: '미납된 세금 고지서가 없습니다.' };
      }

      const isDev = user.role === 'developer';
      const totalDue = isDev ? 0 : unpaid.reduce((sum, b) => sum + b.amountKRW, 0);

      if (!isDev && user.balance < totalDue) {
        return {
          success: false,
          paidCount: 0,
          paidKRW: 0,
          message: `일괄 납부 잔액이 부족합니다. (필요: ${totalDue.toLocaleString()}원 / 보유: ${user.balance.toLocaleString()}원)`,
        };
      }

      const nextBalance = isDev ? user.balance : user.balance - totalDue;
      const nowIso = new Date().toISOString();
      const unpaidIds = new Set(unpaid.map((b) => b.id));

      const tx: TransactionRecord = {
        id: createUniqueId('tx-tax-payall'),
        userId: user.id,
        type: 'tax_payment',
        title: `🧾 미납 세금 ${unpaid.length}건 일괄 완납`,
        amount: totalDue === 0 ? 0 : -totalDue,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: unpaid.map((b) => `${b.category} ${b.amountKRW.toLocaleString()}원`).join(' · '),
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) => (u.id === user.id ? { ...u, balance: nextBalance } : u)),
        taxBills: globalState.taxBills.map((b) =>
          unpaidIds.has(b.id) ? { ...b, status: 'paid', paidAt: nowIso } : b
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + totalDue,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        paidCount: unpaid.length,
        paidKRW: totalDue,
        message: `🧾 미납 세금 ${unpaid.length}건 (${totalDue.toLocaleString()}원) 일괄 납부가 완료되었습니다!`,
      };
    },

    updateTaxSettings: (partial: Partial<TaxSettings>) => {
      const next: TaxSettings = {
        ...globalState.taxSettings,
        ...partial,
        incomeTaxRatePct: Math.max(0, Math.min(50, Number((partial.incomeTaxRatePct ?? globalState.taxSettings.incomeTaxRatePct).toFixed(1)))),
        carAcquisitionTaxRatePct: Math.max(0, Math.min(50, Number((partial.carAcquisitionTaxRatePct ?? globalState.taxSettings.carAcquisitionTaxRatePct).toFixed(1)))),
        realEstateTaxRatePct: Math.max(0, Math.min(50, Number((partial.realEstateTaxRatePct ?? globalState.taxSettings.realEstateTaxRatePct).toFixed(1)))),
        propertyTaxRatePct: Math.max(0, Math.min(10, Number((partial.propertyTaxRatePct ?? globalState.taxSettings.propertyTaxRatePct).toFixed(2)))),
        vehicleAnnualTaxKRW: Math.max(0, Math.round(partial.vehicleAnnualTaxKRW ?? globalState.taxSettings.vehicleAnnualTaxKRW)),
        businessTaxPerBizKRW: Math.max(0, Math.round(partial.businessTaxPerBizKRW ?? globalState.taxSettings.businessTaxPerBizKRW)),
        territoryLandTaxKRW: Math.max(0, Math.round(partial.territoryLandTaxKRW ?? globalState.taxSettings.territoryLandTaxKRW ?? 50000)),
        consumptionVatRatePct: Math.max(0, Math.min(30, Number((partial.consumptionVatRatePct ?? globalState.taxSettings.consumptionVatRatePct ?? 5).toFixed(1)))),
        domesticTollKRW: Math.max(0, Math.round(partial.domesticTollKRW ?? globalState.taxSettings.domesticTollKRW ?? 500)),
        royalDiscountPct: Math.max(0, Math.min(100, Math.round(partial.royalDiscountPct ?? globalState.taxSettings.royalDiscountPct))),
      };

      globalState = {
        ...globalState,
        taxSettings: next,
      };
      notify();
      return {
        success: true,
        taxSettings: next,
        message: next.enabled
          ? `🏛️ 대발해제국 황토 전역 세법 설정이 저장되었습니다. (소득세 ${next.incomeTaxRatePct}% · 소비세 ${next.consumptionVatRatePct}% · 영토세 ${next.territoryLandTaxKRW.toLocaleString()}원 · 통행세 ${next.domesticTollKRW.toLocaleString()}원)`
          : `🏛️ 전 국민 세금 징수가 일시 중단(전면 면세)되었습니다.`,
      };
    },

    distributeTaxTreasuryDividend: (amountPerCitizenKRW: number) => {
      const issuer = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!issuer || (issuer.role !== 'developer' && issuer.socialRank !== '황제')) {
        return {
          success: false,
          recipientCount: 0,
          totalDistributedKRW: 0,
          message: '황제(개발자) 권한으로만 세수 환급·민생지원금을 지급할 수 있습니다.',
        };
      }

      const amount = Math.floor(amountPerCitizenKRW);
      if (amount <= 0) {
        return {
          success: false,
          recipientCount: 0,
          totalDistributedKRW: 0,
          message: '1인당 환급액은 0원보다 커야 합니다.',
        };
      }

      const citizens = globalState.users.filter((u) => u.role !== 'developer');
      if (citizens.length === 0) {
        return {
          success: false,
          recipientCount: 0,
          totalDistributedKRW: 0,
          message: '환급 대상 시민이 없습니다.',
        };
      }

      const totalDistributedKRW = amount * citizens.length;
      const availableTreasury = globalState.imperialTaxTreasuryKRW || 0;
      if (availableTreasury < totalDistributedKRW) {
        return {
          success: false,
          recipientCount: 0,
          totalDistributedKRW: 0,
          message: `국세청 누적 세수가 부족합니다. (필요: ${totalDistributedKRW.toLocaleString()}원 / 누적 세수: ${availableTreasury.toLocaleString()}원)`,
        };
      }

      const nowIso = new Date().toISOString();
      const refundTxs: TransactionRecord[] = citizens.map((c) => ({
        id: createUniqueId(`tx-tax-refund-${c.id}`),
        userId: c.id,
        type: 'tax_refund',
        title: '🏛️ 국세청 세수 환급 · 민생지원금 지급',
        amount,
        balanceAfter: c.balance + amount,
        timestamp: nowIso,
        details: `대발해제국 황실 세수 환원 정책 (${citizens.length}명 대상 균등 지급)`,
      }));

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.role !== 'developer' ? { ...u, balance: u.balance + amount } : u
        ),
        imperialTaxTreasuryKRW: availableTreasury - totalDistributedKRW,
        transactions: [...refundTxs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        recipientCount: citizens.length,
        totalDistributedKRW,
        message: `🏛️ 시민 ${citizens.length}명에게 1인당 ${amount.toLocaleString()}원씩 총 ${totalDistributedKRW.toLocaleString()}원 세수 환급이 완료되었습니다!`,
      };
    },

    // --- Intercity Bus Route Actions (시외버스 노선 개설 · 배차 · 운행 정산) ---
    createIntercityBusRoute: (payload: {
      routeNumber?: string;
      routeName: string;
      originRegion: IntercityBusRegion;
      originStop: string;
      destinationRegion: IntercityBusRegion;
      destinationStop: string;
      stops: IntercityBusStop[];
      totalDistanceKm: number;
      estimatedDurationMin: number;
      fareKRW: number;
      assignedBusId?: string;
      recommendedByGemini?: boolean;
      geminiRationale?: string;
    }) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) {
        return { success: false, message: '로그인이 필요합니다.' };
      }
      const allowedSet = new Set<string>(INTERCITY_BUS_REGION_OPTIONS.map((r) => r.region));
      if (!allowedSet.has(payload.originRegion) || !allowedSet.has(payload.destinationRegion)) {
        return {
          success: false,
          message: '허가된 시외직통버스 운행가능 권역(9개 권역) 내에서만 노선을 개설할 수 있습니다.',
        };
      }
      if (!Array.isArray(payload.stops) || payload.stops.length !== 6) {
        return {
          success: false,
          message: '시외버스 노선은 출발지·목적지 포함 정확히 6개 정류장으로 구성되어야 합니다.',
        };
      }

      const assignedBus = payload.assignedBusId
        ? globalState.ownedCars.find((c) => c.id === payload.assignedBusId && c.ownerId === user.id)
        : globalState.ownedCars.find(
            (c) =>
              c.ownerId === user.id &&
              (c.isIntercityBus ||
                c.model === '현대 유니버스' ||
                c.model === '스카니아 투어링' ||
                c.model === '볼보 9700' ||
                c.model === '만 라이온스 코치')
          );

      const routeNum =
        (payload.routeNumber || '').trim() ||
        `${Math.floor(8100 + Math.random() * 890)} 직통`;

      const normalizedStops: IntercityBusStop[] = payload.stops.map((s, idx) => ({
        ...s,
        order: idx + 1,
        isOrigin: idx === 0,
        isDestination: idx === 5,
      }));

      const newRoute: IntercityBusRoute = {
        id: createUniqueId('bus-route'),
        routeNumber: routeNum,
        routeName: payload.routeName.trim() || `${payload.originStop} ➔ ${payload.destinationStop}`,
        originRegion: payload.originRegion,
        originStop: payload.originStop,
        destinationRegion: payload.destinationRegion,
        destinationStop: payload.destinationStop,
        stops: normalizedStops,
        totalDistanceKm: Math.max(5, Number(payload.totalDistanceKm.toFixed(1))),
        estimatedDurationMin: Math.max(15, Math.round(payload.estimatedDurationMin)),
        fareKRW: Math.max(2000, Math.round(payload.fareKRW / 100) * 100),
        assignedBusId: assignedBus?.id,
        assignedBusPlate: assignedBus?.plateNumber,
        assignedBusModel: assignedBus?.model,
        ownerId: user.id,
        ownerNickname: user.nickname,
        recommendedByGemini: Boolean(payload.recommendedByGemini),
        geminiRationale: payload.geminiRationale,
        dispatchCount: 0,
        totalEarnedKRW: 0,
        active: true,
        createdAt: new Date().toISOString(),
      };

      globalState = {
        ...globalState,
        intercityBusRoutes: [newRoute, ...globalState.intercityBusRoutes],
      };
      notify();

      return {
        success: true,
        route: newRoute,
        message: `🚌 [${newRoute.routeNumber}] ${newRoute.routeName} (6개 정류장) 시외버스 노선이 공식 개설되었습니다!`,
      };
    },

    assignBusToIntercityRoute: (routeId: string, carId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const bus = globalState.ownedCars.find((c) => c.id === carId);
      const route = globalState.intercityBusRoutes.find((r) => r.id === routeId);
      if (!user || !bus || !route) {
        return { success: false, message: '노선 또는 차량 정보를 찾을 수 없습니다.' };
      }
      globalState = {
        ...globalState,
        intercityBusRoutes: globalState.intercityBusRoutes.map((r) =>
          r.id === routeId
            ? {
                ...r,
                assignedBusId: bus.id,
                assignedBusPlate: bus.plateNumber,
                assignedBusModel: bus.model,
              }
            : r
        ),
      };
      notify();
      return {
        success: true,
        message: `🚌 [${route.routeNumber}] 노선에 [${bus.model} · ${bus.plateNumber}] 차량이 배차되었습니다!`,
      };
    },

    toggleIntercityBusRoute: (routeId: string) => {
      const target = globalState.intercityBusRoutes.find((r) => r.id === routeId);
      if (!target) return;
      globalState = {
        ...globalState,
        intercityBusRoutes: globalState.intercityBusRoutes.map((r) =>
          r.id === routeId ? { ...r, active: !r.active } : r
        ),
      };
      notify();
    },

    updateIntercityBusRouteNumber: (routeId: string, nextRouteNumber: string) => {
      const trimmed = nextRouteNumber.trim();
      if (!trimmed) {
        return { success: false, message: '노선 번호를 입력해 주세요.' };
      }
      const target = globalState.intercityBusRoutes.find((r) => r.id === routeId);
      if (!target) {
        return { success: false, message: '노선을 찾을 수 없습니다.' };
      }
      globalState = {
        ...globalState,
        intercityBusRoutes: globalState.intercityBusRoutes.map((r) =>
          r.id === routeId ? { ...r, routeNumber: trimmed } : r
        ),
      };
      notify();
      return {
        success: true,
        message: `🚌 시외버스 노선 번호가 [${trimmed}]으로 변경되었습니다.`,
      };
    },

    deleteIntercityBusRoute: (routeId: string) => {
      globalState = {
        ...globalState,
        intercityBusRoutes: globalState.intercityBusRoutes.filter((r) => r.id !== routeId),
      };
      notify();
      return { success: true, message: '시외버스 노선이 폐지되었습니다.' };
    },

    completeIntercityBusTrip: (routeId: string, passengerCount?: number) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const route = globalState.intercityBusRoutes.find((r) => r.id === routeId);
      if (!user || !route) {
        return {
          success: false,
          passengers: 0,
          grossEarned: 0,
          taxWithheld: 0,
          netEarned: 0,
          message: '운행 노선 정보를 찾을 수 없습니다.',
        };
      }

      const passengers = passengerCount ?? Math.floor(16 + Math.random() * 13); // 16~28명 탑승
      const grossEarned = passengers * route.fareKRW;
      const taxCalc = computeWithholdingTax(user, grossEarned, globalState.taxSettings);
      const netEarned = taxCalc.netAmount;
      const isDev = user.role === 'developer';
      const nextBalance = isDev ? user.balance : user.balance + netEarned;
      const grossBalanceAfter = isDev ? user.balance : user.balance + grossEarned;
      const nowIso = new Date().toISOString();

      const txs: TransactionRecord[] = [
        {
          id: createUniqueId('tx-bus'),
          userId: user.id,
          type: 'bus_revenue',
          title: `🚌 시외버스 [${route.routeNumber}] 완주 운임 정산 (${passengers}명 탑승)`,
          amount: grossEarned,
          balanceAfter: grossBalanceAfter,
          timestamp: nowIso,
          details: `${route.originStop} ➔ ${route.destinationStop} (6정류장 · 승차권 ${route.fareKRW.toLocaleString()}원 × ${passengers}명${
            taxCalc.taxAmount > 0 ? ` · 원천세 -${taxCalc.taxAmount.toLocaleString()}원` : ''
          })`,
        },
      ];

      if (taxCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-bus-tax'),
          userId: user.id,
          type: 'tax_withheld',
          title: `시외버스 운수소득 원천징수 (${taxCalc.effectiveRatePct}%)`,
          amount: -taxCalc.taxAmount,
          balanceAfter: nextBalance,
          timestamp: nowIso,
          details: `${route.routeName} 총운임 ${grossEarned.toLocaleString()}원 과세`,
        });
      }

      globalState = {
        ...globalState,
        users: isDev
          ? globalState.users
          : globalState.users.map((u) => (u.id === user.id ? { ...u, balance: nextBalance } : u)),
        intercityBusRoutes: globalState.intercityBusRoutes.map((r) =>
          r.id === routeId
            ? {
                ...r,
                dispatchCount: r.dispatchCount + 1,
                totalEarnedKRW: r.totalEarnedKRW + netEarned,
              }
            : r
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + taxCalc.taxAmount,
        transactions: [...txs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        passengers,
        grossEarned,
        taxWithheld: taxCalc.taxAmount,
        netEarned,
        message: `🚌 [${route.routeNumber}] 6개 정류장 완주! 탑승객 ${passengers}명 운임 +${netEarned.toLocaleString()}원 정산 완료!`,
      };
    },

    // --- Owner/OC Character Registration & Companion Linkage System ---
    registerCustomCharacter: (payload: {
      name: string;
      category: CharacterCategory;
      originTitle: string;
      rarity?: CharacterRarity;
      roleClass: string;
      tagline: string;
      bio: string;
      greetingLine: string;
      portraitUrl?: string;
      avatarBadge: string;
      accentColor: string;
      includeInGachaPool?: boolean;
      equipAsActive?: boolean;
    }) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) {
        return { success: false, message: '로그인이 필요합니다.' };
      }
      const trimmedName = payload.name.trim();
      if (!trimmedName) {
        return { success: false, message: '캐릭터 이름을 입력해주세요.' };
      }

      const newChar: RegisteredCharacter = {
        id: createUniqueId('char'),
        ownerUserId: user.id,
        ownerNickname: user.nickname,
        name: trimmedName,
        category: payload.category,
        originTitle: payload.originTitle.trim() || '일상 오리지널',
        rarity: payload.rarity || 'OC',
        roleClass: payload.roleClass.trim() || '시민',
        tagline: payload.tagline.trim() || `${trimmedName}의 프로필`,
        bio: payload.bio.trim() || `${user.nickname}님이 등록한 ${payload.category} 캐릭터입니다.`,
        greetingLine:
          payload.greetingLine.trim() || `안녕! 오늘도 대발해제국에서 좋은 하루 보내자!`,
        portraitUrl: payload.portraitUrl?.trim() || undefined,
        avatarBadge: payload.avatarBadge || '✨',
        accentColor: payload.accentColor || '#06b6d4',
        includeInGachaPool: false,
        breakthroughLevel: 0,
        bondLevel: 1,
        affectionPoints: 20,
        createdAt: new Date().toISOString(),
      };

      const existingParty = globalState.activePartyByUser[user.id] || [];
      const nextParty =
        payload.equipAsActive && !existingParty.includes(newChar.id)
          ? [newChar.id, ...existingParty].slice(0, 4)
          : existingParty;

      globalState = {
        ...globalState,
        registeredCharacters: [newChar, ...globalState.registeredCharacters],
        users: payload.equipAsActive
          ? globalState.users.map((u) =>
              u.id === user.id ? { ...u, activeCharacterId: newChar.id } : u
            )
          : globalState.users,
        activePartyByUser: {
          ...globalState.activePartyByUser,
          [user.id]: nextParty,
        },
      };
      notify();

      return {
        success: true,
        character: newChar,
        message: `${payload.category} [${newChar.name}] 등록이 완료되었습니다.`,
      };
    },

    deleteRegisteredCharacter: (charId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const target = globalState.registeredCharacters.find((c) => c.id === charId);
      if (!user || !target) {
        return { success: false, message: '캐릭터를 찾을 수 없습니다.' };
      }
      if (target.ownerUserId !== user.id && user.role !== 'developer') {
        return { success: false, message: '본인이 등록한 캐릭터만 삭제할 수 있습니다.' };
      }

      const nextParties: Record<string, string[]> = {};
      for (const [uid, party] of Object.entries(globalState.activePartyByUser || {})) {
        nextParties[uid] = party.filter((id) => id !== charId);
      }

      globalState = {
        ...globalState,
        registeredCharacters: globalState.registeredCharacters.filter((c) => c.id !== charId),
        characterBonds: globalState.characterBonds.filter(
          (b) => b.sourceCharacterId !== charId && b.targetCharacterId !== charId
        ),
        activePartyByUser: nextParties,
        users: globalState.users.map((u) =>
          u.activeCharacterId === charId ? { ...u, activeCharacterId: undefined } : u
        ),
      };
      notify();
      return { success: true, message: `캐릭터 [${target.name}]이(가) 삭제되었습니다.` };
    },

    setActiveCharacter: (charId: string | null) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      const target = charId
        ? globalState.registeredCharacters.find((c) => c.id === charId)
        : undefined;
      if (charId && !target) {
        return { success: false, message: '장착할 캐릭터를 찾을 수 없습니다.' };
      }

      const existingParty = globalState.activePartyByUser[user.id] || [];
      const nextParty = target
        ? [target.id, ...existingParty.filter((id) => id !== target.id)].slice(0, 4)
        : existingParty;

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, activeCharacterId: charId || undefined } : u
        ),
        activePartyByUser: {
          ...globalState.activePartyByUser,
          [user.id]: nextParty,
        },
      };
      notify();
      return {
        success: true,
        message: target
          ? `🎭 대표 캐릭터로 [${target.avatarBadge} ${target.name}]이(가) 장착되었습니다! (프로필·드라이브·내 방 연동)`
          : '대표 캐릭터 장착이 해제되었습니다.',
      };
    },

    togglePartyMember: (charId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const target = globalState.registeredCharacters.find((c) => c.id === charId);
      if (!user || !target) {
        return { success: false, message: '캐릭터 정보를 찾을 수 없습니다.' };
      }

      const currentParty = globalState.activePartyByUser[user.id] || [];
      let nextParty: string[];
      let joined = false;
      if (currentParty.includes(charId)) {
        nextParty = currentParty.filter((id) => id !== charId);
      } else {
        if (currentParty.length >= 4) {
          return {
            success: false,
            message: '동행 멤버는 최대 4명까지 편성할 수 있습니다. 기존 멤버를 해제 후 추가하세요.',
          };
        }
        nextParty = [...currentParty, charId];
        joined = true;
      }

      globalState = {
        ...globalState,
        activePartyByUser: {
          ...globalState.activePartyByUser,
          [user.id]: nextParty,
        },
      };
      notify();
      return {
        success: true,
        message: joined
          ? `[${target.name}]이(가) 동행 멤버(${nextParty.length}/4)로 합류했습니다.`
          : `[${target.name}]이(가) 동행 멤버에서 제외되었습니다.`,
      };
    },


    createCharacterBond: (payload: {
      sourceCharacterId: string;
      targetCharacterId: string;
      relationLabel: CharacterBondRelation;
      storyMemo: string;
    }) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };

      if (payload.sourceCharacterId === payload.targetCharacterId) {
        return { success: false, message: '서로 다른 두 캐릭터를 선택해 연동해주세요.' };
      }

      const source = globalState.registeredCharacters.find((c) => c.id === payload.sourceCharacterId);
      const target = globalState.registeredCharacters.find((c) => c.id === payload.targetCharacterId);
      if (!source || !target) {
        return { success: false, message: '연동할 캐릭터를 찾을 수 없습니다.' };
      }

      const rarityBonusMap: Record<CharacterRarity | 'UR', number> = {
        UR: 15,
        SSR: 14,
        OC: 12,
        SR: 10,
        R: 8,
      };
      const synergyBonusPct =
        (rarityBonusMap[source.rarity] || 10) + (rarityBonusMap[target.rarity] || 8);

      const existingIdx = globalState.characterBonds.findIndex(
        (b) =>
          b.userId === user.id &&
          ((b.sourceCharacterId === source.id && b.targetCharacterId === target.id) ||
            (b.sourceCharacterId === target.id && b.targetCharacterId === source.id))
      );

      const nowIso = new Date().toISOString();
      let nextBonds = [...globalState.characterBonds];
      if (existingIdx !== -1) {
        nextBonds[existingIdx] = {
          ...nextBonds[existingIdx],
          relationLabel: payload.relationLabel,
          storyMemo: payload.storyMemo.trim() || `${source.name}과(와) ${target.name}의 ${payload.relationLabel} 관계`,
          synergyBonusPct,
        };
      } else {
        nextBonds.unshift({
          id: createUniqueId('bond'),
          userId: user.id,
          sourceCharacterId: source.id,
          targetCharacterId: target.id,
          relationLabel: payload.relationLabel,
          storyMemo: payload.storyMemo.trim() || `${source.name}과(와) ${target.name}의 ${payload.relationLabel} 관계`,
          synergyBonusPct,
          jointMissionCount: 0,
          createdAt: nowIso,
        });
      }

      // Boost affection of both characters slightly on linking
      const nextChars = globalState.registeredCharacters.map((c) => {
        if (c.id !== source.id && c.id !== target.id) return c;
        const nextAff = (c.affectionPoints || 0) + 15;
        return {
          ...c,
          affectionPoints: nextAff,
          bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
        };
      });

      // Automatically include both in user's active companion list if space allows
      const curParty = [...(globalState.activePartyByUser[user.id] || [])];
      if (!curParty.includes(source.id) && curParty.length < 4) curParty.push(source.id);
      if (!curParty.includes(target.id) && curParty.length < 4) curParty.push(target.id);

      globalState = {
        ...globalState,
        characterBonds: nextBonds,
        registeredCharacters: nextChars,
        activePartyByUser: {
          ...globalState.activePartyByUser,
          [user.id]: curParty,
        },
      };
      notify();

      return {
        success: true,
        synergyBonusPct,
        message: `[${source.name}] ↔ [${target.name}] (${payload.relationLabel}) 관계 연동이 완료되었습니다!`,
      };
    },

    removeCharacterBond: (bondId: string) => {
      globalState = {
        ...globalState,
        characterBonds: globalState.characterBonds.filter((b) => b.id !== bondId),
      };
      notify();
      return { success: true, message: '캐릭터 관계 연결이 해제되었습니다.' };
    },

    interactCharacter: (
      charId: string,
      mode: 'talk' | 'gift' | 'joint_dispatch',
      partnerId?: string
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      const target = globalState.registeredCharacters.find((c) => c.id === charId);
      if (!user || !target) {
        return { success: false, message: '캐릭터를 찾을 수 없습니다.' };
      }

      const isDev = user.role === 'developer';
      const nowIso = new Date().toISOString();

      if (mode === 'talk') {
        const partner = partnerId
          ? globalState.registeredCharacters.find((c) => c.id === partnerId)
          : undefined;
        const nextChars = globalState.registeredCharacters.map((c) => {
          if (c.id !== target.id && (!partner || c.id !== partner.id)) return c;
          const nextAff = (c.affectionPoints || 0) + 10;
          return {
            ...c,
            affectionPoints: nextAff,
            bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
          };
        });
        globalState = { ...globalState, registeredCharacters: nextChars };
        notify();
        const quote = partner
          ? `💬 [${target.name} ↔ ${partner.name}] "${target.greetingLine}" / "${partner.greetingLine}" (친밀도 +10)`
          : `💬 [${target.name}]: "${target.greetingLine}" (친밀도 +10)`;
        return { success: true, message: quote };
      }

      if (mode === 'gift') {
        const GIFT_COST = 50000;
        if (!isDev && user.balance < GIFT_COST) {
          return {
            success: false,
            message: `선물 비용(${GIFT_COST.toLocaleString()}원)이 부족합니다.`,
          };
        }
        const nextBalance = isDev ? user.balance : user.balance - GIFT_COST;
        const nextChars = globalState.registeredCharacters.map((c) => {
          if (c.id !== target.id) return c;
          const nextAff = (c.affectionPoints || 0) + 35;
          return {
            ...c,
            affectionPoints: nextAff,
            bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
          };
        });
        const txs = [...globalState.transactions];
        if (!isDev) {
          txs.unshift({
            id: createUniqueId('tx-char-gift'),
            userId: user.id,
            type: 'character_synergy',
            title: `🎁 [${target.name}] 선물 전달`,
            amount: -GIFT_COST,
            balanceAfter: nextBalance,
            timestamp: nowIso,
            details: `${target.category} 친밀도 +35 상승`,
          });
        }
        globalState = {
          ...globalState,
          registeredCharacters: nextChars,
          users: isDev
            ? globalState.users
            : globalState.users.map((u) => (u.id === user.id ? { ...u, balance: nextBalance } : u)),
          transactions: txs,
        };
        notify();
        return {
          success: true,
          message: `🎁 [${target.name}]에게 선물을 건넸습니다! (친밀도 +35 상승)`,
        };
      }

      // mode === 'joint_dispatch' -> realistic everyday hangout / outing
      const userBonds = globalState.characterBonds.filter((b) => b.userId === user.id);
      const matchedBond = partnerId
        ? userBonds.find(
            (b) =>
              (b.sourceCharacterId === target.id && b.targetCharacterId === partnerId) ||
              (b.targetCharacterId === target.id && b.sourceCharacterId === partnerId)
          )
        : userBonds.find(
            (b) => b.sourceCharacterId === target.id || b.targetCharacterId === target.id
          );

      const partner = partnerId
        ? globalState.registeredCharacters.find((c) => c.id === partnerId)
        : matchedBond
        ? globalState.registeredCharacters.find(
            (c) =>
              c.id ===
              (matchedBond.sourceCharacterId === target.id
                ? matchedBond.targetCharacterId
                : matchedBond.sourceCharacterId)
          )
        : undefined;

      const nextChars = globalState.registeredCharacters.map((c) => {
        if (c.id !== target.id && (!partner || c.id !== partner.id)) return c;
        const nextAff = (c.affectionPoints || 0) + 20;
        return {
          ...c,
          affectionPoints: nextAff,
          bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
        };
      });

      const nextBonds = matchedBond
        ? globalState.characterBonds.map((b) =>
            b.id === matchedBond.id
              ? { ...b, jointMissionCount: (b.jointMissionCount || 0) + 1 }
              : b
          )
        : globalState.characterBonds;

      globalState = {
        ...globalState,
        registeredCharacters: nextChars,
        characterBonds: nextBonds,
      };
      notify();

      return {
        success: true,
        message: partner
          ? `☕ [${target.name} × ${partner.name}] 함께 산책·외출 시간을 보냈습니다! (친밀도 +20)`
          : `☕ [${target.name}]과(와) 함께 여유로운 시간을 보냈습니다! (친밀도 +20)`,
      };
    },

    grantDriveSynergyBonus: (_distanceKm: number, _contextLabel: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return null;

      const partyIds = globalState.activePartyByUser[user.id] || [];
      const activeChar =
        globalState.registeredCharacters.find((c) => c.id === user.activeCharacterId) ||
        globalState.registeredCharacters.find((c) => partyIds.includes(c.id));
      if (!activeChar && partyIds.length === 0) return null;

      const partySet = new Set<string>(partyIds);
      if (activeChar) partySet.add(activeChar.id);

      const nextChars = globalState.registeredCharacters.map((c) => {
        if (!partySet.has(c.id)) return c;
        const nextAff = (c.affectionPoints || 0) + 12;
        return {
          ...c,
          affectionPoints: nextAff,
          bondLevel: Math.max(c.bondLevel || 1, 1 + Math.floor(nextAff / 50)),
        };
      });

      globalState = {
        ...globalState,
        registeredCharacters: nextChars,
      };
      notify();

      return {
        companionName: activeChar?.name || '동승 캐릭터',
      };
    },

    // --- Shaman Fortune-Teller, Saju & Tarot Reading ---
    consultShamanFortune: (
      payload: Omit<FortuneConsultationRecord, 'id' | 'userId' | 'userNickname' | 'createdAt'>
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) {
        return { success: false, message: '로그인이 필요합니다.' };
      }

      const isDev = user.role === 'developer';
      const baseFee = Math.max(0, Math.floor(Number(payload.feeKRW) || 0));
      const vatCalc = computeConsumptionTax(user, baseFee, globalState.taxSettings);
      const totalCharge = baseFee + vatCalc.taxAmount;

      if (!isDev && totalCharge > 0 && user.balance < totalCharge) {
        return {
          success: false,
          message: `복채가 부족합니다. (복채+소비세: ${totalCharge.toLocaleString()}원 필요)`,
        };
      }

      const updatedBalance = isDev ? user.balance : Math.max(0, user.balance - totalCharge);
      const timestamp = new Date().toISOString();

      const record: FortuneConsultationRecord = {
        ...payload,
        id: createUniqueId('fortune'),
        userId: user.id,
        userNickname: user.nickname,
        feeKRW: baseFee,
        createdAt: timestamp,
      };

      const typeLabelMap: Record<FortuneConsultationRecord['consultationType'], string> = {
        shaman_divination: '🏮 무당 신점',
        talisman_charm: '🧧 신당 부적 봉안',
        saju_analysis: '📜 정통 사주팔자',
        tarot_reading: '🃏 타로 3카드 리딩',
      };

      const fortuneTx: TransactionRecord = {
        id: createUniqueId('tx-fortune'),
        userId: user.id,
        type: 'shaman_fortune',
        title: `${typeLabelMap[payload.consultationType]} · ${payload.houseName}`,
        amount: isDev ? 0 : -baseFee,
        balanceAfter: isDev ? user.balance : Math.max(0, user.balance - baseFee),
        timestamp,
        details: `[${payload.masterName}] ${payload.subjectName}${
          payload.partnerName ? ` × ${payload.partnerName}` : ''
        } · 주제: ${payload.questionTopic} · 운세지수 ${payload.fortuneScore}점${
          vatCalc.taxAmount > 0 ? ` · 소비세 ${vatCalc.taxAmount.toLocaleString()}원` : ''
        }`,
      };

      const txs: TransactionRecord[] = [fortuneTx];
      if (vatCalc.taxAmount > 0) {
        txs.unshift({
          id: createUniqueId('tx-fortune-vat'),
          userId: user.id,
          type: 'tax_payment',
          title: `🏛️ 발해 황토 소비세 (${vatCalc.effectiveRatePct}%) - 점집·사주타로`,
          amount: -vatCalc.taxAmount,
          balanceAfter: updatedBalance,
          timestamp,
          details: `${payload.houseName} 복채 ${baseFee.toLocaleString()}원 국고 납부`,
        });
      }

      const prevTotals = globalState.territoryTaxTotals || {
        ilsanKRW: 0,
        deogyangKRW: 0,
        directTerritoryKRW: 0,
        consumptionKRW: 0,
        borderAndTollKRW: 0,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: updatedBalance } : u
        ),
        imperialTaxTreasuryKRW: (globalState.imperialTaxTreasuryKRW || 0) + vatCalc.taxAmount,
        territoryTaxTotals: {
          ...prevTotals,
          consumptionKRW: prevTotals.consumptionKRW + vatCalc.taxAmount,
        },
        transactions: [...txs, ...globalState.transactions],
        fortuneHistory: [record, ...globalState.fortuneHistory].slice(0, 40),
      };
      notify();

      const chargeSummary = isDev
        ? '황제 국고 면제'
        : totalCharge > 0
        ? `복채 ${totalCharge.toLocaleString()}원 결제`
        : '무료 점사';

      return {
        success: true,
        record,
        message: `🔮 [${payload.houseName}] ${payload.headline} (${chargeSummary})`,
      };
    },

    clearFortuneHistory: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      globalState = {
        ...globalState,
        fortuneHistory: globalState.fortuneHistory.filter((r) => r.userId !== user.id),
      };
      notify();
      return { success: true, message: '내 점사·사주·타로 기록이 정리되었습니다.' };
    },

    // --- Royal Family Life Simulation Actions (황족 인생시뮬레이션) ---
    ensureRoyalProfile: (targetUserId?: string) => {
      const uid = targetUserId || globalState.currentUserId;
      const user = globalState.users.find((u) => u.id === uid);
      if (!user) return null;
      const existing = globalState.royalProfiles?.[uid];
      if (existing) return existing;
      const created = createDefaultRoyalProfile(user);
      globalState = {
        ...globalState,
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [uid]: created,
        },
      };
      notify();
      return created;
    },

    updateRoyalClanInfo: (clanBranch: string, royalCoatEmoji: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        clanBranch: clanBranch.trim() || profile.clanBranch,
        royalCoatEmoji: royalCoatEmoji || profile.royalCoatEmoji,
        updatedAt: new Date().toISOString(),
      };
      globalState = {
        ...globalState,
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();
      return { success: true, message: `황실 종친 파계 [${updatedProfile.clanBranch}] 설정이 저장되었습니다.` };
    },

    performRoyalRoutine: (routineId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const effectiveRank: SocialRank = isDev ? '황제' : (user.socialRank || '평민');
      if (effectiveRank === '평민') {
        return {
          success: false,
          message: '평민 계급은 황족 일과를 수행할 수 없습니다. 황제 어명으로 황족 책봉을 받거나 황실 청원을 신청하세요.',
        };
      }

      const routine = ROYAL_DAILY_ROUTINES.find((r) => r.id === routineId);
      if (!routine) return { success: false, message: '선택한 황족 일과를 찾을 수 없습니다.' };

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);

      if (profile.stats.stress >= 92 && routine.stressDelta > 0) {
        return {
          success: false,
          message: '정무 피로도가 92 이상입니다! 다도·불교 명상 또는 행주궁 연회로 피로를 먼저 낮추세요.',
        };
      }

      if (!isDev && routine.balanceDeltaKRW < 0 && user.balance < Math.abs(routine.balanceDeltaKRW)) {
        return {
          success: false,
          message: `예산이 부족합니다. (필요 금액: ${Math.abs(routine.balanceDeltaKRW).toLocaleString()}원)`,
        };
      }

      const nextStats: RoyalStats = {
        prestige: clampRoyalStat(profile.stats.prestige + routine.prestigeDelta),
        grace: clampRoyalStat(profile.stats.grace + routine.graceDelta),
        diplomacy: clampRoyalStat(profile.stats.diplomacy + routine.diplomacyDelta),
        publicFavor: clampRoyalStat(profile.stats.publicFavor + routine.publicFavorDelta),
        palaceHarmony: clampRoyalStat(profile.stats.palaceHarmony + routine.palaceHarmonyDelta),
        stress: clampRoyalStat(profile.stats.stress + routine.stressDelta),
      };

      const nextBalance = isDev
        ? user.balance
        : Math.max(0, user.balance + routine.balanceDeltaKRW);
      const nowIso = new Date().toISOString();
      const seasonLabel = formatRoyalSeasonLabel(profile.seasonIndex);

      const newLog: RoyalLifeLog = {
        id: createUniqueId('rlog'),
        seasonLabel,
        category: '일과',
        title: `${routine.icon} ${routine.title}`,
        summary: routine.outcomeMessage,
        amountKRW: isDev ? 0 : routine.balanceDeltaKRW,
        timestamp: nowIso,
      };

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        stats: nextStats,
        royalDutiesCompleted: profile.royalDutiesCompleted + 1,
        totalRoyalIncomeKRW:
          profile.totalRoyalIncomeKRW + (routine.balanceDeltaKRW > 0 ? routine.balanceDeltaKRW : 0),
        lifeLogs: [newLog, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      let nextNews = globalState.imperialNews;
      if (routine.broadcastHeadline) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '정부 발표' as const,
            headline: `${routine.broadcastHeadline} (${user.nickname})`,
            body: `${profile.royalTitle} ${user.nickname} 전하가 ${routine.title} 일정을 성공적으로 마쳐 황실 위상과 민심이 크게 상승했습니다.`,
            anchorName: '황실 내명부 대변인',
            authorId: user.id,
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      let nextBuddhist = globalState.buddhistLifestyle;
      if (routine.grantsBuddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + routine.grantsBuddhistMerit,
        };
      }

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-act'),
        userId: user.id,
        type: 'royal_activity',
        title: `⚜️ 황족 일과 · ${routine.title}`,
        amount: isDev ? 0 : routine.balanceDeltaKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${profile.royalTitle} · ${routine.summary}`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        imperialNews: nextNews,
        buddhistLifestyle: nextBuddhist,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `${routine.icon} [${routine.title}] 완료! ${routine.outcomeMessage}`,
      };
    },

    advanceRoyalSeason: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const effectiveRank: SocialRank = isDev ? '황제' : (user.socialRank || '평민');
      if (effectiveRank === '평민') {
        return { success: false, message: '황족 또는 황제 계급만 분기 결산을 진행할 수 있습니다.' };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const titleMeta =
        ROYAL_TITLE_LADDER.find((t) => t.rank === profile.royalTitle) || ROYAL_TITLE_LADDER[0];

      const fiefIncome = (profile.fiefs || []).reduce(
        (sum, f) => sum + f.baseYieldKRW * f.level,
        0
      );
      const favorMultiplier = 1 + (profile.stats.publicFavor - 50) * 0.005;
      const seasonalGrossKRW = Math.round((titleMeta.allowanceKRW + fiefIncome) * Math.max(0.75, favorMultiplier));

      const nextSeasonIndex = profile.seasonIndex + 1;
      const agedUp = nextSeasonIndex % 4 === 1;
      const nextAge = agedUp ? profile.royalAge + 1 : profile.royalAge;
      const nextHeirAge = profile.heirName && profile.heirAge !== undefined
        ? agedUp
          ? profile.heirAge + 1
          : profile.heirAge
        : profile.heirAge;

      const nextBalance = isDev ? user.balance : user.balance + seasonalGrossKRW;
      const nowIso = new Date().toISOString();
      const nextSeasonLabel = formatRoyalSeasonLabel(nextSeasonIndex);

      const nextStats: RoyalStats = {
        ...profile.stats,
        stress: clampRoyalStat(profile.stats.stress - 15),
        palaceHarmony: clampRoyalStat(profile.stats.palaceHarmony + (profile.marriagePartnerName ? 2 : 0)),
      };

      const logEntry: RoyalLifeLog = {
        id: createUniqueId('rlog'),
        seasonLabel: nextSeasonLabel,
        category: '분기결산',
        title: `${nextSeasonLabel} 세비·영지 세수 정산`,
        summary: `황실 세비 ${titleMeta.allowanceKRW.toLocaleString()}원 + 영지 ${profile.fiefs.length}곳 세수 정산 완료${
          agedUp ? ` (황실 연령 ${nextAge}세)` : ''
        }`,
        amountKRW: seasonalGrossKRW,
        timestamp: nowIso,
      };

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        seasonIndex: nextSeasonIndex,
        royalAge: nextAge,
        heirAge: nextHeirAge,
        stats: nextStats,
        totalRoyalIncomeKRW: profile.totalRoyalIncomeKRW + seasonalGrossKRW,
        lifeLogs: [logEntry, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      // Draw a court event for the new season
      const randomEvent =
        ROYAL_COURT_EVENTS[Math.floor(Math.random() * ROYAL_COURT_EVENTS.length)];

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-season'),
        userId: user.id,
        type: 'royal_allowance',
        title: `⚜️ ${nextSeasonLabel} 황실 세비·영지 수익 정산`,
        amount: isDev ? 0 : seasonalGrossKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${profile.royalTitle} 세비 + 봉토 ${profile.fiefs.length}곳 세수 (민심 보정 ${Math.round(
          favorMultiplier * 100
        )}%)`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        pendingRoyalEventByUser: {
          ...(globalState.pendingRoyalEventByUser || {}),
          [user.id]: randomEvent,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `👑 ${nextSeasonLabel} 진입! 세비·봉토 수익 +${seasonalGrossKRW.toLocaleString()}원 정산 및 새 궁정 안건이 도착했습니다.`,
      };
    },

    summonRoyalCourtEvent: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const randomEvent =
        ROYAL_COURT_EVENTS[Math.floor(Math.random() * ROYAL_COURT_EVENTS.length)];
      globalState = {
        ...globalState,
        pendingRoyalEventByUser: {
          ...(globalState.pendingRoyalEventByUser || {}),
          [user.id]: randomEvent,
        },
      };
      notify();
      return { success: true, message: `📜 새 궁정 상소 [${randomEvent.title}]이(가) 상정되었습니다.` };
    },

    resolveRoyalCourtEvent: (choiceId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const pending = globalState.pendingRoyalEventByUser?.[user.id];
      if (!pending) return { success: false, message: '현재 대기 중인 궁정 사건이 없습니다.' };

      const choice = pending.choices.find((c) => c.id === choiceId);
      if (!choice) return { success: false, message: '선택지를 찾을 수 없습니다.' };

      if (!isDev && choice.balanceDeltaKRW < 0 && user.balance < Math.abs(choice.balanceDeltaKRW)) {
        return {
          success: false,
          message: `자금이 부족합니다. (필요 금액: ${Math.abs(choice.balanceDeltaKRW).toLocaleString()}원)`,
        };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const nextBalance = isDev ? user.balance : Math.max(0, user.balance + choice.balanceDeltaKRW);
      const nowIso = new Date().toISOString();

      const nextStats: RoyalStats = {
        prestige: clampRoyalStat(profile.stats.prestige + choice.prestigeDelta),
        grace: clampRoyalStat(profile.stats.grace + choice.graceDelta),
        diplomacy: clampRoyalStat(profile.stats.diplomacy + choice.diplomacyDelta),
        publicFavor: clampRoyalStat(profile.stats.publicFavor + choice.publicFavorDelta),
        palaceHarmony: clampRoyalStat(profile.stats.palaceHarmony + choice.palaceHarmonyDelta),
        stress: clampRoyalStat(profile.stats.stress + choice.stressDelta),
      };

      const logEntry: RoyalLifeLog = {
        id: createUniqueId('rlog'),
        seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
        category: '궁정사건',
        title: `${pending.title} ➔ ${choice.label}`,
        summary: choice.summary,
        amountKRW: isDev ? 0 : choice.balanceDeltaKRW,
        timestamp: nowIso,
      };

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        stats: nextStats,
        totalRoyalIncomeKRW:
          profile.totalRoyalIncomeKRW + (choice.balanceDeltaKRW > 0 ? choice.balanceDeltaKRW : 0),
        lifeLogs: [logEntry, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      let nextNews = globalState.imperialNews;
      if (choice.newsHeadline) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '황제 칙령' as const,
            headline: choice.newsHeadline,
            body: `${profile.royalTitle} ${user.nickname} 전하가 [${pending.title}] 사안에 대해 '${choice.label}' 결정을 내렸습니다. (${choice.summary})`,
            anchorName: '대발해 어전 서기관',
            authorId: user.id,
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-evt'),
        userId: user.id,
        type: 'royal_event',
        title: `📜 궁정 결단 · ${pending.title}`,
        amount: isDev ? 0 : choice.balanceDeltaKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${choice.label} — ${choice.summary}`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        pendingRoyalEventByUser: {
          ...(globalState.pendingRoyalEventByUser || {}),
          [user.id]: null,
        },
        imperialNews: nextNews,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `📜 [${choice.label}] 결단 완료! ${choice.summary}`,
      };
    },

    upgradeRoyalFief: (fiefId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const target = (profile.fiefs || []).find((f) => f.id === fiefId);
      if (!target) return { success: false, message: '보유한 봉토를 찾을 수 없습니다.' };
      if (target.level >= 5) return { success: false, message: '이미 최고 등급(Lv.5)으로 번영한 봉토입니다.' };

      const cost = Math.round(target.upgradeCostKRW * target.level);
      if (!isDev && user.balance < cost) {
        return {
          success: false,
          message: `영지 개발 자금이 부족합니다. (필요: ${cost.toLocaleString()}원)`,
        };
      }

      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - cost);
      const nextLevel = target.level + 1;
      const nowIso = new Date().toISOString();

      const updatedFiefs = profile.fiefs.map((f) =>
        f.id === fiefId ? { ...f, level: nextLevel } : f
      );

      const logEntry: RoyalLifeLog = {
        id: createUniqueId('rlog'),
        seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
        category: '봉토경영',
        title: `🏯 ${target.name} Lv.${nextLevel} 증축`,
        summary: `봉토 개발 투자로 분기당 세수가 ${(target.baseYieldKRW * nextLevel).toLocaleString()}원으로 증가했습니다.`,
        amountKRW: isDev ? 0 : -cost,
        timestamp: nowIso,
      };

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        fiefs: updatedFiefs,
        stats: {
          ...profile.stats,
          prestige: clampRoyalStat(profile.stats.prestige + 3),
          publicFavor: clampRoyalStat(profile.stats.publicFavor + 3),
        },
        lifeLogs: [logEntry, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-fief'),
        userId: user.id,
        type: 'royal_fief',
        title: `🏯 황실 영지 증축 · ${target.name} (Lv.${nextLevel})`,
        amount: isDev ? 0 : -cost,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `예상 분기 수익 ${(target.baseYieldKRW * nextLevel).toLocaleString()}원`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🏯 [${target.name}] Lv.${nextLevel} 개발 완료! 분기 세수가 ${(
          target.baseYieldKRW * nextLevel
        ).toLocaleString()}원으로 상승했습니다.`,
      };
    },

    claimRoyalFief: (fiefId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const effectiveRank: SocialRank = isDev ? '황제' : (user.socialRank || '평민');
      if (effectiveRank === '평민') {
        return { success: false, message: '황족·황제 계급만 봉토를 하사받을 수 있습니다.' };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      if (profile.fiefs.some((f) => f.id === fiefId)) {
        return { success: false, message: '이미 소유하고 있는 황실 봉토입니다.' };
      }

      const template = ROYAL_FIEF_CATALOG.find((f) => f.id === fiefId);
      if (!template) return { success: false, message: '봉토 정보를 찾을 수 없습니다.' };

      const currentIdx = ROYAL_TITLE_LADDER.findIndex((t) => t.rank === profile.royalTitle);
      const requiredIdx = ROYAL_TITLE_LADDER.findIndex((t) => t.rank === template.requiredTitle);
      if (!isDev && currentIdx < requiredIdx) {
        return {
          success: false,
          message: `[${template.name}] 봉토는 '${template.requiredTitle}' 이상 작위부터 수여 가능합니다.`,
        };
      }

      const claimFee = isDev ? 0 : Math.round(template.upgradeCostKRW * 0.8);
      if (!isDev && user.balance < claimFee) {
        return {
          success: false,
          message: `봉토 등기 예납금이 부족합니다. (필요: ${claimFee.toLocaleString()}원)`,
        };
      }

      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - claimFee);
      const nowIso = new Date().toISOString();

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        fiefs: [...profile.fiefs, { ...template, level: 1 }],
        stats: {
          ...profile.stats,
          prestige: clampRoyalStat(profile.stats.prestige + 4),
        },
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
            category: '봉토경영' as const,
            title: `📜 신규 봉토 수여 · ${template.name}`,
            summary: `${template.district} 소재 [${template.name}] 봉토를 하사받았습니다.`,
            amountKRW: -claimFee,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-fief'),
        userId: user.id,
        type: 'royal_fief',
        title: `📜 신규 황실 봉토 수여 · ${template.name}`,
        amount: isDev ? 0 : -claimFee,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${template.district} · 기본 분기 세수 ${template.baseYieldKRW.toLocaleString()}원`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `📜 [${template.name}] 봉토가 황실 가문에 귀속되었습니다!`,
      };
    },

    setRoyalMarriagePartner: (partnerName: string, partnerTitle: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const cleanName = partnerName.trim();
      if (!cleanName) return { success: false, message: '배필(배우자) 성함을 입력해주세요.' };
      const cleanTitle = partnerTitle.trim() || '황실 배필';

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const nowIso = new Date().toISOString();

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        marriagePartnerName: cleanName,
        marriagePartnerTitle: cleanTitle,
        stats: {
          ...profile.stats,
          palaceHarmony: clampRoyalStat(profile.stats.palaceHarmony + 10),
          grace: clampRoyalStat(profile.stats.grace + 6),
        },
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
            category: '가문·후계' as const,
            title: `💍 황실 가례 성혼 · ${cleanName}`,
            summary: `[${cleanTitle}] ${cleanName}님과 행주궁 혼례를 올려 황실 화합과 품격이 크게 올랐습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();

      return {
        success: true,
        message: `💍 [${cleanTitle}] ${cleanName}님과의 황실 가례가 기록되었습니다!`,
      };
    },

    trainRoyalHeir: (heirName: string, focus: RoyalHeirFocus) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const cleanName = heirName.trim();
      if (!cleanName) return { success: false, message: '후계자(세자·세녀) 이름을 입력해주세요.' };

      const tuitionKRW = isDev ? 0 : 1200000;
      if (!isDev && user.balance < tuitionKRW) {
        return {
          success: false,
          message: `후계자 교육비(${tuitionKRW.toLocaleString()}원)가 부족합니다.`,
        };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const nextCompetence = Math.min(100, (profile.heirCompetence || 40) + 12);
      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - tuitionKRW);
      const nowIso = new Date().toISOString();

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        heirName: cleanName,
        heirAge: profile.heirAge ?? 8,
        heirFocus: focus,
        heirCompetence: nextCompetence,
        stats: {
          ...profile.stats,
          prestige: clampRoyalStat(profile.stats.prestige + 3),
          palaceHarmony: clampRoyalStat(profile.stats.palaceHarmony + 4),
          diplomacy: clampRoyalStat(profile.stats.diplomacy + (focus === '외교·어학' ? 4 : 2)),
        },
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
            category: '가문·후계' as const,
            title: `🎓 후계자 ${cleanName} · ${focus} 수학`,
            summary: `후계자 역량이 ${nextCompetence}/100으로 성장했습니다.`,
            amountKRW: -tuitionKRW,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-heir'),
        userId: user.id,
        type: 'royal_activity',
        title: `🎓 황실 후계자 교육 · ${cleanName} (${focus})`,
        amount: isDev ? 0 : -tuitionKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `후계자 역량 ${nextCompetence}점 달성`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🎓 후계자 ${cleanName}의 [${focus}] 수업 완료! (역량 ${nextCompetence}/100)`,
      };
    },

    promoteRoyalTitle: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const effectiveRank: SocialRank = isDev ? '황제' : (user.socialRank || '평민');
      if (effectiveRank === '평민') {
        return { success: false, message: '먼저 황족 작위 서훈을 받아야 합니다.' };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const currentIndex = ROYAL_TITLE_LADDER.findIndex((t) => t.rank === profile.royalTitle);
      if (currentIndex === -1 || currentIndex >= ROYAL_TITLE_LADDER.length - 1) {
        return { success: false, message: '이미 황족 최고 품계(정1품 황태제·황태녀)에 도달했습니다.' };
      }

      const nextTier = ROYAL_TITLE_LADDER[currentIndex + 1];
      if (!isDev) {
        if (
          profile.stats.prestige < nextTier.minPrestige ||
          profile.stats.grace < nextTier.minGrace ||
          profile.stats.diplomacy < nextTier.minDiplomacy ||
          profile.stats.publicFavor < nextTier.minPublicFavor
        ) {
          return {
            success: false,
            message: `[${nextTier.rank}] 승급 조건 미달: 위엄 ${nextTier.minPrestige} / 품격 ${nextTier.minGrace} / 외교 ${nextTier.minDiplomacy} / 민심 ${nextTier.minPublicFavor} 이상 필요`,
          };
        }
      }

      const nowIso = new Date().toISOString();
      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        royalTitle: nextTier.rank,
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
            category: '작위·책봉' as const,
            title: `👑 작위 승급 · ${nextTier.rank}`,
            summary: `${profile.royalTitle}에서 [${nextTier.rank}] 품계로 진급하여 분기 세비가 ${nextTier.allowanceKRW.toLocaleString()}원으로 상향되었습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const nextNews = [
        {
          id: createUniqueId('imp-news'),
          category: '황제 칙령' as const,
          headline: `⚜️ [경축] ${user.nickname} 전하, '${nextTier.rank}' 작위 승급 서훈`,
          body: `${user.nickname}님이 황실 정무와 민심 교화에 기여한 공로를 인정받아 [${nextTier.rank}] 작위에 올랐습니다.`,
          anchorName: '황실 종친부',
          authorId: user.id,
          publishedAt: nowIso,
        },
        ...globalState.imperialNews,
      ].slice(0, 50);

      globalState = {
        ...globalState,
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
        imperialNews: nextNews,
      };
      notify();

      return {
        success: true,
        message: `👑 경축! [${nextTier.rank}] 작위로 승급 서훈되었습니다!`,
      };
    },

    submitRoyalPetition: (reason: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      if (user.socialRank === '황족' || user.socialRank === '황제' || user.role === 'developer') {
        return { success: false, message: '이미 황족 또는 황제 계급입니다.' };
      }

      const profile = globalState.royalProfiles?.[user.id] || createDefaultRoyalProfile(user);
      const cleanReason = reason.trim() || '대발해제국 황실에 충성을 다하고 국정 발전에 헌신하고자 황족 서훈을 청원합니다.';
      const nowIso = new Date().toISOString();

      const updatedProfile: RoyalLifeProfile = {
        ...profile,
        petitionStatus: 'pending',
        petitionReason: cleanReason,
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(profile.seasonIndex),
            category: '작위·책봉' as const,
            title: '📜 황족 서훈 청원서 상소',
            summary: cleanReason,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();

      return {
        success: true,
        message: '📜 황족 서훈 청원서가 어전에 상소되었습니다! 황제 집무실 또는 본 화면의 황제 대권에서 즉시 책봉할 수 있습니다.',
      };
    },

    approveRoyalPetition: (targetUserId: string, grantBonusKRW = 10000000) => {
      const issuer = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!issuer || (issuer.role !== 'developer' && issuer.socialRank !== '황제')) {
        return { success: false, message: '황제(개발자) 권한으로만 황족 책봉·청원 승인을 집행할 수 있습니다.' };
      }
      const targetUser = globalState.users.find((u) => u.id === targetUserId);
      if (!targetUser) return { success: false, message: '대상 시민을 찾을 수 없습니다.' };

      const bonus = Math.max(0, Math.floor(Number(grantBonusKRW) || 0));
      const nextBalance = targetUser.balance + bonus;
      const nowIso = new Date().toISOString();

      const existing = globalState.royalProfiles?.[targetUser.id] || createDefaultRoyalProfile({
        ...targetUser,
        socialRank: '황족',
      });

      const updatedProfile: RoyalLifeProfile = {
        ...existing,
        royalTitle: existing.royalTitle === '준황족(공작후)' ? '정3품 군·현주' : existing.royalTitle,
        petitionStatus: 'approved',
        totalRoyalIncomeKRW: existing.totalRoyalIncomeKRW + bonus,
        lifeLogs: [
          {
            id: createUniqueId('rlog'),
            seasonLabel: formatRoyalSeasonLabel(existing.seasonIndex),
            category: '작위·책봉' as const,
            title: '👑 황제 친서 · 황족 전격 책봉',
            summary: `황제 폐하의 어명으로 황족에 책봉되고 정착 하사금 ${bonus.toLocaleString()}원을 하사받았습니다.`,
            amountKRW: bonus,
            timestamp: nowIso,
          },
          ...(existing.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-royal-grant'),
        userId: targetUser.id,
        type: 'royal_allowance',
        title: `👑 황제 책봉 · 황족 서훈 및 하사금`,
        amount: bonus,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${targetUser.nickname}님 정식 황족 책봉 + 행주궁 입주 권한 부여`,
      };

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: '황제 칙령',
        headline: `👑 [어명] ${targetUser.nickname}님, 대발해제국 공식 '황족' 책봉`,
        body: `황제 폐하께서 ${targetUser.nickname}님의 공적을 높이 사 정3품 군·현주 작위와 행주궁 거처, 하사금 ${bonus.toLocaleString()}원을 수여하셨습니다.`,
        anchorName: '황실 비서실',
        authorId: issuer.id,
        isUrgent: true,
        publishedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === targetUser.id ? { ...u, socialRank: '황족', balance: nextBalance } : u
        ),
        royalProfiles: {
          ...(globalState.royalProfiles || {}),
          [targetUser.id]: updatedProfile,
        },
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `👑 [${targetUser.nickname}]님이 황족으로 책봉되었으며 하사금 ${bonus.toLocaleString()}원이 지급되었습니다!`,
      };
    },

    // --- Eastern Commoner Life Simulation Actions (동양식 평민 인생시뮬레이션) ---
    ensureCommonerProfile: (targetUserId?: string) => {
      const uid = targetUserId || globalState.currentUserId;
      const user = globalState.users.find((u) => u.id === uid);
      if (!user) return null;
      const existing = globalState.commonerProfiles?.[uid];
      if (existing) return existing;
      const created = createDefaultCommonerProfile(user);
      globalState = {
        ...globalState,
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [uid]: created,
        },
      };
      notify();
      return created;
    },

    updateCommonerHometown: (hometownName: string, familyCrestEmoji: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        hometownName: hometownName.trim() || profile.hometownName,
        familyCrestEmoji: familyCrestEmoji || profile.familyCrestEmoji,
        updatedAt: new Date().toISOString(),
      };
      globalState = {
        ...globalState,
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();
      return { success: true, message: `🌾 고을 거처 [${updatedProfile.hometownName}] 호적이 갱신되었습니다.` };
    },

    performCommonerRoutine: (routineId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const routine = COMMONER_EASTERN_ROUTINES.find((r) => r.id === routineId);
      if (!routine) return { success: false, message: '일과를 찾을 수 없습니다.' };

      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);

      if (profile.stats.fatigue >= 90 && routine.fatigueDelta > 0) {
        return {
          success: false,
          message: '노고(피로도)가 90 이상입니다! 주막에서 따끈한 국밥과 휴식으로 기력을 먼저 회복하세요.',
        };
      }

      if (!isDev && routine.balanceDeltaKRW < 0 && user.balance < Math.abs(routine.balanceDeltaKRW)) {
        return {
          success: false,
          message: `보유 전(자금)이 부족합니다. (필요: ${Math.abs(routine.balanceDeltaKRW).toLocaleString()}원)`,
        };
      }

      const nextStats: CommonerStats = {
        diligence: clampRoyalStat(profile.stats.diligence + routine.diligenceDelta),
        craft: clampRoyalStat(profile.stats.craft + routine.craftDelta),
        literacy: clampRoyalStat(profile.stats.literacy + routine.literacyDelta),
        neighborBond: clampRoyalStat(profile.stats.neighborBond + routine.neighborBondDelta),
        karma: clampRoyalStat(profile.stats.karma + routine.karmaDelta),
        fatigue: clampRoyalStat(profile.stats.fatigue + routine.fatigueDelta),
      };

      const nextBalance = isDev
        ? user.balance
        : Math.max(0, user.balance + routine.balanceDeltaKRW);
      const nowIso = new Date().toISOString();
      const seasonLabel = formatCommonerSolarTermLabel(profile.seasonIndex);

      const newLog: CommonerLifeLog = {
        id: createUniqueId('clog'),
        seasonLabel,
        category: '고을일과' as const,
        title: `${routine.icon} ${routine.title}`,
        summary: routine.outcomeMessage,
        amountKRW: isDev ? 0 : routine.balanceDeltaKRW,
        timestamp: nowIso,
      };

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        stats: nextStats,
        workDaysCompleted: profile.workDaysCompleted + 1,
        totalEarnedKRW:
          profile.totalEarnedKRW + (routine.balanceDeltaKRW > 0 ? routine.balanceDeltaKRW : 0),
        lifeLogs: [newLog, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      let nextBuddhist = globalState.buddhistLifestyle;
      if (routine.grantsBuddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + routine.grantsBuddhistMerit,
        };
      }

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-act'),
        userId: user.id,
        type: 'commoner_activity',
        title: `🌾 평민 고을 일과 · ${routine.title}`,
        amount: isDev ? 0 : routine.balanceDeltaKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${profile.commonerTier} · ${routine.summary}`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        buddhistLifestyle: nextBuddhist,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `${routine.icon} [${routine.title}] 완료! ${routine.outcomeMessage}`,
      };
    },

    advanceCommonerSolarSeason: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';

      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const tierMeta =
        COMMONER_TIER_LADDER.find((t) => t.rank === profile.commonerTier) || COMMONER_TIER_LADDER[0];

      const holdingsIncome = (profile.holdings || []).reduce(
        (sum, h) => sum + h.baseYieldKRW * h.level,
        0
      );
      const neighborBonusFactor = Math.max(0.85, 1 + (profile.stats.neighborBond - 40) * 0.004);
      const grossIncome = Math.round((tierMeta.seasonalStipendKRW + holdingsIncome) * neighborBonusFactor);

      const nextSeasonIndex = profile.seasonIndex + 1;
      const agedUp = nextSeasonIndex % 4 === 1;
      const nextAge = agedUp ? profile.age + 1 : profile.age;
      const nextChildAge =
        profile.childName && profile.childAge !== undefined
          ? agedUp
            ? profile.childAge + 1
            : profile.childAge
          : profile.childAge;

      const nextBalance = isDev ? user.balance : user.balance + grossIncome;
      const nowIso = new Date().toISOString();
      const nextTermLabel = formatCommonerSolarTermLabel(nextSeasonIndex);

      const logEntry: CommonerLifeLog = {
        id: createUniqueId('clog'),
        seasonLabel: nextTermLabel,
        category: '절기결산' as const,
        title: `${nextTermLabel} 생업·가업 정산`,
        summary: `기본 생업 수확 ${tierMeta.seasonalStipendKRW.toLocaleString()}원 + 가업 ${profile.holdings.length}곳 수익 정산${
          agedUp ? ` (연령 ${nextAge}세)` : ''
        }`,
        amountKRW: grossIncome,
        timestamp: nowIso,
      };

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        seasonIndex: nextSeasonIndex,
        age: nextAge,
        childAge: nextChildAge,
        stats: {
          ...profile.stats,
          fatigue: clampRoyalStat(profile.stats.fatigue - 16),
          neighborBond: clampRoyalStat(profile.stats.neighborBond + (profile.spouseName ? 2 : 0)),
        },
        totalEarnedKRW: profile.totalEarnedKRW + grossIncome,
        lifeLogs: [logEntry, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      const randomEvent =
        COMMONER_FOLK_EVENTS[Math.floor(Math.random() * COMMONER_FOLK_EVENTS.length)];

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-season'),
        userId: user.id,
        type: 'commoner_season',
        title: `🌾 ${nextTermLabel} 평민 절기 생계 결산`,
        amount: isDev ? 0 : grossIncome,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${profile.commonerTier} · 가업 ${profile.holdings.length}곳 수익`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        pendingCommonerEventByUser: {
          ...(globalState.pendingCommonerEventByUser || {}),
          [user.id]: randomEvent,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🏮 ${nextTermLabel} 도래! 생업·가업 결산 +${grossIncome.toLocaleString()}원 및 새 고을 소식이 도착했습니다.`,
      };
    },

    summonCommonerFolkEvent: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const randomEvent =
        COMMONER_FOLK_EVENTS[Math.floor(Math.random() * COMMONER_FOLK_EVENTS.length)];
      globalState = {
        ...globalState,
        pendingCommonerEventByUser: {
          ...(globalState.pendingCommonerEventByUser || {}),
          [user.id]: randomEvent,
        },
      };
      notify();
      return { success: true, message: `🏮 저잣거리 새 소식 [${randomEvent.title}]이(가) 전해졌습니다.` };
    },

    resolveCommonerFolkEvent: (choiceId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const pending = globalState.pendingCommonerEventByUser?.[user.id];
      if (!pending) return { success: false, message: '현재 대기 중인 고을 사건이 없습니다.' };

      const choice = pending.choices.find((c) => c.id === choiceId);
      if (!choice) return { success: false, message: '선택지를 찾을 수 없습니다.' };

      if (!isDev && choice.balanceDeltaKRW < 0 && user.balance < Math.abs(choice.balanceDeltaKRW)) {
        return {
          success: false,
          message: `자금이 부족합니다. (필요: ${Math.abs(choice.balanceDeltaKRW).toLocaleString()}원)`,
        };
      }

      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const nextBalance = isDev ? user.balance : Math.max(0, user.balance + choice.balanceDeltaKRW);
      const nowIso = new Date().toISOString();

      const nextStats: CommonerStats = {
        diligence: clampRoyalStat(profile.stats.diligence + choice.diligenceDelta),
        craft: clampRoyalStat(profile.stats.craft + choice.craftDelta),
        literacy: clampRoyalStat(profile.stats.literacy + choice.literacyDelta),
        neighborBond: clampRoyalStat(profile.stats.neighborBond + choice.neighborBondDelta),
        karma: clampRoyalStat(profile.stats.karma + choice.karmaDelta),
        fatigue: clampRoyalStat(profile.stats.fatigue + choice.fatigueDelta),
      };

      const logEntry: CommonerLifeLog = {
        id: createUniqueId('clog'),
        seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
        category: '저잣사건' as const,
        title: `${pending.title} ➔ ${choice.label}`,
        summary: choice.summary,
        amountKRW: isDev ? 0 : choice.balanceDeltaKRW,
        timestamp: nowIso,
      };

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        stats: nextStats,
        totalEarnedKRW:
          profile.totalEarnedKRW + (choice.balanceDeltaKRW > 0 ? choice.balanceDeltaKRW : 0),
        lifeLogs: [logEntry, ...(profile.lifeLogs || [])].slice(0, 40),
        updatedAt: nowIso,
      };

      let nextNews = globalState.imperialNews;
      if (choice.newsHeadline) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '시민 제보' as const,
            headline: choice.newsHeadline,
            body: `${profile.hometownName} 주민 ${user.nickname}님이 [${pending.title}]에서 '${choice.label}'의 모범을 보였습니다.`,
            anchorName: '고양 고을 민정 리포터',
            authorId: user.id,
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-evt'),
        userId: user.id,
        type: 'commoner_event',
        title: `🏮 고을 일화 · ${pending.title}`,
        amount: isDev ? 0 : choice.balanceDeltaKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${choice.label} — ${choice.summary}`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        pendingCommonerEventByUser: {
          ...(globalState.pendingCommonerEventByUser || {}),
          [user.id]: null,
        },
        imperialNews: nextNews,
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🏮 [${choice.label}] 선택 완료! ${choice.summary}`,
      };
    },

    acquireCommonerHolding: (holdingId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      if (profile.holdings.some((h) => h.id === holdingId)) {
        return { success: false, message: '이미 보유하고 있는 가업 터전입니다.' };
      }

      const template = COMMONER_TRADE_CATALOG.find((h) => h.id === holdingId);
      if (!template) return { success: false, message: '가업 정보를 찾을 수 없습니다.' };

      const currentIdx = COMMONER_TIER_LADDER.findIndex((t) => t.rank === profile.commonerTier);
      const reqIdx = COMMONER_TIER_LADDER.findIndex((t) => t.rank === template.requiredTier);
      if (!isDev && currentIdx < reqIdx) {
        return {
          success: false,
          message: `[${template.name}] 가업은 '${template.requiredTier}' 단계부터 개업할 수 있습니다.`,
        };
      }

      const openCost = isDev ? 0 : template.upgradeCostKRW;
      if (!isDev && user.balance < openCost) {
        return {
          success: false,
          message: `개업 밑천이 부족합니다. (필요: ${openCost.toLocaleString()}원)`,
        };
      }

      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - openCost);
      const nowIso = new Date().toISOString();

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        holdings: [...profile.holdings, { ...template, level: 1 }],
        stats: {
          ...profile.stats,
          craft: clampRoyalStat(profile.stats.craft + 4),
          diligence: clampRoyalStat(profile.stats.diligence + 3),
        },
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '가업경영' as const,
            title: `🏺 신규 가업 개업 · ${template.name}`,
            summary: `${template.region}에 [${template.name}] 터전을 마련했습니다.`,
            amountKRW: -openCost,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-trade'),
        userId: user.id,
        type: 'commoner_trade',
        title: `🏺 평민 가업 개업 · ${template.name}`,
        amount: isDev ? 0 : -openCost,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `${template.region} · 절기 예상 수익 ${template.baseYieldKRW.toLocaleString()}원`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🏺 [${template.name}] 가업을 성황리에 개업했습니다!`,
      };
    },

    upgradeCommonerHolding: (holdingId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const target = profile.holdings.find((h) => h.id === holdingId);
      if (!target) return { success: false, message: '보유 가업을 찾을 수 없습니다.' };
      if (target.level >= 5) return { success: false, message: '이미 최고 명품 단계(Lv.5)에 올랐습니다.' };

      const cost = isDev ? 0 : Math.round(target.upgradeCostKRW * target.level);
      if (!isDev && user.balance < cost) {
        return {
          success: false,
          message: `확장 비용이 부족합니다. (필요: ${cost.toLocaleString()}원)`,
        };
      }

      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - cost);
      const nextLevel = target.level + 1;
      const nowIso = new Date().toISOString();

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        holdings: profile.holdings.map((h) =>
          h.id === holdingId ? { ...h, level: nextLevel } : h
        ),
        stats: {
          ...profile.stats,
          craft: clampRoyalStat(profile.stats.craft + 3),
          neighborBond: clampRoyalStat(profile.stats.neighborBond + 2),
        },
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '가업경영' as const,
            title: `🏺 ${target.name} Lv.${nextLevel} 번창`,
            summary: `가업 확장으로 절기당 수익이 ${(target.baseYieldKRW * nextLevel).toLocaleString()}원으로 늘었습니다.`,
            amountKRW: -cost,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-trade'),
        userId: user.id,
        type: 'commoner_trade',
        title: `🏺 가업 확장 · ${target.name} (Lv.${nextLevel})`,
        amount: isDev ? 0 : -cost,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `절기당 예상 수익 ${(target.baseYieldKRW * nextLevel).toLocaleString()}원`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `🏺 [${target.name}] Lv.${nextLevel} 확장 완료! 절기 수익 ${(
          target.baseYieldKRW * nextLevel
        ).toLocaleString()}원`,
      };
    },

    setCommonerMarriage: (spouseName: string, spouseRoleLabel: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const cleanName = spouseName.trim();
      if (!cleanName) return { success: false, message: '혼인할 배필 이름을 입력해주세요.' };
      const cleanRole = spouseRoleLabel.trim() || '고을 현처·낭군';
      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const nowIso = new Date().toISOString();

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        spouseName: cleanName,
        spouseRoleLabel: cleanRole,
        stats: {
          ...profile.stats,
          neighborBond: clampRoyalStat(profile.stats.neighborBond + 9),
          karma: clampRoyalStat(profile.stats.karma + 6),
        },
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '가계·서당' as const,
            title: `💍 고을 전통 혼례 · ${cleanName}`,
            summary: `[${cleanRole}] ${cleanName}님과 사모관대·족두리 전통 혼례를 올려 마을의 축하를 받았습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();

      return {
        success: true,
        message: `💍 [${cleanRole}] ${cleanName}님과 백년가약을 맺었습니다!`,
      };
    },

    educateCommonerChild: (childName: string, focus: CommonerChildFocus) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const cleanName = childName.trim();
      if (!cleanName) return { success: false, message: '자녀·후계 이름을 입력해주세요.' };

      const feeKRW = isDev ? 0 : 450000;
      if (!isDev && user.balance < feeKRW) {
        return {
          success: false,
          message: `서당·수련 학비(${feeKRW.toLocaleString()}원)가 부족합니다.`,
        };
      }

      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const nextProgress = Math.min(100, (profile.childProgress || 25) + 14);
      const nextBalance = isDev ? user.balance : Math.max(0, user.balance - feeKRW);
      const nowIso = new Date().toISOString();

      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        childName: cleanName,
        childAge: profile.childAge ?? 7,
        childFocus: focus,
        childProgress: nextProgress,
        stats: {
          ...profile.stats,
          literacy: clampRoyalStat(profile.stats.literacy + (focus === '문과 서당' ? 5 : 2)),
          karma: clampRoyalStat(profile.stats.karma + 4),
          neighborBond: clampRoyalStat(profile.stats.neighborBond + 2),
        },
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '가계·서당' as const,
            title: `📚 자녀 ${cleanName} · ${focus} 수학`,
            summary: `자녀 기량이 ${nextProgress}/100으로 성장했습니다.`,
            amountKRW: -feeKRW,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-child'),
        userId: user.id,
        type: 'commoner_activity',
        title: `📚 서당 자녀 교육 · ${cleanName} (${focus})`,
        amount: isDev ? 0 : -feeKRW,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: `자녀 성취도 ${nextProgress}/100`,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `📚 자녀 ${cleanName}의 [${focus}] 수련 완료! (성취도 ${nextProgress}/100)`,
      };
    },

    promoteCommonerTier: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      const currentIdx = COMMONER_TIER_LADDER.findIndex((t) => t.rank === profile.commonerTier);
      if (currentIdx === -1 || currentIdx >= COMMONER_TIER_LADDER.length - 1) {
        return { success: false, message: '이미 평민 최고 명예인 [모범 공신·천거인]에 도달했습니다!' };
      }

      const nextTier = COMMONER_TIER_LADDER[currentIdx + 1];
      if (!isDev) {
        if (
          profile.stats.diligence < nextTier.minDiligence ||
          profile.stats.craft < nextTier.minCraft ||
          profile.stats.literacy < nextTier.minLiteracy ||
          profile.stats.neighborBond < nextTier.minNeighborBond ||
          profile.stats.karma < nextTier.minKarma
        ) {
          return {
            success: false,
            message: `[${nextTier.rank}] 승급 조건 미달: 근면 ${nextTier.minDiligence} / 기예 ${nextTier.minCraft} / 학식 ${nextTier.minLiteracy} / 인심 ${nextTier.minNeighborBond} / 덕행 ${nextTier.minKarma} 필요`,
          };
        }
      }

      const nowIso = new Date().toISOString();
      const updatedProfile: CommonerLifeProfile = {
        ...profile,
        commonerTier: nextTier.rank,
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '신분·과거' as const,
            title: `🏅 평민 단계 승급 · ${nextTier.rank}`,
            summary: `[${nextTier.rank}] 단계에 올라 절기 기본 수확이 ${nextTier.seasonalStipendKRW.toLocaleString()}원으로 상승했습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: updatedProfile,
        },
      };
      notify();

      return {
        success: true,
        message: `🏅 축하합니다! [${nextTier.rank}] 단계로 승급했습니다!`,
      };
    },

    takeCommonerCivilExam: (questionId: string, selectedIndex: number) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user) return { success: false, passed: false, message: '로그인이 필요합니다.' };
      const isDev = user.role === 'developer';
      const question = COMMONER_EXAM_QUESTIONS.find((q) => q.id === questionId);
      if (!question) return { success: false, passed: false, message: '과거시험 문항을 찾을 수 없습니다.' };

      const profile = globalState.commonerProfiles?.[user.id] || createDefaultCommonerProfile(user);
      if (!isDev && profile.stats.literacy < 25) {
        return {
          success: false,
          passed: false,
          message: '과거시험 응시를 위해 서당 글공부로 학식 25 이상을 먼저 쌓으세요.',
        };
      }

      const isCorrect = question.correctIndex === selectedIndex;
      const nowIso = new Date().toISOString();

      if (!isCorrect) {
        const failProfile: CommonerLifeProfile = {
          ...profile,
          stats: {
            ...profile.stats,
            literacy: clampRoyalStat(profile.stats.literacy + 2),
            fatigue: clampRoyalStat(profile.stats.fatigue + 6),
          },
          lifeLogs: [
            {
              id: createUniqueId('clog'),
              seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
              category: '신분·과거' as const,
              title: `📜 ${question.levelLabel} 낙방 · 재도전 다짐`,
              summary: `아쉽게 답이 빗나갔으나 교훈을 얻어 학식이 소폭 올랐습니다.`,
              timestamp: nowIso,
            },
            ...(profile.lifeLogs || []),
          ].slice(0, 40),
          updatedAt: nowIso,
        };
        globalState = {
          ...globalState,
          commonerProfiles: {
            ...(globalState.commonerProfiles || {}),
            [user.id]: failProfile,
          },
        };
        notify();
        return {
          success: true,
          passed: false,
          message: `아쉽게 낙방했습니다. 정답 해설: ${question.explanation}`,
        };
      }

      const reward = isDev ? 0 : question.rewardKRW;
      const nextBalance = user.balance + reward;
      const passProfile: CommonerLifeProfile = {
        ...profile,
        passedExamCount: profile.passedExamCount + 1,
        totalEarnedKRW: profile.totalEarnedKRW + question.rewardKRW,
        stats: {
          ...profile.stats,
          literacy: clampRoyalStat(profile.stats.literacy + 8),
          karma: clampRoyalStat(profile.stats.karma + 5),
          neighborBond: clampRoyalStat(profile.stats.neighborBond + 5),
        },
        lifeLogs: [
          {
            id: createUniqueId('clog'),
            seasonLabel: formatCommonerSolarTermLabel(profile.seasonIndex),
            category: '신분·과거' as const,
            title: `🎓 ${question.levelLabel} 장원 급제!`,
            summary: `${question.explanation} (방합 상금 +${question.rewardKRW.toLocaleString()}원)`,
            amountKRW: question.rewardKRW,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const tx: TransactionRecord = {
        id: createUniqueId('tx-commoner-exam'),
        userId: user.id,
        type: 'commoner_activity',
        title: `🎓 과거시험 ${question.levelLabel} 급제 포상금`,
        amount: reward,
        balanceAfter: nextBalance,
        timestamp: nowIso,
        details: question.explanation,
      };

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: '정부 발표',
        headline: `🎓 [경축] ${profile.hometownName}의 ${user.nickname}님, ${question.levelLabel} 당당히 급제!`,
        body: `향교·서당에서 주경야독한 ${user.nickname}님이 대발해 과거시험 ${question.levelLabel}에 급제하여 고을의 자랑이 되었습니다.`,
        anchorName: '성균관·예조 서기관',
        authorId: user.id,
        publishedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: globalState.users.map((u) =>
          u.id === user.id ? { ...u, balance: nextBalance } : u
        ),
        commonerProfiles: {
          ...(globalState.commonerProfiles || {}),
          [user.id]: passProfile,
        },
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        passed: true,
        message: `🎓 장원 급제 축하드립니다! 상금 +${question.rewardKRW.toLocaleString()}원 (${question.explanation})`,
      };
    },

    // --- Emperor Life Simulation Actions (황제 시뮬레이션) ---
    ensureEmperorProfile: (targetUserId?: string) => {
      const uid = targetUserId || globalState.currentUserId;
      const user = globalState.users.find((u) => u.id === uid);
      if (!user) return null;
      const existing = globalState.emperorProfiles?.[uid];
      if (existing) return existing;
      const created = createDefaultEmperorProfile(user);
      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [uid]: created,
        },
      };
      notify();
      return created;
    },

    updateEmperorEraAndSeal: (eraName: string, reignTitle: string, sealEmoji: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제(최고통치자) 계정에서만 연호와 옥새를 반포할 수 있습니다.' };
      }
      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nextEra = eraName.trim() || profile.eraName;
      const nextTitle = reignTitle.trim() || profile.reignTitle;
      const nextSeal = sealEmoji || profile.emperorSealEmoji;
      const nowIso = new Date().toISOString();

      const updated: EmperorLifeProfile = {
        ...profile,
        eraName: nextEra,
        reignTitle: nextTitle,
        emperorSealEmoji: nextSeal,
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel: formatEmperorEraLabel(nextEra, profile.seasonIndex),
            category: '제위·계승' as const,
            title: `${nextSeal} 새 연호 '${nextEra}' · 존호 '${nextTitle}' 반포`,
            summary: `황실 옥새와 새 연호를 천하에 공표했습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();
      return { success: true, message: `${nextSeal} 연호 [${nextEra}] 및 존호 [${nextTitle}]가 반포되었습니다.` };
    },

    performEmperorRoutine: (routineId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정으로 전환한 뒤 어전 통치 일과를 집행하세요.' };
      }
      const routine = EMPEROR_IMPERIAL_ROUTINES.find((r) => r.id === routineId);
      if (!routine) return { success: false, message: '통치 일과를 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      if (profile.stats.strain >= 92 && routine.strainDelta > 0) {
        return {
          success: false,
          message: '옥체 노고가 92 이상입니다! 행주궁 다도·호국 불공 명상으로 먼저 기력을 회복하세요.',
        };
      }

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const nextStats: EmperorStats = {
        authority: clampRoyalStat(profile.stats.authority + routine.authorityDelta),
        statecraft: clampRoyalStat(profile.stats.statecraft + routine.statecraftDelta),
        prosperity: clampRoyalStat(profile.stats.prosperity + routine.prosperityDelta),
        military: clampRoyalStat(profile.stats.military + routine.militaryDelta),
        harmony: clampRoyalStat(profile.stats.harmony + routine.harmonyDelta),
        strain: clampRoyalStat(profile.stats.strain + routine.strainDelta),
      };

      let nextUsers = globalState.users;
      const grant = routine.citizenGrantKRW || 0;
      const newTxs: TransactionRecord[] = [];
      let nextSalaryLogs = globalState.salaryLogs;

      if (grant > 0) {
        nextUsers = globalState.users.map((u) => {
          if (u.role === 'developer') return u;
          const balAfter = u.balance + grant;
          newTxs.push({
            id: createUniqueId('tx-emp-grant'),
            userId: u.id,
            type: 'emperor_decree',
            title: `👑 황제 은사금 · ${routine.title}`,
            amount: grant,
            balanceAfter: balAfter,
            timestamp: nowIso,
            details: `${profile.reignTitle} 하사금`,
          });
          return { ...u, balance: balAfter };
        });

        nextSalaryLogs = [
          {
            id: createUniqueId('sal-emp'),
            targetUserId: 'ALL',
            targetNickname: '전 시민 일괄 (황제 은사)',
            amount: grant,
            timestamp: nowIso,
            memo: `${eraLabel} · ${routine.title}`,
          },
          ...globalState.salaryLogs,
        ];
      }

      const nextTreasury = globalState.imperialTaxTreasuryKRW + (routine.treasuryDeltaKRW || 0);

      let nextBuddhist = globalState.buddhistLifestyle;
      if (routine.grantsBuddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + routine.grantsBuddhistMerit,
        };
      }

      let nextNews = globalState.imperialNews;
      if (routine.newsHeadline) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '황제 칙령' as const,
            headline: routine.newsHeadline,
            body: `${profile.reignTitle}(${eraLabel})께서 '${routine.title}'을 친히 행하셨습니다. ${routine.outcomeMessage}`,
            anchorName: '어전 승정원 공보',
            authorId: user.id,
            isUrgent: true,
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      const updated: EmperorLifeProfile = {
        ...profile,
        stats: nextStats,
        dutiesCompleted: profile.dutiesCompleted + 1,
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '어전정무' as const,
            title: `${routine.icon} ${routine.title}`,
            summary: routine.outcomeMessage,
            amountKRW: grant > 0 ? grant : routine.treasuryDeltaKRW,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: nextUsers,
        salaryLogs: nextSalaryLogs,
        imperialTaxTreasuryKRW: nextTreasury,
        buddhistLifestyle: nextBuddhist,
        imperialNews: nextNews,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `${routine.icon} [${routine.title}] 집행 완료! ${routine.outcomeMessage}`,
      };
    },

    advanceEmperorSeason: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 치세 절기 결산을 진행할 수 있습니다.' };
      }

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const tierMeta =
        EMPEROR_PRESTIGE_LADDER.find((t) => t.rank === profile.prestigeRank) ||
        EMPEROR_PRESTIGE_LADDER[0];
      const projectYield = (profile.projects || []).reduce(
        (sum, p) => sum + p.baseTreasuryIncomeKRW * p.level,
        0
      );
      const budget = profile.budget || DEFAULT_EMPEROR_BUDGET;
      const industryFactor = 1 + (budget.industryPct - 25) * 0.008;
      const prosperityFactor = Math.max(0.85, 1 + (profile.stats.prosperity - 50) * 0.006);
      const treasuryIntake = Math.round(
        (tierMeta.treasuryDividendKRW + projectYield) * prosperityFactor * industryFactor
      );

      const nextSeasonIndex = profile.seasonIndex + 1;
      const agedUp = nextSeasonIndex % 4 === 1;
      const nextAge = agedUp ? profile.emperorAge + 1 : profile.emperorAge;
      const nextHeirAge =
        profile.crownHeirName && profile.crownHeirAge !== undefined
          ? agedUp
            ? profile.crownHeirAge + 1
            : profile.crownHeirAge
          : profile.crownHeirAge;

      const nowIso = new Date().toISOString();
      const nextEraLabel = formatEmperorEraLabel(profile.eraName, nextSeasonIndex);

      const welfareBonus = budget.welfarePct >= 30 ? 3 : budget.welfarePct >= 20 ? 1 : -1;
      const defenseBonus = budget.defensePct >= 30 ? 3 : budget.defensePct >= 20 ? 1 : -1;
      const cultureBonus = budget.culturePct >= 25 ? 2 : 0;

      const updated: EmperorLifeProfile = {
        ...profile,
        seasonIndex: nextSeasonIndex,
        emperorAge: nextAge,
        crownHeirAge: nextHeirAge,
        vitality: clampRoyalStat((profile.vitality ?? 90) + 15),
        approvalQueue:
          (profile.approvalQueue || []).length >= 4
            ? profile.approvalQueue
            : [...(profile.approvalQueue || []), ...buildInitialApprovalQueue(nextSeasonIndex).slice(0, 2)].slice(0, 4),
        stats: {
          ...profile.stats,
          prosperity: clampRoyalStat(profile.stats.prosperity + welfareBonus),
          military: clampRoyalStat(profile.stats.military + defenseBonus),
          statecraft: clampRoyalStat(profile.stats.statecraft + cultureBonus),
          strain: clampRoyalStat(profile.stats.strain - 18),
          harmony: clampRoyalStat(profile.stats.harmony + (profile.empressName ? 2 : 0) + cultureBonus),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel: nextEraLabel,
            category: '연호결산' as const,
            title: `${nextEraLabel} 국고 세입 결산`,
            summary: `치세 기본 세입·국책 ${profile.projects.length}건·예산 배분(산업 ${budget.industryPct}%) 반영 국고 +${treasuryIntake.toLocaleString()}원 정산${
              agedUp ? ` (성상 춘추 ${nextAge}세)` : ''
            }`,
            amountKRW: treasuryIntake,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const nextEvent =
        EMPEROR_STATE_EVENTS[Math.floor(Math.random() * EMPEROR_STATE_EVENTS.length)];

      const tx: TransactionRecord = {
        id: createUniqueId('tx-emp-season'),
        userId: user.id,
        type: 'emperor_season',
        title: `👑 ${nextEraLabel} 황실 국고 결산`,
        amount: treasuryIntake,
        balanceAfter: user.balance,
        timestamp: nowIso,
        details: `국책 ${profile.projects.length}개 · 황제 국고 세입 +${treasuryIntake.toLocaleString()}원`,
      };

      globalState = {
        ...globalState,
        imperialTaxTreasuryKRW: globalState.imperialTaxTreasuryKRW + treasuryIntake,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
        pendingEmperorEventByUser: {
          ...(globalState.pendingEmperorEventByUser || {}),
          [user.id]: nextEvent,
        },
        transactions: [tx, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `👑 ${nextEraLabel} 도래! 국고 세입 +${treasuryIntake.toLocaleString()}원이 적립되고 새 국정 상소가 올라왔습니다.`,
      };
    },

    summonEmperorStateEvent: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 어전 상소를 소집할 수 있습니다.' };
      }
      const nextEvent =
        EMPEROR_STATE_EVENTS[Math.floor(Math.random() * EMPEROR_STATE_EVENTS.length)];
      globalState = {
        ...globalState,
        pendingEmperorEventByUser: {
          ...(globalState.pendingEmperorEventByUser || {}),
          [user.id]: nextEvent,
        },
      };
      notify();
      return { success: true, message: `📜 새 국정 상소 [${nextEvent.title}]이(가) 어전에 올라왔습니다.` };
    },

    resolveEmperorStateEvent: (choiceId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 국정 상소를 어필 결재할 수 있습니다.' };
      }
      const pending = globalState.pendingEmperorEventByUser?.[user.id];
      if (!pending) return { success: false, message: '현재 어전에 대기 중인 국정 상소가 없습니다.' };

      const choice = pending.choices.find((c) => c.id === choiceId);
      if (!choice) return { success: false, message: '선택안을 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const nextStats: EmperorStats = {
        authority: clampRoyalStat(profile.stats.authority + choice.authorityDelta),
        statecraft: clampRoyalStat(profile.stats.statecraft + choice.statecraftDelta),
        prosperity: clampRoyalStat(profile.stats.prosperity + choice.prosperityDelta),
        military: clampRoyalStat(profile.stats.military + choice.militaryDelta),
        harmony: clampRoyalStat(profile.stats.harmony + choice.harmonyDelta),
        strain: clampRoyalStat(profile.stats.strain + choice.strainDelta),
      };

      let nextUsers = globalState.users;
      const newTxs: TransactionRecord[] = [];
      let nextSalaryLogs = globalState.salaryLogs;

      if (choice.citizenGrantKRW > 0) {
        nextUsers = globalState.users.map((u) => {
          if (u.role === 'developer') return u;
          const balAfter = u.balance + choice.citizenGrantKRW;
          newTxs.push({
            id: createUniqueId('tx-emp-evt'),
            userId: u.id,
            type: 'emperor_decree',
            title: `👑 황제 진휼·장려 하사금 (${pending.title})`,
            amount: choice.citizenGrantKRW,
            balanceAfter: balAfter,
            timestamp: nowIso,
            details: choice.label,
          });
          return { ...u, balance: balAfter };
        });

        nextSalaryLogs = [
          {
            id: createUniqueId('sal-emp-evt'),
            targetUserId: 'ALL',
            targetNickname: '전 시민 일괄 (어전 결단)',
            amount: choice.citizenGrantKRW,
            timestamp: nowIso,
            memo: `${pending.title} · ${choice.label}`,
          },
          ...globalState.salaryLogs,
        ];
      }

      let nextNews = globalState.imperialNews;
      if (choice.newsHeadline) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '황제 칙령' as const,
            headline: choice.newsHeadline,
            body: `${profile.reignTitle}께서 [${pending.title}] 상소에 대해 '${choice.label}'을 어명으로 윤허하셨습니다.`,
            anchorName: '어전 비서실',
            authorId: user.id,
            isUrgent: true,
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      const updated: EmperorLifeProfile = {
        ...profile,
        stats: nextStats,
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '국정상소' as const,
            title: `${pending.title} ➔ ${choice.label}`,
            summary: choice.summary,
            amountKRW: choice.citizenGrantKRW > 0 ? choice.citizenGrantKRW : undefined,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: nextUsers,
        salaryLogs: nextSalaryLogs,
        imperialNews: nextNews,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
        pendingEmperorEventByUser: {
          ...(globalState.pendingEmperorEventByUser || {}),
          [user.id]: null,
        },
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `👑 어전 결재 완료! [${choice.label}] ${choice.summary}`,
      };
    },

    launchOrUpgradeEmperorProject: (projectId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 국책 대역사를 추진할 수 있습니다.' };
      }

      const template = EMPEROR_PROJECT_CATALOG.find((p) => p.id === projectId);
      if (!template) return { success: false, message: '국책 사업을 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const currentRankIdx = EMPEROR_PRESTIGE_LADDER.findIndex((t) => t.rank === profile.prestigeRank);
      const reqRankIdx = EMPEROR_PRESTIGE_LADDER.findIndex((t) => t.rank === template.requiredRank);

      if (currentRankIdx < reqRankIdx) {
        return {
          success: false,
          message: `[${template.name}] 추진은 '${template.requiredRank}' 위업 달성 시 개방됩니다.`,
        };
      }

      const existing = profile.projects.find((p) => p.id === projectId);
      if (existing && existing.level >= 5) {
        return { success: false, message: '이미 제국 최고 규모(Lv.5)로 완공된 국책 대역사입니다.' };
      }

      const nextLevel = existing ? existing.level + 1 : 1;
      const nextProjects = existing
        ? profile.projects.map((p) => (p.id === projectId ? { ...p, level: nextLevel } : p))
        : [...profile.projects, { ...template, level: 1 }];

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const updated: EmperorLifeProfile = {
        ...profile,
        projects: nextProjects,
        stats: {
          ...profile.stats,
          authority: clampRoyalStat(profile.stats.authority + 3),
          statecraft: clampRoyalStat(profile.stats.statecraft + 4),
          prosperity: clampRoyalStat(profile.stats.prosperity + 4),
          military: clampRoyalStat(
            profile.stats.military + (projectId === 'emp-proj-guard-corps' ? 6 : 1)
          ),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '국책사업' as const,
            title: `🏛️ ${template.name} Lv.${nextLevel} ${existing ? '확충 완공' : '착공'}`,
            summary: `분기 국고 세입 기여 ${(template.baseTreasuryIncomeKRW * nextLevel).toLocaleString()}원`,
            amountKRW: template.baseTreasuryIncomeKRW * nextLevel,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: '정부 발표',
        headline: `🏛️ [국책 대역사] ${template.name} Lv.${nextLevel} 착공·완공 선포`,
        body: `${profile.reignTitle}의 치세 하에 ${template.region}의 [${template.name}]이(가) Lv.${nextLevel}로 도약했습니다.`,
        anchorName: '국책사업부',
        authorId: user.id,
        publishedAt: nowIso,
      };

      globalState = {
        ...globalState,
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `🏛️ [${template.name}] Lv.${nextLevel} ${existing ? '확장 완공' : '착공'} 완료!`,
      };
    },

    issueImperialEdict: (
      category: ImperialBroadcastCategory,
      headline: string,
      body: string,
      nationwideGiftKRW: number
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 천하 칙령을 반포할 수 있습니다.' };
      }
      const cleanHeadline = headline.trim();
      const cleanBody = body.trim();
      if (!cleanHeadline || !cleanBody) {
        return { success: false, message: '칙령 제목과 본문 내용을 모두 입력하세요.' };
      }

      const gift = Math.max(0, Math.floor(nationwideGiftKRW || 0));
      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      let nextUsers = globalState.users;
      const newTxs: TransactionRecord[] = [];
      let nextSalaryLogs = globalState.salaryLogs;

      if (gift > 0) {
        nextUsers = globalState.users.map((u) => {
          if (u.role === 'developer') return u;
          const balAfter = u.balance + gift;
          newTxs.push({
            id: createUniqueId('tx-emp-edict'),
            userId: u.id,
            type: 'emperor_decree',
            title: `👑 황제 칙령 하사금 · ${cleanHeadline}`,
            amount: gift,
            balanceAfter: balAfter,
            timestamp: nowIso,
            details: cleanBody,
          });
          return { ...u, balance: balAfter };
        });

        nextSalaryLogs = [
          {
            id: createUniqueId('sal-emp-edict'),
            targetUserId: 'ALL',
            targetNickname: '전 시민 일괄 (황제 칙령)',
            amount: gift,
            timestamp: nowIso,
            memo: cleanHeadline,
          },
          ...globalState.salaryLogs,
        ];
      }

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category,
        headline: `👑 [${eraLabel} 어명] ${cleanHeadline}`,
        body: cleanBody,
        anchorName: `${profile.reignTitle} 승정원`,
        authorId: user.id,
        isUrgent: true,
        publishedAt: nowIso,
      };

      const updated: EmperorLifeProfile = {
        ...profile,
        decreesIssuedCount: profile.decreesIssuedCount + 1,
        stats: {
          ...profile.stats,
          authority: clampRoyalStat(profile.stats.authority + 3),
          prosperity: clampRoyalStat(profile.stats.prosperity + (gift > 0 ? 5 : 1)),
          harmony: clampRoyalStat(profile.stats.harmony + (gift > 0 ? 4 : 1)),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '칙령반포' as const,
            title: `📜 칙령 반포 · ${cleanHeadline}`,
            summary: `${cleanBody}${gift > 0 ? ` (전 시민 +${gift.toLocaleString()}원 하사)` : ''}`,
            amountKRW: gift > 0 ? gift : undefined,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: nextUsers,
        salaryLogs: nextSalaryLogs,
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `👑 어명 칙령 [${cleanHeadline}]이 천하 방송에 즉시 반포되었습니다!${
          gift > 0 ? ` (전 시민 +${gift.toLocaleString()}원 지급)` : ''
        }`,
      };
    },

    trainEmperorCrownHeir: (empressName: string, heirName: string, focus: EmperorHeirFocus) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 황후·황태자 제왕학을 주관할 수 있습니다.' };
      }

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const cleanEmpress = empressName.trim() || profile.empressName || '황후 대가람';
      const cleanHeir = heirName.trim() || profile.crownHeirName || '황태자 대무예';
      const nextReadiness = Math.min(100, (profile.crownHeirReadiness || 70) + 10);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const updated: EmperorLifeProfile = {
        ...profile,
        empressName: cleanEmpress,
        crownHeirName: cleanHeir,
        crownHeirAge: profile.crownHeirAge ?? 11,
        crownHeirFocus: focus,
        crownHeirReadiness: nextReadiness,
        stats: {
          ...profile.stats,
          harmony: clampRoyalStat(profile.stats.harmony + 4),
          statecraft: clampRoyalStat(profile.stats.statecraft + 3),
          authority: clampRoyalStat(profile.stats.authority + 2),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '제위·계승' as const,
            title: `🎓 ${cleanHeir} · ${focus} 친수(親授)`,
            summary: `황태자 제위 계승 준비도가 ${nextReadiness}/100으로 성장했습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `🎓 ${cleanHeir}의 [${focus}] 제왕학 훈육 완료! (계승 준비도 ${nextReadiness}/100)`,
      };
    },

    promoteEmperorPrestige: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 성군 위업 격상을 선포할 수 있습니다.' };
      }

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const idx = EMPEROR_PRESTIGE_LADDER.findIndex((t) => t.rank === profile.prestigeRank);
      if (idx === -1 || idx >= EMPEROR_PRESTIGE_LADDER.length - 1) {
        return { success: false, message: '이미 천하 최고 위업인 [천하제일 대황제] 경지에 오르셨습니다!' };
      }

      const nextMeta = EMPEROR_PRESTIGE_LADDER[idx + 1];
      if (
        profile.stats.authority < nextMeta.minAuthority ||
        profile.stats.statecraft < nextMeta.minStatecraft ||
        profile.stats.prosperity < nextMeta.minProsperity ||
        profile.stats.military < nextMeta.minMilitary ||
        profile.stats.harmony < nextMeta.minHarmony
      ) {
        return {
          success: false,
          message: `[${nextMeta.rank}] 칭호 선포 조건 미달: 황권 ${nextMeta.minAuthority} / 통치 ${nextMeta.minStatecraft} / 민생 ${nextMeta.minProsperity} / 국방 ${nextMeta.minMilitary} / 화합 ${nextMeta.minHarmony} 필요`,
        };
      }

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const updated: EmperorLifeProfile = {
        ...profile,
        prestigeRank: nextMeta.rank,
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '제위·계승' as const,
            title: `👑 천하 대성군 칭호 등극 · ${nextMeta.rank}`,
            summary: `[${nextMeta.rank}] 경지에 올라 절기 국고 세입 기반이 ${nextMeta.treasuryDividendKRW.toLocaleString()}원으로 격상되었습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: '황제 칙령',
        headline: `👑 [천하 경축] ${profile.reignTitle}, [${nextMeta.rank}] 대위업 선포!`,
        body: `성덕과 치세가 천하에 널리 퍼져 ${profile.reignTitle}께서 [${nextMeta.rank}] 칭호에 오르셨습니다.`,
        anchorName: '황실 실록청',
        authorId: user.id,
        isUrgent: true,
        publishedAt: nowIso,
      };

      globalState = {
        ...globalState,
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `👑 경축! 대발해제국 [${nextMeta.rank}] 대위업에 오르셨습니다!`,
      };
    },

    // --- Emperor Daily Life & Office Governance Actions (황제 생활·집무 시뮬레이션) ---
    advanceEmperorTimeSlot: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 어전 시진 일과를 진행할 수 있습니다.' };
      }
      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const currentSlot = profile.currentTimeSlot || '묘시·새벽조회';
      const idx = Math.max(0, EMPEROR_TIME_SLOTS.findIndex((s) => s.id === currentSlot));
      const isNewDay = idx >= EMPEROR_TIME_SLOTS.length - 1;
      const nextSlot = EMPEROR_TIME_SLOTS[(idx + 1) % EMPEROR_TIME_SLOTS.length].id;
      const nextDayCount = (profile.dayCount || 1) + (isNewDay ? 1 : 0);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const nextQueue = isNewDay
        ? buildInitialApprovalQueue(nextDayCount)
        : profile.approvalQueue || buildInitialApprovalQueue(0);

      const updated: EmperorLifeProfile = {
        ...profile,
        currentTimeSlot: nextSlot,
        dayCount: nextDayCount,
        vitality: clampRoyalStat((profile.vitality ?? 90) + (isNewDay ? 25 : -4)),
        serenity: clampRoyalStat((profile.serenity ?? 82) + (isNewDay ? 10 : 1)),
        stats: {
          ...profile.stats,
          strain: clampRoyalStat(profile.stats.strain + (isNewDay ? -18 : 2)),
        },
        approvalQueue: nextQueue,
        lifeLogs: isNewDay
          ? [
              {
                id: createUniqueId('elog'),
                eraLabel,
                category: '궁중생활' as const,
                title: `🌅 즉위 ${nextDayCount}일차 새벽 묘시 조회 개시`,
                summary: `새 아침이 밝아 옥체 기력이 회복되고 6조 신규 결재 안건 3건이 승정원에 접수되었습니다.`,
                timestamp: nowIso,
              },
              ...(profile.lifeLogs || []),
            ].slice(0, 40)
          : profile.lifeLogs,
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: isNewDay
          ? `🌅 즉위 ${nextDayCount}일차 [${nextSlot}]가 밝았습니다! 6조 신규 결재 서류함이 갱신되었습니다.`
          : `🕰️ 현재 시진이 [${nextSlot}]로 이동했습니다.`,
      };
    },

    eatEmperorMeal: (mealId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 궁중 어수라를 들 수 있습니다.' };
      }
      const meal = EMPEROR_IMPERIAL_MEALS.find((m) => m.id === mealId);
      if (!meal) return { success: false, message: '어선 메뉴를 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      let nextBuddhist = globalState.buddhistLifestyle;
      if (meal.buddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + meal.buddhistMerit,
        };
      }

      const updated: EmperorLifeProfile = {
        ...profile,
        lastMealName: meal.name,
        vitality: clampRoyalStat((profile.vitality ?? 90) + meal.vitalityGain),
        serenity: clampRoyalStat((profile.serenity ?? 82) + meal.serenityDelta),
        stats: {
          ...profile.stats,
          strain: clampRoyalStat(profile.stats.strain + meal.strainDelta),
          harmony: clampRoyalStat(profile.stats.harmony + meal.harmonyDelta),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '궁중생활' as const,
            title: `🥢 수라간 어선 · ${meal.name}`,
            summary: `기력 +${meal.vitalityGain}, 평온 +${meal.serenityDelta}, 노고 ${meal.strainDelta} 회복`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        buddhistLifestyle: nextBuddhist,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `🥢 [${meal.name}] 어선을 드셨습니다! 옥체 기력이 크게 회복되었습니다.`,
      };
    },

    goEmperorRoyalTour: (destinationId: string, vehicleLabel?: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 어가 순행을 거둥할 수 있습니다.' };
      }
      const dest = EMPEROR_TOUR_DESTINATIONS.find((d) => d.id === destinationId);
      if (!dest) return { success: false, message: '순행 목적지를 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      if ((profile.vitality ?? 90) < 15) {
        return {
          success: false,
          message: '옥체 기력이 부족합니다(15 미만). 수라간 어선이나 침전 숙면으로 기력을 회복하세요.',
        };
      }

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);
      const rideLabel = (vehicleLabel || '황실 의전 리무진 어가').trim();

      let nextBuddhist = globalState.buddhistLifestyle;
      if (dest.buddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + dest.buddhistMerit,
        };
      }

      const updated: EmperorLifeProfile = {
        ...profile,
        currentTimeSlot: '신시·어명순행',
        lastTourLocation: dest.name,
        vitality: clampRoyalStat((profile.vitality ?? 90) - 8),
        serenity: clampRoyalStat((profile.serenity ?? 82) + 4),
        stats: {
          ...profile.stats,
          authority: clampRoyalStat(profile.stats.authority + dest.authorityDelta),
          prosperity: clampRoyalStat(profile.stats.prosperity + dest.prosperityDelta),
          military: clampRoyalStat(profile.stats.military + dest.militaryDelta),
          harmony: clampRoyalStat(profile.stats.harmony + dest.harmonyDelta),
          strain: clampRoyalStat(profile.stats.strain + 4),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '궁중생활' as const,
            title: `🚘 어가 거둥 순행 · ${dest.name}`,
            summary: `[${rideLabel}] 편으로 ${dest.district} 현장을 친림 시찰했습니다.`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      const newsItem: ImperialBroadcastNews = {
        id: createUniqueId('imp-news'),
        category: '정부 발표',
        headline: `🚘 [황실 거둥] ${profile.reignTitle}, '${dest.name}' 친림 순행`,
        body: `성상께서 [${rideLabel}]을(를) 타고 ${dest.district}에 친림하여 ${dest.focusText}`,
        anchorName: '시종무관실',
        authorId: user.id,
        publishedAt: nowIso,
      };

      globalState = {
        ...globalState,
        buddhistLifestyle: nextBuddhist,
        imperialNews: [newsItem, ...globalState.imperialNews].slice(0, 50),
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `🚘 [${rideLabel}] 편으로 [${dest.name}] 어가 순행을 마쳤습니다!`,
      };
    },

    performEmperorPalaceActivity: (activityId: string) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 궁중 생활 일과를 진행할 수 있습니다.' };
      }
      const act = EMPEROR_PALACE_LIFE_ACTIONS.find((a) => a.id === activityId);
      if (!act) return { success: false, message: '궁중 생활 항목을 찾을 수 없습니다.' };

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      let nextBuddhist = globalState.buddhistLifestyle;
      if (act.buddhistMerit && nextBuddhist.enabled) {
        nextBuddhist = {
          ...nextBuddhist,
          meritPoints: nextBuddhist.meritPoints + act.buddhistMerit,
        };
      }

      const nextDayCount = (profile.dayCount || 1) + (act.resetsToNextDay ? 1 : 0);
      const nextTimeSlot = act.resetsToNextDay
        ? ('묘시·새벽조회' as EmperorTimeSlot)
        : profile.currentTimeSlot || '해시·침전휴식';
      const nextQueue = act.resetsToNextDay
        ? buildInitialApprovalQueue(nextDayCount)
        : profile.approvalQueue || buildInitialApprovalQueue(0);

      const updated: EmperorLifeProfile = {
        ...profile,
        dayCount: nextDayCount,
        currentTimeSlot: nextTimeSlot,
        vitality: clampRoyalStat((profile.vitality ?? 90) + act.vitalityDelta),
        serenity: clampRoyalStat((profile.serenity ?? 82) + act.serenityDelta),
        approvalQueue: nextQueue,
        stats: {
          ...profile.stats,
          authority: clampRoyalStat(profile.stats.authority + act.authorityDelta),
          statecraft: clampRoyalStat(profile.stats.statecraft + act.statecraftDelta),
          harmony: clampRoyalStat(profile.stats.harmony + act.harmonyDelta),
          strain: clampRoyalStat(profile.stats.strain + act.strainDelta),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '궁중생활' as const,
            title: `🏯 ${act.title}`,
            summary: `${act.palaceHall}에서 ${act.summary}`,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        buddhistLifestyle: nextBuddhist,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: act.resetsToNextDay
          ? `🌙 강녕전 숙면 완료! 즉위 ${nextDayCount}일차 새벽 묘시가 밝고 기력이 충만해졌습니다.`
          : `🏯 [${act.title}] 완료! 옥체 평온과 황실 내치가 안정되었습니다.`,
      };
    },

    summonEmperorApprovalDocs: () => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 6조 결재 서류를 소집할 수 있습니다.' };
      }
      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const currentQueue = profile.approvalQueue || [];
      if (currentQueue.length >= 4) {
        return { success: false, message: '이미 어전 결재함에 안건 4건이 가득 차 있습니다. 먼저 결재를 처리하세요.' };
      }

      const needed = 4 - currentQueue.length;
      const existingTitles = new Set(currentQueue.map((d) => d.title));
      const pool = EMPEROR_APPROVAL_DOCUMENTS.filter((d) => !existingTitles.has(d.title));
      const picked = (pool.length >= needed ? pool : EMPEROR_APPROVAL_DOCUMENTS)
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, needed)
        .map((d) => ({ ...d, id: createUniqueId('emp-doc') }));

      const updated: EmperorLifeProfile = {
        ...profile,
        approvalQueue: [...currentQueue, ...picked],
        updatedAt: new Date().toISOString(),
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `📑 승정원에서 6조 신규 기안 서류 ${picked.length}건을 어전 결재함으로 올렸습니다.`,
      };
    },

    decideEmperorApprovalDoc: (docId: string, decision: 'approve' | 'reject' | 'revise') => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 어필 전자결재 옥새를 날인할 수 있습니다.' };
      }
      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const queue = profile.approvalQueue || [];
      const doc = queue.find((d) => d.id === docId);
      if (!doc) return { success: false, message: '해당 결재 문서를 찾을 수 없습니다.' };

      const deltas =
        decision === 'approve'
          ? doc.approveDeltas
          : decision === 'revise'
          ? doc.reviseDeltas
          : doc.rejectDeltas;

      if (profile.stats.strain >= 92 && deltas.strain > 0) {
        return {
          success: false,
          message: '옥체 노고가 한계치(92)에 달했습니다! 먼저 궁중 생활 탭에서 어선 섭취 또는 숙면으로 휴식하세요.',
        };
      }

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const grantKRW =
        decision === 'approve'
          ? doc.citizenGrantKRW
          : decision === 'revise' && doc.citizenGrantKRW > 0
          ? Math.round(doc.citizenGrantKRW / 3)
          : 0;

      const treasuryDeltaKRW =
        decision === 'approve'
          ? doc.treasuryImpactKRW
          : decision === 'reject'
          ? Math.max(0, doc.treasuryImpactKRW < 0 ? Math.abs(doc.treasuryImpactKRW) : 20000000)
          : Math.round(doc.treasuryImpactKRW * 0.55);

      let nextUsers = globalState.users;
      const newTxs: TransactionRecord[] = [];
      let nextSalaryLogs = globalState.salaryLogs;

      if (grantKRW > 0) {
        nextUsers = globalState.users.map((u) => {
          if (u.role === 'developer') return u;
          const balAfter = u.balance + grantKRW;
          newTxs.push({
            id: createUniqueId('tx-emp-doc'),
            userId: u.id,
            type: 'emperor_decree',
            title: `📜 어전 결재 집행 · ${doc.title}`,
            amount: grantKRW,
            balanceAfter: balAfter,
            timestamp: nowIso,
            details: `${doc.docNumber} (${decision === 'approve' ? '어필 윤허' : '수정 지시'})`,
          });
          return { ...u, balance: balAfter };
        });

        nextSalaryLogs = [
          {
            id: createUniqueId('sal-emp-doc'),
            targetUserId: 'ALL',
            targetNickname: '전 시민 일괄 (어전 결재)',
            amount: grantKRW,
            timestamp: nowIso,
            memo: `${doc.docNumber} · ${doc.title}`,
          },
          ...globalState.salaryLogs,
        ];
      }

      let nextNews = globalState.imperialNews;
      if (decision === 'approve' && doc.newsHeadlineOnApprove) {
        nextNews = [
          {
            id: createUniqueId('imp-news'),
            category: '정부 발표' as const,
            headline: doc.newsHeadlineOnApprove,
            body: `${profile.reignTitle}께서 [${doc.docNumber}] ${doc.title} 안건을 친히 재가·윤허하셨습니다.`,
            anchorName: `${doc.ministry}·승정원`,
            authorId: user.id,
            isUrgent: doc.urgency === '긴급 어명',
            publishedAt: nowIso,
          },
          ...globalState.imperialNews,
        ].slice(0, 50);
      }

      const actionTitle =
        decision === 'approve'
          ? `어필 윤허(${doc.approveLabel})`
          : decision === 'revise'
          ? `수정 지시(${doc.reviseLabel})`
          : `보류 반려(${doc.rejectLabel})`;

      const actionSummary =
        decision === 'approve'
          ? doc.approveSummary
          : decision === 'revise'
          ? doc.reviseSummary
          : doc.rejectSummary;

      const updated: EmperorLifeProfile = {
        ...profile,
        currentTimeSlot: '진사시·어전집무',
        vitality: clampRoyalStat((profile.vitality ?? 90) + (deltas.vitality ?? -3)),
        dutiesCompleted: profile.dutiesCompleted + 1,
        approvedDocsCount:
          (profile.approvedDocsCount ?? 0) + (decision === 'approve' || decision === 'revise' ? 1 : 0),
        rejectedDocsCount: (profile.rejectedDocsCount ?? 0) + (decision === 'reject' ? 1 : 0),
        approvalQueue: queue.filter((d) => d.id !== docId),
        stats: {
          authority: clampRoyalStat(profile.stats.authority + deltas.authority),
          statecraft: clampRoyalStat(profile.stats.statecraft + deltas.statecraft),
          prosperity: clampRoyalStat(profile.stats.prosperity + deltas.prosperity),
          military: clampRoyalStat(profile.stats.military + deltas.military),
          harmony: clampRoyalStat(profile.stats.harmony + deltas.harmony),
          strain: clampRoyalStat(profile.stats.strain + deltas.strain),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '서류결재' as const,
            title: `🖋️ [${doc.docNumber}] ${doc.title} — ${actionTitle}`,
            summary: actionSummary,
            amountKRW: grantKRW > 0 ? grantKRW : treasuryDeltaKRW !== 0 ? treasuryDeltaKRW : undefined,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        users: nextUsers,
        salaryLogs: nextSalaryLogs,
        imperialTaxTreasuryKRW: Math.max(0, globalState.imperialTaxTreasuryKRW + treasuryDeltaKRW),
        imperialNews: nextNews,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
        transactions: [...newTxs, ...globalState.transactions],
      };
      notify();

      return {
        success: true,
        message: `${profile.emperorSealEmoji || '👑'} [${doc.docNumber}] ${actionTitle} 옥새 날인 완료!`,
      };
    },

    updateEmperorBudget: (nextBudget: EmperorBudgetAllocation) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 국가 예산 배분을 확정할 수 있습니다.' };
      }

      const w = Math.max(0, Math.round(nextBudget.welfarePct));
      const d = Math.max(0, Math.round(nextBudget.defensePct));
      const i = Math.max(0, Math.round(nextBudget.industryPct));
      const c = Math.max(0, Math.round(nextBudget.culturePct));
      if (w + d + i + c !== 100) {
        return {
          success: false,
          message: `4대 국가 예산 합계는 정확히 100%여야 합니다. (현재 합계: ${w + d + i + c}%)`,
        };
      }

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      const updated: EmperorLifeProfile = {
        ...profile,
        budget: { welfarePct: w, defensePct: d, industryPct: i, culturePct: c },
        stats: {
          ...profile.stats,
          statecraft: clampRoyalStat(profile.stats.statecraft + 2),
          prosperity: clampRoyalStat(profile.stats.prosperity + (w >= 30 ? 2 : 0)),
          military: clampRoyalStat(profile.stats.military + (d >= 30 ? 2 : 0)),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '예산·인사' as const,
            title: `⚖️ 제국 국가 예산안 확정 (민생 ${w}% · 국방 ${d}% · 산업 ${i}% · 문화 ${c}%)`,
            summary: '다음 절기 국고 결산 및 국가 지표 성장률에 즉시 반영됩니다.',
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `⚖️ 국가 예산안(민생 ${w}% / 국방 ${d}% / 산업 ${i}% / 문화 ${c}%)이 확정 반포되었습니다.`,
      };
    },

    manageEmperorMinister: (
      ministry: EmperorMinistryKey,
      action: 'reward' | 'reprimand' | 'replace'
    ) => {
      const user = globalState.users.find((u) => u.id === globalState.currentUserId);
      if (!user || (user.role !== 'developer' && user.socialRank !== '황제')) {
        return { success: false, message: '황제 계정에서만 6조 판서 인사 평정을 행사할 수 있습니다.' };
      }

      const profile = globalState.emperorProfiles?.[user.id] || createDefaultEmperorProfile(user);
      const ministers =
        profile.ministers && profile.ministers.length > 0
          ? profile.ministers
          : DEFAULT_EMPEROR_MINISTERS.map((m) => ({ ...m }));

      const target = ministers.find((m) => m.ministry === ministry);
      if (!target) return { success: false, message: '해당 부처 판서를 찾을 수 없습니다.' };

      const nowIso = new Date().toISOString();
      const eraLabel = formatEmperorEraLabel(profile.eraName, profile.seasonIndex);

      let updatedMinister: EmperorMinisterRecord = { ...target };
      let logTitle = '';
      let logSummary = '';
      let authorityDelta = 1;
      let statecraftDelta = 1;
      let harmonyDelta = 0;

      if (action === 'reward') {
        updatedMinister = {
          ...target,
          loyalty: clampRoyalStat(target.loyalty + 8),
          competence: clampRoyalStat(target.competence + 4),
        };
        logTitle = `🎖️ ${target.roleTitle} ${target.ministerName} 어전 포상`;
        logSummary = `충성도 ${updatedMinister.loyalty}, 역량 ${updatedMinister.competence}로 상승했습니다.`;
        harmonyDelta = 3;
      } else if (action === 'reprimand') {
        updatedMinister = {
          ...target,
          loyalty: clampRoyalStat(target.loyalty - 6),
          competence: clampRoyalStat(target.competence + 7),
        };
        logTitle = `⚖️ ${target.roleTitle} ${target.ministerName} 직무 독려·문책`;
        logSummary = `기강이 서며 역량 ${updatedMinister.competence}로 상승했습니다.`;
        authorityDelta = 4;
        statecraftDelta = 2;
        harmonyDelta = -2;
      } else {
        const candidates = EMPEROR_MINISTER_CANDIDATES[ministry] || [];
        const currentIdx = candidates.findIndex((c) => c.ministerName === target.ministerName);
        const nextCandidate = candidates[(currentIdx + 1) % Math.max(1, candidates.length)] || {
          ministerName: `${ministry} 신임판서`,
          trait: '신진 사대부 개혁',
        };
        updatedMinister = {
          ...target,
          ministerName: nextCandidate.ministerName,
          trait: nextCandidate.trait,
          competence: 82 + Math.floor(Math.random() * 12),
          loyalty: 85,
        };
        logTitle = `👑 ${target.roleTitle} 개각 — 신임 [${updatedMinister.ministerName}] 임명`;
        logSummary = `특성: ${updatedMinister.trait} (역량 ${updatedMinister.competence}, 충성 ${updatedMinister.loyalty})`;
        authorityDelta = 3;
        statecraftDelta = 4;
        harmonyDelta = 2;
      }

      const updated: EmperorLifeProfile = {
        ...profile,
        ministers: ministers.map((m) => (m.ministry === ministry ? updatedMinister : m)),
        stats: {
          ...profile.stats,
          authority: clampRoyalStat(profile.stats.authority + authorityDelta),
          statecraft: clampRoyalStat(profile.stats.statecraft + statecraftDelta),
          harmony: clampRoyalStat(profile.stats.harmony + harmonyDelta),
          strain: clampRoyalStat(profile.stats.strain + 2),
        },
        lifeLogs: [
          {
            id: createUniqueId('elog'),
            eraLabel,
            category: '예산·인사' as const,
            title: logTitle,
            summary: logSummary,
            timestamp: nowIso,
          },
          ...(profile.lifeLogs || []),
        ].slice(0, 40),
        updatedAt: nowIso,
      };

      globalState = {
        ...globalState,
        emperorProfiles: {
          ...(globalState.emperorProfiles || {}),
          [user.id]: updated,
        },
      };
      notify();

      return {
        success: true,
        message: `${logTitle} 완료! (${logSummary})`,
      };
    },
  };
}


