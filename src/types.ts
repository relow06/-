export type UserRole = 'user' | 'developer';
export type SocialRank = '평민' | '황족' | '황제';
export type CommonerJob =
  | '황제'
  | '평민(무직업)'
  | '배달기사'
  | '우버기사'
  | '우버잇츠 기사'
  | '택시기사'
  | '경무관'
  | '소방관'
  | '출퇴근러/생산직'
  | '농민'
  | '자영업/개인사업'
  | '알바/일용직';

export type JobPostingCategory = '구인구직' | '일용직' | '알바';
export type CompanyScale = '현실 대기업' | '가상 기업' | '중소기업' | '스타트업' | '자영업';
export type JobPostingTerritory = '발해제국' | '대한민국';

export interface JobPosting {
  id: string;
  territory: JobPostingTerritory;
  location: string;
  companyName: string;
  companyScale: CompanyScale;
  isVirtualCompany: boolean;
  category: JobPostingCategory;
  positionTitle: string;
  mappedJob: CommonerJob;
  payoutKRW: number;
  payLabel: string;
  badgeIcon: string;
  requirements: string;
  description: string;
  postedAgo: string;
  urgent?: boolean;
}

export type BusinessRegistrationKind = '기업등록' | '자영업' | '사업신청';
export type BusinessIndustry =
  | 'IT·소프트웨어'
  | '모빌리티·운수'
  | '외식·카페·맛집'
  | '유통·편의점'
  | '부동산·건설'
  | '제조·무역'
  | '콘텐츠·미디어'
  | '기타 서비스';

export interface RegisteredBusiness {
  id: string;
  businessNumber: string;
  kind: BusinessRegistrationKind;
  name: string;
  ownerId: string;
  ownerNickname: string;
  territory: JobPostingTerritory;
  location: string;
  scale: CompanyScale;
  industry: BusinessIndustry;
  icon: string;
  capitalKRW: number;
  revenuePerCycleKRW: number;
  projectSummary: string;
  hiringEnabled: boolean;
  hiringPosition?: string;
  hiringCategory?: JobPostingCategory;
  hiringPayoutKRW?: number;
  linkedPostingId?: string;
  status: '영업중' | '승인완료' | '심사중';
  totalEarnedKRW: number;
  operationCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  nickname: string;
  role: UserRole;
  socialRank: SocialRank; // 낮은 등급: 평민 (시작 기본값), 높은 등급: 황족, 최고 권한: 황제
  job?: CommonerJob; // 평민 직업 (전 직종 동일 보수)
  employedPostingId?: string;
  employedCompanyName?: string;
  employedPosition?: string;
  employedTerritory?: JobPostingTerritory;
  employedScale?: CompanyScale;
  employedCategory?: JobPostingCategory;
  employedPayoutKRW?: number;
  balance: number; // KRW
  registeredAt: string;
  avatarColor: string;
  activeCharacterId?: string; // 장착된 대표 오너캐/자캐/가챠 캐릭터 ID
}

