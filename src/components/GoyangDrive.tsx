import React, { useState, useEffect, useRef } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  useSimulationStore,
  getCarImage,
  getBrandLogo,
  getVehiclePowertrain,
  getVehicleEfficiency,
  BALHAE_FLAG_PATH,
  VOLKSWAGEN_LOGO_PATH,
  ATLAS_IMAGE_PATH,
  GOLF_IMAGE_PATH,
  ID4_IMAGE_PATH,
  BURGER_KING_LOGO_PATH,
  BALHAE_GAS_STATIONS,
  PCX_IMAGE_PATH,
  HONDA_LOGO_PATH,
  MCDONALD_LOGO_PATH,
  STARBUCKS_LOGO_PATH,
  DAISO_LOGO_PATH,
  TOYOTA_LOGO_PATH,
  CAMRY_IMAGE_PATH,
  FAST_FOOD_MENUS,
  NATIONAL_BUDDHIST_TEMPLES,
  BALHAE_REPAIR_SHOPS,
} from '../store/simulationStore';
import { playBuddhistBellSound } from './BuddhistLifestyleModal';
import { SHAMAN_FORTUNE_HOUSES, playShamanBellSound } from '../utils/fortuneEngine';
import {
  CarModel,
  CarBrand,
  UberQuest,
  BalhaeDistrict,
  HouseProperty,
  GasStation,
  McDonaldStore,
  DeliveryQuest,
  EVChargingStation,
  BurgerKingStore,
  StarbucksStore,
  DaisoStore,
  NationalBuddhistTemple,
  TemplePrayerRitualType,
  GoyangGoogleRestaurant,
  UberEatsQuest,
  RepairShop,
  CarFaultInfo,
  IntercityBusRoute,
  ShamanHouseInfo,
} from '../types';
import {
  Navigation,
  Car,
  MapPin,
  Zap,
  Sparkles,
  Clock,
  ArrowRight,
  Gauge,
  Sun,
  Moon,
  Flag,
  Search,
  Sliders,
  Compass,
  Volume2,
  VolumeX,
  ArrowRightLeft,
  ShieldCheck,
  CheckCircle2,
  X,
  Plus,
  Minus,
  Briefcase,
  UserCheck,
  Fuel,
  Battery,
  BatteryCharging,
  Home,
  Building2,
  AlertTriangle,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  ShoppingBag,
  Bike,
  Utensils,
  Crown,
  Film,
  Star,
  ExternalLink,
  RefreshCw,
  Wrench,
  Truck,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudSun,
  Thermometer,
  Wind,
  Droplets,
  CornerUpRight,
} from 'lucide-react';

interface GoyangDriveProps {
  onSuccessNotice: (msg: string) => void;
  onGoToGarage: () => void;
  initialDestination?: { lat: number; lng: number; displayName: string } | null;
  onClearInitialDestination?: () => void;
  initialIntercityRouteId?: string | null;
  onClearInitialIntercityRoute?: () => void;
  onOpenIntercityBusModal?: () => void;
  onOpenShamanFortune?: (opts?: {
    houseId?: string;
    tab?: 'shaman' | 'saju' | 'tarot';
    onsite?: boolean;
  }) => void;
}

export type TerritoryType = '발해제국' | '대한민국' | '해외';

export interface Landmark {
  id: string;
  name: string;
  shortName: string;
  roadName: string;
  lat: number;
  lng: number;
  category: string;
  territory: '발해제국' | '대한민국';
  district?: BalhaeDistrict;
  region: string;
}

// Territory Boundary Checker
// Goyang-si is defined as "대발해제국 고양 특별행정령" (발해제국)
export function getTerritory(lat: number, lng: number): TerritoryType {
  if (lat >= 37.585 && lat <= 37.725 && lng >= 126.680 && lng <= 126.945) {
    return '발해제국';
  }
  if (lat >= 33.0 && lat <= 38.6 && lng >= 124.5 && lng <= 130.0) {
    return '대한민국';
  }
  return '해외';
}

// Balhae District Split:
// 일산구 (일산서구·일산동구 통합, 발해제국 수도) - approx west of lng 126.815 or north/west of Goyang
// 덕양구 - east of lng 126.815 (삼송, 원흥, 화정, 지축, 행주)
export function getBalhaeDistrict(lat: number, lng: number): BalhaeDistrict {
  const terr = getTerritory(lat, lng);
  if (terr !== '발해제국') return '대한민국';
  // Border line between Ilsan and Deogyang (roughly around Daegok/Neunggok longitude ~126.810)
  if (lng < 126.810) {
    return '일산구';
  }
  return '덕양구';
}

// Extensive Landmarks across Balhae Empire (Ilsan Capital & Deogyang) and nationwide South Korea
export const KOREA_LANDMARKS: Landmark[] = [
  // --- 발해제국 수도 일산구 (일산서구 + 일산동구 통합) ---
  {
    id: 'kintex',
    name: '킨텍스 제1·2전시장 (발해 국제컨벤션)',
    shortName: '킨텍스',
    roadName: '킨텍스로',
    lat: 37.6680,
    lng: 126.7450,
    category: '전시·컨벤션',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'ilsan_lake',
    name: '일산호수공원 노래하는 분수대 (황실공원)',
    shortName: '호수공원',
    roadName: '호수로',
    lat: 37.6580,
    lng: 126.7640,
    category: '자연·공원',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'daehwa',
    name: '대화역 광역환승센터',
    shortName: '대화역',
    roadName: '중앙로 (대화)',
    lat: 37.6740,
    lng: 126.7580,
    category: '지하철·환승',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'baekseok',
    name: '백석역 고양종합터미널',
    shortName: '백석역',
    roadName: '중앙로 (백석)',
    lat: 37.6430,
    lng: 126.7880,
    category: '고속터미널',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'jeongbalsan',
    name: '정발산역 라페스타·웨스턴돔 중심상권',
    shortName: '웨스턴돔',
    roadName: '정발산로',
    lat: 37.6585,
    lng: 126.7725,
    category: '도심·문화',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'tanyi_station',
    name: '탄현역 제니스 주상복합 스카이라인',
    shortName: '탄현역',
    roadName: '일현로',
    lat: 37.6940,
    lng: 126.7610,
    category: '주상복합·상업',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'hwanglip_cinema',
    name: '황립영화관 (발해수도 일산 대극장)',
    shortName: '황립영화관',
    roadName: '중앙로 1275 (일산 문화광장)',
    lat: 37.6615,
    lng: 126.7685,
    category: '황립 문화·영화관',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'temple_ilsan_yeoraesa',
    name: '일산 여래사 (국가공인 전통포교사찰)',
    shortName: '일산 여래사',
    roadName: '정발산로 127 (마두동 810)',
    lat: 37.6604,
    lng: 126.7865,
    category: '국가공인 불교 사찰',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'temple_ilsan_wongaksa',
    name: '일산 원각사 (국가공인 관음기도 도량)',
    shortName: '일산 원각사',
    roadName: '경의로 491-22 (풍동)',
    lat: 37.6745,
    lng: 126.7892,
    category: '국가공인 불교 사찰',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'shaman_baekho',
    name: '정발산 백호신당 (무당점집 · 오방기 신점)',
    shortName: '백호신당',
    roadName: '정발산로 42 (정발산 숲길)',
    lat: 37.6584,
    lng: 126.7745,
    category: '무당집·신점·부적',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'shaman_bamridan',
    name: '밤리단길 달빛 사주·타로 (타로·궁합 명당)',
    shortName: '달빛사주타로',
    roadName: '일산로 380번길 18 (밤리단길)',
    lat: 37.6652,
    lng: 126.7834,
    category: '무당집·사주·타로',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },
  {
    id: 'shaman_daehwa',
    name: '대화동 용신 보살집 (차량안전·재물운 점집)',
    shortName: '용신보살집',
    roadName: '중앙로 1560 (대화역 인근)',
    lat: 37.6758,
    lng: 126.7488,
    category: '무당집·안전·재물',
    territory: '발해제국',
    district: '일산구',
    region: '발해수도 일산구',
  },

  // --- 발해제국 덕양구 (삼송, 원흥, 화정, 지축, 행주) ---
  {
    id: 'starfield_goyang',
    name: '스타필드 고양 복합몰',
    shortName: '스타필드고양',
    roadName: '고양대로',
    lat: 37.6470,
    lng: 126.8970,
    category: '쇼핑·엔터테인먼트',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'ikea_goyang',
    name: '이케아 고양점 (IKEA)',
    shortName: '이케아고양',
    roadName: '권율대로',
    lat: 37.6280,
    lng: 126.8640,
    category: '가구·쇼핑',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'haengju',
    name: '행주산성 역사공원 (한강변)',
    shortName: '행주산성',
    roadName: '행주산성로',
    lat: 37.5980,
    lng: 126.8240,
    category: '역사·관광',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'haengjugung',
    name: '행주궁 (행주산성 황실 궁전)',
    shortName: '행주궁',
    roadName: '행주산성로 141-1',
    lat: 37.5988,
    lng: 126.8245,
    category: '황실 궁전·거주',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'goyang_cityhall',
    name: '고양시청 행정복합타운',
    shortName: '고양시청',
    roadName: '고양시청로',
    lat: 37.6583,
    lng: 126.8320,
    category: '공공기관',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'wonheung',
    name: '원흥역 쿠팡 물류단지 방면',
    shortName: '원흥역',
    roadName: '원흥로',
    lat: 37.6505,
    lng: 126.8730,
    category: '지하철·신도시',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'hwajeong',
    name: '화정역 로데오거리 & 덕양구청',
    shortName: '화정역',
    roadName: '화중로',
    lat: 37.6345,
    lng: 126.8325,
    category: '도심·행정',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'jichuk',
    name: '지축역 북한산 뷰 라인 (국경 인접)',
    shortName: '지축역',
    roadName: '지축로',
    lat: 37.6485,
    lng: 126.9140,
    category: '국경검문·지하철',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'seoseoreung',
    name: '서오릉 유네스코 세계문화유산',
    shortName: '서오릉',
    roadName: '서오릉로',
    lat: 37.6250,
    lng: 126.8990,
    category: '문화유산',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'temple_deogyang_heungguksa',
    name: '덕양 흥국사 (국가공인 전통 천년고찰)',
    shortName: '덕양 흥국사',
    roadName: '흥국사길 82 (지축동 203)',
    lat: 37.6636,
    lng: 126.9400,
    category: '국가공인 불교 사찰',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'temple_bukhansan_taegosa',
    name: '북한산 태고사 (국가공인 전통사찰 · 보물 성지)',
    shortName: '북한산 태고사',
    roadName: '북한산로 484번길 120 (북한동)',
    lat: 37.6562,
    lng: 126.9718,
    category: '국가공인 불교 사찰',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },
  {
    id: 'shaman_haengju',
    name: '행주산성 천지명리관 (정통 사주·명리 점집)',
    shortName: '천지명리관',
    roadName: '행주로 15번길 89 (행주산성 앞)',
    lat: 37.5968,
    lng: 126.8245,
    category: '무당집·정통사주',
    territory: '발해제국',
    district: '덕양구',
    region: '발해제국 덕양구',
  },

  // --- 대한민국 (서울 및 전국 주요 거점) ---
  {
    id: 'gangnam_seoul',
    name: '서울 강남역 테헤란로 (IT·금융 비즈니스)',
    shortName: '강남역',
    roadName: '테헤란로/강남대로',
    lat: 37.4979,
    lng: 127.0276,
    category: '도심·비즈니스',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 강남구',
  },
  {
    id: 'myeongdong_seoul',
    name: '서울 명동 관광쇼핑거리',
    shortName: '명동거리',
    roadName: '을지로/남대문로',
    lat: 37.5636,
    lng: 126.9837,
    category: '관광·쇼핑',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 중구',
  },
  {
    id: 'seoul_station',
    name: '서울역 KTX 광장',
    shortName: '서울역',
    roadName: '한강대로',
    lat: 37.5559,
    lng: 126.9723,
    category: '철도·환승',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 용산구',
  },
  {
    id: 'yeouido_han',
    name: '여의도 한강공원 (금융업무지구)',
    shortName: '여의도한강',
    roadName: '여의동로/올림픽대로',
    lat: 37.5283,
    lng: 126.9328,
    category: '도심·한강',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 영등포구',
  },
  {
    id: 'lotte_world_tower',
    name: '잠실 롯데월드타워 (123층)',
    shortName: '잠실롯데타워',
    roadName: '올림픽로/송파대로',
    lat: 37.5126,
    lng: 127.1025,
    category: '랜드마크',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 송파구',
  },
  {
    id: 'gimpo_airport',
    name: '김포국제공항 국내선 터미널',
    shortName: '김포공항',
    roadName: '공항대로/하늘길',
    lat: 37.5586,
    lng: 126.7945,
    category: '국제공항',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 강서구',
  },
  {
    id: 'hongdae',
    name: '홍대입구역 걷고싶은거리',
    shortName: '홍대거리',
    roadName: '양화로/어울마당로',
    lat: 37.5568,
    lng: 126.9244,
    category: '청년·문화',
    territory: '대한민국',
    district: '대한민국',
    region: '서울특별시 마포구',
  },
  {
    id: 'incheon_airport',
    name: '인천국제공항 제1여객터미널',
    shortName: '인천공항',
    roadName: '영종해안남로/공항고속도로',
    lat: 37.4602,
    lng: 126.4407,
    category: '국제허브공항',
    territory: '대한민국',
    district: '대한민국',
    region: '인천광역시 중구',
  },
  {
    id: 'pangyo_techno',
    name: '판교 테크노밸리 카카오·네이버 본사',
    shortName: '판교테크노',
    roadName: '판교역로/대왕판교로',
    lat: 37.3995,
    lng: 127.1118,
    category: '첨단IT',
    territory: '대한민국',
    district: '대한민국',
    region: '경기도 성남시',
  },
  {
    id: 'suwon_hwaseong',
    name: '수원 화성행궁 세계문화유산',
    shortName: '수원화성',
    roadName: '정조로/행궁로',
    lat: 37.2825,
    lng: 127.0145,
    category: '역사문화',
    territory: '대한민국',
    district: '대한민국',
    region: '경기도 수원시',
  },
  {
    id: 'busan_haeundae',
    name: '부산 해운대 해수욕장 & 엘시티',
    shortName: '부산해운대',
    roadName: '해운대해변로/광안대교',
    lat: 35.1587,
    lng: 129.1604,
    category: '해양관광·특구',
    territory: '대한민국',
    district: '대한민국',
    region: '부산광역시 해운대구',
  },
];

export interface GoyangLocationPoint {
  lat: number;
  lng: number;
  displayName: string;
  roadName: string;
  shortName?: string;
  territory?: TerritoryType;
  district?: BalhaeDistrict;
}

export interface Waypoint {
  lat: number;
  lng: number;
  name: string;
  roadGuide: string;
  territory: TerritoryType;
}

// Find closest landmark to coordinate
function findNearestLandmark(lat: number, lng: number): Landmark | null {
  let nearest: Landmark | null = null;
  let minDist = Infinity;
  for (const l of KOREA_LANDMARKS) {
    const dist = Math.hypot((l.lat - lat) * 111, (l.lng - lng) * 88);
    if (dist < minDist) {
      minDist = dist;
      nearest = l;
    }
  }
  return minDist < 2.5 ? nearest : null;
}

function calcCoordDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return Math.hypot((lat1 - lat2) * 111, (lng1 - lng2) * 88);
}

// Find closest gas station to coordinate
function findNearestGasStation(lat: number, lng: number): GasStation {
  let nearest = BALHAE_GAS_STATIONS[0];
  let minDist = Infinity;
  for (const s of BALHAE_GAS_STATIONS) {
    const dist = calcCoordDistanceKm(s.lat, s.lng, lat, lng);
    if (dist < minDist) {
      minDist = dist;
      nearest = s;
    }
  }
  return nearest;
}

// Resolve query to coordinate
function resolveLocationCoordinates(query: string): GoyangLocationPoint {
  const q = query.trim().toLowerCase();
  const matched = KOREA_LANDMARKS.find(
    (l) =>
      l.name.toLowerCase().includes(q) ||
      l.shortName.toLowerCase().includes(q) ||
      l.roadName.toLowerCase().includes(q)
  );

  if (matched) {
    return {
      lat: matched.lat,
      lng: matched.lng,
      displayName: matched.name,
      shortName: matched.shortName,
      roadName: matched.roadName,
      territory: matched.territory,
      district: matched.district,
    };
  }

  // Check gas stations
  const gasMatch = BALHAE_GAS_STATIONS.find(
    (g) => g.name.toLowerCase().includes(q) || g.roadName.toLowerCase().includes(q)
  );
  if (gasMatch) {
    return {
      lat: gasMatch.lat,
      lng: gasMatch.lng,
      displayName: gasMatch.name,
      shortName: gasMatch.name.split(' ')[0],
      roadName: gasMatch.roadName,
      territory: gasMatch.district === '대한민국' ? '대한민국' : '발해제국',
      district: gasMatch.district,
    };
  }

  const shamanMatch = SHAMAN_FORTUNE_HOUSES.find(
    (h) =>
      h.name.toLowerCase().includes(q) ||
      h.address.toLowerCase().includes(q) ||
      h.specialty.toLowerCase().includes(q) ||
      q.includes('무당') ||
      q.includes('점집') ||
      q.includes('사주') ||
      q.includes('타로')
  );
  if (shamanMatch) {
    return {
      lat: shamanMatch.lat,
      lng: shamanMatch.lng,
      displayName: shamanMatch.name,
      shortName: shamanMatch.name.split(' (')[0],
      roadName: shamanMatch.address,
      territory: '발해제국',
      district: shamanMatch.district,
    };
  }

  let hash = 0;
  for (let i = 0; i < q.length; i++) {
    hash = (hash << 5) - hash + q.charCodeAt(i);
    hash |= 0;
  }

  const isSouthKoreaQuery =
    q.includes('서울') ||
    q.includes('강남') ||
    q.includes('부산') ||
    q.includes('인천') ||
    q.includes('대전') ||
    q.includes('대구') ||
    q.includes('광주') ||
    q.includes('수원');

  if (isSouthKoreaQuery) {
    const lat = 37.45 + (Math.abs(hash % 1000) / 1000) * 0.15;
    const lng = 126.95 + (Math.abs((hash >> 3) % 1000) / 1000) * 0.15;
    return {
      lat,
      lng,
      displayName: `${query.trim()} (대한민국 검색지)`,
      shortName: query.trim(),
      roadName: '경부·올림픽 광역 간선도로',
      territory: '대한민국',
      district: '대한민국',
    };
  }

  const lat = 37.61 + (Math.abs(hash % 1000) / 1000) * 0.08;
  const lng = 126.74 + (Math.abs((hash >> 3) % 1000) / 1000) * 0.12;
  const district = getBalhaeDistrict(lat, lng);
  return {
    lat,
    lng,
    displayName: `${query.trim()} (발해제국 ${district} 검색지)`,
    shortName: query.trim(),
    roadName: '고양대로/중앙로 연계망',
    territory: '발해제국',
    district,
  };
}

// Realistic Road Navigation Route Builder connecting Balhae and South Korea
function buildNavigationRoute(
  origin: GoyangLocationPoint,
  dest: GoyangLocationPoint
): { waypoints: Waypoint[]; totalKm: number; isCrossBorder: boolean } {
  const dLat = dest.lat - origin.lat;
  const dLng = dest.lng - origin.lng;
  const directDistKm = Math.hypot(dLat * 111, dLng * 88);
  const originTerritory = origin.territory || getTerritory(origin.lat, origin.lng);
  const destTerritory = dest.territory || getTerritory(dest.lat, dest.lng);
  const isCrossBorder = originTerritory !== destTerritory;

  if (directDistKm < 0.25) {
    const r = 0.007;
    const waypoints: Waypoint[] = [
      { lat: origin.lat, lng: origin.lng, name: `${origin.displayName} (출발)`, roadGuide: `${origin.roadName} 1차로 진입`, territory: originTerritory },
      { lat: origin.lat + r, lng: origin.lng + r, name: `${origin.displayName} 외곽 교차로`, roadGuide: '도심 우회로 진입', territory: originTerritory },
      { lat: origin.lat + r * 1.5, lng: origin.lng, name: `${origin.displayName} 북단 둘레길`, roadGuide: '광역 연계도로 직진', territory: originTerritory },
      { lat: origin.lat + r, lng: origin.lng - r, name: `${origin.displayName} 서부 연결로`, roadGuide: '목적지 접근 차선', territory: originTerritory },
      { lat: dest.lat, lng: dest.lng, name: `${dest.displayName} (원점 순환 완료)`, roadGuide: '목적지 우측 전방 정차', territory: destTerritory },
    ];
    return { waypoints, totalKm: 3.5, isCrossBorder: false };
  }

  const roadDistKm = parseFloat((directDistKm * 1.28).toFixed(1));
  const waypoints: Waypoint[] = [];

  // Origin Waypoint
  waypoints.push({
    lat: origin.lat,
    lng: origin.lng,
    name: `${origin.displayName} (출발지)`,
    roadGuide: `${origin.roadName} 방면 1차로 진입 후 출발`,
    territory: originTerritory,
  });

  if (isCrossBorder) {
    const checkpointLat = (origin.lat * 0.45 + dest.lat * 0.55);
    const checkpointLng = (origin.lng * 0.45 + dest.lng * 0.55);

    waypoints.push({
      lat: origin.lat + (checkpointLat - origin.lat) * 0.5,
      lng: origin.lng + (checkpointLng - origin.lng) * 0.5,
      name: originTerritory === '발해제국' ? '발해제국 자유로·제2자유로 고속화 진입' : '대한민국 수도권 광역 간선도로',
      roadGuide: '자유로/올림픽대로 고속화 차로 진입 (정속 80km/h)',
      territory: originTerritory,
    });

    waypoints.push({
      lat: checkpointLat,
      lng: checkpointLng,
      name: `🛂 발해제국-대한민국 국경 세관 검문소 (${originTerritory} ➔ ${destTerritory})`,
      roadGuide: '출입국 심사 게이트 통과 및 국경 통과세 징수 (서행)',
      territory: destTerritory,
    });

    waypoints.push({
      lat: checkpointLat + (dest.lat - checkpointLat) * 0.55,
      lng: checkpointLng + (dest.lng - checkpointLng) * 0.55,
      name: destTerritory === '대한민국' ? '대한민국 강변북로/올림픽대로 간선 본선 합류' : '발해제국 고양대로/중앙로 본선 진입',
      roadGuide: `${dest.displayName.split(' ')[0]} 방면 직진 차로 주행`,
      territory: destTerritory,
    });
  } else {
    const midLat = (origin.lat + dest.lat) / 2;
    const midLng = (origin.lng + dest.lng) / 2;

    waypoints.push({
      lat: origin.lat + dLat * 0.28 + 0.0012,
      lng: origin.lng + dLng * 0.25 - 0.0010,
      name: `${origin.displayName.split(' ')[0]} 광역 연계 교차로`,
      roadGuide: '도심 고속화 본선 합류 후 직진',
      territory: originTerritory,
    });

    waypoints.push({
      lat: midLat + 0.0015,
      lng: midLng - 0.0012,
      name: '중간 간선 환승 및 지하차도 통과 구간',
      roadGuide: '안전 거리 확보 및 제한속도 준수',
      territory: originTerritory,
    });

    waypoints.push({
      lat: dest.lat - dLat * 0.25 - 0.0010,
      lng: dest.lng - dLng * 0.25 + 0.0012,
      name: `${dest.displayName.split(' ')[0]} 접근 분기 사거리`,
      roadGuide: `${dest.roadName} 방면 감속 진입`,
      territory: destTerritory,
    });
  }

  // Final Destination Waypoint
  waypoints.push({
    lat: dest.lat,
    lng: dest.lng,
    name: `${dest.displayName} (도착지)`,
    roadGuide: '목적지 우측 전방 안전 정차',
    territory: destTerritory,
  });

  return { waypoints, totalKm: Math.max(1.8, roadDistKm), isCrossBorder };
}

// Google Maps Native Red Polyline Component
function RedRoutePolyline({
  waypoints,
}: {
  waypoints: { lat: number; lng: number }[];
}) {
  const map = useMap();
  const polylineRef = useRef<any>(null);

  useEffect(() => {
    if (!map || typeof window === 'undefined' || !(window as any).google?.maps) return;

    if (!polylineRef.current) {
      polylineRef.current = new (window as any).google.maps.Polyline({
        path: waypoints,
        geodesic: true,
        strokeColor: '#ef4444',
        strokeOpacity: 0.95,
        strokeWeight: 6,
        map: map,
      });
    } else {
      polylineRef.current.setPath(waypoints);
      polylineRef.current.setMap(map);
    }

    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }
    };
  }, [map, waypoints]);

  return null;
}

// Balhae Empire Dual Administrative Districts: 일산구 (수도) and 덕양구 Polygons
function BalhaeDistrictPolygons() {
  const map = useMap();
  const ilsanPolygonRef = useRef<any>(null);
  const deogyangPolygonRef = useRef<any>(null);

  useEffect(() => {
    if (!map || typeof window === 'undefined' || !(window as any).google?.maps) return;

    // 일산구 (발해제국 수도: 서구+동구 통합)
    const ilsanCoords = [
      { lat: 37.718, lng: 126.690 },
      { lat: 37.725, lng: 126.750 },
      { lat: 37.710, lng: 126.810 },
      { lat: 37.640, lng: 126.810 },
      { lat: 37.600, lng: 126.765 },
      { lat: 37.635, lng: 126.700 },
      { lat: 37.675, lng: 126.680 },
      { lat: 37.718, lng: 126.690 },
    ];

    // 덕양구
    const deogyangCoords = [
      { lat: 37.710, lng: 126.810 },
      { lat: 37.715, lng: 126.840 },
      { lat: 37.700, lng: 126.944 },
      { lat: 37.645, lng: 126.944 },
      { lat: 37.615, lng: 126.910 },
      { lat: 37.595, lng: 126.865 },
      { lat: 37.585, lng: 126.815 },
      { lat: 37.640, lng: 126.810 },
      { lat: 37.710, lng: 126.810 },
    ];

    if (!ilsanPolygonRef.current) {
      ilsanPolygonRef.current = new (window as any).google.maps.Polygon({
        paths: ilsanCoords,
        strokeColor: '#6366f1', // Indigo for Capital Ilsan
        strokeOpacity: 0.9,
        strokeWeight: 2.5,
        fillColor: '#818cf8',
        fillOpacity: 0.08,
        map: map,
      });
    }

    if (!deogyangPolygonRef.current) {
      deogyangPolygonRef.current = new (window as any).google.maps.Polygon({
        paths: deogyangCoords,
        strokeColor: '#10b981', // Emerald for Deogyang
        strokeOpacity: 0.9,
        strokeWeight: 2.5,
        fillColor: '#34d399',
        fillOpacity: 0.08,
        map: map,
      });
    }

    return () => {
      if (ilsanPolygonRef.current) {
        ilsanPolygonRef.current.setMap(null);
        ilsanPolygonRef.current = null;
      }
      if (deogyangPolygonRef.current) {
        deogyangPolygonRef.current.setMap(null);
        deogyangPolygonRef.current = null;
      }
    };
  }, [map]);

  return null;
}

// Floating Map Zoom Controller Component
function MapZoomController({
  zoom,
  onZoomChange,
}: {
  zoom: number;
  onZoomChange: (newZoom: number) => void;
}) {
  const map = useMap();

  const handleZoomIn = () => {
    const next = Math.min(20, zoom + 1);
    onZoomChange(next);
    if (map) map.setZoom(next);
  };

  const handleZoomOut = () => {
    const next = Math.max(8, zoom - 1);
    onZoomChange(next);
    if (map) map.setZoom(next);
  };

  return (
    <div className="absolute bottom-16 right-4 z-20 flex flex-col gap-1 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 shadow-2xl">
      <button
        type="button"
        onClick={handleZoomIn}
        className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-cyan-600 text-white flex items-center justify-center transition-all shadow"
        title="지도 확대 (+)"
      >
        <Plus className="w-5 h-5 text-cyan-300" />
      </button>
      <div className="h-px bg-slate-700 my-0.5" />
      <button
        type="button"
        onClick={handleZoomOut}
        className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-cyan-600 text-white flex items-center justify-center transition-all shadow"
        title="지도 축소 (-)"
      >
        <Minus className="w-5 h-5 text-slate-300" />
      </button>
    </div>
  );
}

function MapFocusController({ focus }: { focus: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (map && focus) {
      map.panTo(focus);
    }
  }, [map, focus]);
  return null;
}

const GOYANG_RESTAURANT_SEARCH_WAVES = {
  initial: [
    '경기도 고양시 일산동구 정발산동 라페스타 웨스턴돔 맛집',
    '경기도 고양시 일산동구 밤리단길 풍산동 정발산동 맛집',
    '경기도 고양시 일산서구 주엽동 대화동 킨텍스 맛집',
    '경기도 고양시 일산동구 백석동 마두동 맛집',
    '경기도 고양시 덕양구 화정동 화정역 맛집',
    '경기도 고양시 덕양구 행신동 능곡 행주산성 맛집',
    '경기도 고양시 덕양구 삼송동 원흥동 지축 맛집',
    '경기도 고양시 일산서구 탄현동 덕이동 일산동 맛집',
  ],
  expand: [
    '경기도 고양시 일산동구 식사동 위시티 중산동 맛집',
    '경기도 고양시 덕양구 원당 성사동 고양동 관산동 맛집',
    '경기도 고양시 일산동구 장항동 호수공원 맛집',
    '경기도 고양시 일산서구 가좌동 송포동 법곳동 맛집',
    '경기도 고양시 덕양구 향동동 창릉동 덕은동 맛집',
    '경기도 고양시 일산 밤리단길 정발산 카페 디저트',
    '경기도 고양시 일산 백석 라페스타 일식 중식 양식 고기집',
    '경기도 고양시 덕양구 화정 삼송 한식 치킨 분식 맛집',
  ],
};

const GOYANG_BOUNDS_LITERAL = {
  south: 37.585,
  west: 126.68,
  north: 37.725,
  east: 126.945,
};

interface GooglePlaceResult {
  id: string;
  displayName?: string | null;
  formattedAddress?: string | null;
  shortFormattedAddress?: string | null;
  location?: { lat: (() => number) | number; lng: (() => number) | number } | null;
  rating?: number | null;
  userRatingCount?: number | null;
  primaryType?: string | null;
  primaryTypeDisplayName?: string | null;
  googleMapsURI?: string | null;
}

function convertGooglePlaceToRestaurant(p: GooglePlaceResult): GoyangGoogleRestaurant | null {
  const loc = p.location;
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (getTerritory(lat, lng) !== '발해제국') return null;

  const district = getBalhaeDistrict(lat, lng) === '덕양구' ? '덕양구' : '일산구';
  const name = (p.displayName || '').trim();
  if (!name || !p.id) return null;

  return {
    id: p.id,
    name,
    district,
    address: p.formattedAddress || p.shortFormattedAddress || `경기도 고양시 (${district})`,
    lat,
    lng,
    rating: typeof p.rating === 'number' ? p.rating : null,
    userRatingCount: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
    categoryLabel: p.primaryTypeDisplayName || '맛집·음식점',
    primaryType: p.primaryType ?? null,
    googleMapsURI: p.googleMapsURI ?? null,
  };
}

interface PlacesSearchTrigger {
  id: number;
  mode: 'initial' | 'expand' | 'custom' | 'nearby';
  query?: string;
  center?: { lat: number; lng: number };
}