export type CarBrand = '현대' | 'EM오토' | '기아' | 'BYD' | '지커' | 'MG' | '위안청' | '스카니아' | '볼보' | '만' | '르노' | '쉐보레' | '뷰익' | '포드' | '폭스바겐' | '토요타' | '렉서스' | '혼다' | 'GMC' | '캐딜락' | '테슬라' | 'BMW' | '메르세데스 벤츠' | '아우디';
export type CarModel =
  | '현대 아반떼'
  | '현대 아이오닉5'
  | '현대 아이오닉6'
  | '현대 아이오닉9'
  | '현대 쏘나타'
  | '현대 그랜저'
  | '현대 투싼'
  | '현대 싼타페'
  | '현대 팰리세이드'
  | '현대 스타리아'
  | '현대 캐스퍼'
  | '현대 쏘나타 택시'
  | '현대 유니버스'
  | '스카니아 투어링'
  | '볼보 9700'
  | '만 라이온스 코치'
  | 'EM오토 NO.1'
  | 'EM오토 NO.0'
  | 'EM오토 NO.2'
  | 'EM오토 NO.3'
  | '기아 모닝'
  | '기아 셀토스'
  | '기아 EV4'
  | '기아 PV5'
  | 'BYD 돌핀'
  | 'BYD 아토 3'
  | 'BYD 씨라이언 06 DM-i'
  | 'BYD 씰'
  | 'BYD 씨라이언 7'
  | '지커 7X'
  | '지커 007GT'
  | 'MG ZS EV'
  | '위안청 쎄아'
  | '르노 필랑트'
  | '르노 그랑 콜레오스'
  | '르노 아르카나'
  | '쉐보레 트랙스 크로스오버'
  | '쉐보레 트레일블레이저'
  | '뷰익 엘렉트라 E7'
  | '포드 익스플로러'
  | '폭스바겐 아틀라스'
  | '폭스바겐 골프'
  | '폭스바겐 ID.4'
  | '폭스바겐 ID.5'
  | '토요타 캠리'
  | '토요타 프리우스'
  | '토요타 라브4'
  | '토요타 타코마'
  | '토요타 시에나'
  | '토요타 알파드'
  | '토요타 크라운'
  | '혼다 PCX'
  | '혼다 어코드'
  | '혼다 CR-V'
  | '혼다 파일럿'
  | 'GMC 아카디아'
  | 'GMC 시에라'
  | 'GMC 캐니언'
  | 'GMC 허머EV'
  | '캐딜락 에스컬레이드'
  | '테슬라 모델3 하이랜드'
  | '테슬라 모델 Y'
  | 'BMW 5시리즈'
  | 'BMW X4'
  | 'BMW i4'
  | '벤츠 C클래스'
  | '벤츠 E클래스'
  | '벤츠 GLB'
  | '벤츠 EQS'
  | '렉서스 ES'
  | '렉서스 RX'
  | '렉서스 LX'
  | '아우디 A6';
export type AppTheme = 'dark' | 'light';

export type BalhaeDistrict = '일산구' | '덕양구' | '대한민국';
export type HouseType = '아파트' | '오피스텔' | '단독주택' | '주택' | '펜트하우스' | '빌라' | '주상복합' | '궁전';

export interface DeliveredFoodItem {
  id: string;
  name?: string;
  brand: '버거킹' | '맥도날드' | '스타벅스' | '다이소' | string;
  itemName: string;
  price: number;
  orderedAt: string;
  isEaten?: boolean;
}

export interface HouseDecoration {
  theme?: 'imperial' | 'penthouse' | 'supercar' | 'natural' | string;
  wallpaper?: string;
  flooring?: 'marble' | 'wood' | 'gold_carpet' | 'oak_wood' | string;
  furniture?: string;
  sofa?: 'leather' | 'throne' | 'fabric' | string;
  tv?: 'oled_100' | 'curved_sim' | 'wall_projector' | string;
  lighting?: 'chandelier' | 'neon' | 'ambient' | 'warm_ambient' | string;
  displayShelf?: 'trophy' | 'car_miniatures' | 'wine_bar' | string;
  accentItems?: string[];
  atmosphere?: string;
  deliveredFoods?: DeliveredFoodItem[];
}

export interface HouseProperty {
  id: string;
  name: string;
  district: '일산구' | '덕양구'; // 일산구 (일산서구+동구 통합, 발해제국 수도) vs 덕양구
  address: string;
  lat: number;
  lng: number;
  houseType: HouseType;
  basePrice: number; // Base price in KRW
  areaPyeong: number; // e.g. 34평
  description: string;
  ownerId: string; // user ID or 'state'
  ownerNickname: string;
  isForSale: boolean;
  registeredByDev: boolean;
  registeredAt: string;
  allowedRanks?: SocialRank[]; // 거주 가능 계급 제한 (예: ['황족', '황제'])
  isRoyalDefaultGrant?: boolean; // 황족·황실·황제 계급 기본 하사 궁전 여부
  imageUrl?: string; // 랜드마크 주거지 / 궁전 외관 이미지
  decoration?: HouseDecoration;
}

export interface GasStation {
  id: string;
  name: string;
  brand: string;
  district: '일산구' | '덕양구' | '대한민국';
  roadName: string;
  lat: number;
  lng: number;
  gasolinePricePerLiter: number;
}

export interface EVChargingStation {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  roadName?: string;
  lat: number;
  lng: number;
  speedKw?: number;
  chargerType: '초급속 (350kW)' | '급속 (100kW)' | '완속 (7kW)';
  pricePerKWh: number;
}

export type CarFaultSeverity = '경미' | '주의' | '심각';

export interface CarFaultInfo {
  code: string;
  title: string;
  severity: CarFaultSeverity;
  description: string;
  symptom: string;
  repairCostKRW: number;
  conditionDrop: number;
  requiresStop: boolean;
  occurredAt: string;
}

export interface RepairShop {
  id: string;
  name: string;
  specialty: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  roadName: string;
  lat: number;
  lng: number;
  checkupFeeKRW: number;
  overhaulFeeKRW: number;
  towFeeKRW: number;
}

export interface BurgerKingStore {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  lat: number;
  lng: number;
  isDriveThru: boolean;
  menuSpecial: string;
}

export interface McDonaldStore {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  lat: number;
  lng: number;
  isDriveThru: boolean;
  menuSpecial: string;
}

export interface StarbucksStore {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  lat: number;
  lng: number;
  isDriveThru: boolean;
  menuSpecial: string;
}

export interface DaisoStore {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '대한민국';
  address: string;
  lat: number;
  lng: number;
  isDriveThru: boolean;
  menuSpecial: string;
}

export interface DeliveryQuest {
  id: string;
  orderNumber: string;
  storeId: string;
  storeName: string;
  storeLat: number;
  storeLng: number;
  destinationName: string;
  destinationAddress: string;
  destinationLat: number;
  destinationLng: number;
  items: string[];
  rewardKRW: number;
  distanceKm: number;
  status: 'available' | 'pickup_ready' | 'in_delivery' | 'delivered';
  customerNote: string;
}

export interface UberQuest {
  id: string;
  passengerName: string;
  passengerAvatar: string;
  passengerNote: string;
  originName: string;
  originTerritory: '발해제국' | '대한민국';
  destName: string;
  destTerritory: '발해제국' | '대한민국';
  fare: number; // KRW
  distanceKm: number;
  isCrossBorder: boolean;
  status: 'available' | 'in_progress' | 'completed';
}

export interface GoyangGoogleRestaurant {
  id: string; // Google Place ID
  name: string;
  district: '일산구' | '덕양구';
  address: string;
  lat: number;
  lng: number;
  rating?: number | null;
  userRatingCount?: number | null;
  categoryLabel: string;
  primaryType?: string | null;
  googleMapsURI?: string | null;
}

export interface UberEatsQuest {
  id: string;
  orderCode: string;
  restaurantPlaceId: string;
  restaurantName: string;
  restaurantCategory: string;
  restaurantDistrict: '일산구' | '덕양구';
  restaurantLat: number;
  restaurantLng: number;
  restaurantRating?: number | null;
  destinationName: string;
  destinationAddress: string;
  destinationLat: number;
  destinationLng: number;
  distanceKm: number;
  basePayKRW: number;
  tipKRW: number;
  status: 'available' | 'delivering' | 'delivered';
  customerNote: string;
}

export interface MarketEvent {
  id: string;
  title: string;
  description: string;
  badge: string;
  affectedBrand: CarBrand | 'ALL';
  priceChangeType: 'increase' | 'decrease';
  priceDelta: number; // KRW change or percentage
  percentChange?: number;
  active: boolean;
  createdAt: string;
}

export interface OwnedCar {
  id: string; // VIN
  ownerId: string;
  brand: CarBrand;
  model: CarModel;
  plateNumber: string;
  colorName: string;
  colorHex: string;
  trim: string;
  powertrain?: 'ICE' | 'HEV' | 'PHEV' | 'EV';
  isTaxi?: boolean;
  taxiLicenseType?: '개인택시' | '법인택시';
  isIntercityBus?: boolean;
  intercityBusLicenseType?: '시외직통 우등 (28석)' | '시외직통 프리미엄 (21석)';
  purchasePrice: number;
  purchaseDate: string;
  mileageKm: number;
  conditionPercent?: number; // 0~100 (기본 100)
  activeFault?: CarFaultInfo | null; // 현재 차량 고장 내역
  lastMaintainedAt?: string;
  repairCount?: number;
  isListedForSale: boolean;
  listingId?: string;
}

export interface UsedListing {
  id: string;
  carId: string;
  sellerId: string;
  sellerNickname: string;
  car: OwnedCar;
  price: number;
  description: string;
  createdAt: string;
  isSold: boolean;
  buyerNickname?: string;
  soldAt?: string;
}

export interface SalaryLog {
  id: string;
  targetUserId: string | 'ALL';
  targetNickname: string;
  amount: number;
  timestamp: string;
  memo: string;
}