function GoyangGoogleRestaurantsBridge({
  trigger,
  existingCount,
  onSyncRestaurants,
  onLoadingChange,
  onError,
}: {
  trigger: PlacesSearchTrigger;
  existingCount: number;
  onSyncRestaurants: (items: GoyangGoogleRestaurant[], append: boolean) => number;
  onLoadingChange: (loading: boolean, statusText: string) => void;
  onError: (errMsg: string | null) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const lastHandledTriggerIdRef = useRef<number>(-1);
  const existingCountRef = useRef<number>(existingCount);
  const onSyncRef = useRef(onSyncRestaurants);
  const onLoadingRef = useRef(onLoadingChange);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    existingCountRef.current = existingCount;
  }, [existingCount]);

  useEffect(() => {
    onSyncRef.current = onSyncRestaurants;
    onLoadingRef.current = onLoadingChange;
    onErrorRef.current = onError;
  }, [onSyncRestaurants, onLoadingChange, onError]);

  useEffect(() => {
    if (!placesLib || !placesLib.Place) return;
    if (lastHandledTriggerIdRef.current === trigger.id) return;
    if (trigger.mode === 'initial' && existingCountRef.current > 0) {
      lastHandledTriggerIdRef.current = trigger.id;
      return;
    }

    lastHandledTriggerIdRef.current = trigger.id;
    let cancelled = false;

    const placeFields = [
      'id',
      'displayName',
      'formattedAddress',
      'shortFormattedAddress',
      'location',
      'rating',
      'userRatingCount',
      'primaryType',
      'primaryTypeDisplayName',
      'types',
      'googleMapsURI',
    ];

    const run = async () => {
      onErrorRef.current(null);
      try {
        if (trigger.mode === 'initial' || trigger.mode === 'expand') {
          const queries =
            trigger.mode === 'initial'
              ? GOYANG_RESTAURANT_SEARCH_WAVES.initial
              : GOYANG_RESTAURANT_SEARCH_WAVES.expand;
          onLoadingRef.current(
            true,
            trigger.mode === 'initial'
              ? '구글지도에서 고양시(일산구·덕양구) 주요 권역 맛집 불러오는 중...'
              : '고양시 전 권역(식사·원당·향동·장항·카페) 맛집 추가 스캔 중...'
          );

          const batchSize = 4;
          let collected: GoyangGoogleRestaurant[] = [];
          for (let i = 0; i < queries.length; i += batchSize) {
            if (cancelled) return;
            const slice = queries.slice(i, i + batchSize);
            const settled = await Promise.allSettled(
              slice.map((textQuery) =>
                placesLib.Place.searchByText({
                  textQuery,
                  fields: placeFields,
                  language: 'ko',
                  region: 'KR',
                  locationRestriction: GOYANG_BOUNDS_LITERAL,
                  maxResultCount: 20,
                  internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
                })
              )
            );

            settled.forEach((res) => {
              if (res.status === 'fulfilled' && Array.isArray(res.value?.places)) {
                res.value.places.forEach((p: GooglePlaceResult) => {
                  const mapped = convertGooglePlaceToRestaurant(p);
                  if (mapped) collected.push(mapped);
                });
              } else if (res.status === 'rejected') {
                const msg = String(res.reason || '');
                if (msg.includes('RESOURCE_EXHAUSTED') || msg.toLowerCase().includes('quota')) {
                  window.dispatchEvent(new Event('gmp-quota-exceeded'));
                }
              }
            });

            if (collected.length > 0 && !cancelled) {
              const totalCount = onSyncRef.current(collected, true);
              onLoadingRef.current(true, `구글지도 고양시 맛집 ${totalCount}곳 동기화 중...`);
              collected = [];
            }
          }

          if (!cancelled) {
            onLoadingRef.current(false, '구글지도 고양시 맛집 동기화 완료');
          }
        } else if (trigger.mode === 'custom' && trigger.query?.trim()) {
          const rawQ = trigger.query.trim();
          const textQuery =
            rawQ.includes('고양') || rawQ.includes('일산') || rawQ.includes('덕양')
              ? rawQ
              : `경기도 고양시 ${rawQ} 맛집`;
          onLoadingRef.current(true, `'${rawQ}' 구글지도 고양시 맛집 검색 중...`);

          const { places } = await placesLib.Place.searchByText({
            textQuery,
            fields: placeFields,
            language: 'ko',
            region: 'KR',
            locationRestriction: GOYANG_BOUNDS_LITERAL,
            maxResultCount: 20,
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
          });

          if (cancelled) return;
          const mapped: GoyangGoogleRestaurant[] = ((places || []) as GooglePlaceResult[])
            .map((p: GooglePlaceResult) => convertGooglePlaceToRestaurant(p))
            .filter((item: GoyangGoogleRestaurant | null): item is GoyangGoogleRestaurant => item !== null);
          const totalCount = onSyncRef.current(mapped, true);
          onLoadingRef.current(false, `검색 결과 ${mapped.length}곳 추가됨 (누적 ${totalCount}곳)`);
        } else if (trigger.mode === 'nearby' && trigger.center) {
          onLoadingRef.current(true, '현재 위치 반경 2.5km 이내 구글지도 맛집 스캔 중...');
          const { places } = await placesLib.Place.searchNearby({
            fields: placeFields,
            locationRestriction: {
              center: trigger.center,
              radius: 2500,
            },
            includedPrimaryTypes: ['restaurant', 'cafe', 'bakery', 'meal_takeaway'],
            maxResultCount: 20,
            language: 'ko',
            region: 'KR',
            internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
          });

          if (cancelled) return;
          const mapped: GoyangGoogleRestaurant[] = ((places || []) as GooglePlaceResult[])
            .map((p: GooglePlaceResult) => convertGooglePlaceToRestaurant(p))
            .filter((item: GoyangGoogleRestaurant | null): item is GoyangGoogleRestaurant => item !== null);
          const totalCount = onSyncRef.current(mapped, true);
          onLoadingRef.current(false, `반경 내 ${mapped.length}곳 발견 (누적 ${totalCount}곳)`);
        }
      } catch (err: any) {
        if (cancelled) return;
        const msg = String(err?.message || err || '');
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.toLowerCase().includes('quota')) {
          window.dispatchEvent(new Event('gmp-quota-exceeded'));
        }
        onErrorRef.current('구글지도 Places API 호출 중 일시적 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
        onLoadingRef.current(false, '');
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [placesLib, trigger]);

  return null;
}

// Night Mode Styles
const NIGHT_MAP_STYLES = [
  { elementType: 'geometry', stylers: [{ color: '#090d16' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#090d16' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#38bdf8' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#0ea5e9' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#062828' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#0f172a' }] },
  { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#e2e8f0' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#1e3a5f' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#0c1b30' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#031b2f' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#38bdf8' }] },
];

type WeatherCondition = 'clear' | 'cloudy' | 'rain' | 'snow';
type WeatherIntensity = 'light' | 'moderate' | 'heavy';

interface LiveWeatherState {
  provider: string;
  openWeatherMapActive?: boolean;
  fallbackUsed?: boolean;
  cityName?: string;
  latitude: number;
  longitude: number;
  observedAt: string;
  fetchedAt: string;
  temperatureC: number;
  apparentTemperatureC: number;
  humidityPct: number;
  cloudCoverPct: number;
  precipitationMm: number;
  snowfallCm: number;
  windSpeedKmh: number;
  visibilityM?: number;
  weatherCode: number;
  condition: WeatherCondition;
  intensity?: WeatherIntensity;
  hasThunder?: boolean;
  conditionLabel: string;
  detailLabel: string;
  isDay: boolean;
  recommendedVision: 'day' | 'night';
  cached?: boolean;
  stale?: boolean;
}

const RAIN_DROPS = Array.from({ length: 72 }, (_, i) => ({
  id: i,
  leftPct: ((i * 23 + 5) % 98) + 1,
  delaySec: Number((((i * 17) % 14) * 0.09).toFixed(2)),
  durationSec: Number((0.52 + ((i * 7) % 6) * 0.08).toFixed(2)),
  heightPx: 20 + ((i * 11) % 24),
  driftPx: -42 - ((i * 13) % 36),
  opacity: i % 3 === 0 ? 0.9 : i % 3 === 1 ? 0.65 : 0.45,
}));

const SNOW_FLAKES = Array.from({ length: 64 }, (_, i) => ({
  id: i,
  leftPct: ((i * 29 + 3) % 97) + 1,
  delaySec: Number((((i * 13) % 16) * 0.24).toFixed(2)),
  durationSec: Number((3.6 + ((i * 9) % 7) * 0.48).toFixed(2)),
  sizePx: 3.5 + (i % 5) * 1.4,
  swayA: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 6),
  swayB: (i % 2 === 0 ? -1 : 1) * (12 + (i % 5) * 5),
  swayC: (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 4),
  blurPx: i % 4 === 0 ? 1 : 0,
}));

let sharedDriveAudioCtx: AudioContext | null = null;

function getDriveAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedDriveAudioCtx || sharedDriveAudioCtx.state === 'closed') {
    sharedDriveAudioCtx = new AudioCtx();
  }
  return sharedDriveAudioCtx;
}

// Web Audio sound synthesizer for throttle & brake
function playThrottleSound(speed: number) {
  try {
    const ctx = getDriveAudioContext();
    if (!ctx) return;

    const trigger = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const freqMap: Record<number, number> = { 0: 60, 30: 110, 50: 170, 100: 260 };
      const baseFreq = freqMap[speed] || 120;

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.35, ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.42);
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  } catch {
    // Ignore audio errors
  }
}

function playBrakeSound() {
  try {
    const ctx = getDriveAudioContext();
    if (!ctx) return;

    const trigger = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.07, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  } catch {
    // Ignore audio
  }
}

export const GoyangDrive: React.FC<GoyangDriveProps> = ({
  onSuccessNotice,
  onGoToGarage,
  initialDestination,
  onClearInitialDestination,
  initialIntercityRouteId,
  onClearInitialIntercityRoute,
  onOpenIntercityBusModal,
  onOpenShamanFortune,
}) => {
  const {
    currentUser,
    isDeveloper,
    ownedCars,
    driveCar,
    theme,
    toggleTheme,
    borderTaxKRW,
    payBorderTax,
    payTerritoryToll,
    uberQuestEnabled,
    toggleUberQuestEnabled,
    uberQuests,
    completeUberQuest,
    uberEatsEnabled,
    toggleUberEatsEnabled,
    uberEatsQuests,
    uberEatsCompletedCount,
    uberEatsTotalEarnedKRW,
    goyangGoogleRestaurants,
    syncGoyangGoogleRestaurants,
    refreshUberEatsQuests,
    createUberEatsQuestForRestaurant,
    completeUberEatsQuest,
    updateUserJob,
    deliveryQuestEnabled,
    toggleDeliveryQuestEnabled,
    deliveryQuests,
    completeDeliveryQuest,
    mcdonalds,
    houses,
    registerHouse,
    getEffectiveHousePrice,
    currentFuelLiters,
    fuelCapacityLiters,
    consumeFuel,
    refuel,
    currentBatteryKWh,
    batteryCapacityKWh,
    rechargeEV,
    consumeBattery,
    evStations,
    burgerKings,
    starbucksStores,
    daisoStores,
    orderDriveThruMenu,
    spendLeisureTime,
    buddhistLifestyle,
    completeTemplePilgrimage,
    triggerCarFault,
    repairCar,
    towCarToRepairShop,
    intercityBusRoutes,
    completeIntercityBusTrip,
  } = useSimulationStore();

  const apiKey = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY || '';

  // 1. Timezone UTC+9 (Korea/Japan) & Real-Time Weather Auto Day/Night States
  const [currentKstTime, setCurrentKstTime] = useState<string>('');
  const [isKstDay, setIsKstDay] = useState<boolean>(true);
  const [weatherData, setWeatherData] = useState<LiveWeatherState | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [lightingControlMode, setLightingControlMode] = useState<'weather_auto' | 'manual_day' | 'manual_night'>('weather_auto');
  const [weatherOverrideCondition, setWeatherOverrideCondition] = useState<WeatherCondition | null>(null);
  const [weatherRefreshNonce, setWeatherRefreshNonce] = useState<number>(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      const hourNum = parseInt(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Seoul',
          hour: 'numeric',
          hour12: false,
        }).format(now),
        10
      );

      setCurrentKstTime(timeStr);
      setIsKstDay(hourNum >= 6 && hourNum < 18);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Origin & Destination Locations
  const [originQuery, setOriginQuery] = useState<string>('킨텍스');
  const [destQuery, setDestQuery] = useState<string>('서울 강남역');
  const [originActiveLoc, setOriginActiveLoc] = useState<GoyangLocationPoint>(() => resolveLocationCoordinates('킨텍스'));
  const [destActiveLoc, setDestActiveLoc] = useState<GoyangLocationPoint>(() => resolveLocationCoordinates('서울 강남역'));

  const [originSuggestionsOpen, setOriginSuggestionsOpen] = useState(false);
  const [destSuggestionsOpen, setDestSuggestionsOpen] = useState(false);

  // Direct map click point
  const [clickedPendingPoint, setClickedPendingPoint] = useState<GoyangLocationPoint | null>(null);
  const [clickSelectionMode, setClickSelectionMode] = useState<'none' | 'origin' | 'dest' | 'reroute'>('none');

  // Developer Register House Modal
  const [devHouseRegisterModal, setDevHouseRegisterModal] = useState<{
    open: boolean;
    lat: number;
    lng: number;
    district: '일산구' | '덕양구';
    defaultAddress: string;
  } | null>(null);
  const [houseFormName, setHouseFormName] = useState('');
  const [houseFormType, setHouseFormType] = useState<HouseProperty['houseType']>('아파트');
  const [houseFormPriceM, setHouseFormPriceM] = useState(650); // in millions
  const [houseFormPyeong, setHouseFormPyeong] = useState(34);
  const [houseFormDesc, setHouseFormDesc] = useState('');

  // Selected House View Modal
  const [selectedHouseView, setSelectedHouseView] = useState<HouseProperty | null>(null);

  // Selected Gas Station View Modal & Refuel Modal
  const [selectedGasStation, setSelectedGasStation] = useState<GasStation | null>(null);
  const [selectedEVStation, setSelectedEVStation] = useState<EVChargingStation | null>(null);
  const [selectedRepairShop, setSelectedRepairShop] = useState<RepairShop | null>(null);
  const [selectedBurgerKing, setSelectedBurgerKing] = useState<BurgerKingStore | null>(null);
  const [selectedStarbucks, setSelectedStarbucks] = useState<StarbucksStore | null>(null);
  const [selectedDaiso, setSelectedDaiso] = useState<DaisoStore | null>(null);
  const [selectedCinemaOpen, setSelectedCinemaOpen] = useState<boolean>(false);
  const [selectedTemple, setSelectedTemple] = useState<NationalBuddhistTemple | null>(null);
  const [selectedShamanHouse, setSelectedShamanHouse] = useState<ShamanHouseInfo | null>(null);
  const [templeSanctuaryModal, setTempleSanctuaryModal] = useState<{
    temple: NationalBuddhistTemple;
    arrivedByDrive: boolean;
  } | null>(null);
  const [templeRitual, setTempleRitual] = useState<TemplePrayerRitualType>('삼배_예불');
  const [templeWishText, setTempleWishText] = useState<string>('가족 건강과 무사고 안전운전 발원');
  const [templeOfferingKRW, setTempleOfferingKRW] = useState<number>(0);
  const [templePrayerResult, setTemplePrayerResult] = useState<{
    message: string;
    meritEarned: number;
    totalMerit: number;
  } | null>(null);
  const [storeMenuCategory, setStoreMenuCategory] = useState<string>('전체');
  const [refuelModalOpen, setRefuelModalOpen] = useState(false);
  const [repairModalOpen, setRepairModalOpen] = useState(false);
  const [selectedVisitRepairShopId, setSelectedVisitRepairShopId] = useState<string>(
    BALHAE_REPAIR_SHOPS[0].id
  );
  const [repairFeedback, setRepairFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [breakdownAlertModal, setBreakdownAlertModal] = useState<CarFaultInfo | null>(null);
  const [demoConditionPercent, setDemoConditionPercent] = useState<number>(100);
  const [demoActiveFault, setDemoActiveFault] = useState<CarFaultInfo | null>(null);
  const [dismissedFaultWarning, setDismissedFaultWarning] = useState<boolean>(false);
  const [fuelingTab, setFuelingTab] = useState<'gas' | 'ev'>('gas');
  const [selectedVisitGasStationId, setSelectedVisitGasStationId] = useState<string>(BALHAE_GAS_STATIONS[0].id);
  const [selectedVisitEvStationId, setSelectedVisitEvStationId] = useState<string>(evStations[0]?.id || 'ev-kintex');
  const [customFuelAmountL, setCustomFuelAmountL] = useState<number>(20);
  const [customEvAmountKWh, setCustomEvAmountKWh] = useState<number>(25);
  const [stationPaymentFeedback, setStationPaymentFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Low Fuel Warning Banner Dismissal
  const [dismissedLowFuelWarning, setDismissedLowFuelWarning] = useState(false);

  // Camera pan exploration state
  const [followCar, setFollowCar] = useState<boolean>(true);
  const [mapZoom, setMapZoom] = useState<number>(15);

  // Handle Initial Destination Prop from RealEstateMarket ("내 집으로 출발")
  useEffect(() => {
    if (initialDestination) {
      setActiveIntercityRouteId(null);
      const destPoint: GoyangLocationPoint = {
        lat: initialDestination.lat,
        lng: initialDestination.lng,
        displayName: initialDestination.displayName,
        shortName: initialDestination.displayName.split(' ')[0],
        roadName: '지정 주거지 진입로',
        territory: getTerritory(initialDestination.lat, initialDestination.lng),
        district: getBalhaeDistrict(initialDestination.lat, initialDestination.lng),
      };
      setDestActiveLoc(destPoint);
      setDestQuery(destPoint.shortName || destPoint.displayName);
      progressTRef.current = 0;
      setProgressT(0);
      setTripFuelUsedL(0);
      setTripBatteryUsedKWh(0);
      setIsArrived(false);
      setSpeedKmH(0);
      setIsPlaying(false);
      if (onClearInitialDestination) onClearInitialDestination();
    }
  }, [initialDestination, onClearInitialDestination]);

  // Intercity Bus 6-stop active route state
  const [activeIntercityRouteId, setActiveIntercityRouteId] = useState<string | null>(null);
  const [intercityCompleteModal, setIntercityCompleteModal] = useState<{
    show: boolean;
    routeNumber: string;
    originName: string;
    destName: string;
    fareEarned: number;
    passengers: number;
  } | null>(null);

  const activeIntercityRoute = activeIntercityRouteId
    ? intercityBusRoutes.find((r) => r.id === activeIntercityRouteId) || null
    : null;

  // Route calculation with red line (overridden by 6-stop intercity route when active)
  const baseRoute = buildNavigationRoute(originActiveLoc, destActiveLoc);
  const currentRoute = (() => {
    if (activeIntercityRoute && activeIntercityRoute.stops.length >= 2) {
      const busWaypoints: Waypoint[] = activeIntercityRoute.stops.map((stop, idx) => {
        const terr = getTerritory(stop.lat, stop.lng);
        return {
          lat: stop.lat,
          lng: stop.lng,
          name: `[${idx + 1}번 정류장${idx === 0 ? ' · 출발' : idx === activeIntercityRoute.stops.length - 1 ? ' · 종착' : ''}] ${stop.name}`,
          roadGuide: `${stop.region} · ${stop.addressOrLandmark}`,
          territory: terr,
        };
      });
      const uniqueTerrs = new Set(busWaypoints.map((w) => w.territory));
      return {
        waypoints: busWaypoints,
        totalKm: activeIntercityRoute.totalDistanceKm,
        isCrossBorder: uniqueTerrs.size > 1,
      };
    }
    return baseRoute;
  })();
  const waypoints = currentRoute.waypoints;
  const totalRouteKm = currentRoute.totalKm;
  const isCrossBorder = currentRoute.isCrossBorder;

  // 3. Vehicles
  const myCars = ownedCars.filter((c) => c.ownerId === currentUser.id);
  const [selectedCarId, setSelectedCarId] = useState<string>(myCars[0]?.id || 'DEMO_CAR');
  const [demoModel, setDemoModel] = useState<CarModel>('폭스바겐 골프');
  const [demoBmwPowertrain, setDemoBmwPowertrain] = useState<'ICE' | 'EV'>('ICE');
  const [demoLexusPowertrain, setDemoLexusPowertrain] = useState<'HEV' | 'EV'>('HEV');
  const [demoStariaPowertrain, setDemoStariaPowertrain] = useState<'ICE' | 'HEV' | 'EV'>('ICE');
  const [demoEmPowertrain, setDemoEmPowertrain] = useState<'ICE' | 'EV'>('ICE');

  useEffect(() => {
    const firstCarId = ownedCars.find((c) => c.ownerId === currentUser.id)?.id || 'DEMO_CAR';
    setSelectedCarId(firstCarId);
  }, [currentUser.id]);

  useEffect(() => {
    if (selectedCarId !== 'DEMO_CAR' && !myCars.some((c) => c.id === selectedCarId)) {
      setSelectedCarId(myCars[0]?.id || 'DEMO_CAR');
    }
  }, [myCars, selectedCarId]);

  const activeCar = myCars.find((c) => c.id === selectedCarId);
  const activeModel: CarModel = activeCar?.model || demoModel;
  const activeCarImage = getCarImage(activeModel);
  const effectiveConditionPercent = activeCar ? (activeCar.conditionPercent ?? 100) : demoConditionPercent;
  const effectiveActiveFault = activeCar ? (activeCar.activeFault ?? null) : demoActiveFault;

  // 4. Stepped Pedal & Brake System (0 -> 30 -> 50 -> 100 km/h; 100 -> 50 -> 30 -> 0 km/h)
  const [speedKmH, setSpeedKmH] = useState<0 | 30 | 50 | 100>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progressT, setProgressT] = useState<number>(0);
  const progressTRef = useRef<number>(0);
  const liveBatteryRef = useRef<number>(currentBatteryKWh);
  const liveFuelRef = useRef<number>(currentFuelLiters);
  const faultTriggeredThisTripRef = useRef<boolean>(false);
  const effectiveConditionRef = useRef<number>(effectiveConditionPercent);
  const effectiveActiveFaultRef = useRef<CarFaultInfo | null>(effectiveActiveFault);
  const [tripMeterKm, setTripMeterKm] = useState<number>(0);
  const [tripFuelUsedL, setTripFuelUsedL] = useState<number>(0);
  const [tripBatteryUsedKWh, setTripBatteryUsedKWh] = useState<number>(0);
  const [carHeading, setCarHeading] = useState<number>(0);
  const [isArrived, setIsArrived] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [fuelExhaustedAlert, setFuelExhaustedAlert] = useState<boolean>(false);

  useEffect(() => {
    liveBatteryRef.current = currentBatteryKWh;
  }, [currentBatteryKWh]);

  useEffect(() => {
    liveFuelRef.current = currentFuelLiters;
  }, [currentFuelLiters]);

  useEffect(() => {
    effectiveConditionRef.current = effectiveConditionPercent;
  }, [effectiveConditionPercent]);

  useEffect(() => {
    effectiveActiveFaultRef.current = effectiveActiveFault;
  }, [effectiveActiveFault]);

  // 5. Border Tax & Notice state
  const hasPaidBorderTaxRef = useRef<boolean>(false);
  const [borderCrossingNotice, setBorderCrossingNotice] = useState<{
    show: boolean;
    from: string;
    to: string;
    tax: number;
  } | null>(null);

  // 6. Uber Quest state
  const [activeUberQuest, setActiveUberQuest] = useState<UberQuest | null>(null);
  const [uberCompleteModal, setUberCompleteModal] = useState<{
    show: boolean;
    passengerName: string;
    fare: number;
  } | null>(null);

  // 7. McDonald's & McDelivery Quest state
  const [selectedMcDonald, setSelectedMcDonald] = useState<McDonaldStore | null>(null);
  const [activeDeliveryQuest, setActiveDeliveryQuest] = useState<DeliveryQuest | null>(null);
  const [deliveryCompleteModal, setDeliveryCompleteModal] = useState<{
    show: boolean;
    quest: DeliveryQuest;
    reward: number;
    bonus: number;
    isMotorcycle: boolean;
  } | null>(null);

  // 8. Goyang Google Maps Restaurants & Uber Eats Delivery state
  const [selectedGoogleRestaurant, setSelectedGoogleRestaurant] = useState<GoyangGoogleRestaurant | null>(null);
  const [activeUberEatsQuest, setActiveUberEatsQuest] = useState<UberEatsQuest | null>(null);
  const [uberEatsCompleteModal, setUberEatsCompleteModal] = useState<{
    show: boolean;
    quest: UberEatsQuest;
    earned: number;
    basePay: number;
    tip: number;
    jobBonus: number;
    motoBonus: number;
  } | null>(null);
  const [showGoogleRestaurantPins, setShowGoogleRestaurantPins] = useState<boolean>(true);
  const [restaurantDistrictFilter, setRestaurantDistrictFilter] = useState<'ALL' | '일산구' | '덕양구'>('ALL');
  const [restaurantSearchInput, setRestaurantSearchInput] = useState<string>('');
  const placesTriggerSeqRef = useRef<number>(1);
  const [placesSearchTrigger, setPlacesSearchTrigger] = useState<PlacesSearchTrigger>({
    id: 1,
    mode: 'initial',
  });
  const [placesLoading, setPlacesLoading] = useState<boolean>(false);
  const [placesStatusText, setPlacesStatusText] = useState<string>('');
  const [placesErrorText, setPlacesErrorText] = useState<string | null>(null);
  const [restaurantFocusCoords, setRestaurantFocusCoords] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    setStoreMenuCategory('전체');
  }, [selectedMcDonald, selectedBurgerKing, selectedStarbucks, selectedDaiso]);

  useEffect(() => {
    if (
      selectedGasStation ||
      selectedEVStation ||
      selectedRepairShop ||
      selectedMcDonald ||
      selectedBurgerKing ||
      selectedStarbucks ||
      selectedDaiso ||
      selectedCinemaOpen ||
      selectedHouseView ||
      selectedGoogleRestaurant ||
      selectedTemple
    ) {
      setSelectedShamanHouse(null);
    }
  }, [
    selectedGasStation,
    selectedEVStation,
    selectedRepairShop,
    selectedMcDonald,
    selectedBurgerKing,
    selectedStarbucks,
    selectedDaiso,
    selectedCinemaOpen,
    selectedHouseView,
    selectedGoogleRestaurant,
    selectedTemple,
  ]);

  // Handle Gas Pedal
  const handlePressGasPedal = () => {
    if (effectiveActiveFault?.requiresStop) {
      setBreakdownAlertModal(effectiveActiveFault);
      onSuccessNotice('🚨 중대 차량 고장으로 주행할 수 없습니다! 긴급 견인을 호출하거나 정비소에서 수리해 주세요.');
      return;
    }

    const activePowertrain = activeCar
      ? getVehiclePowertrain(activeModel, activeCar)
      : activeModel === 'BMW 5시리즈'
      ? demoBmwPowertrain
      : activeModel === '렉서스 ES'
      ? demoLexusPowertrain
      : activeModel === '현대 스타리아'
      ? demoStariaPowertrain
      : activeModel === 'EM오토 NO.1' || activeModel === 'EM오토 NO.0' || activeModel === 'EM오토 NO.2' || activeModel === 'EM오토 NO.3'
      ? demoEmPowertrain
      : getVehiclePowertrain(activeModel);
    if (activePowertrain === 'EV') {
      if (currentBatteryKWh <= 0.5) {
        setFuelExhaustedAlert(true);
        onSuccessNotice('⚠️ 배터리가 완전 방전되었습니다! 먼저 초고속 충전소에서 충전해 주세요.');
        return;
      }
    } else if (activePowertrain === 'PHEV') {
      if (currentFuelLiters <= 0.05 && currentBatteryKWh <= 0.5) {
        setFuelExhaustedAlert(true);
        onSuccessNotice('⚠️ 배터리와 연료가 모두 바닥났습니다! 충전소 또는 주유소에서 보충해 주세요.');
        return;
      }
    } else {
      if (currentFuelLiters <= 0.05) {
        setFuelExhaustedAlert(true);
        onSuccessNotice('⚠️ 연료가 완전 바닥났습니다! 먼저 주유소에서 주유해 주세요.');
        return;
      }
    }

    let nextSpeed: 0 | 30 | 50 | 100 = 30;
    if (speedKmH === 0) {
      nextSpeed = 30;
    } else if (speedKmH === 30) {
      nextSpeed = 50;
    } else if (speedKmH === 50) {
      if (effectiveActiveFault && !effectiveActiveFault.requiresStop) {
        nextSpeed = 50;
        onSuccessNotice(
          `⚠️ [${effectiveActiveFault.title}] 점검 경고등 점등 상태! 안전을 위해 최고 50km/h로 속도가 제한됩니다.`
        );
      } else {
        nextSpeed = 100;
      }
    } else {
      nextSpeed = effectiveActiveFault && !effectiveActiveFault.requiresStop ? 50 : 100;
    }

    setSpeedKmH(nextSpeed);
    setIsPlaying(true);
    if (soundEnabled) playThrottleSound(nextSpeed);
  };

  // Handle Brake Pedal
  const handlePressBrakePedal = () => {
    let nextSpeed: 0 | 30 | 50 | 100 = 0;
    if (speedKmH === 100) {
      nextSpeed = 50;
    } else if (speedKmH === 50) {
      nextSpeed = 30;
    } else if (speedKmH === 30) {
      nextSpeed = 0;
    } else {
      nextSpeed = 0;
    }

    setSpeedKmH(nextSpeed);
    if (soundEnabled) playBrakeSound();
    if (nextSpeed === 0) {
      setIsPlaying(false);
    }
  };

  // Reset route
  const handleResetRoute = () => {
    progressTRef.current = 0;
    setProgressT(0);
    setTripFuelUsedL(0);
    setTripBatteryUsedKWh(0);
    setIsArrived(false);
    setSpeedKmH(0);
    setIsPlaying(false);
    setFollowCar(true);
    hasPaidBorderTaxRef.current = false;
    faultTriggeredThisTripRef.current = false;
    onSuccessNotice('🔄 내비게이션 주행 경로가 초기화되었습니다.');
  };

  // Reroute mid-drive directly from current vehicle coordinates (currentLat, currentLng)
  const rerouteFromCurrentPosition = (
    newDest: GoyangLocationPoint,
    options?: {
      autoStartIfStopped?: boolean;
      forcedSpeedKmH?: 30 | 50 | 100;
      customNotice?: string;
      dismissLowFuel?: boolean;
    }
  ) => {
    const liveTerritory = getTerritory(currentLat, currentLng);
    const liveDistrict = getBalhaeDistrict(currentLat, currentLng);
    const nearestHere = findNearestLandmark(currentLat, currentLng);
    const isNearLandmark =
      nearestHere && calcCoordDistanceKm(currentLat, currentLng, nearestHere.lat, nearestHere.lng) < 0.35;

    const currentOriginPoint: GoyangLocationPoint = {
      lat: currentLat,
      lng: currentLng,
      displayName: isNearLandmark
        ? `${nearestHere.shortName} 인근 차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})`
        : `차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})`,
      shortName: isNearLandmark
        ? `${nearestHere.shortName} 현위치`
        : `현위치 (${currentLat.toFixed(3)}, ${currentLng.toFixed(3)})`,
      roadName: nearestHere
        ? `${nearestHere.roadName} 인근`
        : liveTerritory === '발해제국'
        ? `${liveDistrict} 주행 도로`
        : '대한민국 간선도로',
      territory: liveTerritory,
      district: liveDistrict,
    };

    const dL = (newDest.lat - currentLat) * 111;
    const dN = (newDest.lng - currentLng) * 88;
    if (Math.hypot(dL, dN) > 0.0001) {
      let deg = (Math.atan2(dN, dL) * 180) / Math.PI;
      if (deg < 0) deg += 360;
      setCarHeading(deg);
    }

    setActiveIntercityRouteId(null);
    setOriginActiveLoc(currentOriginPoint);
    setOriginQuery(currentOriginPoint.shortName || currentOriginPoint.displayName);
    setDestActiveLoc(newDest);
    setDestQuery(newDest.shortName || newDest.displayName);

    progressTRef.current = 0;
    setProgressT(0);
    setIsArrived(false);
    setFollowCar(true);
    hasPaidBorderTaxRef.current = false;
    faultTriggeredThisTripRef.current = false;
    if (options?.dismissLowFuel) {
      setDismissedLowFuelWarning(true);
    }

    const hasStopFault = Boolean(effectiveActiveFault && effectiveActiveFault.requiresStop);
    const hasFuel =
      activePowertrain === 'EV'
        ? currentBatteryKWh > 0.5
        : activePowertrain === 'PHEV'
        ? currentFuelLiters > 0.05 || currentBatteryKWh > 0.5
        : currentFuelLiters > 0.05;

    const wasMoving = isPlaying && speedKmH > 0;
    if (wasMoving && !hasStopFault && hasFuel) {
      const targetSpeed =
        effectiveActiveFault && !effectiveActiveFault.requiresStop && speedKmH > 50 ? 50 : speedKmH;
      setSpeedKmH(targetSpeed);
      setIsPlaying(true);
      if (soundEnabled) playThrottleSound(targetSpeed);
    } else if (options?.autoStartIfStopped && !hasStopFault && hasFuel) {
      const startSpeed =
        effectiveActiveFault && !effectiveActiveFault.requiresStop
          ? Math.min(50, options.forcedSpeedKmH || 30) as 30 | 50
          : options?.forcedSpeedKmH || 30;
      setSpeedKmH(startSpeed);
      setIsPlaying(true);
      if (soundEnabled) playThrottleSound(startSpeed);
    } else {
      setSpeedKmH(0);
      setIsPlaying(false);
    }

    onSuccessNotice(
      options?.customNotice ||
        `↪️ 차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})에서 [${newDest.displayName}] 방면으로 경로를 변경했습니다!`
    );
  };

  // Helper to apply a new destination: preserves live coordinates when mid-route/arrived
  const applyNewDestination = (
    newDest: GoyangLocationPoint,
    options?: {
      autoStartIfStopped?: boolean;
      forcedSpeedKmH?: 30 | 50 | 100;
      customNotice?: string;
      dismissLowFuel?: boolean;
    }
  ) => {
    if (isPlaying || progressT > 0) {
      rerouteFromCurrentPosition(newDest, options);
      return;
    }
    setActiveIntercityRouteId(null);
    setDestActiveLoc(newDest);
    setDestQuery(newDest.shortName || newDest.displayName);
    if (options?.dismissLowFuel) {
      setDismissedLowFuelWarning(true);
    }
    if (options?.autoStartIfStopped) {
      const hasStopFault = Boolean(effectiveActiveFault && effectiveActiveFault.requiresStop);
      const hasFuel =
        activePowertrain === 'EV'
          ? currentBatteryKWh > 0.5
          : activePowertrain === 'PHEV'
          ? currentFuelLiters > 0.05 || currentBatteryKWh > 0.5
          : currentFuelLiters > 0.05;
      progressTRef.current = 0;
      setProgressT(0);
      setTripFuelUsedL(0);
      setTripBatteryUsedKWh(0);
      setIsArrived(false);
      setFollowCar(true);
      hasPaidBorderTaxRef.current = false;
      faultTriggeredThisTripRef.current = false;
      if (!hasStopFault && hasFuel) {
        const startSpeed = options.forcedSpeedKmH || 30;
        setSpeedKmH(startSpeed);
        setIsPlaying(true);
        if (soundEnabled) playThrottleSound(startSpeed);
      } else {
        setSpeedKmH(0);
        setIsPlaying(false);
      }
    } else {
      handleResetRoute();
    }
    if (options?.customNotice) {
      onSuccessNotice(options.customNotice);
    }
  };

  // U-Turn / Return Car (branches from live position when mid-route)
  const handleUturnReturn = () => {
    if (progressT > 0.02 || isPlaying) {
      const targetBack = originActiveLoc;
      rerouteFromCurrentPosition(targetBack, {
        customNotice: `🔄 현재 차량 좌표에서 [${targetBack.displayName}] 방면으로 유턴하여 되돌아갑니다.`,
      });
      return;
    }
    setActiveIntercityRouteId(null);
    const tempOrigin = originActiveLoc;
    const tempOriginQuery = originQuery;
    setOriginActiveLoc(destActiveLoc);
    setOriginQuery(destQuery);
    setDestActiveLoc(tempOrigin);
    setDestQuery(tempOriginQuery);
    setCarHeading((prev) => (prev + 180) % 360);
    handleResetRoute();
    onSuccessNotice(`🔄 자동차 유턴/회차 완료! [${tempOrigin.displayName}] 방면으로 되돌아갑니다.`);
  };

  // Navigate to Nearest Gas Station
  const handleRouteToNearestGasStation = () => {
    const nearest = findNearestGasStation(currentLat, currentLng);
    const stationLoc: GoyangLocationPoint = {
      lat: nearest.lat,
      lng: nearest.lng,
      displayName: `${nearest.name} (${nearest.district})`,
      shortName: nearest.name.split(' ')[0],
      roadName: nearest.roadName,
      territory: nearest.district === '대한민국' ? '대한민국' : '발해제국',
      district: nearest.district,
    };
    applyNewDestination(stationLoc, {
      dismissLowFuel: true,
      customNotice: `⛽ 차량 현위치에서 가장 가까운 [${nearest.name}] (으)로 경로가 설정되었습니다!`,
    });
  };

  // Navigate to Nearest EV Charging Station
  const handleRouteToNearestEVStation = () => {
    let nearest = evStations[0];
    let minDist = 999999;
    for (const ev of evStations) {
      const d = Math.hypot(ev.lat - currentLat, ev.lng - currentLng);
      if (d < minDist) {
        minDist = d;
        nearest = ev;
      }
    }
    const evLoc: GoyangLocationPoint = {
      lat: nearest.lat,
      lng: nearest.lng,
      displayName: `${nearest.name} (${nearest.district})`,
      shortName: nearest.name.split(' ')[0],
      roadName: nearest.roadName || nearest.address,
      territory: '발해제국',
      district: nearest.district,
    };
    applyNewDestination(evLoc, {
      dismissLowFuel: true,
      customNotice: `⚡ 차량 현위치에서 가장 가까운 [${nearest.name}] 초고속 전기차 충전소로 경로가 설정되었습니다!`,
    });
  };

  // Navigate to Nearest Repair Shop (정비소 가기 내비게이션)
  const handleRouteToNearestRepairShop = (forcedShop?: RepairShop) => {
    let targetShop = forcedShop || BALHAE_REPAIR_SHOPS[0];
    if (!forcedShop) {
      let minDist = 999999;
      for (const rs of BALHAE_REPAIR_SHOPS) {
        const d = Math.hypot(rs.lat - currentLat, rs.lng - currentLng);
        if (d < minDist) {
          minDist = d;
          targetShop = rs;
        }
      }
    }
    const shopLoc: GoyangLocationPoint = {
      lat: targetShop.lat,
      lng: targetShop.lng,
      displayName: `${targetShop.name} (${targetShop.district})`,
      shortName: targetShop.name.split(' ')[0],
      roadName: targetShop.roadName,
      territory: targetShop.district === '대한민국' ? '대한민국' : '발해제국',
      district: targetShop.district,
    };
    setSelectedRepairShop(null);
    applyNewDestination(shopLoc, {
      customNotice: `🔧 차량 현위치에서 [${targetShop.name}] 정비소로 내비게이션 길안내가 설정되었습니다!`,
    });
  };

  // Navigate to a National Certified Buddhist Temple & Start Driving to Pray
  const handleRouteToTemple = (temple: NationalBuddhistTemple, autoDrive = true) => {
    setActiveUberQuest(null);
    setActiveDeliveryQuest(null);
    setActiveUberEatsQuest(null);
    setActiveIntercityRouteId(null);
    setSelectedTemple(null);
    setTemplePrayerResult(null);

    const alreadyAtTemple =
      Math.abs(currentLat - temple.lat) < 0.0012 &&
      Math.abs(currentLng - temple.lng) < 0.0012;

    if (alreadyAtTemple) {
      if (buddhistLifestyle.soundAlertEnabled) {
        playBuddhistBellSound(false);
      }
      setTempleSanctuaryModal({ temple, arrivedByDrive: true });
      onSuccessNotice(`☸️ 이미 [${temple.shortName}] 도량에 도착해 있습니다. 법당에서 기도를 올려 주세요!`);
      return;
    }

    const templePoint: GoyangLocationPoint = {
      lat: temple.lat,
      lng: temple.lng,
      displayName: temple.name,
      shortName: temple.shortName,
      roadName: temple.address,
      territory: '발해제국',
      district: temple.district,
    };

    applyNewDestination(templePoint, {
      autoStartIfStopped: autoDrive,
      forcedSpeedKmH: 50,
      customNotice: autoDrive
        ? `☸️ [${temple.designationNumber}] ${temple.shortName}으로 출발합니다! 도착 시 대웅전 기도실이 자동으로 열립니다.`
        : `☸️ 목적지가 [${temple.shortName}]로 설정되었습니다! 주행을 시작해 찾아가세요.`,
    });
  };

  const getDefaultFortuneTabForHouse = (house: ShamanHouseInfo): 'shaman' | 'saju' | 'tarot' => {
    if (house.badge.includes('타로')) return 'tarot';
    if (house.badge.includes('사주')) return 'saju';
    return 'shaman';
  };

  // Navigate to a Registered Shaman House & Open In-Person Saju/Tarot Consultation
  const handleRouteToShamanHouse = (house: ShamanHouseInfo, autoDrive = true) => {
    setActiveUberQuest(null);
    setActiveDeliveryQuest(null);
    setActiveUberEatsQuest(null);
    setActiveIntercityRouteId(null);
    setSelectedShamanHouse(null);

    const alreadyAtHouse =
      Math.abs(currentLat - house.lat) < 0.0012 &&
      Math.abs(currentLng - house.lng) < 0.0012;

    if (alreadyAtHouse) {
      playShamanBellSound();
      onSuccessNotice(`🔮 [${house.name}] 현장에 도착해 있습니다! 대면 사주·타로 신당을 엽니다.`);
      onOpenShamanFortune?.({
        houseId: house.id,
        tab: getDefaultFortuneTabForHouse(house),
        onsite: true,
      });
      return;
    }

    const housePoint: GoyangLocationPoint = {
      lat: house.lat,
      lng: house.lng,
      displayName: house.name,
      shortName: house.name.split(' (')[0],
      roadName: house.address,
      territory: '발해제국',
      district: house.district,
    };

    applyNewDestination(housePoint, {
      autoStartIfStopped: autoDrive,
      forcedSpeedKmH: 50,
      customNotice: autoDrive
        ? `🔮 [${house.name}]으로 출발합니다! 도착 시 현장 사주·타로 상담실이 자동으로 열립니다.`
        : `🔮 목적지가 [${house.name}]로 설정되었습니다! 주행해서 찾아가세요.`,
    });
  };

  // Start Intercity Direct Bus Route (6 Stops)
  const handleStartIntercityRoute = (route: IntercityBusRoute) => {
    const stops = route.stops;
    if (!stops || stops.length < 2) return;
    const first = stops[0];
    const last = stops[stops.length - 1];

    setActiveUberQuest(null);
    setActiveDeliveryQuest(null);
    setActiveUberEatsQuest(null);
    setActiveIntercityRouteId(route.id);

    const originPt: GoyangLocationPoint = {
      lat: first.lat,
      lng: first.lng,
      displayName: `${first.name} (${first.region})`,
      shortName: first.name,
      roadName: first.addressOrLandmark,
      territory: getTerritory(first.lat, first.lng),
      district: getBalhaeDistrict(first.lat, first.lng),
    };
    const destPt: GoyangLocationPoint = {
      lat: last.lat,
      lng: last.lng,
      displayName: `${last.name} (${last.region})`,
      shortName: last.name,
      roadName: last.addressOrLandmark,
      territory: getTerritory(last.lat, last.lng),
      district: getBalhaeDistrict(last.lat, last.lng),
    };

    setOriginActiveLoc(originPt);
    setOriginQuery(first.name);
    setDestActiveLoc(destPt);
    setDestQuery(last.name);

    // Auto-select owned intercity bus or switch demo vehicle to intercity bus
    const assignedOwned =
      (route.assignedBusId ? myCars.find((c) => c.id === route.assignedBusId) : null) ||
      myCars.find(
        (c) =>
          c.isIntercityBus ||
          c.model === '현대 유니버스' ||
          c.model === '스카니아 투어링' ||
          c.model === '볼보 9700' ||
          c.model === '만 라이온스 코치'
      );
    if (assignedOwned) {
      setSelectedCarId(assignedOwned.id);
    } else {
      setSelectedCarId('DEMO_CAR');
      setDemoModel(
        route.assignedBusModel === '스카니아 투어링'
          ? '스카니아 투어링'
          : route.assignedBusModel === '볼보 9700'
          ? '볼보 9700'
          : route.assignedBusModel === '만 라이온스 코치'
          ? '만 라이온스 코치'
          : '현대 유니버스'
      );
    }

    progressTRef.current = 0;
    setProgressT(0);
    setTripFuelUsedL(0);
    setTripBatteryUsedKWh(0);
    setIsArrived(false);
    setSpeedKmH(0);
    setIsPlaying(false);
    setFollowCar(true);
    setMapZoom(10);
    hasPaidBorderTaxRef.current = false;
    faultTriggeredThisTripRef.current = false;
    onSuccessNotice(
      `🚌 [${route.routeNumber}번 시외직통] ${first.name} ➔ ${last.name} (6개 정류장) 노선이 설정되었습니다! 가속 페달을 밟아 운행을 시작하세요.`
    );
  };

  useEffect(() => {
    if (initialIntercityRouteId) {
      const target = intercityBusRoutes.find((r) => r.id === initialIntercityRouteId);
      if (target) {
        handleStartIntercityRoute(target);
      }
      if (onClearInitialIntercityRoute) onClearInitialIntercityRoute();
    }
  }, [initialIntercityRouteId, intercityBusRoutes, onClearInitialIntercityRoute]);

  // Accept Uber Quest
  const handleAcceptUberQuest = (quest: UberQuest) => {
    setActiveIntercityRouteId(null);
    setActiveUberQuest(quest);
    setActiveDeliveryQuest(null);
    setActiveUberEatsQuest(null);
    const pickupLoc = resolveLocationCoordinates(quest.originName);
    const dropoffLoc = resolveLocationCoordinates(quest.destName);
    setOriginActiveLoc(pickupLoc);
    setOriginQuery(pickupLoc.shortName || pickupLoc.displayName);
    setDestActiveLoc(dropoffLoc);
    setDestQuery(dropoffLoc.shortName || dropoffLoc.displayName);
    handleResetRoute();
    onSuccessNotice(`🚕 [${quest.passengerName}] 손님 호출 수락 완료! 픽업지로 출발하세요!`);
  };

  // Accept Restaurant / Cafe / Daiso Delivery Quest
  const handleAcceptDeliveryQuest = (quest: DeliveryQuest) => {
    setActiveIntercityRouteId(null);
    setActiveDeliveryQuest(quest);
    setActiveUberQuest(null);
    setActiveUberEatsQuest(null);
    const isStarbucks = quest.storeName.includes('스타벅스');
    const isBurgerKing = quest.storeName.includes('버거킹');
    const isDaiso = quest.storeName.includes('다이소');
    const brandRoadName = isDaiso
      ? '다이소 물류·생활용품 픽업존'
      : isStarbucks
      ? '스타벅스 드라이브스루/픽업존'
      : isBurgerKing
      ? '버거킹 진입로'
      : '맥도날드 진입로';
    const storeLoc: GoyangLocationPoint = {
      lat: quest.storeLat,
      lng: quest.storeLng,
      displayName: quest.storeName,
      shortName: quest.storeName.replace(/^(맥도날드|버거킹|스타벅스|다이소)\s+/, ''),
      roadName: brandRoadName,
      territory: getTerritory(quest.storeLat, quest.storeLng),
      district: getBalhaeDistrict(quest.storeLat, quest.storeLng),
    };
    const dropoffLoc: GoyangLocationPoint = {
      lat: quest.destinationLat,
      lng: quest.destinationLng,
      displayName: `${quest.destinationName} (${quest.destinationAddress})`,
      shortName: quest.destinationName,
      roadName: quest.destinationAddress,
      territory: getTerritory(quest.destinationLat, quest.destinationLng),
      district: getBalhaeDistrict(quest.destinationLat, quest.destinationLng),
    };
    setOriginActiveLoc(storeLoc);
    setOriginQuery(storeLoc.shortName || storeLoc.displayName);
    setDestActiveLoc(dropoffLoc);
    setDestQuery(dropoffLoc.shortName || dropoffLoc.displayName);
    handleResetRoute();
    onSuccessNotice(
      `${isDaiso ? '🛍️' : isStarbucks ? '☕' : '🍔'} [${quest.orderNumber}] ${quest.storeName} 배달 수락! 매장에서 물품/음식을 픽업하여 배송지로 출발하세요!`
    );
  };

  // Accept Uber Eats Restaurant Delivery Quest
  const handleAcceptUberEatsQuest = (quest: UberEatsQuest) => {
    setActiveIntercityRouteId(null);
    setActiveUberEatsQuest(quest);
    setActiveUberQuest(null);
    setActiveDeliveryQuest(null);
    const pickupLoc: GoyangLocationPoint = {
      lat: quest.restaurantLat,
      lng: quest.restaurantLng,
      displayName: `${quest.restaurantName} (우버잇츠 픽업)`,
      shortName: quest.restaurantName,
      roadName: `${quest.restaurantDistrict} ${quest.restaurantCategory}`,
      territory: '발해제국',
      district: quest.restaurantDistrict,
    };
    const dropoffLoc: GoyangLocationPoint = {
      lat: quest.destinationLat,
      lng: quest.destinationLng,
      displayName: `${quest.destinationName} (${quest.destinationAddress})`,
      shortName: quest.destinationName,
      roadName: quest.destinationAddress,
      territory: '발해제국',
      district: getBalhaeDistrict(quest.destinationLat, quest.destinationLng),
    };
    setOriginActiveLoc(pickupLoc);
    setOriginQuery(pickupLoc.shortName || pickupLoc.displayName);
    setDestActiveLoc(dropoffLoc);
    setDestQuery(dropoffLoc.shortName || dropoffLoc.displayName);
    setFollowCar(true);
    handleResetRoute();
    onSuccessNotice(
      `🥡 [우버잇츠 ${quest.orderCode}] ${quest.restaurantName} ➔ ${quest.destinationName} 배달 수락! 액셀 페달을 밟아 배달 수익을 벌어보세요!`
    );
  };

  const handleOrderUberEatsFromRestaurant = (restaurant: GoyangGoogleRestaurant) => {
    const newQuest = createUberEatsQuestForRestaurant(restaurant);
    setSelectedGoogleRestaurant(null);
    handleAcceptUberEatsQuest(newQuest);
  };

  // Direct Map Click Handler
  const handleMapClick = (e: any) => {
    if (!e.detail?.latLng) return;
    const clickedLat = e.detail.latLng.lat;
    const clickedLng = e.detail.latLng.lng;
    const territory = getTerritory(clickedLat, clickedLng);

    if (territory === '해외') {
      onSuccessNotice('주행 및 주거지 등록은 대발해제국(고양시)과 대한민국 영토 내에서만 가능합니다.');
      return;
    }

    const district = getBalhaeDistrict(clickedLat, clickedLng);
    const nearest = findNearestLandmark(clickedLat, clickedLng);
    const point: GoyangLocationPoint = {
      lat: clickedLat,
      lng: clickedLng,
      displayName: nearest ? nearest.name : `${territory === '발해제국' ? `👑 발해제국 ${district}` : '🇰🇷 대한민국'} 지점 (${clickedLat.toFixed(4)}, ${clickedLng.toFixed(4)})`,
      shortName: nearest ? nearest.shortName : `${territory} 지점`,
      roadName: nearest ? nearest.roadName : (territory === '발해제국' ? '고양대로 연계망' : '대한민국 간선도로'),
      territory,
      district,
    };

    if (clickSelectionMode === 'origin') {
      setActiveIntercityRouteId(null);
      setOriginActiveLoc(point);
      setOriginQuery(point.shortName || point.displayName);
      setClickSelectionMode('none');
      handleResetRoute();
      onSuccessNotice(`🚩 출발지가 [${point.displayName}]로 지정되었습니다!`);
    } else if (clickSelectionMode === 'dest') {
      setClickSelectionMode('none');
      applyNewDestination(point, {
        customNotice:
          isPlaying || progressT > 0
            ? `↪️ 차량 현위치에서 [${point.displayName}] 방면으로 경로가 전환되었습니다!`
            : `🏁 목적지가 [${point.displayName}]로 지정되었습니다!`,
      });
    } else if (clickSelectionMode === 'reroute') {
      setClickSelectionMode('none');
      rerouteFromCurrentPosition(point, {
        autoStartIfStopped: true,
        customNotice: `↪️ 경로 틀기 완료! 차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)}) ➔ [${point.displayName}] 방면으로 주행합니다!`,
      });
    } else {
      setClickedPendingPoint(point);
    }
  };

  // Open Developer House Registration from Map Click
  const handleOpenDevHouseModal = (point: GoyangLocationPoint) => {
    const rawDistrict = point.district || getBalhaeDistrict(point.lat, point.lng);
    const district: '일산구' | '덕양구' = rawDistrict === '덕양구' ? '덕양구' : '일산구';
    setDevHouseRegisterModal({
      open: true,
      lat: point.lat,
      lng: point.lng,
      district,
      defaultAddress: `대발해제국 ${district} ${point.roadName} 일원`,
    });
    setHouseFormName(`발해 ${district} 신규 주거단지`);
    setHouseFormPriceM(district === '일산구' ? 780 : 640);
    setHouseFormPyeong(34);
    setHouseFormDesc(`${district} 핵심 입지에 위치한 대발해제국 신축 명품 주거지`);
    setClickedPendingPoint(null);
  };

  // Submit Developer House Registration
  const handleSubmitDevHouse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devHouseRegisterModal) return;

    const basePrice = Math.round(houseFormPriceM * 1000000);

    registerHouse({
      name: houseFormName.trim() || '발해제국 신규 주택',
      district: devHouseRegisterModal.district,
      address: devHouseRegisterModal.defaultAddress,
      lat: devHouseRegisterModal.lat,
      lng: devHouseRegisterModal.lng,
      houseType: houseFormType,
      basePrice,
      areaPyeong: houseFormPyeong,
      description: houseFormDesc.trim() || '개발자가 현장에서 직접 등록한 발해제국 주거지입니다.',
    });

    onSuccessNotice(`🏠 [${houseFormName}] ${devHouseRegisterModal.district} 주거지가 성공적으로 등록되었습니다!`);
    setDevHouseRegisterModal(null);
  };

  const driveLoopRef = useRef({
    consumeFuel,
    consumeBattery,
    payBorderTax,
    payTerritoryToll,
    driveCar,
    completeUberQuest,
    completeUberEatsQuest,
    completeDeliveryQuest,
    completeIntercityBusTrip,
    triggerCarFault,
    onSuccessNotice,
    onOpenShamanFortune,
    soundAlertEnabled: buddhistLifestyle.soundAlertEnabled,
    soundEnabled,
    activeCar,
    activeUberQuest,
    activeUberEatsQuest,
    activeDeliveryQuest,
    activeIntercityRoute,
    originActiveLoc,
    destActiveLoc,
    isCrossBorder,
    totalRouteKm,
    speedKmH,
    activeModel,
  });
  driveLoopRef.current = {
    consumeFuel,
    consumeBattery,
    payBorderTax,
    payTerritoryToll,
    driveCar,
    completeUberQuest,
    completeUberEatsQuest,
    completeDeliveryQuest,
    completeIntercityBusTrip,
    triggerCarFault,
    onSuccessNotice,
    onOpenShamanFortune,
    soundAlertEnabled: buddhistLifestyle.soundAlertEnabled,
    soundEnabled,
    activeCar,
    activeUberQuest,
    activeUberEatsQuest,
    activeDeliveryQuest,
    activeIntercityRoute,
    originActiveLoc,
    destActiveLoc,
    isCrossBorder,
    totalRouteKm,
    speedKmH,
    activeModel,
  };

  // Real-time Animation Loop along Waypoints & Distance-Proportional Fuel/Battery Consumption
  useEffect(() => {
    if (!isPlaying || speedKmH === 0) return;

    const intervalMs = 60;
    const speedRatio = speedKmH / 100;
    const stepDelta = (0.0035 * speedRatio * intervalMs) / 60;

    const activePowertrain = activeCar
      ? getVehiclePowertrain(activeModel, activeCar)
      : activeModel === 'BMW 5시리즈'
      ? demoBmwPowertrain
      : activeModel === '렉서스 ES'
      ? demoLexusPowertrain
      : activeModel === '현대 스타리아'
      ? demoStariaPowertrain
      : activeModel === 'EM오토 NO.1' || activeModel === 'EM오토 NO.0' || activeModel === 'EM오토 NO.2' || activeModel === 'EM오토 NO.3'
      ? demoEmPowertrain
      : getVehiclePowertrain(activeModel);
    const efficiencySpec = getVehicleEfficiency(activeModel, activePowertrain);
    const isEV = activePowertrain === 'EV';
    const isPHEV = activePowertrain === 'PHEV';

    const timer = setInterval(() => {
      const prevT = progressTRef.current;
      if (prevT >= 1) return;

      const latest = driveLoopRef.current;
      const nextT = Math.min(1, prevT + stepDelta);
      const deltaT = nextT - prevT;
      // Actual distance traveled on the route during this tick (km)
      const distanceDeltaKm = deltaT * latest.totalRouteKm;

      // Consume Fuel or Battery strictly proportional to distance driven
      if (isEV) {
        const kwhUsed = distanceDeltaKm / (efficiencySpec.evKmPerKWh || 5.4);
        const remainingBattery = latest.consumeBattery(kwhUsed);
        liveBatteryRef.current = remainingBattery;
        setTripBatteryUsedKWh((prev) => prev + kwhUsed);
        if (remainingBattery <= 0.001) {
          setIsPlaying(false);
          setSpeedKmH(0);
          setFuelExhaustedAlert(true);
          latest.onSuccessNotice('⚡ 배터리가 모두 방전되어 차량이 정지되었습니다. [주유소/충전소 방문] 버튼을 눌러 충전해 주세요!');
          return;
        }
      } else if (isPHEV) {
        if (liveBatteryRef.current > 0.1) {
          const kwhUsed = distanceDeltaKm / (efficiencySpec.evKmPerKWh || 5.0);
          const remainingBattery = latest.consumeBattery(kwhUsed);
          liveBatteryRef.current = remainingBattery;
          setTripBatteryUsedKWh((prev) => prev + kwhUsed);
        } else {
          const fuelUsed = distanceDeltaKm / (efficiencySpec.fuelKmPerL || 14.5);
          const remainingFuel = latest.consumeFuel(fuelUsed);
          liveFuelRef.current = remainingFuel;
          setTripFuelUsedL((prev) => prev + fuelUsed);
          if (remainingFuel <= 0.001) {
            setIsPlaying(false);
            setSpeedKmH(0);
            setFuelExhaustedAlert(true);
            latest.onSuccessNotice('⚠️ 배터리와 연료가 모두 소모되었습니다! [주유소/충전소 방문] 버튼을 눌러 회복해 주세요.');
            return;
          }
        }
      } else {
        const fuelUsed = distanceDeltaKm / (efficiencySpec.fuelKmPerL || 13.2);
        const remainingFuel = latest.consumeFuel(fuelUsed);
        liveFuelRef.current = remainingFuel;
        setTripFuelUsedL((prev) => prev + fuelUsed);
        if (remainingFuel <= 0.001) {
          setIsPlaying(false);
          setSpeedKmH(0);
          setFuelExhaustedAlert(true);
          latest.onSuccessNotice('⛽ 연료가 모두 소모되어 엔진이 정지되었습니다. [주유소/충전소 방문] 버튼을 눌러 주유해 주세요!');
          return;
        }
      }

      progressTRef.current = nextT;
      setProgressT(nextT);
      setTripMeterKm((prev) => prev + distanceDeltaKm);

      // Very Rare Car Breakdown Simulation during active driving (~0.0045% per tick, higher when < 55% condition)
      if (!faultTriggeredThisTripRef.current && !effectiveActiveFaultRef.current && nextT > 0.08 && nextT < 0.94) {
        const rareChance = effectiveConditionRef.current < 55 ? 0.00015 : 0.000045;
        if (Math.random() < rareChance) {
          faultTriggeredThisTripRef.current = true;
          const res = latest.triggerCarFault(latest.activeCar ? latest.activeCar.id : null, activePowertrain);
          if (res.success && res.fault) {
            setDismissedFaultWarning(false);
            if (!latest.activeCar) {
              setDemoActiveFault(res.fault);
              setDemoConditionPercent((prev) => Math.max(5, prev - res.fault.conditionDrop));
            }
            if (res.fault.requiresStop) {
              setIsPlaying(false);
              setSpeedKmH(0);
              if (latest.soundEnabled) playBrakeSound();
              setBreakdownAlertModal(res.fault);
              latest.onSuccessNotice(
                `🚨 [돌발 고장 정차] ${res.fault.title} 발생! 긴급 견인이나 정비소 수리가 필요합니다.`
              );
              return;
            } else {
              if (latest.speedKmH > 50) {
                setSpeedKmH(50);
              }
              latest.onSuccessNotice(
                `⚠️ [차량 점검 경고등] ${res.fault.title} 감지! 안전을 위해 50km/h로 제한되며 정비소 방문이 권장됩니다.`
              );
            }
          }
        }
      }

      // Check Border Crossing or Balhae Territory-wide Road Toll during drive
      if (latest.isCrossBorder && !hasPaidBorderTaxRef.current && nextT >= 0.45) {
        hasPaidBorderTaxRef.current = true;
        const originTerr = latest.originActiveLoc.territory || getTerritory(latest.originActiveLoc.lat, latest.originActiveLoc.lng);
        const destTerr = latest.destActiveLoc.territory || getTerritory(latest.destActiveLoc.lat, latest.destActiveLoc.lng);
        const res = latest.payBorderTax(originTerr, destTerr);
        setBorderCrossingNotice({
          show: true,
          from: originTerr,
          to: destTerr,
          tax: res.taxAmount,
        });
        if (latest.soundEnabled) playBrakeSound();
      } else if (!latest.isCrossBorder && !hasPaidBorderTaxRef.current && nextT >= 0.45) {
        const originTerr = latest.originActiveLoc.territory || getTerritory(latest.originActiveLoc.lat, latest.originActiveLoc.lng);
        const destTerr = latest.destActiveLoc.territory || getTerritory(latest.destActiveLoc.lat, latest.destActiveLoc.lng);
        if (originTerr === '발해제국' || destTerr === '발해제국') {
          hasPaidBorderTaxRef.current = true;
          const rawDist = latest.destActiveLoc.district || getBalhaeDistrict(latest.destActiveLoc.lat, latest.destActiveLoc.lng);
          const zoneDistrict: '일산구' | '덕양구' = rawDist === '덕양구' ? '덕양구' : '일산구';
          const tollRes = latest.payTerritoryToll(
            latest.originActiveLoc.shortName || latest.originActiveLoc.displayName,
            latest.destActiveLoc.shortName || latest.destActiveLoc.displayName,
            zoneDistrict
          );
          if (tollRes.taxAmount > 0) {
            latest.onSuccessNotice(
              `🛣️ 발해제국 황토 전역 [${zoneDistrict}] 도로 통행세 ${tollRes.taxAmount.toLocaleString()}원이 국고 수납되었습니다.`
            );
          }
        }
      }

      if (nextT >= 1) {
        setIsPlaying(false);
        setSpeedKmH(0);
        setIsArrived(true);

        // Border tax safety fallback on arrival
        if (latest.isCrossBorder && !hasPaidBorderTaxRef.current) {
          hasPaidBorderTaxRef.current = true;
          const originTerr = latest.originActiveLoc.territory || getTerritory(latest.originActiveLoc.lat, latest.originActiveLoc.lng);
          const destTerr = latest.destActiveLoc.territory || getTerritory(latest.destActiveLoc.lat, latest.destActiveLoc.lng);
          const res = latest.payBorderTax(originTerr, destTerr);
          setBorderCrossingNotice({
            show: true,
            from: originTerr,
            to: destTerr,
            tax: res.taxAmount,
          });
        }

        if (latest.activeCar) {
          latest.driveCar(latest.activeCar.id, Math.round(latest.totalRouteKm));
        } else {
          const wearDrop = Math.max(1, Math.round(latest.totalRouteKm * 0.04));
          setDemoConditionPercent((prev) => Math.max(5, prev - wearDrop));
        }

        const arrivedShop = BALHAE_REPAIR_SHOPS.find(
          (shop) =>
            (Math.abs(shop.lat - latest.destActiveLoc.lat) < 0.0012 && Math.abs(shop.lng - latest.destActiveLoc.lng) < 0.0012) ||
            latest.destActiveLoc.displayName.includes(shop.name)
        );
        const arrivedTemple = NATIONAL_BUDDHIST_TEMPLES.find(
          (t) =>
            (Math.abs(t.lat - latest.destActiveLoc.lat) < 0.002 && Math.abs(t.lng - latest.destActiveLoc.lng) < 0.002) ||
            latest.destActiveLoc.displayName.includes(t.shortName)
        );
        const arrivedShamanHouse = SHAMAN_FORTUNE_HOUSES.find(
          (h) =>
            (Math.abs(h.lat - latest.destActiveLoc.lat) < 0.002 && Math.abs(h.lng - latest.destActiveLoc.lng) < 0.002) ||
            latest.destActiveLoc.displayName.includes(h.name.split(' (')[0])
        );

        if (latest.activeUberQuest) {
          latest.completeUberQuest(latest.activeUberQuest.id);
          setUberCompleteModal({
            show: true,
            passengerName: latest.activeUberQuest.passengerName,
            fare: latest.activeUberQuest.fare,
          });
          setActiveUberQuest(null);
        } else if (latest.activeUberEatsQuest) {
          const isMotorcycle = latest.activeModel === '혼다 PCX';
          const res = latest.completeUberEatsQuest(latest.activeUberEatsQuest.id, isMotorcycle);
          setUberEatsCompleteModal({
            show: true,
            quest: latest.activeUberEatsQuest,
            earned: res.earned,
            basePay: res.basePay,
            tip: res.tip,
            jobBonus: res.jobBonus,
            motoBonus: res.motoBonus,
          });
          setActiveUberEatsQuest(null);
        } else if (latest.activeDeliveryQuest) {
          const isMotorcycle = latest.activeModel === '혼다 PCX';
          latest.completeDeliveryQuest(latest.activeDeliveryQuest.id, isMotorcycle);
          const bonus = isMotorcycle ? Math.round(latest.activeDeliveryQuest.rewardKRW * 0.2) : 0;
          setDeliveryCompleteModal({
            show: true,
            quest: latest.activeDeliveryQuest,
            reward: latest.activeDeliveryQuest.rewardKRW,
            bonus,
            isMotorcycle,
          });
          setActiveDeliveryQuest(null);
        } else if (latest.activeIntercityRoute) {
          const res = latest.completeIntercityBusTrip(latest.activeIntercityRoute.id);
          if (res.success) {
            setIntercityCompleteModal({
              show: true,
              routeNumber: latest.activeIntercityRoute.routeNumber,
              originName: latest.activeIntercityRoute.stops[0]?.name || latest.activeIntercityRoute.originRegion,
              destName:
                latest.activeIntercityRoute.stops[latest.activeIntercityRoute.stops.length - 1]?.name ||
                latest.activeIntercityRoute.destinationRegion,
              fareEarned: res.netEarned || latest.activeIntercityRoute.fareKRW * 18,
              passengers: res.passengers || 18,
            });
            latest.onSuccessNotice(
              `🚌 [${latest.activeIntercityRoute.routeNumber}번 시외직통] 6개 정류장 종착지 도착! 승객 ${res.passengers}명 운임 +${(res.netEarned || 0).toLocaleString()}원 정산!`
            );
          } else {
            latest.onSuccessNotice(`🚌 시외버스 종착지 [${latest.destActiveLoc.displayName}] 도착 완료!`);
          }
        } else if (arrivedShop) {
          setSelectedVisitRepairShopId(arrivedShop.id);
          setRepairFeedback(null);
          setRepairModalOpen(true);
          latest.onSuccessNotice(`🔧 정비소 [${arrivedShop.name}]에 도착하여 정비 베이로 자동 입고되었습니다!`);
        } else if (arrivedTemple) {
          if (latest.soundAlertEnabled) {
            playBuddhistBellSound(false);
          }
          setTemplePrayerResult(null);
          setTempleSanctuaryModal({ temple: arrivedTemple, arrivedByDrive: true });
          latest.onSuccessNotice(
            `☸️ 국가공인 사찰 [${arrivedTemple.shortName}]에 도착했습니다! 법당에서 참배와 기도를 올려 보세요.`
          );
        } else if (arrivedShamanHouse) {
          playShamanBellSound();
          latest.onSuccessNotice(
            `🔮 [${arrivedShamanHouse.name}]에 도착했습니다! 현장에서 직접 사주·타로·신점을 봅니다 (현장 복채 20% 할인).`
          );
          latest.onOpenShamanFortune?.({
            houseId: arrivedShamanHouse.id,
            tab: getDefaultFortuneTabForHouse(arrivedShamanHouse),
            onsite: true,
          });
        } else {
          latest.onSuccessNotice(`목적지 [${latest.destActiveLoc.displayName}]에 안전하게 도착했습니다!`);
        }
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [
    isPlaying,
    speedKmH,
    activeCar?.id,
    activeModel,
    demoBmwPowertrain,
    demoLexusPowertrain,
    demoStariaPowertrain,
    demoEmPowertrain,
  ]);

  // Compute Current Car Coordinate & Heading from ProgressT
  const totalSegments = waypoints.length - 1;
  const scaledT = Math.min(1, Math.max(0, progressT)) * totalSegments;
  const currentSegIdx = Math.min(totalSegments - 1, Math.floor(scaledT));
  const segmentFraction = scaledT - currentSegIdx;

  const p0 = waypoints[currentSegIdx] || waypoints[0];
  const p1 = waypoints[currentSegIdx + 1] || waypoints[waypoints.length - 1];

  const currentLat = p0.lat + (p1.lat - p0.lat) * segmentFraction;
  const currentLng = p0.lng + (p1.lng - p0.lng) * segmentFraction;
  const currentCarDistrict = getBalhaeDistrict(currentLat, currentLng);

  // Real-time Goyang-si weather fetch (OpenWeatherMap API + Open-Meteo fallback)
  const weatherGridLat = currentLat.toFixed(2);
  const weatherGridLng = currentLng.toFixed(2);
  const forceWeatherNextRef = useRef<boolean>(false);
  const prevAutoWeatherConditionRef = useRef<WeatherCondition | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadWeather = async (forceRefresh: boolean) => {
      setWeatherLoading(true);
      setWeatherError(null);
      try {
        const res = await fetch(
          `/api/weather?lat=${weatherGridLat}&lng=${weatherGridLng}${forceRefresh ? '&refresh=1' : ''}`
        );
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json?.error || `HTTP ${res.status}`);
        }
        if (!cancelled) {
          const parsed = json as LiveWeatherState;
          setWeatherData(parsed);

          if (
            !weatherOverrideCondition &&
            prevAutoWeatherConditionRef.current !== parsed.condition &&
            (parsed.condition === 'rain' || parsed.condition === 'snow')
          ) {
            onSuccessNotice(
              parsed.condition === 'rain'
                ? `🌧️ 고양시 실시간 기상(${parsed.detailLabel}): 비가 내려 주행 화면에 빗줄기·와이퍼 효과가 자동 적용되었습니다.`
                : `❄️ 고양시 실시간 기상(${parsed.detailLabel}): 눈이 내려 주행 화면에 강설·빙판 주의 효과가 자동 적용되었습니다.`
            );
          }
          prevAutoWeatherConditionRef.current = parsed.condition;
        }
      } catch (err) {
        if (!cancelled) {
          setWeatherError(err instanceof Error ? err.message : '날씨 연동 실패');
        }
      } finally {
        if (!cancelled) {
          setWeatherLoading(false);
        }
      }
    };

    const force = forceWeatherNextRef.current;
    forceWeatherNextRef.current = false;
    loadWeather(force);

    const timer = setInterval(() => {
      loadWeather(true);
    }, 180 * 1000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [weatherGridLat, weatherGridLng, weatherRefreshNonce]);

  const effectiveWeatherCondition: WeatherCondition =
    weatherOverrideCondition ?? weatherData?.condition ?? 'clear';

  const effectiveWeatherIntensity: WeatherIntensity = weatherOverrideCondition
    ? 'moderate'
    : weatherData?.intensity || 'moderate';

  const effectiveWeatherLabel =
    effectiveWeatherCondition === 'snow'
      ? '눈'
      : effectiveWeatherCondition === 'rain'
      ? '비'
      : effectiveWeatherCondition === 'cloudy'
      ? '흐림'
      : '맑음';

  const effectiveWeatherDetail = weatherOverrideCondition
    ? effectiveWeatherCondition === 'snow'
      ? '시뮬레이션 강설'
      : effectiveWeatherCondition === 'rain'
      ? '시뮬레이션 강우'
      : effectiveWeatherCondition === 'cloudy'
      ? '시뮬레이션 짙은 흐림'
      : '시뮬레이션 쾌청'
    : weatherData?.detailLabel || (isKstDay ? '실시간 맑음' : '실시간 야간 맑음');

  const activeRainDropsCount =
    effectiveWeatherIntensity === 'heavy' ? 72 : effectiveWeatherIntensity === 'light' ? 38 : 54;
  const activeSnowFlakesCount =
    effectiveWeatherIntensity === 'heavy' ? 64 : effectiveWeatherIntensity === 'light' ? 34 : 48;
  const speedRainBoost = 1 + speedKmH * 0.0045;

  const isDaytime: boolean =
    lightingControlMode === 'manual_day'
      ? true
      : lightingControlMode === 'manual_night'
      ? false
      : effectiveWeatherCondition === 'rain' || effectiveWeatherCondition === 'snow'
      ? false
      : effectiveWeatherCondition === 'cloudy'
      ? weatherOverrideCondition === 'cloudy'
        ? false
        : weatherData
        ? weatherData.isDay && weatherData.cloudCoverPct < 65
        : false
      : weatherOverrideCondition === 'clear'
      ? true
      : weatherData
      ? weatherData.isDay
      : isKstDay;

  // Update Car Heading
  useEffect(() => {
    const dL = (p1.lat - p0.lat) * 111;
    const dN = (p1.lng - p0.lng) * 88;
    const rad = Math.atan2(dN, dL);
    let deg = (rad * 180) / Math.PI;
    if (deg < 0) deg += 360;
    setCarHeading(deg);
  }, [p0.lat, p0.lng, p1.lat, p1.lng]);

  const simulatedRpm = speedKmH === 0 ? 800 : speedKmH === 30 ? 1800 : speedKmH === 50 ? 2500 : 3800;
  const currentGear = speedKmH === 0 ? 'P' : speedKmH === 30 ? '1단' : speedKmH === 50 ? '2단' : '3단 (고속)';
  const percentComplete = Math.round(progressT * 100);
  const remainingKm = Math.max(0, parseFloat((totalRouteKm * (1 - progressT)).toFixed(1)));
  const isDarkUi = theme === 'dark';

  const normalizedRestaurantFilter = restaurantSearchInput.trim().toLowerCase();
  const filteredGoogleRestaurants = goyangGoogleRestaurants.filter((r) => {
    if (restaurantDistrictFilter !== 'ALL' && r.district !== restaurantDistrictFilter) return false;
    if (!normalizedRestaurantFilter) return true;
    return (
      r.name.toLowerCase().includes(normalizedRestaurantFilter) ||
      r.address.toLowerCase().includes(normalizedRestaurantFilter) ||
      r.categoryLabel.toLowerCase().includes(normalizedRestaurantFilter)
    );
  });

  const visibleMapRestaurants = showGoogleRestaurantPins
    ? filteredGoogleRestaurants.slice(0, 120)
    : [];

  const originTerritoryTag = originActiveLoc.territory || getTerritory(originActiveLoc.lat, originActiveLoc.lng);
  const destTerritoryTag = destActiveLoc.territory || getTerritory(destActiveLoc.lat, destActiveLoc.lng);

  // Fuel and Battery gauge calculations based on vehicle powertrain & distance efficiency
  const activePowertrain = activeCar
    ? getVehiclePowertrain(activeModel, activeCar)
    : activeModel === 'BMW 5시리즈'
    ? demoBmwPowertrain
    : activeModel === '렉서스 ES'
    ? demoLexusPowertrain
    : activeModel === '현대 스타리아'
    ? demoStariaPowertrain
    : activeModel === 'EM오토 NO.1' || activeModel === 'EM오토 NO.0' || activeModel === 'EM오토 NO.2' || activeModel === 'EM오토 NO.3'
    ? demoEmPowertrain
    : getVehiclePowertrain(activeModel);
  const efficiencySpec = getVehicleEfficiency(activeModel, activePowertrain);
  const isEV = activePowertrain === 'EV';
  const isPHEV = activePowertrain === 'PHEV';

  const fuelPercent = Math.max(0, Math.min(100, (currentFuelLiters / fuelCapacityLiters) * 100));
  const isLowFuel = currentFuelLiters < 15;
  const estRangeKm = Math.round(currentFuelLiters * (efficiencySpec.fuelKmPerL || 13.2));

  const batteryPercent = Math.max(0, Math.min(100, (currentBatteryKWh / batteryCapacityKWh) * 100));
  const isLowBattery = currentBatteryKWh < 20;
  const estEvRangeKm = Math.round(currentBatteryKWh * (efficiencySpec.evKmPerKWh || 5.4));

  // Sorted stations by nearest distance from current vehicle location
  const sortedGasStations = [...BALHAE_GAS_STATIONS]
    .map((s) => ({ ...s, distanceKm: calcCoordDistanceKm(s.lat, s.lng, currentLat, currentLng) }))
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const sortedEvStations = [...evStations]
    .map((ev) => ({ ...ev, distanceKm: calcCoordDistanceKm(ev.lat, ev.lng, currentLat, currentLng) }))
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const sortedRepairShops = [...BALHAE_REPAIR_SHOPS]
    .map((rs) => ({ ...rs, distanceKm: calcCoordDistanceKm(rs.lat, rs.lng, currentLat, currentLng) }))
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const openStationVisitModal = (forcedTab?: 'gas' | 'ev', stationId?: string) => {
    setStationPaymentFeedback(null);
    const targetTab = forcedTab || (isEV ? 'ev' : 'gas');
    setFuelingTab(targetTab);
    if (stationId) {
      if (targetTab === 'ev') setSelectedVisitEvStationId(stationId);
      else setSelectedVisitGasStationId(stationId);
    } else {
      if (sortedGasStations[0]) setSelectedVisitGasStationId(sortedGasStations[0].id);
      if (sortedEvStations[0]) setSelectedVisitEvStationId(sortedEvStations[0].id);
    }
    const neededL = Math.max(1, Math.round((fuelCapacityLiters - currentFuelLiters) * 10) / 10);
    const neededKwh = Math.max(1, Math.round((batteryCapacityKWh - currentBatteryKWh) * 10) / 10);
    setCustomFuelAmountL(Math.min(neededL, 20));
    setCustomEvAmountKWh(Math.min(neededKwh, 25));
    setRefuelModalOpen(true);
  };

  const openRepairShopModal = (shopId?: string) => {
    setRepairFeedback(null);
    if (shopId) {
      setSelectedVisitRepairShopId(shopId);
    } else if (sortedRepairShops[0]) {
      setSelectedVisitRepairShopId(sortedRepairShops[0].id);
    }
    setRepairModalOpen(true);
  };

  const handleSimulateBreakdown = (forcedCode?: string) => {
    const res = triggerCarFault(activeCar ? activeCar.id : null, activePowertrain, forcedCode);
    if (res.success && res.fault) {
      setDismissedFaultWarning(false);
      faultTriggeredThisTripRef.current = true;
      if (!activeCar) {
        setDemoActiveFault(res.fault);
        setDemoConditionPercent((prev) => Math.max(5, prev - res.fault.conditionDrop));
      }
      if (res.fault.requiresStop) {
        setIsPlaying(false);
        setSpeedKmH(0);
        if (soundEnabled) playBrakeSound();
        setBreakdownAlertModal(res.fault);
        onSuccessNotice(`🚨 [고장 시뮬레이션] ${res.fault.title} 발생! 차량이 정차했습니다.`);
      } else {
        if (speedKmH > 50) setSpeedKmH(50);
        setBreakdownAlertModal(res.fault);
        onSuccessNotice(`⚠️ [고장 시뮬레이션] ${res.fault.title} 감지! 안전 속도 50km/h로 제한됩니다.`);
      }
    }
  };

  const handleTowToRepairShop = (shopId: string) => {
    const shop = BALHAE_REPAIR_SHOPS.find((s) => s.id === shopId) || sortedRepairShops[0];
    const res = towCarToRepairShop(activeCar ? activeCar.id : null, shop.id);
    if (!res.success) {
      setRepairFeedback({ type: 'error', text: res.message || '견인 비용이 부족합니다.' });
      onSuccessNotice(res.message || '견인 비용이 부족합니다.');
      return;
    }
    const shopLoc: GoyangLocationPoint = {
      lat: shop.lat,
      lng: shop.lng,
      displayName: `${shop.name} (${shop.district})`,
      shortName: shop.name.split(' ')[0],
      roadName: shop.roadName,
      territory: shop.district === '대한민국' ? '대한민국' : '발해제국',
      district: shop.district,
    };
    setOriginActiveLoc(shopLoc);
    setOriginQuery(shopLoc.shortName || shopLoc.displayName);
    setDestActiveLoc(shopLoc);
    setDestQuery(shopLoc.shortName || shopLoc.displayName);
    progressTRef.current = 0;
    setProgressT(0);
    setSpeedKmH(0);
    setIsPlaying(false);
    setFollowCar(true);
    setBreakdownAlertModal(null);
    setSelectedVisitRepairShopId(shop.id);
    setRepairFeedback({ type: 'success', text: res.message });
    setRepairModalOpen(true);
    onSuccessNotice(res.message);
  };

  return (
    <div className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
      {/* 1. Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>발해제국 [일산구 수도 · 덕양구] & 대한민국 광역 내비게이션</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
              국경세 {borderTaxKRW.toLocaleString()}원 연동
            </span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold">
              거리 비례 연료·배터리 소모 시스템
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            구글맵 길따라 주행 & 주거지/주유소 연동
          </h1>
        </div>

        {/* Global Toolbar Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Primary Station Visit Button */}
          <button
            type="button"
            onClick={() => openStationVisitModal()}
            className={`px-3.5 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 border transition-all min-h-[40px] shadow-md ${
              (isEV ? isLowBattery : isLowFuel)
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300 animate-pulse'
                : 'bg-gradient-to-r from-amber-500/20 to-emerald-500/20 hover:from-amber-500/30 hover:to-emerald-500/30 text-amber-200 border-amber-400/50'
            }`}
            title="주유소/충전소 방문하여 돈으로 연료·배터리 회복하기"
          >
            {isEV ? (
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
            ) : (
              <Fuel className="w-4 h-4 text-amber-400" />
            )}
            <span>주유소/충전소 방문</span>
            <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-white">
              {isEV
                ? `${currentBatteryKWh.toFixed(1)}kWh`
                : isPHEV
                ? `${currentFuelLiters.toFixed(0)}L · ${currentBatteryKWh.toFixed(0)}kWh`
                : `${currentFuelLiters.toFixed(1)}L`}
            </span>
          </button>

          {/* Repair Shop Visit & Diagnostics Button */}
          <button
            type="button"
            onClick={() => openRepairShopModal()}
            className={`px-3.5 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 border transition-all min-h-[40px] shadow-md ${
              effectiveActiveFault
                ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400 animate-pulse'
                : effectiveConditionPercent < 60
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-400/60'
                : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border-sky-400/50'
            }`}
            title="자동차 정비소 방문 · 차량 점검 및 고장 수리"
          >
            <Wrench className="w-4 h-4 text-sky-300" />
            <span>{effectiveActiveFault ? '정비소 수리 필요' : '정비소 방문'}</span>
            <span className="px-1.5 py-0.5 rounded bg-black/40 font-mono text-[10px] text-white">
              {effectiveActiveFault ? effectiveActiveFault.severity : `${effectiveConditionPercent}%`}
            </span>
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all min-h-[40px] ${
              isDarkUi
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                : 'bg-white border-slate-300 text-slate-800 shadow-sm'
            }`}
          >
            {isDarkUi ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-500" />}
            <span>{isDarkUi ? '밝은 테마' : '어두운 테마'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border transition-all min-h-[40px] min-w-[40px] flex items-center justify-center ${
              soundEnabled
                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title="엔진 사운드 토글"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* U-Turn Return Button */}
          <button
            type="button"
            onClick={handleUturnReturn}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all min-h-[40px]"
            title="출발지로 자동차 되돌아가기"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>차량 되돌아가기</span>
          </button>
        </div>
      </div>

      {/* Low Fuel / Battery Recommendation Alert Banner (User requirement: "연료가 떨어졌으면 주유소 가기 권장 뜨게 하기") */}
      {((isEV && isLowBattery) || (!isEV && isLowFuel)) && !dismissedLowFuelWarning && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/95 via-rose-950/90 to-slate-950/95 border-2 border-amber-400 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shrink-0 animate-bounce">
              {isEV ? <BatteryCharging className="w-5 h-5 text-slate-950" /> : <Fuel className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-sm font-black text-amber-300 flex items-center gap-2">
                {isEV ? (
                  <>
                    <span>⚡ [전기차 배터리 충전 경고] 현재 잔여 배터리 {currentBatteryKWh.toFixed(1)}kWh ({batteryPercent.toFixed(0)}%)</span>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-600 text-white font-bold rounded-full">초고속 충전소 방문 강력 권장</span>
                  </>
                ) : (
                  <>
                    <span>⚠️ [연료 부족 경고] 현재 잔여 연료 {currentFuelLiters.toFixed(1)}L ({fuelPercent.toFixed(0)}%)</span>
                    <span className="text-[10px] px-2 py-0.5 bg-red-600 text-white font-bold rounded-full">주유소 방문 강력 권장</span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                남은 주행 가능 거리는 약 {isEV ? estEvRangeKm : estRangeKm} km 입니다. 주행 중 방전/소진 시 차량이 즉시 멈추므로 가까운 {isEV ? '충전소' : '주유소'}를 방문해 주세요.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => openStationVisitModal()}
              className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-400/30 transition-all min-h-[40px]"
            >
              {isEV ? <BatteryCharging className="w-4 h-4 text-slate-950" /> : <Fuel className="w-4 h-4 text-slate-950" />}
              <span>주유소/충전소 방문 (즉시 회복)</span>
            </button>
            <button
              type="button"
              onClick={isEV ? handleRouteToNearestEVStation : handleRouteToNearestGasStation}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-400/30 transition-all min-h-[40px]"
            >
              {isEV ? <Zap className="w-4 h-4 text-slate-950" /> : <Fuel className="w-4 h-4" />}
              <span>{isEV ? '⚡ 충전소 경로 안내' : '⛽ 주유소 경로 안내'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDismissedLowFuelWarning(true)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Vehicle Breakdown / Maintenance Recommendation Banner */}
      {(effectiveActiveFault || effectiveConditionPercent < 60) && !dismissedFaultWarning && (
        <div
          className={`p-4 rounded-2xl border-2 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in slide-in-from-top-4 ${
            effectiveActiveFault?.requiresStop
              ? 'bg-gradient-to-r from-rose-950/95 via-red-950/90 to-slate-950/95 border-rose-500'
              : 'bg-gradient-to-r from-amber-950/95 via-slate-900/95 to-sky-950/90 border-sky-400'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-black shrink-0 animate-pulse ${
                effectiveActiveFault?.requiresStop ? 'bg-rose-500 text-white' : 'bg-sky-500 text-slate-950'
              }`}
            >
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-white flex items-center gap-2 flex-wrap">
                {effectiveActiveFault ? (
                  <>
                    <span className="text-rose-300">
                      🚨 [{effectiveActiveFault.severity} 고장] {effectiveActiveFault.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-rose-600 text-white font-bold rounded-full font-mono">
                      {effectiveActiveFault.code}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-sky-300">
                      🔧 [정기 점검 권장] 차량 컨디션 {effectiveConditionPercent}% 저하
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {effectiveActiveFault
                  ? `${effectiveActiveFault.symptom} · 가까운 정비소로 이동하거나 긴급 견인을 호출해 수리하세요.`
                  : '주행 누적으로 소모품이 마모되었습니다. 고장 예방을 위해 정비소에서 정기 점검을 받아보세요.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {effectiveActiveFault?.requiresStop ? (
              <button
                type="button"
                onClick={() => handleTowToRepairShop(sortedRepairShops[0].id)}
                className="px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs flex items-center gap-1.5 shadow-lg min-h-[40px]"
              >
                <Truck className="w-4 h-4" />
                <span>긴급 견인 입고 ({isDeveloper ? '무료' : '60,000원'})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleRouteToNearestRepairShop()}
                className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg min-h-[40px]"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>가까운 정비소 길안내</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => openRepairShopModal(sortedRepairShops[0].id)}
              className="px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg min-h-[40px]"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>정비소 바로 수리/점검</span>
            </button>
            <button
              type="button"
              onClick={() => setDismissedFaultWarning(true)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Interactive Search & Direct Map Click Control Bar */}
      <div className={`p-4 sm:p-5 rounded-3xl border shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-800/60">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Search className="w-4 h-4 text-cyan-400" />
              <span>출발지 & 목적지 설정 (지도 직접 클릭 또는 검색)</span>
            </span>
            <div className="flex items-center gap-1.5 text-[11px] flex-wrap">
              <button
                type="button"
                onClick={() => setClickSelectionMode(clickSelectionMode === 'reroute' ? 'none' : 'reroute')}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-all flex items-center gap-1 ${
                  clickSelectionMode === 'reroute'
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow shadow-cyan-500/30 animate-pulse'
                    : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/25'
                }`}
              >
                <CornerUpRight className="w-3.5 h-3.5" />
                <span>
                  {clickSelectionMode === 'reroute'
                    ? '지도 클릭 시 현위치에서 즉시 경로 틀기...'
                    : '지도 클릭 ➔ 현위치에서 경로 틀기'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setClickSelectionMode(clickSelectionMode === 'origin' ? 'none' : 'origin')}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-all ${
                  clickSelectionMode === 'origin'
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow'
                    : 'bg-slate-800/80 text-emerald-400 border-slate-700 hover:bg-slate-800'
                }`}
              >
                🚩 {clickSelectionMode === 'origin' ? '지도 클릭하여 출발지 선택 중...' : '지도 클릭 ➔ 출발지'}
              </button>
              <button
                type="button"
                onClick={() => setClickSelectionMode(clickSelectionMode === 'dest' ? 'none' : 'dest')}
                className={`px-2.5 py-1 rounded-lg border font-bold transition-all ${
                  clickSelectionMode === 'dest'
                    ? 'bg-rose-600 text-white border-rose-400 shadow'
                    : 'bg-slate-800/80 text-rose-400 border-slate-700 hover:bg-slate-800'
                }`}
              >
                🏁 {clickSelectionMode === 'dest' ? '지도 클릭하여 목적지 선택 중...' : '지도 클릭 ➔ 목적지'}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>KST {currentKstTime || '12:00:00'}</span>
            <span className="text-slate-600">|</span>
            <span className="text-amber-400 font-bold">{isCrossBorder ? '⚡ 국경 통과 경로' : '🟢 국내 주행'}</span>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Origin Input */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1 text-xs font-semibold gap-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <MapPin className="w-3.5 h-3.5" />
                <span>출발지 (Origin)</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const liveTerr = getTerritory(currentLat, currentLng);
                    const liveDist = getBalhaeDistrict(currentLat, currentLng);
                    const nearestHere = findNearestLandmark(currentLat, currentLng);
                    const herePt: GoyangLocationPoint = {
                      lat: currentLat,
                      lng: currentLng,
                      displayName: `차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})`,
                      shortName: `현위치 (${currentLat.toFixed(3)}, ${currentLng.toFixed(3)})`,
                      roadName: nearestHere ? `${nearestHere.roadName} 인근` : '주행 도로',
                      territory: liveTerr,
                      district: liveDist,
                    };
                    setActiveIntercityRouteId(null);
                    setOriginActiveLoc(herePt);
                    setOriginQuery(herePt.shortName || herePt.displayName);
                    progressTRef.current = 0;
                    setProgressT(0);
                    setIsArrived(false);
                    onSuccessNotice(`📍 출발지를 현재 차량 좌표 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})로 고정했습니다!`);
                  }}
                  className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-bold"
                  title="현재 차량 GPS 좌표를 출발지로 고정"
                >
                  📍 차량 현위치로
                </button>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                  originTerritoryTag === '발해제국' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
                }`}>
                  {originTerritoryTag === '발해제국' ? `👑 발해제국 (${originActiveLoc.district || '일산구'})` : '🇰🇷 대한민국'}
                </span>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                value={originQuery}
                onChange={(e) => {
                  setOriginQuery(e.target.value);
                  setOriginSuggestionsOpen(true);
                }}
                onFocus={() => setOriginSuggestionsOpen(true)}
                placeholder="킨텍스, 호수공원, 스타필드, 강남역 등"
                className="w-full pl-3 pr-20 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => {
                  const resolved = resolveLocationCoordinates(originQuery);
                  setOriginActiveLoc(resolved);
                  setOriginSuggestionsOpen(false);
                  handleResetRoute();
                }}
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center"
              >
                적용
              </button>
            </div>

            {/* Origin Autocomplete List */}
            {originSuggestionsOpen && (
              <div className="absolute z-40 left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-52 overflow-y-auto">
                {KOREA_LANDMARKS.filter((l) =>
                  l.name.toLowerCase().includes(originQuery.toLowerCase()) ||
                  l.shortName.toLowerCase().includes(originQuery.toLowerCase())
                ).slice(0, 8).map((s) => (
                  <button
                    key={`origin-${s.id}`}
                    type="button"
                    onClick={() => {
                      setOriginQuery(s.shortName);
                      setOriginActiveLoc({
                        lat: s.lat,
                        lng: s.lng,
                        displayName: s.name,
                        roadName: s.roadName,
                        shortName: s.shortName,
                        territory: s.territory,
                        district: s.district,
                      });
                      setOriginSuggestionsOpen(false);
                      handleResetRoute();
                    }}
                    className="w-full px-3 py-2 text-left text-xs hover:bg-cyan-500/10 flex items-center justify-between border-b border-slate-800/40 last:border-0"
                  >
                    <div>
                      <span className="font-bold text-cyan-300">{s.name}</span>
                      <span className="text-[10px] text-slate-400 block">{s.roadName} · [{s.region}]</span>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      s.territory === '발해제국' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
                    }`}>
                      {s.territory === '발해제국' ? `👑 ${s.district || '발해제국'}` : '🇰🇷 대한민국'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Destination Input */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1 text-xs font-semibold">
              <span className="flex items-center gap-1 text-rose-400">
                <Flag className="w-3.5 h-3.5" />
                <span>목적지 (Destination)</span>
              </span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                destTerritoryTag === '발해제국' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
              }`}>
                {destTerritoryTag === '발해제국' ? `👑 발해제국 (${destActiveLoc.district || '일산구'})` : '🇰🇷 대한민국'}
              </span>
            </div>

            <div className="relative">
              <input
                type="text"
                value={destQuery}
                onChange={(e) => {
                  setDestQuery(e.target.value);
                  setDestSuggestionsOpen(true);
                }}
                onFocus={() => setDestSuggestionsOpen(true)}
                placeholder="서울 강남역, 명동, 행주산성, 인천공항, 스타필드 등"
                className="w-full pl-3 pr-20 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold text-xs focus:outline-none focus:border-cyan-400 min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => {
                  const resolved = resolveLocationCoordinates(destQuery);
                  setDestSuggestionsOpen(false);
                  applyNewDestination(resolved, {
                    customNotice:
                      isPlaying || progressT > 0
                        ? `↪️ 차량 현위치에서 [${resolved.displayName}] 방면으로 경로를 변경했습니다!`
                        : `🏁 목적지가 [${resolved.displayName}]로 설정되었습니다!`,
                  });
                }}
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center"
              >
                {isPlaying || progressT > 0 ? '경로 틀기' : '적용'}
              </button>
            </div>

            {/* Destination Autocomplete List */}
            {destSuggestionsOpen && (
              <div className="absolute z-40 left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-52 overflow-y-auto">
                {KOREA_LANDMARKS.filter((l) =>
                  l.name.toLowerCase().includes(destQuery.toLowerCase()) ||
                  l.shortName.toLowerCase().includes(destQuery.toLowerCase())
                ).slice(0, 8).map((s) => (
                  <button
                    key={`dest-${s.id}`}
                    type="button"
                    onClick={() => {
                      const nextDest: GoyangLocationPoint = {
                        lat: s.lat,
                        lng: s.lng,
                        displayName: s.name,
                        roadName: s.roadName,
                        shortName: s.shortName,
                        territory: s.territory,
                        district: s.district,
                      };
                      setDestSuggestionsOpen(false);
                      applyNewDestination(nextDest, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `↪️ 차량 현위치에서 [${s.name}] 방면으로 경로를 변경했습니다!`
                            : `🏁 목적지가 [${s.name}]로 설정되었습니다!`,
                      });
                    }}
                    className="w-full px-3 py-2 text-left text-xs hover:bg-cyan-500/10 flex items-center justify-between border-b border-slate-800/40 last:border-0"
                  >
                    <div>
                      <span className="font-bold text-rose-300">{s.name}</span>
                      <span className="text-[10px] text-slate-400 block">{s.roadName} · [{s.region}]</span>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      s.territory === '발해제국' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
                    }`}>
                      {s.territory === '발해제국' ? `👑 ${s.district || '발해제국'}` : '🇰🇷 대한민국'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Uber Passenger Quest Banner */}
        {activeUberQuest && (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{activeUberQuest.passengerAvatar}</span>
              <div>
                <div className="font-bold text-amber-300 flex items-center gap-2">
                  <span>우버 승객 [{activeUberQuest.passengerName}] 탑승 중</span>
                  <span className="text-[10px] px-1.5 py-0.2 bg-amber-500 text-slate-950 font-black rounded">
                    운임 {activeUberQuest.fare.toLocaleString()}원
                  </span>
                </div>
                <div className="text-[11px] text-slate-300">
                  {activeUberQuest.originName} ➔ {activeUberQuest.destName} ({activeUberQuest.passengerNote})
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveUberQuest(null);
                onSuccessNotice('우버 승객 운송 콜을 취소했습니다.');
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400"
              title="운송 취소"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Uber Eats Delivery Banner */}
        {activeUberEatsQuest && (
          <div className="p-3.5 rounded-2xl bg-[#06C167]/15 border-2 border-[#06C167]/60 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-xl shrink-0">🥡</span>
              <div className="min-w-0">
                <div className="font-black text-[#06C167] flex items-center gap-2 flex-wrap">
                  <span>우버잇츠 맛집 배달 진행 중 [{activeUberEatsQuest.orderCode}]</span>
                  <span className="text-[10px] px-1.5 py-0.2 bg-[#06C167] text-slate-950 font-black rounded">
                    예상 수익 +{(
                      activeUberEatsQuest.basePayKRW +
                      activeUberEatsQuest.tipKRW +
                      (currentUser.job === '우버잇츠 기사'
                        ? Math.round((activeUberEatsQuest.basePayKRW + activeUberEatsQuest.tipKRW) * 0.2)
                        : 0) +
                      (activeModel === '혼다 PCX'
                        ? Math.round((activeUberEatsQuest.basePayKRW + activeUberEatsQuest.tipKRW) * 0.2)
                        : 0)
                    ).toLocaleString()}원
                  </span>
                  {currentUser.job === '우버잇츠 기사' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950 border border-[#06C167]/40 text-emerald-300 font-bold">
                      우버잇츠 기사 +20%
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-200 truncate">
                  🍽️ {activeUberEatsQuest.restaurantName} ➔ 🏠 {activeUberEatsQuest.destinationName} ({activeUberEatsQuest.distanceKm}km · {activeUberEatsQuest.customerNote})
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveUberEatsQuest(null);
                onSuccessNotice('우버잇츠 배달 콜을 취소했습니다.');
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 shrink-0"
              title="배달 취소"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* 3. Main Driving Viewport & Cockpit Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Google Map Viewport (8 cols) */}
        <div className="lg:col-span-8 flex flex-col space-y-3">
          {/* National Certified Buddhist Temples Quick Map Strip */}
          <div className="p-2.5 sm:px-3.5 rounded-2xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/50 border border-amber-500/40 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-base leading-none">☸️</span>
              <span className="font-black text-amber-300">국가공인 불교 사찰 순례</span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                · 사찰 선택 후 차를 몰고 찾아가 기도하기
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {NATIONAL_BUDDHIST_TEMPLES.map((temple) => (
                <button
                  key={`strip-${temple.id}`}
                  type="button"
                  onClick={() => {
                    setSelectedCinemaOpen(false);
                    setSelectedMcDonald(null);
                    setSelectedBurgerKing(null);
                    setSelectedStarbucks(null);
                    setSelectedDaiso(null);
                    setSelectedHouseView(null);
                    setSelectedGasStation(null);
                    setSelectedEVStation(null);
                    setSelectedShamanHouse(null);
                    setSelectedTemple(temple);
                    setFollowCar(false);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1 ${
                    selectedTemple?.id === temple.id
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                      : 'bg-slate-900/90 hover:bg-amber-500/20 text-amber-200 border-amber-500/35'
                  }`}
                >
                  <span>🪷</span>
                  <span>{temple.shortName}</span>
                  <span className="text-[9px] opacity-80">({temple.district})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Registered Shaman Houses & Saju/Tarot Map Strip */}
          <div className="p-2.5 sm:px-3.5 rounded-2xl bg-gradient-to-r from-rose-950/60 via-slate-900 to-purple-950/55 border border-rose-500/40 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-base leading-none">🔮</span>
              <span className="font-black text-rose-300">지도 등록 무당집 · 현장 사주·타로</span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                · 점집 클릭/주행 도착 시 현장 대면 복채 20% 할인
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {SHAMAN_FORTUNE_HOUSES.map((house) => (
                <button
                  key={`shaman-strip-${house.id}`}
                  type="button"
                  onClick={() => {
                    setSelectedCinemaOpen(false);
                    setSelectedMcDonald(null);
                    setSelectedBurgerKing(null);
                    setSelectedStarbucks(null);
                    setSelectedDaiso(null);
                    setSelectedHouseView(null);
                    setSelectedGasStation(null);
                    setSelectedEVStation(null);
                    setSelectedTemple(null);
                    setSelectedGoogleRestaurant(null);
                    setSelectedShamanHouse(house);
                    setFollowCar(false);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1 ${
                    selectedShamanHouse?.id === house.id
                      ? 'bg-rose-500 text-white border-rose-300 shadow'
                      : 'bg-slate-900/90 hover:bg-rose-500/20 text-rose-200 border-rose-500/35'
                  }`}
                >
                  <span>🏮</span>
                  <span>{house.name.split(' (')[0]}</span>
                  <span className="text-[9px] opacity-80">({house.badge})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Real-Time Weather API & Auto Day/Night Mode Strip */}
          <div
            className={`p-2.5 sm:px-3.5 rounded-2xl border flex flex-col gap-2.5 shadow-sm transition-colors ${
              !isDaytime
                ? 'bg-slate-900/95 border-cyan-500/40 text-slate-100'
                : 'bg-sky-950/85 border-sky-400/40 text-slate-100'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="flex items-center gap-1.5 font-black text-cyan-300">
                  {effectiveWeatherCondition === 'rain' ? (
                    <CloudRain className="w-4 h-4 text-sky-400" />
                  ) : effectiveWeatherCondition === 'snow' ? (
                    <CloudSnow className="w-4 h-4 text-indigo-200" />
                  ) : effectiveWeatherCondition === 'cloudy' ? (
                    <Cloud className="w-4 h-4 text-slate-300" />
                  ) : isDaytime ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-indigo-300" />
                  )}
                  <span>고양시 실시간 기상</span>
                </span>

                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                    weatherData?.openWeatherMapActive
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                      : 'bg-sky-500/15 text-sky-200 border-sky-400/40'
                  }`}
                >
                  {weatherData?.openWeatherMapActive ? 'OpenWeatherMap LIVE' : 'OpenWeatherMap / 실시간 위성'}
                </span>

                <span
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border ${
                    weatherOverrideCondition
                      ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                      : effectiveWeatherCondition === 'rain'
                      ? 'bg-sky-500/25 text-sky-100 border-sky-400/60'
                      : effectiveWeatherCondition === 'snow'
                      ? 'bg-indigo-500/25 text-indigo-100 border-indigo-300/60'
                      : 'bg-slate-950/70 text-white border-slate-700'
                  }`}
                >
                  {effectiveWeatherLabel} · {effectiveWeatherDetail}
                </span>

                {weatherData && !weatherOverrideCondition && (
                  <div className="flex items-center gap-2.5 text-[11px] text-slate-300 font-mono">
                    <span className="flex items-center gap-0.5 text-amber-200 font-bold">
                      <Thermometer className="w-3 h-3 text-rose-400" />
                      {weatherData.temperatureC.toFixed(1)}°C
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Droplets className="w-3 h-3 text-sky-400" />
                      {weatherData.humidityPct}%
                    </span>
                    <span className="hidden sm:flex items-center gap-0.5">
                      <Wind className="w-3 h-3 text-cyan-400" />
                      {weatherData.windSpeedKmh}km/h
                    </span>
                    {weatherData.precipitationMm > 0 && (
                      <span className="text-sky-300 font-bold">
                        강우 {weatherData.precipitationMm}mm
                      </span>
                    )}
                    {weatherData.snowfallCm > 0 && (
                      <span className="text-indigo-200 font-bold">
                        적설 {weatherData.snowfallCm}cm
                      </span>
                    )}
                    <span className="hidden md:inline text-slate-400">
                      구름 {weatherData.cloudCoverPct}%
                    </span>
                  </div>
                )}

                {weatherError && (
                  <span className="text-[10px] text-rose-300 font-semibold">
                    ({weatherError})
                  </span>
                )}
              </div>

              {/* Lighting Mode Selector + Weather Refresh */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setLightingControlMode('weather_auto');
                    onSuccessNotice(`🌤️ 기상(${effectiveWeatherLabel}) 연동 낮/밤 자동 조절 모드가 활성화되었습니다.`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 ${
                    lightingControlMode === 'weather_auto'
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow'
                      : 'bg-slate-950/80 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                >
                  <CloudSun className="w-3.5 h-3.5" />
                  <span>날씨 자동</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightingControlMode('manual_day');
                    onSuccessNotice('☀️ 주행 화면을 수동 낮(주간) 모드로 고정했습니다.');
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 ${
                    lightingControlMode === 'manual_day'
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-black shadow'
                      : 'bg-slate-950/80 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>낮</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightingControlMode('manual_night');
                    onSuccessNotice('🌙 주행 화면을 수동 밤(야간) 모드로 고정했습니다.');
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 ${
                    lightingControlMode === 'manual_night'
                      ? 'bg-indigo-500 text-white border-indigo-400 font-black shadow'
                      : 'bg-slate-950/80 text-slate-300 border-slate-700 hover:text-white'
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>밤</span>
                </button>
                <button
                  type="button"
                  disabled={weatherLoading}
                  onClick={() => {
                    setWeatherOverrideCondition(null);
                    forceWeatherNextRef.current = true;
                    setWeatherRefreshNonce((n) => n + 1);
                  }}
                  className="px-2 py-1 rounded-lg text-[11px] font-bold bg-slate-950/80 hover:bg-slate-800 text-cyan-300 border border-slate-700 flex items-center gap-1 disabled:opacity-60"
                  title="고양시 OpenWeatherMap 실시간 날씨 새로고침"
                >
                  <RefreshCw className={`w-3 h-3 ${weatherLoading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">새로고침</span>
                </button>
              </div>
            </div>

            {/* Live vs Weather Test Preview Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/10 text-[11px]">
              <span className="text-slate-400">
                기상 효과 자동 적용:{' '}
                <strong className="text-slate-200">
                  {effectiveWeatherCondition === 'rain'
                    ? '🌧️ 빗줄기 · 와이퍼 AUTO 가동'
                    : effectiveWeatherCondition === 'snow'
                    ? '❄️ 함박눈 · 서리 안전주행 모드'
                    : isDaytime
                    ? '☀️ 주간(낮) 시야'
                    : '🌙 야간/흐림 헤드라이트'}
                </strong>
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setWeatherOverrideCondition(null);
                    setLightingControlMode('weather_auto');
                  }}
                  className={`px-2 py-0.5 rounded-md font-bold border transition-colors ${
                    weatherOverrideCondition === null
                      ? 'bg-emerald-500/25 text-emerald-300 border-emerald-400/50'
                      : 'bg-slate-950/60 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  📡 실시간 API
                </button>
                {(
                  [
                    { id: 'clear', label: '☀️ 맑음' },
                    { id: 'cloudy', label: '☁️ 흐림' },
                    { id: 'rain', label: '🌧️ 비' },
                    { id: 'snow', label: '❄️ 눈' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setWeatherOverrideCondition(item.id);
                      setLightingControlMode('weather_auto');
                    }}
                    className={`px-2 py-0.5 rounded-md font-bold border transition-colors ${
                      weatherOverrideCondition === item.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-950/60 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`relative rounded-3xl overflow-hidden border shadow-2xl transition-all h-[440px] sm:h-[560px] ${
              !isDaytime
                ? 'border-cyan-500/40 bg-slate-950'
                : 'border-slate-300 dark:border-slate-800 bg-sky-950/20'
            }`}
          >
            {/* Google Map Canvas (Fixed zoom behavior with onZoomChanged & floating controls) */}
            <APIProvider apiKey={apiKey}>
              <Map
                mapId="DEMO_MAP_ID"
                center={followCar ? { lat: currentLat, lng: currentLng } : undefined}
                defaultCenter={{ lat: currentLat, lng: currentLng }}
                zoom={mapZoom}
                onZoomChanged={(e) => setMapZoom(e.detail.zoom)}
                heading={followCar ? carHeading : undefined}
                tilt={followCar ? 45 : 0}
                gestureHandling="greedy"
                disableDefaultUI={false}
                zoomControl={false}
                styles={!isDaytime ? (NIGHT_MAP_STYLES as any) : undefined}
                onDragstart={() => setFollowCar(false)}
                onClick={handleMapClick}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className="w-full h-full"
              >
                {/* 1. Red Route Polyline */}
                <RedRoutePolyline waypoints={waypoints.map((w) => ({ lat: w.lat, lng: w.lng }))} />

                {/* 2. Balhae Empire District Polygons (Ilsan Capital & Deogyang) */}
                <BalhaeDistrictPolygons />

                {/* 3. Gas Stations on Map (User Requirement: "주유소 표시 기능 추가") */}
                {BALHAE_GAS_STATIONS.map((gs) => (
                  <AdvancedMarker
                    key={gs.id}
                    position={{ lat: gs.lat, lng: gs.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedGasStation(gs);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-amber-500 border-2 border-slate-900 shadow-xl flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform">
                        <Fuel className="w-4 h-4 fill-slate-950" />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-amber-500 text-[10px] text-amber-300 font-bold whitespace-nowrap shadow-lg">
                        {gs.name} ({gs.gasolinePricePerLiter.toLocaleString()}원)
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-A. EV Charging Stations on Map (User Requirement: "전기자동차 전기충전기능 추가") */}
                {evStations.map((ev) => (
                  <AdvancedMarker
                    key={ev.id}
                    position={{ lat: ev.lat, lng: ev.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedRepairShop(null);
                      setSelectedEVStation(ev);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-slate-900 shadow-xl flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform">
                        <Zap className="w-4 h-4 fill-slate-950" />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-emerald-500 text-[10px] text-emerald-300 font-bold whitespace-nowrap shadow-lg">
                        ⚡ {ev.name} ({ev.speedKw || 350}kW 급속 · {ev.pricePerKWh}원/kWh)
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-A2. Official Repair Shops on Map (자동차 정비소 마커) */}
                {BALHAE_REPAIR_SHOPS.map((rs) => (
                  <AdvancedMarker
                    key={rs.id}
                    position={{ lat: rs.lat, lng: rs.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedGasStation(null);
                      setSelectedEVStation(null);
                      setSelectedRepairShop(rs);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-sky-500 border-2 border-slate-950 shadow-xl flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform">
                        <Wrench className="w-4 h-4" />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-sky-400 text-[10px] text-sky-300 font-bold whitespace-nowrap shadow-lg">
                        🔧 {rs.name} ({rs.district})
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-B. McDonald's Stores on Map (User Requirement: "맥도날드 배치") */}
                {mcdonalds.map((mcd) => (
                  <AdvancedMarker
                    key={mcd.id}
                    position={{ lat: mcd.lat, lng: mcd.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedBurgerKing(null);
                      setSelectedStarbucks(null);
                      setSelectedDaiso(null);
                      setSelectedMcDonald(mcd);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-9 h-9 rounded-2xl bg-red-600 border-2 border-amber-300 shadow-2xl flex items-center justify-center p-1 group-hover:scale-115 transition-transform">
                        <img
                          src={MCDONALD_LOGO_PATH}
                          alt={mcd.name}
                          className="w-full h-full object-contain drop-shadow"
                        />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-red-500 text-[10px] text-amber-300 font-bold whitespace-nowrap shadow-lg">
                        🍟 {mcd.name} {mcd.isDriveThru ? '(DT)' : ''}
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-C. Burger King Stores on Map (User Requirement: "버거킹 배달 및 메뉴 시키기 추가") */}
                {burgerKings.map((bk) => (
                  <AdvancedMarker
                    key={bk.id}
                    position={{ lat: bk.lat, lng: bk.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedMcDonald(null);
                      setSelectedStarbucks(null);
                      setSelectedDaiso(null);
                      setSelectedBurgerKing(bk);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-9 h-9 rounded-2xl bg-amber-500 border-2 border-orange-600 shadow-2xl flex items-center justify-center p-1 group-hover:scale-115 transition-transform">
                        <img
                          src={BURGER_KING_LOGO_PATH}
                          alt={bk.name}
                          className="w-full h-full object-contain drop-shadow"
                        />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-amber-500 text-[10px] text-amber-300 font-bold whitespace-nowrap shadow-lg">
                        🍔 {bk.name} {bk.isDriveThru ? '(DT)' : ''}
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-D. Starbucks Stores on Map (User Requirement: "음식점 및 배달에 스타벅스 추가") */}
                {starbucksStores.map((sbx) => (
                  <AdvancedMarker
                    key={sbx.id}
                    position={{ lat: sbx.lat, lng: sbx.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedMcDonald(null);
                      setSelectedBurgerKing(null);
                      setSelectedDaiso(null);
                      setSelectedStarbucks(sbx);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-[#00704A] shadow-2xl flex items-center justify-center p-0.5 group-hover:scale-115 transition-transform">
                        <img
                          src={STARBUCKS_LOGO_PATH}
                          alt={sbx.name}
                          className="w-full h-full object-contain rounded-full drop-shadow"
                        />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-emerald-500 text-[10px] text-emerald-300 font-bold whitespace-nowrap shadow-lg">
                        ☕ {sbx.name} {sbx.isDriveThru ? '(DT)' : ''}
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-E. Daiso Stores on Map (User Requirement: "다이소 추가") */}
                {daisoStores.map((daiso) => (
                  <AdvancedMarker
                    key={daiso.id}
                    position={{ lat: daiso.lat, lng: daiso.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedTemple(null);
                      setSelectedMcDonald(null);
                      setSelectedBurgerKing(null);
                      setSelectedStarbucks(null);
                      setSelectedHouseView(null);
                      setSelectedGasStation(null);
                      setSelectedEVStation(null);
                      setSelectedDaiso(daiso);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="w-9 h-9 rounded-xl bg-[#e60012] border-2 border-white shadow-2xl flex items-center justify-center p-0.5 overflow-hidden group-hover:scale-115 transition-transform">
                        <img
                          src={DAISO_LOGO_PATH}
                          alt={daiso.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                      <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-red-500 text-[10px] text-red-300 font-bold whitespace-nowrap shadow-lg">
                        🛍️ {daiso.name}
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-F. 황립영화관 (발해수도 일산구 대표 국립 문화·영화관) */}
                <AdvancedMarker
                  position={{ lat: 37.6615, lng: 126.7685 }}
                  onClick={() => {
                    setSelectedMcDonald(null);
                    setSelectedBurgerKing(null);
                    setSelectedStarbucks(null);
                    setSelectedDaiso(null);
                    setSelectedTemple(null);
                    setSelectedHouseView(null);
                    setSelectedGasStation(null);
                    setSelectedEVStation(null);
                    setSelectedCinemaOpen(true);
                  }}
                >
                  <div className="cursor-pointer group flex flex-col items-center">
                    <div className="px-2 py-0.5 mb-0.5 rounded-full bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 text-white font-black text-[10px] shadow-xl border border-amber-200 whitespace-nowrap flex items-center gap-1">
                      <Film className="w-3 h-3 text-amber-200" />
                      <span>황립영화관</span>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-700 via-red-700 to-amber-600 border-2 border-amber-300 shadow-2xl flex items-center justify-center text-white group-hover:scale-115 transition-transform">
                      <Film className="w-5 h-5 text-amber-200 drop-shadow" />
                    </div>
                    <div className="hidden group-hover:block px-2.5 py-1 mt-0.5 rounded bg-slate-950/95 border border-rose-400 text-[10px] text-amber-200 font-bold whitespace-nowrap shadow-xl">
                      🎬 수도 일산 황립영화관 · IMAX &amp; 돌비 애트모스
                    </div>
                  </div>
                </AdvancedMarker>

                {/* 3-G. 국가 지정 주요 불교 사찰 (고양시 일산 여래사 · 고양시 덕양 흥국사) */}
                {NATIONAL_BUDDHIST_TEMPLES.map((temple) => (
                  <AdvancedMarker
                    key={temple.id}
                    position={{ lat: temple.lat, lng: temple.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedMcDonald(null);
                      setSelectedBurgerKing(null);
                      setSelectedStarbucks(null);
                      setSelectedDaiso(null);
                      setSelectedHouseView(null);
                      setSelectedGasStation(null);
                      setSelectedEVStation(null);
                      setSelectedGoogleRestaurant(null);
                      setSelectedTemple(temple);
                      setSelectedShamanHouse(null);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div className="px-2 py-0.5 mb-0.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-[10px] shadow-xl border border-white whitespace-nowrap flex items-center gap-1">
                        <span>☸️</span>
                        <span>{temple.shortName}</span>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 border-2 border-amber-200 shadow-2xl flex items-center justify-center text-xl group-hover:scale-115 transition-transform">
                        <span className="drop-shadow">🪷</span>
                      </div>
                      <div className="hidden group-hover:block px-2.5 py-1 mt-0.5 rounded bg-slate-950/95 border border-amber-400 text-[10px] text-amber-200 font-bold whitespace-nowrap shadow-xl">
                        ☸️ {temple.designationNumber} · {temple.shortName} ({temple.district})
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-G2. 발해제국 무당집 · 사주·타로 명당 마커 (직접 방문 현장 점사 가능) */}
                {SHAMAN_FORTUNE_HOUSES.map((house) => (
                  <AdvancedMarker
                    key={house.id}
                    position={{ lat: house.lat, lng: house.lng }}
                    onClick={() => {
                      setSelectedCinemaOpen(false);
                      setSelectedMcDonald(null);
                      setSelectedBurgerKing(null);
                      setSelectedStarbucks(null);
                      setSelectedDaiso(null);
                      setSelectedHouseView(null);
                      setSelectedGasStation(null);
                      setSelectedEVStation(null);
                      setSelectedGoogleRestaurant(null);
                      setSelectedTemple(null);
                      setSelectedShamanHouse(house);
                    }}
                  >
                    <div className="cursor-pointer group flex flex-col items-center">
                      <div
                        className="px-2 py-0.5 mb-0.5 rounded-full text-white font-black text-[10px] shadow-xl border border-white/80 whitespace-nowrap flex items-center gap-1"
                        style={{ backgroundColor: house.accentColor }}
                      >
                        <span>🔮</span>
                        <span>{house.name.split(' (')[0]}</span>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-700 via-purple-700 to-slate-900 border-2 border-rose-300 shadow-2xl flex items-center justify-center text-xl group-hover:scale-115 transition-transform">
                        <span className="drop-shadow">🏮</span>
                      </div>
                      <div className="hidden group-hover:block px-2.5 py-1 mt-0.5 rounded bg-slate-950/95 border border-rose-400 text-[10px] text-rose-200 font-bold whitespace-nowrap shadow-xl">
                        🔮 {house.name} · {house.masterName} ({house.badge})
                      </div>
                    </div>
                  </AdvancedMarker>
                ))}

                {/* 3-H. 구글지도 기반 발해제국 고양시 실시간 등록 맛집 (Google Places API New) */}
                <GoyangGoogleRestaurantsBridge
                  trigger={placesSearchTrigger}
                  existingCount={goyangGoogleRestaurants.length}
                  onSyncRestaurants={(items, append) => syncGoyangGoogleRestaurants(items, append)}
                  onLoadingChange={(loading, statusText) => {
                    setPlacesLoading(loading);
                    if (statusText) setPlacesStatusText(statusText);
                  }}
                  onError={(err) => setPlacesErrorText(err)}
                />
                {visibleMapRestaurants.map((rest) => {
                  const isSelected = selectedGoogleRestaurant?.id === rest.id;
                  const isActiveOrder = activeUberEatsQuest?.restaurantPlaceId === rest.id;
                  return (
                    <AdvancedMarker
                      key={`g-rest-${rest.id}`}
                      position={{ lat: rest.lat, lng: rest.lng }}
                      onClick={() => {
                        setSelectedCinemaOpen(false);
                        setSelectedMcDonald(null);
                        setSelectedBurgerKing(null);
                        setSelectedStarbucks(null);
                        setSelectedDaiso(null);
                        setSelectedHouseView(null);
                        setSelectedGasStation(null);
                        setSelectedEVStation(null);
                        setSelectedTemple(null);
                        setSelectedGoogleRestaurant(rest);
                        setRestaurantFocusCoords({ lat: rest.lat, lng: rest.lng });
                        setFollowCar(false);
                      }}
                    >
                      <div className="cursor-pointer group flex flex-col items-center">
                        <div
                          className={`w-7 h-7 rounded-full border-2 shadow-xl flex items-center justify-center text-xs transition-transform group-hover:scale-125 ${
                            isActiveOrder
                              ? 'bg-[#06C167] border-white text-slate-950 scale-125 ring-2 ring-emerald-300'
                              : isSelected
                              ? 'bg-amber-400 border-white text-slate-950 scale-125'
                              : 'bg-emerald-950/95 border-[#06C167] text-emerald-300'
                          }`}
                        >
                          <Utensils className="w-3.5 h-3.5" />
                        </div>
                        <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-[#06C167] text-[10px] text-emerald-200 font-bold whitespace-nowrap shadow-xl z-50">
                          🥡 {rest.name} {rest.rating ? `★${rest.rating.toFixed(1)}` : ''}
                        </div>
                      </div>
                    </AdvancedMarker>
                  );
                })}

                {/* 4. Houses & Royal Palaces (행주궁 등) on Map */}
                {houses.map((house) => {
                  const isPalace = house.houseType === '궁전' || house.id === 'house-deogyang-haengjugung';
                  return (
                    <AdvancedMarker
                      key={house.id}
                      position={{ lat: house.lat, lng: house.lng }}
                      onClick={() => {
                        setSelectedCinemaOpen(false);
                        setSelectedDaiso(null);
                        setSelectedTemple(null);
                        setSelectedHouseView(house);
                      }}
                    >
                      {isPalace ? (
                        <div className="cursor-pointer group flex flex-col items-center">
                          <div className="px-2 py-0.5 mb-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black text-[10px] shadow-xl border border-white whitespace-nowrap flex items-center gap-1">
                            <Crown className="w-3 h-3 text-slate-950 fill-slate-950" />
                            <span>{house.name.split(' ')[0]}</span>
                          </div>
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-rose-700 border-2 border-white shadow-2xl flex items-center justify-center text-white group-hover:scale-115 transition-transform">
                            <Crown className="w-5 h-5 text-white drop-shadow" />
                          </div>
                          <div className="hidden group-hover:block px-2.5 py-1 mt-0.5 rounded bg-slate-950/95 border border-amber-400 text-[10px] text-amber-300 font-bold whitespace-nowrap shadow-xl">
                            🏯 {house.name} · 황족/황실/황제 전용
                          </div>
                        </div>
                      ) : (
                        <div className="cursor-pointer group flex flex-col items-center">
                          <div className="w-7 h-7 rounded-xl bg-indigo-600 border border-white shadow-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                            <Home className="w-3.5 h-3.5" />
                          </div>
                          <div className="hidden group-hover:block px-2 py-0.5 mt-0.5 rounded bg-slate-950/95 border border-indigo-400 text-[10px] text-indigo-300 font-bold whitespace-nowrap shadow-lg">
                            🏠 {house.name}
                          </div>
                        </div>
                      )}
                    </AdvancedMarker>
                  );
                })}

                {/* 5. Origin Marker with Green Start Icon */}
                <AdvancedMarker position={{ lat: originActiveLoc.lat, lng: originActiveLoc.lng }}>
                  <div className="flex flex-col items-center pointer-events-none transform -translate-y-8">
                    <div className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] shadow-xl border border-white whitespace-nowrap mb-0.5 flex items-center gap-1">
                      <span>🚩 출발</span>
                      <span className="text-[9px] opacity-80">({originActiveLoc.shortName || originActiveLoc.displayName})</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white shadow-xl animate-bounce">
                      <MapPin className="w-4 h-4 text-slate-950 fill-white" />
                    </div>
                  </div>
                </AdvancedMarker>

                {/* 6. Destination Marker with Red Finish Icon */}
                <AdvancedMarker position={{ lat: destActiveLoc.lat, lng: destActiveLoc.lng }}>
                  <div className="flex flex-col items-center pointer-events-none transform -translate-y-8">
                    <div className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-black text-[10px] shadow-xl border border-white whitespace-nowrap mb-0.5 flex items-center gap-1">
                      <span>🏁 목적지</span>
                      <span className="text-[9px] opacity-90">({destActiveLoc.shortName || destActiveLoc.displayName})</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-rose-600 border-2 border-white flex items-center justify-center text-white shadow-xl animate-pulse">
                      <Flag className="w-4 h-4 text-white fill-white" />
                    </div>
                  </div>
                </AdvancedMarker>

                {/* 6.5 Intercity Bus 6-Stop Numbered Pins */}
                {activeIntercityRoute &&
                  activeIntercityRoute.stops.map((stop, idx) => {
                    const stopThreshold = idx / Math.max(1, activeIntercityRoute.stops.length - 1);
                    const passed = progressT >= stopThreshold - 0.01;
                    return (
                      <AdvancedMarker
                        key={`intercity-pin-${stop.order}-${stop.name}`}
                        position={{ lat: stop.lat, lng: stop.lng }}
                      >
                        <div className="flex flex-col items-center pointer-events-none">
                          <div
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black shadow-lg border whitespace-nowrap mb-0.5 ${
                              passed
                                ? 'bg-emerald-500 text-slate-950 border-white'
                                : 'bg-rose-950/95 text-rose-100 border-rose-400'
                            }`}
                          >
                            🚌 {idx + 1}. {stop.name}
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-black shadow-xl ${
                              passed ? 'bg-emerald-500 text-slate-950' : 'bg-fuchsia-600 text-white'
                            }`}
                          >
                            {idx + 1}
                          </div>
                        </div>
                      </AdvancedMarker>
                    );
                  })}

                {/* 7. Car Driving Marker */}
                <AdvancedMarker position={{ lat: currentLat, lng: currentLng }}>
                  <div className="relative flex items-center justify-center">
                    {!isDaytime && (
                      <div
                        className="absolute w-48 h-48 pointer-events-none transition-transform"
                        style={{
                          transform: `rotate(${carHeading}deg) translateY(-65px)`,
                          background:
                            'radial-gradient(ellipse at 50% 100%, rgba(34, 211, 238, 0.45) 0%, rgba(254, 240, 138, 0.3) 35%, transparent 75%)',
                          clipPath: 'polygon(30% 100%, 70% 100%, 100% 0%, 0% 0%)',
                        }}
                      />
                    )}

                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-slate-900 border-2 border-cyan-400 shadow-2xl p-1 flex items-center justify-center transform -translate-y-1">
                      <img
                        src={activeCarImage}
                        alt="주행 차량"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </AdvancedMarker>

                {/* Floating Zoom In/Out Controller & Temple / Shaman / Restaurant Camera Focus */}
                <MapFocusController
                  focus={
                    selectedTemple
                      ? { lat: selectedTemple.lat, lng: selectedTemple.lng }
                      : selectedShamanHouse
                      ? { lat: selectedShamanHouse.lat, lng: selectedShamanHouse.lng }
                      : restaurantFocusCoords
                  }
                />
                <MapZoomController zoom={mapZoom} onZoomChange={setMapZoom} />
              </Map>
            </APIProvider>

            {/* Atmospheric Weather & Day/Night Visual Overlays (pointer-events-none) */}
            {effectiveWeatherCondition === 'rain' && (
              <div
                className="absolute inset-0 z-10 pointer-events-none overflow-hidden bg-gradient-to-b from-slate-950/35 via-sky-950/20 to-slate-900/35 shadow-[inset_0_0_50px_rgba(14,165,233,0.22)]"
                style={{ containerType: 'size' }}
              >
                {RAIN_DROPS.slice(0, activeRainDropsCount).map((drop) => (
                  <span
                    key={`rain-${drop.id}`}
                    className="absolute top-0 w-[1.5px] rounded-full bg-gradient-to-b from-transparent via-cyan-200/75 to-sky-100/95 animate-goyang-rain"
                    style={
                      {
                        left: `${drop.leftPct}%`,
                        height: `${drop.heightPx}px`,
                        opacity: drop.opacity,
                        animationDelay: `${drop.delaySec}s`,
                        animationDuration: `${(drop.durationSec / speedRainBoost).toFixed(2)}s`,
                        '--rain-drift': `${Math.round(drop.driftPx * speedRainBoost)}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}

                {(weatherData?.hasThunder || effectiveWeatherIntensity === 'heavy') && (
                  <div className="absolute inset-0 bg-sky-100/80 animate-goyang-thunder" />
                )}

                {/* Auto Windshield Wiper Blades along bottom glass edge */}
                <div className="absolute inset-x-0 bottom-0 h-16 overflow-hidden opacity-35">
                  <div
                    className="absolute bottom-0 left-[28%] w-1 h-24 rounded-full bg-gradient-to-t from-slate-950 via-slate-400 to-cyan-200/80 animate-goyang-wiper"
                    style={{
                      animationDuration:
                        effectiveWeatherIntensity === 'heavy' || speedKmH >= 80
                          ? '1.45s'
                          : '2.25s',
                    }}
                  />
                  <div
                    className="absolute bottom-0 left-[68%] w-1 h-24 rounded-full bg-gradient-to-t from-slate-950 via-slate-400 to-cyan-200/80 animate-goyang-wiper"
                    style={{
                      animationDuration:
                        effectiveWeatherIntensity === 'heavy' || speedKmH >= 80
                          ? '1.45s'
                          : '2.25s',
                    }}
                  />
                </div>
              </div>
            )}

            {effectiveWeatherCondition === 'snow' && (
              <div
                className="absolute inset-0 z-10 pointer-events-none overflow-hidden bg-gradient-to-b from-slate-200/10 via-indigo-950/20 to-sky-100/15 shadow-[inset_0_0_55px_rgba(224,242,254,0.3)]"
                style={{ containerType: 'size' }}
              >
                {SNOW_FLAKES.slice(0, activeSnowFlakesCount).map((flake) => (
                  <span
                    key={`snow-${flake.id}`}
                    className="absolute top-0 rounded-full bg-white/95 shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-goyang-snow"
                    style={
                      {
                        left: `${flake.leftPct}%`,
                        width: `${flake.sizePx}px`,
                        height: `${flake.sizePx}px`,
                        filter: flake.blurPx ? `blur(${flake.blurPx}px)` : undefined,
                        animationDelay: `${flake.delaySec}s`,
                        animationDuration: `${flake.durationSec}s`,
                        '--snow-sway-a': `${flake.swayA}px`,
                        '--snow-sway-b': `${flake.swayB}px`,
                        '--snow-sway-c': `${flake.swayC}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white/25 to-transparent" />
              </div>
            )}

            {effectiveWeatherCondition === 'cloudy' && (
              <div
                className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-500 ${
                  !isDaytime ? 'bg-slate-900/30' : 'bg-slate-500/15'
                }`}
              />
            )}

            {effectiveWeatherCondition === 'clear' && !isDaytime && (
              <div className="absolute inset-0 z-10 pointer-events-none bg-slate-950/20 transition-colors duration-500" />
            )}

            {/* Map Camera Free Exploration & Quick Mid-Drive Reroute Controls */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 flex-wrap max-w-[65%]">
              <button
                type="button"
                onClick={() => {
                  setFollowCar(!followCar);
                  if (!followCar) {
                    onSuccessNotice('내 차량 중심 카메라 추적 모드로 복귀했습니다.');
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xl backdrop-blur-md transition-all ${
                  followCar
                    ? 'bg-cyan-500 text-slate-950 font-black ring-2 ring-cyan-400'
                    : 'bg-slate-900/90 text-white border border-slate-700 hover:bg-slate-800'
                }`}
              >
                <Compass className={`w-3.5 h-3.5 ${followCar ? 'animate-spin' : ''}`} />
                <span>{followCar ? '내 차 시점 고정 중' : '📍 내 차 시점으로 복귀'}</span>
              </button>

              {/* Direct Mid-Drive Reroute Toggle on Map HUD */}
              <button
                type="button"
                onClick={() => {
                  const next = clickSelectionMode === 'reroute' ? 'none' : 'reroute';
                  setClickSelectionMode(next);
                  if (next === 'reroute') {
                    setFollowCar(false);
                    onSuccessNotice(
                      `↪️ 지도의 아무 곳이나 클릭하면 차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})에서 즉시 경로를 틉니다!`
                    );
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-xl backdrop-blur-md transition-all ${
                  clickSelectionMode === 'reroute'
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-white animate-pulse'
                    : 'bg-slate-900/90 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-950/90'
                }`}
                title="주행 중 지도 클릭 한 번으로 차량 현위치에서 새 목적지로 경로를 틉니다"
              >
                <CornerUpRight className="w-3.5 h-3.5" />
                <span>{clickSelectionMode === 'reroute' ? '새 목적지 클릭 대기 중...' : '경로 틀기 (지도 클릭)'}</span>
              </button>

              {/* District Badge */}
              <div className="px-2.5 py-1 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-700 text-xs font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>
                  {currentCarDistrict === '일산구'
                    ? '👑 발해 수도 일산구'
                    : currentCarDistrict === '덕양구'
                    ? '🛡️ 발해 덕양구'
                    : '🇰🇷 대한민국'}
                </span>
              </div>
            </div>

            {/* Active Map Click Selection Instruction Banner */}
            {clickSelectionMode !== 'none' && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-2xl bg-slate-950/95 border-2 border-amber-400 text-white shadow-2xl flex items-center gap-3 text-xs backdrop-blur-md max-w-[92%]">
                <span className="font-bold text-amber-300">
                  {clickSelectionMode === 'reroute'
                    ? `↪️ 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})에서 갈 곳을 지도에서 클릭하세요`
                    : clickSelectionMode === 'origin'
                    ? '🚩 지도에서 새 출발지를 클릭하세요'
                    : '🏁 지도에서 새 목적지를 클릭하세요'}
                </span>
                <button
                  type="button"
                  onClick={() => setClickSelectionMode('none')}
                  className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] shrink-0"
                >
                  취소
                </button>
              </div>
            )}

            {/* In-Map Cockpit Top Right Status HUD */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <div className="px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono text-cyan-300 font-bold flex items-center gap-1.5 shadow-lg">
                <span>
                  {effectiveWeatherCondition === 'rain'
                    ? '🌧️'
                    : effectiveWeatherCondition === 'snow'
                    ? '❄️'
                    : effectiveWeatherCondition === 'cloudy'
                    ? '☁️'
                    : isDaytime
                    ? '☀️'
                    : '🌙'}
                </span>
                <span>
                  {isDaytime ? '주간 모드' : '야간 헤드라이트'}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-amber-200">
                  {effectiveWeatherLabel}
                  {weatherData && !weatherOverrideCondition ? ` ${weatherData.temperatureC.toFixed(1)}°C` : ''}
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-400/30">
                  {lightingControlMode === 'weather_auto' ? '날씨자동' : '수동'}
                </span>
                {(effectiveWeatherCondition === 'rain' || effectiveWeatherCondition === 'snow') && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-extrabold border ${
                      effectiveWeatherCondition === 'rain'
                        ? 'bg-sky-500/25 text-sky-200 border-sky-400/50'
                        : 'bg-indigo-500/25 text-indigo-100 border-indigo-300/50'
                    }`}
                  >
                    {effectiveWeatherCondition === 'rain' ? '와이퍼 ON' : '눈길 감속'}
                  </span>
                )}
              </div>
            </div>

            {/* Click Pending Point Selection Prompt Modal */}
            {clickedPendingPoint && (
              <div className="absolute top-16 left-4 right-4 sm:left-auto sm:right-4 sm:w-88 p-4 rounded-2xl bg-slate-950/95 border-2 border-cyan-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>클릭한 지도 위치</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    clickedPendingPoint.territory === '발해제국'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                  }`}>
                    {clickedPendingPoint.territory === '발해제국'
                      ? `👑 발해제국 (${clickedPendingPoint.district || '일산구'})`
                      : '🇰🇷 대한민국'}
                  </span>
                </div>

                <div className="text-sm font-black text-white truncate">
                  {clickedPendingPoint.displayName}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  위도 {clickedPendingPoint.lat.toFixed(5)} · 경도 {clickedPendingPoint.lng.toFixed(5)}
                </div>

                {/* Primary Mid-Drive Reroute Action from Current Vehicle Coordinates */}
                <button
                  type="button"
                  onClick={() => {
                    const target = clickedPendingPoint;
                    setClickedPendingPoint(null);
                    rerouteFromCurrentPosition(target, {
                      autoStartIfStopped: true,
                      customNotice: `↪️ 차량 현위치 (${currentLat.toFixed(4)}, ${currentLng.toFixed(4)})에서 [${target.displayName}] 방면으로 경로를 틀어 출발합니다!`,
                    });
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-black text-xs flex flex-col items-center justify-center gap-0.5 shadow-lg"
                >
                  <span className="flex items-center gap-1.5">
                    <CornerUpRight className="w-4 h-4" />
                    <span>차량 현위치에서 여기로 경로 틀기</span>
                  </span>
                  <span className="text-[10px] font-mono opacity-80">
                    ({currentLat.toFixed(4)}, {currentLng.toFixed(4)}) ➔ {clickedPendingPoint.shortName || clickedPendingPoint.displayName}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIntercityRouteId(null);
                      setOriginActiveLoc(clickedPendingPoint);
                      setOriginQuery(clickedPendingPoint.shortName || clickedPendingPoint.displayName);
                      setClickedPendingPoint(null);
                      handleResetRoute();
                      onSuccessNotice(`🚩 출발지가 [${clickedPendingPoint.displayName}]로 설정되었습니다!`);
                    }}
                    className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 min-h-[40px] shadow"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>출발지로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = clickedPendingPoint;
                      setClickedPendingPoint(null);
                      applyNewDestination(target, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `↪️ 차량 현위치에서 [${target.displayName}] 방면으로 경로가 변경되었습니다!`
                            : `🏁 목적지가 [${target.displayName}]로 설정되었습니다!`,
                      });
                    }}
                    className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1 min-h-[40px] shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>목적지로 설정</span>
                  </button>
                </div>

                {/* Developer Click to Register House (User requirement: "개발자가 장소를 클릭해서 주거지 등록 기능 추가") */}
                {isDeveloper && clickedPendingPoint.territory === '발해제국' && (
                  <button
                    type="button"
                    onClick={() => handleOpenDevHouseModal(clickedPendingPoint)}
                    className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors shadow"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>[개발자] 이 위치에 주거지(집) 등록하기 🏠</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setClickedPendingPoint(null)}
                  className="w-full py-1 text-center text-slate-400 hover:text-white text-xs"
                >
                  닫기
                </button>
              </div>
            )}

            {/* Selected Imperial Cinema (황립영화관) View Modal */}
            {selectedCinemaOpen && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-rose-500 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <Film className="w-4 h-4 text-rose-400" />
                    <span>대발해제국 황립영화관</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold">
                      👑 수도 일산구
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedCinemaOpen(false)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-1.5">
                    <span>🎬 수도 일산 황립영화관 (본관)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    발해제국 수도 일산구 중앙로 1275 (호수공원·정발산 문화지구)
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-gradient-to-r from-rose-950/70 to-amber-950/50 border border-rose-500/30 text-xs space-y-1">
                  <span className="text-[10px] font-bold text-amber-300 uppercase">상영 시설 안내</span>
                  <p className="text-[11px] text-slate-200">
                    IMAX 황실 대극장 · 4DX 모션관 · 돌비 애트모스 관 · 전계급 개방
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-slate-800 pt-2">
                  <span className="text-[11px] font-black text-rose-300 block">
                    🎟️ 현재 절찬 상영작 (즉시 예매·관람)
                  </span>
                  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {[
                      { title: '대발해의 서막: 행주성', hall: 'IMAX 황실관', price: 18000, icon: '👑' },
                      { title: '일산 서킷: 아스팔트 300', hall: '4DX 모션관', price: 16000, icon: '🏎️' },
                      { title: '한강 야경의 전설', hall: '돌비 애트모스', price: 15000, icon: '🌙' },
                      { title: '호수공원 오후의 로맨스', hall: '2D 일반/로얄관', price: 12000, icon: '🎞️' },
                    ].map((movie) => (
                      <div
                        key={movie.title}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base shrink-0">{movie.icon}</span>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate text-[11px]">{movie.title}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {movie.hall} · {isDeveloper ? '황제 국고 무료' : `${movie.price.toLocaleString()}원`}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = spendLeisureTime('leisure-hwanglip-cinema', movie.price);
                            onSuccessNotice(
                              res.success
                                ? `🎬 [황립영화관] '${movie.title}' (${movie.hall}) 관람 완료! ${res.message}`
                                : res.message
                            );
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black text-[10px] shrink-0"
                        >
                          관람하기
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: 37.6615,
                        lng: 126.7685,
                        displayName: '황립영화관 (발해수도 일산 대극장)',
                        shortName: '황립영화관',
                        roadName: '중앙로 1275 (일산 문화광장)',
                        territory: '발해제국',
                        district: '일산구',
                      };
                      setSelectedCinemaOpen(false);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? '🎬 차량 현위치에서 [수도 일산 황립영화관]으로 경로를 변경했습니다!'
                            : '🎬 목적지가 [수도 일산 황립영화관]으로 설정되었습니다!',
                      });
                    }}
                    className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const originPoint: GoyangLocationPoint = {
                        lat: 37.6615,
                        lng: 126.7685,
                        displayName: '황립영화관 (발해수도 일산 대극장)',
                        shortName: '황립영화관',
                        roadName: '중앙로 1275 (일산 문화광장)',
                        territory: '발해제국',
                        district: '일산구',
                      };
                      setOriginActiveLoc(originPoint);
                      setOriginQuery('황립영화관');
                      setSelectedCinemaOpen(false);
                      handleResetRoute();
                      onSuccessNotice('🚩 출발지가 [수도 일산 황립영화관]으로 설정되었습니다!');
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl"
                  >
                    출발지로 설정
                  </button>
                </div>
              </div>
            )}

            {/* Selected National Certified Buddhist Temple Popup */}
            {selectedTemple && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[27rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-amber-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                    <span>☸️</span>
                    <span>{selectedTemple.designation}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold">
                      {selectedTemple.district === '일산구' ? '👑 수도 일산구' : '🛡️ 덕양구'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedTemple(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-1.5">
                    <span>🪷 {selectedTemple.name}</span>
                  </h3>
                  {selectedTemple.certAuthority && (
                    <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-[10px] font-bold text-emerald-300">
                      🏛️ {selectedTemple.certAuthority}
                    </span>
                  )}
                  <p className="text-xs text-slate-400 mt-1">{selectedTemple.address}</p>
                </div>

                <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-950/70 to-slate-900 border border-amber-500/35 text-xs space-y-1">
                  <span className="text-[10px] font-bold text-amber-300 uppercase">
                    {selectedTemple.sect} · {selectedTemple.mainHall}
                  </span>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    {selectedTemple.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedTemple.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-2 py-0.5 rounded-lg bg-slate-900 border border-amber-500/30 text-[10px] text-amber-200 font-semibold"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleRouteToTemple(selectedTemple, true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
                >
                  <Navigation className="w-4 h-4" />
                  <span>🚗 절 찾아가서 기도하기 (내비 출발 · 도착 +50 보너스)</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const targetTemple = selectedTemple;
                      setSelectedTemple(null);
                      setTemplePrayerResult(null);
                      if (buddhistLifestyle.soundAlertEnabled) {
                        playBuddhistBellSound(false);
                      }
                      setTempleSanctuaryModal({ temple: targetTemple, arrivedByDrive: false });
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-amber-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1 border border-amber-500/35"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>법당 기도실 열기</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const originPoint: GoyangLocationPoint = {
                        lat: selectedTemple.lat,
                        lng: selectedTemple.lng,
                        displayName: selectedTemple.name,
                        shortName: selectedTemple.shortName,
                        roadName: selectedTemple.address,
                        territory: '발해제국',
                        district: selectedTemple.district,
                      };
                      setOriginActiveLoc(originPoint);
                      setOriginQuery(selectedTemple.shortName);
                      setSelectedTemple(null);
                      handleResetRoute();
                      onSuccessNotice(`🚩 출발지가 [${selectedTemple.shortName}]로 설정되었습니다!`);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs rounded-xl"
                  >
                    출발지로 설정
                  </button>
                </div>
              </div>
            )}

            {/* Selected Shaman House Popup (In-person Saju / Tarot / Shaman Divination) */}
            {selectedShamanHouse && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[27rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-rose-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-rose-300">
                    <span>🔮</span>
                    <span>발해제국 등록 무당집 · 현장 사주·타로</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-400/40 text-[10px] font-bold">
                      {selectedShamanHouse.district === '일산구' ? '👑 수도 일산구' : '🛡️ 덕양구'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedShamanHouse(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-1.5">
                    <span>🏮 {selectedShamanHouse.name}</span>
                  </h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/40 text-[10px] font-bold text-purple-200">
                      👤 {selectedShamanHouse.masterName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-[10px] font-bold text-emerald-300">
                      ✨ 현장 방문 시 복채 20% 할인 ({Math.round(selectedShamanHouse.feeKRW * 0.8).toLocaleString()}원)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">{selectedShamanHouse.address}</p>
                </div>

                <div className="p-2.5 rounded-xl bg-gradient-to-r from-rose-950/70 via-purple-950/40 to-slate-900 border border-rose-500/35 text-xs space-y-1">
                  <span className="text-[10px] font-bold text-rose-300 uppercase">
                    전문 분야 · {selectedShamanHouse.badge}
                  </span>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    {selectedShamanHouse.specialty} · 현재 차량에서 거리 약{' '}
                    <span className="font-mono font-bold text-cyan-300">
                      {calcCoordDistanceKm(
                        currentLat,
                        currentLng,
                        selectedShamanHouse.lat,
                        selectedShamanHouse.lng
                      ).toFixed(2)}
                      km
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRouteToShamanHouse(selectedShamanHouse, true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-rose-500 via-purple-500 to-rose-500 hover:from-rose-400 hover:to-purple-400 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
                >
                  <Navigation className="w-4 h-4" />
                  <span>🚗 점집 찾아가서 현장 사주·타로 보기 (도착 시 자동 오픈)</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const targetHouse = selectedShamanHouse;
                      setSelectedShamanHouse(null);
                      playShamanBellSound();
                      onOpenShamanFortune?.({
                        houseId: targetHouse.id,
                        tab: getDefaultFortuneTabForHouse(targetHouse),
                        onsite: true,
                      });
                    }}
                    className="w-full py-2 bg-rose-950/70 hover:bg-rose-900 text-rose-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1 border border-rose-400/40"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                    <span>지금 현장 점사·사주타로</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const short = selectedShamanHouse.name.split(' (')[0];
                      const originPoint: GoyangLocationPoint = {
                        lat: selectedShamanHouse.lat,
                        lng: selectedShamanHouse.lng,
                        displayName: selectedShamanHouse.name,
                        shortName: short,
                        roadName: selectedShamanHouse.address,
                        territory: '발해제국',
                        district: selectedShamanHouse.district,
                      };
                      setOriginActiveLoc(originPoint);
                      setOriginQuery(short);
                      setSelectedShamanHouse(null);
                      handleResetRoute();
                      onSuccessNotice(`🚩 출발지가 [${short}]로 설정되었습니다!`);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs rounded-xl"
                  >
                    출발지로 설정
                  </button>
                </div>
              </div>
            )}

            {/* Selected Google Maps Goyang-si Restaurant Detail & Uber Eats Dispatch Modal */}
            {selectedGoogleRestaurant && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-[#06C167] backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-[#06C167]">
                    <Utensils className="w-4 h-4" />
                    <span>구글지도 고양시 등록 맛집 · Uber Eats</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-[#06C167]/20 text-emerald-300 border border-[#06C167]/40 text-[10px] font-bold">
                      {selectedGoogleRestaurant.district === '일산구' ? '👑 수도 일산구' : '🛡️ 덕양구'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedGoogleRestaurant(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2 flex-wrap">
                    <span>{selectedGoogleRestaurant.name}</span>
                    {selectedGoogleRestaurant.rating && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 font-mono flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{selectedGoogleRestaurant.rating.toFixed(1)}</span>
                        {selectedGoogleRestaurant.userRatingCount && (
                          <span className="text-[10px] text-slate-300">
                            ({selectedGoogleRestaurant.userRatingCount.toLocaleString()})
                          </span>
                        )}
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-emerald-300 font-semibold mt-0.5">
                    {selectedGoogleRestaurant.categoryLabel}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedGoogleRestaurant.address}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400">Powered by Google Maps</span>
                  {selectedGoogleRestaurant.googleMapsURI && (
                    <a
                      href={selectedGoogleRestaurant.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 hover:text-cyan-200 font-bold flex items-center gap-1 underline"
                    >
                      <span>Google 지도에서 보기</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleOrderUberEatsFromRestaurant(selectedGoogleRestaurant)}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#06C167] hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>🥡 이 맛집 우버잇츠 배달 콜 수락하고 돈 벌기</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedGoogleRestaurant.lat,
                        lng: selectedGoogleRestaurant.lng,
                        displayName: selectedGoogleRestaurant.name,
                        shortName: selectedGoogleRestaurant.name,
                        roadName: selectedGoogleRestaurant.address,
                        territory: '발해제국',
                        district: selectedGoogleRestaurant.district,
                      };
                      setSelectedGoogleRestaurant(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `🍽️ 차량 현위치에서 [${selectedGoogleRestaurant.name}]로 경로를 변경했습니다!`
                            : `🍽️ 목적지가 [${selectedGoogleRestaurant.name}]로 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const originPoint: GoyangLocationPoint = {
                        lat: selectedGoogleRestaurant.lat,
                        lng: selectedGoogleRestaurant.lng,
                        displayName: selectedGoogleRestaurant.name,
                        shortName: selectedGoogleRestaurant.name,
                        roadName: selectedGoogleRestaurant.address,
                        territory: '발해제국',
                        district: selectedGoogleRestaurant.district,
                      };
                      setOriginActiveLoc(originPoint);
                      setOriginQuery(selectedGoogleRestaurant.name);
                      setSelectedGoogleRestaurant(null);
                      handleResetRoute();
                      onSuccessNotice(`🚩 출발지가 [${selectedGoogleRestaurant.name}]로 설정되었습니다!`);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs rounded-xl"
                  >
                    출발지로 설정
                  </button>
                </div>
              </div>
            )}

            {/* Selected House / Royal Palace View Modal */}
            {selectedHouseView && (
              <div
                className={`absolute top-16 left-4 right-4 sm:left-auto sm:right-4 sm:w-88 p-4 rounded-2xl bg-slate-950/95 border-2 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in ${
                  selectedHouseView.houseType === '궁전' ? 'border-amber-400' : 'border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex items-center gap-1.5 text-xs font-bold ${
                      selectedHouseView.houseType === '궁전' ? 'text-amber-300' : 'text-indigo-300'
                    }`}
                  >
                    {selectedHouseView.houseType === '궁전' ? (
                      <Crown className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Home className="w-4 h-4 text-indigo-400" />
                    )}
                    <span>
                      {selectedHouseView.houseType === '궁전'
                        ? '대발해제국 황실 궁전'
                        : '발해제국 주거지 정보'}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedHouseView.houseType === '궁전'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : 'bg-indigo-500/20 text-indigo-300'
                    }`}
                  >
                    {selectedHouseView.district} ({selectedHouseView.houseType})
                  </span>
                </div>

                {selectedHouseView.imageUrl && (
                  <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-amber-400/40">
                    <img
                      src={selectedHouseView.imageUrl}
                      alt={selectedHouseView.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {selectedHouseView.allowedRanks && selectedHouseView.allowedRanks.length > 0 && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] shadow">
                        👑 황족·황실·황제 계급 전용 거주 가능
                      </span>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-black text-white">{selectedHouseView.name}</h3>
                  <p className="text-xs text-slate-400">{selectedHouseView.address}</p>
                </div>

                <div className="p-2.5 bg-slate-900 rounded-xl flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">{selectedHouseView.areaPyeong}평</span>
                  <span
                    className={`font-extrabold text-sm ${
                      selectedHouseView.houseType === '궁전' ? 'text-amber-300' : 'text-indigo-300'
                    }`}
                  >
                    {getEffectiveHousePrice(selectedHouseView).toLocaleString()}원
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedHouseView.lat,
                        lng: selectedHouseView.lng,
                        displayName: selectedHouseView.name,
                        shortName: selectedHouseView.name.split(' ')[0],
                        roadName: selectedHouseView.address,
                        territory: '발해제국',
                        district: selectedHouseView.district,
                      };
                      setSelectedHouseView(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `🏁 차량 현위치에서 [${selectedHouseView.name}]로 경로를 변경했습니다!`
                            : `🏁 목적지가 [${selectedHouseView.name}]로 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedHouseView(null)}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl"
                  >
                    닫기
                  </button>
                </div>
              </div>
            )}

            {/* Selected Gas Station View Modal */}
            {selectedGasStation && (
              <div className="absolute top-16 left-4 right-4 sm:left-auto sm:right-4 sm:w-84 p-4 rounded-2xl bg-slate-950/95 border-2 border-amber-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <Fuel className="w-4 h-4 text-amber-400" />
                    <span>발해제국 공식 주유소</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                    {selectedGasStation.brand} ({selectedGasStation.district})
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedGasStation.name}</h3>
                  <p className="text-xs text-slate-400">{selectedGasStation.roadName}</p>
                </div>

                <div className="p-2.5 bg-slate-900 rounded-xl flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">휘발유 리터당</span>
                  <span className="font-extrabold text-amber-300 text-sm">
                    {selectedGasStation.gasolinePricePerLiter.toLocaleString()}원 / L
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedGasStation.lat,
                        lng: selectedGasStation.lng,
                        displayName: selectedGasStation.name,
                        shortName: selectedGasStation.name.split(' ')[0],
                        roadName: selectedGasStation.roadName,
                        territory: selectedGasStation.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedGasStation.district,
                      };
                      setSelectedGasStation(null);
                      applyNewDestination(destPoint, {
                        dismissLowFuel: true,
                        customNotice:
                          isPlaying || progressT > 0
                            ? `⛽ 차량 현위치에서 [${selectedGasStation.name}] (으)로 경로를 변경했습니다!`
                            : `⛽ [${selectedGasStation.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const gsId = selectedGasStation.id;
                      setSelectedGasStation(null);
                      openStationVisitModal('gas', gsId);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl"
                  >
                    주유소 방문 (결제)
                  </button>
                </div>
              </div>
            )}

            {/* Selected EV Charging Station View Modal */}
            {selectedEVStation && (
              <div className="absolute top-16 left-4 right-4 sm:left-auto sm:right-4 sm:w-84 p-4 rounded-2xl bg-slate-950/95 border-2 border-emerald-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span>발해제국 초고속 전기차 충전소</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    {selectedEVStation.speedKw || 350}kW 급속 ({selectedEVStation.district})
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedEVStation.name}</h3>
                  <p className="text-xs text-slate-400">{selectedEVStation.roadName || selectedEVStation.address}</p>
                </div>

                <div className="p-2.5 bg-slate-900 rounded-xl flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">충전 요금 (급속)</span>
                  <span className="font-extrabold text-emerald-300 text-sm">
                    {selectedEVStation.pricePerKWh.toLocaleString()}원 / kWh
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedEVStation.lat,
                        lng: selectedEVStation.lng,
                        displayName: selectedEVStation.name,
                        shortName: selectedEVStation.name.split(' ')[0],
                        roadName: selectedEVStation.roadName || selectedEVStation.address,
                        territory: selectedEVStation.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedEVStation.district,
                      };
                      setSelectedEVStation(null);
                      applyNewDestination(destPoint, {
                        dismissLowFuel: true,
                        customNotice:
                          isPlaying || progressT > 0
                            ? `⚡ 차량 현위치에서 [${selectedEVStation.name}] (으)로 경로를 변경했습니다!`
                            : `⚡ [${selectedEVStation.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const evId = selectedEVStation.id;
                      setSelectedEVStation(null);
                      openStationVisitModal('ev', evId);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs rounded-xl"
                  >
                    충전소 방문 (결제)
                  </button>
                </div>
              </div>
            )}

            {/* Selected Repair Shop View Modal */}
            {selectedRepairShop && (
              <div className="absolute top-16 left-4 right-4 sm:left-auto sm:right-4 sm:w-88 p-4 rounded-2xl bg-slate-950/95 border-2 border-sky-400 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                    <Wrench className="w-4 h-4 text-sky-400" />
                    <span>발해제국 공식 자동차 정비소</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                      {selectedRepairShop.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedRepairShop(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedRepairShop.name}</h3>
                  <p className="text-[11px] text-sky-300 font-semibold mt-0.5">{selectedRepairShop.specialty}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedRepairShop.address}</p>
                </div>

                <div className="p-2.5 bg-slate-900 rounded-xl space-y-1 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">정기 점검 / 소모품</span>
                    <span className="font-bold text-sky-300">
                      {isDeveloper ? '무료' : `${selectedRepairShop.checkupFeeKRW.toLocaleString()}원`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">프리미엄 풀 오버홀</span>
                    <span className="font-bold text-emerald-300">
                      {isDeveloper ? '무료' : `${selectedRepairShop.overhaulFeeKRW.toLocaleString()}원`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleRouteToNearestRepairShop(selectedRepairShop)}
                    className="w-full py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>정비소 길안내</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const rsId = selectedRepairShop.id;
                      setSelectedRepairShop(null);
                      openRepairShopModal(rsId);
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>정비소 입고하기</span>
                  </button>
                </div>
              </div>
            )}

            {/* Selected McDonald's Store View Modal */}
            {selectedMcDonald && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-red-500 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={MCDONALD_LOGO_PATH}
                      alt="맥도날드"
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-xs font-bold text-red-400">맥도날드 공식 매장</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {selectedMcDonald.isDriveThru && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                        🚗 DT
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold">
                      {selectedMcDonald.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedMcDonald(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedMcDonald.name}</h3>
                  <p className="text-xs text-slate-400">{selectedMcDonald.address}</p>
                </div>

                <div className="p-2 bg-slate-900 rounded-xl space-y-1 text-xs">
                  <span className="text-slate-400 font-bold text-[10px] uppercase">대표 추천 메뉴</span>
                  <p className="text-amber-300 font-semibold text-xs">{selectedMcDonald.menuSpecial}</p>
                </div>

                {/* Store Menu List */}
                <div className="space-y-2 border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-red-400">🍔 맥도날드 전체 메뉴판 (즉시 주문)</span>
                    <span className="text-[10px] text-slate-400">
                      {FAST_FOOD_MENUS.filter((m) => m.brand === '맥도날드').length}종
                    </span>
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === '맥도날드').map((m) => m.category)))].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStoreMenuCategory(cat)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${
                            storeMenuCategory === cat ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                    {FAST_FOOD_MENUS.filter(
                      (m) => m.brand === '맥도날드' && (storeMenuCategory === '전체' || m.category === storeMenuCategory)
                    ).map((menu) => (
                      <div
                        key={menu.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base shrink-0">{menu.icon}</span>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate text-[11px]">{menu.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {menu.category} · {menu.price.toLocaleString()}원
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = orderDriveThruMenu(selectedMcDonald.name, '맥도날드', menu.name, menu.price);
                            onSuccessNotice(res.message);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-black text-[10px] shrink-0"
                        >
                          주문
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedMcDonald.lat,
                        lng: selectedMcDonald.lng,
                        displayName: selectedMcDonald.name,
                        shortName: selectedMcDonald.name.replace('맥도날드 ', ''),
                        roadName: selectedMcDonald.address,
                        territory: selectedMcDonald.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedMcDonald.district,
                      };
                      setSelectedMcDonald(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `🍟 차량 현위치에서 [${selectedMcDonald.name}] (으)로 경로를 변경했습니다!`
                            : `🍟 [${selectedMcDonald.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const q =
                        deliveryQuests.find((item) => item.storeId === selectedMcDonald.id && item.status === 'available') ||
                        deliveryQuests.find((item) => item.status === 'available');
                      if (q) {
                        handleAcceptDeliveryQuest(q);
                      } else {
                        onSuccessNotice('현재 이 매장의 새로운 배달 주문이 모두 배차되었습니다.');
                      }
                      setSelectedMcDonald(null);
                    }}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>배달 주문 픽업</span>
                  </button>
                </div>
              </div>
            )}

            {/* Selected Burger King Store View Modal */}
            {selectedBurgerKing && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-amber-500 backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={BURGER_KING_LOGO_PATH}
                      alt="버거킹"
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-xs font-bold text-amber-400">버거킹 공식 매장</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {selectedBurgerKing.isDriveThru && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                        🚗 DT
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                      {selectedBurgerKing.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedBurgerKing(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedBurgerKing.name}</h3>
                  <p className="text-xs text-slate-400">{selectedBurgerKing.address}</p>
                </div>

                <div className="p-2 bg-slate-900 rounded-xl space-y-1 text-xs">
                  <span className="text-slate-400 font-bold text-[10px] uppercase">대표 추천 메뉴</span>
                  <p className="text-amber-300 font-semibold text-xs">{selectedBurgerKing.menuSpecial}</p>
                </div>

                {/* Store Menu List */}
                <div className="space-y-2 border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-amber-400">👑 버거킹 전체 메뉴판 (즉시 주문)</span>
                    <span className="text-[10px] text-slate-400">
                      {FAST_FOOD_MENUS.filter((m) => m.brand === '버거킹').length}종
                    </span>
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === '버거킹').map((m) => m.category)))].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStoreMenuCategory(cat)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${
                            storeMenuCategory === cat ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                    {FAST_FOOD_MENUS.filter(
                      (m) => m.brand === '버거킹' && (storeMenuCategory === '전체' || m.category === storeMenuCategory)
                    ).map((menu) => (
                      <div
                        key={menu.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base shrink-0">{menu.icon}</span>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate text-[11px]">{menu.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {menu.category} · {menu.price.toLocaleString()}원
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = orderDriveThruMenu(selectedBurgerKing.name, '버거킹', menu.name, menu.price);
                            onSuccessNotice(res.message);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] shrink-0"
                        >
                          주문
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedBurgerKing.lat,
                        lng: selectedBurgerKing.lng,
                        displayName: selectedBurgerKing.name,
                        shortName: selectedBurgerKing.name.replace('버거킹 ', ''),
                        roadName: selectedBurgerKing.address,
                        territory: selectedBurgerKing.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedBurgerKing.district,
                      };
                      setSelectedBurgerKing(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `🍔 차량 현위치에서 [${selectedBurgerKing.name}] (으)로 경로를 변경했습니다!`
                            : `🍔 [${selectedBurgerKing.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const q =
                        deliveryQuests.find((item) => item.storeId === selectedBurgerKing.id && item.status === 'available') ||
                        deliveryQuests.find((item) => item.status === 'available');
                      if (q) {
                        handleAcceptDeliveryQuest(q);
                      } else {
                        onSuccessNotice('현재 버거킹의 새로운 배달 주문이 모두 배차되었습니다.');
                      }
                      setSelectedBurgerKing(null);
                    }}
                    className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>배달 주문 픽업</span>
                  </button>
                </div>
              </div>
            )}

            {/* Selected Starbucks Store View Modal */}
            {selectedStarbucks && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-[#00704A] backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={STARBUCKS_LOGO_PATH}
                      alt="스타벅스"
                      className="w-6 h-6 object-contain rounded-full bg-white p-0.5"
                    />
                    <span className="text-xs font-bold text-emerald-400">스타벅스 공식 매장</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {selectedStarbucks.isDriveThru && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                        🚗 DT
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      {selectedStarbucks.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedStarbucks(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedStarbucks.name}</h3>
                  <p className="text-xs text-slate-400">{selectedStarbucks.address}</p>
                </div>

                <div className="p-2 bg-slate-900 rounded-xl space-y-1 text-xs border border-emerald-900/50">
                  <span className="text-slate-400 font-bold text-[10px] uppercase">대표 추천 음료 &amp; 푸드</span>
                  <p className="text-emerald-300 font-semibold text-xs">{selectedStarbucks.menuSpecial}</p>
                </div>

                {/* Store Menu List */}
                <div className="space-y-2 border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-emerald-400">☕ 스타벅스 전체 메뉴판 (즉시 주문)</span>
                    <span className="text-[10px] text-slate-400">
                      {FAST_FOOD_MENUS.filter((m) => m.brand === '스타벅스').length}종
                    </span>
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === '스타벅스').map((m) => m.category)))].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStoreMenuCategory(cat)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${
                            storeMenuCategory === cat ? 'bg-[#00704A] text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                    {FAST_FOOD_MENUS.filter(
                      (m) => m.brand === '스타벅스' && (storeMenuCategory === '전체' || m.category === storeMenuCategory)
                    ).map((menu) => (
                      <div
                        key={menu.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base shrink-0">{menu.icon}</span>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate text-[11px]">{menu.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {menu.category} · {menu.price.toLocaleString()}원
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = orderDriveThruMenu(selectedStarbucks.name, '스타벅스', menu.name, menu.price);
                            onSuccessNotice(res.message);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#00704A] hover:bg-[#008257] text-white font-black text-[10px] shrink-0"
                        >
                          주문
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedStarbucks.lat,
                        lng: selectedStarbucks.lng,
                        displayName: selectedStarbucks.name,
                        shortName: selectedStarbucks.name.replace('스타벅스 ', ''),
                        roadName: selectedStarbucks.address,
                        territory: selectedStarbucks.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedStarbucks.district,
                      };
                      setSelectedStarbucks(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `☕ 차량 현위치에서 [${selectedStarbucks.name}] (으)로 경로를 변경했습니다!`
                            : `☕ [${selectedStarbucks.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-[#00704A] hover:bg-[#008257] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const q =
                        deliveryQuests.find((item) => item.storeId === selectedStarbucks.id && item.status === 'available') ||
                        deliveryQuests.find((item) => item.storeName.includes('스타벅스') && item.status === 'available') ||
                        deliveryQuests.find((item) => item.status === 'available');
                      if (q) {
                        handleAcceptDeliveryQuest(q);
                      } else {
                        onSuccessNotice('현재 스타벅스 딜리버스 대기 주문이 모두 배차되었습니다.');
                      }
                      setSelectedStarbucks(null);
                    }}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>딜리버스 픽업</span>
                  </button>
                </div>
              </div>
            )}

            {/* Selected Daiso Store View Modal */}
            {selectedDaiso && (
              <div className="absolute top-14 left-4 right-4 sm:left-auto sm:right-4 sm:w-[26rem] p-4 rounded-2xl bg-slate-950/95 border-2 border-[#e60012] backdrop-blur-md shadow-2xl text-white space-y-3 z-30 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={DAISO_LOGO_PATH}
                      alt="다이소"
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 object-contain rounded-md bg-[#e60012]"
                    />
                    <span className="text-xs font-bold text-red-400">다이소 공식 매장 (국민가게)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold">
                      {selectedDaiso.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedDaiso(null)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-white">{selectedDaiso.name}</h3>
                  <p className="text-xs text-slate-400">{selectedDaiso.address}</p>
                </div>

                <div className="p-2 bg-slate-900 rounded-xl space-y-1 text-xs border border-red-900/50">
                  <span className="text-slate-400 font-bold text-[10px] uppercase">매장 베스트 코너 &amp; 특화 품목</span>
                  <p className="text-red-300 font-semibold text-xs">{selectedDaiso.menuSpecial}</p>
                </div>

                {/* Daiso Store Catalog */}
                <div className="space-y-2 border-t border-slate-800 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-red-400">🛍️ 다이소 균일가 상품 (1,000~5,000원)</span>
                    <span className="text-[10px] text-slate-400">
                      {FAST_FOOD_MENUS.filter((m) => m.brand === '다이소').length}종
                    </span>
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {['전체', ...Array.from(new Set(FAST_FOOD_MENUS.filter((m) => m.brand === '다이소').map((m) => m.category)))].map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStoreMenuCategory(cat)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap ${
                            storeMenuCategory === cat ? 'bg-[#e60012] text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                    {FAST_FOOD_MENUS.filter(
                      (m) => m.brand === '다이소' && (storeMenuCategory === '전체' || m.category === storeMenuCategory)
                    ).map((menu) => (
                      <div
                        key={menu.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base shrink-0">{menu.icon}</span>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate text-[11px]">{menu.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {menu.category} · {menu.price.toLocaleString()}원
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const res = orderDriveThruMenu(selectedDaiso.name, '다이소', menu.name, menu.price);
                            onSuccessNotice(res.message);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#e60012] hover:bg-red-500 text-white font-black text-[10px] shrink-0"
                        >
                          구매
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const destPoint: GoyangLocationPoint = {
                        lat: selectedDaiso.lat,
                        lng: selectedDaiso.lng,
                        displayName: selectedDaiso.name,
                        shortName: selectedDaiso.name.replace('다이소 ', ''),
                        roadName: selectedDaiso.address,
                        territory: selectedDaiso.district === '대한민국' ? '대한민국' : '발해제국',
                        district: selectedDaiso.district,
                      };
                      setSelectedDaiso(null);
                      applyNewDestination(destPoint, {
                        customNotice:
                          isPlaying || progressT > 0
                            ? `🛍️ 차량 현위치에서 [${selectedDaiso.name}] (으)로 경로를 변경했습니다!`
                            : `🛍️ [${selectedDaiso.name}] (으)로 경로가 설정되었습니다!`,
                      });
                    }}
                    className="w-full py-2 bg-[#e60012] hover:bg-red-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>여기로 경로 설정</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const q =
                        deliveryQuests.find((item) => item.storeId === selectedDaiso.id && item.status === 'available') ||
                        deliveryQuests.find((item) => item.storeName.includes('다이소') && item.status === 'available') ||
                        deliveryQuests.find((item) => item.status === 'available');
                      if (q) {
                        handleAcceptDeliveryQuest(q);
                      } else {
                        onSuccessNotice('현재 다이소 오늘배송 대기 주문이 모두 배차되었습니다.');
                      }
                      setSelectedDaiso(null);
                    }}
                    className="w-full py-2 bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>오늘배송 픽업</span>
                  </button>
                </div>
              </div>
            )}

            {/* Border Crossing Notification Banner */}
            {borderCrossingNotice && (
              <div className="absolute inset-x-4 top-16 z-30 p-4 rounded-2xl bg-amber-950/95 border-2 border-amber-400 backdrop-blur-md text-white shadow-2xl flex items-center justify-between gap-3 animate-in zoom-in-95">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-7 h-7 text-amber-400 animate-pulse shrink-0" />
                  <div>
                    <div className="font-extrabold text-sm text-amber-300">
                      🛂 [발해제국 ↔ 대한민국 국경 세관 검문소 통과]
                    </div>
                    <div className="text-xs text-slate-200">
                      {borderCrossingNotice.from} ➔ {borderCrossingNotice.to} 출입국 심사 완료!{' '}
                      {borderCrossingNotice.tax === 0 ? (
                        <span className="text-amber-300 font-bold">
                          👑 [황실 품계 특권] 국경 통과세 전액 면제 (0원)!
                        </span>
                      ) : (
                        <>
                          국경세 <strong>{borderCrossingNotice.tax.toLocaleString()}원</strong>이 정상 납부되었습니다.
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBorderCrossingNotice(null)}
                  className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow"
                >
                  확인
                </button>
              </div>
            )}

            {/* Breakdown Alert Overlay on Map */}
            {breakdownAlertModal && (
              <div className="absolute inset-x-4 top-16 z-30 p-4 sm:p-5 rounded-2xl bg-slate-950/95 border-2 border-rose-500 backdrop-blur-md text-white shadow-2xl space-y-3 animate-in zoom-in-95">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 animate-pulse">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono font-bold">
                          {breakdownAlertModal.code} · {breakdownAlertModal.severity}
                        </span>
                        <span className="text-[11px] text-amber-300 font-bold">
                          {breakdownAlertModal.requiresStop ? '즉시 정차 고장' : '출력 제한 경고'}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-white mt-0.5">
                        {breakdownAlertModal.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBreakdownAlertModal(null)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                  <p className="text-slate-200">{breakdownAlertModal.description}</p>
                  <p className="text-rose-300 font-bold">증상: {breakdownAlertModal.symptom}</p>
                  <p className="text-amber-300 font-mono font-bold">
                    예상 수리비: {isDeveloper ? '0원 (황제 국고 지원)' : `${breakdownAlertModal.repairCostKRW.toLocaleString()}원`}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleTowToRepairShop(sortedRepairShops[0].id)}
                    className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <Truck className="w-4 h-4" />
                    <span>긴급 견인 호출 ({isDeveloper ? '무료' : '60,000원'})</span>
                  </button>
                  {!breakdownAlertModal.requiresStop && (
                    <button
                      type="button"
                      onClick={() => {
                        setBreakdownAlertModal(null);
                        handleRouteToNearestRepairShop(sortedRepairShops[0]);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>정비소 길안내 (50km/h)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setBreakdownAlertModal(null);
                      openRepairShopModal(sortedRepairShops[0].id);
                    }}
                    className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>출동/정비소 수리 진행</span>
                  </button>
                </div>
              </div>
            )}

            {/* Arrival Celebration HUD */}
            {isArrived && (
              <div className="absolute inset-x-4 top-20 z-20 p-5 rounded-2xl bg-emerald-950/95 border-2 border-emerald-400 backdrop-blur-md text-center text-white space-y-2 shadow-2xl animate-in zoom-in-95">
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-lg">
                  <Flag className="w-6 h-6 animate-bounce" />
                  <span>내비게이션 목적지 [{destActiveLoc.displayName}] 도착 완료!</span>
                </div>
                <p className="text-xs text-slate-300">
                  총 주행 거리 {totalRouteKm} km 주행을 무사히 마쳤습니다.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleUturnReturn}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow min-h-[40px] flex items-center gap-1.5"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span>출발지로 되돌아가기</span>
                  </button>
                </div>
              </div>
            )}

            {/* Uber Quest Completion Reward Modal */}
            {uberCompleteModal && (
              <div className="absolute inset-x-4 top-20 z-30 p-5 rounded-2xl bg-gradient-to-r from-amber-950 via-slate-900 to-emerald-950 border-2 border-amber-400 backdrop-blur-md text-center text-white space-y-3 shadow-2xl animate-in zoom-in-95">
                <div className="flex items-center justify-center gap-2 text-amber-400 font-black text-xl">
                  <Sparkles className="w-6 h-6 animate-bounce" />
                  <span>🎉 우버 승객 운송 퀘스트 완료!</span>
                </div>
                <p className="text-xs text-slate-200">
                  승객 <strong>[{uberCompleteModal.passengerName}]</strong>님이 만족하며 하차하였습니다.
                  운임 보수 <strong>+{uberCompleteModal.fare.toLocaleString()}원</strong>이 계좌로 정산되었습니다!
                </p>
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setUberCompleteModal(null)}
                    className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow"
                  >
                    수령 확인
                  </button>
                </div>
              </div>
            )}

            {/* Intercity Direct Bus 6-Stop Completion Modal */}
            {intercityCompleteModal && (
              <div className="absolute inset-x-4 top-20 z-30 p-5 rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-fuchsia-950 border-2 border-rose-400 backdrop-blur-md text-center text-white space-y-3 shadow-2xl animate-in zoom-in-95">
                <div className="flex items-center justify-center gap-2 text-rose-300 font-black text-xl">
                  <Sparkles className="w-6 h-6 animate-bounce" />
                  <span>🚌 [{intercityCompleteModal.routeNumber}번 시외직통버스] 6정류장 완주 완료!</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  <strong>{intercityCompleteModal.originName}</strong> ➔{' '}
                  <strong>{intercityCompleteModal.destName}</strong> 구간 승객{' '}
                  <strong>{intercityCompleteModal.passengers}명</strong> 안전 수송 완료!
                  <br />
                  노선 운송 매출{' '}
                  <strong className="text-amber-300 font-mono">
                    +{intercityCompleteModal.fareEarned.toLocaleString()}원
                  </strong>
                  이 계좌에 정산되었습니다.
                </p>
                <div className="flex justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIntercityCompleteModal(null)}
                    className="px-5 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-black text-xs rounded-xl shadow"
                  >
                    매출 정산 확인
                  </button>
                </div>
              </div>
            )}

            {/* Delivery Quest Completion Reward Modal */}
            {deliveryCompleteModal && (() => {
              const isSbxComplete = deliveryCompleteModal.quest.storeName.includes('스타벅스');
              const isBkComplete = deliveryCompleteModal.quest.storeName.includes('버거킹');
              const brandTitle = isSbxComplete
                ? '☕ 스타벅스 딜리버스 신속 배달 완료!'
                : isBkComplete
                ? '🍔 버거킹 딜리버리 신속 배달 완료!'
                : '🎉 맥딜리버리 신속 배달 완료!';
              return (
                <div
                  className={`absolute inset-x-4 top-20 z-30 p-5 rounded-2xl backdrop-blur-md text-center text-white space-y-3 shadow-2xl animate-in zoom-in-95 border-2 ${
                    isSbxComplete
                      ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-emerald-500'
                      : 'bg-gradient-to-r from-red-950 via-slate-900 to-amber-950 border-red-500'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 text-amber-400 font-black text-xl">
                    <Sparkles className="w-6 h-6 animate-bounce" />
                    <span>{brandTitle}</span>
                  </div>
                  <div className="text-xs text-slate-200 space-y-2">
                    <p>
                      <strong>[{deliveryCompleteModal.quest.orderNumber}]</strong> 주문(
                      {deliveryCompleteModal.quest.items.join(', ')})이 목적지 <strong>{deliveryCompleteModal.quest.destinationName}</strong>에 안전하게 배송되었습니다.
                    </p>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
                      <span>기본 보수: <strong className="text-white">+{deliveryCompleteModal.reward.toLocaleString()}원</strong></span>
                      {deliveryCompleteModal.bonus > 0 && (
                        <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                          🛵 혼다 PCX 이륜차 기동성 보너스: +{deliveryCompleteModal.bonus.toLocaleString()}원 (+20%)
                        </span>
                      )}
                    </div>
                    <p className="text-amber-300 font-black text-sm font-mono pt-1">
                      총 정산 입금액: +{(deliveryCompleteModal.reward + deliveryCompleteModal.bonus).toLocaleString()}원
                    </p>
                  </div>
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setDeliveryCompleteModal(null)}
                      className={`px-5 py-2.5 text-white font-black text-xs rounded-xl shadow ${
                        isSbxComplete ? 'bg-[#00704A] hover:bg-[#008257]' : 'bg-red-600 hover:bg-red-500'
                      }`}
                    >
                      배달 정산 확인
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Uber Eats Completion Reward Modal */}
            {uberEatsCompleteModal && (
              <div className="absolute inset-x-4 top-20 z-30 p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-2 border-[#06C167] backdrop-blur-md text-center text-white space-y-3 shadow-2xl animate-in zoom-in-95">
                <div className="flex items-center justify-center gap-2 text-[#06C167] font-black text-xl">
                  <Sparkles className="w-6 h-6 animate-bounce" />
                  <span>🥡 우버잇츠 맛집 배달 정산 완료!</span>
                </div>
                <div className="text-xs text-slate-200 space-y-2">
                  <p>
                    <strong>[{uberEatsCompleteModal.quest.orderCode}]</strong>{' '}
                    <strong>{uberEatsCompleteModal.quest.restaurantName}</strong> ➔{' '}
                    <strong>{uberEatsCompleteModal.quest.destinationName}</strong> 배달이 완료되었습니다!
                  </p>
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-[#06C167]/40 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
                    <span>기본 배달료: <strong className="text-white">+{uberEatsCompleteModal.basePay.toLocaleString()}원</strong></span>
                    <span>고객 팁: <strong className="text-emerald-300">+{uberEatsCompleteModal.tip.toLocaleString()}원</strong></span>
                    {uberEatsCompleteModal.jobBonus > 0 && (
                      <span className="text-[#06C167] font-bold bg-[#06C167]/15 px-2 py-0.5 rounded border border-[#06C167]/40">
                        🥡 우버잇츠 기사 보너스: +{uberEatsCompleteModal.jobBonus.toLocaleString()}원 (+20%)
                      </span>
                    )}
                    {uberEatsCompleteModal.motoBonus > 0 && (
                      <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                        🛵 혼다 PCX 보너스: +{uberEatsCompleteModal.motoBonus.toLocaleString()}원 (+20%)
                      </span>
                    )}
                  </div>
                  <p className="text-[#06C167] font-black text-base font-mono pt-1">
                    총 입금 수익: +{uberEatsCompleteModal.earned.toLocaleString()}원
                  </p>
                </div>
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setUberEatsCompleteModal(null)}
                    className="px-5 py-2.5 bg-[#06C167] hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow"
                  >
                    수익 정산 확인
                  </button>
                </div>
              </div>
            )}

            {/* National Certified Buddhist Temple Arrival & Sanctuary Prayer Modal */}
            {templeSanctuaryModal && (
              <div className="absolute inset-x-3 sm:inset-x-8 top-6 bottom-16 z-40 rounded-3xl bg-slate-950/96 border-2 border-amber-400 backdrop-blur-xl shadow-2xl text-white flex flex-col overflow-hidden animate-in zoom-in-95">
                <div className="px-5 py-3.5 bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border-b border-amber-500/35 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-2xl shrink-0">☸️</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black">
                          {templeSanctuaryModal.temple.designationNumber}
                        </span>
                        {templeSanctuaryModal.arrivedByDrive && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 border border-emerald-400/40 font-black">
                            🚗 직접 방문 도착 (+50 공덕)
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-black text-white truncate mt-0.5">
                        🪷 {templeSanctuaryModal.temple.shortName} · {templeSanctuaryModal.temple.mainHall} 기도실
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTempleSanctuaryModal(null)}
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0"
                    aria-label="기도실 닫기"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
                  {templeSanctuaryModal.temple.certAuthority && (
                    <div className="px-3 py-2 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-[11px] text-emerald-200 flex items-center justify-between flex-wrap gap-2">
                      <span>🏛️ {templeSanctuaryModal.temple.certAuthority}</span>
                    </div>
                  )}

                  {/* Ritual Selection */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-black text-amber-300 block">
                      1. 법당 기도 의식 선택
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(
                        [
                          { id: '삼배_예불', icon: '🙏', title: '삼배 · 예불', bonus: '기본 공덕' },
                          { id: '108배_참회', icon: '🙇', title: '108배 참회', bonus: '+50 공덕' },
                          { id: '연등_공양', icon: '🏮', title: '소원 연등 발원', bonus: '+70 공덕' },
                          { id: '범종_타종', icon: '🔔', title: '범종 타종 기원', bonus: '+60 공덕' },
                        ] as const
                      ).map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setTempleRitual(r.id);
                            if (r.id === '범종_타종' && buddhistLifestyle.soundAlertEnabled) {
                              playBuddhistBellSound(true);
                            }
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            templeRitual === r.id
                              ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg'
                              : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-500/40'
                          }`}
                        >
                          <div className="text-base leading-none">{r.icon}</div>
                          <div className="text-xs font-black mt-1">{r.title}</div>
                          <div
                            className={`text-[10px] font-bold ${
                              templeRitual === r.id ? 'text-slate-800' : 'text-amber-300'
                            }`}
                          >
                            {r.bonus}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Prayer Wish Input + Quick Presets */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-black text-amber-300 block">
                      2. 부처님 전 발원문 (소원 적기)
                    </span>
                    <input
                      type="text"
                      value={templeWishText}
                      onChange={(e) => setTempleWishText(e.target.value)}
                      maxLength={70}
                      placeholder="예: 가족 모두 건강하고 고양시 주행 무사고를 발원합니다"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/40 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        '가족 건강과 무사고 안전운전 발원',
                        '대발해제국 사업 번창과 재물 대통',
                        '마음의 평안과 귀인·좋은 인연 성취',
                        '학업·승진·시험 원만 성취 발원',
                      ].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setTempleWishText(preset)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-300"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Offering */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-black text-amber-300 block">
                      3. 불전 · 연등 시주 선택 (무료 참배 가능)
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { amount: 0, label: '무료 참배 (정성)', bonus: '+0 공덕' },
                        { amount: 10000, label: '연등 공양 10,000원', bonus: '+30 공덕' },
                        { amount: 30000, label: '대발원 시주 30,000원', bonus: '+60 공덕' },
                      ].map((opt) => (
                        <button
                          key={opt.amount}
                          type="button"
                          onClick={() => setTempleOfferingKRW(opt.amount)}
                          className={`p-2 rounded-xl border text-center transition-all ${
                            templeOfferingKRW === opt.amount
                              ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="text-[11px] font-black">{opt.label}</div>
                          <div className="text-[10px] text-amber-300">{opt.bonus}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {templePrayerResult && (
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-emerald-500/15 to-amber-500/20 border border-amber-400/60 space-y-1">
                      <div className="text-xs font-black text-amber-200">
                        ✨ 기도가 경건히 봉안되었습니다! (+{templePrayerResult.meritEarned} 공덕 · 누적 {templePrayerResult.totalMerit.toLocaleString()} 공덕)
                      </div>
                      <div className="text-[11px] text-slate-200">{templePrayerResult.message}</div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (buddhistLifestyle.soundAlertEnabled) {
                          playBuddhistBellSound(templeRitual === '범종_타종');
                        }
                        const res = completeTemplePilgrimage(templeSanctuaryModal.temple.id, {
                          ritualType: templeRitual,
                          wishText: templeWishText,
                          offeringKRW: templeOfferingKRW,
                          arrivedByDrive: templeSanctuaryModal.arrivedByDrive,
                        });
                        if (res.success) {
                          setTemplePrayerResult({
                            message: res.message,
                            meritEarned: res.meritEarned,
                            totalMerit: res.totalMerit,
                          });
                        }
                        onSuccessNotice(res.message);
                      }}
                      className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        🙏 부처님 전에 기도 올리기
                        {templeOfferingKRW > 0 && !isDeveloper
                          ? ` (${templeOfferingKRW.toLocaleString()}원)`
                          : ''}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setTempleSanctuaryModal(null)}
                      className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                    >
                      마치고 나가기
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Cockpit Mini Overlay HUD at Bottom with Fuel Gauge */}
            <div className="absolute bottom-4 left-4 right-16 flex items-center justify-between gap-3 bg-slate-950/92 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-700/80 shadow-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <div className="text-xs text-slate-300 truncate max-w-[150px] sm:max-w-none flex items-center gap-1.5">
                  <strong className="text-white">{activeModel}</strong>
                  {(activeModel === 'EM오토 NO.1' || activeModel === 'EM오토 NO.0' || activeModel === 'EM오토 NO.2' || activeModel === 'EM오토 NO.3') && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold border ${
                        activePowertrain === 'EV'
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {activePowertrain === 'EV'
                        ? '🤖 Full-SDV 순수전기'
                        : '🤖 Semi-SDV 내연기관'}
                    </span>
                  )}
                  {(activeModel === '뷰익 엘렉트라 E7' || activeModel === 'BYD 씨라이언 06 DM-i') && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      PHEV 플러그인 하이브리드
                    </span>
                  )}
                  {activeModel === '혼다 PCX' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      🛵 스마트 이륜차 (배달+20%)
                    </span>
                  )}
                  {activeModel === '벤츠 C클래스' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200/20 text-slate-200 border border-slate-300/40 font-bold">
                      ⭐ W206 AMG 라인 세단
                    </span>
                  )}
                  {activeModel === '벤츠 E클래스' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200/20 text-slate-200 border border-slate-300/40 font-bold">
                      ⭐ W214 MBUX 슈퍼스크린
                    </span>
                  )}
                  {activeModel === '벤츠 GLB' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      ⭐ 4MATIC 가솔린 터보 SUV
                    </span>
                  )}
                  {activeModel === '벤츠 EQS' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                      ⚡ 플래그십 EQS 118kWh
                    </span>
                  )}
                  {activeModel === '렉서스 ES' && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold border ${
                        activePowertrain === 'EV'
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {activePowertrain === 'EV' ? '⚡ ES 350e/500e EV' : '🌿 ES 350h 하이브리드'}
                    </span>
                  )}
                  {activeModel === '현대 스타리아' && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold border ${
                        activePowertrain === 'EV'
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : activePowertrain === 'HEV'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {activePowertrain === 'EV'
                        ? '⚡ 스타리아 EV'
                        : activePowertrain === 'HEV'
                        ? '🌿 스타리아 1.6T 하이브리드'
                        : '⛽ 스타리아 일반(디젤/LPi)'}
                    </span>
                  )}
                  {activeModel === '토요타 캠리' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 font-bold">
                      🌿 5세대 HEV
                    </span>
                  )}
                  {activeModel === '토요타 프리우스' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-200 border border-amber-400/40 font-bold">
                      🌿 20.9km/L 프리우스 HEV
                    </span>
                  )}
                  {activeModel === '토요타 타코마' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      🛻 트레일헌터 4WD 픽업
                    </span>
                  )}
                  {activeModel === '토요타 시에나' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold">
                      🚐 E-Four 하이브리드 미니밴
                    </span>
                  )}
                  {activeModel === '토요타 알파드' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      👑 이그제큐티브 라운지 VIP MPV
                    </span>
                  )}
                  {activeModel === '토요타 크라운' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      👑 16세대 크로스오버 HEV
                    </span>
                  )}
                  {activeModel === '토요타 라브4' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      🌿 5세대 E-Four HEV SUV
                    </span>
                  )}
                  {activeModel === 'GMC 시에라' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 border border-red-500/40 font-bold">
                      🛻 6.2L V8 드날리 픽업
                    </span>
                  )}
                  {activeModel === 'GMC 캐니언' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 border border-red-500/40 font-bold">
                      🏔️ AT4X 오프로드 픽업
                    </span>
                  )}
                  {activeModel === 'GMC 허머EV' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-bold">
                      ⚡ 842마력 슈퍼 일렉트릭 SUV
                    </span>
                  )}
                  {activeModel === '폭스바겐 ID.5' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                      ⚡ 에어로 쿠페 전기 SUV
                    </span>
                  )}
                  {activeModel === 'BMW X4' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 font-bold">
                      🏎️ xDrive 스포츠 쿠페 SUV
                    </span>
                  )}
                  {activeModel === 'BMW i4' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                      ⚡ 순수 전기 그란 쿠페
                    </span>
                  )}
                  {activeModel === 'BYD 씰' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-400/40 font-bold">
                      ⚡ CTB 퍼포먼스 전기 세단
                    </span>
                  )}
                  {activeModel === 'BYD 씨라이언 7' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-bold">
                      ⚡ 순수 전기 쿠페 SUV
                    </span>
                  )}
                  {activeModel === '렉서스 RX' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      🌿 5세대 럭셔리 HEV SUV
                    </span>
                  )}
                  {activeModel === '렉서스 LX' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                      👑 3.3 V6 트윈터보 플래그십 SUV
                    </span>
                  )}
                  {activeModel === '혼다 어코드' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      🌿 4세대 2모터 e:HEV 세단
                    </span>
                  )}
                  {activeModel === '혼다 CR-V' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                      🌿 4세대 2모터 e:HEV SUV
                    </span>
                  )}
                  {activeModel === '혼다 파일럿' && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold">
                      🏔️ V6 3.5 8인승 대형 SUV
                    </span>
                  )}
                  <span>· 트립 {tripMeterKm.toFixed(2)} km</span>
                </div>
              </div>

              {/* Dynamic Fuel / Battery Level Bar + Quick Visit Button */}
              <div className="hidden sm:flex items-center gap-2.5">
                {isEV ? (
                  <>
                    <BatteryCharging className={`w-3.5 h-3.5 ${isLowBattery ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`} />
                    <div className="w-20 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                      <div
                        className={`h-full transition-all ${
                          batteryPercent > 50 ? 'bg-emerald-400' : batteryPercent > 20 ? 'bg-amber-400' : 'bg-red-500'
                        }`}
                        style={{ width: `${batteryPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-emerald-300 font-bold">
                      {currentBatteryKWh.toFixed(1)}kWh
                    </span>
                  </>
                ) : (
                  <>
                    <Fuel className={`w-3.5 h-3.5 ${isLowFuel ? 'text-amber-400 animate-pulse' : 'text-slate-400'}`} />
                    <div className="w-20 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                      <div
                        className={`h-full transition-all ${
                          fuelPercent > 50 ? 'bg-cyan-400' : fuelPercent > 20 ? 'bg-amber-400' : 'bg-red-500'
                        }`}
                        style={{ width: `${fuelPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-300">{currentFuelLiters.toFixed(1)}L</span>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => openStationVisitModal()}
                  className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-amber-200 text-[10px] font-bold transition-all"
                >
                  주유/충전
                </button>
                <button
                  type="button"
                  onClick={() => openRepairShopModal()}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition-all flex items-center gap-1 ${
                    effectiveActiveFault
                      ? 'bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse'
                      : 'bg-sky-500/20 hover:bg-sky-500/35 border-sky-400/50 text-sky-200'
                  }`}
                >
                  <Wrench className="w-3 h-3" />
                  <span>정비 {effectiveConditionPercent}%</span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-slate-400">단수:</span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold">
                  {currentGear}
                </span>
                <span className="text-slate-400 ml-1">남은 거리:</span>
                <span className="text-amber-400 font-bold">{remainingKm} km</span>
              </div>
            </div>
          </div>

          {/* Goyang-si Real Google Maps Restaurants Directory & Uber Eats Dispatch Hub */}
          <div className={`border rounded-3xl p-4 sm:p-5 shadow-xl space-y-3.5 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/60">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#06C167]/20 border border-[#06C167]/40 flex items-center justify-center text-[#06C167]">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h3 className={`text-sm font-black flex items-center gap-2 flex-wrap ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                    <span>구글지도 기반 고양시 등록 맛집 디렉토리</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#06C167]/20 text-[#06C167] border border-[#06C167]/40 text-[11px] font-mono font-bold">
                      {goyangGoogleRestaurants.length}곳 등록
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Google 지도 Places API(New) 실시간 연동 · 원하는 맛집을 눌러 바로 우버잇츠 배달로 돈을 버세요!
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setShowGoogleRestaurantPins(!showGoogleRestaurantPins)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                    showGoogleRestaurantPins
                      ? 'bg-[#06C167]/20 text-emerald-300 border-[#06C167]/50'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  {showGoogleRestaurantPins ? '📍 지도 마커 ON' : '📍 지도 마커 OFF'}
                </button>
                <button
                  type="button"
                  disabled={placesLoading}
                  onClick={() =>
                    setPlacesSearchTrigger({
                      id: ++placesTriggerSeqRef.current,
                      mode: 'nearby',
                      center: { lat: currentLat, lng: currentLng },
                    })
                  }
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-[11px] font-bold disabled:opacity-50"
                >
                  📡 현위치 주변 스캔
                </button>
                <button
                  type="button"
                  disabled={placesLoading}
                  onClick={() =>
                    setPlacesSearchTrigger({
                      id: ++placesTriggerSeqRef.current,
                      mode: 'expand',
                    })
                  }
                  className="px-2.5 py-1.5 rounded-xl bg-[#06C167] hover:bg-emerald-400 text-slate-950 text-[11px] font-black disabled:opacity-50 flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${placesLoading ? 'animate-spin' : ''}`} />
                  <span>고양시 전 권역 맛집 더 불러오기</span>
                </button>
              </div>
            </div>

            {/* Search & District Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!restaurantSearchInput.trim()) return;
                  setPlacesSearchTrigger({
                    id: ++placesTriggerSeqRef.current,
                    mode: 'custom',
                    query: restaurantSearchInput.trim(),
                  });
                }}
                className="flex-1 flex items-center gap-1.5"
              >
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={restaurantSearchInput}
                    onChange={(e) => setRestaurantSearchInput(e.target.value)}
                    placeholder="고양시 구글지도 맛집 검색 (예: 밤리단길 파스타, 라페스타 고기집, 화정 국밥, 카페)"
                    className="w-full pl-8 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-[#06C167]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={placesLoading}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold shrink-0 disabled:opacity-50"
                >
                  구글 검색
                </button>
              </form>

              <div className="flex items-center gap-1 shrink-0">
                {(['ALL', '일산구', '덕양구'] as const).map((dist) => (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => setRestaurantDistrictFilter(dist)}
                    className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-all ${
                      restaurantDistrictFilter === dist
                        ? 'bg-[#06C167] text-slate-950 border-[#06C167] font-black'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {dist === 'ALL' ? '전체' : dist === '일산구' ? '👑 일산구' : '🛡️ 덕양구'}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading / Status / Error Banner */}
            {(placesLoading || placesStatusText || placesErrorText) && (
              <div className="flex items-center justify-between text-[11px] px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className={placesErrorText ? 'text-rose-400 font-semibold' : 'text-emerald-300 font-medium'}>
                  {placesErrorText || placesStatusText}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Powered by Google</span>
              </div>
            )}

            {/* Restaurant Cards Grid */}
            {filteredGoogleRestaurants.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800 text-center text-xs text-slate-400 space-y-2">
                <p>
                  {placesLoading
                    ? '구글지도에서 경기도 고양시 전역의 맛집을 불러오고 있습니다...'
                    : '표시할 고양시 맛집이 아직 없습니다. 위 [고양시 전 권역 맛집 더 불러오기] 또는 검색을 눌러주세요.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {filteredGoogleRestaurants.map((rest) => (
                  <div
                    key={`card-${rest.id}`}
                    className={`p-3 rounded-2xl border transition-all flex flex-col justify-between gap-2 ${
                      selectedGoogleRestaurant?.id === rest.id
                        ? 'bg-[#06C167]/15 border-[#06C167] ring-1 ring-[#06C167]'
                        : 'bg-slate-950/85 border-slate-800 hover:border-[#06C167]/60'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <h4 className="text-xs font-black text-white truncate">{rest.name}</h4>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 shrink-0 font-bold">
                          {rest.district}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-emerald-300 font-semibold truncate">{rest.categoryLabel}</span>
                        {rest.rating && (
                          <span className="text-amber-300 font-mono font-bold flex items-center gap-0.5 shrink-0">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                            {rest.rating.toFixed(1)}
                            {rest.userRatingCount ? `(${rest.userRatingCount})` : ''}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 truncate">{rest.address}</p>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGoogleRestaurant(rest);
                          setRestaurantFocusCoords({ lat: rest.lat, lng: rest.lng });
                          setFollowCar(false);
                        }}
                        className="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold shrink-0"
                      >
                        지도 위치
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOrderUberEatsFromRestaurant(rest)}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-[#06C167] hover:bg-emerald-400 text-slate-950 text-[10px] font-black truncate"
                      >
                        🥡 우버잇츠 배달
                      </button>
                      {rest.googleMapsURI && (
                        <a
                          href={rest.googleMapsURI}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-700 shrink-0"
                          title="Google 지도에서 보기"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Stepped Speedometer, Pedals, Fuel Gauge, Uber & Car Select (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* 1. Realistic Speedometer HUD (계기판: 0, 30, 50, 100 km/h) */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span>계기판 클러스터 (SPEEDOMETER)</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                {currentGear}
              </span>
            </div>

            {/* Big Speedometer Display */}
            <div className="relative p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center shadow-inner overflow-hidden">
              <div className="flex flex-col items-center justify-center">
                <span className="text-[11px] font-mono text-slate-400 tracking-widest uppercase">
                  CURRENT SPEED
                </span>
                <div className="flex items-baseline justify-center gap-2 mt-1">
                  <span className="text-5xl sm:text-6xl font-black font-mono text-cyan-400 tabular-nums drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                    {speedKmH}
                  </span>
                  <span className="text-sm font-bold text-slate-400 font-sans">km/h</span>
                </div>

                {/* Stepped Speed Indicator Buttons */}
                <div className="grid grid-cols-4 gap-2 w-full mt-4">
                  {[
                    { stage: 0, val: 0, label: '0 km (P)' },
                    { stage: 1, val: 30, label: '30 km (1단)' },
                    { stage: 2, val: 50, label: '50 km (2단)' },
                    { stage: 3, val: 100, label: '100 km (3단)' },
                  ].map((s) => {
                    const isActive = speedKmH === s.val;
                    return (
                      <div
                        key={s.val}
                        className={`py-1.5 px-1 rounded-xl text-center border text-[10px] font-mono transition-all ${
                          isActive
                            ? 'bg-cyan-500 text-slate-950 font-black border-cyan-400 shadow-md shadow-cyan-500/40 scale-105'
                            : 'bg-slate-900/80 border-slate-800 text-slate-500'
                        }`}
                      >
                        {s.label}
                      </div>
                    );
                  })}
                </div>

                {/* Powertrain-specific Gauge Card Inside Cluster (EV / PHEV / ICE) */}
                <div className="w-full mt-4 pt-3 border-t border-slate-800/80 space-y-3">
                  {/* Live Distance-Proportional Consumption Banner */}
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[10px] font-mono">
                    <span className="text-cyan-300 font-bold">{efficiencySpec.primaryLabel}</span>
                    <span className="text-amber-300">
                      이번 주행 소모:{' '}
                      {isEV
                        ? `-${tripBatteryUsedKWh.toFixed(2)} kWh`
                        : isPHEV
                        ? `-${tripBatteryUsedKWh.toFixed(2)} kWh / -${tripFuelUsedL.toFixed(2)} L`
                        : `-${tripFuelUsedL.toFixed(2)} L`}
                    </span>
                  </div>

                  {/* Battery Gauge for EV and PHEV */}
                  {(isEV || isPHEV) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-emerald-400" />
                          <span>⚡ 배터리 잔량 (BATTERY)</span>
                        </span>
                        <span className={`font-bold ${isLowBattery ? 'text-rose-400 font-extrabold animate-pulse' : 'text-emerald-400'}`}>
                          {currentBatteryKWh.toFixed(1)} / {batteryCapacityKWh} kWh ({batteryPercent.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                        <div
                          className={`h-full transition-all duration-300 ${
                            batteryPercent > 50 ? 'bg-emerald-400' : batteryPercent > 20 ? 'bg-amber-400' : 'bg-rose-500'
                          }`}
                          style={{ width: `${batteryPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>E (0 kWh)</span>
                        <span>EV 주행가능: 약 {estEvRangeKm} km</span>
                        <span>F ({batteryCapacityKWh} kWh)</span>
                      </div>
                    </div>
                  )}

                  {/* Fuel Gauge for ICE and PHEV */}
                  {(!isEV) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Fuel className="w-3.5 h-3.5 text-amber-400" />
                          <span>⛽ 연료 잔량 (FUEL)</span>
                        </span>
                        <span className={`font-bold ${isLowFuel ? 'text-rose-400 font-extrabold animate-pulse' : 'text-cyan-400'}`}>
                          {currentFuelLiters.toFixed(1)} / {fuelCapacityLiters} L ({fuelPercent.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                        <div
                          className={`h-full transition-all duration-300 ${
                            fuelPercent > 50 ? 'bg-cyan-400' : fuelPercent > 20 ? 'bg-amber-400' : 'bg-rose-500'
                          }`}
                          style={{ width: `${fuelPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>E (0L)</span>
                        <span>가솔린 주행가능: 약 {estRangeKm} km</span>
                        <span>F ({fuelCapacityLiters}L)</span>
                      </div>
                    </div>
                  )}

                  {/* Dedicated Station & Repair Visit Buttons inside Cluster HUD */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openStationVisitModal()}
                      className={`w-full py-2.5 px-2.5 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-lg ${
                        (isEV ? isLowBattery : isLowFuel) || fuelExhaustedAlert
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 animate-pulse'
                          : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {isEV ? <BatteryCharging className="w-3.5 h-3.5" /> : <Fuel className="w-3.5 h-3.5" />}
                      <span>주유소/충전소</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openRepairShopModal()}
                      className={`w-full py-2.5 px-2.5 rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all shadow-lg ${
                        effectiveActiveFault
                          ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                          : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500/40'
                      }`}
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>정비소 ({effectiveConditionPercent}%)</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full mt-3 pt-3 border-t border-slate-800/80 text-xs font-mono">
                  <span className="text-slate-400">RPM:</span>
                  <span className="text-amber-400 font-bold">{simulatedRpm.toLocaleString()}</span>
                  <span className="text-slate-400">차량상태:</span>
                  <span className={`font-bold ${effectiveActiveFault ? 'text-rose-400' : effectiveConditionPercent < 60 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {effectiveActiveFault ? effectiveActiveFault.severity : `${effectiveConditionPercent}%`}
                  </span>
                  <span className="text-slate-400">트립:</span>
                  <span className="text-white font-bold">{tripMeterKm.toFixed(1)} km</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Interactive Gas & Brake Pedals */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>주행 페달 조작 (가속 & 브레이크)</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">1/2/3단 가속 단계</span>
            </div>

            {/* Pedals Section */}
            <div className="grid grid-cols-2 gap-4 items-end pt-2">
              {/* Brake Pedal */}
              <div className="space-y-2 text-center">
                <button
                  type="button"
                  onClick={handlePressBrakePedal}
                  className={`w-full h-32 sm:h-36 rounded-2xl border-2 flex flex-col items-center justify-between p-3.5 transition-all shadow-xl active:scale-95 cursor-pointer relative overflow-hidden group ${
                    speedKmH > 0
                      ? 'bg-gradient-to-b from-red-950 via-slate-900 to-slate-950 border-red-500/70 hover:border-red-400 shadow-red-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-600 opacity-60'
                  }`}
                >
                  <div className="w-full flex flex-col gap-1 items-center opacity-70">
                    <div className="w-4/5 h-1 bg-red-400/40 rounded-full" />
                    <div className="w-4/5 h-1 bg-red-400/40 rounded-full" />
                    <div className="w-4/5 h-1 bg-red-400/40 rounded-full" />
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-xs sm:text-sm font-black text-red-400 uppercase tracking-wider block">
                      🛑 브레이크
                    </span>
                    <span className="text-[10px] text-slate-300 font-mono block">
                      BRAKE PEDAL
                    </span>
                  </div>

                  <div className="w-full py-1 px-1.5 rounded-lg bg-black/60 border border-red-500/30 text-[10px] font-mono text-red-300 font-bold">
                    {speedKmH === 100
                      ? '100 ➔ 50 감속'
                      : speedKmH === 50
                      ? '50 ➔ 30 감속'
                      : speedKmH === 30
                      ? '30 ➔ 0 정차'
                      : '정차 상태 (0)'}
                  </div>
                </button>
                <span className="text-[10px] text-slate-400 block font-medium">
                  {speedKmH === 100
                    ? '누르면 50으로 감속'
                    : speedKmH === 50
                    ? '누르면 30으로 감속'
                    : speedKmH === 30
                    ? '누르면 0으로 완전 정차'
                    : '현재 0 km/h 정차 중'}
                </span>
              </div>

              {/* Gas Pedal */}
              <div className="space-y-2 text-center">
                <button
                  type="button"
                  onClick={handlePressGasPedal}
                  className={`w-full h-36 sm:h-40 rounded-2xl border-2 flex flex-col items-center justify-between p-3.5 transition-all shadow-xl active:scale-95 cursor-pointer relative overflow-hidden group ${
                    speedKmH < 100
                      ? 'bg-gradient-to-b from-cyan-950 via-slate-900 to-slate-950 border-cyan-400 hover:border-cyan-300 shadow-cyan-500/30'
                      : 'bg-slate-900 border-cyan-500 text-cyan-400'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1.5 opacity-80 pt-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/40" />
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-xs sm:text-sm font-black text-cyan-300 uppercase tracking-wider block">
                      ⚡ 가속 페달
                    </span>
                    <span className="text-[10px] text-slate-300 font-mono block">
                      ACCEL PEDAL
                    </span>
                  </div>

                  <div className="w-full py-1 px-1.5 rounded-lg bg-black/60 border border-cyan-500/40 text-[10px] font-mono text-cyan-300 font-bold">
                    {speedKmH === 0
                      ? '1번 누르면 30'
                      : speedKmH === 30
                      ? '2번 누르면 50'
                      : speedKmH === 50
                      ? '3번 누르면 100'
                      : '최고 속도 (100)'}
                  </div>
                </button>
                <span className="text-[10px] text-slate-400 block font-medium">
                  {speedKmH === 0
                    ? '누르면 30 km/h 출발'
                    : speedKmH === 30
                    ? '누르면 50 km/h 가속'
                    : speedKmH === 50
                    ? '누르면 100 km/h 쾌속'
                    : '최고 속도 100 km/h 유지'}
                </span>
              </div>
            </div>

            {/* Quick Action Buttons & Live GPS Coordinates */}
            <div className="pt-2 space-y-2 border-t border-slate-800/80 text-xs">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-950/70 px-2.5 py-1.5 rounded-xl border border-slate-800">
                <span>차량 좌표:</span>
                <span className="text-cyan-300 font-bold">
                  {currentLat.toFixed(5)}, {currentLng.toFixed(5)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleUturnReturn}
                  className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-bold"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>되돌아가기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = clickSelectionMode === 'reroute' ? 'none' : 'reroute';
                    setClickSelectionMode(next);
                    if (next === 'reroute') {
                      setFollowCar(false);
                      onSuccessNotice('↪️ 지도에서 가고 싶은 위치를 클릭하면 현재 차량 좌표에서 즉시 경로를 틉니다!');
                    }
                  }}
                  className={`flex items-center gap-1 font-bold px-2 py-1 rounded-lg border transition-all ${
                    clickSelectionMode === 'reroute'
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                      : 'text-cyan-300 hover:text-cyan-200 border-cyan-500/40 bg-cyan-500/10'
                  }`}
                >
                  <CornerUpRight className="w-3.5 h-3.5" />
                  <span>{clickSelectionMode === 'reroute' ? '지도 클릭 대기' : '도중 경로 틀기'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSpeedKmH(0);
                    setIsPlaying(false);
                    onSuccessNotice('차량을 비상 정차(0 km/h)했습니다.');
                  }}
                  className="text-red-400 hover:text-red-300 font-bold"
                >
                  비상 정차
                </button>
              </div>
            </div>
          </div>

          {/* 2.8 Intercity Direct Bus Route Panel (6 Stops · Gemini AI Recommended) */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-3.5 ${isDarkUi ? 'bg-slate-900 border-rose-500/40' : 'bg-white border-rose-200'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60 gap-2">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <span>🚌</span>
                <span>시외직통버스 노선 운행 (6정류장)</span>
              </span>
              {onOpenIntercityBusModal && (
                <button
                  type="button"
                  onClick={onOpenIntercityBusModal}
                  className="px-2.5 py-1 rounded-full text-[10px] font-black bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white hover:opacity-90 transition-all"
                >
                  ✨ AI 노선 개설
                </button>
              )}
            </div>

            {activeIntercityRoute && (
              <div className="p-3 rounded-2xl bg-rose-950/40 border border-rose-500/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-rose-200">
                    🟢 운행 중: [{activeIntercityRoute.routeNumber}번]
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIntercityRouteId(null);
                      handleResetRoute();
                    }}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
                  >
                    운행 종료
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {activeIntercityRoute.stops.map((st, idx) => {
                    const threshold = idx / Math.max(1, activeIntercityRoute.stops.length - 1);
                    const reached = progressT >= threshold - 0.01;
                    return (
                      <div
                        key={`hud-stop-${st.order}`}
                        className={`px-2 py-1 rounded-lg text-[10px] border truncate ${
                          reached
                            ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200 font-bold'
                            : 'bg-slate-950/80 border-slate-800 text-slate-300'
                        }`}
                      >
                        {idx + 1}. {st.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {intercityBusRoutes.map((route) => {
                const isRunningThis = activeIntercityRoute?.id === route.id;
                return (
                  <div
                    key={`hud-route-${route.id}`}
                    className={`p-3 rounded-2xl border transition-all space-y-1.5 ${
                      isRunningThis
                        ? 'bg-rose-500/15 border-rose-400'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-white truncate">
                        [{route.routeNumber}] {route.stops[0]?.name} ➔{' '}
                        {route.stops[route.stops.length - 1]?.name}
                      </span>
                      <span className="text-[10px] font-mono text-amber-300 shrink-0">
                        {route.fareKRW.toLocaleString()}원
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {route.stops.map((s) => s.name).join(' → ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleStartIntercityRoute(route)}
                      className={`w-full py-1.5 px-3 rounded-xl text-[11px] font-bold transition-colors ${
                        isRunningThis
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-800 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {isRunningThis ? '🚌 현재 노선 주행 중 (클릭 시 처음부터)' : '🛣️ 이 노선 6정류장 주행 시작'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Uber Driver Quest Mode Panel */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <Car className="w-4 h-4 text-amber-400" />
                <span>우버 드라이버 영업 퀘스트</span>
              </span>
              <button
                type="button"
                onClick={toggleUberQuestEnabled}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  uberQuestEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}
              >
                {uberQuestEnabled ? '영업 모드 ON' : '영업 모드 OFF'}
              </button>
            </div>

            {uberQuestEnabled ? (
              <div className="space-y-3">
                <span className="text-[11px] text-slate-400 block">
                  실시간 승객 호출 목록 (목적지 도착 시 운임 정산):
                </span>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {uberQuests.map((q) => (
                    <div
                      key={q.id}
                      className={`p-3 rounded-2xl border transition-all ${
                        activeUberQuest?.id === q.id
                          ? 'bg-amber-500/10 border-amber-500/60 ring-1 ring-amber-400'
                          : q.status === 'completed'
                          ? 'bg-slate-950/40 border-slate-800/40 opacity-50'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{q.passengerAvatar}</span>
                          <span className="text-xs font-bold text-white">{q.passengerName}</span>
                          {q.isCrossBorder && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                              국경통과
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono font-black text-amber-400">
                          +{q.fare.toLocaleString()}원
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-300 mb-2 truncate">
                        {q.originName} ➔ {q.destName}
                      </div>

                      <button
                        type="button"
                        disabled={q.status === 'completed'}
                        onClick={() => handleAcceptUberQuest(q)}
                        className={`w-full py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                          activeUberQuest?.id === q.id
                            ? 'bg-amber-400 text-slate-950'
                            : q.status === 'completed'
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-slate-800 hover:bg-slate-700 text-amber-300'
                        }`}
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>
                          {activeUberQuest?.id === q.id
                            ? '현재 운행 중'
                            : q.status === 'completed'
                            ? '운송 완료'
                            : '이 손님 호출 수락'}
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950/60 text-center text-xs text-slate-400 space-y-1">
                <p>우버 영업 퀘스트가 꺼져 있습니다.</p>
                <p className="text-[10px] text-slate-500">상단 스위치를 켜면 승객을 태우고 운임을 벌 수 있습니다.</p>
              </div>
            )}
          </div>

          {/* 3-B. Food, Cafe & Daiso Delivery Quests Panel (맥도날드 · 버거킹 · 스타벅스 · 다이소) */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <div className="flex items-center -space-x-1">
                  <div className="w-5 h-5 rounded bg-red-600 p-0.5 flex items-center justify-center ring-1 ring-slate-900">
                    <img src={MCDONALD_LOGO_PATH} alt="맥도날드" className="w-full h-full object-contain" />
                  </div>
                  <div className="w-5 h-5 rounded bg-amber-500 p-0.5 flex items-center justify-center ring-1 ring-slate-900">
                    <img src={BURGER_KING_LOGO_PATH} alt="버거킹" className="w-full h-full object-contain" />
                  </div>
                  <div className="w-5 h-5 rounded-full bg-white p-0.5 flex items-center justify-center ring-1 ring-[#00704A]">
                    <img src={STARBUCKS_LOGO_PATH} alt="스타벅스" className="w-full h-full object-contain rounded-full" />
                  </div>
                  <div className="w-5 h-5 rounded bg-[#e60012] p-0.5 flex items-center justify-center ring-1 ring-slate-900">
                    <img src={DAISO_LOGO_PATH} alt="다이소" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                  </div>
                </div>
                <span>음식·카페·다이소 배달 퀘스트</span>
              </span>
              <button
                type="button"
                onClick={toggleDeliveryQuestEnabled}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  deliveryQuestEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}
              >
                {deliveryQuestEnabled ? '배달 모드 ON' : '배달 모드 OFF'}
              </button>
            </div>

            {deliveryQuestEnabled ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">실시간 음식·스타벅스·다이소 배달:</span>
                  {activeModel === '혼다 PCX' && (
                    <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
                      <Bike className="w-3 h-3" />
                      <span>혼다 PCX 기동성 보너스 +20%</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {deliveryQuests.map((q) => {
                    const isMotorcycle = activeModel === '혼다 PCX';
                    const estimatedPay = isMotorcycle ? Math.round(q.rewardKRW * 1.2) : q.rewardKRW;
                    const isStarbucks = q.storeName.includes('스타벅스');
                    const isBurgerKing = q.storeName.includes('버거킹');
                    const isDaiso = q.storeName.includes('다이소');
                    const shortStoreName = q.storeName.replace(/^(맥도날드|버거킹|스타벅스|다이소)\s+/, '');
                    return (
                      <div
                        key={q.id}
                        className={`p-3 rounded-2xl border transition-all ${
                          activeDeliveryQuest?.id === q.id
                            ? isStarbucks
                              ? 'bg-emerald-500/10 border-emerald-500/60 ring-1 ring-emerald-400'
                              : 'bg-red-500/10 border-red-500/60 ring-1 ring-red-400'
                            : q.status === 'delivered'
                            ? 'bg-slate-950/40 border-slate-800/40 opacity-50'
                            : isStarbucks
                            ? 'bg-slate-950/80 border-emerald-900/60 hover:border-emerald-600/70'
                            : isDaiso
                            ? 'bg-slate-950/80 border-red-900/60 hover:border-red-500/70'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {isStarbucks && (
                              <img
                                src={STARBUCKS_LOGO_PATH}
                                alt="스타벅스"
                                className="w-4 h-4 rounded-full bg-white p-0.5 object-contain shrink-0"
                              />
                            )}
                            {isDaiso && (
                              <img
                                src={DAISO_LOGO_PATH}
                                alt="다이소"
                                referrerPolicy="no-referrer"
                                className="w-4 h-4 rounded bg-[#e60012] p-0.5 object-contain shrink-0"
                              />
                            )}
                            <span
                              className={`text-xs font-mono font-bold shrink-0 ${
                                isStarbucks
                                  ? 'text-emerald-400'
                                  : isBurgerKing
                                  ? 'text-amber-400'
                                  : 'text-red-400'
                              }`}
                            >
                              {q.orderNumber}
                            </span>
                            <span className="text-xs font-bold text-white truncate max-w-[120px]">{shortStoreName}</span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-mono font-black text-amber-400">
                              +{estimatedPay.toLocaleString()}원
                            </span>
                            {isMotorcycle && (
                              <span className="text-[9px] text-amber-300 block font-mono">(+20% 보너스)</span>
                            )}
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-300 mb-1">
                          ➔ <span className="font-semibold text-white">{q.destinationName}</span> ({q.distanceKm} km)
                        </div>

                        <div className="text-[10px] text-slate-400 mb-2 truncate bg-slate-900/60 px-2 py-1 rounded-lg">
                          {isStarbucks ? '☕' : '🛍️'} {q.items.join(', ')}
                        </div>

                        <button
                          type="button"
                          disabled={q.status === 'delivered'}
                          onClick={() => handleAcceptDeliveryQuest(q)}
                          className={`w-full py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                            activeDeliveryQuest?.id === q.id
                              ? isStarbucks
                                ? 'bg-[#00704A] text-white shadow'
                                : 'bg-red-600 text-white shadow'
                              : q.status === 'delivered'
                              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              : isStarbucks
                              ? 'bg-emerald-950/90 hover:bg-[#00704A] text-emerald-300 hover:text-white border border-emerald-700/50'
                              : isDaiso
                              ? 'bg-red-950/90 hover:bg-[#e60012] text-red-300 hover:text-white border border-red-700/50'
                              : 'bg-slate-800 hover:bg-slate-700 text-red-300'
                          }`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>
                            {activeDeliveryQuest?.id === q.id
                              ? '현재 배달 운송 중'
                              : q.status === 'delivered'
                              ? '배달 완료'
                              : isDaiso
                              ? '다이소 오늘배송 수락'
                              : isStarbucks
                              ? '스타벅스 딜리버스 수락'
                              : '이 배달 주문 수락'}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950/60 text-center text-xs text-slate-400 space-y-1">
                <p>음식·카페·다이소 배달 퀘스트가 꺼져 있습니다.</p>
                <p className="text-[10px] text-slate-500">스위치를 켜면 맥도날드·버거킹·스타벅스·다이소 주문을 픽업해 배달할 수 있습니다.</p>
              </div>
            )}
          </div>

          {/* 3-C. Uber Eats (우버잇츠) 고양시 맛집 배달 수익 패널 */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-4 ${isDarkUi ? 'bg-slate-900 border-[#06C167]/40' : 'bg-white border-emerald-300'}`}>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <span className="w-6 h-6 rounded-lg bg-[#06C167] text-slate-950 font-black flex items-center justify-center text-xs">
                  🥡
                </span>
                <span>우버잇츠(Uber Eats) 고양 맛집 배달</span>
              </span>
              <button
                type="button"
                onClick={toggleUberEatsEnabled}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  uberEatsEnabled
                    ? 'bg-[#06C167]/20 text-[#06C167] border-[#06C167]/50'
                    : 'bg-slate-800 text-slate-500 border-slate-700'
                }`}
              >
                {uberEatsEnabled ? '우버잇츠 ON' : '우버잇츠 OFF'}
              </button>
            </div>

            {/* Job Status & 1-Click Uber Eats Driver Switch */}
            <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 text-[11px]">
              {currentUser.job === '우버잇츠 기사' ? (
                <div className="flex items-center gap-1.5 text-[#06C167] font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>[우버잇츠 기사] 활동 중 · 배달 수익 +20% 보너스</span>
                </div>
              ) : (
                <>
                  <span className="text-slate-300">
                    현재 직업: <strong className="text-white">{currentUser.job || '평민(무직업)'}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const res = updateUserJob(currentUser.id, '우버잇츠 기사');
                      onSuccessNotice(res.message);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#06C167] hover:bg-emerald-400 text-slate-950 font-black text-[10px] shrink-0"
                  >
                    우버잇츠 기사 전직 (+20%)
                  </button>
                </>
              )}
            </div>

            {/* Cumulative Stats & Refresh */}
            <div className="flex items-center justify-between text-[11px] px-1">
              <span className="text-slate-400 font-mono">
                배달 완료 <strong className="text-white">{uberEatsCompletedCount}건</strong> · 누적{' '}
                <strong className="text-[#06C167]">+{uberEatsTotalEarnedKRW.toLocaleString()}원</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  const res = refreshUberEatsQuests(6);
                  onSuccessNotice(res.message);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-[10px] font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>새 콜 받기</span>
              </button>
            </div>

            {uberEatsEnabled ? (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {uberEatsQuests.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-slate-950/60 text-center text-xs text-slate-400 space-y-1">
                    <p>구글지도 고양시 맛집 데이터를 불러오면 우버잇츠 배달 콜이 자동 배차됩니다.</p>
                  </div>
                ) : (
                  uberEatsQuests.map((q) => {
                    const isJobBonus = currentUser.job === '우버잇츠 기사';
                    const isMoto = activeModel === '혼다 PCX';
                    const baseAndTip = q.basePayKRW + q.tipKRW;
                    const estTotal =
                      baseAndTip +
                      (isJobBonus ? Math.round(baseAndTip * 0.2) : 0) +
                      (isMoto ? Math.round(baseAndTip * 0.2) : 0);
                    const isActive = activeUberEatsQuest?.id === q.id;
                    return (
                      <div
                        key={q.id}
                        className={`p-3 rounded-2xl border transition-all ${
                          isActive
                            ? 'bg-[#06C167]/15 border-[#06C167] ring-1 ring-[#06C167]'
                            : q.status === 'delivered'
                            ? 'bg-slate-950/40 border-slate-800/40 opacity-50'
                            : 'bg-slate-950/85 border-slate-800 hover:border-[#06C167]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[10px] font-mono font-bold text-[#06C167] shrink-0">
                              {q.orderCode}
                            </span>
                            <span className="text-xs font-bold text-white truncate">{q.restaurantName}</span>
                            {q.restaurantRating && (
                              <span className="text-[10px] text-amber-300 font-mono shrink-0">
                                ★{q.restaurantRating.toFixed(1)}
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-mono font-black text-[#06C167] shrink-0">
                            +{estTotal.toLocaleString()}원
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-300 mb-2 truncate">
                          🍽️ {q.restaurantDistrict} ➔ 🏠 {q.destinationName} ({q.distanceKm} km)
                        </div>
                        <button
                          type="button"
                          disabled={q.status === 'delivered'}
                          onClick={() => handleAcceptUberEatsQuest(q)}
                          className={`w-full py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                            isActive
                              ? 'bg-[#06C167] text-slate-950 font-black shadow'
                              : q.status === 'delivered'
                              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                              : 'bg-emerald-950 hover:bg-[#06C167] text-emerald-300 hover:text-slate-950 border border-[#06C167]/40'
                          }`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>
                            {isActive
                              ? '현재 우버잇츠 배달 중'
                              : q.status === 'delivered'
                              ? '배달 정산 완료'
                              : '우버잇츠 콜 수락 & 배달'}
                          </span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950/60 text-center text-xs text-slate-400">
                우버잇츠 배달 모드가 꺼져 있습니다. 상단 스위치를 켜서 고양시 맛집 배달을 시작하세요!
              </div>
            )}
          </div>

          {/* 4. Vehicle Selection (Includes all 9 models including Honda PCX & Toyota Camry) */}
          <div className={`border rounded-3xl p-5 shadow-xl space-y-3.5 ${isDarkUi ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/60">
              <span className={`text-xs font-bold flex items-center gap-1.5 ${isDarkUi ? 'text-white' : 'text-slate-900'}`}>
                <Car className="w-4 h-4 text-cyan-400" />
                <span>탑승 주행 차량 선택 (총 15종 라인업 & 이륜차)</span>
              </span>
              <button
                type="button"
                onClick={onGoToGarage}
                className="text-[11px] text-cyan-400 hover:underline"
              >
                내 차고 보기
              </button>
            </div>

            {myCars.length > 0 ? (
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {myCars.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCarId(c.id)}
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all min-h-[44px] ${
                      selectedCarId === c.id
                        ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-sm'
                        : isDarkUi
                        ? 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={getCarImage(c.model)}
                        alt={c.model}
                        className="w-10 h-6 object-cover rounded"
                      />
                      <div>
                        <div className="text-xs font-bold flex items-center gap-1">
                          <span>{c.model}</span>
                          {c.model === '혼다 PCX' && (
                            <span className="text-[9px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                              이륜차
                            </span>
                          )}
                          {c.model === 'BMW 5시리즈' && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                getVehiclePowertrain(c.model, c) === 'EV'
                                  ? 'bg-cyan-500/20 text-cyan-300'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {getVehiclePowertrain(c.model, c) === 'EV' ? '⚡ 순수 전기' : '⛽ 가솔린'}
                            </span>
                          )}
                          {c.model === '렉서스 ES' && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                getVehiclePowertrain(c.model, c) === 'EV'
                                  ? 'bg-cyan-500/20 text-cyan-300'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              {getVehiclePowertrain(c.model, c) === 'EV' ? '⚡ 순수 전기' : '🌿 하이브리드'}
                            </span>
                          )}
                          {c.model === '렉서스 RX' && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                getVehiclePowertrain(c.model, c) === 'PHEV'
                                  ? 'bg-cyan-500/20 text-cyan-300'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              {getVehiclePowertrain(c.model, c) === 'PHEV' ? '🔌 PHEV' : '🌿 하이브리드'}
                            </span>
                          )}
                          {c.model === '현대 스타리아' && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                getVehiclePowertrain(c.model, c) === 'EV'
                                  ? 'bg-cyan-500/20 text-cyan-300'
                                  : getVehiclePowertrain(c.model, c) === 'HEV'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {getVehiclePowertrain(c.model, c) === 'EV'
                                ? '⚡ 순수 전기'
                                : getVehiclePowertrain(c.model, c) === 'HEV'
                                ? '🌿 하이브리드'
                                : '⛽ 일반(디젤/LPi)'}
                            </span>
                          )}
                          {(c.model === 'EM오토 NO.1' || c.model === 'EM오토 NO.0' || c.model === 'EM오토 NO.2' || c.model === 'EM오토 NO.3') && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                getVehiclePowertrain(c.model, c) === 'EV'
                                  ? 'bg-cyan-500/20 text-cyan-300'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {getVehiclePowertrain(c.model, c) === 'EV'
                                ? '🤖 완전SW 전기'
                                : '🤖 반SW 내연'}
                            </span>
                          )}
                          {(c.model === '현대 아이오닉5' || c.model === '현대 아이오닉6' || c.model === '현대 아이오닉9' || c.model === '기아 EV4' || c.model === '기아 PV5' || c.model === 'BYD 돌핀' || c.model === 'BYD 아토 3' || c.model === 'BYD 씰' || c.model === 'BYD 씨라이언 7' || c.model === '지커 7X' || c.model === '지커 007GT' || c.model === 'MG ZS EV' || c.model === '위안청 쎄아' || c.model === '테슬라 모델3 하이랜드' || c.model === '테슬라 모델 Y' || c.model === 'BMW i4' || c.model === '폭스바겐 ID.4' || c.model === '폭스바겐 ID.5' || c.model === '벤츠 EQS' || c.model === 'GMC 허머EV') && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded font-bold bg-cyan-500/20 text-cyan-300">
                              ⚡ 순수 전기
                            </span>
                          )}
                          {(c.isIntercityBus || c.model === '현대 유니버스' || c.model === '스카니아 투어링' || c.model === '볼보 9700' || c.model === '만 라이온스 코치') && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded font-bold bg-rose-500 text-white">
                              🚌 시외직통버스
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">{c.plateNumber}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400">
                      {c.mileageKm.toLocaleString()} km
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <span className="text-[11px] text-slate-400 block mb-1">
                  공식 시승 체험 차량 (전 차종 라인업):
                </span>
                {(
                  [
                    'EM오토 NO.0',
                    'EM오토 NO.1',
                    'EM오토 NO.2',
                    'EM오토 NO.3',
                    'BYD 씨라이언 06 DM-i',
                    'BYD 아토 3',
                    'BYD 돌핀',
                    'BYD 씰',
                    'BYD 씨라이언 7',
                    '지커 7X',
                    '지커 007GT',
                    'MG ZS EV',
                    '위안청 쎄아',
                    '현대 유니버스',
                    '스카니아 투어링',
                    '볼보 9700',
                    '만 라이온스 코치',
                    '현대 쏘나타',
                    '현대 그랜저',
                    '현대 투싼',
                    '현대 싼타페',
                    '현대 팰리세이드',
                    '현대 스타리아',
                    '현대 캐스퍼',
                    '현대 쏘나타 택시',
                    '기아 EV4',
                    '기아 PV5',
                    '기아 셀토스',
                    '기아 모닝',
                    '토요타 시에나',
                    '토요타 알파드',
                    '토요타 크라운',
                    '토요타 라브4',
                    '토요타 프리우스',
                    '토요타 타코마',
                    '렉서스 ES',
                    '렉서스 RX',
                    '렉서스 LX',
                    '벤츠 C클래스',
                    '벤츠 E클래스',
                    '벤츠 GLB',
                    '벤츠 EQS',
                    '아우디 A6',
                    '현대 아이오닉5',
                    '현대 아이오닉6',
                    '현대 아이오닉9',
                    'BMW 5시리즈',
                    'BMW X4',
                    'BMW i4',
                    '테슬라 모델3 하이랜드',
                    '테슬라 모델 Y',
                    '혼다 PCX',
                    '혼다 어코드',
                    '혼다 CR-V',
                    '혼다 파일럿',
                    '폭스바겐 ID.4',
                    '폭스바겐 ID.5',
                    '토요타 캠리',
                    '폭스바겐 골프',
                    '폭스바겐 아틀라스',
                    '포드 익스플로러',
                    '뷰익 엘렉트라 E7',
                    '쉐보레 트랙스 크로스오버',
                    '쉐보레 트레일블레이저',
                    '현대 아반떼',
                    '르노 필랑트',
                    '르노 그랑 콜레오스',
                    '르노 아르카나',
                    'GMC 아카디아',
                    'GMC 시에라',
                    'GMC 캐니언',
                    'GMC 허머EV',
                    '캐딜락 에스컬레이드',
                  ] as CarModel[]
                ).map((m) => (
                  <div key={m} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCarId('DEMO_CAR');
                        setDemoModel(m);
                      }}
                      className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-left transition-all min-h-[44px] ${
                        selectedCarId === 'DEMO_CAR' && demoModel === m
                          ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-sm'
                          : isDarkUi
                          ? 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <img src={getCarImage(m)} alt={m} className="w-9 h-5 object-cover rounded" />
                        <div>
                          <div className="text-xs font-semibold flex items-center gap-1 flex-wrap">
                            <span>{m}</span>
                            {m === '혼다 PCX' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                                🛵 이륜차
                              </span>
                            )}
                            {(m === '현대 아이오닉5' || m === '현대 아이오닉6' || m === '현대 아이오닉9' || m === '기아 EV4' || m === '기아 PV5' || m === 'BYD 돌핀' || m === 'BYD 아토 3' || m === 'BYD 씰' || m === 'BYD 씨라이언 7' || m === '지커 7X' || m === '지커 007GT' || m === 'MG ZS EV' || m === '위안청 쎄아' || m === '폭스바겐 ID.4' || m === '폭스바겐 ID.5' || m === '테슬라 모델3 하이랜드' || m === '테슬라 모델 Y' || m === 'BMW i4' || m === '벤츠 EQS' || m === 'GMC 허머EV') && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                                순수 EV ⚡
                              </span>
                            )}
                            {(m === 'EM오토 NO.1' || m === 'EM오토 NO.0' || m === 'EM오토 NO.2' || m === 'EM오토 NO.3') && (
                              <span
                                className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                  demoEmPowertrain === 'EV'
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : 'bg-amber-500/20 text-amber-300'
                                }`}
                              >
                                {demoEmPowertrain === 'EV'
                                  ? '🤖 완전SW 순수전기'
                                  : '🤖 반SW 내연기관'}
                              </span>
                            )}
                            {m === 'BMW 5시리즈' && (
                              <span
                                className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                  demoBmwPowertrain === 'EV'
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : 'bg-amber-500/20 text-amber-300'
                                }`}
                              >
                                {demoBmwPowertrain === 'EV' ? '⚡ 전기 i5' : '⛽ 가솔린'}
                              </span>
                            )}
                            {m === '렉서스 ES' && (
                              <span
                                className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                  demoLexusPowertrain === 'EV'
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : 'bg-emerald-500/20 text-emerald-300'
                                }`}
                              >
                                {demoLexusPowertrain === 'EV' ? '⚡ 전기 350e' : '🌿 하이브리드 350h'}
                              </span>
                            )}
                            {m === '렉서스 RX' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                🌿 하이브리드 SUV
                              </span>
                            )}
                            {m === '토요타 크라운' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                                👑 플래그십 HEV
                              </span>
                            )}
                            {m === '현대 팰리세이드' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                👑 플래그십 대형 SUV
                              </span>
                            )}
                            {m === '현대 스타리아' && (
                              <span
                                className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                                  demoStariaPowertrain === 'EV'
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : demoStariaPowertrain === 'HEV'
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : 'bg-amber-500/20 text-amber-300'
                                }`}
                              >
                                {demoStariaPowertrain === 'EV'
                                  ? '⚡ 전기 EV'
                                  : demoStariaPowertrain === 'HEV'
                                  ? '🌿 1.6T 하이브리드'
                                  : '⛽ 일반(디젤/LPi)'}
                              </span>
                            )}
                            {m === '현대 캐스퍼' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                🏕️ 경형 SUV
                              </span>
                            )}
                            {(m === '뷰익 엘렉트라 E7' || m === 'BYD 씨라이언 06 DM-i') && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                PHEV
                              </span>
                            )}
                            {(m === '르노 그랑 콜레오스' || m === '르노 아르카나') && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                                E-Tech 하이브리드
                              </span>
                            )}
                            {m === '혼다 어코드' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                🌿 e:HEV 하이브리드
                              </span>
                            )}
                            {m === '혼다 CR-V' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                                🌿 e:HEV 하이브리드 SUV
                              </span>
                            )}
                            {m === '혼다 파일럿' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-bold">
                                🏔️ V6 3.5 8인승 SUV
                              </span>
                            )}
                            {m === '현대 쏘나타 택시' && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-black">
                                🚖 영업용 LPG 택시
                              </span>
                            )}
                            {(m === '현대 유니버스' || m === '스카니아 투어링' || m === '볼보 9700' || m === '만 라이온스 코치') && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500 text-white font-black">
                                🚌 시외직통버스
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        시승용
                      </span>
                    </button>

                    {(m === 'EM오토 NO.1' || m === 'EM오토 NO.0' || m === 'EM오토 NO.2' || m === 'EM오토 NO.3') && (
                      <div className="grid grid-cols-2 gap-1.5 pl-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel(m);
                            setDemoEmPowertrain('ICE');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoEmPowertrain === 'ICE'
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⛽ 내연(반-SW)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel(m);
                            setDemoEmPowertrain('EV');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoEmPowertrain === 'EV'
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⚡ 전기(완전-SW)
                        </button>
                      </div>
                    )}

                    {m === 'BMW 5시리즈' && (
                      <div className="grid grid-cols-2 gap-1.5 pl-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('BMW 5시리즈');
                            setDemoBmwPowertrain('ICE');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoBmwPowertrain === 'ICE'
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⛽ 가솔린 선택
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('BMW 5시리즈');
                            setDemoBmwPowertrain('EV');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoBmwPowertrain === 'EV'
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⚡ 전기(i5) 선택
                        </button>
                      </div>
                    )}

                    {m === '렉서스 ES' && (
                      <div className="grid grid-cols-2 gap-1.5 pl-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('렉서스 ES');
                            setDemoLexusPowertrain('HEV');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoLexusPowertrain === 'HEV'
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          🌿 하이브리드 선택
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('렉서스 ES');
                            setDemoLexusPowertrain('EV');
                          }}
                          className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                            demoLexusPowertrain === 'EV'
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⚡ 순수 전기 선택
                        </button>
                      </div>
                    )}

                    {m === '현대 스타리아' && (
                      <div className="grid grid-cols-3 gap-1.5 pl-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('현대 스타리아');
                            setDemoStariaPowertrain('ICE');
                          }}
                          className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                            demoStariaPowertrain === 'ICE'
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⛽ 일반
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('현대 스타리아');
                            setDemoStariaPowertrain('HEV');
                          }}
                          className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                            demoStariaPowertrain === 'HEV'
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          🌿 하이브리드
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCarId('DEMO_CAR');
                            setDemoModel('현대 스타리아');
                            setDemoStariaPowertrain('EV');
                          }}
                          className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                            demoStariaPowertrain === 'EV'
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          ⚡ 전기
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Station Visit Modal (주유소 / 충전소 방문 및 결제 상태 회복) */}
      {refuelModalOpen && (() => {
        const activeGasStation =
          sortedGasStations.find((s) => s.id === selectedVisitGasStationId) || sortedGasStations[0];
        const activeEvStation =
          sortedEvStations.find((ev) => ev.id === selectedVisitEvStationId) || sortedEvStations[0];
        const isShowingEv = isEV || (isPHEV && fuelingTab === 'ev');

        const neededLiters = Math.max(0, fuelCapacityLiters - currentFuelLiters);
        const neededKWh = Math.max(0, batteryCapacityKWh - currentBatteryKWh);

        const clampedCustomFuel = Math.min(neededLiters, Math.max(1, customFuelAmountL));
        const clampedCustomEv = Math.min(neededKWh, Math.max(1, customEvAmountKWh));

        const handlePayEv = (kWhToAdd: number) => {
          if (neededKWh <= 0.05) {
            setStationPaymentFeedback({ type: 'error', text: '이미 배터리가 100% 완충 상태입니다.' });
            return;
          }
          const actualAdd = Math.min(kWhToAdd, neededKWh);
          const res = rechargeEV(actualAdd, activeEvStation.pricePerKWh, activeEvStation.name);
          if (res.success) {
            const msg = `⚡ [${activeEvStation.name}] +${(res.kWhAdded || actualAdd).toFixed(1)} kWh 충전 완료! (-${(res.totalCost || 0).toLocaleString()}원 결제)`;
            setStationPaymentFeedback({ type: 'success', text: msg });
            onSuccessNotice(msg);
            setFuelExhaustedAlert(false);
          } else {
            setStationPaymentFeedback({ type: 'error', text: res.message || '자금이 부족하여 충전할 수 없습니다.' });
            onSuccessNotice(res.message || '자금이 부족하여 충전할 수 없습니다.');
          }
        };

        const handlePayGas = (litersToAdd: number) => {
          if (neededLiters <= 0.05) {
            setStationPaymentFeedback({ type: 'error', text: '이미 연료 탱크가 100% 가득 차 있습니다.' });
            return;
          }
          const actualAdd = Math.min(litersToAdd, neededLiters);
          const res = refuel(actualAdd, activeGasStation.gasolinePricePerLiter, activeGasStation.name);
          if (res.success) {
            const msg = `⛽ [${activeGasStation.name}] +${(res.litersAdded || actualAdd).toFixed(1)} L 주유 완료! (-${(res.totalCost || 0).toLocaleString()}원 결제)`;
            setStationPaymentFeedback({ type: 'success', text: msg });
            onSuccessNotice(msg);
            setFuelExhaustedAlert(false);
          } else {
            setStationPaymentFeedback({ type: 'error', text: res.message || '자금이 부족하여 주유할 수 없습니다.' });
            onSuccessNotice(res.message || '자금이 부족하여 주유할 수 없습니다.');
          }
        };

        return (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  {isShowingEv ? (
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                      <BatteryCharging className="w-5 h-5 text-emerald-400" />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                      <Fuel className="w-5 h-5 text-amber-400" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-extrabold text-base">
                      {isEV
                        ? '전기차 충전소 방문'
                        : isPHEV
                        ? '주유소 / 충전소 방문 (PHEV 겸용)'
                        : '주유소 방문 (연료 회복)'}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      현재 차량: <strong className="text-cyan-300">{activeModel}</strong> ({efficiencySpec.primaryLabel})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRefuelModalOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* PHEV Dual Mode Switcher Tabs */}
              {isPHEV && (
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setFuelingTab('gas');
                      setStationPaymentFeedback(null);
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      fuelingTab === 'gas'
                        ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Fuel className="w-3.5 h-3.5" />
                    <span>⛽ 주유소 방문</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFuelingTab('ev');
                      setStationPaymentFeedback(null);
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                      fuelingTab === 'ev'
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>⚡ 충전소 방문</span>
                  </button>
                </div>
              )}

              {/* Payment Feedback Banner */}
              {stationPaymentFeedback && (
                <div
                  className={`p-3 rounded-2xl text-xs font-bold border flex items-center gap-2 ${
                    stationPaymentFeedback.type === 'success'
                      ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200'
                      : 'bg-rose-950/80 border-rose-400 text-rose-200'
                  }`}
                >
                  {stationPaymentFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span>{stationPaymentFeedback.text}</span>
                </div>
              )}

              {isShowingEv ? (
                <div className="space-y-4">
                  {/* Station Picker */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                      <span>방문할 충전소 선택 (현위치 거리순)</span>
                      <span className="text-emerald-400 font-mono">
                        {activeEvStation.pricePerKWh.toLocaleString()}원/kWh
                      </span>
                    </div>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                      {sortedEvStations.map((ev) => {
                        const selected = ev.id === activeEvStation.id;
                        return (
                          <div
                            key={ev.id}
                            onClick={() => setSelectedVisitEvStationId(ev.id)}
                            className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition-all ${
                              selected
                                ? 'bg-emerald-500/15 border-emerald-400 text-white'
                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate flex items-center gap-1.5">
                                <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span className="truncate">{ev.name}</span>
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {ev.chargerType} · 현재 위치에서 {ev.distanceKm.toFixed(1)} km
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-xs font-mono font-black text-emerald-300">
                                {ev.pricePerKWh.toLocaleString()}원/kWh
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Current Battery Status */}
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">현재 배터리 상태</span>
                      <span className="font-bold text-emerald-400">
                        {currentBatteryKWh.toFixed(1)} / {batteryCapacityKWh} kWh ({batteryPercent.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
                      <div
                        className="bg-emerald-400 h-full transition-all"
                        style={{ width: `${batteryPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>예상 주행 가능: 약 {estEvRangeKm} km</span>
                      <span>보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}</span>
                    </div>
                  </div>

                  {/* Custom Recovery Amount Slider */}
                  {neededKWh > 0.1 && (
                    <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-300">원하는 충전량 선택</span>
                        <span className="font-mono font-black text-emerald-300">
                          +{clampedCustomEv.toFixed(1)} kWh (
                          {Math.max(1, Math.round(clampedCustomEv * activeEvStation.pricePerKWh)).toLocaleString()}원)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={Math.max(1, neededKWh)}
                        step={0.5}
                        value={clampedCustomEv}
                        onChange={(e) => setCustomEvAmountKWh(parseFloat(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => handlePayEv(clampedCustomEv)}
                        className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-between"
                      >
                        <span>선택 충전량 결제 및 배터리 회복</span>
                        <span className="font-mono">
                          -{Math.max(1, Math.round(clampedCustomEv * activeEvStation.pricePerKWh)).toLocaleString()}원
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Quick Payment Presets */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => handlePayEv(neededKWh)}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg"
                    >
                      <span>⚡ 100% 완충하기 (배터리 상태 완전 회복)</span>
                      <span className="font-mono">
                        {neededKWh <= 0.05
                          ? '완충됨'
                          : `-${Math.max(1, Math.round(neededKWh * activeEvStation.pricePerKWh)).toLocaleString()}원`}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handlePayEv(25)}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start border border-slate-700"
                      >
                        <span>+25 kWh 충전</span>
                        <span className="font-mono text-[11px] text-emerald-300">
                          {Math.round(Math.min(25, neededKWh) * activeEvStation.pricePerKWh).toLocaleString()}원
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePayEv(10000 / activeEvStation.pricePerKWh)}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start border border-slate-700"
                      >
                        <span>10,000원 정액 충전</span>
                        <span className="font-mono text-[11px] text-emerald-300">
                          +{(10000 / activeEvStation.pricePerKWh).toFixed(1)} kWh
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Gas Station Picker */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                      <span>방문할 주유소 선택 (현위치 거리순)</span>
                      <span className="text-amber-400 font-mono">
                        {activeGasStation.gasolinePricePerLiter.toLocaleString()}원/L
                      </span>
                    </div>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                      {sortedGasStations.map((gs) => {
                        const selected = gs.id === activeGasStation.id;
                        return (
                          <div
                            key={gs.id}
                            onClick={() => setSelectedVisitGasStationId(gs.id)}
                            className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition-all ${
                              selected
                                ? 'bg-amber-500/15 border-amber-400 text-white'
                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate flex items-center gap-1.5">
                                <Fuel className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                <span className="truncate">{gs.name}</span>
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {gs.brand} ({gs.district}) · 현재 위치에서 {gs.distanceKm.toFixed(1)} km
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-xs font-mono font-black text-amber-300">
                                {gs.gasolinePricePerLiter.toLocaleString()}원/L
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Current Fuel Tank Status */}
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">현재 연료 탱크 상태</span>
                      <span className="font-bold text-amber-400">
                        {currentFuelLiters.toFixed(1)} / {fuelCapacityLiters} L ({fuelPercent.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
                      <div
                        className="bg-amber-400 h-full transition-all"
                        style={{ width: `${fuelPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>예상 주행 가능: 약 {estRangeKm} km</span>
                      <span>보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}</span>
                    </div>
                  </div>

                  {/* Custom Fuel Recovery Slider */}
                  {neededLiters > 0.1 && (
                    <div className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-300">원하는 주유량 선택</span>
                        <span className="font-mono font-black text-amber-300">
                          +{clampedCustomFuel.toFixed(1)} L (
                          {Math.max(1, Math.round(clampedCustomFuel * activeGasStation.gasolinePricePerLiter)).toLocaleString()}원)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={Math.max(1, neededLiters)}
                        step={0.5}
                        value={clampedCustomFuel}
                        onChange={(e) => setCustomFuelAmountL(parseFloat(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => handlePayGas(clampedCustomFuel)}
                        className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs flex items-center justify-between"
                      >
                        <span>선택 주유량 결제 및 연료 회복</span>
                        <span className="font-mono">
                          -{Math.max(1, Math.round(clampedCustomFuel * activeGasStation.gasolinePricePerLiter)).toLocaleString()}원
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Quick Payment Presets */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => handlePayGas(neededLiters)}
                      className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg"
                    >
                      <span>⛽ 가득 주유하기 (연료 상태 100% 회복)</span>
                      <span className="font-mono">
                        {neededLiters <= 0.05
                          ? '가득참'
                          : `-${Math.max(1, Math.round(neededLiters * activeGasStation.gasolinePricePerLiter)).toLocaleString()}원`}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handlePayGas(50000 / activeGasStation.gasolinePricePerLiter)}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start border border-slate-700"
                      >
                        <span>50,000원 정액 주유</span>
                        <span className="font-mono text-[11px] text-amber-300">
                          +{(50000 / activeGasStation.gasolinePricePerLiter).toFixed(1)} L
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePayGas(30000 / activeGasStation.gasolinePricePerLiter)}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start border border-slate-700"
                      >
                        <span>30,000원 정액 주유</span>
                        <span className="font-mono text-[11px] text-amber-300">
                          +{(30000 / activeGasStation.gasolinePricePerLiter).toFixed(1)} L
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Repair Shop Bay & Maintenance Modal (자동차 정비소 방문 및 수리/점검) */}
      {repairModalOpen && (() => {
        const activeShop =
          sortedRepairShops.find((rs) => rs.id === selectedVisitRepairShopId) || sortedRepairShops[0];
        const faultCost = effectiveActiveFault
          ? isDeveloper
            ? 0
            : effectiveActiveFault.repairCostKRW
          : 0;
        const checkupCost = isDeveloper ? 0 : activeShop.checkupFeeKRW;
        const overhaulCost = isDeveloper ? 0 : activeShop.overhaulFeeKRW;

        const handleRunRepair = (type: 'fault_repair' | 'preventive_check' | 'full_overhaul') => {
          const res = repairCar(activeCar ? activeCar.id : null, type, activeShop.id);
          if (!res.success) {
            setRepairFeedback({ type: 'error', text: res.message || '정비 진행에 실패했습니다.' });
            onSuccessNotice(res.message || '정비 진행에 실패했습니다.');
            return;
          }
          if (!activeCar) {
            if (type === 'fault_repair') {
              setDemoActiveFault(null);
              setDemoConditionPercent((prev) => Math.min(100, Math.max(88, prev + 35)));
            } else if (type === 'preventive_check') {
              setDemoConditionPercent(100);
              if (demoActiveFault?.severity === '경미') setDemoActiveFault(null);
            } else {
              setDemoActiveFault(null);
              setDemoConditionPercent(100);
            }
          }
          faultTriggeredThisTripRef.current = false;
          setBreakdownAlertModal(null);
          setRepairFeedback({ type: 'success', text: res.message });
          onSuccessNotice(res.message);
        };

        return (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Wrench className="w-5 h-5 text-sky-400" />
                  <div>
                    <h3 className="font-black text-base">자동차 정비소 & 정밀 진단 베이</h3>
                    <p className="text-[11px] text-slate-400">
                      {activeCar ? `${activeCar.model} (${activeCar.plateNumber})` : `${activeModel} (시승 차량)`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRepairModalOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {repairFeedback && (
                <div
                  className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 ${
                    repairFeedback.type === 'success'
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                      : 'bg-rose-500/15 border-rose-500/50 text-rose-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{repairFeedback.text}</span>
                </div>
              )}

              {/* Repair Shop Picker */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                  <span>입고할 정비소 선택 (현위치 거리순)</span>
                  <span className="text-sky-400 font-mono">{activeShop.district}</span>
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {sortedRepairShops.map((rs) => {
                    const selected = rs.id === activeShop.id;
                    return (
                      <div
                        key={rs.id}
                        onClick={() => setSelectedVisitRepairShopId(rs.id)}
                        className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition-all ${
                          selected
                            ? 'bg-sky-500/15 border-sky-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate flex items-center gap-1.5">
                            <Wrench className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                            <span className="truncate">{rs.name}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {rs.specialty} · {rs.distanceKm.toFixed(1)} km
                          </div>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-sky-300 shrink-0">
                          {rs.district}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Vehicle Condition & Fault Diagnostic Card */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">차량 컨디션 지수</span>
                  <span
                    className={`font-black ${
                      effectiveConditionPercent >= 80
                        ? 'text-emerald-400'
                        : effectiveConditionPercent >= 55
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {effectiveConditionPercent}% / 100%
                  </span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all ${
                      effectiveConditionPercent >= 80
                        ? 'bg-emerald-400'
                        : effectiveConditionPercent >= 55
                        ? 'bg-amber-400'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${effectiveConditionPercent}%` }}
                  />
                </div>

                {effectiveActiveFault ? (
                  <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-xs space-y-1">
                    <div className="flex items-center justify-between font-black text-rose-300">
                      <span>🚨 고장 진단: {effectiveActiveFault.title}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20">
                        {effectiveActiveFault.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300">{effectiveActiveFault.description}</p>
                    <p className="text-[11px] text-amber-300 font-bold">증상: {effectiveActiveFault.symptom}</p>
                  </div>
                ) : (
                  <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>현재 감지된 고장 코드가 없습니다. (정상 컨디션)</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>정비소: {activeShop.name.split(' ')[0]}</span>
                  <span>보유 잔액: {isDeveloper ? '황제 무한 (∞)' : `${currentUser.balance.toLocaleString()}원`}</span>
                </div>
              </div>

              {/* Maintenance Actions */}
              <div className="space-y-2">
                {effectiveActiveFault && (
                  <button
                    type="button"
                    onClick={() => handleRunRepair('fault_repair')}
                    className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-between shadow-lg"
                  >
                    <span>🔧 고장 부위 정밀 수리 ({effectiveActiveFault.severity})</span>
                    <span className="font-mono">
                      {faultCost === 0 ? '국고 무료' : `-${faultCost.toLocaleString()}원`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleRunRepair('preventive_check')}
                  className="w-full py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg"
                >
                  <span>🛠️ 정기 점검 & 엔진오일·소모품 교환</span>
                  <span className="font-mono">
                    {checkupCost === 0 ? '국고 무료' : `-${checkupCost.toLocaleString()}원`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRunRepair('full_overhaul')}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg"
                >
                  <span>✨ 프리미엄 풀 정비 · 오버홀 (전 항목 100% 복구)</span>
                  <span className="font-mono">
                    {overhaulCost === 0 ? '국고 무료' : `-${overhaulCost.toLocaleString()}원`}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setRepairModalOpen(false);
                      handleRouteToNearestRepairShop(activeShop);
                    }}
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>이 정비소로 길안내</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTowToRepairShop(activeShop.id)}
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>긴급 견인 이동 ({isDeveloper ? '무료' : '6만'})</span>
                  </button>
                </div>

                {/* Rare Breakdown On-Demand Simulation Test Button */}
                <div className="pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setRepairModalOpen(false);
                      handleSimulateBreakdown();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-[11px] flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span>🎲 드문 고장 시뮬레이션 즉시 체험해보기</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Developer House Registration Modal */}
      {devHouseRegisterModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 text-white space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Home className="w-5 h-5 text-indigo-400" />
                <div>
                  <h3 className="font-extrabold text-base">발해제국 주거지(집) 신규 등록</h3>
                  <p className="text-xs text-slate-400">개발자 모드 · 지도 클릭 좌표에 부동산 등록</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDevHouseRegisterModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitDevHouse} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">행정구역 (자동 판정)</label>
                <div className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl font-bold text-indigo-400">
                  {devHouseRegisterModal.district === '일산구'
                    ? '👑 발해제국 수도 · 일산구 (일산서구·동구 통합)'
                    : '🛡️ 발해제국 · 덕양구'}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">주거지 명칭</label>
                <input
                  type="text"
                  required
                  value={houseFormName}
                  onChange={(e) => setHouseFormName(e.target.value)}
                  placeholder="예: 킨텍스 더샵 스카이뷰, 화정 힐스테이트 등"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">주거 형태</label>
                  <select
                    value={houseFormType}
                    onChange={(e) => setHouseFormType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold focus:border-indigo-400 focus:outline-none"
                  >
                    <option value="아파트">아파트</option>
                    <option value="펜트하우스">펜트하우스</option>
                    <option value="주택">단독주택/타운하우스</option>
                    <option value="오피스텔">오피스텔</option>
                    <option value="궁전">궁전 (황실)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">전용 면적 (평)</label>
                  <input
                    type="number"
                    min={10}
                    max={200}
                    value={houseFormPyeong}
                    onChange={(e) => setHouseFormPyeong(parseInt(e.target.value) || 34)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold focus:border-indigo-400 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">
                  분양/기본 기준가 (백만원 단위)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={50}
                    step={10}
                    value={houseFormPriceM}
                    onChange={(e) => setHouseFormPriceM(parseInt(e.target.value) || 100)}
                    className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold font-mono focus:border-indigo-400 focus:outline-none"
                  />
                  <span className="font-mono text-indigo-300 font-bold">
                    {(houseFormPriceM * 1000000).toLocaleString()}원
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">상세 설명</label>
                <textarea
                  rows={2}
                  value={houseFormDesc}
                  onChange={(e) => setHouseFormDesc(e.target.value)}
                  placeholder="단지 특징, 학군, 조망권 등"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white font-bold focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs shadow-lg transition-colors"
                >
                  발해제국 부동산 지도 및 거래소에 등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