export interface LeisureActivity {
  id: string;
  title: string;
  icon: string;
  description: string;
  locationName: string;
  costKRW: number;
  rewardKRW: number;
  moodTag: string;
  allowedRanks: SocialRank[] | 'ALL';
  active: boolean;
  createdAt: string;
}

export type BuddhistPrayerType = 'morning' | 'noon' | 'evening' | 'midnight_sutra';

export type TemplePrayerRitualType =
  | '삼배_예불'
  | '108배_참회'
  | '연등_공양'
  | '범종_타종';

export interface BuddhistPrayerLog {
  id: string;
  type: BuddhistPrayerType;
  title: string;
  scheduledTimeLabel: string;
  meritEarned: number;
  templeName?: string;
  ritualLabel?: string;
  wishText?: string;
  arrivedByDrive?: boolean;
  timestamp: string;
}

export interface NationalBuddhistTemple {
  id: string;
  name: string;
  shortName: string;
  designation: string;
  designationNumber: string;
  certAuthority?: string;
  sect: string;
  district: '일산구' | '덕양구';
  address: string;
  lat: number;
  lng: number;
  mainHall: string;
  meritReward: number;
  features: string[];
  description: string;
}

export interface BuddhistLifestyleSettings {
  enabled: boolean;
  soundAlertEnabled: boolean;
  autoPlayMidnightSutra: boolean;
  selectedSutraId: string;
  customYoutubeUrl: string;
  meritPoints: number;
  lastTriggeredByDate: Partial<Record<BuddhistPrayerType, string>>;
  prayerLogs: BuddhistPrayerLog[];
}

export interface TransactionRecord {
  id: string;
  userId: string;
  type:
    | 'salary'
    | 'car_buy'
    | 'car_sell'
    | 'car_repair'
    | 'fee'
    | 'toll'
    | 'quest_reward'
    | 'delivery_reward'
    | 'ubereats_reward'
    | 'house_buy'
    | 'house_sell'
    | 'fuel'
    | 'ev_charge'
    | 'decoration'
    | 'food_order'
    | 'job_income'
    | 'business_revenue'
    | 'bus_revenue'
    | 'leisure'
    | 'buddhist_prayer'
    | 'tax_payment'
    | 'tax_withheld'
    | 'tax_refund'
    | 'gacha_summon'
    | 'character_synergy'
    | 'shaman_fortune'
    | 'royal_allowance'
    | 'royal_activity'
    | 'royal_fief'
    | 'royal_event'
    | 'commoner_season'
    | 'commoner_activity'
    | 'commoner_trade'
    | 'commoner_event'
    | 'emperor_season'
    | 'emperor_decree'
    | 'emperor_project';
  title: string;
  amount: number;
  balanceAfter: number;
  timestamp: string;
  details?: string;
}

export type ImperialBroadcastCategory =
  | '황제 칙령'
  | '정부 발표'
  | '긴급 속보'
  | '경제·부동산'
  | '시민 제보';

export interface ImperialBroadcastNews {
  id: string;
  category: ImperialBroadcastCategory;
  headline: string;
  body: string;
  anchorName: string;
  authorId: string;
  isUrgent?: boolean;
  publishedAt: string;
}

export type BalhaeTaxCollectionZone = 'ALL' | '일산구' | '덕양구' | 'UNPAID_ONLY';

export interface TerritoryTaxTotals {
  ilsanKRW: number;
  deogyangKRW: number;
  directTerritoryKRW: number;
  consumptionKRW: number;
  borderAndTollKRW: number;
}

export interface TaxSettings {
  enabled: boolean;
  incomeTaxRatePct: number; // 근로·배달·사업 소득 원천징수 세율 (%)
  carAcquisitionTaxRatePct: number; // 신차/중고차 취득세율 (%)
  realEstateTaxRatePct: number; // 부동산 취득세율 (%)
  propertyTaxRatePct: number; // 보유 부동산 시가 재산세율 (%)
  vehicleAnnualTaxKRW: number; // 보유 차량 1대당 정기 자동차세 (원)
  businessTaxPerBizKRW: number; // 등록 사업장 1곳당 정기 사업자세 (원)
  territoryLandTaxKRW: number; // 발해제국 황토(영토) 전역 1인당 영토·거주세 (원)
  consumptionVatRatePct: number; // 발해제국 황토 전역 내 소비세(부가세)율 (%)
  domesticTollKRW: number; // 발해제국 황토 전역 내 도로 통행세 (원)
  royalDiscountPct: number; // 황족 계급 세금 감면율 (%)
  emperorExempt: boolean; // 황제/개발자 면세 여부
}

export type TaxBillCategory = '자동차세' | '재산세' | '사업자세' | '영토세' | '종합보유세';

export interface TaxBillRecord {
  id: string;
  userId: string;
  userNickname: string;
  category: TaxBillCategory;
  title: string;
  details: string;
  amountKRW: number;
  breakdown: {
    vehicleTaxKRW: number;
    propertyTaxKRW: number;
    businessTaxKRW: number;
    territoryTaxKRW?: number;
    discountRatePct: number;
  };
  status: 'unpaid' | 'paid';
  issuedAt: string;
  paidAt?: string;
}

export interface HoldingsTaxEstimate {
  vehicleCount: number;
  vehicleTaxKRW: number;
  propertyCount: number;
  propertyValueKRW: number;
  propertyTaxKRW: number;
  businessCount: number;
  businessTaxKRW: number;
  territoryTaxKRW: number;
  subtotalKRW: number;
  discountPct: number;
  isExempt: boolean;
  totalKRW: number;
}

export type IntercityBusRegion =
  | '발해제국 (경기도 고양시)'
  | '대한민국 경기도 전역'
  | '대한민국 충청남도 천안시'
  | '대한민국 충청남도 아산시'
  | '대한민국 세종특별자치시'
  | '대한민국 강원도 춘천시'
  | '대한민국 인천광역시'
  | '대한민국 서울특별시 (대한민국 수도)'
  | '대한민국 강원도 철원군';

export interface IntercityBusStop {
  order: number; // 1..6 (1=출발지, 2~5=중간 경유 정류장 4곳, 6=목적지)
  name: string;
  region: string;
  addressOrLandmark: string;
  lat: number;
  lng: number;
  etaMinutesFromStart: number;
  isOrigin?: boolean;
  isDestination?: boolean;
}

export interface IntercityBusRoute {
  id: string;
  routeNumber: string;
  routeName: string;
  originRegion: IntercityBusRegion;
  originStop: string;
  destinationRegion: IntercityBusRegion;
  destinationStop: string;
  stops: IntercityBusStop[]; // 반드시 출발지 + 중간 4곳 + 목적지 = 6개 정류장
  totalDistanceKm: number;
  estimatedDurationMin: number;
  fareKRW: number;
  assignedBusId?: string;
  assignedBusPlate?: string;
  assignedBusModel?: string;
  ownerId: string;
  ownerNickname: string;
  recommendedByGemini: boolean;
  geminiRationale?: string;
  dispatchCount: number;
  totalEarnedKRW: number;
  active: boolean;
  createdAt: string;
}

export type CharacterCategory = '오너캐' | '자캐' | '가챠캐릭터';
export type CharacterRarity = 'SSR' | 'SR' | 'R' | 'OC';
export type CharacterElement =
  | '빛'
  | '어둠'
  | '화염'
  | '빙결'
  | '뇌전'
  | '바람'
  | '대지'
  | '물리';

export type CharacterBondRelation =
  | '친구'
  | '단짝·파트너'
  | '직장 동료'
  | '가족·형제'
  | '선후배'
  | '룸메이트'
  | '라이벌';

export interface GachaCharacterTemplate {
  id: string;
  name: string;
  originTitle: string;
  rarity: Exclude<CharacterRarity, 'OC'>;
  element?: CharacterElement;
  roleClass: string;
  tagline: string;
  bio: string;
  greetingLine: string;
  synergySkillName?: string;
  synergySkillDesc?: string;
  avatarBadge: string;
  accentColor: string;
}

export interface RegisteredCharacter {
  id: string;
  ownerUserId: string;
  ownerNickname: string;
  name: string;
  category: CharacterCategory;
  originTitle: string;
  rarity: CharacterRarity | 'UR';
  element?: CharacterElement;
  roleClass: string;
  tagline: string;
  bio: string;
  greetingLine: string;
  synergySkillName?: string;
  synergySkillDesc?: string;
  portraitUrl?: string;
  avatarBadge: string;
  accentColor: string;
  includeInGachaPool: boolean;
  isOfficialGachaBase?: boolean;
  gachaTemplateId?: string;
  breakthroughLevel: number;
  bondLevel: number;
  affectionPoints: number;
  createdAt: string;
}

export interface CharacterBondLink {
  id: string;
  userId: string;
  sourceCharacterId: string;
  targetCharacterId: string;
  relationLabel: CharacterBondRelation | string;
  storyMemo: string;
  synergyBonusPct: number;
  jointMissionCount: number;
  createdAt: string;
}

export interface GachaSummonLog {
  id: string;
  userId: string;
  characterId: string;
  characterName: string;
  rarity: CharacterRarity | 'UR';
  element?: CharacterElement;
  avatarBadge: string;
  accentColor: string;
  isNew: boolean;
  breakthroughAfter: number;
  isCustomPoolChar: boolean;
  timestamp: string;
}

export type FortuneConsultationType =
  | 'shaman_divination'
  | 'saju_analysis'
  | 'tarot_reading'
  | 'talisman_charm';

export type ObanggiFlagColor = '백기' | '홍기' | '청기' | '황기' | '흑기';

export interface ShamanHouseInfo {
  id: string;
  name: string;
  masterName: string;
  specialty: string;
  district: '일산구' | '덕양구';
  address: string;
  lat: number;
  lng: number;
  feeKRW: number;
  badge: string;
  accentColor: string;
}

export interface TarotCardDrawn {
  id: number;
  numeral: string;
  nameKr: string;
  nameEn: string;
  emoji: string;
  reversed: boolean;
  positionLabel: string;
  keywords: string[];
  interpretation: string;
}

export interface SajuFiveElements {
  목: number;
  화: number;
  토: number;
  금: number;
  수: number;
}

export interface SajuSummary {
  birthDate: string;
  birthHourLabel: string;
  gender: '남' | '여';
  yearPillar: string;
  monthPillar: string;
  dayPillar: string;
  hourPillar: string;
  zodiacAnimal: string;
  dayMasterElement: '목' | '화' | '토' | '금' | '수';
  fiveElements: SajuFiveElements;
  wealthLuck: number;
  loveLuck: number;
  careerLuck: number;
  drivingLuck: number;
  luckyColor: string;
  luckyNumber: number;
  luckyDirection: string;
}

export interface FortuneConsultationRecord {
  id: string;
  userId: string;
  userNickname: string;
  houseId: string;
  houseName: string;
  masterName: string;
  consultationType: FortuneConsultationType;
  questionTopic: string;
  subjectName: string;
  partnerName?: string;
  feeKRW: number;
  fortuneScore: number;
  headline: string;
  detailedReading: string;
  advice: string;
  obanggiFlag?: ObanggiFlagColor;
  talismanTitle?: string;
  sajuSummary?: SajuSummary;
  tarotCards?: TarotCardDrawn[];
  createdAt: string;
}

export type RoyalTitleRank =
  | '준황족(공작후)'
  | '정3품 군·현주'
  | '정2품 공작·옹주'
  | '종1품 친왕·공주'
  | '정1품 황태제·황태녀';

export type RoyalHeirFocus = '제왕학' | '외교·어학' | '군사·경호' | '예술·교양';

export interface RoyalFiefEstate {
  id: string;
  name: string;
  district: '일산구' | '덕양구' | '접경특구';
  description: string;
  level: number; // 1 ~ 5
  baseYieldKRW: number;
  upgradeCostKRW: number;
  requiredTitle: RoyalTitleRank;
  specialty: string;
}

export interface RoyalCourtEventChoice {
  id: string;
  label: string;
  summary: string;
  balanceDeltaKRW: number;
  prestigeDelta: number;
  graceDelta: number;
  diplomacyDelta: number;
  publicFavorDelta: number;
  palaceHarmonyDelta: number;
  stressDelta: number;
  newsHeadline?: string;
}

export interface RoyalCourtEvent {
  id: string;
  category: '국정·민생' | '외교·통상' | '황실·종친' | '문화·불교';
  title: string;
  description: string;
  proposer: string;
  choices: RoyalCourtEventChoice[];
}

export interface RoyalLifeLog {
  id: string;
  seasonLabel: string;
  category: '일과' | '분기결산' | '궁정사건' | '봉토경영' | '가문·후계' | '작위·책봉';
  title: string;
  summary: string;
  amountKRW?: number;
  timestamp: string;
}

export interface RoyalStats {
  prestige: number; // 황실 위엄 (0~100)
  grace: number; // 품격·교양 (0~100)
  diplomacy: number; // 정무·외교력 (0~100)
  publicFavor: number; // 백성 민심 (0~100)
  palaceHarmony: number; // 황실 화합 (0~100)
  stress: number; // 정무 피로도 (0~100)
}

export interface RoyalLifeProfile {
  userId: string;
  royalTitle: RoyalTitleRank;
  clanBranch: string;
  royalCoatEmoji: string;
  royalAge: number;
  seasonIndex: number;
  stats: RoyalStats;
  fiefs: RoyalFiefEstate[];
  royalDutiesCompleted: number;
  totalRoyalIncomeKRW: number;
  marriagePartnerName?: string;
  marriagePartnerTitle?: string;
  heirName?: string;
  heirAge?: number;
  heirFocus?: RoyalHeirFocus;
  heirCompetence?: number;
  petitionStatus: 'none' | 'pending' | 'approved';
  petitionReason?: string;
  lifeLogs: RoyalLifeLog[];
  updatedAt: string;
}

export type CommonerTierRank =
  | '유랑민(초야 백성)'
  | '정착 양민(호적 등재)'
  | '숙련 장인·상인(행수)'
  | '향약 유생·면리장(향원)'
  | '모범 공신·천거인';

export type CommonerChildFocus = '문과 서당' | '무과 궁술' | '상업 산학' | '의술·본초';

export interface CommonerTradeHolding {
  id: string;
  name: string;
  region: '일산 고을' | '덕양 저잣거리' | '행주나루';
  description: string;
  level: number; // 1 ~ 5
  baseYieldKRW: number;
  upgradeCostKRW: number;
  requiredTier: CommonerTierRank;
  craftSpecialty: string;
}

export interface CommonerFolkEventChoice {
  id: string;
  label: string;
  summary: string;
  balanceDeltaKRW: number;
  diligenceDelta: number;
  craftDelta: number;
  literacyDelta: number;
  neighborBondDelta: number;
  karmaDelta: number;
  fatigueDelta: number;
  newsHeadline?: string;
}

export interface CommonerFolkEvent {
  id: string;
  category: '농상·절기' | '저잣거리·상업' | '서당·향약' | '선행·보시';
  title: string;
  description: string;
  speaker: string;
  choices: CommonerFolkEventChoice[];
}

export interface CommonerExamQuestion {
  id: string;
  levelLabel: '소과(생원시)' | '대과(문과 급제)';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rewardKRW: number;
}

export interface CommonerLifeLog {
  id: string;
  seasonLabel: string;
  category: '고을일과' | '절기결산' | '저잣사건' | '가업경영' | '가계·서당' | '신분·과거';
  title: string;
  summary: string;
  amountKRW?: number;
  timestamp: string;
}

export interface CommonerStats {
  diligence: number; // 근면·성실 (0~100)
  craft: number; // 생업·기예 (0~100)
  literacy: number; // 학식·교양 (0~100)
  neighborBond: number; // 이웃 인심 (0~100)
  karma: number; // 덕행·공덕 (0~100)
  fatigue: number; // 노고·피로도 (0~100)
}

export interface CommonerLifeProfile {
  userId: string;
  commonerTier: CommonerTierRank;
  hometownName: string; // 예: '일산 밤가시골', '덕양 행주마을'
  familyCrestEmoji: string;
  age: number;
  seasonIndex: number;
  stats: CommonerStats;
  holdings: CommonerTradeHolding[];
  workDaysCompleted: number;
  totalEarnedKRW: number;
  passedExamCount: number;
  spouseName?: string;
  spouseRoleLabel?: string;
  childName?: string;
  childAge?: number;
  childFocus?: CommonerChildFocus;
  childProgress?: number;
  lifeLogs: CommonerLifeLog[];
  updatedAt: string;
}

export type EmperorPrestigeRank =
  | '신규 등극 천자'
  | '치세의 명군'
  | '태평성대 성군'
  | '천하제일 대황제';

export type EmperorHeirFocus = '제왕 통치학' | '국방·병법' | '경세·조세' | '외교·문물';

export interface EmperorProject {
  id: string;
  name: string;
  region: '수도 일산구' | '덕양구 행주궁' | '국경·전국';
  description: string;
  level: number; // 1 ~ 5
  baseTreasuryIncomeKRW: number;
  upgradeCostKRW: number;
  requiredRank: EmperorPrestigeRank;
  nationalBenefit: string;
}

export interface EmperorStateEventChoice {
  id: string;
  label: string;
  summary: string;
  citizenGrantKRW: number; // 전 시민 하사금 (0 이상 시 지급)
  authorityDelta: number;
  statecraftDelta: number;
  prosperityDelta: number;
  militaryDelta: number;
  harmonyDelta: number;
  strainDelta: number;
  newsHeadline?: string;
}

export interface EmperorStateEvent {
  id: string;
  category: '국정·조세' | '민생·진휼' | '국방·외교' | '황실·과거';
  title: string;
  description: string;
  ministerName: string;
  choices: EmperorStateEventChoice[];
}

export type EmperorTimeSlot =
  | '묘시·새벽조회'
  | '진사시·어전집무'
  | '오시·수라휴식'
  | '신시·어명순행'
  | '유시·국빈접견'
  | '해시·침전휴식';

export type EmperorMinistryKey = '이조' | '호조' | '예조' | '병조' | '형조' | '공조';

export interface EmperorApprovalStatDelta {
  authority: number;
  statecraft: number;
  prosperity: number;
  military: number;
  harmony: number;
  strain: number;
  vitality?: number;
}

export interface EmperorApprovalDocument {
  id: string;
  docNumber: string;
  ministry: EmperorMinistryKey;
  drafterName: string;
  title: string;
  summary: string;
  urgency: '긴급 어명' | '정기 상신' | '민생 청원';
  treasuryImpactKRW: number;
  citizenGrantKRW: number;
  approveLabel: string;
  approveSummary: string;
  rejectLabel: string;
  rejectSummary: string;
  reviseLabel: string;
  reviseSummary: string;
  approveDeltas: EmperorApprovalStatDelta;
  rejectDeltas: EmperorApprovalStatDelta;
  reviseDeltas: EmperorApprovalStatDelta;
  newsHeadlineOnApprove?: string;
}

export interface EmperorBudgetAllocation {
  welfarePct: number;
  defensePct: number;
  industryPct: number;
  culturePct: number;
}

export interface EmperorMinisterRecord {
  ministry: EmperorMinistryKey;
  roleTitle: string;
  ministerName: string;
  trait: string;
  competence: number; // 0~100
  loyalty: number; // 0~100
}

export interface EmperorLifeLog {
  id: string;
  eraLabel: string;
  category:
    | '어전정무'
    | '연호결산'
    | '국정상소'
    | '국책사업'
    | '칙령반포'
    | '제위·계승'
    | '궁중생활'
    | '서류결재'
    | '예산·인사';
  title: string;
  summary: string;
  amountKRW?: number;
  timestamp: string;
}

export interface EmperorStats {
  authority: number; // 황권·위엄 (0~100)
  statecraft: number; // 경세·통치력 (0~100)
  prosperity: number; // 민생·국부 (0~100)
  military: number; // 국방·군사력 (0~100)
  harmony: number; // 조정·화합 (0~100)
  strain: number; // 옥체 노고 (0~100)
}

export interface EmperorLifeProfile {
  userId: string;
  prestigeRank: EmperorPrestigeRank;
  eraName: string; // 예: '대흥(大興)'
  reignTitle: string; // 예: '대발해제국 성무황제'
  emperorSealEmoji: string;
  emperorAge: number;
  seasonIndex: number;
  dayCount?: number;
  currentTimeSlot?: EmperorTimeSlot;
  vitality?: number; // 옥체 기력 (0~100)
  serenity?: number; // 심신 평온 (0~100)
  lastMealName?: string;
  lastTourLocation?: string;
  stats: EmperorStats;
  projects: EmperorProject[];
  dutiesCompleted: number;
  decreesIssuedCount: number;
  approvedDocsCount?: number;
  rejectedDocsCount?: number;
  approvalQueue?: EmperorApprovalDocument[];
  budget?: EmperorBudgetAllocation;
  ministers?: EmperorMinisterRecord[];
  empressName?: string;
  crownHeirName?: string;
  crownHeirAge?: number;
  crownHeirFocus?: EmperorHeirFocus;
  crownHeirReadiness?: number;
  lifeLogs: EmperorLifeLog[];
  updatedAt: string;
}



