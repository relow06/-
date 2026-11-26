import React, { useState } from 'react';
import {
  useSimulationStore,
  AVANTE_IMAGE_PATH,
  HYUNDAI_LOGO_PATH,
  FILANTE_IMAGE_PATH,
  RENAULT_LOGO_PATH,
  TRAX_IMAGE_PATH,
  TRAILBLAZER_IMAGE_PATH,
  CHEVROLET_LOGO_PATH,
  ELECTRA_IMAGE_PATH,
  BUICK_LOGO_PATH,
  FORD_IMAGE_PATH,
  FORD_LOGO_PATH,
  ATLAS_IMAGE_PATH,
  GOLF_IMAGE_PATH,
  ID4_IMAGE_PATH,
  ID5_IMAGE_PATH,
  VOLKSWAGEN_LOGO_PATH,
  CAMRY_IMAGE_PATH,
  PRIUS_IMAGE_PATH,
  TACOMA_IMAGE_PATH,
  SIENNA_IMAGE_PATH,
  ALPHARD_IMAGE_PATH,
  CROWN_IMAGE_PATH,
  RAV4_IMAGE_PATH,
  TOYOTA_LOGO_PATH,
  PCX_IMAGE_PATH,
  ACCORD_IMAGE_PATH,
  CRV_IMAGE_PATH,
  PILOT_IMAGE_PATH,
  HONDA_LOGO_PATH,
  GRAND_KOLEOS_IMAGE_PATH,
  ARKANA_IMAGE_PATH,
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
} from '../store/simulationStore';
import { CarBrand, CarModel } from '../types';
import {
  ShieldCheck,
  Check,
  Zap,
  Gauge,
  Fuel,
  Cpu,
  Car,
  Sparkles,
  Info,
  Sliders,
  Bus,
  Route,
} from 'lucide-react';

interface ShowroomProps {
  onSuccessNotice: (msg: string) => void;
  onGoToGarage: () => void;
  onGoToDev: () => void;
  showroomMode?: 'passenger' | 'taxi' | 'intercity_bus';
  onChangeShowroomMode?: (mode: 'passenger' | 'taxi' | 'intercity_bus') => void;
  onOpenIntercityBusModal?: () => void;
}

interface CarDataConfig {
  brand: CarBrand;
  model: CarModel;
  isTaxi?: boolean;
  isIntercityBus?: boolean;
  tagline: string;
  image: string;
  logo: string;
  specs: {
    power: string;
    powerSub: string;
    fuelEco: string;
    fuelEcoSub: string;
    torque: string;
    torqueSub: string;
    transmission: string;
    transmissionSub: string;
    engineType: string;
    displacement: string;
    drivetrain: string;
    dimension: string;
    curbWeight: string;
  };
  trims: {
    name: string;
    sub: string;
    features: string[];
  }[];
  colors: {
    name: string;
    hex: string;
    code: string;
  }[];
}

const SCANIA_TOURING_CONFIG: CarDataConfig = {
  brand: '스카니아',
  model: '스카니아 투어링',
  isIntercityBus: true,
  tagline: '스웨덴 스카니아 정통 3축 프리미엄 리무진 시외버스 · 12.7L 450PS DC13 디젤 & 옵티크루즈 12단 AMT · 9대 권역 6정류장 직통 운행',
  image: SCANIA_TOURING_IMAGE_PATH,
  logo: SCANIA_LOGO_PATH,
  specs: {
    power: '450 PS',
    powerSub: '@ 1,900 rpm (DC13 12.7L 직렬 6기통 유로6 디젤)',
    fuelEco: '4.3 km/L',
    fuelEcoSub: '대용량 465L 장거리 연료탱크 · 스카니아 리타더',
    torque: '239 kgf·m',
    torqueSub: '@ 1,000 ~ 1,300 rpm 광폭 저속 고토크 고속 크루징',
    transmission: '스카니아 옵티크루즈 12단 AMT',
    transmissionSub: '전자제어 자동변속 & 5단 유압 리타더 일체형 제동',
    engineType: '스카니아 DC13 직렬 6기통 12.7L XPI 커먼레일 디젤',
    displacement: '12,742 cc (유럽형 3축 하이데커 코치)',
    drivetrain: '후륜 6x2*4 (3축 조향 리어 스티어링 섀시)',
    dimension: '12,070 x 2,550 x 3,800 mm (전고 3.8m HD 하이데커)',
    curbWeight: '14,200 kg',
  },
  trims: [
    {
      name: '투어링 HD 우등 28인승 (시외직통 표준)',
      sub: '스카니아 인체공학 2+1 우등 리클라이닝 시트 · 전 좌석 USB-C · 3축 전자 제어 에어 서스펜션 · 대형 관통형 수하물실',
      features: ['28석 스칸디나비아 우등 시트', '3축 독립 조향 리어 액슬', '옵티크루즈 + 일체형 리타더', 'AEB 긴급제동 & LDW 차선이탈'],
    },
    {
      name: '투어링 럭셔리 스위트 21인승 (VIP 프리미엄)',
      sub: '1+1+1 황실 프라이빗 독립 부스 21석 · 전동 종아리 받침 · 승객석 글래스 루프 환기구 · 고속 Wi-Fi & 앰비언트 라이트',
      features: ['21석 스위트 독립 부스 시트', '듀얼 존 북유럽 냉난방 공조', '3축 전자 가변 에어 서스펜션', '프리미엄 에스프레소 미니바'],
    },
  ],
  colors: [
    { name: '아크틱 실버 메탈릭 (대표)', hex: '#cbd5e1', code: 'ASM' },
    { name: '스칸디나비아 글레이셔 화이트', hex: '#f8fafc', code: 'SGW' },
    { name: '그리핀 네이비 블루', hex: '#1e3a8a', code: 'GNB' },
    { name: '스웨디시 미드나잇 블랙', hex: '#0f172a', code: 'SMB' },
  ],
};

const VOLVO_9700_CONFIG: CarDataConfig = {
  brand: '볼보',
  model: '볼보 9700',
  isIntercityBus: true,
  tagline: '스웨덴 볼보 플래그십 3축 더블데커/하이데커 시외 리무진 버스 · 460PS D11K/D13K & I-Shift 12단 AMT · 9대 권역 6정류장 직통 운행',
  image: VOLVO_9700_IMAGE_PATH,
  logo: VOLVO_LOGO_PATH,
  specs: {
    power: '460 PS',
    powerSub: '@ 1,400 ~ 1,900 rpm (볼보 유로6 직렬 6기통 디젤)',
    fuelEco: '4.2 km/L',
    fuelEcoSub: '대용량 500L 장거리 연료탱크 · 볼보 VEB+ 엔진브레이크',
    torque: '224 kgf·m',
    torqueSub: '@ 1,050 ~ 1,400 rpm 평지·고개길 안정적 고속 추월 토크',
    transmission: '볼보 I-Shift 12단 AMT',
    transmissionSub: 'I-See 지형 예측 자동변속 & VEB+ · 유압 리타더',
    engineType: '볼보 D11K / D13K 유로6 커먼레일 디젤',
    displacement: '10,837 ~ 12,777 cc (3축 플래그십 코치)',
    drivetrain: '후륜 6x2*4 (3축 유압 조향 · 볼보 다이내믹 스티어링)',
    dimension: '14,000 x 2,550 x 4,000 mm (DD 더블데커 풀코치)',
    curbWeight: '15,800 kg',
  },
  trims: [
    {
      name: '9700 우등 28인승 (시외직통 표준)',
      sub: '볼보 인체공학 2+1 가죽 우등 리클라이닝 시트 · 전 좌석 USB-C · VDS 다이내믹 스티어링 & 전방 충돌방지 AEB',
      features: ['28석 볼보 프리미엄 가죽 시트', '볼보 다이내믹 스티어링(VDS)', 'I-Shift 12단 & I-See 예측 변속', '이중 접합 저소음 안전 유리'],
    },
    {
      name: '9700 DD 스위트 21인승 (황실 2층 VIP)',
      sub: '2층 파노라마 글래스 뷰 + 1+1+1 황실 독립 스위트 21석 · 전자 제어 에어 서스펜션 · 4존 클린 에어 공조 & 고속 Wi-Fi',
      features: ['2층 21석 VIP 스위트 독립 부스', '파노라마 스카이 뷰 윈도우', '노면 감응 전자 에어 서스펜션', '승객석 라운지 커피·음료 바'],
    },
  ],
  colors: [
    { name: '코퍼 브론즈 메탈릭 투톤 (대표)', hex: '#b45309', code: 'CBM' },
    { name: '스칸디나비아 글레이셔 화이트', hex: '#f8fafc', code: 'SGW' },
    { name: '노르딕 실버 플래티넘', hex: '#94a3b8', code: 'NSP' },
    { name: '발해 미드나잇 블랙', hex: '#0f172a', code: 'BMB' },
  ],
};

const MAN_LIONS_COACH_CONFIG: CarDataConfig = {
  brand: '만',
  model: '만 라이온스 코치',
  isIntercityBus: true,
  tagline: '독일 만(MAN) 플래그십 3축 유로6 리무진 시외버스 · 470PS D2676 디젤 & TipMatic 12단 · 9대 권역 6정류장 직통 운행',
  image: MAN_LIONS_COACH_IMAGE_PATH,
  logo: MAN_LOGO_PATH,
  specs: {
    power: '470 PS',
    powerSub: '@ 1,800 rpm (MAN 유로6 직렬 6기통 디젤)',
    fuelEco: '4.4 km/L',
    fuelEcoSub: '대용량 525L 장거리 연료탱크 · MAN EVBec 엔진브레이크',
    torque: '245 kgf·m',
    torqueSub: '@ 930 ~ 1,350 rpm 초저회전 고토크 장거리 순항 설계',
    transmission: 'MAN TipMatic 12단 AMT',
    transmissionSub: 'EfficientCruise GPS 지형 예측 변속 · 유압 인타더',
    engineType: 'MAN D2676 LOH 유로6 커먼레일 디젤',
    displacement: '12,419 cc (3축 플래그십 코치)',
    drivetrain: '후륜 6x2*4 (3축 조향 · 전자식 가변 에어 서스펜션)',
    dimension: '13,901 x 2,550 x 3,870 mm (L 3축 풀리무진)',
    curbWeight: '15,400 kg',
  },
  trims: [
    {
      name: '라이온스 코치 우등 28인승 (시외직통 표준)',
      sub: '독일 MAN 인체공학 2+1 가죽 우등 리클라이닝 시트 · 전 좌석 USB-C · EBA 비상자동제동 & LGS 차선이탈 경보',
      features: ['28석 MAN 프리미엄 가죽 우등 시트', 'TipMatic 12단 & EfficientCruise', '전자식 가변 에어 서스펜션(ECAS)', '초대형 관통형 하부 수하물실'],
    },
    {
      name: '라이온스 코치 R08 럭셔리 21인승 (VIP 프리미엄)',
      sub: '1+1+1 황실 프라이빗 라운지 21석 · 전동 레그레스트 & 열선·통풍 · 듀얼 존 아우토반 공조 & 기내 Wi-Fi',
      features: ['21석 황실 독립 스위트 부스', '듀얼 존 독일 정밀 항온 공조', '3축 유압 조향 안정화 장치', 'VIP 미니 라운지 냉장·온수 바'],
    },
  ],
  colors: [
    { name: '알파인 퓨어 화이트 (대표)', hex: '#f8fafc', code: 'APW' },
    { name: '루비 메탈릭 레드', hex: '#b91c1c', code: 'RMR' },
    { name: '바바리아 티타늄 실버', hex: '#94a3b8', code: 'BTS' },
    { name: '발해 미드나잇 블랙', hex: '#0f172a', code: 'BMB' },
  ],
};

const CAR_CATALOG: Record<CarBrand, CarDataConfig> = {
  스카니아: SCANIA_TOURING_CONFIG,
  볼보: VOLVO_9700_CONFIG,
  만: MAN_LIONS_COACH_CONFIG,
  현대: {
    brand: '현대',
    model: '현대 아반떼',
    tagline: '대발해제국 공식 베스트셀링 준중형 세단 · 스마트스트림 가솔린 1.6',
    image: AVANTE_IMAGE_PATH,
    logo: HYUNDAI_LOGO_PATH,
    specs: {
      power: '123 PS',
      powerSub: '@ 6,300 rpm',
      fuelEco: '15.3 km/L',
      fuelEcoSub: '15인치 휠 기준',
      torque: '15.7 kgf·m',
      torqueSub: '@ 4,500 rpm',
      transmission: '스마트 IVT',
      transmissionSub: '무단변속기',
      engineType: 'I4 스마트스트림 G1.6',
      displacement: '1,598 cc',
      drivetrain: '전륜구동 (FF)',
      dimension: '4,710 x 1,825 x 1,420 mm',
      curbWeight: '1,205 kg',
    },
    trims: [
      {
        name: '스마트 (Smart)',
        sub: '스마트스트림 가솔린 1.6 엔진 & 지능형 안전 기술 탑재',
        features: ['전방 충돌방지 보조', '차로 유지 보조', '8인치 디스플레이 오디오', 'LED DRL'],
      },
      {
        name: '모던 (Modern)',
        sub: '가장 많은 사랑을 받는 베스트셀러 트림',
        features: ['10.25인치 내비게이션', '열선/통풍 시트', '스마트키 원격시동', '듀얼 풀오토 에어컨'],
      },
      {
        name: '인스퍼레이션 (Inspiration)',
        sub: '동급 최고 수준의 럭셔리 풀옵션 패키지',
        features: ['HDA 고속도로 주행보조', 'Bose 프리미엄 사운드', '앰비언트 무드램프', '17인치 전면가공 휠'],
      },
    ],
    colors: [
      { name: '사이버 그레이 메탈릭', hex: '#6b7280', code: 'C5G' },
      { name: '아틀라스 화이트', hex: '#f8fafc', code: 'SAW' },
      { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
      { name: '메타 블루 펄', hex: '#1e3a8a', code: 'PM2' },
      { name: '에코트로닉 그레이 펄', hex: '#334155', code: 'PE2' },
    ],
  },
  르노: {
    brand: '르노',
    model: '르노 필랑트',
    tagline: '프렌치 럭셔리 디자인의 정점 · E-Tech 풀 하이브리드 쿠페형 프리미엄 SUV',
    image: FILANTE_IMAGE_PATH,
    logo: RENAULT_LOGO_PATH,
    specs: {
      power: '200 PS',
      powerSub: '듀얼 모터 결합 시스템',
      fuelEco: '15.8 km/L',
      fuelEcoSub: '도심 복합 인증 연비',
      torque: '25.5 kgf·m',
      torqueSub: '엔진+모터 최대 35.7kgf·m',
      transmission: 'E-Tech 멀티모드',
      transmissionSub: '클러치리스 4+2단',
      engineType: '1.2L 3기통 터보 + 듀얼모터',
      displacement: '1,199 cc',
      drivetrain: '전자식 전륜구동 (e-AWD 지원)',
      dimension: '4,780 x 1,890 x 1,640 mm',
      curbWeight: '1,610 kg',
    },
    trims: [
      {
        name: '테크노 (Techno)',
        sub: '오픈R 파노라마 스크린 & 최신 스마트 ADAS 기본 적용',
        features: ['openR 24인치 듀얼 스크린', '차선 이탈 방지', '풀 LED 퓨어 비전 헤드램프', '무선 카플레이'],
      },
      {
        name: '아이코닉 (Iconic)',
        sub: '최고급 천연 가죽과 정밀 방음 설계를 갖춘 프리미엄 트림',
        features: ['천연 나파 가죽 시트', '어라운드 뷰 360', '하만 카돈 사운드 시스템', '핸즈프리 전동 트렁크'],
      },
      {
        name: '에스프리 알핀 (Esprit Alpine)',
        sub: '프렌치 모터스포츠 알핀 헤리티지가 깃든 플래그십 에디션',
        features: ['알핀 전용 다크 크롬 그릴', '20인치 캐스트 휠', '알칸타라 인테리어', '헤드업 디스플레이'],
      },
    ],
    colors: [
      { name: '새틴 미네랄 그레이', hex: '#475569', code: 'SMG' },
      { name: '글레이셔 화이트', hex: '#f8fafc', code: 'GW' },
      { name: '미드나잇 블랙', hex: '#0f172a', code: 'MB' },
      { name: '발렌시아 오렌지', hex: '#c2410c', code: 'VO' },
      { name: '르노 딥 로열 블루', hex: '#1e3a8a', code: 'RB' },
    ],
  },
  쉐보레: {
    brand: '쉐보레',
    model: '쉐보레 트랙스 크로스오버',
    tagline: '동급 최고 공간성 & 스포티 쿠페형 디자인 · 1.2L E-Turbo Prime 파워트레인',
    image: TRAX_IMAGE_PATH,
    logo: CHEVROLET_LOGO_PATH,
    specs: {
      power: '139 PS',
      powerSub: '@ 5,000 rpm',
      fuelEco: '12.7 km/L',
      fuelEcoSub: '복합 공인 연비 (고속 14.3)',
      torque: '22.4 kgf·m',
      torqueSub: '@ 2,500 ~ 4,000 rpm',
      transmission: 'GEN III 6단 자동',
      transmissionSub: '자동변속기',
      engineType: '1.2L 직렬 3기통 E-Turbo Prime',
      displacement: '1,199 cc',
      drivetrain: '전륜구동 (FF)',
      dimension: '4,540 x 1,825 x 1,560 mm',
      curbWeight: '1,300 kg',
    },
    trims: [
      {
        name: 'LT (실속 트림)',
        sub: '8인치 클러스터 & 후방 카메라, 열선 스티어링 휠 등 필수 편의사양',
        features: ['11인치 디스플레이', '후방 주차 보조', '열선 시트', 'LED 헤드램프'],
      },
      {
        name: 'ACTIV (아웃도어 에디션)',
        sub: '티타늄 크롬 인서트 & 18인치 글로스 블랙 휠 아웃도어 특화',
        features: ['ACTIV 전용 범퍼', '에비에이터 루프랙', '젯 블랙 인테리어', '스마트폰 무선충전'],
      },
      {
        name: 'RS (랠리 스포츠)',
        sub: '블랙 보타이 & 19인치 카본 알로이 휠, D컷 스티어링 휠 스포츠 패키지',
        features: ['RS 블랙 보타이', '19인치 알로이 휠', 'D컷 스티어링 휠', '레드 포인트 인테리어'],
      },
    ],
    colors: [
      { name: '스털링 그레이 메탈릭', hex: '#9ca3af', code: 'SG' },
      { name: '퓨어 화이트', hex: '#f8fafc', code: 'PW' },
      { name: '턱시도 블랙', hex: '#0f172a', code: 'TB' },
      { name: '피스타치오 카키', hex: '#84cc16', code: 'PK' },
      { name: '새비지 블루', hex: '#2563eb', code: 'SB' },
    ],
  },
  뷰익: {
    brand: '뷰익',
    model: '뷰익 엘렉트라 E7',
    tagline: 'GM 플러그인 하이브리드(PHEV) 럭셔리 플래그십 SUV · 1.5T 터보 엔진 + 듀얼 모터 결합 1,000km+ 항속거리 & 30인치 6K 디스플레이',
    image: ELECTRA_IMAGE_PATH,
    logo: BUICK_LOGO_PATH,
    specs: {
      power: '286 PS',
      powerSub: '1.5T 터보 + 듀얼 전기모터 시스템 총출력',
      fuelEco: '19.8 km/L',
      fuelEcoSub: '순수 EV 배터리 모드 120km 주행 지원',
      torque: '44.5 kgf·m',
      torqueSub: '엔진+모터 시스템 합산 토크',
      transmission: 'DHT 하이브리드 변속기',
      transmissionSub: '전자식 기어 셀렉터',
      engineType: '1.5L 터보 가솔린 + 24.4kWh 리튬이온 배터리',
      displacement: '플러그인 하이브리드 (PHEV)',
      drivetrain: 'e-AWD 전자식 사륜구동',
      dimension: '4,892 x 1,905 x 1,655 mm',
      curbWeight: '1,980 kg',
    },
    trims: [
      {
        name: '프리퍼드 (Preferred)',
        sub: '30인치 6K 일체형 아이맥스 디스플레이 & 지능형 회생제동 기본 탑재',
        features: ['30인치 6K 곡면 디스플레이', '스마트 원페달 드라이빙', 'LED 매트릭스 램프', '무선 안드로이드 오토'],
      },
      {
        name: '에센스 (Essence)',
        sub: '126색 앰비언트 라이트 & 최고급 통풍·안마 시트 프리미엄 에디션',
        features: ['통풍 및 마사지 시트', '헤드업 디스플레이 (HUD)', '360 서라운드 뷰', '핸즈프리 파워 리프트게이트'],
      },
      {
        name: '아베니르 (Avenir) 플래그십',
        sub: '뷰익 최상위 아베니르 전용 크롬 페시아 & AKG 14스피커 프리미엄 음향',
        features: ['아베니르 시그니처 그릴', 'AKG 14스피커 사운드', '20인치 에어로 다이내믹 휠', '지능형 전자제어 서스펜션'],
      },
    ],
    colors: [
      { name: '샴페인 골드 펄', hex: '#d8c4a5', code: 'CGP' },
      { name: '글래시어 화이트 펄', hex: '#f8fafc', code: 'GWP' },
      { name: '팬텀 블랙 메탈릭', hex: '#0f172a', code: 'PBM' },
      { name: '임페리얼 딥 블루', hex: '#1d4ed8', code: 'IDB' },
      { name: '티타늄 실버', hex: '#94a3b8', code: 'TS' },
    ],
  },
  포드: {
    brand: '포드',
    model: '포드 익스플로러',
    tagline: '아메리칸 정통 대형 7인승 프리미엄 SUV · 2.3L EcoBoost I-4 304마력 & 인텔리전트 4WD 지형관리 시스템',
    image: FORD_IMAGE_PATH,
    logo: FORD_LOGO_PATH,
    specs: {
      power: '304 PS',
      powerSub: '@ 5,500 rpm',
      fuelEco: '8.9 km/L',
      fuelEcoSub: '복합 공인 연비 (고속 10.4)',
      torque: '42.9 kgf·m',
      torqueSub: '@ 3,500 rpm',
      transmission: '셀렉트시프트 10단 자동',
      transmissionSub: '로터리 기어 시프트',
      engineType: '2.3L 직렬 4기통 가솔린 터보 EcoBoost',
      displacement: '2,261 cc',
      drivetrain: '인텔리전트 4WD (지형관리 7모드)',
      dimension: '5,050 x 2,005 x 1,775 mm',
      curbWeight: '2,120 kg',
    },
    trims: [
      {
        name: '리미티드 (Limited) 2.3',
        sub: '포드 코-파일럿360 어시스트+ & B&O 12스피커 오디오 시스템',
        features: ['13.2인치 터치스크린', 'B&O 사운드 시스템', '3열 파워폴드 시트', '트윈 패널 선루프'],
      },
      {
        name: 'ST-Line (스포츠 에디션)',
        sub: 'ST 전용 블랙 하이글로시 메시 그릴 & 레드 액센트 인테리어',
        features: ['20인치 알로이 휠', 'ST 스포츠 튜닝 서스펜션', '액티브 X 스포츠 시트', '블랙 루프 레일'],
      },
      {
        name: '플래티넘 (Platinum) 플래그십',
        sub: '새틴 알루미늄 피니시 & 최고급 세미 아닐린 가죽 시트 최상위 모델',
        features: ['21인치 다이아몬드 컷팅 휠', '세미 아닐린 가죽 시트', '액티브 모션 마사지 시트', '헤드업 디스플레이'],
      },
    ],
    colors: [
      { name: '베이퍼 블루 메탈릭', hex: '#3b82f6', code: 'VBM' },
      { name: '스타 화이트 메탈릭', hex: '#f8fafc', code: 'SWM' },
      { name: '아게이트 블랙 메탈릭', hex: '#0f172a', code: 'ABM' },
      { name: '카보나이즈드 그레이', hex: '#475569', code: 'CG' },
      { name: '래피드 레드 메탈릭', hex: '#b91c1c', code: 'RRM' },
    ],
  },
  폭스바겐: {
    brand: '폭스바겐',
    model: '폭스바겐 아틀라스',
    tagline: '독일 명품 대형 7인승 패밀리 SUV · 2.0 TSI / VR6 4MOTION & IQ.DRIVE',
    image: ATLAS_IMAGE_PATH,
    logo: VOLKSWAGEN_LOGO_PATH,
    specs: {
      power: '273 PS',
      powerSub: '@ 5,500 rpm (2.0 TSI 터보)',
      fuelEco: '9.3 km/L',
      fuelEcoSub: '복합 연비 기준',
      torque: '37.7 kgf·m',
      torqueSub: '@ 1,600 ~ 4,300 rpm',
      transmission: '8단 자동변속기',
      transmissionSub: '팁트로닉 수동 모드 지원',
      engineType: '2.0L 직렬 4기통 TSI 가솔린 직분사 터보',
      displacement: '1,984 cc',
      drivetrain: '4MOTION 상시 사륜구동 (액티브 컨트롤)',
      dimension: '5,098 x 1,990 x 1,780 mm',
      curbWeight: '2,095 kg',
    },
    trims: [
      {
        name: 'SE with Technology',
        sub: 'IQ.DRIVE 반자율 주행 & 12인치 디스플레이 & 핸즈프리 이지 오픈 테일게이트',
        features: ['트래블 어시스트 (IQ.DRIVE)', '12인치 인포테인먼트', '3존 클리마트로닉 풀오토 에어컨', '무선 앱 커넥트'],
      },
      {
        name: 'SEL 프리미엄 7인승',
        sub: '파노라마 선루프 & 하만카돈 프리미엄 오디오 & 3열 넉넉한 독립 레그룸',
        features: ['하만카돈 프리미엄 사운드', '파노라믹 틸팅 선루프', '헤드업 디스플레이 (HUD)', '통풍 및 열선 천연 가죽 시트'],
      },
      {
        name: 'R-Line 플래그십 블랙 에디션',
        sub: 'R-Line 전용 프론트/리어 범퍼 & 21인치 투톤 알로이 휠 & 스테인리스 페달',
        features: ['21인치 알로이 휠', 'R-Line 전용 외관 익스테리어', '30컬러 앰비언트 라이트', '에어리어 뷰 360 카메라'],
      },
    ],
    colors: [
      { name: '플래티넘 그레이 메탈릭', hex: '#64748b', code: 'PGM' },
      { name: '퓨어 화이트', hex: '#f8fafc', code: 'PW' },
      { name: '딥 블랙 펄 에센스', hex: '#0f172a', code: 'DBP' },
      { name: '오로라 레드 크로마', hex: '#dc2626', code: 'ARC' },
      { name: '실버 미스트 메탈릭', hex: '#94a3b8', code: 'SMM' },
    ],
  },
  토요타: null as any,
  렉서스: null as any,
  혼다: null as any,
  GMC: null as any,
  캐딜락: null as any,
  테슬라: null as any,
  BMW: null as any,
  '메르세데스 벤츠': null as any,
  아우디: null as any,
  기아: null as any,
  BYD: null as any,
  지커: null as any,
  MG: null as any,
  위안청: null as any,
  EM오토: null as any,
};

export const GOLF_CONFIG: CarDataConfig = {
  brand: '폭스바겐',
  model: '폭스바겐 골프',
  tagline: '전 세계 해치백의 영원한 기준 · 2.0 TDI / TSI 터보 & 다이내믹 핸들링 & IQ.LIGHT',
  image: GOLF_IMAGE_PATH,
  logo: VOLKSWAGEN_LOGO_PATH,
  specs: {
    power: '150 PS',
    powerSub: '@ 3,000 ~ 4,200 rpm',
    fuelEco: '17.8 km/L',
    fuelEcoSub: '동급 최고 수준 고속 연비',
    torque: '36.7 kgf·m',
    torqueSub: '@ 1,600 ~ 2,750 rpm',
    transmission: '7단 DSG',
    transmissionSub: '듀얼클러치 초고속 직결 변속',
    engineType: '2.0L 직렬 4기통 디젤 직분사 터보차저',
    displacement: '1,968 cc',
    drivetrain: '전륜구동 (FF)',
    dimension: '4,285 x 1,790 x 1,455 mm',
    curbWeight: '1,490 kg',
  },
  trims: [
    {
      name: '2.0 TDI Premium (기본형)',
      sub: '10.25인치 디지털 콕핏 프로 & 10인치 MIB3 내비게이션 & LED 헤드램프',
      features: ['디지털 콕핏 프로', '무선 안드로이드 오토/카플레이', '전후방 주차 센서', '앞좌석 열선 시트'],
    },
    {
      name: '2.0 TDI Prestige (베스트셀러)',
      sub: 'IQ.LIGHT LED 매트릭스 & 파노라믹 선루프 & 헤드업 디스플레이 (HUD)',
      features: ['IQ.LIGHT LED 매트릭스', '파노라믹 선루프', '윈드실드 HUD', '30컬러 앰비언트 라이트'],
    },
    {
      name: 'R-Line 스포츠 에디션',
      sub: 'R-Line 전용 스포츠 버킷 시트 & D컷 스티어링 휠 & 18인치 알로이 휠',
      features: ['R-Line 전용 프론트/리어 범퍼', '스포츠 가죽 스티어링 휠', '18인치 베르가모 휠', '스포츠 서스펜션'],
    },
  ],
  colors: [
    { name: '퓨어 화이트', hex: '#ffffff', code: '0Q0Q' },
    { name: '딥 블랙 펄 에센스', hex: '#0f172a', code: '2T2T' },
    { name: '돌핀 그레이 메탈릭', hex: '#4b5563', code: 'B0B0' },
    { name: '아네모네 블루 메탈릭', hex: '#1d4ed8', code: '8E8E' },
    { name: '킹스 레드 메탈릭', hex: '#b91c1c', code: 'P8P8' },
  ],
};

export const ID4_CONFIG: CarDataConfig = {
  brand: '폭스바겐',
  model: '폭스바겐 ID.4',
  tagline: '폭스바겐 100% 순수전기 패밀리 SUV · 82kWh 대용량 배터리 & 421km 주행 & IQ.드라이브',
  image: ID4_IMAGE_PATH,
  logo: VOLKSWAGEN_LOGO_PATH,
  specs: {
    power: '204 PS (150 kW)',
    powerSub: '후륜 싱글 고효율 영구자석 전기모터',
    fuelEco: '4.7 km/kWh (전비)',
    fuelEcoSub: '1회 충전 421km (도심 451km / 고속 384km)',
    torque: '31.6 kgf·m',
    torqueSub: '310 Nm 즉각적인 전기 토크',
    transmission: '1단 자동감속기',
    transmissionSub: '전자식 시프트 바이 와이어 (Shift-by-Wire)',
    engineType: '82 kWh 리튬이온 고전압 배터리 (급속 135kW 지원)',
    displacement: '0 cc (순수 전기차 EV)',
    drivetrain: '후륜구동 (RWD)',
    dimension: '4,585 x 1,850 x 1,615 mm',
    curbWeight: '2,142 kg',
  },
  trims: [
    {
      name: 'ID.4 Pro Lite (스탠다드)',
      sub: '5.3인치 ID.콕핏 & 12인치 디스커버 프로 내비 & IQ.드라이브 기본 탑재',
      features: ['82kWh 대용량 배터리', 'IQ.드라이브 주행 보조', '19인치 하마르 휠', '무선 앱 커넥트'],
    },
    {
      name: 'ID.4 Pro (베스트셀러 프리미엄)',
      sub: 'IQ.라이트 LED 매트릭스 & 파노라마 글래스 루프 & 핸즈프리 전동 트렁크',
      features: ['IQ.라이트 LED 매트릭스', '30컬러 앰비언트 라이트', '앞좌석 마사지 시트', '파노라마 글래스 루프'],
    },
    {
      name: 'ID.4 GTX (고성능 사륜구동)',
      sub: '299마력 듀얼 모터 AWD & 20인치 스포츠 휠 & 전용 레드 스티치 인테리어',
      features: ['299 PS 듀얼 모터 AWD', 'GTX 전용 바디킷', '20인치 야라마 휠', '스포츠 시트 & 서스펜션'],
    },
  ],
  colors: [
    { name: '글레이셔 화이트 메탈릭', hex: '#f1f5f9', code: '2Y2Y' },
    { name: '블루 더스크 메탈릭', hex: '#1e3a8a', code: 'H7H7' },
    { name: '스케일 실버 메탈릭', hex: '#94a3b8', code: '1T1T' },
    { name: '그레나딜라 블랙 메탈릭', hex: '#09090b', code: '0E0E' },
    { name: '문스톤 그레이', hex: '#64748b', code: 'C2C2' },
  ],
};

export const ID5_CONFIG: CarDataConfig = {
  brand: '폭스바겐',
  model: '폭스바겐 ID.5',
  tagline: '폭스바겐 순수전기 에어로 쿠페 SUV (ID.5 Pro) · 82.8kWh 대용량 배터리 & 434km 주행 & Cd 0.26 쿠페 실루엣',
  image: ID5_IMAGE_PATH,
  logo: VOLKSWAGEN_LOGO_PATH,
  specs: {
    power: '286 PS (210 kW)',
    powerSub: '후륜 APP550 고성능 영구자석 전기모터',
    fuelEco: '5.0 km/kWh (전비)',
    fuelEcoSub: '1회 충전 434km (도심 460km / 고속 402km)',
    torque: '55.6 kgf·m',
    torqueSub: '545 Nm 압도적인 즉각 전기 토크',
    transmission: '1단 자동감속기',
    transmissionSub: '전자식 시프트 바이 와이어 (Shift-by-Wire)',
    engineType: '82.8 kWh 리튬이온 고전압 배터리 (급속 175kW 지원)',
    displacement: '0 cc (순수 전기차 EV)',
    drivetrain: '후륜구동 (RWD) / GTX 듀얼모터 AWD',
    dimension: '4,599 x 1,852 x 1,613 mm (에어로 쿠페 SUV)',
    curbWeight: '2,140 kg',
  },
  trims: [
    {
      name: 'ID.5 Pro Lite (에어로 쿠페 스탠다드)',
      sub: '286마력 APP550 모터 & 12.9인치 차세대 인포테인먼트 & IQ.드라이브 기본 탑재',
      features: ['82.8kWh 대용량 배터리', 'Cd 0.26 쿠페 에어로다이나믹', '19인치 하마르 알로이 휠', 'IDA 한국어 음성 어시스턴트'],
    },
    {
      name: 'ID.5 Pro (공식 대표 쿠페 SUV)',
      sub: 'IQ.라이트 LED 매트릭스 & 파노라마 글래스 루프 & 에르고 액티브 마사지 시트 & 하만카돈 사운드',
      features: ['IQ.라이트 LED 매트릭스', '파노라마 글래스 선루프', '하만카돈 프리미엄 사운드', '앞좌석 에르고 액티브 마사지 시트'],
    },
    {
      name: 'ID.5 GTX 4MOTION (340마력 듀얼모터)',
      sub: '340마력 듀얼 모터 사륜구동 & 21인치 스포츠 휠 & DCC 어댑티브 섀시 컨트롤 & GTX 레드 스티치',
      features: ['340 PS 듀얼 모터 AWD', 'DCC 어댑티브 섀시 컨트롤', '21인치 나라쿠 스포츠 휠', 'GTX 전용 스포츠 버킷 시트'],
    },
  ],
  colors: [
    { name: '글레이셔 화이트 메탈릭 (블랙 루프 대표)', hex: '#f1f5f9', code: '2Y2Y' },
    { name: '문스톤 그레이', hex: '#64748b', code: 'C2C2' },
    { name: '그레나딜라 블랙 메탈릭', hex: '#09090b', code: '0E0E' },
    { name: '코스타 아줄 블루 메탈릭', hex: '#1d4ed8', code: '3B3B' },
    { name: '킹스 레드 메탈릭', hex: '#b91c1c', code: 'P8P8' },
  ],
};

export const CAMRY_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 캠리',
  tagline: '글로벌 하이브리드 세단의 절대 기준 · 2.5L 직렬 4기통 5세대 하이브리드 & e-CVT & TSS 3.0',
  image: CAMRY_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '227 PS',
    powerSub: '@ 6,000 rpm (시스템 총 출력)',
    fuelEco: '18.1 km/L',
    fuelEcoSub: '도심 18.8 / 고속 17.3 1등급 복합 연비',
    torque: '22.5 kgf·m',
    torqueSub: '@ 3,600 ~ 5,200 rpm (엔진 토크)',
    transmission: 'e-CVT',
    transmissionSub: '전자식 무단 변속기 & EV 모드 지원',
    engineType: '2.5L D-4S 가솔린 + 5세대 전기모터 하이브리드',
    displacement: '2,487 cc',
    drivetrain: '전륜구동 (FF) / 전자식 E-Four 4WD 지원',
    dimension: '4,920 x 1,840 x 1,445 mm',
    curbWeight: '1,595 kg',
  },
  trims: [
    {
      name: '2.5 하이브리드 LE (스탠다드)',
      sub: '16인치 알로이 휠 & 8인치 디스플레이 오디오 & 바이-LED 헤드램프 & TSS 3.0',
      features: ['Toyota Safety Sense 3.0', '바이-LED 헤드램프', '8인치 터치 디스플레이', '무선 카플레이/안드로이드 오토'],
    },
    {
      name: '2.5 하이브리드 XLE (베스트셀러)',
      sub: '18인치 투톤 휠 & 12.3인치 풀 디지털 클러스터 & 헤드업 디스플레이 (HUD) & JBL 프리미엄 9스피커',
      features: ['12.3인치 디지털 계기판', '헤드업 디스플레이 (HUD)', 'JBL 9스피커 오디오', '운전석/조수석 통풍 및 열선 시트'],
    },
    {
      name: '2.5 하이브리드 XSE (스포츠 플래그십)',
      sub: '19인치 블랙 스포츠 휠 & 전용 메쉬 그릴 & 리어 스포일러 & 스포츠 서스펜션',
      features: ['19인치 글로스 블랙 휠', '전용 스포츠 범퍼 & 리어 스포일러', '패들 시프트', '스포츠 튜닝 서스펜션'],
    },
  ],
  colors: [
    { name: '플래티넘 화이트 펄', hex: '#f8fafc', code: '089' },
    { name: '실버 메탈릭', hex: '#94a3b8', code: '1D6' },
    { name: '애티튜드 블랙 마이카', hex: '#0f172a', code: '218' },
    { name: '이모셔널 레드', hex: '#b91c1c', code: '3U5' },
    { name: '다크 블루 마이카', hex: '#1e3a8a', code: '8X8' },
  ],
};

export const PRIUS_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 프리우스',
  tagline: '하이브리드 아이콘의 완벽한 5세대 진화 · 2.0L 5세대 직병렬 하이브리드 & 20.9 km/L 초고효율 연비 & 해머헤드 디자인',
  image: PRIUS_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '196 PS',
    powerSub: '@ 6,000 rpm (2.0L 하이브리드 시스템 총 출력)',
    fuelEco: '20.9 km/L',
    fuelEcoSub: '도심 21.5 / 고속 20.2 압도적 1등급 연비',
    torque: '19.2 kgf·m',
    torqueSub: '@ 4,400 ~ 5,200 rpm (전기모터 즉각 응답)',
    transmission: 'e-CVT',
    transmissionSub: '전자식 무단 변속기 & EV 드라이브 모드',
    engineType: '2.0L 직렬 4기통 다이내믹 포스 + 5세대 하이브리드',
    displacement: '1,987 cc',
    drivetrain: '전륜구동 (FF) / TNGA 2세대 저중심 플랫폼',
    dimension: '4,600 x 1,780 x 1,420 mm',
    curbWeight: '1,445 kg',
  },
  trims: [
    {
      name: '2.0 하이브리드 LE (스탠다드)',
      sub: '해머헤드 풀 LED 헤드램프 & 12.3인치 토요타 커넥트 & Toyota Safety Sense 3.0 기본 탑재',
      features: ['Toyota Safety Sense 3.0', '7인치 멀티 인포메이션 디스플레이', '바이-LED 헤드램프', '무선 애플 카플레이/안드로이드 오토'],
    },
    {
      name: '2.0 하이브리드 XLE (베스트셀러)',
      sub: '19인치 투톤 머신드 컷 알로이 휠 & 파노라믹 글래스 루프 & 1열 열선·통풍 시트 & 디지털 키',
      features: ['19인치 알로이 휠 & 글래스 루프', '12.3인치 대형 터치 디스플레이', '파노라믹 뷰 모니터 (360°)', '엠비언트 라이트 & 전동 트렁크'],
    },
    {
      name: '2.0 플러그인 하이브리드(PHEV) XSE',
      sub: '13.6kWh 리튬이온 배터리 순수 EV 64km 주행 & 시스템 총 출력 223 PS 스포츠 튜닝',
      features: ['PHEV 223 PS 고출력 하이브리드', '순수 전기 주행 64km (외부 충전 지원)', 'JBL 프리미엄 8스피커 사운드', '전용 머스타드·스포츠 인테리어'],
    },
  ],
  colors: [
    { name: '머스타드 옐로우 (투톤 블랙 루프)', hex: '#ca9e1b', code: '5C5' },
    { name: '플래티넘 화이트 펄', hex: '#f8fafc', code: '089' },
    { name: '애쉬 그레이 메탈릭', hex: '#64748b', code: '1M2' },
    { name: '애티튜드 블랙 마이카', hex: '#0f172a', code: '218' },
    { name: '이모셔널 레드 II', hex: '#b91c1c', code: '3U5' },
  ],
};

export const TACOMA_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 타코마',
  tagline: '북미 최고의 정통 오프로드 중형 픽업트럭 · 2.4L i-FORCE 터보 & 트레일헌터(Trailhunter) 오버랜딩 스펙 & 전자식 4WD',
  image: TACOMA_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '278 ~ 326 PS',
    powerSub: '@ 6,000 rpm (i-FORCE 2.4L 터보 / i-FORCE MAX)',
    fuelEco: '10.8 km/L',
    fuelEcoSub: '고강도 오프로드 4WD 픽업 복합 연비',
    torque: '43.8 ~ 64.3 kgf·m',
    torqueSub: '@ 1,700 rpm 막강한 저속 락크롤링 토크',
    transmission: '8단 전자제어 자동변속기',
    transmissionSub: '전자식 2단 트랜스퍼 케이스 (4H / 4L 로우 기어)',
    engineType: '2.4L 직렬 4기통 i-FORCE 가솔린 직분사 터보',
    displacement: '2,393 cc',
    drivetrain: '파트타임 / 풀타임 4륜구동 (전자식 리어 디프 락)',
    dimension: '5,410 x 1,978 x 1,895 mm (더블캡 픽업)',
    curbWeight: '2,140 kg (최대 견인 2,948 kg)',
  },
  trims: [
    {
      name: 'SR5 / TRD 스포츠 4WD (기본)',
      sub: 'TNGA-F 고강성 보디 온 프레임 & 8인치 멀티미디어 & 스마트 플렉스 리프 스프링',
      features: ['TNGA-F 고강성 프레임', 'Toyota Safety Sense 3.0', '전자식 4WD 트랜스퍼', '트레일러 스웨이 컨트롤'],
    },
    {
      name: 'TRD 오프로드 프리미엄 (인기 대표)',
      sub: '빌스타인 리모트 리저버 쇽업소버 & 멀티 터레인 셀렉트(MTS) & 크롤 컨트롤 & 14인치 터치스크린',
      features: ['빌스타인 오프로드 서스펜션', '전자식 리어 디퍼렌셜 락', '14인치 대형 디스플레이', '크롤 컨트롤 & 언더바디 스키드 플레이트'],
    },
    {
      name: '트레일헌터 (Trailhunter 오버랜딩 에디션)',
      sub: '올드맨이뮤 2.5인치 포지드 모노튜브 쇼크 & 하이마운트 스노클 & ARB 루프랙 & 브론즈 18인치 휠',
      features: ['ARB 헤비듀티 스틸 리어 범퍼 & 베드랙', '하이마운트 에어 인테이크(스노클)', 'RIGID LED 안개등 & 2400W AC 인버터', '18인치 브론즈 휠 & 33인치 굿이어 MT 타이어'],
    },
  ],
  colors: [
    { name: '브론즈 옥사이드 메탈릭 (트레일헌터)', hex: '#786c57', code: '6X1' },
    { name: '아이스 캡 화이트', hex: '#f8fafc', code: '040' },
    { name: '미드나잇 블랙 메탈릭', hex: '#0f172a', code: '218' },
    { name: '언더그라운드 그레이', hex: '#475569', code: '1L7' },
    { name: '솔라 옥탄 오렌지', hex: '#ea580c', code: '4Z7' },
  ],
};

export const SIENNA_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 시에나',
  tagline: '북미·발해 패밀리 미니밴의 제왕 · 2.5L E-Four 사륜 하이브리드 & 스포티 XSE 스타일링 & 2열 오토만 캡틴 시트',
  image: SIENNA_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '246 PS',
    powerSub: '시스템 합산 출력 (2.5L 가솔린 + E-Four 전기모터)',
    fuelEco: '14.5 km/L',
    fuelEcoSub: '국내·북미 동급 최강 하이브리드 미니밴 복합연비',
    torque: '24.1 kgf·m',
    torqueSub: '@ 4,400 rpm (즉각적인 듀얼 전기모터 토크 어시스트)',
    transmission: 'e-CVT (전자식 무단변속기)',
    transmissionSub: '시퀀셜 시프트 매틱 & 에코/노멀/스포츠/EV 모드',
    engineType: '2.5L 직렬 4기통 다이내믹 포스 하이브리드',
    displacement: '2,487 cc',
    drivetrain: '전자식 사륜구동 E-Four (FWD 선택 가능)',
    dimension: '5,175 x 1,995 x 1,775 mm (7인승 VIP 미니밴)',
    curbWeight: '2,185 kg',
  },
  trims: [
    {
      name: '2.5 하이브리드 XLE FWD (스탠다드)',
      sub: '듀얼 파워 슬라이딩 도어 & 핸즈프리 킥센서 & Toyota Safety Sense 3.0 & 4존 독립 풀오토 에어컨',
      features: ['듀얼 킥센서 파워 슬라이딩 도어', 'Toyota Safety Sense 3.0', '9인치~12.3인치 멀티미디어', '4존 독립 제어 에어컨'],
    },
    {
      name: '2.5 하이브리드 XSE 스포츠 AWD (인기 대표)',
      sub: '대형 허니콤 스포츠 메쉬 그릴 & 20인치 다크 알로이 휠 & 스포츠 튜닝 서스펜션 & E-Four 사륜구동',
      features: ['XSE 전용 메쉬 그릴 & 스포츠 범퍼', '20인치 다크 메탈릭 알로이 휠', 'E-Four 전자식 AWD 시스템', '루비 플레어 펄 스포츠 스타일링'],
    },
    {
      name: '2.5 하이브리드 E-Four 플래티넘 VIP',
      sub: '2열 슈퍼 롱 슬라이드 레그레스트 오토만 시트 & 11.6인치 리어 엔터테인먼트 & 12스피커 JBL 오디오',
      features: ['2열 오토만 리클라이닝 캡틴 시트', '11.6인치 후석 풀HD 엔터테인먼트', 'JBL 프리미엄 12스피커 & 헤드업 디스플레이', '1,500W AC 인버터 & 내장형 차량용 진공청소기'],
    },
  ],
  colors: [
    { name: '루비 플레어 펄 (XSE 대표 레드)', hex: '#991b1b', code: '3T3' },
    { name: '윈드 칠 펄 화이트', hex: '#f8fafc', code: '089' },
    { name: '시멘트 그레이', hex: '#64748b', code: '1H5' },
    { name: '미드나잇 블랙 메탈릭', hex: '#0f172a', code: '218' },
    { name: '블루프린트 딥 블루', hex: '#1e3a8a', code: '8X8' },
  ],
};

export const ALPHARD_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 알파드',
  tagline: '최고급 의전용 럭셔리 쇼퍼 드리븐 MPV · 2.5L E-Four 하이브리드 & 2열 이그제큐티브 라운지 시트 & 15스피커 JBL 오디오',
  image: ALPHARD_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '250 PS',
    powerSub: '시스템 합산 출력 (2.5L A25A-FXS + E-Four 전기모터)',
    fuelEco: '13.5 km/L',
    fuelEcoSub: '국내·발해 복합 공인연비 (E-Four 사륜 하이브리드)',
    torque: '24.4 kgf·m',
    torqueSub: '@ 4,300 ~ 4,500 rpm (정숙한 전기모터 토크 어시스트)',
    transmission: 'e-CVT (전자식 무단변속기)',
    transmissionSub: '시퀀셜 시프트 매틱 & 저소음 멀티모드 EV 주행',
    engineType: '2.5L 직렬 4기통 다이내믹 포스 하이브리드 (TNGA-K)',
    displacement: '2,487 cc',
    drivetrain: 'E-Four 전자식 사륜구동 (AWD)',
    dimension: '5,005 x 1,850 x 1,955 mm (7인승 이그제큐티브 라운지)',
    curbWeight: '2,320 kg',
  },
  trims: [
    {
      name: '2.5 하이브리드 Z (스탠다드 라운지)',
      sub: '나파 합성 가죽 캡틴 시트 · 14인치 터치 디스플레이 & 파노라믹 뷰 모니터 & Toyota Safety Sense 3.0',
      features: ['2.5 HEV E-Four 사륜구동', '14인치 대형 센터 디스플레이', '듀얼 파워 슬라이딩 도어', 'Toyota Safety Sense 3.0'],
    },
    {
      name: '2.5 하이브리드 이그제큐티브 라운지 (공식 VIP 대표)',
      sub: '2열 최고급 이그제큐티브 라운지 전동 오토만·마사지·탈착식 터치 컨트롤러 · 좌우 독립 문루프 & 14인치 후석 엔터테인먼트',
      features: ['2열 이그제큐티브 라운지 마사지 시트', '탈착식 스마트폰형 터치 컨트롤러', 'JBL 프리미엄 15스피커 사운드', '전동 쉐이드 & 좌우 독립 문루프'],
    },
    {
      name: '2.5 하이브리드 로얄 라운지 (4인승 황실 의전)',
      sub: '전용 격벽 사운드월 · 대형 48인치 리어 시네마 디스플레이 & 오토만 풀 플랫 VIP 스위트 · 냉장 바',
      features: ['4인승 퍼스트클래스 VIP 격벽', '전동 오토 스텝 & 풀플랫 리클라이닝', '차음 이중접합 어쿠스틱 글래스', 'VIP 전용 쿨링 미니바'],
    },
  ],
  colors: [
    { name: '블랙 메탈릭 (대표)', hex: '#09090b', code: '202' },
    { name: '플래티넘 화이트 펄', hex: '#f8fafc', code: '089' },
    { name: '프레셔스 레오 브론즈', hex: '#785c48', code: '4Y7' },
  ],
};

export const CROWN_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 크라운',
  tagline: '혁신과 전통의 토요타 플래그십 크로스오버 세단 (16세대 크라운) · 2.5L 바이폴라 하이브리드 E-Four & 2.4L 듀얼 부스트 AWD',
  image: CROWN_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '239 ~ 348 PS',
    powerSub: '2.5 HEV 시스템 합산 239 PS / 2.4 듀얼 부스트 터보 하이브리드 348 PS',
    fuelEco: '17.2 km/L',
    fuelEcoSub: '국내·발해 복합 공인연비 (2.5L 하이브리드 E-Four 기준)',
    torque: '22.5 ~ 46.9 kgf·m',
    torqueSub: 'E-Four 사륜 트랙션 / 2.4 터보 듀얼 부스트 E-Axle 고출력 토크',
    transmission: 'e-CVT / Direct-Shift 6단 자동변속기',
    transmissionSub: '패들 시프트 · 어댑티브 가변 서스펜션(AVS) & 후륜 조향 DRS',
    engineType: '2.5L 바이폴라 NiMH 하이브리드 / 2.4L 가솔린 터보 하이브리드',
    displacement: '2,487 cc / 2,393 cc',
    drivetrain: 'E-Four 전자식 사륜구동 / E-Axle 상시 AWD',
    dimension: '4,980 x 1,840 x 1,540 mm (패스트백 플래그십 크로스오버)',
    curbWeight: '1,825 kg',
  },
  trims: [
    {
      name: '2.5 하이브리드 E-Four (인기 대표)',
      sub: '바이폴라 니켈수소 배터리 하이브리드(17.2km/L) · 해머헤드 와이드 LED 라이트바 & 12.3인치 듀얼 디스플레이 & 나파가죽 시트',
      features: ['239 PS 2.5L HEV E-Four (17.2 km/L)', '바이폴라 니켈메탈 고효율 배터리', '해머헤드 풀-LED 일자형 라이트바', 'Toyota Safety Sense 3.0 & 어드밴스드 파크'],
    },
    {
      name: '2.5 하이브리드 프레셔스 바이톤 (플래티넘)',
      sub: '프레셔스 브론즈 투톤 익스테리어 · JBL 11스피커 프리미엄 오디오 & 디지털 룸미러 & 헤드업 디스플레이(HUD)',
      features: ['시그니처 바이톤 투톤 보디 컬러', 'JBL 11스피커 클라리파이 사운드', '1열 통풍/열선 & 전동 스티어링 칼럼', '파노라마 문루프 & 21인치 알로이 휠'],
    },
    {
      name: '2.4 듀얼 부스트 하이브리드 AWD (최상위 퍼포먼스)',
      sub: '348마력 2.4L 터보 + 다이렉트 시프트 6단 자동변속기 · E-Axle 리어 고출력 모터 & 가변 서스펜션(AVS) · DRS 후륜 조향',
      features: ['348 PS 2.4L 터보 듀얼 부스트 AWD', '다이렉트 시프트 6단 자동변속기', '어댑티브 가변 서스펜션(AVS) + DRS 후륜조향', '전용 21인치 블랙 머시닝 단조 스타일 휠'],
    },
  ],
  colors: [
    { name: '프레셔스 브론즈 바이톤 (대표)', hex: '#8f6149', code: '4Y6' },
    { name: '프레셔스 화이트 펄', hex: '#f8fafc', code: '090' },
    { name: '블랙 메탈릭', hex: '#0f172a', code: '202' },
    { name: '이모셔널 레드 II', hex: '#b91c1c', code: '3U5' },
    { name: '메탈 스트림 실버', hex: '#94a3b8', code: '1K0' },
  ],
};

export const RAV4_CONFIG: CarDataConfig = {
  brand: '토요타',
  model: '토요타 라브4',
  tagline: '6세대 NEW RAV4 글로벌 베스트셀러 하이브리드 SUV · 2.5L 5세대 HEV E-Four & 해머헤드 최신 패밀리룩 & 투톤 루프',
  image: RAV4_IMAGE_PATH,
  logo: TOYOTA_LOGO_PATH,
  specs: {
    power: '236 PS',
    powerSub: '시스템 합산 출력 (2.5L A25A-FXS + E-Four 듀얼 전기모터)',
    fuelEco: '16.2 km/L',
    fuelEcoSub: '국내·발해 복합 공인연비 (5세대 하이브리드 E-Four)',
    torque: '22.5 kgf·m',
    torqueSub: '@ 3,600 ~ 5,200 rpm (전기모터 즉각 토크 어시스트)',
    transmission: 'e-CVT (전자식 무단변속기)',
    transmissionSub: '시퀀셜 시프트 매틱 & 트레일·EV 주행 모드 지원',
    engineType: '2.5L 직렬 4기통 다이내믹 포스 하이브리드 (TNGA-K)',
    displacement: '2,487 cc',
    drivetrain: 'E-Four 전자식 사륜구동 (AWD)',
    dimension: '4,600 x 1,855 x 1,685 mm (준중형 패밀리 하이브리드 SUV)',
    curbWeight: '1,720 kg',
  },
  trims: [
    {
      name: '2.5 하이브리드 XLE 2WD',
      sub: '해머헤드 풀 LED 헤드램프 · 12.3인치 디지털 클러스터 & 12.9인치 차세대 인포테인먼트 · Toyota Safety Sense 3.0',
      features: ['2.5 5세대 하이브리드 2WD', '해머헤드 시그니처 LED 램프', '12.9인치 대형 터치 디스플레이', 'Toyota Safety Sense 3.0'],
    },
    {
      name: '2.5 하이브리드 XLE AWD E-Four (공식 대표)',
      sub: '후륜 전용 전기모터 E-Four 상시 사륜구동 · 샴페인 투톤 블랙 루프 & 19인치 블랙 알로이 휠 · 트레일 주행 모드',
      features: ['E-Four 전자식 사륜구동 (236마력)', '트레일(TRAIL) 험로 주행 모드', '어반 카키 투톤 블랙 루프 외장', '파워 테일게이트 & 열선·통풍 시트'],
    },
    {
      name: '2.5 하이브리드 리미티드 / GR 스포츠',
      sub: '최상위 프리미엄 천공 가죽 시트 · JBL 9스피커 프리미엄 오디오 & 파노라믹 선루프 & 360도 파노라믹 뷰 모니터',
      features: ['JBL 프리미엄 사운드 시스템', '파노라믹 글래스 루프 & HUD', '전자식 사륜구동 스포츠 튜닝', '파노라믹 뷰 서라운드 모니터'],
    },
  ],
  colors: [
    { name: '어반 카키 (투톤 블랙 루프 대표)', hex: '#b5a895', code: '2ZC' },
    { name: '아이스 캡 화이트', hex: '#f8fafc', code: '040' },
    { name: '미드나잇 블랙 메탈릭', hex: '#0f172a', code: '218' },
    { name: '실버 스카이 메탈릭', hex: '#94a3b8', code: '1D6' },
    { name: '루비 플레어 펄', hex: '#991b1b', code: '3T3' },
  ],
};

export const PCX_CONFIG: CarDataConfig = {
  brand: '혼다',
  model: '혼다 PCX',
  tagline: '글로벌 No.1 프리미엄 스마트 스쿠터 · 125cc eSP+ 4밸브 엔진 & 55.0km/L 초고효율 연비 & 맥딜리버리 배달 퀘스트 특화 이륜차',
  image: PCX_IMAGE_PATH,
  logo: HONDA_LOGO_PATH,
  specs: {
    power: '12.5 PS',
    powerSub: '@ 8,750 rpm (eSP+ 고효율 단기통)',
    fuelEco: '55.0 km/L',
    fuelEcoSub: '60km/h 정속 주행 기준 (동급 최강 연비)',
    torque: '1.2 kgf·m',
    torqueSub: '@ 6,500 rpm',
    transmission: 'V-Matic 무단변속기',
    transmissionSub: 'CVT 전자동 원심 클러치',
    engineType: '125cc eSP+ 수랭식 4행정 4밸브 단기통',
    displacement: '124.9 cc (스마트 이륜차)',
    drivetrain: '후륜 구동 (Belt Drive)',
    dimension: '1,935 x 740 x 1,105 mm',
    curbWeight: '130 kg (초경량 날렵한 주행)',
  },
  trims: [
    {
      name: '125 스마트 ABS (스탠다드)',
      sub: '혼다 스마트키 시스템 & HSTC 트랙션 컨트롤 & 전륜 디스크 ABS & Full LED 램프',
      features: ['혼다 스마트키 시스템', '전륜 1채널 ABS', 'HSTC (트랙션 컨트롤)', 'Full LED 라이트 & 디지털 계기판'],
    },
    {
      name: '125 맥딜리버리 라이더 에디션',
      sub: '알루미늄 85L 대용량 탑박스 & 무선 충전 거치대 & 방풍 롱 윈드스크린 & 배달 보너스 20%',
      features: ['알루미늄 85L 탑박스', '무선 충전 스마트폰 거치대', '롱 윈드스크린', '맥딜리버리 배달 퀘스트 기동성 보너스 +20%'],
    },
  ],
  colors: [
    { name: '매트 갤럭시 블랙', hex: '#1e293b', code: 'NH-B01' },
    { name: '펄 자스민 화이트', hex: '#f8fafc', code: 'NH-B35' },
    { name: '매트 딤 그레이 메탈릭', hex: '#475569', code: 'NH-C35' },
    { name: '포그 블루 메탈릭', hex: '#1e3a8a', code: 'PB-423' },
  ],
};

const ACCORD_CONFIG: CarDataConfig = {
  brand: '혼다',
  model: '혼다 어코드',
  tagline: '혼다 11세대 프리미엄 미드사이즈 세단 (e:HEV) · 2.0L 4세대 2모터 하이브리드 & 복합 16.7km/L & 혼다 센싱',
  image: ACCORD_IMAGE_PATH,
  logo: HONDA_LOGO_PATH,
  specs: {
    power: '207 PS',
    powerSub: '시스템 합산 출력 (184PS 구동모터 + 2.0 직분사 앳킨슨 엔진)',
    fuelEco: '16.7 km/L',
    fuelEcoSub: '도심 17.0 km/L / 고속 16.2 km/L (복합 공인 연비)',
    torque: '34.0 kgf·m',
    torqueSub: '구동모터 최대토크 335 Nm 즉각적인 전기 가속감',
    transmission: 'e-CVT (전자식 무단변속)',
    transmissionSub: '모션 매니지먼트 시스템 & 4단계 감속 셀렉터 패들',
    engineType: '2.0L 직렬 4기통 i-MMD 4세대 2모터 하이브리드 (e:HEV)',
    displacement: '1,993 cc',
    drivetrain: '전륜구동 (FF)',
    dimension: '4,970 x 1,860 x 1,450 mm (축거 2,830mm)',
    curbWeight: '1,605 kg',
  },
  trims: [
    {
      name: '1.5 터보 (190마력 가솔린)',
      sub: '1.5L VTEC 직분사 터보 엔진 & CVT 무단변속기 & 혼다 센싱 기본 탑재',
      features: ['1.5L VTEC 터보 190PS', '12.3인치 센터 디스플레이 & 구글 빌트인', '혼다 센싱 (트래픽 잼 어시스트)', '10.2인치 풀 디지털 클러스터'],
    },
    {
      name: '하이브리드 투어링 (e:HEV 공식 대표)',
      sub: '4세대 2모터 하이브리드 207마력 & 복합 16.7km/L & BOSE 12스피커 프리미엄 오디오 & 헤드업 디스플레이',
      features: ['4세대 2모터 i-MMD e:HEV', 'BOSE 프리미엄 12스피커', '6인치 헤드업 디스플레이(HUD)', '모션 매니지먼트 & 19인치 알로이 휠'],
    },
    {
      name: '하이브리드 어번 블랙 에디션',
      sub: '블랙 크롬 라디에이터 그릴 & 다크 알로이 휠 & 천공 가죽 통풍/열선 시트 풀옵션',
      features: ['블랙 메쉬 그릴 & 글로스 블랙 미러', '전·후석 열선 및 1열 통풍 시트', '무선 애플 카플레이 & 안드로이드 오토', '어댑티브 크루즈 컨트롤 & 차선 유지 보조'],
    },
  ],
  colors: [
    { name: '플래티넘 화이트 펄 (대표)', hex: '#f8fafc', code: 'NH-883P' },
    { name: '메테오로이드 그레이 메탈릭', hex: '#64748b', code: 'NH-904M' },
    { name: '크리스탈 블랙 펄', hex: '#0f172a', code: 'NH-731P' },
    { name: '캐니언 리버 블루 메탈릭', hex: '#1d4ed8', code: 'B-640M' },
    { name: '어반 그레이 펄', hex: '#94a3b8', code: 'NH-912P' },
  ],
};

const CRV_CONFIG: CarDataConfig = {
  brand: '혼다',
  model: '혼다 CR-V',
  tagline: '혼다 6세대 NEW CR-V 하이브리드 (e:HEV) · 2.0L 4세대 2모터 하이브리드 & 복합 15.1km/L & 리얼 타임 AWD 글로벌 베스트셀러 SUV',
  image: CRV_IMAGE_PATH,
  logo: HONDA_LOGO_PATH,
  specs: {
    power: '207 PS',
    powerSub: '시스템 합산 출력 (184PS 구동모터 + 2.0 직분사 앳킨슨 엔진)',
    fuelEco: '15.1 km/L',
    fuelEcoSub: '도심 15.8 km/L / 고속 14.3 km/L (2WD 복합 · 4WD 14.0km/L)',
    torque: '34.0 kgf·m',
    torqueSub: '구동모터 최대토크 335 Nm 즉각적인 전기 SUV 가속감',
    transmission: 'e-CVT (전자식 무단변속)',
    transmissionSub: '리얼 타임 전자제어 AWD & 4단계 감속 셀렉터 패들',
    engineType: '2.0L 직렬 4기통 i-MMD 4세대 2모터 하이브리드 (e:HEV)',
    displacement: '1,993 cc',
    drivetrain: '전륜구동 (2WD) / 리얼 타임 4WD (AWD)',
    dimension: '4,705 x 1,865 x 1,690 mm (축거 2,700mm)',
    curbWeight: '1,725 kg',
  },
  trims: [
    {
      name: '1.5 터보 (190마력 가솔린 2WD)',
      sub: '1.5L VTEC 직분사 터보 엔진 & CVT 무단변속기 & 혼다 센싱 기본 탑재',
      features: ['1.5L VTEC 터보 190PS', '2,166L 광활한 2열 폴딩 적재 공간', '혼다 센싱 (저속 추종 & 차선 유지)', '파노라마 선루프 & 전동 테일게이트'],
    },
    {
      name: 'e:HEV 하이브리드 2WD 투어링 (공식 대표)',
      sub: '4세대 2모터 하이브리드 207마력 & 복합 15.1km/L & BOSE 12스피커 프리미엄 오디오 & 블랙 알로이 휠',
      features: ['4세대 2모터 i-MMD e:HEV', 'BOSE 프리미엄 12스피커', '19인치 유광 블랙 알로이 휠', '핸즈프리 파워 테일게이트'],
    },
    {
      name: 'e:HEV 하이브리드 4WD 투어링 (AWD)',
      sub: '전자제어 리얼 타임 AWD 사륜구동 & 힐 디센트 컨트롤(HDC) & 10-에어백 풀 세이프티 패키지',
      features: ['리얼 타임 전자식 AWD', '경사로 저속 주행 제어 (HDC)', '전·후석 열선 시트 & 열선 스티어링 휠', '어댑티브 크루즈 컨트롤 & 360도 주차 보조'],
    },
  ],
  colors: [
    { name: '메테오로이드 그레이 메탈릭 (대표)', hex: '#4b5563', code: 'NH-904M' },
    { name: '플래티넘 화이트 펄', hex: '#f8fafc', code: 'NH-883P' },
    { name: '크리스탈 블랙 펄', hex: '#0f172a', code: 'NH-731P' },
    { name: '캐니언 리버 블루 메탈릭', hex: '#1d4ed8', code: 'B-640M' },
    { name: '이그나이트 레드 메탈릭', hex: '#991b1b', code: 'R-575M' },
  ],
};

const PILOT_CONFIG: CarDataConfig = {
  brand: '혼다',
  model: '혼다 파일럿',
  tagline: '혼다 4세대 플래그십 8인승 정통 대형 SUV · V6 3.5L DOHC 자연흡기 289마력 & 10단 자동변속기 & i-VTM4 지능형 사륜구동',
  image: PILOT_IMAGE_PATH,
  logo: HONDA_LOGO_PATH,
  specs: {
    power: '289 PS',
    powerSub: '@ 6,100 rpm (3.5L V6 DOHC i-VTEC 자연흡기)',
    fuelEco: '8.4 km/L',
    fuelEcoSub: '도심 7.4 km/L / 고속 10.0 km/L (복합 공인 연비)',
    torque: '36.2 kgf·m',
    torqueSub: '@ 5,000 rpm (V6 대배기량 여유로운 토크)',
    transmission: '10단 자동변속기',
    transmissionSub: '전자식 버튼 기어 시프트 & 패들 시프트',
    engineType: '3.5L V6 DOHC i-VTEC 자연흡기 가솔린',
    displacement: '3,471 cc',
    drivetrain: 'i-VTM4 트윈 클러치 토크 벡터링 AWD',
    dimension: '5,090 x 1,995 x 1,805 mm (축거 2,890mm)',
    curbWeight: '2,100 kg',
  },
  trims: [
    {
      name: '엘리트 (Elite 8인승 공식 대표)',
      sub: '2열 탈착식 센터 시트 (7/8인승 가변) & BOSE 12스피커 & 트레일워치 360도 카메라',
      features: ['i-VTM4 토크 벡터링 AWD', '2열 탈부착 가능 8인승 시트', 'BOSE 12스피커 & 4인치 HUD', '파노라마 선루프 & 20인치 휠'],
    },
    {
      name: '블랙 에디션 (Black Edition 풀옵션)',
      sub: '글로스 블랙 익스테리어 팩 & 전용 블랙 알로이 휠 & 레드 스티치 천공 가죽 시트',
      features: ['블랙 에디션 전용 20인치 블랙 휠', '레드 액센트 스웨이드/가죽 시트', '1열 통풍·전후석 열선 시트', '혼다 센싱 7가지 주행 모드'],
    },
    {
      name: '트레일스포츠 (TrailSport 오프로드 7인승)',
      sub: '전용 오프로드 서스펜션(지상고 +25mm) & 하부 스틸 스키드 플레이트 & 올터레인 타이어',
      features: ['오프로드 튜닝 서스펜션', '강철 언더바디 스키드 플레이트', '트레일 전용 캡틴 체어 7인승', '견인력 2,268kg 트레일러 패키지'],
    },
  ],
  colors: [
    { name: '모던 스틸 메탈릭 (대표)', hex: '#475569', code: 'NH-797M' },
    { name: '플래티넘 화이트 펄', hex: '#f8fafc', code: 'NH-883P' },
    { name: '크리스탈 블랙 펄', hex: '#0f172a', code: 'NH-731P' },
    { name: '디퓨즈드 스카이 블루 펄', hex: '#3b82f6', code: 'B-642P' },
    { name: '소닉 그레이 펄', hex: '#94a3b8', code: 'NH-877P' },
  ],
};

const GRAND_KOLEOS_CONFIG: CarDataConfig = {
  brand: '르노',
  model: '르노 그랑 콜레오스',
  tagline: '동급 최대 휠베이스 & openR 파노라마 스크린 · E-Tech 하이브리드 245마력 프리미엄 중형 SUV',
  image: GRAND_KOLEOS_IMAGE_PATH,
  logo: RENAULT_LOGO_PATH,
  specs: {
    power: '245 PS',
    powerSub: '1.5T 엔진 + 100kW 듀얼 구동 모터',
    fuelEco: '15.8 km/L',
    fuelEcoSub: '도심 복합 공인 연비 (동급 최고)',
    torque: '32.6 kgf·m',
    torqueSub: '@ 1,500 ~ 4,500 rpm',
    transmission: '하이브리드 전용 멀티모드 자동',
    transmissionSub: '3단 구동 모터 + 4단 엔진 변속',
    engineType: '1.5L 가솔린 직분사 터보 + 듀얼모터',
    displacement: '1,499 cc',
    drivetrain: '전륜구동 (FWD) / 전자식 e-AWD 지원',
    dimension: '4,780 x 1,880 x 1,680 mm (축거 2,820mm)',
    curbWeight: '1,720 kg',
  },
  trims: [
    {
      name: '테크노 (Techno)',
      sub: 'openR 파노라마 스크린(12.3인치 3개) & 첨단 ADAS 31개 기본 탑재',
      features: ['동승석 디스플레이 포함 트리플 스크린', '액티브 드라이버 어시스트', '9 에어백 시스템', '풀 LED 헤드램프'],
    },
    {
      name: '아이코닉 (Iconic)',
      sub: '최고급 퀼팅 나파 천연가죽 시트와 보스 서라운드 사운드 시스템',
      features: ['퀼팅 나파 천연가죽', 'BOSE 10 스피커 프리미엄 오디오', '어라운드 뷰 모니터', '앰비언트 라이팅'],
    },
    {
      name: '에스프리 알핀 (Esprit Alpine)',
      sub: '알핀 F1 레이싱 감성의 프렌치 플래그십 하이엔드 에디션',
      features: ['20인치 피크 알로이 휠', '알칸타라 & 블루 스티치 인테리어', '헤드업 디스플레이 (HUD)', '액티브 노이즈 캔슬레이션'],
    },
  ],
  colors: [
    { name: '새틴 미네랄 그레이', hex: '#475569', code: 'SMG' },
    { name: '클라우드 펄 화이트', hex: '#f8fafc', code: 'CPW' },
    { name: '메탈릭 블랙', hex: '#0f172a', code: 'MBK' },
    { name: '오리진 골드 샴페인', hex: '#b48c64', code: 'OGC' },
    { name: '녹턴 블루', hex: '#1e3a8a', code: 'NB' },
  ],
};

const ARKANA_CONFIG: CarDataConfig = {
  brand: '르노',
  model: '르노 아르카나',
  tagline: '유려한 쿠페형 SUV 실루엣 · E-Tech 하이브리드 복합 17.4km/L & 에스프리 알핀 스포츠 라인업',
  image: ARKANA_IMAGE_PATH,
  logo: RENAULT_LOGO_PATH,
  specs: {
    power: '145 PS',
    powerSub: '1.6L 가솔린 + 듀얼 모터 E-Tech 시스템',
    fuelEco: '17.4 km/L',
    fuelEcoSub: '도심 17.5 / 고속 17.3 km/L (하이브리드)',
    torque: '15.1 / 25.5 kgf·m',
    torqueSub: '엔진 + 36kW 고출력 구동모터 합산',
    transmission: 'E-Tech 멀티모드 6단',
    transmissionSub: 'F1 클러치리스 하이브리드 자동변속기',
    engineType: '1.6L 직렬 4기통 GDI + 듀얼모터',
    displacement: '1,598 cc',
    drivetrain: '전륜구동 (FWD)',
    dimension: '4,570 x 1,820 x 1,570 mm (쿠페 SUV)',
    curbWeight: '1,445 kg',
  },
  trims: [
    {
      name: '테크노 (Techno)',
      sub: '오픈 링크 9.3인치 세로형 내비게이션 & 어댑티브 크루즈 컨트롤 기본 탑재',
      features: ['openR 링크 9.3인치 디스플레이', '어댑티브 크루즈 컨트롤', 'LED 퓨어 비전 헤드램프', '무선 애플 카플레이'],
    },
    {
      name: '아이코닉 (Iconic)',
      sub: '천연 가죽 시트 · 360도 어라운드 뷰 & 사각지대 경보 프리미엄 패키지',
      features: ['360° 어라운드 뷰 카메라', '오토매틱 하이빔', '18인치 투톤 알로이 휠', '핸즈프리 파워 테일게이트'],
    },
    {
      name: '에스프리 알핀 (Esprit Alpine)',
      sub: '누벨R 블랙 로장주 엠블럼 · 알핀 전용 다이아몬드 컷 18인치 휠 & F1 블레이드 범퍼',
      features: ['에스프리 알핀 전용 에어로 범퍼', '알칸타라·블루 스티치 스포츠 시트', 'BOSE 프리미엄 9 스피커 사운드', '10.25인치 TFT 디지털 클러스터'],
    },
  ],
  colors: [
    { name: '펄 화이트 (에스프리 알핀 대표)', hex: '#f8fafc', code: 'QNC' },
    { name: '어반 그레이', hex: '#64748b', code: 'KPN' },
    { name: '메탈릭 블랙', hex: '#0f172a', code: 'GNE' },
    { name: '녹턴 블루', hex: '#1e3a8a', code: 'RQH' },
    { name: '진저 레드', hex: '#b91c1c', code: 'NNP' },
  ],
};

const ACADIA_CONFIG: CarDataConfig = {
  brand: 'GMC',
  model: 'GMC 아카디아',
  tagline: '아메리칸 프리미엄 프로페셔널 그레이드 대형 7인승 SUV · 2.5L 터보 328마력 & AT4 오프로드 & 슈퍼 크루즈',
  image: ACADIA_IMAGE_PATH,
  logo: GMC_LOGO_PATH,
  specs: {
    power: '328 PS',
    powerSub: '@ 5,500 rpm (2.5L 가솔린 터보)',
    fuelEco: '9.4 km/L',
    fuelEcoSub: '대형 7인승 풀사이즈 4WD 복합 기준',
    torque: '45.1 kgf·m',
    torqueSub: '@ 3,500 rpm 강력한 저속 토크',
    transmission: '8단 자동변속기',
    transmissionSub: '전자식 4WD 액티브 토크 컨트롤',
    engineType: '2.5L 직렬 4기통 싱글 터보차저',
    displacement: '2,497 cc',
    drivetrain: '전천후 액티브 4륜구동 (AWD)',
    dimension: '5,180 x 2,020 x 1,810 mm (풀사이즈 3열 SUV)',
    curbWeight: '2,235 kg',
  },
  trims: [
    {
      name: '엘레베이션 (Elevation)',
      sub: '15인치 세로형 프리미엄 인포테인먼트 & 11인치 디지털 클러스터 & BOSE 12스피커',
      features: ['15인치 세로형 디스플레이', '11인치 디지털 계기판', '3열 7/8인승 독립 시트', 'BOSE 12스피커 프리미엄 오디오'],
    },
    {
      name: 'AT4 오프로드 패키지 (대표 모델)',
      sub: '전용 액티브 토크 컨트롤 AWD & 오프로드 서스펜션 & 레드 리커버리 후크 & 스키드 플레이트',
      features: ['AT4 전용 1인치 리프트업 서스펜션', '트윈 클러치 액티브 AWD', '올터레인 오프로드 타이어', '레드 프론트 견인 후크'],
    },
    {
      name: '드날리 얼티밋 (Denali Ultimate)',
      sub: '22인치 머신드 휠 & 풀 그레인 가죽 마사지 시트 & 파노라믹 선루프 & BOSE 16스피커 퍼포먼스',
      features: ['드날리 시그니처 크롬 그릴', '우드랜드 마호가니 천연가죽', '1열 열선/통풍/마사지 시트', '헤드업 디스플레이 (HUD) & 360 카메라'],
    },
  ],
  colors: [
    { name: '스털링 메탈릭 실버', hex: '#cbd5e1', code: 'GXD' },
    { name: '서밋 화이트', hex: '#f8fafc', code: 'GAZ' },
    { name: '볼캐닉 레드 틴트코트', hex: '#b91c1c', code: 'GNT' },
    { name: '오닉스 블랙', hex: '#0f172a', code: 'GBA' },
    { name: '다크 슬레이트 블루', hex: '#1e3a8a', code: 'G9K' },
  ],
};

const SIERRA_CONFIG: CarDataConfig = {
  brand: 'GMC',
  model: 'GMC 시에라',
  tagline: '아메리칸 프리미엄 풀사이즈 V8 픽업트럭 · 6.2L V8 426마력 & 멀티프로 6펑션 테일게이트 & 드날리 시그니처 럭셔리',
  image: SIERRA_IMAGE_PATH,
  logo: GMC_LOGO_PATH,
  specs: {
    power: '426 PS',
    powerSub: '@ 5,600 rpm (6.2L EcoTec3 V8)',
    fuelEco: '6.9 km/L',
    fuelEcoSub: '풀사이즈 V8 오토트랙 4x4 복합 기준',
    torque: '63.6 kgf·m',
    torqueSub: '@ 4,100 rpm 압도적인 V8 견인 토크',
    transmission: '10단 자동변속기',
    transmissionSub: '전자식 오토트랙 액티브 4x4 & 리어 디퍼렌셜 잠금',
    engineType: '6.2L V8 직분사 가솔린 (다이내믹 퓨얼 매니지먼트)',
    displacement: '6,162 cc',
    drivetrain: '전자식 오토트랙 액티브 4WD (4x4)',
    dimension: '5,890 x 2,065 x 1,950 mm (풀사이즈 크루캡 픽업)',
    curbWeight: '2,575 kg',
  },
  trims: [
    {
      name: '드날리 (Denali 공식 출시 · 대표 모델)',
      sub: '시그니처 크롬 갈바노 그릴 & 22인치 휠 & 6펑션 멀티프로 테일게이트 & 어댑티브 라이드 컨트롤',
      features: ['드날리 전용 시그니처 크롬 그릴', '6펑션 멀티프로 테일게이트', '13.4인치 터치스크린 & 15인치 HUD', 'BOSE 프리미엄 12스피커 & 천공 가죽 시트'],
    },
    {
      name: '드날리-X 스페셜 에디션 (Denali-X)',
      sub: '일루미네이티드 GMC 블랙 엠블럼 & 전동 사이드 스텝 & 적재함 스프레이온 베드라이너 풀 패키지',
      features: ['일루미네이티드 GMC 엠블럼', '전동 전개식 사이드 스텝', '멀티프로 키커(Kicker) 테일게이트 오디오', '최대 3,945kg 트레일러 견인 패키지'],
    },
    {
      name: '드날리 얼티밋 (Denali Ultimate)',
      sub: '알파인 엄버 풀 그레인 가죽 16웨이 마사지 시트 & 오픈 포어 팔다오 우드 & 카본 프로 복합 소재 적재함',
      features: ['베이더 크롬 익스테리어 패키지', '알파인 엄버 16웨이 마사지 시트', '카본 프로(CarbonPro) 초경량 적재함', '스웨이드 헤드라이너 & 서라운드 비전 카메라'],
    },
  ],
  colors: [
    { name: '티타늄 러시 메탈릭', hex: '#475569', code: 'G6M' },
    { name: '오닉스 블랙', hex: '#0f172a', code: 'GBA' },
    { name: '화이트 프로스트 트리코트', hex: '#f8fafc', code: 'G1W' },
    { name: '퍼시픽 블루 메탈릭', hex: '#1e3a8a', code: 'G6L' },
    { name: '볼캐닉 레드 틴트코트', hex: '#b91c1c', code: 'GNT' },
  ],
};

const CANYON_CONFIG: CarDataConfig = {
  brand: 'GMC',
  model: 'GMC 캐니언',
  tagline: '아메리칸 익스트림 중형 오프로드 픽업 · 2.7L TurboMax 314마력 & 멀티매틱 DSSV 댐퍼 & 프론트/리어 디퍼렌셜 잠금',
  image: CANYON_IMAGE_PATH,
  logo: GMC_LOGO_PATH,
  specs: {
    power: '314 PS',
    powerSub: '@ 5,600 rpm (2.7L TurboMax 고출력 터보)',
    fuelEco: '8.8 km/L',
    fuelEcoSub: '중형 오프로드 4WD 픽업 복합 기준',
    torque: '59.4 kgf·m',
    torqueSub: '@ 3,000 rpm 압도적인 저속 오프로드 토크',
    transmission: '8단 자동변속기',
    transmissionSub: '전자식 2단 트랜스퍼 케이스 & 바하(Baja) 오프로드 모드',
    engineType: '2.7L 직렬 4기통 TurboMax 가솔린 터보',
    displacement: '2,727 cc',
    drivetrain: '전자식 오토트랙 4WD (전/후 전자식 디퍼렌셜 잠금)',
    dimension: '5,416 x 1,989 x 2,078 mm (AT4X 와이드 스탠스)',
    curbWeight: '2,240 kg',
  },
  trims: [
    {
      name: '엘레베이션 (Elevation 4WD)',
      sub: '와이드 트랙 팩토리 2인치 리프트업 & 11.3인치 터치스크린 & 멀티스토우 테일게이트 수납함',
      features: ['2.7L TurboMax 314마력 엔진', '팩토리 2인치 서스펜션 리프트', '11.3인치 인포테인먼트 & 구글 내장', '멀티스토우 테일게이트 방수 수납함'],
    },
    {
      name: 'AT4 오프로드 패키지',
      sub: '오프로드 서스펜션 & 힐 디센트 컨트롤 & 레드 견인 후크 & 2속 오토트랙 4WD',
      features: ['어드밴스드 오프로드 서스펜션', '2단 트랜스퍼 케이스 로우 기어', '트랜스퍼 케이스 스키드 플레이트', '오프로드 퍼포먼스 디스플레이'],
    },
    {
      name: 'AT4X 익스트림 오프로드 (대표 모델)',
      sub: '멀티매틱 DSSV 스풀밸브 댐퍼 & 33인치 MT 타이어 & 프론트/리어 전자식 락킹 디퍼렌셜 & 언더바디 카메라',
      features: ['멀티매틱(Multimatic) DSSV 댐퍼', '전·후륜 전자식 디퍼렌셜 잠금(E-Locker)', '33인치 굿이어 랭글러 MT 타이어', '언더바디 오프로드 방수 카메라 & 10뷰 서라운드'],
    },
  ],
  colors: [
    { name: '볼캐닉 레드 틴트코트', hex: '#b91c1c', code: 'GNT' },
    { name: '오닉스 블랙', hex: '#0f172a', code: 'GBA' },
    { name: '서밋 화이트', hex: '#f8fafc', code: 'GAZ' },
    { name: '다이나믹 블루 메탈릭', hex: '#1d4ed8', code: 'GLR' },
    { name: '데저트 샌드 메탈릭', hex: '#a16207', code: 'G7X' },
  ],
};

const HUMMER_EV_CONFIG: CarDataConfig = {
  brand: 'GMC',
  model: 'GMC 허머EV',
  tagline: '세계 최초 올-일렉트릭 슈퍼트럭 SUV · 842마력 트라이모터 e4WD & 크랩워크(CrabWalk) 4륜 조향 & 170kWh 얼티엄 배터리',
  image: HUMMER_EV_IMAGE_PATH,
  logo: GMC_LOGO_PATH,
  specs: {
    power: '842 PS',
    powerSub: '@ 3모터 e4WD (왓츠 투 프리덤 0→100km/h 3.5초)',
    fuelEco: '2.8 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 505km · 800V 300kW 초급속 충전',
    torque: '159.0 kgf·m',
    torqueSub: '트라이모터 즉각 토크 (휠 토크 11,500 lb-ft급)',
    transmission: '1단 감속기 (e4WD 토크 벡터링)',
    transmissionSub: '크랩워크(CrabWalk) 대각선 4륜 조향 & 익스트랙트 모드',
    engineType: '170.0 kWh 얼티엄(Ultium) 고전압 배터리 팩',
    displacement: '170.0 kWh (20모듈 얼티엄 리튬이온)',
    drivetrain: '트라이 모터 상시 사륜구동 (e4WD)',
    dimension: '4,999 x 2,197 x 1,976 mm (와이드 풀사이즈 전기 SUV)',
    curbWeight: '3,929 kg',
  },
  trims: [
    {
      name: 'EV2X 듀얼 모터 (570마력 · 488km)',
      sub: '듀얼 모터 e4WD & 4륜 조향 크랩워크 & 어댑티브 에어 라이드 서스펜션 & 슈퍼 크루즈',
      features: ['듀얼 모터 e4WD 570마력', '4륜 조향 크랩워크(CrabWalk)', '어댑티브 에어 서스펜션', '인피니티 루프 탈착형 스카이 패널'],
    },
    {
      name: 'EV3X 트라이 모터 (842마력 · 대표 모델)',
      sub: '3모터 e4WD 토크 벡터링 & 왓츠 투 프리덤(WTF) 런치 컨트롤 & 35인치 올터레인 타이어',
      features: ['트라이 모터 e4WD 842마력', '왓츠 투 프리덤 제로백 3.5초', '익스트랙트 모드(차고 +15cm 상승)', '13.4인치 센터 & 보스(BOSE) 14스피커'],
    },
    {
      name: '에디션 1 (Edition 1 풀옵션)',
      sub: '익스트림 오프로드 패키지 & 18뷰 울트라비전 언더바디 방수 카메라 & 풀 스키드 플레이트 아머',
      features: ['울트라비전 18뷰 언더바디 카메라', '강철 언더바디 풀 스키드 아머', '전/후륜 e-로커 & 헤비듀티 볼 조인트', '투명 스카이 패널 인피니티 루프'],
    },
  ],
  colors: [
    { name: '인터스텔라 화이트', hex: '#f8fafc', code: 'GAZ' },
    { name: '보이드 블랙', hex: '#0f172a', code: 'GBA' },
    { name: '메테오라이트 메탈릭', hex: '#64748b', code: 'GXP' },
    { name: '딥 브론즈 메탈릭', hex: '#78350f', code: 'G6O' },
    { name: '타이드 메탈릭 블루', hex: '#0369a1', code: 'G9K' },
  ],
};

const ESCALADE_CONFIG: CarDataConfig = {
  brand: '캐딜락',
  model: '캐딜락 에스컬레이드',
  tagline: '아메리칸 럭셔리 풀사이즈 플래그십 SUV · 6.2L V8 426마력 & 55인치 필러-투-필러 OLED & AKG 36스피커 & 슈퍼 크루즈',
  image: ESCALADE_IMAGE_PATH,
  logo: CADILLAC_LOGO_PATH,
  specs: {
    power: '426 PS',
    powerSub: '@ 5,600 rpm (6.2L V8 자연흡기 가솔린)',
    fuelEco: '7.0 km/L',
    fuelEcoSub: '풀사이즈 V8 4WD 복합 공인 (다이내믹 퓨얼 매니지먼트)',
    torque: '63.6 kgf·m',
    torqueSub: '@ 4,100 rpm 압도적인 V8 토크',
    transmission: '10단 자동변속기',
    transmissionSub: '전자식 정밀 시프트 & 마그네틱 라이드 컨트롤 4.0',
    engineType: '6.2L V8 L87 스몰블록 자연흡기 (가변 실린더 DFM)',
    displacement: '6,162 cc (V8 풀사이즈 플래그십)',
    drivetrain: '액티브 리스폰스 4WD · 에어 라이드 어댑티브 서스펜션',
    dimension: '5,380 x 2,060 x 1,945 mm (ESV 롱바디 5,765 mm)',
    curbWeight: '2,785 kg',
  },
  trims: [
    {
      name: '스포츠 플래티넘 (Sport Platinum · 대표 모델)',
      sub: '블랙 메시 스포츠 그릴 · 세미-아닐린 풀 가죽 마사지 시트 · 55인치 커브드 OLED 디스플레이 · AKG 36스피커 레퍼런스 오디오',
      features: ['55인치 필러-투-필러 OLED 콕핏', 'AKG 스튜디오 레퍼런스 36스피커', '마그네틱 라이드 컨트롤 4.0 & 에어 서스펜션', '24인치 전용 스포티 알로이 휠'],
    },
    {
      name: '프리미엄 럭셔리 플래티넘 (Luxury Platinum)',
      sub: '갈바노 크롬 시그니처 그릴 · 전동 리트랙터블 사이드 스텝 · 나이트 비전 & 2열 이그제큐티브 VIP 듀얼 스크린',
      features: ['2열 12.6인치 독립 엔터테인먼트', '열선·통풍·16방향 마사지 시트', '센터 콘솔 내장 냉장·냉동고', '나이트 비전 적외선 보행자 감지'],
    },
    {
      name: 'ESV 롱휠베이스 / 에스컬레이드-V 퍼포먼스',
      sub: '초대형 ESV 확장 적재공간(또는 6.2L V8 슈퍼차저 682마력 V-시리즈) & 핸즈프리 슈퍼 크루즈 & 브렘보 6피스톤 브레이크',
      features: ['슈퍼 크루즈 핸즈프리 고속주행', '파워 오픈·클로즈 소프트 도어', '3열 성인 풀사이즈 VIP 레그룸', '4코너 독립 전자식 차고 조절'],
    },
  ],
  colors: [
    { name: '스페이스 블랙 메탈릭 (대표)', hex: '#09090b', code: 'GBA' },
    { name: '크리스탈 화이트 트라이코트', hex: '#f8fafc', code: 'G1W' },
    { name: '아르젠트 실버 메탈릭', hex: '#94a3b8', code: 'GXD' },
    { name: '래디언트 레드 틴트코트', hex: '#b91c1c', code: 'GNT' },
    { name: '갤럭틱 그레이 메탈릭', hex: '#475569', code: 'G7Q' },
  ],
};

const MODEL3_HIGHLAND_CONFIG: CarDataConfig = {
  brand: '테슬라',
  model: '테슬라 모델3 하이랜드',
  tagline: '미래형 순수 전기 퍼포먼스 세단 · 개선된 에어로다이내믹스 & 1회 충전 488km+ & 오토파일럿 · 250kW 슈퍼차저',
  image: MODEL3_HIGHLAND_IMAGE_PATH,
  logo: TESLA_LOGO_PATH,
  specs: {
    power: '283 ~ 460 PS',
    powerSub: '고효율 영구자석 EV 전기모터 (RWD / 듀얼모터 AWD)',
    fuelEco: '6.2 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 488 km (롱 레인지 488km / RWD 382km)',
    torque: '42.8 ~ 75.5 kgf·m',
    torqueSub: '제로백 3.1초(퍼포먼스) 폭발적 전기 가속력',
    transmission: '1단 직결 감속기',
    transmissionSub: '스티어링 휠 기어 없는 스마트 스크린 시프트',
    engineType: '고밀도 리튬이온 / LFP 고전압 배터리 (최대 250kW V3/V4 슈퍼차징)',
    displacement: '0 cc (100% 순수 전기차 EV)',
    drivetrain: '후륜구동 (RWD) / 듀얼모터 AWD',
    dimension: '4,720 x 1,850 x 1,440 mm',
    curbWeight: '1,765 kg',
  },
  trims: [
    {
      name: 'RWD (스탠다드 레인지)',
      sub: '60kWh LFP 배터리 & 15.4인치 센터 터치스크린 & 2열 8인치 리어 디스플레이 기본 탑재',
      features: ['1회 충전 382km 주행', '앞좌석 통풍 & 열선 시트', '어쿠스틱 이중 접합 유리', '랩어라운드 앰비언트 라이트'],
    },
    {
      name: '롱 레인지 AWD (인기 대표)',
      sub: '듀얼 모터 상시 사륜구동 & 82kWh NCM 배터리 & 17스피커 프리미엄 오디오 & 488km 항속거리',
      features: ['듀얼 모터 사륜구동 AWD', '제로백 4.4초 퍼포먼스', '17스피커 듀얼 서브우퍼 오디오', '최대 250kW 초급속 슈퍼차징'],
    },
    {
      name: '퍼포먼스 AWD (하이랜드 최상위)',
      sub: '460마력 트랙 모드 V3 & 20인치 단조 휠 & 어댑티브 댐핑 서스펜션 & 카본 스포일러',
      features: ['제로백 3.1초 초고속 가속', '스포츠 버킷 시트 & 레드 브레이크', '어댑티브 서스펜션 트랙 모드', '전용 카본 파이버 리어 스포일러'],
    },
  ],
  colors: [
    { name: '펄 화이트 멀티 코트', hex: '#f8fafc', code: 'PPSW' },
    { name: '스텔스 그레이', hex: '#475569', code: 'PN01' },
    { name: '울트라 레드', hex: '#dc2626', code: 'PR01' },
    { name: '딥 블루 메탈릭', hex: '#1e3a8a', code: 'PPSB' },
    { name: '솔리드 블랙', hex: '#09090b', code: 'PBSB' },
  ],
};

const MODEL_Y_CONFIG: CarDataConfig = {
  brand: '테슬라',
  model: '테슬라 모델 Y',
  tagline: '글로벌 베스트셀링 순수 전기 패밀리 SUV (주니퍼 페이스리프트) · 1회 충전 500km+ & 15.4인치 터치스크린 · 250kW 슈퍼차저',
  image: MODEL_Y_IMAGE_PATH,
  logo: TESLA_LOGO_PATH,
  specs: {
    power: '299 ~ 510 PS',
    powerSub: '고효율 영구자석 EV 전기모터 (RWD / 듀얼모터 AWD)',
    fuelEco: '5.6 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 500 km (롱 레인지 500km / RWD 400km)',
    torque: '42.8 ~ 75.5 kgf·m',
    torqueSub: '제로백 3.7초(퍼포먼스) 전기 SUV 퍼포먼스',
    transmission: '1단 직결 감속기',
    transmissionSub: '원페달 드라이빙 회생제동 & 스마트 스크린 시프트',
    engineType: '고밀도 리튬이온 / LFP 고전압 배터리 (최대 250kW V3/V4 슈퍼차징)',
    displacement: '0 cc (100% 순수 전기차 EV)',
    drivetrain: '후륜구동 (RWD) / 듀얼모터 AWD',
    dimension: '4,790 x 1,920 x 1,625 mm',
    curbWeight: '1,976 kg',
  },
  trims: [
    {
      name: 'RWD (주니퍼 스탠다드 레인지)',
      sub: '풀-와이드 프론트 라이트바 & 15.4인치 터치스크린 & 2열 8인치 리어 디스플레이 · 1회 충전 400km',
      features: ['1회 충전 400km 주행', '앞좌석 통풍 & 전 좌석 열선 시트', '2열 전동 폴딩 평탄화 트렁크', '랩어라운드 앰비언트 라이트'],
    },
    {
      name: '롱 레인지 AWD (인기 패밀리 SUV)',
      sub: '듀얼 모터 상시 사륜구동 & 82kWh NCM 배터리 & 16스피커 프리미엄 오디오 & 500km 항속거리',
      features: ['듀얼 모터 사륜구동 AWD', '제로백 4.8초 패밀리 퍼포먼스', '최대 2,130L 대용량 적재공간', '최대 250kW 초급속 슈퍼차징'],
    },
    {
      name: '퍼포먼스 AWD (최상위)',
      sub: '510마력 듀얼모터 & 21인치 우버터빈 휠 & 어댑티브 서스펜션 & 카본 리어 스포일러',
      features: ['제로백 3.7초 슈퍼 SUV 가속', '스포츠 브레이크 & 레드 캘리퍼', '어댑티브 댐핑 서스펜션', '파노라믹 풀 글래스 루프'],
    },
  ],
  colors: [
    { name: '펄 화이트 멀티 코트 (대표)', hex: '#f8fafc', code: 'PPSW' },
    { name: '글레이셔 블루', hex: '#7dd3fc', code: 'PGBL' },
    { name: '스텔스 그레이', hex: '#475569', code: 'PN01' },
    { name: '울트라 레드', hex: '#dc2626', code: 'PR01' },
    { name: '솔리드 블랙', hex: '#09090b', code: 'PBSB' },
  ],
};

const BMW5_GASOLINE_SPECS: CarDataConfig['specs'] = {
  power: '190 ~ 258 PS',
  powerSub: '@ 4,400 rpm (2.0L 트윈파워 터보 + 48V 마일드 하이브리드)',
  fuelEco: '12.1 km/L',
  fuelEcoSub: '도심 10.9 / 고속 13.8 km/L (가솔린 기준)',
  torque: '31.6 ~ 40.8 kgf·m',
  torqueSub: '부드럽고 즉각적인 터보 가속',
  transmission: '8단 스텝트로닉 스포츠',
  transmissionSub: '패들 시프트 지원 자동변속기',
  engineType: '2.0L 직렬 4기통 BMW 트윈파워 터보 가솔린 (48V MHEV)',
  displacement: '1,998 cc',
  drivetrain: '후륜구동 (RWD) / xDrive 사륜구동',
  dimension: '5,060 x 1,900 x 1,515 mm',
  curbWeight: '1,775 kg',
};

const BMW5_EV_SPECS: CarDataConfig['specs'] = {
  power: '340 ~ 601 PS',
  powerSub: 'BMW 5세대 eDrive 순수 전기 파워트레인 (i5)',
  fuelEco: '4.1 ~ 4.4 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 384 km (81.2kWh 고전압 배터리)',
  torque: '40.8 ~ 81.1 kgf·m',
  torqueSub: '제로백 3.8초(i5 M60) 폭발적 순수 전기 퍼포먼스',
  transmission: '1단 직결 전기 감속기',
  transmissionSub: '정숙하고 매끄러운 무변속 리니어 가속',
  engineType: '81.2 kWh 리튬이온 고전압 배터리 (최대 205kW 초급속 충전)',
  displacement: '0 cc (100% 순수 전기차 EV · i5)',
  drivetrain: '후륜구동 (eDrive40) / 듀얼모터 xDrive (M60)',
  dimension: '5,060 x 1,900 x 1,515 mm',
  curbWeight: '2,205 kg',
};

const BMW5_GASOLINE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '520i M 스포츠 (가솔린)',
    sub: '190마력 2.0L 터보 가솔린 & 14.9인치 커브드 디스플레이 & 어댑티브 LED 헤드라이트',
    features: ['⛽ 가솔린 2.0L 터보', 'M 스포츠 패키지 외관', '14.9인치 BMW OS 8.5', '드라이빙 어시스턴트 프로'],
  },
  {
    name: '530i xDrive M 스포츠 (가솔린 인기)',
    sub: '258마력 고출력 터보 + xDrive 사륜구동 & 바워스 앤 윌킨스 서라운드 & 파노라마 글래스 루프',
    features: ['⛽ 가솔린 258 PS xDrive', 'B&W 하이파이 사운드', '아이코닉 글로우 키드니 그릴', '파킹 어시스턴트 플러스'],
  },
  {
    name: '520i M 스포츠 프로 (가솔린)',
    sub: '블랙 하이글로스 익스테리어 & 레드 M 브레이크 캘리퍼 & 베간자 컴포트 시트',
    features: ['⛽ 가솔린 전용 프로 트림', 'M 레드 브레이크 캘리퍼', '통풍·열선 컴포트 시트', '헤드업 디스플레이 (HUD)'],
  },
];

const BMW5_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: 'i5 eDrive40 M 스포츠 (순수 전기)',
    sub: '340마력 후륜 전기모터 & 81.2kWh 배터리 & 205kW 급속 충전 지원 순수 전기 5시리즈',
    features: ['⚡ 100% 순수 전기 (i5)', '340 PS 리어 전기모터', '81.2kWh 고전압 배터리', '아이코닉 사운드 일렉트릭'],
  },
  {
    name: 'i5 xDrive40 M 스포츠 (전기 사륜)',
    sub: '듀얼 모터 상시 사륜구동 & 어댑티브 서스펜션 프로 & 바워스 앤 윌킨스 프리미엄 오디오',
    features: ['⚡ 듀얼모터 사륜 EV', '어댑티브 서스펜션', 'B&W 18스피커 사운드', '1회 충전 384km 주행'],
  },
  {
    name: 'i5 M60 xDrive 퍼포먼스 (전기 최상위)',
    sub: '601마력 M 퍼포먼스 듀얼모터 & 제로백 3.8초 & M 카본 익스테리어 패키지',
    features: ['⚡ 601 PS 슈퍼 EV 세단', '제로백 3.8초 M 부스트', '후륜 조향 인테그럴 액티브 스티어링', 'M 전용 21인치 에어로 휠'],
  },
];

const BMW5_CONFIG: CarDataConfig = {
  brand: 'BMW',
  model: 'BMW 5시리즈',
  tagline: '글로벌 프리미엄 비즈니스 세단의 정석 · 가솔린(520i/530i) & 순수 전기(i5) 파워트레인 자유 선택 가능',
  image: BMW5_IMAGE_PATH,
  logo: BMW_LOGO_PATH,
  specs: BMW5_GASOLINE_SPECS,
  trims: BMW5_GASOLINE_TRIMS,
  colors: [
    { name: '브루클린 그레이 메탈릭', hex: '#94a3b8', code: 'C4P' },
    { name: '알파인 화이트', hex: '#f8fafc', code: '300' },
    { name: '탄자나이트 블루', hex: '#1e3a8a', code: 'C3Z' },
    { name: '블랙 사파이어 메탈릭', hex: '#0f172a', code: '475' },
    { name: '파이어 레드 메탈릭', hex: '#b91c1c', code: 'C68' },
  ],
};

const BMW_X4_CONFIG: CarDataConfig = {
  brand: 'BMW',
  model: 'BMW X4',
  tagline: 'BMW 스포츠 액티비티 쿠페 SUV (SAC) · 2.0 트윈파워 터보 & xDrive 상시 사륜구동 & M 어댑티브 서스펜션',
  image: BMW_X4_IMAGE_PATH,
  logo: BMW_LOGO_PATH,
  specs: {
    power: '184 ~ 387 PS',
    powerSub: 'xDrive20i 2.0 터보 / M40i 3.0 직렬 6기통 48V MHEV',
    fuelEco: '10.6 km/L',
    fuelEcoSub: '도심 9.6 km/L / 고속 12.1 km/L (복합 기준)',
    torque: '29.6 ~ 51.0 kgf·m',
    torqueSub: '@ 1,350 ~ 4,000 rpm 전 영역 즉각 터보 토크',
    transmission: '스텝트로닉 스포츠 자동 8단',
    transmissionSub: '패들 시프트 & M 스포츠 런치 컨트롤',
    engineType: '직렬 4기통 / 6기통 BMW 트윈파워 터보 (48V MHEV)',
    displacement: '1,998 ~ 2,998 cc',
    drivetrain: 'xDrive 지능형 상시 사륜구동 (AWD)',
    dimension: '4,750 x 1,920 x 1,620 mm (쿠페형 SAC)',
    curbWeight: '1,840 kg',
  },
  trims: [
    {
      name: 'xDrive20i xLine (어반 럭셔리)',
      sub: '19인치 Y-스포크 휠 & 스포츠 시트 & 드라이빙 어시스턴트 프로페셔널 기본 탑재',
      features: ['2.0L 트윈파워 터보', 'xDrive 지능형 4WD', '드라이빙 어시스턴트 프로페셔널', '파노라마 글래스 루프'],
    },
    {
      name: 'xDrive20i M Sport (공식 대표 쿠페 SUV)',
      sub: 'M 에어로다이내믹 바디킷 & M 스포츠 브레이크 & 하만카돈 서라운드 사운드 & 어댑티브 서스펜션',
      features: ['M 에어로다이내믹 패키지', 'M 스포츠 레드 캘리퍼 브레이크', '하만카돈 16스피커 사운드', '20인치 M 더블 스포크 휠'],
    },
    {
      name: 'X4 M40i (387마력 M 퍼포먼스)',
      sub: '3.0L 직렬 6기통 M 트윈파워 터보 & 제로백 4.5초 & M 스포츠 디퍼렌셜 & M 스포츠 배기',
      features: ['387 PS 직렬 6기통 터보', '제로백 4.5초 M 퍼포먼스', 'M 스포츠 디퍼렌셜', 'M 카본 사이드미러 & 전용 21인치 휠'],
    },
  ],
  colors: [
    { name: '프로즌 딥 그레이 메탈릭 (무광 대표)', hex: '#525860', code: 'C4W' },
    { name: '브루클린 그레이 메탈릭', hex: '#94a3b8', code: 'C4P' },
    { name: '알파인 화이트', hex: '#f8fafc', code: '300' },
    { name: '블랙 사파이어 메탈릭', hex: '#0f172a', code: '475' },
    { name: '피드몬트 레드 메탈릭', hex: '#991b1b', code: 'C1A' },
  ],
};

const BMW_I4_CONFIG: CarDataConfig = {
  brand: 'BMW',
  model: 'BMW i4',
  tagline: 'BMW 순수 전기 퍼포먼스 그란 쿠페 (LCI) · 83.9kWh 배터리 & 1회 충전 420km & iDrive 8.5 커브드 디스플레이',
  image: BMW_I4_IMAGE_PATH,
  logo: BMW_LOGO_PATH,
  specs: {
    power: '340 ~ 544 PS',
    powerSub: 'eDrive40 후륜 싱글 / M50 xDrive 듀얼 모터',
    fuelEco: '5.1 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 420 km (도심 440km / 고속 395km)',
    torque: '43.8 ~ 81.1 kgf·m',
    torqueSub: '제로백 3.9초(M50) 폭발적 순수 전기 토크',
    transmission: '1단 자동감속기',
    transmissionSub: 'BMW 아이코닉 사운드 일렉트릭 & 회생제동 패들',
    engineType: '5세대 BMW eDrive 83.9kWh 고전압 배터리 (급속 205kW)',
    displacement: '0 cc (순수 전기차 EV)',
    drivetrain: '후륜구동 (RWD) / xDrive AWD (M50)',
    dimension: '4,785 x 1,850 x 1,450 mm (그란 쿠페)',
    curbWeight: '2,125 kg',
  },
  trims: [
    {
      name: 'i4 eDrive40 M Sport (공식 대표)',
      sub: '340마력 후륜 싱글 모터 & M 스포츠 서스펜션 & 14.9인치 커브드 디스플레이',
      features: ['83.9kWh 5세대 배터리', '1회 충전 420km', 'M 에어로다이내믹 바디킷', '드라이빙 어시스턴트 프로페셔널'],
    },
    {
      name: 'i4 eDrive40 M Sport Pro (에어로 프리미엄)',
      sub: '어댑티브 LED 레이저 라이트 & M 레드 브레이크 캘리퍼 & 하만카돈 서라운드 사운드',
      features: ['어댑티브 LED 헤드라이트', 'M 스포츠 레드 브레이크', '하만카돈 17스피커 사운드', '에어로 퍼포먼스 M 휠'],
    },
    {
      name: 'i4 M50 xDrive (544마력 M 퍼포먼스)',
      sub: '544마력 듀얼 모터 사륜구동 & 제로백 3.9초 & 어댑티브 M 서스펜션 & 카본 익스테리어',
      features: ['⚡ 544 PS 듀얼 모터 AWD', '제로백 3.9초 M 스포츠 부스트', '어댑티브 M 서스펜션', 'M 카본 패키지 & 버네스카 시트'],
    },
  ],
  colors: [
    { name: '케이프 요크 그린 메탈릭 (대표)', hex: '#5b7f82', code: 'C5Y' },
    { name: '브루클린 그레이 메탈릭', hex: '#94a3b8', code: 'C4P' },
    { name: '알파인 화이트', hex: '#f8fafc', code: '300' },
    { name: '탄자나이트 블루 메탈릭', hex: '#1e3a8a', code: 'C3Z' },
    { name: '블랙 사파이어 메탈릭', hex: '#0f172a', code: '475' },
  ],
};

const IONIQ5_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 아이오닉5',
  tagline: '현대자동차 E-GMP 순수 전기 크로스오버 SUV · 84kWh 4세대 배터리 & 1회 충전 485km & 800V 초급속 18분 충전 · V2L',
  image: IONIQ5_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '229 ~ 325 PS',
    powerSub: '후륜 싱글 모터 (2WD) / 듀얼 모터 HTRAC AWD',
    fuelEco: '5.2 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 485 km (롱레인지 2WD 복합 기준)',
    torque: '35.7 ~ 61.7 kgf·m',
    torqueSub: '제로백 5.1초(AWD) 즉각적인 순수 전기 토크',
    transmission: '1단 감속기 (SBW)',
    transmissionSub: '전자식 칼럼 기어 & 패들 회생제동 (i-Pedal)',
    engineType: '84.0 kWh 리튬이온 고전압 배터리 (800V 멀티 초급속 350kW)',
    displacement: '0 cc (100% 순수 전기차 EV)',
    drivetrain: '후륜구동 (2WD) / 듀얼모터 사륜 (HTRAC AWD)',
    dimension: '4,655 x 1,890 x 1,605 mm (축거 3,000mm)',
    curbWeight: '1,985 kg',
  },
  trims: [
    {
      name: 'E-Lite / 스탠다드 2WD (63kWh 전기)',
      sub: '63kWh 배터리(368km) & 파노라믹 커브드 12.3인치 듀얼 디스플레이 & 무선 소프트웨어 업데이트',
      features: ['⚡ 100% 순수 전기 SUV', '12.3인치 ccNC 인포테인먼트', '800V 초급속 충전 (18분)', '실내/실외 V2L 전력 공급'],
    },
    {
      name: '익스클루시브 롱레인지 2WD (84kWh 인기)',
      sub: '84kWh 대용량 배터리 1회 충전 485km & 디지털 사이드 미러 & 릴렉션 컴포트 시트',
      features: ['⚡ 485km 초장거리 항속', 'BOSE 프리미엄 8스피커 사운드', '고속도로 주행 보조 2 (HDA 2)', '비전 루프 & 유니버설 아일랜드'],
    },
    {
      name: '프레스티지 HTRAC AWD (84kWh 최상위)',
      sub: '325마력 듀얼모터 사륜구동 & 20인치 에어로 휠 & 증강현실 HUD & 원격 스마트 주차 보조 2',
      features: ['⚡ 325 PS 듀얼모터 AWD', '증강현실 헤드업 디스플레이', '원격 스마트 주차 보조 2', '빌트인 캠 2 & 지능형 헤드램프'],
    },
  ],
  colors: [
    { name: '아틀라스 화이트', hex: '#f8fafc', code: 'SAW' },
    { name: '그래비티 골드 매트', hex: '#d6cfc2', code: 'W3T' },
    { name: '사이버 그레이 메탈릭', hex: '#6b7280', code: 'C5G' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '루시드 블루 펄', hex: '#1e3a8a', code: 'U3P' },
  ],
};

const IONIQ6_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 아이오닉6',
  tagline: '현대자동차 E-GMP 일렉트리파이드 스트림라이너 세단 · Cd 0.21 초저공기저항 & 84kWh 4세대 배터리 1회 충전 562km & 800V 초급속 18분 충전',
  image: IONIQ6_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '170 ~ 325 PS',
    powerSub: '후륜 싱글 모터 (2WD) / 듀얼 모터 HTRAC AWD',
    fuelEco: '6.2 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 562 km (84kWh 롱레인지 2WD 복합 · Cd 0.21)',
    torque: '35.7 ~ 61.7 kgf·m',
    torqueSub: '제로백 5.1초(AWD) 공기역학 스트림라이너 순수 전기 세단',
    transmission: '1단 감속기 (SBW)',
    transmissionSub: '전자식 칼럼 기어 & 패들 회생제동 (i-Pedal 3.0)',
    engineType: '84.0 kWh 4세대 리튬이온 고전압 배터리 (800V 초급속 350kW · 18분)',
    displacement: '0 cc (100% 순수 전기 세단 EV)',
    drivetrain: '후륜구동 (2WD) / 듀얼모터 사륜 (HTRAC AWD)',
    dimension: '4,925 x 1,880 x 1,495 mm (축거 2,950mm)',
    curbWeight: '1,935 kg',
  },
  trims: [
    {
      name: 'E-Value+ 스탠다드 2WD (63kWh 전기)',
      sub: '63kWh 4세대 배터리(437km) · 슬림 주간주행등 & 파라메트릭 픽셀 리어 콤비램프 · 12.3인치 ccNC 파노라믹 디스플레이',
      features: ['⚡ 100% 순수 전기 스트림라이너', '800V 초급속 충전 (18분)', '실내/실외 V2L 전력 공급', '고속도로 주행 보조(HDA)'],
    },
    {
      name: '익스클루시브 롱레인지 2WD (84kWh 562km 인기)',
      sub: '84kWh 대용량 배터리 국내 최장 562km 항속 · 듀얼 컬러 앰비언트 무드램프 · BOSE 프리미엄 8스피커 & 워크인 디바이스',
      features: ['⚡ 562km 동급 최장 항속거리', 'BOSE 프리미엄 8스피커 사운드', '고속도로 주행 보조 2 (HDA 2)', '에어로 스포일러 & 액티브 에어 플랩'],
    },
    {
      name: '프레스티지 HTRAC AWD (N Line · 325마력 풀옵션)',
      sub: '325마력 듀얼모터 사륜구동 & 20인치 N Line 전용 에어로 휠 · 디지털 사이드 미러 · 원격 스마트 주차 보조 2',
      features: ['⚡ 325 PS 제로백 5.1초 AWD', '디지털 사이드 미러 & 지능형 헤드램프', '원격 스마트 주차 보조 2 (RSPA 2)', 'EV 액티브 사운드 디자인(e-ASD)'],
    },
  ],
  colors: [
    { name: '녹턴 그레이 메탈릭 (대표)', hex: '#64748b', code: 'T2G' },
    { name: '바이오필릭 블루 펄', hex: '#1e3a5f', code: 'XB9' },
    { name: '그래비티 골드 매트', hex: '#d6cfc2', code: 'W3T' },
    { name: '세레니티 화이트 펄', hex: '#f8fafc', code: 'W6H' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
  ],
};

const IONIQ9_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 아이오닉9',
  tagline: '현대자동차 E-GMP 대형 전동화 플래그십 SUV · 110.3kWh 초대용량 배터리 & 1회 충전 532km & 6/7인승 라운지 시트 · 800V 초급속',
  image: IONIQ9_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '218 ~ 435 PS',
    powerSub: '후륜 싱글 모터(2WD) / 항속형·성능형 듀얼 모터 AWD',
    fuelEco: '4.3 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 532 km (110.3kWh 전 트림 500km+ 항속)',
    torque: '35.7 ~ 71.4 kgf·m',
    torqueSub: '제로백 5.2초(성능형 AWD) 플래그십 전기 토크',
    transmission: '1단 감속기 (SBW)',
    transmissionSub: '전자식 칼럼 기어 & 오토 터레인(스노우/머드/샌드) 모드',
    engineType: '110.3 kWh 리튬이온 고전압 배터리 (800V 멀티 초급속 350kW · 24분)',
    displacement: '0 cc (100% 순수 전기 대형 SUV)',
    drivetrain: '후륜구동 (2WD) / 듀얼모터 사륜 (HTRAC AWD)',
    dimension: '5,060 x 1,980 x 1,790 mm (축거 3,130mm 3열 풀사이즈)',
    curbWeight: '2,590 kg',
  },
  trims: [
    {
      name: '익스클루시브 (7인승 / 2WD 항속형 대표)',
      sub: '110.3kWh NCM 배터리(532km) · 파노라믹 커브드 12.3인치 듀얼 디스플레이 · 유니버설 아일랜드 2.0 양방향 콘솔',
      features: ['⚡ 1회 충전 532km 초장거리', '110.3kWh 초대용량 NCM 배터리', '유니버설 아일랜드 2.0 콘솔', '800V 350kW 초급속 24분 충전'],
    },
    {
      name: '프레스티지 (6인승 스위블·릴렉션 / AWD)',
      sub: '2열 180도 스위블·릴렉션 독립 시트 · 횡풍 안정 제어(CSC) · 디지털 사이드 미러 & BOSE 14스피커 프리미엄 사운드',
      features: ['2열 스위블/다이내믹 릴렉션 시트', '듀얼모터 HTRAC 사륜구동', 'BOSE 14스피커 액티브 로드 노이즈 컨트롤', '고속도로 주행 보조 2 (HDA 2)'],
    },
    {
      name: '캘리그래피 (6인승 플래그십 / 성능형 AWD)',
      sub: '435마력 퍼포먼스 AWD · 스몰 큐브 프로젝션 LED 라이팅 그릴 · 나파 가죽 3열 풀전동 & 전동 오토 플러시 도어',
      features: ['⚡ 435 PS 제로백 5.2초 퍼포먼스', '파라메트릭 픽셀 다이나믹 웰컴 라이팅', '21인치 캘리그래피 에어로 휠', 'UV-C 살균 수납함 & 100W 고속 C타입'],
    },
  ],
  colors: [
    { name: '셀라돈 그레이 매트 (대표)', hex: '#647973', code: 'TKM' },
    { name: '이온스피어 그린 펄', hex: '#2c4a3e', code: 'EG9' },
    { name: '녹턴 그레이 메탈릭', hex: '#475569', code: 'T2G' },
    { name: '아비스 블랙 펄', hex: '#09090b', code: 'A2B' },
    { name: '아틀라스 화이트', hex: '#f8fafc', code: 'SAW' },
  ],
};

const BENZ_C_CLASS_CONFIG: CarDataConfig = {
  brand: '메르세데스 벤츠',
  model: '벤츠 C클래스',
  tagline: '프리미엄 컴팩트 스포츠 세단의 기준 (W206) · 48V 마일드 하이브리드 & 11.9인치 세로형 MBUX & AMG 라인 스포츠 패키지',
  image: BENZ_C_CLASS_IMAGE_PATH,
  logo: MERCEDES_BENZ_LOGO_PATH,
  specs: {
    power: '204 ~ 258 PS',
    powerSub: '@ 5,800 rpm (2.0L 직렬 4기통 터보 + 48V ISG +20PS)',
    fuelEco: '12.8 km/L',
    fuelEcoSub: 'C 200 아방가르드/AMG 라인 48V 마일드 하이브리드 복합 연비',
    torque: '32.6 ~ 40.8 kgf·m',
    torqueSub: '@ 2,000 ~ 3,200 rpm ISG 통합 스타터 제너레이터 부스트',
    transmission: '9G-TRONIC 9단 자동변속기',
    transmissionSub: '경쾌한 스포츠 세단 변속 세팅 & 다이내믹 셀렉트',
    engineType: '직렬 4기통 가솔린 터보 + 48V 마일드 하이브리드',
    displacement: '1,999 cc',
    drivetrain: '후륜구동 (FR) / 4MATIC 상시 사륜구동',
    dimension: '4,755 x 1,820 x 1,440 mm (W206)',
    curbWeight: '1,695 kg',
  },
  trims: [
    {
      name: 'C 200 아방가르드 (기본)',
      sub: '204마력 2.0 터보 48V MHEV & 11.9인치 세로형 MBUX 센트럴 디스플레이 & 아방가르드 익스테리어',
      features: ['11.9인치 세로형 MBUX 디스플레이', '48V 마일드 하이브리드 (ISG)', '아방가르드 크롬 트림 & LED 헤드램프', '액티브 차선 이탈 방지 & 사각지대 어시스트'],
    },
    {
      name: 'C 200 AMG 라인 (인기 대표)',
      sub: '스타 패턴 라디에이터 그릴 & AMG 라인 보디 키트 & 18인치 AMG 5-트윈스포크 휠 & 파노라믹 선루프',
      features: ['AMG 라인 다이아몬드 스타 그릴', '18인치 AMG 5-트윈스포크 알로이 휠', '디지털 라이트 (DIGITAL LIGHT)', '파노라믹 선루프 & 스포츠 스티어링 휠'],
    },
    {
      name: 'C 300 4MATIC AMG 라인 (최상위)',
      sub: '258마력 고출력 + 4MATIC 상시 사륜구동 & 부메스터 3D 서라운드 & 헤드업 디스플레이 & 어댑티브 크루즈',
      features: ['258 PS 4MATIC 상시 사륜구동', '부메스터(Burmester) 3D 서라운드 사운드', '윈드실드 헤드업 디스플레이 (HUD)', '드라이빙 어시스턴스 패키지 플러스'],
    },
  ],
  colors: [
    { name: '폴라 화이트 (대표)', hex: '#f8fafc', code: '149' },
    { name: '옵시디언 블랙 메탈릭', hex: '#0f172a', code: '197' },
    { name: '하이테크 실버 메탈릭', hex: '#cbd5e1', code: '922' },
    { name: '스펙트럴 블루 메탈릭', hex: '#1d4ed8', code: '970' },
    { name: '셀레나이트 그레이 메탈릭', hex: '#475569', code: '992' },
  ],
};

const BENZ_E_CLASS_CONFIG: CarDataConfig = {
  brand: '메르세데스 벤츠',
  model: '벤츠 E클래스',
  tagline: '모던 럭셔리 비즈니스 세단의 정점 (W214) · 48V 마일드 하이브리드 & MBUX 슈퍼스크린 & 4MATIC 사륜구동',
  image: BENZ_E_CLASS_IMAGE_PATH,
  logo: MERCEDES_BENZ_LOGO_PATH,
  specs: {
    power: '204 ~ 381 PS',
    powerSub: '@ 5,800 rpm (2.0L I4 / 3.0L I6 48V MHEV ISG +23PS)',
    fuelEco: '12.4 km/L',
    fuelEcoSub: 'E 300 4MATIC 마일드 하이브리드 복합 연비 기준',
    torque: '32.6 ~ 51.0 kgf·m',
    torqueSub: '@ 1,800 ~ 4,000 rpm ISG 통합 스타터 제너레이터 부스트',
    transmission: '9G-TRONIC 9단 자동변속기',
    transmissionSub: '부드러운 매끄러운 변속감 & 다이내믹 셀렉트 패들 시프트',
    engineType: '직렬 4기통 / 직렬 6기통 터보 + 48V 마일드 하이브리드',
    displacement: '1,999 cc / 2,999 cc',
    drivetrain: '후륜구동 / 4MATIC 상시 사륜구동 & 리어 액슬 스티어링',
    dimension: '4,955 x 1,880 x 1,475 mm (W214 풀체인지)',
    curbWeight: '1,875 kg',
  },
  trims: [
    {
      name: 'E 200 아방가르드 (기본)',
      sub: '204마력 2.0 터보 48V MHEV & MBUX 3세대 인포테인먼트 & 드라이빙 어시스턴스 패키지 플러스',
      features: ['스타 패턴 일루미네이티드 라디에이터 그릴', '14.4인치 MBUX 센터 디스플레이', '액티브 앰비언트 라이트', '드라이빙 어시스턴스 패키지 플러스'],
    },
    {
      name: 'E 300 4MATIC AMG 라인 (인기 대표)',
      sub: '258마력 + 4MATIC 사륜구동 & AMG 라인 외장 패키지 & MBUX 슈퍼스크린 (조수석 디스플레이)',
      features: ['AMG 라인 스포티 범퍼 & 19인치 5-트윈스포크 휠', 'MBUX 슈퍼스크린 (조수석 전용 화면)', '부메스터(Burmester) 4D 서라운드 사운드', '디지털 라이트 (PROJECTION) & 파노라믹 선루프'],
    },
    {
      name: 'E 450 4MATIC 익스클루시브 (최상위)',
      sub: '381마력 3.0L 직렬 6기통 48V 마일드 하이브리드 & 에어매틱 에어 서스펜션 & 리어 액슬 스티어링',
      features: ['381 PS 직렬 6기통 터보 4MATIC', 'AIRMATIC 에어 서스펜션', '리어 액슬 스티어링 (최대 4.5° 후륜 조향)', '나파 가죽 VIP 시트 & 에너자이징 패키지 플러스'],
    },
  ],
  colors: [
    { name: '알파인 그레이 솔리드 (AMG 라인 대표)', hex: '#94a3b8', code: '956' },
    { name: '옵시디언 블랙 메탈릭', hex: '#0f172a', code: '197' },
    { name: '폴라 화이트', hex: '#f8fafc', code: '149' },
    { name: '하이테크 실버 메탈릭', hex: '#cbd5e1', code: '922' },
    { name: '노틱 블루 메탈릭', hex: '#1e3a8a', code: '595' },
  ],
};

const BENZ_GLB_CONFIG: CarDataConfig = {
  brand: '메르세데스 벤츠',
  model: '벤츠 GLB',
  tagline: 'Mercedes-Benz GLB 4MATIC · 2.0L 직렬 4기통 가솔린 터보 & 8G-DCT 패밀리 SUV · 48V 마일드 하이브리드 & 5인승/7인승 3열 시트',
  image: BENZ_GLB_IMAGE_PATH,
  logo: MERCEDES_BENZ_LOGO_PATH,
  specs: {
    power: '163 ~ 306 PS',
    powerSub: '1.3L / 2.0L 가솔린 터보 + 48V ISG 마일드 하이브리드 (AMG GLB 35 포함)',
    fuelEco: '11.4 km/L',
    fuelEcoSub: '도심 10.2 / 고속 13.3 km/L (GLB 250 4MATIC 복합연비)',
    torque: '27.5 ~ 40.8 kgf·m',
    torqueSub: '저회전부터 뿜어져 나오는 터보차저 최대 토크 & 48V 부스트',
    transmission: '8단 듀얼 클러치 (8G-DCT)',
    transmissionSub: 'AMG 스피드시프트 8단 DCT & 패들 시프트 지원',
    engineType: '2.0L 직렬 4기통 가솔린 터보 (M260 + 48V MHEV ⛽)',
    displacement: '1,991 cc',
    drivetrain: '전륜구동 (FF) / 4MATIC 가변식 사륜구동',
    dimension: '4,635 x 1,835 x 1,665 mm (5인승 / 7인승 SUV)',
    curbWeight: '1,725 kg',
  },
  trims: [
    {
      name: 'GLB 200 프로그레시브 (가솔린 기본)',
      sub: '1.3L 가솔린 터보 163 PS & 7G-DCT & 48V 마일드 하이브리드 & 컴포트 서스펜션',
      features: ['LED 하이 퍼포먼스 헤드램프', 'MBUX 와이드 콕핏 듀얼 10.25인치 디스플레이', '파노라믹 선루프 & 2열 슬라이딩 시트', '액티브 브레이크 어시스트 & 주차 패키지'],
    },
    {
      name: 'GLB 250 4MATIC AMG 라인 (가솔린 인기 대표)',
      sub: '2.0L 가솔린 터보 224 PS & 8G-DCT & 4MATIC 사륜구동 & AMG 라인 스포츠 익스테리어',
      features: ['224 PS 2.0L 가솔린 터보 & 4MATIC AWD', '다이아몬드 라디에이터 그릴 & AMG 라인 보디키트', '19인치 AMG 5-트윈 스포크 경량 휠', '어댑티브 상향등 어시스트 & 전동 테일게이트'],
    },
    {
      name: 'AMG GLB 35 4MATIC (고성능 가솔린 최상위)',
      sub: 'AMG 2.0L 트윈스크롤 터보 306 PS & AMG 라이드 컨트롤 서스펜션 & 부메스터 서라운드',
      features: ['306 PS AMG 2.0L 가솔린 터보 & 40.8 kgf·m', 'AMG 파나메리카나 수직 그릴 & 듀얼 머플러', 'AMG 퍼포먼스 4MATIC & 어댑티브 댐핑', '부메스터 서라운드 사운드 & 헤드업 디스플레이'],
    },
  ],
  colors: [
    { name: '스펙트럴 블루 메탈릭', hex: '#1d4ed8', code: '970' },
    { name: '폴라 화이트', hex: '#f8fafc', code: '149' },
    { name: '코스모스 블랙 메탈릭', hex: '#0f172a', code: '191' },
    { name: '하이테크 실버 메탈릭', hex: '#cbd5e1', code: '922' },
    { name: '마운틴 그레이 메탈릭', hex: '#64748b', code: '787' },
  ],
};

const BENZ_EQS_CONFIG: CarDataConfig = {
  brand: '메르세데스 벤츠',
  model: '벤츠 EQS',
  tagline: 'Mercedes-Benz EQS · 118kWh 대용량 배터리 기반 플래그십 순수 전기 세단 · 스탠딩 후드 스타 & MBUX 하이퍼스크린',
  image: BENZ_EQS_IMAGE_PATH,
  logo: MERCEDES_BENZ_LOGO_PATH,
  specs: {
    power: '360 ~ 544 PS',
    powerSub: '리튬이온 EV 아키텍처 (싱글 / 듀얼 전기모터 4MATIC)',
    fuelEco: '4.8 km/kWh',
    fuelEcoSub: '118.0 kWh 대용량 배터리 · 1회 충전 최대 654km (국내 복합) / 200kW 급속',
    torque: '57.9 ~ 87.5 kgf·m',
    torqueSub: '정숙하고 폭발적인 플래그십 EV 순간 토크 응답성',
    transmission: '단일 감속기 (전자식 eATS)',
    transmissionSub: '회생 제동 4단계 패들 시프트 (D Auto 지능형 회생 포함)',
    engineType: '영구자석 동기 전기모터 (순수 플래그십 전기차 ⚡)',
    displacement: '118.0 kWh (고밀도 리튬이온 배터리)',
    drivetrain: '후륜구동 / 4MATIC 지능형 전기 사륜구동 & 리어 액슬 스티어링',
    dimension: '5,225 x 1,925 x 1,515 mm (대형 플래그십 전기 세단)',
    curbWeight: '2,585 kg',
  },
  trims: [
    {
      name: 'EQS 450+ 일렉트릭 아트 (기본)',
      sub: '360 PS 후륜 싱글모터 & 118kWh 초장거리 배터리 & 스탠딩 후드 스타 크롬 그릴 & 에어매틱 에어 서스펜션',
      features: ['스탠딩 보닛 스타 & 일렉트릭 아트 크롬 그릴', '118.0kWh 654km 초장거리 주행', '에어매틱 에어 서스펜션 & 리어 액슬 스티어링(10°)', '디지털 라이트 & 부메스터 3D 서라운드 사운드'],
    },
    {
      name: 'EQS 450 4MATIC AMG 라인 (인기 대표)',
      sub: '360 PS 듀얼모터 사륜구동 & MBUX 하이퍼스크린 56인치 커브드 글래스 & 이그제큐티브 2열 VIP 패키지',
      features: ['MBUX 하이퍼스크린 (3개 통합 디스플레이)', 'AMG 라인 스포츠 범퍼 & 모노블록 에어로 휠', '2열 이그제큐티브 리클라이닝 & 넥 히팅 시트', '드라이빙 어시스턴스 패키지 플러스'],
    },
    {
      name: 'EQS 580 4MATIC 익스클루시브 (최상위)',
      sub: '544 PS 듀얼모터 하이퍼 퍼포먼스 & 제로백 4.3초 & 나파 가죽 풀 인테리어 & 쇼퍼 패키지',
      features: ['544 PS 4MATIC 듀얼모터 (87.5 kgf·m)', '자동 컴포트 도어 (원격 자동 개폐)', 'MBUX 뒷좌석 엔터테인먼트 & 에너자이징 에어 컨트롤', '어쿠스틱 컴포트 패키지 & 파노라믹 선루프'],
    },
  ],
  colors: [
    { name: '옵시디언 블랙 메탈릭', hex: '#0f172a', code: '197' },
    { name: '마누팍투어 다이아몬드 화이트 브라이트', hex: '#f8fafc', code: '799' },
    { name: '하이테크 실버 메탈릭', hex: '#cbd5e1', code: '922' },
    { name: '셀레나이트 그레이 메탈릭', hex: '#475569', code: '992' },
    { name: '소달라이트 블루 메탈릭', hex: '#1e3a8a', code: '842' },
  ],
};

const LEXUS_ES_HEV_SPECS: CarDataConfig['specs'] = {
  power: '218 ~ 244 PS',
  powerSub: '시스템 합산 출력 (2.5L 가솔린 + 6세대 렉서스 하이브리드)',
  fuelEco: '17.8 km/L',
  fuelEcoSub: '도심 18.1 / 고속 17.4 km/L (하이브리드 1등급 연비)',
  torque: '22.5 kgf·m',
  torqueSub: '전기모터 어시스트로 도심에서 매끄러운 정숙 가속',
  transmission: 'e-CVT (전자식 무단변속기)',
  transmissionSub: '시퀀셜 시프트 매틱 & EV / 에코 / 노멀 / 스포츠 모드',
  engineType: '2.5L 직렬 4기통 어택트킨슨 + 6세대 멀티스테이지 하이브리드 (HEV)',
  displacement: '2,487 cc',
  drivetrain: '전륜구동 (FF) / E-Four 전자식 사륜구동',
  dimension: '5,140 x 1,920 x 1,555 mm (8세대 올 뉴 ES)',
  curbWeight: '1,720 kg',
};

const LEXUS_ES_EV_SPECS: CarDataConfig['specs'] = {
  power: '224 ~ 343 PS',
  powerSub: '고효율 e-Axle 순수 전기 파워트레인 (ES 350e / ES 500e)',
  fuelEco: '5.5 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 480 km+ (77.0kWh 대용량 배터리)',
  torque: '31.5 ~ 48.0 kgf·m',
  torqueSub: '정숙함의 정점 & DIRECT4 즉각 사륜 토크 배분',
  transmission: '1단 직결 e-Axle 감속기',
  transmissionSub: '회생제동 패들 시프트 (4단계 원페달 드라이빙 지원)',
  engineType: '77.0 kWh 리튬이온 고전압 배터리 (100% 순수 전기차 EV)',
  displacement: '0 cc (100% 순수 전기차 EV · ES 350e/500e)',
  drivetrain: '전륜 싱글모터 (ES 350e) / DIRECT4 듀얼모터 AWD (ES 500e)',
  dimension: '5,140 x 1,920 x 1,560 mm (8세대 올 뉴 ES EV)',
  curbWeight: '2,105 kg',
};

const LEXUS_ES_HEV_TRIMS: CarDataConfig['trims'] = [
  {
    name: 'ES 300h 럭셔리 (하이브리드 기본)',
    sub: '2.5L 렉서스 하이브리드 & 14인치 와이드 터치 디스플레이 & Lexus Safety System+ 3.0 기본',
    features: ['🌿 17.8km/L 자가충전 하이브리드', '스핀들 바디 미래지향 외관', '14인치 렉서스 커넥트 디스플레이', '오모테나시 앰비언트 라이트'],
  },
  {
    name: 'ES 350h 이그제큐티브 (하이브리드 인기)',
    sub: '244 PS 업그레이드 하이브리드 & 세미 아닐린 천연가죽 오토만 리어 시트 & 21스피커 마크레빈슨 사운드',
    features: ['🌿 ES 350h 고출력 하이브리드', '2열 이그제큐티브 리클라이닝 & 마사지', '마크레빈슨 3D 서라운드 오디오', '파노라믹 글래스 루프 & HUD'],
  },
  {
    name: 'ES 350h F SPORT / VIP 에디션 (하이브리드 최상위)',
    sub: '어댑티브 가변 서스펜션(AVS) & 후륜 조향 DRS & 대나무·스웨이드 오모테나시 인테리어',
    features: ['🌿 다이내믹 후륜 조향 (DRS)', 'AVS 전자제어 서스펜션', '전동 리어 선셰이드 & 4존 에어컨', 'F SPORT / VIP 전용 19인치 휠'],
  },
];

const LEXUS_ES_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: 'ES 350e 럭셔리 (순수 전기 EV 기본)',
    sub: '224 PS 전륜 싱글모터 & 77.0kWh 배터리 480km 주행 & 정숙한 쇼퍼 드리븐 EV 세단',
    features: ['⚡ 100% 순수 전기 (ES 350e EV)', '150kW 초급속 DC 충전 지원', '액티브 사운드 컨트롤 (ASC)', '실내 V2L 1,500W 전원 공급'],
  },
  {
    name: 'ES 500e DIRECT4 이그제큐티브 (순수 전기 인기)',
    sub: '343 PS 듀얼모터 상시 사륜 DIRECT4 & 조수석 전용 듀얼 스크린 콕핏 & 마크레빈슨 오디오',
    features: ['⚡ 343 PS 듀얼모터 DIRECT4 EV', '듀얼 대형 콕핏 디스플레이', '21스피커 마크레빈슨 레퍼런스 오디오', '후륜 조향 & 히트펌프 시스템'],
  },
  {
    name: 'ES 500e VIP 오모테나시 에디션 (순수 전기 최상위)',
    sub: '후석 전동 오토만·리클라이닝 VIP 패키지 & 디지털 사이드미러 & 최고급 차음 이중접합 유리',
    features: ['⚡ 플래그십 순수 전기 EV 최상위', '후석 VIP 오토만 & 마사지 시트', '디지털 리어뷰 & 어댑티브 하이빔', '20인치 에어로 다크 알로이 휠'],
  },
];

const LEXUS_ES_CONFIG: CarDataConfig = {
  brand: '렉서스',
  model: '렉서스 ES',
  tagline: '오모테나시 럭셔리 비즈니스 세단 (8세대 올 뉴 ES) · 하이브리드(ES 300h/350h) & 순수 전기(ES 350e/500e) 파워트레인 자유 선택',
  image: LEXUS_ES_IMAGE_PATH,
  logo: LEXUS_LOGO_PATH,
  specs: LEXUS_ES_HEV_SPECS,
  trims: LEXUS_ES_HEV_TRIMS,
  colors: [
    { name: '소닉 크롬 (ES 350h 대표 실버)', hex: '#94a3b8', code: '1L1' },
    { name: '소닉 티타늄', hex: '#cbd5e1', code: '1J7' },
    { name: '소닉 쿼츠 화이트', hex: '#f8fafc', code: '085' },
    { name: '그라파이트 블랙 글래스 플레이크', hex: '#0f172a', code: '223' },
    { name: '소닉 이리듐', hex: '#64748b', code: '1L2' },
  ],
};

const LEXUS_RX_CONFIG: CarDataConfig = {
  brand: '렉서스',
  model: '렉서스 RX',
  tagline: '렉서스 5세대 프리미엄 럭셔리 하이브리드 SUV (RX 350h / 450h+ PHEV / 500h F SPORT) · 스핀들 바디 & E-Four·DIRECT4',
  image: LEXUS_RX_IMAGE_PATH,
  logo: LEXUS_LOGO_PATH,
  specs: {
    power: '249 ~ 371 PS',
    powerSub: 'RX 350h 249 PS / RX 450h+ PHEV 309 PS / RX 500h F SPORT 371 PS',
    fuelEco: '13.6 km/L',
    fuelEcoSub: 'RX 350h E-Four 복합 공인연비 (RX 450h+ 전기 주행 56km 지원)',
    torque: '27.1 ~ 46.9 kgf·m',
    torqueSub: 'E-Four 전기식 사륜구동 / DIRECT4 다이렉트4 고출력 터보 하이브리드',
    transmission: 'e-CVT / 6단 다이렉트 시프트 자동변속기',
    transmissionSub: '패들 시프트 · 주행 모드 통합 제어 & 어댑티브 가변 서스펜션(AVS)',
    engineType: '2.5L 직렬 4기통 하이브리드 / 2.4L 직렬 4기통 터보 하이브리드',
    displacement: '2,487 cc / 2,393 cc',
    drivetrain: 'E-Four 전기식 AWD / DIRECT4 전자식 사륜구동',
    dimension: '4,890 x 1,920 x 1,695 mm (준대형 럭셔리 SUV)',
    curbWeight: '2,065 kg',
  },
  trims: [
    {
      name: 'RX 350h 럭셔리 (하이브리드 대표)',
      sub: '2.5L 고효율 하이브리드 + E-Four AWD · 심리스 스핀들 바디 & 14인치 터치 디스플레이 & 세미아닐린 가죽 시트',
      features: ['249 PS 2.5L 하이브리드 + E-Four AWD', '14인치 렉서스 커넥트 디스플레이', '마크레빈슨 21스피커 서라운드 사운드', 'Lexus Safety System+ 3.0 & e-Latch 도어'],
    },
    {
      name: 'RX 450h+ 이그제큐티브 (플러그인 하이브리드 PHEV)',
      sub: '18.1kWh 대용량 배터리 순수 전기 주행 56km + 하이브리드 장거리 투어링 · 21인치 멀티 스포크 휠 & 파노라마 글래스 루프',
      features: ['309 PS 플러그인 하이브리드 (PHEV)', '복합 56km 순수 EV 도심 주행', '파노라마 글래스 루프 & 헤드업 디스플레이', '원격 주차 어시스트(어드밴스드 파크)'],
    },
    {
      name: 'RX 500h F SPORT 퍼포먼스 (최상위)',
      sub: '371마력 2.4L 터보 하이브리드 + DIRECT4 사륜구동 & 다이나믹 리어 스티어링(DRS) & F SPORT 전용 브레이크·버킷 시트',
      features: ['371 PS 2.4L 터보 하이브리드', 'DIRECT4 다이내믹 사륜구동 + 후륜 조향', 'F SPORT 대용량 6P 브레이크 캘리퍼', '전자제어 가변 서스펜션(AVS) & 전용 바디킷'],
    },
  ],
  colors: [
    { name: '소닉 코퍼 (RX 350h 대표 컬러)', hex: '#b56d57', code: '4Y5' },
    { name: '소닉 쿼츠 화이트', hex: '#f8fafc', code: '085' },
    { name: '그라파이트 블랙 글래스 플레이크', hex: '#0f172a', code: '223' },
    { name: '소닉 이리듐 실버', hex: '#64748b', code: '1L2' },
    { name: '딥 블루 마이카', hex: '#1e3a5f', code: '8X5' },
  ],
};

const LEXUS_LX_CONFIG: CarDataConfig = {
  brand: '렉서스',
  model: '렉서스 LX',
  tagline: '렉서스 플래그십 풀사이즈 오프로드 럭셔리 SUV (LX 500d / LX 600) · 3.3L V6 트윈터보 디젤 & GA-F 바디온프레임 & 22인치 단조 휠',
  image: LEXUS_LX_IMAGE_PATH,
  logo: LEXUS_LOGO_PATH,
  specs: {
    power: '299 ~ 415 PS',
    powerSub: 'LX 500d 299 PS (3.3 V6 디젤) / LX 600 415 PS (3.5 V6 가솔린)',
    fuelEco: '9.1 km/L',
    fuelEcoSub: '국내·발해 복합 공인연비 (풀타임 4WD 다이렉트 시프트 10AT)',
    torque: '71.4 kgf·m',
    torqueSub: '@ 1,600 ~ 2,600 rpm (LX 500d 압도적 저회전 트윈터보 토크)',
    transmission: '다이렉트 시프트 10단 자동변속기',
    transmissionSub: '풀타임 4WD · 멀티 터레인 셀렉트 & 크롤 컨트롤',
    engineType: 'V6 3.3L 트윈터보 디젤 / V6 3.5L 트윈터보 가솔린 (GA-F)',
    displacement: '3,346 cc / 3,445 cc',
    drivetrain: '풀타임 상시 사륜구동 (4WD + 토센 LSD 디퍼렌셜)',
    dimension: '5,100 x 1,990 x 1,895 mm (플래그십 풀사이즈 럭셔리 SUV)',
    curbWeight: '2,590 kg',
  },
  trims: [
    {
      name: 'LX 500d 럭셔리 7인승 (디젤 기본)',
      sub: '3.3L V6 트윈터보 디젤 (71.4kgf·m 토크) · 스핀들 그릴 & L-쉐입 트리플 빔 LED 헤드램프 & 22인치 알로이 휠',
      features: ['3.3L V6 트윈터보 디젤 (299 PS)', '풀타임 4WD + 멀티 터레인 모니터', 'L-쉐입 블레이드 스핀들 그릴', 'Lexus Safety System+ 3.0'],
    },
    {
      name: 'LX 500d / 600 럭셔리 오토만 (공식 대표)',
      sub: '어댑티브 에어 서스펜션(AHC) · 마크레빈슨 25스피커 레퍼런스 오디오 & 지문인식 스타트 · 4존 독립 에어컨',
      features: ['액티브 하이트 컨트롤 에어 서스펜션', '25스피커 마크레빈슨 레퍼런스 오디오', '지문인식 푸시 스타트 버튼', '전동 소프트 클로징 도어 & 22인치 휠'],
    },
    {
      name: 'LX 600 VIP 익스클루시브 (4인승 쇼퍼)',
      sub: '후석 NASA 리클라이닝 오토만 시트 · 415마력 V6 트윈터보 가솔린 & 2열 전용 듀얼 엔터테인먼트 · 타카미 가죽 내장',
      features: ['4인승 퍼스트클래스 NASA 오토만 시트', '415 PS 3.5L V6 트윈터보 가솔린', '후석 듀얼 디스플레이 & 전용 쿨링박스', '타카미 핸드크래프트 퀼팅 가죽'],
    },
  ],
  colors: [
    { name: '소닉 쿼츠 화이트 (LX 500d 대표)', hex: '#f8fafc', code: '085' },
    { name: '그라파이트 블랙 글래스 플레이크', hex: '#0f172a', code: '223' },
    { name: '망가니즈 러스터 그레이', hex: '#475569', code: '1K2' },
    { name: '소닉 티타늄 실버', hex: '#cbd5e1', code: '1J7' },
    { name: '테레인 카키 메탈릭', hex: '#6b705c', code: '6X4' },
  ],
};

const AUDI_A6_CONFIG: CarDataConfig = {
  brand: '아우디',
  model: '아우디 A6',
  tagline: '기술을 통한 진보(Vorsprung durch Technik) · 아우디 비즈니스 럭셔리 세단 · 콰트로 상시 사륜구동 & 매트릭스 LED',
  image: AUDI_A6_IMAGE_PATH,
  logo: AUDI_LOGO_PATH,
  specs: {
    power: '265 ~ 340 PS',
    powerSub: '@ 5,250 rpm (2.0 TFSI / 3.0 V6 TFSI MHEV)',
    fuelEco: '12.6 km/L',
    fuelEcoSub: '45 TFSI 콰트로 마일드 하이브리드 복합 기준',
    torque: '37.7 ~ 51.0 kgf·m',
    torqueSub: '@ 1,600 rpm 콰트로 다이나믹 토크',
    transmission: '7단 S 트로닉 듀얼 클러치',
    transmissionSub: '초고속 시프팅 & 패들 시프트 기본',
    engineType: '직렬 4기통 / V6 가솔린 직분사 터보 (48V MHEV)',
    displacement: '1,984 cc / 2,995 cc',
    drivetrain: '울트라 콰트로 상시 사륜구동 (quattro AWD)',
    dimension: '4,999 x 1,875 x 1,460 mm',
    curbWeight: '1,840 kg',
  },
  trims: [
    {
      name: '45 TFSI 콰트로 (기본)',
      sub: '매트릭스 LED 헤드라이트 & 12.3인치 아우디 버추얼 콕핏 플러스 & 듀얼 터치 MMI 내비게이션',
      features: ['매트릭스 LED 헤드라이트', '버추얼 콕핏 플러스', '전동 트렁크 & 4존 에어컨', '어댑티브 크루즈 어시스트'],
    },
    {
      name: '45 TFSI 콰트로 프리미엄 (인기 대표)',
      sub: 'HD 매트릭스 LED 다이내믹 턴 시그널 & 발코나 가죽 컴포트 시트 & 뱅앤올룹슨 3D 사운드',
      features: ['HD 매트릭스 LED + 레이저 라이트', '발코나 천연가죽 통풍 시트', '뱅앤올룹슨 3D 프리미엄 오디오', '헤드업 디스플레이 (HUD) & 서라운드 뷰'],
    },
    {
      name: '55 TFSI 콰트로 프리미엄 S라인 (최상위)',
      sub: '340마력 V6 3.0L 터보 + 어댑티브 에어 서스펜션 & S-라인 익스테리어 & 다이내믹 올 휠 스티어링',
      features: ['340 PS V6 터보 콰트로', '어댑티브 에어 서스펜션', '후륜 조향 올 휠 스티어링', 'S-라인 스포츠 패키지 & 20인치 휠'],
    },
  ],
  colors: [
    { name: '피르마먼트 블루 메탈릭', hex: '#1e3a5f', code: '5U' },
    { name: '글레이셔 화이트 메탈릭', hex: '#f8fafc', code: '2Y' },
    { name: '미토스 블랙 메탈릭', hex: '#0f172a', code: '0E' },
    { name: '크로노스 그레이 메탈릭', hex: '#64748b', code: 'Z7' },
    { name: '플로렛 실버 메탈릭', hex: '#cbd5e1', code: 'L5' },
  ],
};

const MORNING_CONFIG: CarDataConfig = {
  brand: '기아',
  model: '기아 모닝',
  tagline: '대한민국 대표 실용 도심형 경차 · 더 뉴 모닝 · 1.0 스마트스트림 가솔린 & 15.1km/L 1등급 연비 & 경차 특화 혜택',
  image: MORNING_IMAGE_PATH,
  logo: KIA_LOGO_PATH,
  specs: {
    power: '76 PS',
    powerSub: '@ 6,200 rpm (스마트스트림 G1.0)',
    fuelEco: '15.1 km/L',
    fuelEcoSub: '도심·고속 어디서나 부담 없는 경제적 연비',
    torque: '9.7 kgf·m',
    torqueSub: '@ 3,750 rpm 경쾌한 시내 주행 가속',
    transmission: '4단 자동변속기',
    transmissionSub: '수동 변속 모드 지원 (스텝 게이트)',
    engineType: '1.0L 직렬 3기통 스마트스트림 MPI 가솔린',
    displacement: '998 cc (경형 승용 혜택 대상)',
    drivetrain: '전륜구동 (FF)',
    dimension: '3,595 x 1,595 x 1,485 mm',
    curbWeight: '955 kg',
  },
  trims: [
    {
      name: '트렌디 (Trendy 실속형)',
      sub: 'LED 주간주행등 & 전방 충돌방지 보조 & 차로 유지 보조(LFA) & 8인치 디스플레이 오디오 기본',
      features: ['스타맵 시그니처 LED DRL', '차로 이탈방지 및 유지 보조', '경차 유류비·통행료 혜택', '열선 가죽 스티어링 휠'],
    },
    {
      name: '프레스티지 (Prestige 인기 대표)',
      sub: '풀오토 에어컨 & 1열 열선/운전석 통풍 시트 & 스마트키 원격 시동 & 슈퍼비전 클러스터',
      features: ['운전석 통풍 & 1열 열선 시트', '버튼시동 스마트키 & 크루즈 컨트롤', '8인치 내비게이션 & 후방카메라', '하이패스 자동결제 시스템'],
    },
    {
      name: '시그니처 GT-line (풀옵션 최상위)',
      sub: '전용 16인치 블랙 컷팅 휠 & GT-line 전용 D컷 스티어링 휠 & 선루프 & LED 헤드램프/리어램프',
      features: ['GT-line 전용 스포티 범퍼', '프로젝션 LED 헤드램프', '스마트 크루즈 컨트롤 & 후측방 보조', '세이프티 선루프 & 6스피커'],
    },
  ],
  colors: [
    { name: '어드벤처러스 그린 (대표)', hex: '#6b8e78', code: 'A2G' },
    { name: '클리어 화이트', hex: '#f8fafc', code: 'UD' },
    { name: '아스트로 그레이', hex: '#475569', code: 'M7G' },
    { name: '오로라 블랙 펄', hex: '#0f172a', code: 'ABP' },
    { name: '시그널 레드', hex: '#dc2626', code: 'BEG' },
  ],
};

const SELTOS_CONFIG: CarDataConfig = {
  brand: '기아',
  model: '기아 셀토스',
  tagline: '기아 글로벌 베스트셀링 차세대 하이테크 콤팩트 SUV · 1.6 가솔린 터보 198PS & 스타맵 시그니처 라이팅 & 전자식 4WD',
  image: SELTOS_IMAGE_PATH,
  logo: KIA_LOGO_PATH,
  specs: {
    power: '198 PS',
    powerSub: '@ 6,000 rpm (스마트스트림 G1.6 T-GDi 터보)',
    fuelEco: '12.8 km/L',
    fuelEcoSub: '도심·고속 복합 공인 연비 (전륜 16인치 기준)',
    torque: '27.0 kgf·m',
    torqueSub: '@ 1,600 ~ 4,500 rpm 저속부터 터지는 강력한 터보 토크',
    transmission: '8단 자동변속기',
    transmissionSub: '전자식 변속 다이얼(SBW) & 4WD 터레인 모드(스노우·머드·샌드)',
    engineType: '1.6L 직렬 4기통 스마트스트림 가솔린 터보',
    displacement: '1,598 cc (소형·콤팩트 SUV 대표)',
    drivetrain: '전륜구동 (FF) / 전자식 4WD 선택',
    dimension: '4,390 x 1,800 x 1,620 mm',
    curbWeight: '1,395 kg',
  },
  trims: [
    {
      name: '트렌디 (Trendy 스탠다드)',
      sub: '스타맵 시그니처 LED 주간주행등 & 전방 충돌방지 보조 & 차로 유지 보조 & 12.3인치 ccNC 디스플레이 오디오',
      features: ['스타맵 시그니처 LED DRL', '1.6 T-GDi 198PS 터보 엔진', '차로 유지 보조 & 스마트 크루즈', '1열 열선 시트 & 버튼시동 스마트키'],
    },
    {
      name: '프레스티지 (Prestige 인기 대표)',
      sub: '파노라믹 커브드 디스플레이 & 1열 통풍/전동 시트 & 오토 플러시 도어 핸들 & 스마트 파워 테일게이트',
      features: ['12.3인치 파노라믹 커브드 콕핏', '오토 플러시 도어 핸들', '스마트 파워 테일게이트', '하이패스 & 1열 통풍 시트'],
    },
    {
      name: '시그니처 X-Line 4WD (최상위 풀옵션)',
      sub: '전자식 4WD + BOSE 프리미엄 8스피커 사운드 & 헤드업 디스플레이(HUD) & 서라운드 뷰 & 투톤 블랙 루프',
      features: ['전자식 4WD & 험로 주행 모드', 'BOSE 프리미엄 8스피커 오디오', '컴바이너 헤드업 디스플레이(HUD)', '서라운드 뷰 & 원격 스마트 주차'],
    },
  ],
  colors: [
    { name: '플루톤 그린 / 투톤 루프 (대표)', hex: '#8ca39c', code: 'PTG' },
    { name: '스노우 화이트 펄', hex: '#f8fafc', code: 'SWP' },
    { name: '그래비티 그레이', hex: '#475569', code: 'KDG' },
    { name: '퓨전 블랙', hex: '#0f172a', code: 'FSB' },
    { name: '발레 옐로우 투톤', hex: '#eab308', code: 'BY2' },
  ],
};

const EV4_CONFIG: CarDataConfig = {
  brand: '기아',
  model: '기아 EV4',
  tagline: '기아 차세대 전동화 패스트백 세단 · 81.4kWh 롱레인지 배터리 & 1회 충전 533km 주행 & E-GMP 초급속 충전',
  image: EV4_IMAGE_PATH,
  logo: KIA_LOGO_PATH,
  specs: {
    power: '204 PS',
    powerSub: '전륜 싱글 모터 최고출력 (EV)',
    fuelEco: '5.8 km/kWh',
    fuelEcoSub: '1회 충전 최대 533km (롱레인지 기준)',
    torque: '28.9 kgf·m',
    torqueSub: '즉각적인 전기 모터 토크 & E-GMP 400V',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: 'i-Pedal 3.0 스마트 회생 제동 시스템',
    engineType: '81.4 kWh NCM 고전압 배터리 + 영구자석 모터 (순수 전기차)',
    displacement: '0 cc (순수 전기 무공해 세단)',
    drivetrain: '전륜구동 (FF Electric)',
    dimension: '4,730 x 1,860 x 1,480 mm',
    curbWeight: '1,825 kg',
  },
  trims: [
    {
      name: '에어 (Air 스탠다드 / 롱레인지)',
      sub: '스타맵 시그니처 LED 라이팅 & 30인치 파노라믹 와이드 디스플레이 & 고속도로 주행 보조 2(HDA 2)',
      features: ['오퍼짓 유나이티드 패스트백 루프', '파노라믹 와이드 디스플레이', 'i-Pedal 3.0 회생제동 패들', '실내·외 V2L 커넥터'],
    },
    {
      name: '어스 (Earth 인기 대표)',
      sub: '릴렉션 컴포트 시트 & 하만카돈 프리미엄 사운드 & 서라운드 뷰 모니터 & 헤드업 디스플레이(HUD)',
      features: ['1열 릴렉션 컴포트 통풍 시트', '하만카돈 8스피커 프리미엄 오디오', '12인치 헤드업 디스플레이(HUD)', '원격 스마트 주차 보조 2'],
    },
    {
      name: 'GT-line (최상위 스포츠 EV)',
      sub: '전용 날개형 스포츠 범퍼 & 19인치 머신드 페이스 휠 & 전용 3스포크 스티어링 휠 & 액티브 사운드 디자인(e-ASD)',
      features: ['GT-line 전용 스포티 바디킷', '19인치 다이아몬드 컷팅 에어로 휠', '전용 스웨이드 투톤 인테리어', 'e-ASD 전동화 가상 사운드'],
    },
  ],
  colors: [
    { name: '모닝 헤이즈 매트 (대표)', hex: '#b7c4ba', code: 'MHM' },
    { name: '스노우 화이트 펄', hex: '#f8fafc', code: 'SWP' },
    { name: '오로라 블랙 펄', hex: '#0f172a', code: 'ABP' },
    { name: '셰일 그레이', hex: '#64748b', code: 'E4G' },
    { name: '요트 블루', hex: '#1d4ed8', code: 'DU3' },
  ],
};

const PV5_CONFIG: CarDataConfig = {
  brand: '기아',
  model: '기아 PV5',
  tagline: '기아 차세대 전동화 PBV 모빌리티 · E-GMP.S 플랫 플로어 & 71.2kWh 배터리 1회 충전 377km · 카고/패신저 다목적 밴',
  image: PV5_IMAGE_PATH,
  logo: KIA_LOGO_PATH,
  specs: {
    power: '122 ~ 163 PS',
    powerSub: '전륜 싱글 모터 (스탠다드 89.4kW / 롱레인지 120kW EV)',
    fuelEco: '4.8 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 377 km (71.2kWh 롱레인지 기준)',
    torque: '25.5 kgf·m',
    torqueSub: '도심 물류·패밀리 이동에 최적화된 즉각 전기 토크',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: 'E-GMP.S PBV 스케이트보드 플랫폼 & i-Pedal 3.0',
    engineType: '71.2 kWh / 51.5 kWh 고전압 배터리 (순수 전기 PBV)',
    displacement: '0 cc (100% 순수 전기 무공해 PBV)',
    drivetrain: '전륜구동 (FF Electric PBV)',
    dimension: '4,695 x 1,895 x 1,905 mm (저상 플랫 플로어 399mm)',
    curbWeight: '2,055 kg',
  },
  trims: [
    {
      name: '카고 스탠다드 3도어 (51.5kWh · 비즈니스 물류)',
      sub: '최대 적재용적 4,420L 플랫 플로어 & 저상 스텝고 399mm & 12.9인치 안드로이드 오토모티브 PBV 전용 OS',
      features: ['⚡ 100% 순수 전기 PBV 밴', '초저상 399mm 적재·승하차 스텝', '대용량 실내·외 V2L 전원 공급', '어라운드 뷰 & 측방 충돌방지 보조'],
    },
    {
      name: '패신저 5인승 롱레인지 (71.2kWh · 패밀리·캠핑 인기)',
      sub: '1회 충전 377km & 2열 다이브인 폴딩 평탄화 · 전동 양측 슬라이딩 도어 & 애드기어(AddGear) 모듈 액세서리',
      features: ['⚡ 377km 롱레인지 배터리', '양측 전동 와이드 슬라이딩 도어', '애드기어(AddGear) 모듈형 수납', '고속도로 주행 보조 & 스마트 크루즈'],
    },
    {
      name: '카고 롱 / 하이루프 V2L 풀옵션 (71.2kWh · 워크스루)',
      sub: '워크스루 실내 이동 동선 & 최고 실내 높이 하이루프 & 350kW급 30분 급속충전 · 업무용 이동 오피스·캠퍼 패키지',
      features: ['하이루프 워크스루 캐빈 구조', '실내 220V V2L 멀티 아울렛', '빌트인 캠 2 & 디지털 키 2', '원격 스마트 주차 보조 & OTA'],
    },
  ],
  colors: [
    { name: '클리어 화이트 (대표 투톤)', hex: '#f8fafc', code: 'UD' },
    { name: '프로스티 블루', hex: '#94b8c8', code: 'FRB' },
    { name: '소프트 민트', hex: '#a7c4b5', code: 'SM' },
    { name: '스틸 그레이', hex: '#64748b', code: 'KLG' },
    { name: '오로라 블랙 펄', hex: '#0f172a', code: 'ABP' },
  ],
};

const SONATA_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 쏘나타',
  tagline: '대한민국 대표 중형 비즈니스 세단 · 쏘나타 디 엣지 · 심리스 호라이즌 램프 & 1.6 터보/2.0 가솔린 파노라믹 디스플레이',
  image: SONATA_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '160 ~ 180 PS',
    powerSub: '@ 5,500 rpm (스마트스트림 G2.0 / T-GDi 1.6)',
    fuelEco: '13.5 km/L',
    fuelEcoSub: '1.6 가솔린 터보 복합 연비 기준 (17인치 휠)',
    torque: '27.0 kgf·m',
    torqueSub: '@ 1,500~4,500 rpm 폭넓은 중형 세단 가속 토크',
    transmission: '8단 / 6단 자동변속기',
    transmissionSub: '전자식 변속 칼럼(SBW) & 드라이브 모드 셀렉트',
    engineType: '직렬 4기통 스마트스트림 G2.0 / 1.6 가솔린 터보',
    displacement: '1,999 cc / 1,598 cc',
    drivetrain: '전륜구동 (FF)',
    dimension: '4,910 x 1,860 x 1,445 mm',
    curbWeight: '1,465 kg',
  },
  trims: [
    {
      name: '프리미엄 (Premium 실속형)',
      sub: '심리스 호라이즌 LED 램프 & 12.3인치 ccNC 디스플레이 오디오 & 전방 충돌방지 보조 기본 탑재',
      features: ['심리스 호라이즌 주간주행등', '전자식 변속 칼럼(SBW)', '듀얼 풀오토 에어컨 & 통풍시트', '스마트 크루즈 컨트롤'],
    },
    {
      name: '익스클루시브 (Exclusive 인기 대표)',
      sub: '파노라믹 커브드 12.3인치 듀얼 디스플레이 & 디지털 키 2 & 서라운드 뷰 모니터 & 후측방 모니터',
      features: ['파노라믹 커브드 디스플레이', '서라운드 뷰 & 후측방 모니터', '스마트 파워 트렁크', '고속도로 주행 보조 (HDA)'],
    },
    {
      name: '인스퍼레이션 (Inspiration 최상위)',
      sub: '천연 나파가죽 시트 & BOSE 프리미엄 12스피커 사운드 & 헤드업 디스플레이(HUD) & N라인 감성 디테일',
      features: ['나파가죽 퀼팅 시트 & 전동 2열 커튼', 'BOSE 12스피커 프리미엄 오디오', '빌트인 캠 2 & 지문 인증 시스템', '18인치/19인치 알로이 휠'],
    },
  ],
  colors: [
    { name: '에어로 실버 매트 (대표)', hex: '#b8bcc2', code: 'S9M' },
    { name: '세레니티 화이트 펄', hex: '#f8fafc', code: 'W6H' },
    { name: '녹턴 그레이 메탈릭', hex: '#475569', code: 'T2G' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '트랜스미션 블루 펄', hex: '#1e3a8a', code: 'NY9' },
  ],
};

const GRANDEUR_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 그랜저',
  tagline: '대한민국 대표 플래그십 준대형 세단 · 디 올 뉴 그랜저(GN7) · 심리스 호라이즌 램프 & 프리뷰 전자제어 서스펜션',
  image: GRANDEUR_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '198 ~ 300 PS',
    powerSub: '스마트스트림 G2.5 (198PS) / V6 3.5 GDi (300PS)',
    fuelEco: '11.7 km/L',
    fuelEcoSub: '스마트스트림 G2.5 복합 공인 연비 기준 (18인치 휠)',
    torque: '25.3 ~ 36.6 kgf·m',
    torqueSub: '중후하고 여유로운 플래그십 준대형 세단 가속 토크',
    transmission: '8단 자동변속기',
    transmissionSub: '전자식 변속 칼럼 & 프리뷰 전자제어 서스펜션(ECS)',
    engineType: '직렬 4기통 G2.5 / V6 3.5 GDi 가솔린',
    displacement: '2,497 cc / 3,470 cc',
    drivetrain: '전륜구동 (FF) / HTRAC 전자식 AWD',
    dimension: '5,035 x 1,880 x 1,460 mm',
    curbWeight: '1,620 ~ 1,735 kg',
  },
  trims: [
    {
      name: '프리미엄 (Premium 스탠다드)',
      sub: '심리스 호라이즌 LED 램프 & 프레임리스 도어 & 12.3인치 ccNC 내비게이션 기본 탑재',
      features: ['심리스 호라이즌 주간주행등', '프레임리스 도어 & 오토 플러시 핸들', '1열 통풍·열선 천연가죽 시트', '고속도로 주행 보조 (HDA)'],
    },
    {
      name: '익스클루시브 (Exclusive 인기 대표)',
      sub: '프리뷰 전자제어 서스펜션 & 서라운드 뷰 & 스마트폰 무선 충전 & 지문 인증 시스템',
      features: ['프리뷰 전자제어 서스펜션', '서라운드 뷰 & 후측방 모니터', '뒷좌석 전동 리클라이닝 & 커튼', '실내 지문 인증 시스템'],
    },
    {
      name: '캘리그래피 (Calligraphy 플래그십)',
      sub: '나파가죽 퀼팅 시트 & BOSE 14스피커 프리미엄 사운드 & 20인치 캘리그래피 휠 & AR HUD',
      features: ['👑 캘리그래피 전용 디자인', 'BOSE 14스피커 & 액티브 로드 노이즈 컨트롤', '20인치 캘리그래피 알로이 휠', 'HTRAC V6 3.5 AWD 선택 지원'],
    },
  ],
  colors: [
    { name: '밤비노 버건디 메탈릭 (대표)', hex: '#581c28', code: 'N9M' },
    { name: '세레니티 화이트 펄', hex: '#f8fafc', code: 'W6H' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '녹턴 그레이 메탈릭', hex: '#475569', code: 'T2G' },
    { name: '유기 브론즈 메탈릭', hex: '#78716c', code: 'YBM' },
  ],
};

const TUCSON_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 투싼',
  tagline: '현대자동차 차세대 글로벌 준중형 SUV · 심리스 호라이즌 LED & 스마트스트림 1.6 T-GDi + HTRAC 전자식 사륜구동',
  image: TUCSON_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '180 PS',
    powerSub: '@ 5,500 rpm (스마트스트림 가솔린 1.6 터보)',
    fuelEco: '12.5 km/L',
    fuelEcoSub: '1.6 T-GDi 복합 공인연비 (2WD 18인치 휠 기준)',
    torque: '27.0 kgf·m',
    torqueSub: '@ 1,500 ~ 4,500 rpm 저중속 SUV 가속 토크',
    transmission: '7단 DCT (듀얼 클러치)',
    transmissionSub: '전자식 변속 칼럼(SBW) & 터레인 모드 셀렉트',
    engineType: '직렬 4기통 스마트스트림 1.6 T-GDi 가솔린 터보',
    displacement: '1,598 cc',
    drivetrain: '전륜구동 (FF) / HTRAC 전자식 4륜구동',
    dimension: '4,650 x 1,865 x 1,665 mm',
    curbWeight: '1,545 kg',
  },
  trims: [
    {
      name: '모던 (Modern 실속 대표)',
      sub: '심리스 호라이즌 주간주행등 · 12.3인치 파노라믹 커브드 디스플레이 & 전방 충돌방지 보조',
      features: ['심리스 호라이즌 LED 램프', '12.3인치 파노라믹 디스플레이', '전자식 변속 칼럼(SBW)', '스마트 파워 테일게이트'],
    },
    {
      name: '인스퍼레이션 (Inspiration 프리미엄)',
      sub: '천연 가죽 시트 · 헤드업 디스플레이(HUD) & BOSE 프리미엄 사운드 & 서라운드 뷰 모니터',
      features: ['윈드실드 헤드업 디스플레이', 'BOSE 8스피커 프리미엄 오디오', '서라운드 뷰 & 후측방 모니터', '빌트인 캠 2 & 디지털 키 2'],
    },
    {
      name: 'N Line / HTRAC 4WD 풀옵션',
      sub: 'HTRAC 사륜구동 & 터레인 험로 모드(스노우/머드/샌드) · 19인치 전용 알로이 휠 & 프리뷰 전자제어 서스펜션',
      features: ['HTRAC 전자식 4륜구동', '험로 주행 터레인 모드', '19인치 에어로 블록 알로이 휠', '고속도로 주행 보조 2 (HDA 2)'],
    },
  ],
  colors: [
    { name: '캐시미어 브론즈 매트 (대표)', hex: '#7c7267', code: 'CB9' },
    { name: '아마존 그레이 메탈릭', hex: '#64748b', code: 'A5G' },
    { name: '크리미 화이트 펄', hex: '#f8fafc', code: 'TW3' },
    { name: '어비스 블랙 펄', hex: '#09090b', code: 'A2B' },
    { name: '오션 인디고 펄', hex: '#1e3a8a', code: 'N7P' },
  ],
};

const SANTAFE_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 싼타페',
  tagline: '도심과 아웃도어를 아우르는 정통 중형 패밀리 SUV · 디 올 뉴 싼타페(MX5) · H-시그니처 램프 & 테라스 스타일 테일게이트',
  image: SANTAFE_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '281 PS',
    powerSub: '@ 5,800 rpm (스마트스트림 가솔린 2.5 터보)',
    fuelEco: '11.0 km/L',
    fuelEcoSub: '2.5 T-GDi 복합 공인연비 (2WD 18인치 휠 기준)',
    torque: '43.0 kgf·m',
    torqueSub: '@ 1,700 ~ 4,000 rpm 여유로운 중형 SUV 토크',
    transmission: '습식 8단 DCT',
    transmissionSub: '전자식 변속 칼럼(SBW) & 터레인 주행 모드',
    engineType: '직렬 4기통 스마트스트림 2.5 T-GDi 가솔린 터보',
    displacement: '2,497 cc',
    drivetrain: '전륜구동 (FF) / HTRAC 전자식 AWD',
    dimension: '4,830 x 1,900 x 1,720 mm',
    curbWeight: '1,825 kg',
  },
  trims: [
    {
      name: '익스클루시브 (Exclusive 스탠다드)',
      sub: 'H-라이트 LED 헤드램프 · 파노라믹 커브드 디스플레이 & 양방향 멀티 콘솔 기본 적용',
      features: ['H-시그니처 LED 램프', '12.3인치 파노라믹 커브드 디스플레이', '양방향 멀티 콘솔 & 파워 테일게이트', '고속도로 주행 보조 (HDA)'],
    },
    {
      name: '프레스티지 (Prestige 인기 대표)',
      sub: '천연가죽 시트 · 듀얼 스마트폰 무선충전 & 전방 충돌방지 보조 2 & 서라운드 뷰 모니터',
      features: ['천연가죽 시트 & UV-C 살균 멀티 트레이', '듀얼 스마트폰 무선 충전 시스템', '서라운드 뷰 & 후측방 모니터', '빌트인 캠 2 & 디지털 키 2'],
    },
    {
      name: '캘리그래피 (Calligraphy 플래그십 SUV)',
      sub: '나파가죽 릴렉션 컴포트 시트 · BOSE 12스피커 & 21인치 캘리그래피 휠 & HTRAC 사륜구동',
      features: ['👑 캘리그래피 전용 블랙 익스테리어', '1열 릴렉션 컴포트 시트 & HUD', 'BOSE 12스피커 프리미엄 사운드', 'HTRAC AWD & 터레인 험로 모드'],
    },
  ],
  colors: [
    { name: '테라코타 오렌지 (대표)', hex: '#9c5b43', code: 'Z9T' },
    { name: '크리미 화이트 펄', hex: '#f8fafc', code: 'TW3' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '얼씨 브라스 메탈릭 매트', hex: '#7c7267', code: 'YBM' },
    { name: '오카도 그린 펄', hex: '#2d3e35', code: 'R8G' },
  ],
};

const PALISADE_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 팰리세이드',
  tagline: '대한민국 대표 플래그십 대형 패밀리 SUV · 디 올 뉴 팰리세이드(LX3) · 2.5 터보 하이브리드(334PS) & 가솔린 · 7/9인승',
  image: PALISADE_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '281 ~ 334 PS',
    powerSub: '2.5 터보 가솔린 281 PS / 2.5 터보 하이브리드 시스템 합산 334 PS',
    fuelEco: '14.1 km/L',
    fuelEcoSub: '2.5 터보 하이브리드 복합 14.1 km/L (2.5 가솔린 터보 9.7 km/L)',
    torque: '43.0 ~ 46.9 kgf·m',
    torqueSub: '저회전부터 뿜어져 나오는 여유로운 대형 SUV 토크',
    transmission: '8단 자동변속기 / 하이브리드 6단 자동',
    transmissionSub: '칼럼식 전자 변속 레버 & HTRAC·프리뷰 전자제어 서스펜션',
    engineType: '2.5 T-GDi 가솔린 터보 / 2.5 T-GDi 차세대 하이브리드',
    displacement: '2,497 cc',
    drivetrain: '전륜구동 (2WD) / HTRAC 전자식 사륜구동 (AWD)',
    dimension: '5,060 x 1,980 x 1,805 mm (7인승·9인승 풀사이즈 대형 SUV)',
    curbWeight: '2,045 kg',
  },
  trims: [
    {
      name: '익스클루시브 (2.5 터보 가솔린 · 9인승/7인승)',
      sub: '수직형 픽셀 주간주행등 · 파노라믹 커브드 디스플레이 & 고속도로 주행보조(HDA) · 1열 센터 콘솔 전환형 9인승 시트',
      features: ['281 PS 2.5 터보 가솔린 (9.7 km/L)', '수직형 5단 픽셀 시그니처 LED', '12.3인치 파노라믹 커브드 디스플레이', '스마트 파워 테일게이트 & 디지털 키 2'],
    },
    {
      name: '프레스티지 (2.5 터보 하이브리드 인기 대표)',
      sub: '334마력 차세대 2.5 터보 하이브리드(14.1km/L) · 스테이 모드(V2L 실내 전력 공급) & 천연가죽 2열 독립 캡틴 시트',
      features: ['334 PS 2.5 터보 하이브리드 (14.1 km/L)', '하이브리드 전용 스테이 모드 & 실내 V2L', '1열 에르고 모션 시트 & 2열 통풍', '서라운드 뷰 & 원격 스마트 주차 보조'],
    },
    {
      name: '캘리그래피 (2.5 터보 하이브리드 HTRAC 최상위)',
      sub: '프리뷰 전자제어 서스펜션 · BOSE 14스피커 & 나파가죽 2열 릴렉션 시트 & 전용 21인치 알로이 휠 · 어쿠스틱 차음 글래스',
      features: ['👑 캘리그래피 전용 라디에이터 그릴 & 21인치 휠', '프리뷰 전자제어 서스펜션 (ECS)', 'BOSE 14스피커 & HUD 헤드업 디스플레이', 'HTRAC 전자식 4WD & 험로 주행 모드'],
    },
  ],
  colors: [
    { name: '로버스트 에메랄드 펄 (대표)', hex: '#1e3a34', code: 'R5E' },
    { name: '크리미 화이트 펄', hex: '#f8fafc', code: 'TW3' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '클레시 블루 펄', hex: '#1e3a5f', code: 'B2L' },
    { name: '갤럭시 마룬 펄', hex: '#4a2328', code: 'M2Y' },
  ],
};

const STARIA_ICE_SPECS: CarDataConfig['specs'] = {
  power: '177 ~ 240 PS',
  powerSub: '2.2 VGT 디젤 177 PS / 스마트스트림 3.5 LPi V6 240 PS',
  fuelEco: '10.8 km/L',
  fuelEcoSub: '2.2 디젤 10.8 km/L (3.5 LPi 복합 6.5~7.0 km/L · 주유소/LPG)',
  torque: '32.0 ~ 44.0 kgf·m',
  torqueSub: '실용 구간 넉넉한 견인력과 다인승 셔틀 주행 안정성',
  transmission: '8단 자동변속기',
  transmissionSub: '전자식 변속 버튼 (SBW) & 패들 시프트 (라운지)',
  engineType: '2.2 디젤 터보 / V6 3.5 LPi (일반 내연기관)',
  displacement: '2,199 ~ 3,470 cc',
  drivetrain: '전륜구동 (2WD) / HTRAC 전자식 사륜구동 (AWD)',
  dimension: '5,255 x 1,995 x 1,990 mm (7/9/11인승 플래그십 MPV)',
  curbWeight: '2,235 kg',
};

const STARIA_HEV_SPECS: CarDataConfig['specs'] = {
  power: '245 PS',
  powerSub: '스마트스트림 1.6 터보 하이브리드 (엔진 180PS + 전기모터 합산 245PS)',
  fuelEco: '13.0 km/L',
  fuelEcoSub: '복합 13.0 km/L · 정체 구간 저속 전기모터 정숙 주행 (주유소 이용)',
  torque: '37.4 kgf·m',
  torqueSub: '전기모터 어시스트 기반 부드러운 도심 가속 & 정숙성',
  transmission: '하이브리드 전용 6단 자동변속기',
  transmissionSub: '정체구간 특화 모드 & 회생제동 스마트 컨트롤',
  engineType: '1.6 T-GDi 가솔린 터보 하이브리드 (HEV)',
  displacement: '1,598 cc + 구동모터',
  drivetrain: '전륜구동 (2WD)',
  dimension: '5,255 x 1,995 x 1,990 mm (7/9/11인승 친환경 하이브리드 MPV)',
  curbWeight: '2,220 kg',
};

const STARIA_EV_SPECS: CarDataConfig['specs'] = {
  power: '218 PS (160 kW)',
  powerSub: '800V 고전압 아키텍처 기반 고출력 전륜 전기 모터 (더 뉴 스타리아 EV)',
  fuelEco: '4.7 km/kWh',
  fuelEcoSub: '84.0 kWh NCM 배터리 · 1회 충전 약 400 km (초고속 충전 20분대)',
  torque: '35.7 kgf·m',
  torqueSub: '무소음·무진동 즉각 토크 & 실내외 V2L 전원 공급',
  transmission: '전기차 1단 감속기',
  transmissionSub: 'i-PEDAL 원페달 주행 & 스티어링 휠 회생제동 패들',
  engineType: '800V 4세대 NCM 순수 전기 모터 (EV)',
  displacement: '0 cc (배출가스 제로 순수 전기)',
  drivetrain: '전륜구동 싱글 모터 (2WD)',
  dimension: '5,255 x 1,995 x 1,990 mm (미래형 우주선 디자인 전기 MPV)',
  curbWeight: '2,390 kg',
};

const STARIA_ICE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '모던 3.5 LPi / 2.2 디젤 (일반 내연 · 9/11인승)',
    sub: '2.2 디젤(10.8 km/L) 또는 3.5 LPi(240PS) 선택 · 10.25인치 클러스터 · 전방 충돌방지 보조 & 스마트 파워 슬라이딩 도어',
    features: ['2.2 디젤 / 3.5 LPi 일반 내연기관', '원터치 릴렉스 2열 & 풀 플랫 시트', '파노라믹 인사이드 윈도우', '스마트 파워 슬라이딩 도어'],
  },
  {
    name: '라운지 프레스티지 (2.2 디젤 9인승/7인승 · 인기)',
    sub: '풀 LED 프로젝션 헤드램프 · 64색 앰비언트 무드램프 · 프리미엄 릴렉션 시트 & BOSE 12스피커 프리미엄 사운드',
    features: ['✨ 라운지 전용 파라메트릭 메쉬 그릴', '1열·2열 통풍/열선 & 프리미엄 릴렉션 시트', '서라운드 뷰 & 후측방 모니터', 'BOSE 12스피커 & 빌트인 캠 2'],
  },
  {
    name: '라운지 인스퍼레이션 HTRAC AWD (최상위 7인승)',
    sub: '천연 나파가죽 2열 독립 리무진 시트 · 듀얼 선루프 · 3존 독립 풀오토 에어컨 & HTRAC 사륜구동',
    features: ['👑 나파가죽 2열 프리미엄 릴렉션 시트', 'HTRAC 전자식 사륜구동 (AWD)', '듀얼 와이드 틸팅/슬라이딩 선루프', '후석 승객 뷰 & 대화 모드'],
  },
];

const STARIA_HEV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '투어러 모던 1.6 터보 하이브리드 (9/11인승)',
    sub: '245PS 1.6 터보 하이브리드(13.0km/L) · 저소음 전기 주행 · 정체구간 특화 모드 & 12.3인치 내비게이션',
    features: ['1.6 터보 하이브리드 245PS (13.0 km/L)', '정체구간 특화 주행 & 회생제동', '전방/후측방 안전 & HDA 고속도로 보조', '스마트 파워 슬라이딩 도어'],
  },
  {
    name: '라운지 1.6 터보 하이브리드 프레스티지 (인기 대표)',
    sub: '하이브리드 정숙성과 2열 프리미엄 릴렉션 시트의 조화 · BOSE 사운드 & 64색 앰비언트 라이트',
    features: ['🌿 1.6T 하이브리드 라운지 대표 트림', '2열 원터치 프리미엄 릴렉션 시트', '차세대 ccNC 인포테인먼트 & 무선 폰프로젝션', '전좌석 어쿠스틱 차음 글래스'],
  },
  {
    name: '라운지 1.6 터보 하이브리드 인스퍼레이션 (7인승)',
    sub: '리무진급 나파가죽 캡틴 체어 · 듀얼 선루프 · 원격 스마트 주차보조 & 후석 음성인식 풀옵션',
    features: ['👑 플래그십 하이브리드 의전 패키지', '나파가죽 2열 릴렉션 & 워크인 디바이스', '서라운드 뷰 + 원격 스마트 주차보조', 'BOSE 12스피커 & 디지털 키 2'],
  },
];

const STARIA_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '더 뉴 스타리아 EV 스탠다드 (9인승 · 800V 순수 전기)',
    sub: '84.0 kWh 배터리 & 800V 초고속 충전(10→80% 약 20분) · 차세대 ccNC EV 전용 UI & 히트펌프 기본',
    features: ['⚡ 800V 초고속 순수 전기 (4.7 km/kWh)', '84.0 kWh 4세대 NCM 배터리 (~400 km)', '실내/실외 V2L 캠핑·비즈니스 전력 공급', '히트펌프 & 배터리 컨디셔닝'],
  },
  {
    name: '더 뉴 스타리아 EV 라운지 프레스티지 (인기 대표)',
    sub: '일체형 수평 심리스 호라이즌 EV 램프 & 에어로 다이내믹 휠 · 2열 프리미엄 릴렉션 시트 & BOSE 사운드',
    features: ['⚡ 심리스 호라이즌 EV 전용 프론트 디자인', '2열 릴렉션 시트 & 전동 파워 도어', 'i-PEDAL 원페달 주행 & 액티브 사운드 디자인', 'ccNC 무선 OTA & 빌트인 캠 2 Plus'],
  },
  {
    name: '더 뉴 스타리아 EV 라운지 인스퍼레이션 (7인승 풀옵션)',
    sub: '최상위 무소음 전기 의전 미니밴 · 나파가죽 리무진 캡틴 시트 · 듀얼 선루프 & HDA 2 자율주행 보조',
    features: ['👑 800V 순수 전기 플래그십 7인승', '나파가죽 릴렉션 캡틴 체어 & 64색 무드', 'HDA 2 차선변경 보조 & 서라운드 뷰', '대용량 3.6kW V2L 멀티탭 파워 아울렛'],
  },
];

const STARIA_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 스타리아',
  tagline: '미래형 인사이드 아웃 다목적 MPV · 현대 스타리아 (일반 디젤·LPi / 1.6 터보 하이브리드 / 800V 순수 전기 EV 선택)',
  image: STARIA_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: STARIA_ICE_SPECS,
  trims: STARIA_ICE_TRIMS,
  colors: [
    { name: '쉬머링 실버 메탈릭 (대표)', hex: '#cbd5e1', code: 'R2T' },
    { name: '크리미 화이트', hex: '#f8fafc', code: 'TW3' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '그래파이트 그레이 메탈릭', hex: '#475569', code: 'ABT' },
    { name: '다이나믹 블루', hex: '#1e3a8a', code: 'S4U' },
  ],
};

const CASPER_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 캐스퍼',
  tagline: '대한민국 대표 엔트리 경형 SUV · 더 뉴 캐스퍼 (1.0 가솔린 & 1.0 터보 액티브 · 풀 플랫 차박 캠핑 패키지)',
  image: CASPER_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '76 ~ 100 PS',
    powerSub: '스마트스트림 G1.0 자연흡기 76 PS / 카파 1.0 T-GDi 터보 100 PS',
    fuelEco: '14.3 km/L',
    fuelEcoSub: '스마트스트림 G1.0 복합 14.3 km/L (1.0 터보 12.8 km/L · 주유소 이용)',
    torque: '9.7 ~ 17.5 kgf·m',
    torqueSub: '도심 민첩성과 1.0 터보의 경쾌한 가속 성능',
    transmission: '4단 자동변속기',
    transmissionSub: '2WD 험로 주행 모드 (스노우·샌드·머드 트랙션 제어)',
    engineType: '스마트스트림 가솔린 1.0 / 카파 1.0 터보 (가솔린)',
    displacement: '998 cc',
    drivetrain: '전륜구동 (2WD)',
    dimension: '3,595 x 1,595 x 1,575 mm (경형 SUV · 취등록세·고속도로 통행료 경차 혜택)',
    curbWeight: '985 kg',
  },
  trims: [
    {
      name: '스마트 (1.0 가솔린 기본형)',
      sub: '전방 충돌방지 보조 · 차로 이탈방지 보조 & 7에어백(1열 센터 사이드 포함) · LED 주간주행등',
      features: ['스마트스트림 G1.0 (14.3 km/L)', '경차 세제·통행료·공영주차장 50% 혜택', '전방 충돌방지 보조 & 7에어백', '크루즈 컨트롤 & 오토라이트'],
    },
    {
      name: '디 에센셜 (1.0 가솔린 · 인기 대표)',
      sub: '프로젝션 Full LED 헤드램프 · 10.25인치 내비게이션 & 블루링크 · 운전석 통풍시트 & 전자식 파킹브레이크',
      features: ['✨ 프로젝션 Full LED 헤드램프', '10.25인치 내비게이션 & 8인치/풀오토 에어컨', '1열 열선·운전석 통풍시트', '스마트키 원격시동 & 버튼시동'],
    },
    {
      name: '인스퍼레이션 (1.0 터보 액티브 선택 가능)',
      sub: '100마력 1.0 터보 엔진 선택 가능 · 전좌석 풀 폴딩(풀 플랫) 차박 시트 · 스마트 크루즈 컨트롤 & 17인치 알로이 휠',
      features: ['🏕️ 1·2열 풀 폴딩 차박/캠핑 시트', '카파 1.0 터보 100PS 선택 가능', '내비 기반 스마트 크루즈 컨트롤 (NSCC)', '2WD 험로 주행 모드 & 하이패스'],
    },
  ],
  colors: [
    { name: '톰보이 카키 (대표)', hex: '#5a6345', code: 'TKS' },
    { name: '아틀라스 화이트', hex: '#f8fafc', code: 'SAW' },
    { name: '어비스 블랙 펄', hex: '#0f172a', code: 'A2B' },
    { name: '비자림 카키 매트', hex: '#4b533e', code: 'T2K' },
    { name: '시엔나 오렌지 메탈릭', hex: '#c2593f', code: 'SOY' },
  ],
};

const SONATA_TAXI_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 쏘나타 택시',
  isTaxi: true,
  tagline: '대한민국·발해제국 표준 영업용 중형 택시 · 스마트스트림 LPG 2.0 LPi & 빈차 TAXI 루프캡 + 택시 전용 내구 강화 패키지',
  image: SONATA_TAXI_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '146 PS',
    powerSub: '@ 6,000 rpm (스마트스트림 LPG L2.0)',
    fuelEco: '9.5 km/L',
    fuelEcoSub: '도넛형 LPG 70L 봄베 · 영업용 복합 연비',
    torque: '19.5 kgf·m',
    torqueSub: '@ 4,200 rpm 장거리 택시 내구 세팅',
    transmission: '택시 전용 6단 자동',
    transmissionSub: '초고내구 택시 특화 변속기 · 칼럼식 SBW',
    engineType: '직렬 4기통 스마트스트림 LPG 2.0 LPi',
    displacement: '1,999 cc (LPG 영업용)',
    drivetrain: '전륜구동 (FF)',
    dimension: '4,910 x 1,860 x 1,445 mm (2열 레그룸 95mm 확대)',
    curbWeight: '1,490 kg',
  },
  trims: [
    {
      name: '비즈니스 (개인·법인 택시 표준)',
      sub: '빈차 TAXI 슈퍼캡 루프등 · 택시 전용 방오 인조가죽 시트 · 미터기/카드결제 단말기 순정 배선 내장',
      features: ['빈차 TAXI LED 루프캡', '택시 전용 방오 인조가죽', '12.3인치 택시 단말기 마운트', 'LPG 도넛 탱크(트렁크 적재 극대화)'],
    },
    {
      name: 'VIP 모범 에디션 (고양특례시 프리미엄)',
      sub: '2열 독립 에어벤트 & USB-C 급속 충전 · 1열 통풍/열선 시트 · 서라운드 뷰 모니터 & ADAS 풀 패키지',
      features: ['2열 VIP 레그룸 & 급속충전', '서라운드 뷰 모니터 (360°)', '전방·측후방 충돌방지 보조', '스마트 크루즈 컨트롤'],
    },
  ],
  colors: [
    { name: '아이스 화이트 (표준 택시)', hex: '#f8fafc', code: 'WH' },
    { name: '에어로 실버 (고양 일반택시)', hex: '#cbd5e1', code: 'AS' },
    { name: '어비스 블랙 (모범·VIP 택시)', hex: '#0f172a', code: 'A2B' },
  ],
};

const UNIVERSE_CONFIG: CarDataConfig = {
  brand: '현대',
  model: '현대 유니버스',
  isIntercityBus: true,
  tagline: '대한민국·발해제국 광역 시외직통 플래그십 리무진 버스 · 12.7L 440PS D6CC 디젤 & 발해(고양)↔수도권·충청·강원 9대 권역 6정류장 직통 운행',
  image: UNIVERSE_IMAGE_PATH,
  logo: HYUNDAI_LOGO_PATH,
  specs: {
    power: '440 PS',
    powerSub: '@ 1,800 rpm (D6CC 12.7L 유로6 디젤)',
    fuelEco: '4.5 km/L',
    fuelEcoSub: '대용량 400L 시외장거리 연료탱크 · 리타더 브레이크',
    torque: '214 kgf·m',
    torqueSub: '@ 1,100 rpm 초강력 저속 고토크 고속주행 세팅',
    transmission: 'ZF 12단 AMT / 6단 AT',
    transmissionSub: '전동식 자동변속 & 4단계 인타더 보조제동',
    engineType: '직렬 6기통 12.7L D6CC 파워텍 디젤',
    displacement: '12,742 cc (대형 시외직통)',
    drivetrain: '후륜구동 (RR 대형 코치 섀시)',
    dimension: '12,000 x 2,495 x 3,495 mm (전장 12m 풀사이즈)',
    curbWeight: '13,200 kg',
  },
  trims: [
    {
      name: '프라임 우등 28인승 (시외직통 표준)',
      sub: '2+1 독립 28석 우등 리클라이닝 시트 · 전 좌석 USB 고속충전 · LED 전광판 행선지 표시기 · 대용량 화물칸',
      features: ['28석 프리미엄 우등 시트', '외부 LED 행선지 안내판', '스마트 크루즈 & 긴급제동', '리타더 보조 브레이크'],
    },
    {
      name: '노블 EX 21인승 (황실·VIP 프리미엄)',
      sub: '1+1+1 항공기 일등석급 21석 독립 시트 · 전동 레그레스트 · 개인 프라이버시 커튼 · Wi-Fi & 11인치 모니터',
      features: ['21석 일등석급 독립 시트', '개인 프라이버시 커튼', '장거리 에어 서스펜션', '승객석 Wi-Fi & 무선충전'],
    },
  ],
  colors: [
    { name: '발해 로열 마젠타 투톤 (대표)', hex: '#db2777', code: 'BM2' },
    { name: '제국 펄 화이트', hex: '#f8fafc', code: 'PW' },
    { name: '플래티넘 메탈 실버', hex: '#94a3b8', code: 'PS' },
    { name: '노블 미드나잇 블랙', hex: '#0f172a', code: 'NB' },
  ],
};

const BYD_DOLPHIN_CONFIG: CarDataConfig = {
  brand: 'BYD',
  model: 'BYD 돌핀',
  tagline: 'BYD e-플랫폼 3.0 & 초안전 LFP 블레이드 배터리 순수 전기 콤팩트 해치백 · 1회 충전 최대 427km & 회전형 12.8인치 디스플레이',
  image: BYD_DOLPHIN_IMAGE_PATH,
  logo: BYD_LOGO_PATH,
  specs: {
    power: '177 ~ 204 PS',
    powerSub: '영구자석 동기 모터 (전륜 싱글 모터 EV)',
    fuelEco: '5.6 km/kWh',
    fuelEcoSub: '60.4kWh 블레이드 배터리 (1회 충전 427km)',
    torque: '31.6 kgf·m',
    torqueSub: '0→100km/h 7.0초 즉각적인 도심형 EV 토크',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: '지능형 회생제동 & 원페달 드라이빙',
    engineType: '60.4 kWh BYD 블레이드 LFP 배터리 + 8-in-1 전기 파워트레인',
    displacement: '0 cc (순수 전기 무공해 해치백)',
    drivetrain: '전륜구동 (FF Electric)',
    dimension: '4,290 x 1,770 x 1,570 mm',
    curbWeight: '1,658 kg',
  },
  trims: [
    {
      name: '액티브 (Active 스탠다드)',
      sub: '44.9kWh 블레이드 배터리 & 12.8인치 전동 회전 터치스크린 & DiPilot 지능형 주행 보조 기본 탑재',
      features: ['초안전 LFP 블레이드 배터리', '12.8인치 회전형 디스플레이', '어댑티브 크루즈 & 차로유지', 'NFC 디지털 키 & 스마트키'],
    },
    {
      name: '다이나믹 (Dynamic 인기 대표)',
      sub: '60.4kWh 롱레인지 블레이드 배터리 & 히트펌프 시스템 & 파노라마 글래스 루프 & V2L 외부 전원 공급',
      features: ['60.4kWh 롱레인지 배터리', '고효율 히트펌프 공조 시스템', '파노라마 글래스 루프', '실내·외 V2L 캠핑 전원'],
    },
    {
      name: '디자인 익스텐디드 (Design 최상위)',
      sub: '204마력 고출력 모터 & 투톤 익스테리어 루프 & 360도 서라운드 뷰 & 비건 레더 전동 통풍 시트',
      features: ['204 PS 고출력 전기 모터', '17인치 트라이컬러 알로이 휠', '360° HD 서라운드 뷰 카메라', '1열 전동·열선·통풍 스포츠 시트'],
    },
  ],
  colors: [
    { name: '샌드 화이트 (대표)', hex: '#e2e8f0', code: 'SW' },
    { name: '어반 그레이', hex: '#64748b', code: 'UG' },
    { name: '서핑 블루', hex: '#38bdf8', code: 'SB' },
    { name: '코랄 핑크', hex: '#f472b6', code: 'CP' },
    { name: '아틀란티스 블랙', hex: '#0f172a', code: 'AB' },
  ],
};

const BYD_ATTO3_CONFIG: CarDataConfig = {
  brand: 'BYD',
  model: 'BYD 아토 3',
  tagline: 'BYD e-플랫폼 3.0 & 초안전 LFP 블레이드 배터리 글로벌 콤팩트 전기 SUV · 1회 충전 321~420km & 12.8인치 회전형 디스플레이',
  image: BYD_ATTO3_IMAGE_PATH,
  logo: BYD_LOGO_PATH,
  specs: {
    power: '204 PS',
    powerSub: '영구자석 동기 모터 (전륜 싱글 모터 EV)',
    fuelEco: '5.5 km/kWh',
    fuelEcoSub: '60.48kWh 블레이드 배터리 (국내 인증 321km / WLTP 420km)',
    torque: '31.6 kgf·m',
    torqueSub: '0→100km/h 7.3초 부드럽고 경쾌한 패밀리 EV 가속',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: '멀티 레벨 회생제동 & 에코/노멀/스포츠 모드',
    engineType: '60.48 kWh BYD 블레이드 LFP 배터리 + 8-in-1 전기 파워트레인',
    displacement: '0 cc (순수 전기 무공해 SUV)',
    drivetrain: '전륜구동 (FF Electric)',
    dimension: '4,455 x 1,875 x 1,615 mm',
    curbWeight: '1,750 kg',
  },
  trims: [
    {
      name: '아토 3 (ATTO 3 스탠다드)',
      sub: '60.48kWh 블레이드 배터리 & 12.8인치 전동 회전 터치스크린 & 파노라마 선루프 & V2L 외부 전원 기본 탑재',
      features: ['초안전 LFP 블레이드 배터리', '12.8인치 회전형 디스플레이', '파노라마 선루프 & 루프랙', '스마트 크루즈 & 전동 트렁크'],
    },
    {
      name: '아토 3 플러스 (ATTO 3 Plus 인기 대표)',
      sub: '1열 통풍 시트 & 공기청정 PM2.5 시스템 & 디락(Dirac) 8스피커 & 3D 서라운드 뷰 & 앰비언트 리듬 라이팅',
      features: ['1열 전동·열선·통풍 스포츠 시트', '디락 8스피커 하이파이 사운드', '360° 3D 서라운드 뷰 카메라', '도어 하단 기타 스트링 앰비언트'],
    },
  ],
  colors: [
    { name: '스키 화이트 (대표)', hex: '#f8fafc', code: 'SKW' },
    { name: '볼더 그레이', hex: '#64748b', code: 'BG' },
    { name: '서핑 블루', hex: '#38bdf8', code: 'SB' },
    { name: '코스모스 블랙', hex: '#0f172a', code: 'CB' },
    { name: '파쿠어 레드', hex: '#dc2626', code: 'PR' },
  ],
};

const BYD_SEALION06_CONFIG: CarDataConfig = {
  brand: 'BYD',
  model: 'BYD 씨라이언 06 DM-i',
  tagline: '5세대 DM-i 슈퍼 플러그인 하이브리드(PHEV) 중형 SUV · 전기+가솔린 복합 1,400km+ 항속 & 블레이드 LFP 배터리',
  image: BYD_SEALION06_IMAGE_PATH,
  logo: BYD_LOGO_PATH,
  specs: {
    power: '218 PS',
    powerSub: '1.5L 샤오윈 DM-i 전용 엔진 + EHS 전기 구동 시스템 합산 출력',
    fuelEco: '16.5 km/L · 5.4 km/kWh',
    fuelEcoSub: 'PHEV 복합 연비 (순수 전기 EV 주행 최대 120km)',
    torque: '30.6 kgf·m',
    torqueSub: '전기 모터 우선 구동 기반 즉각적인 초반 가속 응답성',
    transmission: 'EHS 전기 하이브리드 변속기',
    transmissionSub: 'EV·직렬·병렬 스마트 자동 전환',
    engineType: '1.5L DM-i 가솔린 + 18.3~26.6 kWh 블레이드 LFP PHEV',
    displacement: '1,498 cc (플러그인 하이브리드 PHEV)',
    drivetrain: '전륜구동 (FF DM-i Super Hybrid)',
    dimension: '4,775 x 1,890 x 1,670 mm',
    curbWeight: '1,920 kg',
  },
  trims: [
    {
      name: '어반 120 DM-i (스탠다드)',
      sub: '18.3kWh 블레이드 LFP PHEV 배터리 & 12.8인치 전동 회전 터치스크린 & DiPilot 어댑티브 크루즈',
      features: ['5세대 DM-i PHEV 시스템', '순수 전기 EV 모드 출퇴근', '12.8인치 회전형 디스플레이', '전동 트렁크 & NFC 디지털 키'],
    },
    {
      name: '컴포트 150 DM-i (인기 대표)',
      sub: '26.6kWh 대용량 블레이드 배터리 & 15.6인치 플로팅 스크린 & 파노라마 선루프 & 1열 통풍·열선',
      features: ['26.6kWh 롱레인지 PHEV', '15.6인치 회전 패드', '파노라마 선루프', 'V2L 외부 캠핑 전력 공급'],
    },
    {
      name: '플래그십 인텔리전트 (최상위)',
      sub: '듀얼 음향 차음 유리 & 헤드업 디스플레이(HUD) & 다인오디오 사운드 & 360° 서라운드 뷰',
      features: ['W-HUD 헤드업 디스플레이', '다인오디오 프리미엄 사운드', 'DiSus 지능형 서스펜션 댐핑', '블랙 19인치 스포츠 알로이 휠'],
    },
  ],
  colors: [
    { name: '스노우 화이트 (대표)', hex: '#f8fafc', code: 'SW' },
    { name: '타임 그레이', hex: '#64748b', code: 'TG' },
    { name: '델란 블랙', hex: '#0f172a', code: 'DB' },
    { name: '아이스 블루', hex: '#38bdf8', code: 'IB' },
    { name: '에메랄드 그린', hex: '#10b981', code: 'EG' },
  ],
};

const BYD_SEAL_CONFIG: CarDataConfig = {
  brand: 'BYD',
  model: 'BYD 씰',
  tagline: 'BYD 오션 시리즈 플래그십 순수 전기 퍼포먼스 세단 · CTB 차체 일체형 블레이드 배터리 & 530마력 제로백 3.8초 & Cd 0.219',
  image: BYD_SEAL_IMAGE_PATH,
  logo: BYD_LOGO_PATH,
  specs: {
    power: '313 ~ 530 PS',
    powerSub: '후륜 싱글 모터(RWD) / 듀얼 모터 사륜(AWD)',
    fuelEco: '5.3 km/kWh (전비)',
    fuelEcoSub: '82.5kWh LFP 블레이드 배터리 (1회 충전 최대 407~520km)',
    torque: '36.7 ~ 68.3 kgf·m',
    torqueSub: '제로백 3.8초(AWD) 폭발적 슈퍼 전기 스포츠 가속',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: 'iTAC 지능형 토크 적응 제어 & FSD 가변 댐핑 서스펜션',
    engineType: '82.5 kWh CTB(Cell-to-Body) 블레이드 LFP 배터리 (급속 150kW)',
    displacement: '0 cc (순수 전기 무공해 세단)',
    drivetrain: '후륜구동(RWD) / 상시 사륜(AWD)',
    dimension: '4,800 x 1,875 x 1,460 mm',
    curbWeight: '2,055 ~ 2,185 kg',
  },
  trims: [
    {
      name: '씰 RWD 다이나믹 (Dynamic 스탠다드)',
      sub: '313마력 후륜 모터 & 82.5kWh CTB 블레이드 배터리 & 15.6인치 회전형 디스플레이 기본 탑재',
      features: ['CTB 일체형 블레이드 배터리', '15.6인치 회전형 디스플레이', '파노라마 실버 글래스 루프', 'DiPilot 지능형 주행 보조'],
    },
    {
      name: '씰 다이내믹 플러스 (공식 대표)',
      sub: '나파가죽 전동·통풍 스포츠 시트 & 다인오디오(Dynaudio) 12스피커 & W-HUD 헤드업 디스플레이',
      features: ['다인오디오 12스피커 사운드', 'W-HUD 헤드업 디스플레이', '1열 나파가죽 통풍 시트', '360° HD 서라운드 뷰 카메라'],
    },
    {
      name: '씰 퍼포먼스 AWD (530마력 플래그십)',
      sub: '530마력 듀얼 모터 사륜구동 & 제로백 3.8초 & iTAC 지능형 토크 제어 & FSD 가변 댐핑 서스펜션',
      features: ['⚡ 530 PS 듀얼 모터 AWD', '제로백 3.8초 슈퍼 EV', 'iTAC 지능형 토크 적응 제어', 'FSD 주파수 감응형 가변 댐핑'],
    },
  ],
  colors: [
    { name: '아틱 블루 (대표 오션 컬러)', hex: '#7ea4d4', code: 'AB' },
    { name: '아틀란티스 그레이', hex: '#475569', code: 'AG' },
    { name: '오로라 화이트', hex: '#f8fafc', code: 'AW' },
    { name: '코스모스 블랙', hex: '#0f172a', code: 'CB' },
    { name: '섀도우 그린', hex: '#334155', code: 'SG' },
  ],
};

const BYD_SEALION7_CONFIG: CarDataConfig = {
  brand: 'BYD',
  model: 'BYD 씨라이언 7',
  tagline: 'BYD 오션 시리즈 순수 전기 중형 쿠페 SUV · e-플랫폼 3.0 Evo & CTB 블레이드 배터리 & 1회 충전 398km & 530마력 퍼포먼스',
  image: BYD_SEALION7_IMAGE_PATH,
  logo: BYD_LOGO_PATH,
  specs: {
    power: '313 ~ 530 PS',
    powerSub: '후륜 싱글 모터(RWD 230kW) / 듀얼 모터(AWD 390kW)',
    fuelEco: '4.9 km/kWh (전비)',
    fuelEcoSub: '82.56kWh LFP 블레이드 배터리 (국내 복합 398km / WLTP 502km)',
    torque: '38.7 ~ 70.4 kgf·m',
    torqueSub: '제로백 4.5초(AWD) 다이내믹 전기 SUV 가속',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: 'iTAC 지능형 토크 적응 제어 & FSD 가변 댐핑 서스펜션',
    engineType: '82.56 kWh CTB 블레이드 LFP 배터리 (최대 230kW 초급속 충전)',
    displacement: '0 cc (순수 전기 쿠페형 중형 SUV)',
    drivetrain: '후륜구동(RWD) / 상시 사륜(AWD)',
    dimension: '4,830 x 1,925 x 1,620 mm (축거 2,930mm)',
    curbWeight: '2,225 ~ 2,435 kg',
  },
  trims: [
    {
      name: '씨라이언 7 RWD (공식 대표 313마력)',
      sub: '82.56kWh 블레이드 배터리 & 15.6인치 회전형 디스플레이 & 파노라마 글래스 루프 기본 탑재',
      features: ['CTB 일체형 블레이드 배터리', '15.6인치 회전형 디스플레이', '파노라마 글래스 루프', '1열 전동·열선·통풍 시트'],
    },
    {
      name: '씨라이언 7 다이내믹 플러스 (프리미엄)',
      sub: '나파가죽 시트 & 다인오디오(Dynaudio) 12스피커 & W-HUD 헤드업 디스플레이 & DiPilot 100',
      features: ['다인오디오 12스피커 사운드', 'W-HUD 헤드업 디스플레이', '나파가죽 퀼팅 시트', 'DiPilot 100 지능형 주행 보조'],
    },
    {
      name: '씨라이언 7 엑설런스 AWD (530마력 플래그십)',
      sub: '530마력 듀얼 모터 사륜구동 & 제로백 4.5초 & 230kW 초급속 충전 & iTAC 토크 벡터링',
      features: ['⚡ 530 PS 듀얼 모터 AWD', '제로백 4.5초 쿠페 SUV', 'iTAC 지능형 토크 제어', 'FSD 주파수 감응형 가변 댐핑'],
    },
  ],
  colors: [
    { name: '샤크 그레이 (대표 컬러)', hex: '#9ca3af', code: 'SG' },
    { name: '아틀란티스 그레이', hex: '#475569', code: 'AG' },
    { name: '오로라 화이트', hex: '#f8fafc', code: 'AW' },
    { name: '코스모스 블랙', hex: '#0f172a', code: 'CB' },
    { name: '오션 블루', hex: '#2563eb', code: 'OB' },
  ],
};

const ZEEKR_7X_CONFIG: CarDataConfig = {
  brand: '지커',
  model: '지커 7X',
  tagline: '지커(ZEEKR) 800V SEA 아키텍처 순수 전기 중형 SUV · 골든 브릭 LFP / 100kWh 기린 배터리 & 에어 서스펜션',
  image: ZEEKR_7X_IMAGE_PATH,
  logo: ZEEKR_LOGO_PATH,
  specs: {
    power: '421 ~ 646 PS',
    powerSub: '후륜 싱글모터(RWD 421PS) / 듀얼모터 사륜(AWD 646PS)',
    fuelEco: '5.3 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 530~600km · 800V 초고속 충전(10→80% 10.5분)',
    torque: '44.9 ~ 72.4 kgf·m',
    torqueSub: '제로백 3.8초(퍼포먼스 AWD) · 실리콘카바이드 인버터',
    transmission: '직결 단일 감속기',
    transmissionSub: '전륜 더블 위시본 + 후륜 5링크 멀티링크 & 듀얼챔버 에어서스펜션',
    engineType: '75kWh 골든 브릭 LFP / 100kWh CATL 기린 배터리 (순수 전기 EV)',
    displacement: '0 cc (순수 전기 SUV)',
    drivetrain: '후륜구동(RWD) / 상시 사륜(AWD)',
    dimension: '4,825 x 1,930 x 1,656 mm',
    curbWeight: '2,298 ~ 2,475 kg',
  },
  trims: [
    {
      name: '후륜 스탠다드 75kWh (RWD)',
      sub: '800V 골든 브릭 LFP 배터리 & 421PS 후륜 모터 & 16인치 3.5K 미니 LED 센터 디스플레이',
      features: ['800V 아키텍처 초급속 충전', '75kWh 골든 브릭 배터리', 'ZEEKR Stargate 인터랙티브 라이트', 'ZEEKR OS + 듀얼 무선 충전'],
    },
    {
      name: '롱레인지 100kWh (인기 대표)',
      sub: 'CATL 100kWh 기린 배터리(대용량 항속형) & 36.2인치 AR-HUD & 야마하 21스피커 프리미엄 사운드',
      features: ['100kWh CATL 기린 배터리', '36.2인치 AR-HUD 헤드업', '야마하 21스피커 서라운드', '2열 전동 선셰이드 & 레그레스트'],
    },
    {
      name: '퍼포먼스 AWD 에어서스펜션 (최상위)',
      sub: '646PS 듀얼모터 AWD(제로백 3.8초) & 매직 카펫 듀얼 챔버 에어 서스펜션 & 아케보노 4P 브레이크',
      features: ['듀얼 챔버 에어 서스펜션 + CCD', '아케보노 오렌지 캘리퍼 브레이크', '제로백 3.8초 646PS AWD', '21인치 단조 퍼포먼스 휠'],
    },
  ],
  colors: [
    { name: '문라이트 실버 메탈릭 (대표)', hex: '#94a3b8', code: 'MLS' },
    { name: '어반 그레이', hex: '#475569', code: 'UG' },
    { name: '아틱 화이트', hex: '#f8fafc', code: 'AW' },
    { name: '미드나잇 블랙', hex: '#0f172a', code: 'MB' },
    { name: '포레스트 그린', hex: '#14532d', code: 'FG' },
  ],
};

const ZEEKR_007GT_CONFIG: CarDataConfig = {
  brand: '지커',
  model: '지커 007GT',
  tagline: '지커(ZEEKR) 800V 순수 전기 슈팅브레이크 왜건 GT · 골든 브릭 LFP / 100kWh 기린 배터리 & 듀얼 챔버 에어 서스펜션',
  image: ZEEKR_007GT_IMAGE_PATH,
  logo: ZEEKR_LOGO_PATH,
  specs: {
    power: '421 ~ 646 PS',
    powerSub: '후륜 싱글모터(RWD 421PS) / 듀얼모터 사륜(AWD 646PS)',
    fuelEco: '5.6 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 650~825km(CLTC) · 800V 5.5C 초급속 충전(10→80% 10.5분)',
    torque: '44.9 ~ 72.4 kgf·m',
    torqueSub: '제로백 2.95초(GT 퍼포먼스 AWD) · 실리콘카바이드 인버터',
    transmission: '직결 단일 감속기',
    transmissionSub: '전륜 더블 위시본 + 후륜 5링크 멀티링크 & CCD 전자제어 에어 서스펜션',
    engineType: '75kWh 골든 브릭 LFP / 100kWh CATL 기린 배터리 (순수 전기 슈팅브레이크 EV)',
    displacement: '0 cc (순수 전기 GT 왜건)',
    drivetrain: '후륜구동(RWD) / 상시 사륜(AWD)',
    dimension: '4,864 x 1,900 x 1,445 mm',
    curbWeight: '2,180 ~ 2,360 kg',
  },
  trims: [
    {
      name: 'RWD 75kWh 골든 브릭 (기본형)',
      sub: '800V 5.5C 초급속 골든 브릭 LFP 배터리 & 421PS 후륜 모터 & 슈팅브레이크 패스트백 루프라인',
      features: ['800V 5.5C 초급속 충전', '75kWh 골든 브릭 LFP', 'ZEEKR Stargate 일체형 라이트 바', '파노라믹 EC 조광 글라스 루프'],
    },
    {
      name: '롱레인지 RWD 100kWh (인기 대표)',
      sub: 'CATL 100kWh 기린 배터리(최대 항속형) & 35.5인치 AR-HUD & 자이언트 왜건 적재공간(최대 1,737L)',
      features: ['100kWh CATL 기린 배터리', '35.5인치 AR-HUD 헤드업', 'ZEEKR Sound Pro 23스피커', '프레임리스 전동 도어 & V2L'],
    },
    {
      name: 'GT 퍼포먼스 AWD 100kWh (최상위)',
      sub: '646PS 듀얼모터 AWD(제로백 2.95초) & 듀얼 챔버 에어 서스펜션 & 오렌지 캘리퍼 브레이크',
      features: ['제로백 2.95초 646PS AWD', '듀얼 챔버 에어 서스펜션 + CCD', '오렌지 4P 퍼포먼스 브레이크', '단조 투톤 에어로 휠 & 나파 가죽'],
    },
  ],
  colors: [
    { name: '글래시어 화이트 투톤 (대표)', hex: '#f8fafc', code: 'GW' },
    { name: '코스모스 블랙', hex: '#0f172a', code: 'CB' },
    { name: '크림슨 루비 레드', hex: '#991b1b', code: 'CRR' },
    { name: '티타늄 그레이', hex: '#475569', code: 'TG' },
    { name: '글로시 에메랄드', hex: '#065f46', code: 'GE' },
  ],
};

const MG_ZS_EV_CONFIG: CarDataConfig = {
  brand: 'MG',
  model: 'MG ZS EV',
  tagline: '영국 브리티시 헤리티지 글로벌 베스트셀링 순수 전기 콤팩트 SUV · 72.6kWh 롱레인지 배터리(WLTP 440km) & MG 파일럿 ADAS · V2L 캠핑 지원',
  image: MG_ZS_EV_IMAGE_PATH,
  logo: MG_LOGO_PATH,
  specs: {
    power: '177 PS',
    powerSub: '영구자석 동기 모터 (전륜 싱글모터 EV · 최고출력 130kW)',
    fuelEco: '5.4 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 440km (WLTP 72.6kWh 롱레인지 / 스탠다드 51.1kWh)',
    torque: '28.5 kgf·m',
    torqueSub: '즉각적인 전기 모터 토크 · 0→100km/h 8.6초',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: 'KERS 3단계 회생제동 & 에코/노멀/스포츠 드라이브 모드',
    engineType: '51.1kWh LFP / 72.6kWh NCM 고전압 리튬이온 배터리 (순수 전기 EV)',
    displacement: '0 cc (무공해 순수 전기 SUV)',
    drivetrain: '전륜구동 (FF Electric)',
    dimension: '4,323 x 1,809 x 1,649 mm',
    curbWeight: '1,620 kg',
  },
  trims: [
    {
      name: 'Excite 스탠다드 (51.1kWh)',
      sub: '51.1kWh LFP 배터리(320km 주행) & 10.1인치 플로팅 터치스크린 & MG 파일럿 어댑티브 크루즈 & V2L 기능',
      features: ['51.1kWh LFP 배터리', 'MG 파일럿 ADAS 주행 보조', '10.1인치 HD 터치스크린', 'V2L 외부 220V 전력 공급'],
    },
    {
      name: 'Exclusive 롱레인지 (72.6kWh 인기 대표)',
      sub: '72.6kWh 대용량 배터리(WLTP 440km) & 파노라믹 스카이 루프 & 360° 어라운드 뷰 & 무선 스마트폰 충전',
      features: ['72.6kWh 롱레인지 배터리 (440km)', '개방형 파노라마 스카이 선루프', '360° HD 어라운드 뷰 카메라', '1열 전동·열선 비건 레더 시트'],
    },
    {
      name: 'Trophy 커넥트 (최상위 풀옵션)',
      sub: 'MG iSMART 원격 커넥티드 앱 제어 & PM2.5 공기청정 & 6스피커 3D 서라운드 오디오 & 투톤 다이아몬드 컷 17인치 휠',
      features: ['MG iSMART 커넥티비티 시스템', '사각지대 경보 & 후측방 충돌 방지', 'PM2.5 스마트 공기청정 필터', '투톤 다이아몬드 컷 알로이 휠'],
    },
  ],
  colors: [
    { name: '다이나믹 레드 (대표)', hex: '#dc2626', code: 'DR' },
    { name: '도버 화이트', hex: '#f8fafc', code: 'DW' },
    { name: '배터시 블루', hex: '#2563eb', code: 'BB' },
    { name: '코스믹 실버 메탈릭', hex: '#94a3b8', code: 'CS' },
    { name: '페블 블랙', hex: '#0f172a', code: 'PB' },
  ],
};

const YUANCHENG_SEA_CONFIG: CarDataConfig = {
  brand: '위안청',
  model: '위안청 쎄아',
  tagline: '지리상용차 위안청(远程·Farizon) 순수 전기 상용밴 · 83kWh 대용량 CATL LFP 배터리 & 9㎥ 광폭 적재함 · V2L/e-Axle 전기밴',
  image: YUANCHENG_SEA_IMAGE_PATH,
  logo: YUANCHENG_LOGO_PATH,
  specs: {
    power: '136 PS (100kW)',
    powerSub: '고효율 e-Axle 일체형 전기 구동 모터 (상용 고토크 세팅)',
    fuelEco: '4.4 km/kWh (전비)',
    fuelEcoSub: '1회 충전 최대 380km 주행 (도심 상용 기준 · 급속 35분 충전)',
    torque: '27.5 kgf·m',
    torqueSub: '만재 상태에서도 경쾌한 발진 가속 · 회생제동 에너지 회수',
    transmission: 'EV 전용 단일 감속기',
    transmissionSub: '전자식 기어 다이얼 & 에코/파워 상용 주행 모드',
    engineType: 'CATL 66.8kWh / 83kWh LFP 고전압 배터리 (순수 전기밴 EV)',
    displacement: '0 cc (무공해 순수 전기 상용밴)',
    drivetrain: '후륜구동 (RR Electric e-Axle)',
    dimension: '5,490 x 1,980 x 2,180 mm',
    curbWeight: '2,150 kg (최대 적재중량 1,350kg)',
  },
  trims: [
    {
      name: '카고 스탠다드 (66.8kWh)',
      sub: '66.8kWh CATL LFP 배터리 & 8.2㎥ 광폭 카고 적재함 · 슬라이딩 사이드 도어 & 후방 카메라 기본 적용',
      features: ['66.8kWh CATL LFP 배터리', '8.2㎥ 광폭 화물 적재 공간', '와이드 슬라이딩 사이드 도어', '경사로 밀림 방지 & ESC'],
    },
    {
      name: '롱카고 비즈니스 (83kWh 인기 대표)',
      sub: '83kWh 대용량 배터리(380km 주행) & 9.0㎥ 롱카고 룸 · 10.1인치 안드로이드 오토 터치스크린 & 열선 시트',
      features: ['83kWh 대용량 LFP 배터리 (380km)', '9.0㎥ 대용량 적재함 & 고정 훅', '10.1인치 스마트 인포테인먼트', '전방 추돌 경고 & 차선 이탈 경보'],
    },
    {
      name: '프로 딜리버리 & V2L 풀옵션 (83kWh)',
      sub: '외부 V2L 220V 전력 공급(캠핑·이동매장·냉동탑 지원) · 어라운드 뷰 360° & 어댑티브 크루즈 & 스마트키',
      features: ['⚡ V2L 220V 외부 전력 공급', '360° HD 어라운드 뷰 카메라', '어댑티브 크루즈 컨트롤 (ACC)', 'LED 헤드램프 & 열선 스티어링 휠'],
    },
  ],
  colors: [
    { name: '클라우드 화이트 (대표)', hex: '#f8fafc', code: 'CW' },
    { name: '실버 메탈릭', hex: '#cbd5e1', code: 'SM' },
    { name: '오션 블루', hex: '#1d4ed8', code: 'OB' },
    { name: '어반 그레이', hex: '#475569', code: 'UG' },
    { name: '딥 블랙', hex: '#0f172a', code: 'DB' },
  ],
};

const EM_NO1_ICE_SPECS: CarDataConfig['specs'] = {
  power: '100 PS',
  powerSub: '스마트스트림 1.0 T-GDi + 반 소프트웨어 개입(Semi-SDV) 전자제어',
  fuelEco: '17.4 km/L',
  fuelEcoSub: '발해-현대 합작 에코-로직 소프트웨어 주행 최적화',
  torque: '17.5 kgf·m',
  torqueSub: '전자식 토크 배분 & 스마트 코너링 보조',
  transmission: 'SDV 6단 전자 제어 변속기',
  transmissionSub: '반 소프트웨어 개입(Semi-SDV) 변속·회생 보조',
  engineType: '1.0L 카파 T-GDi 가솔린 + 반 소프트웨어 스마트 ECU',
  displacement: '998 cc (경형 세단 내연기관 · Semi-SDV)',
  drivetrain: '전륜구동 (FF Semi-SDV)',
  dimension: '3,595 x 1,595 x 1,485 mm',
  curbWeight: '1,020 kg',
};

const EM_NO1_EV_SPECS: CarDataConfig['specs'] = {
  power: '122 PS',
  powerSub: '고효율 전기모터 + 완전 소프트웨어 형태(Full-SDV) 통합 제어 OS',
  fuelEco: '6.4 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 345 km (42.5kWh SDV 스마트 배터리)',
  torque: '22.0 kgf·m',
  torqueSub: 'OTA 원격 튜닝 & 원페달 풀-소프트웨어 드라이빙',
  transmission: 'Full-SDV 직결 감속기',
  transmissionSub: '조향·제동·가속 100% 완전 소프트웨어 형태 제어',
  engineType: '42.5 kWh LFP 스마트 배터리 + 발해·현대 SDV 통합 OS',
  displacement: '0 cc (경형 세단 순수전기 · Full-SDV)',
  drivetrain: '전륜구동 (Full-SDV 통합 전자 구동)',
  dimension: '3,595 x 1,595 x 1,485 mm',
  curbWeight: '1,165 kg',
};

const EM_NO1_ICE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '내연기관 스탠다드 (반 소프트웨어 개입)',
    sub: '1.0L 터보 가솔린 엔진 + 발해-현대 반 소프트웨어(Semi-SDV) 차선·충돌 방지 & OTA 기본 탑재',
    features: ['⛽ 내연기관 (반 소프트웨어 개입)', '1.0 T-GDi 스마트 터보', '통합 스마트 클러스터 OS', '에코-로직 연비 17.4 km/L'],
  },
  {
    name: '내연기관 스마트 코어 (Semi-SDV 인기)',
    sub: 'AI 반자율 주행 보조 + 디지털 키 2.0 + 원격 소프트웨어 진단 & 발해-현대 합작 프리미엄 사운드',
    features: ['⛽ Semi-SDV 스마트 코어', 'AI 주행 패턴 소프트웨어 학습', '10.25인치 통합 스마트 콕핏', '스마트 LED 시그니처 DRL'],
  },
  {
    name: '내연기관 황실 에디션 (Semi-SDV 최고급)',
    sub: '전자 제어 가변 댐핑 서스펜션 + 스마트 헤드업 디스플레이 + 나파 인조가죽 통풍 시트',
    features: ['⛽ Semi-SDV 황실 에디션', '소프트웨어 가변 서스펜션', '스마트 HUD & 서라운드 뷰', '16인치 다크 다이아몬드 휠'],
  },
];

const EM_NO1_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '순수전기 코어 (완전 소프트웨어 형태)',
    sub: '42.5kWh 배터리 + 100% 소프트웨어 정의(Full-SDV) 조향·제동 통합 아키텍처 & 무선 OTA 업그레이드',
    features: ['⚡ 순수전기 (완전 소프트웨어 형태)', 'Full-SDV 중앙 집중 OS', '무선 OTA 성능·전비 업그레이드', '실내·외 V2L 스마트 전력'],
  },
  {
    name: '순수전기 하이테크 SDV (Full-SDV 인기)',
    sub: '발해-현대 AI 음성 비서 + 클라우드 연동 내비·충전 경로 자동화 & 원페달 소프트웨어 드라이빙',
    features: ['⚡ Full-SDV 하이테크 OS', '1회 충전 345 km (6.4 km/kWh)', 'AI 클라우드 주행 데이터 동기화', '고속 120kW 급속 충전'],
  },
  {
    name: '순수전기 오토노머스 마스터 (최상위)',
    sub: '완전 소프트웨어 기반 레벨 2.5+ 자율 보조 + 디지털 트윈 섀시 튜닝 + 파노라마 스마트 글래스',
    features: ['⚡ Full-SDV 오토노머스 마스터', '소프트웨어 섀시 실시간 튜닝', '빌트인 캠 QHD + 원격 주차', 'EM 전용 알로이 에어로 휠'],
  },
];

const EM_NO1_CONFIG: CarDataConfig = {
  brand: 'EM오토',
  model: 'EM오토 NO.1',
  tagline: '발해제국-현대자동차 합작 브랜드 이엠오토(EM오토) 경형 스마트카 세단 · 소프트웨어 중심(SDV) 차량 (반-SW 내연기관 / 완전-SW 순수전기 선택)',
  image: EM_AUTO_NO1_IMAGE_PATH,
  logo: EM_AUTO_LOGO_PATH,
  specs: EM_NO1_ICE_SPECS,
  trims: EM_NO1_ICE_TRIMS,
  colors: [
    { name: '사이버 실버 메탈릭 (대표)', hex: '#94a3b8', code: 'EM01' },
    { name: '글레이셔 화이트', hex: '#f8fafc', code: 'EM02' },
    { name: '나이트 티타늄 그레이', hex: '#475569', code: 'EM03' },
    { name: '딥 발해 블루', hex: '#1e3a8a', code: 'EM04' },
    { name: '미드나잇 블랙', hex: '#0f172a', code: 'EM05' },
  ],
};

const EM_NO0_ICE_SPECS: CarDataConfig['specs'] = {
  power: '100 PS',
  powerSub: '스마트스트림 1.0 T-GDi + 반 소프트웨어 개입(Semi-SDV) 상용 주행 보조',
  fuelEco: '15.8 km/L',
  fuelEcoSub: '적재 하중 연동 에코-로직 소프트웨어 연비 최적화 (최대 적재 450kg)',
  torque: '17.5 kgf·m',
  torqueSub: '저속 고토크 전자 제어 & 경사로·측풍 안정 보조',
  transmission: 'SDV 6단 전자 제어 변속기',
  transmissionSub: '반 소프트웨어 개입(Semi-SDV) 상용 변속·제동 보조',
  engineType: '1.0L 카파 T-GDi 가솔린 + 반 소프트웨어 상용 ECU',
  displacement: '998 cc (하이루프 경형 밴 내연기관 · Semi-SDV)',
  drivetrain: '전륜구동 (FF Semi-SDV)',
  dimension: '3,595 x 1,595 x 1,920 mm (하이루프 경형 밴)',
  curbWeight: '1,120 kg (최대 적재 450 kg)',
};

const EM_NO0_EV_SPECS: CarDataConfig['specs'] = {
  power: '122 PS',
  powerSub: '고토크 전기모터 + 완전 소프트웨어 형태(Full-SDV) 상용 통합 OS',
  fuelEco: '5.9 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 320 km (44.0kWh SDV 리튬인산철 상용 배터리)',
  torque: '24.5 kgf·m',
  torqueSub: '실시간 하중 감지 토크 벡터링 & OTA 원격 플릿 관리',
  transmission: 'Full-SDV 직결 감속기',
  transmissionSub: '조향·제동·가속·적재실 전력 100% 완전 소프트웨어 형태 제어',
  engineType: '44.0 kWh LFP 스마트 배터리 + 발해·현대 상용 SDV 통합 OS',
  displacement: '0 cc (하이루프 경형 밴 순수전기 · Full-SDV)',
  drivetrain: '전륜구동 (Full-SDV 통합 전자 구동)',
  dimension: '3,595 x 1,595 x 1,920 mm (하이루프 경형 밴)',
  curbWeight: '1,260 kg (최대 적재 450 kg)',
};

const EM_NO0_ICE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '내연기관 워크 스탠다드 (반 소프트웨어 개입)',
    sub: '1.0L 터보 가솔린 + 하이루프 평탄화 적재실 + 발해-현대 반 소프트웨어(Semi-SDV) 차선·충돌 방지 기본 탑재',
    features: ['⛽ 내연기관 (반 소프트웨어 개입)', '1,920mm 하이루프 경형 밴', '적재 하중 연동 전자 안정화', '에코-로직 연비 15.8 km/L'],
  },
  {
    name: '내연기관 스마트 딜리버리 (Semi-SDV 인기)',
    sub: '배송·물류 AI 경로 OS + 양측 슬라이딩 도어 + 디지털 키 2.0 & 원격 차량 상태 진단',
    features: ['⛽ Semi-SDV 스마트 딜리버리', 'AI 물류·적재 소프트웨어 연동', '10.25인치 통합 스마트 콕핏', '최대 적재량 450kg · 저상 플로어'],
  },
  {
    name: '내연기관 모빌리티 마스터 (Semi-SDV 최고급)',
    sub: '전자 제어 가변 댐핑 서스펜션 + 스마트 서라운드 뷰 + 하이루프 캠핑·비즈니스 모듈 패키지',
    features: ['⛽ Semi-SDV 모빌리티 마스터', '소프트웨어 가변 서스펜션', '어라운드 뷰 & 측방 레이더', '루프 LED 작업등 · 인조가죽 시트'],
  },
];

const EM_NO0_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '순수전기 카고 코어 (완전 소프트웨어 형태)',
    sub: '44.0kWh 배터리 + 100% 소프트웨어 정의(Full-SDV) 조향·제동 아키텍처 & 실내·외 V2L 상용 전력 공급',
    features: ['⚡ 순수전기 (완전 소프트웨어 형태)', 'Full-SDV 중앙 집중 상용 OS', '무선 OTA 전비·출력 업그레이드', '3.6kW V2L 적재실 멀티 전원'],
  },
  {
    name: '순수전기 하이테크 플릿 (Full-SDV 인기)',
    sub: '클라우드 연동 물류·충전 경로 자동화 + 원페달 소프트웨어 드라이빙 & 발해-현대 AI 음성 비서',
    features: ['⚡ Full-SDV 하이테크 플릿 OS', '1회 충전 320 km (5.9 km/kWh)', 'AI 클라우드 플릿 텔레매틱스', '고속 120kW 급속 충전'],
  },
  {
    name: '순수전기 오토노머스 벤처 (최상위)',
    sub: '완전 소프트웨어 기반 레벨 2.5+ 자율 보조 + 디지털 트윈 섀시 튜닝 + 스마트 하이루프 멀티 모듈',
    features: ['⚡ Full-SDV 오토노머스 벤처', '소프트웨어 섀시 실시간 튜닝', '빌트인 캠 QHD + 원격 주차', 'EM 상용 에어로 알로이 휠'],
  },
];

const EM_NO0_CONFIG: CarDataConfig = {
  brand: 'EM오토',
  model: 'EM오토 NO.0',
  tagline: '발해제국-현대자동차 합작 브랜드 이엠오토(EM오토) 하이루프 경형 스마트 밴 · 소프트웨어 중심(SDV) 차량 (반-SW 내연기관 / 완전-SW 순수전기 선택)',
  image: EM_AUTO_NO0_IMAGE_PATH,
  logo: EM_AUTO_LOGO_PATH,
  specs: EM_NO0_ICE_SPECS,
  trims: EM_NO0_ICE_TRIMS,
  colors: [
    { name: '사이버 실버 메탈릭 (대표)', hex: '#94a3b8', code: 'EM01' },
    { name: '글레이셔 화이트', hex: '#f8fafc', code: 'EM02' },
    { name: '나이트 티타늄 그레이', hex: '#475569', code: 'EM03' },
    { name: '딥 발해 블루', hex: '#1e3a8a', code: 'EM04' },
    { name: '미드나잇 블랙', hex: '#0f172a', code: 'EM05' },
  ],
};

const EM_NO2_ICE_SPECS: CarDataConfig['specs'] = {
  power: '180 PS',
  powerSub: '스마트스트림 1.6 T-GDi + 반 소프트웨어 개입(Semi-SDV) 통합 제어',
  fuelEco: '14.6 km/L',
  fuelEcoSub: '발해-현대 합작 에코-로직 중형 세단 소프트웨어 주행 최적화',
  torque: '27.0 kgf·m',
  torqueSub: '전자식 토크 벡터링 & 고속 주행 액티브 에어로 보조',
  transmission: 'SDV 8단 전자 제어 자동변속기',
  transmissionSub: '반 소프트웨어 개입(Semi-SDV) 변속·코너링·회생 보조',
  engineType: '1.6L 스마트스트림 T-GDi 가솔린 터보 + 반 소프트웨어 중형 ECU',
  displacement: '1,598 cc (중형 세단 내연기관 · Semi-SDV)',
  drivetrain: '전륜구동 (FF Semi-SDV)',
  dimension: '4,895 x 1,865 x 1,445 mm (축거 2,845mm)',
  curbWeight: '1,490 kg',
};

const EM_NO2_EV_SPECS: CarDataConfig['specs'] = {
  power: '229 PS',
  powerSub: '고출력 후륜/사륜 전기모터 + 완전 소프트웨어 형태(Full-SDV) 통합 OS',
  fuelEco: '5.8 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 455 km (78.4kWh SDV NCM 스마트 배터리)',
  torque: '35.7 kgf·m',
  torqueSub: 'OTA 원격 출력·섀시 튜닝 & 원페달 풀-소프트웨어 드라이빙',
  transmission: 'Full-SDV 직결 감속기',
  transmissionSub: '조향·제동·가속 100% 완전 소프트웨어 형태 통합 제어',
  engineType: '78.4 kWh NCM 스마트 배터리 + 발해·현대 중형 SDV 통합 OS',
  displacement: '0 cc (중형 세단 순수전기 · Full-SDV)',
  drivetrain: '후륜구동 / 전자식 AWD (Full-SDV 통합 전자 구동)',
  dimension: '4,895 x 1,865 x 1,445 mm (축거 2,845mm)',
  curbWeight: '1,820 kg',
};

const EM_NO2_ICE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '내연기관 스탠다드 (반 소프트웨어 개입)',
    sub: '1.6L 터보 가솔린 엔진 + 발해-현대 반 소프트웨어(Semi-SDV) 차선·충돌 방지 & 무선 OTA 기본 탑재',
    features: ['⛽ 내연기관 (반 소프트웨어 개입)', '1.6 T-GDi 180마력 터보', '파노라믹 커브드 스마트 클러스터 OS', '에코-로직 연비 14.6 km/L'],
  },
  {
    name: '내연기관 스마트 코어 (Semi-SDV 인기)',
    sub: 'AI 고속도로 주행 보조 + 디지털 키 2.0 + 원격 소프트웨어 진단 & 프리미엄 12스피커 사운드',
    features: ['⛽ Semi-SDV 스마트 코어', 'AI 주행 패턴 소프트웨어 학습', '12.3인치 듀얼 스마트 콕핏', '시그니처 V-윙 Full LED 라이트'],
  },
  {
    name: '내연기관 황실 에디션 (Semi-SDV 최고급)',
    sub: '전자 제어 프리뷰 서스펜션 + 스마트 증강현실 HUD + 나파 가죽 전·후석 통풍/열선 시트',
    features: ['⛽ Semi-SDV 황실 에디션', '소프트웨어 프리뷰 서스펜션', 'AR 스마트 HUD & 서라운드 뷰', '19인치 스파이럴 다이아몬드 컷 휠'],
  },
];

const EM_NO2_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '순수전기 코어 (완전 소프트웨어 형태)',
    sub: '78.4kWh 배터리 + 100% 소프트웨어 정의(Full-SDV) 조향·제동 통합 아키텍처 & 실내·외 V2L 스마트 전력',
    features: ['⚡ 순수전기 (완전 소프트웨어 형태)', 'Full-SDV 중앙 집중 OS', '무선 OTA 출력·전비 업그레이드', '3.6kW 실내·외 V2L'],
  },
  {
    name: '순수전기 하이테크 SDV (Full-SDV 인기)',
    sub: '발해-현대 AI 음성 비서 + 클라우드 연동 내비·초고속 충전 경로 자동화 & 원페달 소프트웨어 드라이빙',
    features: ['⚡ Full-SDV 하이테크 OS', '1회 충전 455 km (5.8 km/kWh)', 'AI 클라우드 주행 데이터 동기화', '800V 240kW 초급속 충전'],
  },
  {
    name: '순수전기 오토노머스 마스터 (최상위)',
    sub: '완전 소프트웨어 기반 레벨 2.5+ 자율 보조 + 디지털 트윈 섀시 튜닝 + 일렉트로크로믹 스마트 루프',
    features: ['⚡ Full-SDV 오토노머스 마스터', '소프트웨어 섀시 실시간 튜닝', '빌트인 캠 QHD + 원격 스마트 주차', '19인치 EM 에어로 터빈 휠'],
  },
];

const EM_NO2_CONFIG: CarDataConfig = {
  brand: 'EM오토',
  model: 'EM오토 NO.2',
  tagline: '발해제국-현대자동차 합작 브랜드 이엠오토(EM오토) 프리미엄 중형 스마트 세단 · 소프트웨어 중심(SDV) 차량 (반-SW 내연기관 / 완전-SW 순수전기 선택)',
  image: EM_AUTO_NO2_IMAGE_PATH,
  logo: EM_AUTO_LOGO_PATH,
  specs: EM_NO2_ICE_SPECS,
  trims: EM_NO2_ICE_TRIMS,
  colors: [
    { name: '아이코닉 티타늄 실버 (대표)', hex: '#cbd5e1', code: 'EM21' },
    { name: '글레이셔 화이트', hex: '#f8fafc', code: 'EM22' },
    { name: '메탈릭 슬레이트 그레이', hex: '#475569', code: 'EM23' },
    { name: '딥 발해 블루', hex: '#1e3a8a', code: 'EM24' },
    { name: '옵시디언 블랙', hex: '#0f172a', code: 'EM25' },
  ],
};

const EM_NO3_ICE_SPECS: CarDataConfig['specs'] = {
  power: '304 PS',
  powerSub: '스마트스트림 2.5 T-GDi + 반 소프트웨어 개입(Semi-SDV) 통합 제어',
  fuelEco: '11.8 km/L',
  fuelEcoSub: '발해-현대 합작 플래그십 대형 세단 소프트웨어 주행 최적화',
  torque: '43.0 kgf·m',
  torqueSub: '전자식 프리뷰 에어 서스펜션 & 후륜 조향 액티브 보조',
  transmission: 'SDV 8단 전자 제어 자동변속기',
  transmissionSub: '반 소프트웨어 개입(Semi-SDV) 변속·코너링·승차감 제어',
  engineType: '2.5L 스마트스트림 T-GDi 가솔린 터보 + 반 소프트웨어 플래그십 ECU',
  displacement: '2,497 cc (대형 세단 내연기관 · Semi-SDV)',
  drivetrain: '후륜 기반 전자식 AWD (Semi-SDV)',
  dimension: '5,150 x 1,930 x 1,495 mm (축거 3,090mm)',
  curbWeight: '1,840 kg',
};

const EM_NO3_EV_SPECS: CarDataConfig['specs'] = {
  power: '408 PS',
  powerSub: '듀얼 모터 전자식 AWD + 완전 소프트웨어 형태(Full-SDV) 플래그십 OS',
  fuelEco: '5.2 km/kWh (전비)',
  fuelEcoSub: '1회 충전 최대 535 km (103.5kWh SDV 차세대 NCM 배터리)',
  torque: '62.5 kgf·m',
  torqueSub: 'OTA 원격 출력·에어 서스펜션 튜닝 & 원페달 풀-소프트웨어 드라이빙',
  transmission: 'Full-SDV 듀얼 직결 감속기',
  transmissionSub: '조향·제동·가속·에어 섀시 100% 완전 소프트웨어 형태 제어',
  engineType: '103.5 kWh NCM 스마트 배터리 + 발해·현대 대형 SDV 플래그십 OS',
  displacement: '0 cc (대형 세단 순수전기 · Full-SDV)',
  drivetrain: '듀얼 모터 전자식 AWD (Full-SDV 통합 전자 구동)',
  dimension: '5,150 x 1,930 x 1,495 mm (축거 3,090mm)',
  curbWeight: '2,240 kg',
};

const EM_NO3_ICE_TRIMS: CarDataConfig['trims'] = [
  {
    name: '내연기관 이그제큐티브 (반 소프트웨어 개입)',
    sub: '2.5L 터보 가솔린 엔진 + 발해-현대 반 소프트웨어(Semi-SDV) 프리뷰 섀시 & 무선 OTA 기본 탑재',
    features: ['⛽ 내연기관 (반 소프트웨어 개입)', '2.5 T-GDi 304마력 AWD', '듀얼 14.5인치 플래그십 스마트 클러스터', '고속도로 정숙 액티브 노이즈 캔슬링'],
  },
  {
    name: '내연기관 프레스티지 코어 (Semi-SDV 인기)',
    sub: '후륜 조향 RWS + VIP 2열 전동 리클라이닝 시트 + 렉시콘 21스피커 레퍼런스 사운드',
    features: ['⛽ Semi-SDV 프레스티지', '후륜 조향 RWS & 에어 서스펜션', '2열 VIP 라운지 리클라이닝', '시그니처 T-라인 LED 매트릭스 램프'],
  },
  {
    name: '내연기관 황실 임페리얼 (Semi-SDV 최고급)',
    sub: '소프트웨어 프리뷰 에어 섀시 + AR 스마트 헤드업 디스플레이 + 세미 아닐린 풀 가죽 인테리어',
    features: ['⛽ Semi-SDV 황실 임페리얼', '멀티챔버 프리뷰 에어 서스펜션', 'AR 스마트 HUD & 나이트 비전', '21인치 임페리얼 터빈 알로이 휠'],
  },
];

const EM_NO3_EV_TRIMS: CarDataConfig['trims'] = [
  {
    name: '순수전기 프레스티지 (완전 소프트웨어 형태)',
    sub: '103.5kWh 차세대 배터리 + 100% 소프트웨어 정의(Full-SDV) 조향·제동 통합 아키텍처',
    features: ['⚡ 순수전기 (완전 소프트웨어 형태)', 'Full-SDV 플래그십 중앙 OS', '무선 OTA 출력·승차감 업그레이드', '3.6kW 실내·외 V2L 스마트 전력'],
  },
  {
    name: '순수전기 하이테크 마스터 (Full-SDV 인기)',
    sub: '408마력 듀얼 모터 AWD + 800V 350kW 초급속 충전 + 클라우드 AI 의전 주행 최적화',
    features: ['⚡ Full-SDV 하이테크 마스터', '1회 충전 535 km (5.2 km/kWh)', '800V 350kW 초급속 충전', 'AI 클라우드 섀시 실시간 동기화'],
  },
  {
    name: '순수전기 임페리얼 쇼퍼 (최상위 플래그십)',
    sub: '완전 소프트웨어 기반 레벨 3 자율 주행 보조 + 2열 독립 시네마 디스플레이 + 스마트 글래스',
    features: ['⚡ Full-SDV 임페리얼 쇼퍼', '레벨 3 자율 주행 SW 코어', '2열 독립 VIP 시네마 패키지', '일렉트로크로믹 프라이버시 루프'],
  },
];

const EM_NO3_CONFIG: CarDataConfig = {
  brand: 'EM오토',
  model: 'EM오토 NO.3',
  tagline: '발해제국-현대자동차 합작 브랜드 이엠오토(EM오토) 플래그십 대형 스마트 세단 · 소프트웨어 중심(SDV) 차량 (반-SW 내연기관 / 완전-SW 순수전기 선택)',
  image: EM_AUTO_NO3_IMAGE_PATH,
  logo: EM_AUTO_LOGO_PATH,
  specs: EM_NO3_ICE_SPECS,
  trims: EM_NO3_ICE_TRIMS,
  colors: [
    { name: '옵시디언 제국 블랙 (대표)', hex: '#0f172a', code: 'EM31' },
    { name: '티타늄 다크 실버', hex: '#64748b', code: 'EM32' },
    { name: '글레이셔 화이트 펄', hex: '#f8fafc', code: 'EM33' },
    { name: '딥 발해 네이비', hex: '#1e3a8a', code: 'EM34' },
    { name: '미드나잇 에메랄드', hex: '#064e3b', code: 'EM35' },
  ],
};

const TRAILBLAZER_CONFIG: CarDataConfig = {
  brand: '쉐보레',
  model: '쉐보레 트레일블레이저',
  tagline: '정통 아메리칸 소형 SUV · 1.35L E-Turbo & 스위처블 AWD + 투톤 블랙 루프 RS',
  image: TRAILBLAZER_IMAGE_PATH,
  logo: CHEVROLET_LOGO_PATH,
  specs: {
    power: '156 PS',
    powerSub: '@ 5,600 rpm · 1.35L E-Turbo',
    fuelEco: '12.6 km/L',
    fuelEcoSub: '복합 공인 연비 (고속 13.8 / 스위처블 AWD)',
    torque: '24.1 kgf·m',
    torqueSub: '@ 1,500 ~ 4,000 rpm',
    transmission: '하이드라매틱 9단 자동',
    transmissionSub: '스위처블 AWD 전자 제어 변속기',
    engineType: '1.35L 직렬 3기통 E-Turbo 가솔린',
    displacement: '1,341 cc',
    drivetrain: '전륜 / 스위처블 AWD',
    dimension: '4,425 x 1,810 x 1,660 mm',
    curbWeight: '1,365 kg',
  },
  trims: [
    {
      name: 'Premier (프리미어)',
      sub: '11인치 컬러 터치스크린 & 8인치 디지털 클러스터, LED 프로젝션 헤드램프, 파워 테일게이트',
      features: ['11인치 터치스크린', '핸즈프리 파워 테일게이트', '무선 폰 프로젝션', 'LED 프로젝션 램프'],
    },
    {
      name: 'ACTIV (액티브 아웃도어)',
      sub: '오프로드 튜닝 서스펜션 & 하부 스키드 플레이트, 투톤 루프, 어댑티브 크루즈 컨트롤',
      features: ['ACTIV 오프로드 서스펜션', '투톤 루프 & 루프랙', '스위처블 AWD 지원', '어댑티브 크루즈 컨트롤'],
    },
    {
      name: 'RS (랠리 스포츠)',
      sub: '블랙 보타이 & 레드 RS 배지, 투톤 블랙 루프, 19인치 머신드 알로이 휠, D컷 스티어링 휠',
      features: ['RS 블랙 보타이 · 레드 배지', '19인치 머신드 알로이 휠', '투톤 블랙 루프 패키지', '스카이풀 파노라마 선루프'],
    },
  ],
  colors: [
    { name: '퓨어 화이트 투톤 블랙 루프 (RS 대표)', hex: '#f8fafc', code: 'PW2' },
    { name: '스털링 그레이 메탈릭', hex: '#9ca3af', code: 'SG' },
    { name: '모던 블랙', hex: '#0f172a', code: 'MB' },
    { name: '마리나 블루', hex: '#2563eb', code: 'MBL' },
    { name: '피스타치오 카키', hex: '#84cc16', code: 'PK' },
  ],
};

CAR_CATALOG['토요타'] = CAMRY_CONFIG;
CAR_CATALOG['렉서스'] = LEXUS_ES_CONFIG;
CAR_CATALOG['혼다'] = PCX_CONFIG;
CAR_CATALOG['GMC'] = ACADIA_CONFIG;
CAR_CATALOG['캐딜락'] = ESCALADE_CONFIG;
CAR_CATALOG['테슬라'] = MODEL3_HIGHLAND_CONFIG;
CAR_CATALOG['BMW'] = BMW5_CONFIG;
CAR_CATALOG['메르세데스 벤츠'] = BENZ_E_CLASS_CONFIG;
CAR_CATALOG['아우디'] = AUDI_A6_CONFIG;
CAR_CATALOG['기아'] = MORNING_CONFIG;
CAR_CATALOG['BYD'] = BYD_DOLPHIN_CONFIG;
CAR_CATALOG['지커'] = ZEEKR_7X_CONFIG;
CAR_CATALOG['MG'] = MG_ZS_EV_CONFIG;
CAR_CATALOG['위안청'] = YUANCHENG_SEA_CONFIG;
CAR_CATALOG['스카니아'] = SCANIA_TOURING_CONFIG;
CAR_CATALOG['볼보'] = VOLVO_9700_CONFIG;
CAR_CATALOG['만'] = MAN_LIONS_COACH_CONFIG;
CAR_CATALOG['EM오토'] = EM_NO0_CONFIG;

export const CAR_CATALOG_LIST: CarDataConfig[] = [
  CAR_CATALOG['현대'],
  SONATA_CONFIG,
  GRANDEUR_CONFIG,
  TUCSON_CONFIG,
  SANTAFE_CONFIG,
  PALISADE_CONFIG,
  STARIA_CONFIG,
  CASPER_CONFIG,
  SONATA_TAXI_CONFIG,
  UNIVERSE_CONFIG,
  SCANIA_TOURING_CONFIG,
  VOLVO_9700_CONFIG,
  MAN_LIONS_COACH_CONFIG,
  IONIQ5_CONFIG,
  IONIQ6_CONFIG,
  IONIQ9_CONFIG,
  EM_NO0_CONFIG,
  EM_NO1_CONFIG,
  EM_NO2_CONFIG,
  EM_NO3_CONFIG,
  MORNING_CONFIG,
  SELTOS_CONFIG,
  EV4_CONFIG,
  PV5_CONFIG,
  BYD_DOLPHIN_CONFIG,
  BYD_ATTO3_CONFIG,
  BYD_SEALION06_CONFIG,
  BYD_SEAL_CONFIG,
  BYD_SEALION7_CONFIG,
  ZEEKR_7X_CONFIG,
  ZEEKR_007GT_CONFIG,
  MG_ZS_EV_CONFIG,
  YUANCHENG_SEA_CONFIG,
  CAR_CATALOG['르노'],
  GRAND_KOLEOS_CONFIG,
  ARKANA_CONFIG,
  CAR_CATALOG['쉐보레'],
  TRAILBLAZER_CONFIG,
  CAR_CATALOG['뷰익'],
  CAR_CATALOG['포드'],
  CAR_CATALOG['폭스바겐'],
  GOLF_CONFIG,
  ID4_CONFIG,
  ID5_CONFIG,
  CAMRY_CONFIG,
  PRIUS_CONFIG,
  RAV4_CONFIG,
  SIENNA_CONFIG,
  ALPHARD_CONFIG,
  CROWN_CONFIG,
  TACOMA_CONFIG,
  LEXUS_ES_CONFIG,
  LEXUS_RX_CONFIG,
  LEXUS_LX_CONFIG,
  PCX_CONFIG,
  ACCORD_CONFIG,
  CRV_CONFIG,
  PILOT_CONFIG,
  ACADIA_CONFIG,
  SIERRA_CONFIG,
  CANYON_CONFIG,
  HUMMER_EV_CONFIG,
  ESCALADE_CONFIG,
  MODEL3_HIGHLAND_CONFIG,
  MODEL_Y_CONFIG,
  BMW5_CONFIG,
  BMW_X4_CONFIG,
  BMW_I4_CONFIG,
  BENZ_C_CLASS_CONFIG,
  BENZ_E_CLASS_CONFIG,
  BENZ_GLB_CONFIG,
  BENZ_EQS_CONFIG,
  AUDI_A6_CONFIG,
];

export const Showroom: React.FC<ShowroomProps> = ({
  onSuccessNotice,
  onGoToGarage,
  onGoToDev,
  showroomMode: controlledMode,
  onChangeShowroomMode,
  onOpenIntercityBusModal,
}) => {
  const {
    currentUser,
    isDeveloper,
    buyNewCar,
    getModelPriceBreakdown,
    getEffectiveAcquisitionTax,
  } = useSimulationStore();

  const [internalMode, setInternalMode] = useState<'passenger' | 'taxi' | 'intercity_bus'>('passenger');
  const activeMode = controlledMode ?? internalMode;
  const setActiveMode = (mode: 'passenger' | 'taxi' | 'intercity_bus') => {
    if (onChangeShowroomMode) {
      onChangeShowroomMode(mode);
    } else {
      setInternalMode(mode);
    }
  };

  const [selectedBrand, setSelectedBrand] = useState<CarBrand>('현대');
  const [selectedModelIdx, setSelectedModelIdx] = useState<number>(0);
  const [selectedBmwPowertrain, setSelectedBmwPowertrain] = useState<'ICE' | 'EV'>('ICE');
  const [selectedEmPowertrain, setSelectedEmPowertrain] = useState<'ICE' | 'EV'>('ICE');
  const [selectedLexusPowertrain, setSelectedLexusPowertrain] = useState<'HEV' | 'EV'>('HEV');
  const [selectedStariaPowertrain, setSelectedStariaPowertrain] = useState<'ICE' | 'HEV' | 'EV'>('ICE');
  const [selectedTaxiLicenseType, setSelectedTaxiLicenseType] = useState<'개인택시' | '법인택시'>('개인택시');
  const [selectedIntercityLicenseType, setSelectedIntercityLicenseType] = useState<
    '시외직통 우등 (28석)' | '시외직통 프리미엄 (21석)'
  >('시외직통 우등 (28석)');

  const passengerModels = CAR_CATALOG_LIST.filter((c) => {
    if (c.isTaxi) return false;
    if (selectedBrand === '스카니아' || selectedBrand === '볼보' || selectedBrand === '만') return c.brand === selectedBrand;
    return !c.isIntercityBus && c.brand === selectedBrand;
  });
  const taxiModels = CAR_CATALOG_LIST.filter((c) => Boolean(c.isTaxi));
  const intercityBusModels = CAR_CATALOG_LIST.filter((c) => Boolean(c.isIntercityBus));
  const availableModels =
    activeMode === 'taxi'
      ? taxiModels
      : activeMode === 'intercity_bus'
      ? intercityBusModels
      : passengerModels;

  const baseConfig = availableModels[selectedModelIdx] || availableModels[0] || CAR_CATALOG['현대'];
  const currentConfig: CarDataConfig =
    baseConfig.model === 'BMW 5시리즈'
      ? {
          ...baseConfig,
          specs: selectedBmwPowertrain === 'EV' ? BMW5_EV_SPECS : BMW5_GASOLINE_SPECS,
          trims: selectedBmwPowertrain === 'EV' ? BMW5_EV_TRIMS : BMW5_GASOLINE_TRIMS,
        }
      : baseConfig.model === 'EM오토 NO.1'
      ? {
          ...baseConfig,
          specs: selectedEmPowertrain === 'EV' ? EM_NO1_EV_SPECS : EM_NO1_ICE_SPECS,
          trims: selectedEmPowertrain === 'EV' ? EM_NO1_EV_TRIMS : EM_NO1_ICE_TRIMS,
        }
      : baseConfig.model === 'EM오토 NO.0'
      ? {
          ...baseConfig,
          specs: selectedEmPowertrain === 'EV' ? EM_NO0_EV_SPECS : EM_NO0_ICE_SPECS,
          trims: selectedEmPowertrain === 'EV' ? EM_NO0_EV_TRIMS : EM_NO0_ICE_TRIMS,
        }
      : baseConfig.model === 'EM오토 NO.2'
      ? {
          ...baseConfig,
          specs: selectedEmPowertrain === 'EV' ? EM_NO2_EV_SPECS : EM_NO2_ICE_SPECS,
          trims: selectedEmPowertrain === 'EV' ? EM_NO2_EV_TRIMS : EM_NO2_ICE_TRIMS,
        }
      : baseConfig.model === 'EM오토 NO.3'
      ? {
          ...baseConfig,
          specs: selectedEmPowertrain === 'EV' ? EM_NO3_EV_SPECS : EM_NO3_ICE_SPECS,
          trims: selectedEmPowertrain === 'EV' ? EM_NO3_EV_TRIMS : EM_NO3_ICE_TRIMS,
        }
      : baseConfig.model === '렉서스 ES'
      ? {
          ...baseConfig,
          specs: selectedLexusPowertrain === 'EV' ? LEXUS_ES_EV_SPECS : LEXUS_ES_HEV_SPECS,
          trims: selectedLexusPowertrain === 'EV' ? LEXUS_ES_EV_TRIMS : LEXUS_ES_HEV_TRIMS,
        }
      : baseConfig.model === '현대 스타리아'
      ? {
          ...baseConfig,
          specs:
            selectedStariaPowertrain === 'EV'
              ? STARIA_EV_SPECS
              : selectedStariaPowertrain === 'HEV'
              ? STARIA_HEV_SPECS
              : STARIA_ICE_SPECS,
          trims:
            selectedStariaPowertrain === 'EV'
              ? STARIA_EV_TRIMS
              : selectedStariaPowertrain === 'HEV'
              ? STARIA_HEV_TRIMS
              : STARIA_ICE_TRIMS,
        }
      : baseConfig;

  const priceInfo = getModelPriceBreakdown(currentConfig.model);
  const basePrice = priceInfo.basePrice;
  const finalPrice = priceInfo.finalPrice;
  const totalAdjustment = priceInfo.totalAdjustment;
  const activeEvents = priceInfo.activeEvents;

  const [selectedTrim, setSelectedTrim] = useState(
    currentConfig.trims.some((t) => t.name === currentConfig.trims[1]?.name)
      ? currentConfig.trims[1].name
      : currentConfig.trims[0].name
  );
  const [selectedColor, setSelectedColor] = useState(currentConfig.colors[0]);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [customPlateInput, setCustomPlateInput] = useState('');

  // Keep trim/color valid if controlled showroomMode changes externally (e.g. top banner shortcut)
  React.useEffect(() => {
    const targetList =
      activeMode === 'taxi'
        ? CAR_CATALOG_LIST.filter((c) => Boolean(c.isTaxi))
        : activeMode === 'intercity_bus'
        ? CAR_CATALOG_LIST.filter((c) => Boolean(c.isIntercityBus))
        : CAR_CATALOG_LIST.filter((c) => {
            if (c.isTaxi) return false;
            if (selectedBrand === '스카니아' || selectedBrand === '볼보' || selectedBrand === '만') return c.brand === selectedBrand;
            return !c.isIntercityBus && c.brand === selectedBrand;
          });
    const first =
      targetList[0] ||
      CAR_CATALOG[selectedBrand] ||
      CAR_CATALOG_LIST.find((c) => c.brand === selectedBrand) ||
      CAR_CATALOG_LIST[0];
    setSelectedModelIdx(0);
    if (first.model === 'BMW 5시리즈') {
      const trims = selectedBmwPowertrain === 'EV' ? BMW5_EV_TRIMS : BMW5_GASOLINE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === '렉서스 ES') {
      const trims = selectedLexusPowertrain === 'EV' ? LEXUS_ES_EV_TRIMS : LEXUS_ES_HEV_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === '현대 스타리아') {
      const trims =
        selectedStariaPowertrain === 'EV'
          ? STARIA_EV_TRIMS
          : selectedStariaPowertrain === 'HEV'
          ? STARIA_HEV_TRIMS
          : STARIA_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === 'EM오토 NO.1') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO1_EV_TRIMS : EM_NO1_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === 'EM오토 NO.0') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO0_EV_TRIMS : EM_NO0_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === 'EM오토 NO.2') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO2_EV_TRIMS : EM_NO2_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.model === 'EM오토 NO.3') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO3_EV_TRIMS : EM_NO3_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (first.isTaxi || first.isIntercityBus) {
      setSelectedTrim(first.trims[0].name);
    } else {
      setSelectedTrim(first.trims[1] ? first.trims[1].name : first.trims[0].name);
    }
    setSelectedColor(first.colors[0]);
  }, [activeMode]);

  const acqTaxInfo = getEffectiveAcquisitionTax(finalPrice, 'car');
  const totalWithTax = finalPrice + acqTaxInfo.taxAmount;
  const canAfford = isDeveloper || currentUser.balance >= totalWithTax;

  const handleBrandChange = (brand: CarBrand) => {
    setActiveMode('passenger');
    setSelectedBrand(brand);
    setSelectedModelIdx(0);
    const models = CAR_CATALOG_LIST.filter((c) => {
      if (c.isTaxi) return false;
      if (brand === '스카니아' || brand === '볼보' || brand === '만') return c.brand === brand;
      return !c.isIntercityBus && c.brand === brand;
    });
    const firstCfg =
      models[0] ||
      CAR_CATALOG[brand] ||
      CAR_CATALOG_LIST.find((c) => c.brand === brand) ||
      CAR_CATALOG_LIST[0];
    if (firstCfg.model === 'BMW 5시리즈') {
      const trims = selectedBmwPowertrain === 'EV' ? BMW5_EV_TRIMS : BMW5_GASOLINE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === '렉서스 ES') {
      const trims = selectedLexusPowertrain === 'EV' ? LEXUS_ES_EV_TRIMS : LEXUS_ES_HEV_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === '현대 스타리아') {
      const trims =
        selectedStariaPowertrain === 'EV'
          ? STARIA_EV_TRIMS
          : selectedStariaPowertrain === 'HEV'
          ? STARIA_HEV_TRIMS
          : STARIA_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === 'EM오토 NO.1') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO1_EV_TRIMS : EM_NO1_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === 'EM오토 NO.0') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO0_EV_TRIMS : EM_NO0_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === 'EM오토 NO.2') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO2_EV_TRIMS : EM_NO2_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.model === 'EM오토 NO.3') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO3_EV_TRIMS : EM_NO3_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (firstCfg.isTaxi || firstCfg.isIntercityBus) {
      setSelectedTrim(firstCfg.trims[0].name);
    } else {
      setSelectedTrim(firstCfg.trims[1] ? firstCfg.trims[1].name : firstCfg.trims[0].name);
    }
    setSelectedColor(firstCfg.colors[0]);
  };

  const handleSwitchMode = (mode: 'passenger' | 'taxi' | 'intercity_bus') => {
    setActiveMode(mode);
    setSelectedModelIdx(0);
    const list =
      mode === 'taxi'
        ? CAR_CATALOG_LIST.filter((c) => Boolean(c.isTaxi))
        : mode === 'intercity_bus'
        ? CAR_CATALOG_LIST.filter((c) => Boolean(c.isIntercityBus))
        : CAR_CATALOG_LIST.filter((c) => {
            if (c.isTaxi) return false;
            if (selectedBrand === '스카니아' || selectedBrand === '볼보' || selectedBrand === '만') return c.brand === selectedBrand;
            return !c.isIntercityBus && c.brand === selectedBrand;
          });
    const firstCfg =
      list[0] ||
      CAR_CATALOG[selectedBrand] ||
      CAR_CATALOG_LIST.find((c) => c.brand === selectedBrand) ||
      CAR_CATALOG_LIST[0];
    setSelectedTrim(
      firstCfg.isTaxi || firstCfg.isIntercityBus
        ? firstCfg.trims[0].name
        : firstCfg.trims[1]
        ? firstCfg.trims[1].name
        : firstCfg.trims[0].name
    );
    setSelectedColor(firstCfg.colors[0]);
  };

  const handleBmwPowertrainChange = (pt: 'ICE' | 'EV') => {
    setSelectedBmwPowertrain(pt);
    const trims = pt === 'EV' ? BMW5_EV_TRIMS : BMW5_GASOLINE_TRIMS;
    setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
  };

  const handleLexusPowertrainChange = (pt: 'HEV' | 'EV') => {
    setSelectedLexusPowertrain(pt);
    const trims = pt === 'EV' ? LEXUS_ES_EV_TRIMS : LEXUS_ES_HEV_TRIMS;
    setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
  };

  const handleStariaPowertrainChange = (pt: 'ICE' | 'HEV' | 'EV') => {
    setSelectedStariaPowertrain(pt);
    const trims = pt === 'EV' ? STARIA_EV_TRIMS : pt === 'HEV' ? STARIA_HEV_TRIMS : STARIA_ICE_TRIMS;
    setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
  };

  const handleEmPowertrainChange = (pt: 'ICE' | 'EV') => {
    setSelectedEmPowertrain(pt);
    const trims =
      baseConfig.model === 'EM오토 NO.0'
        ? pt === 'EV'
          ? EM_NO0_EV_TRIMS
          : EM_NO0_ICE_TRIMS
        : baseConfig.model === 'EM오토 NO.2'
        ? pt === 'EV'
          ? EM_NO2_EV_TRIMS
          : EM_NO2_ICE_TRIMS
        : baseConfig.model === 'EM오토 NO.3'
        ? pt === 'EV'
          ? EM_NO3_EV_TRIMS
          : EM_NO3_ICE_TRIMS
        : pt === 'EV'
        ? EM_NO1_EV_TRIMS
        : EM_NO1_ICE_TRIMS;
    setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
  };

  const handleModelChange = (idx: number) => {
    setSelectedModelIdx(idx);
    const newCfg = availableModels[idx] || availableModels[0];
    if (newCfg.model === 'EM오토 NO.0') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO0_EV_TRIMS : EM_NO0_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === 'EM오토 NO.1') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO1_EV_TRIMS : EM_NO1_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === 'EM오토 NO.2') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO2_EV_TRIMS : EM_NO2_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === 'EM오토 NO.3') {
      const trims = selectedEmPowertrain === 'EV' ? EM_NO3_EV_TRIMS : EM_NO3_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === 'BMW 5시리즈') {
      const trims = selectedBmwPowertrain === 'EV' ? BMW5_EV_TRIMS : BMW5_GASOLINE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === '렉서스 ES') {
      const trims = selectedLexusPowertrain === 'EV' ? LEXUS_ES_EV_TRIMS : LEXUS_ES_HEV_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.model === '현대 스타리아') {
      const trims =
        selectedStariaPowertrain === 'EV'
          ? STARIA_EV_TRIMS
          : selectedStariaPowertrain === 'HEV'
          ? STARIA_HEV_TRIMS
          : STARIA_ICE_TRIMS;
      setSelectedTrim(trims[1] ? trims[1].name : trims[0].name);
    } else if (newCfg.isTaxi || newCfg.isIntercityBus) {
      setSelectedTrim(newCfg.trims[0].name);
    } else {
      setSelectedTrim(newCfg.trims[1] ? newCfg.trims[1].name : newCfg.trims[0].name);
    }
    setSelectedColor(newCfg.colors[0]);
  };

  const handleBuy = () => {
    setIsPurchasing(true);
    setTimeout(() => {
      const res = buyNewCar(
        currentConfig.brand,
        currentConfig.model,
        selectedColor.name,
        selectedColor.hex,
        selectedTrim,
        customPlateInput.trim() || undefined,
        currentConfig.model === 'BMW 5시리즈'
          ? selectedBmwPowertrain
          : currentConfig.model === '렉서스 ES'
          ? selectedLexusPowertrain
          : currentConfig.model === '현대 스타리아'
          ? selectedStariaPowertrain
          : currentConfig.model === 'EM오토 NO.1' || currentConfig.model === 'EM오토 NO.0' || currentConfig.model === 'EM오토 NO.2' || currentConfig.model === 'EM오토 NO.3'
          ? selectedEmPowertrain
          : undefined,
        currentConfig.isTaxi ? selectedTaxiLicenseType : undefined,
        currentConfig.isIntercityBus ? selectedIntercityLicenseType : undefined
      );

      setIsPurchasing(false);
      if (!res.success) {
        onSuccessNotice(res.message || '차량 구매에 실패했습니다.');
        return;
      }

      const taxSuffix =
        res.taxPaid && res.taxPaid > 0
          ? ` (취득세 ${res.taxPaid.toLocaleString()}원 별도 납부)`
          : '';

      onSuccessNotice(
        currentConfig.isIntercityBus
          ? `🚌 축하합니다! 시외버스 [${currentConfig.model} · ${res.car?.plateNumber}] (${selectedIntercityLicenseType})가 출고되어 내 차고로 입고되었습니다!${taxSuffix}`
          : currentConfig.isTaxi
          ? `🚖 축하합니다! 영업용 택시 [${currentConfig.model} · ${res.car?.plateNumber}] (${selectedTaxiLicenseType})가 출고되어 내 차고로 입고되었습니다!${taxSuffix}`
          : `축하합니다! 신차 [${currentConfig.model} (${res.car?.plateNumber})] 계약이 체결되어 내 차고로 입고되었습니다!${taxSuffix}`
      );
      onGoToGarage();
    }, 400);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Showroom Section Switcher: 일반 신차 구매란 vs 택시 구매란 vs 시외버스 구매란 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => handleSwitchMode('passenger')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all min-h-[44px] ${
              activeMode === 'passenger'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-slate-950/70 text-slate-300 hover:text-white border border-slate-800'
            }`}
          >
            <span>🚗 일반 신차 구매란</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/20 font-mono">
              19브랜드 · {CAR_CATALOG_LIST.filter((c) => !c.isTaxi && !c.isIntercityBus).length}종
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchMode('taxi')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all min-h-[44px] ${
              activeMode === 'taxi'
                ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30'
                : 'bg-amber-950/35 text-amber-300 hover:bg-amber-900/50 border border-amber-500/40'
            }`}
          >
            <span>🚖 택시 구매란</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/20 font-mono font-black">
              영업용 · 현대 쏘나타 택시
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchMode('intercity_bus')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all min-h-[44px] ${
              activeMode === 'intercity_bus'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                : 'bg-rose-950/35 text-rose-300 hover:bg-rose-900/50 border border-rose-500/40'
            }`}
          >
            <span>🚌 시외버스 구매란</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/25 font-mono font-black">
              직통 · 유니버스 / 스카니아 / 볼보 / 만
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {onOpenIntercityBusModal && (
            <button
              type="button"
              onClick={onOpenIntercityBusModal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-rose-500/20 to-cyan-500/20 hover:from-rose-500/35 hover:to-cyan-500/35 border border-rose-400/50 text-rose-200 text-xs font-extrabold transition-all min-h-[40px]"
            >
              <Route className="w-3.5 h-3.5 text-cyan-300" />
              <span>🛣️ 시외버스 노선 개설 (Gemini AI 6정류장)</span>
            </button>
          )}
          <span className="text-[11px] text-slate-400 px-1 hidden xl:inline">
            {activeMode === 'intercity_bus'
              ? '9대 권역 직통 · 출발/목적 포함 6정류장 Gemini 추천 노선 연계'
              : activeMode === 'taxi'
              ? '황색 영업용 번호판 · 빈차 TAXI 루프캡 장착 · 개인/법인 면세 출고'
              : '승용·SUV·스마트카 신차 공식 전시장 (고양특례시 직영)'}
          </span>
        </div>
      </div>

      {/* Brand Selector Segmented Bar (1 Brand = Diverse Models) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          {(activeMode === 'intercity_bus' || activeMode === 'taxi') && (
            <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold block mb-1">
              {activeMode === 'intercity_bus'
                ? '대발해제국 교통국·대한민국 국토부 광역직통 인가 · 시외버스 구매란 (현대 유니버스 · 스카니아 투어링 · 볼보 9700 · 만 라이온스 코치)'
                : '대발해제국 교통국 공식 인가 · 사업용 택시 구매란 (개인택시 · 법인택시 면세 출고)'}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {activeMode === 'intercity_bus'
              ? '🚌 발해·대한민국 시외버스 구매란'
              : activeMode === 'taxi'
              ? '🚖 발해제국 공식 택시 구매란'
              : '자동차 구매'}
          </h1>
        </div>

        {/* Brand switcher buttons (shown in passenger mode) or Taxi / Bus Model Switcher */}
        {activeMode === 'intercity_bus' ? (
          <div className="flex items-center gap-2 p-2 bg-rose-950/25 rounded-2xl border border-rose-500/40 shadow-md flex-wrap">
            <span className="text-xs font-bold text-rose-300 px-2">시외버스 라인업:</span>
            {intercityBusModels.map((cfg, idx) => (
              <button
                key={cfg.model}
                type="button"
                onClick={() => handleModelChange(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all min-h-[44px] ${
                  selectedModelIdx === idx
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
                    : 'bg-slate-900 text-rose-200 hover:bg-slate-800'
                }`}
              >
                <img
                  src={cfg.logo}
                  alt={cfg.brand}
                  referrerPolicy="no-referrer"
                  className={`h-3.5 w-auto object-contain ${
                    cfg.brand === '스카니아' || cfg.brand === '볼보' || cfg.brand === '만'
                      ? 'bg-white/95 rounded px-1 py-0.5'
                      : 'brightness-150'
                  }`}
                />
                <span>{cfg.model}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/25 font-mono">
                  {cfg.model === '만 라이온스 코치'
                    ? 'D2676 470PS'
                    : cfg.model === '볼보 9700'
                    ? 'D11K/D13 460PS'
                    : cfg.model === '스카니아 투어링'
                    ? 'DC13 450PS'
                    : 'D6CC 440PS'}
                </span>
              </button>
            ))}
          </div>
        ) : activeMode === 'taxi' ? (
          <div className="flex items-center gap-2 p-2 bg-amber-950/25 rounded-2xl border border-amber-500/40 shadow-md">
            <span className="text-xs font-bold text-amber-300 px-2">영업용 택시 라인업:</span>
            {taxiModels.map((cfg, idx) => (
              <button
                key={cfg.model}
                type="button"
                onClick={() => handleModelChange(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all min-h-[44px] ${
                  selectedModelIdx === idx
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                    : 'bg-slate-900 text-amber-200 hover:bg-slate-800'
                }`}
              >
                <img
                  src={cfg.logo}
                  alt={cfg.brand}
                  referrerPolicy="no-referrer"
                  className={`h-3.5 w-auto object-contain ${selectedModelIdx === idx ? 'brightness-0' : 'brightness-125'}`}
                />
                <span>{cfg.model}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/15 font-mono">
                  LPG 2.0
                </span>
              </button>
            ))}
          </div>
        ) : (
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-900 rounded-2xl border border-slate-800 shadow-md overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => handleBrandChange('현대')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '현대'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={HYUNDAI_LOGO_PATH}
              alt="현대"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '현대' ? 'brightness-0' : 'brightness-125'
              }`}
            />
            <span>현대</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('EM오토')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === 'EM오토'
                ? 'bg-gradient-to-r from-slate-200 to-cyan-300 text-slate-950 font-black shadow-md shadow-cyan-400/25'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={EM_AUTO_LOGO_PATH}
              alt="EM오토"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>EM오토</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('르노')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '르노'
                ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={RENAULT_LOGO_PATH}
              alt="르노"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '르노' ? 'brightness-0' : 'brightness-125'
              }`}
            />
            <span>르노</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('쉐보레')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '쉐보레'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={CHEVROLET_LOGO_PATH}
              alt="쉐보레"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '쉐보레' ? 'brightness-0' : 'brightness-125'
              }`}
            />
            <span>쉐보레</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('뷰익')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '뷰익'
                ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={BUICK_LOGO_PATH}
              alt="뷰익"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '뷰익' ? 'brightness-0' : 'brightness-125'
              }`}
            />
            <span>뷰익</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('포드')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '포드'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={FORD_LOGO_PATH}
              alt="포드"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '포드' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>포드</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('폭스바겐')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '폭스바겐'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={VOLKSWAGEN_LOGO_PATH}
              alt="폭스바겐"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '폭스바겐' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>폭스바겐</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('토요타')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '토요타'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={TOYOTA_LOGO_PATH}
              alt="토요타"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '토요타' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>토요타</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('렉서스')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '렉서스'
                ? 'bg-slate-100 text-slate-950 shadow-md shadow-white/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={LEXUS_LOGO_PATH}
              alt="렉서스"
              referrerPolicy="no-referrer"
              className={`h-3.5 w-auto object-contain ${
                selectedBrand === '렉서스' ? '' : 'invert brightness-200'
              }`}
            />
            <span>렉서스</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('혼다')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '혼다'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={HONDA_LOGO_PATH}
              alt="혼다"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '혼다' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>혼다</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('GMC')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === 'GMC'
                ? 'bg-red-700 text-white shadow-md shadow-red-700/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={GMC_LOGO_PATH}
              alt="GMC"
              referrerPolicy="no-referrer"
              className={`h-3.5 w-auto object-contain ${
                selectedBrand === 'GMC' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>GMC</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('캐딜락')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '캐딜락'
                ? 'bg-slate-100 text-slate-950 shadow-md shadow-white/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={CADILLAC_LOGO_PATH}
              alt="캐딜락"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>캐딜락</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('테슬라')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '테슬라'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={TESLA_LOGO_PATH}
              alt="테슬라"
              referrerPolicy="no-referrer"
              className={`h-4 w-auto object-contain ${
                selectedBrand === '테슬라' ? 'brightness-150' : 'brightness-125'
              }`}
            />
            <span>테슬라</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('BMW')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === 'BMW'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={BMW_LOGO_PATH}
              alt="BMW"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain"
            />
            <span>BMW</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('메르세데스 벤츠')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '메르세데스 벤츠'
                ? 'bg-slate-200 text-slate-950 shadow-md shadow-white/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={MERCEDES_BENZ_LOGO_PATH}
              alt="메르세데스 벤츠"
              referrerPolicy="no-referrer"
              className="h-4 w-4 object-contain bg-white/95 rounded-full p-0.5"
            />
            <span>메르세데스 벤츠</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('아우디')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '아우디'
                ? 'bg-slate-100 text-slate-950 shadow-md shadow-white/20 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={AUDI_LOGO_PATH}
              alt="아우디"
              referrerPolicy="no-referrer"
              className={`h-3 w-auto object-contain ${
                selectedBrand === '아우디' ? '' : 'invert brightness-200'
              }`}
            />
            <span>아우디</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('기아')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '기아'
                ? 'bg-slate-100 text-slate-950 shadow-md shadow-white/20 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={KIA_LOGO_PATH}
              alt="기아"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>기아</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('BYD')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === 'BYD'
                ? 'bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={BYD_LOGO_PATH}
              alt="BYD"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>BYD</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('지커')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '지커'
                ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={ZEEKR_LOGO_PATH}
              alt="지커"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>지커</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('MG')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === 'MG'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={MG_LOGO_PATH}
              alt="MG"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>MG</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('위안청')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '위안청'
                ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={YUANCHENG_LOGO_PATH}
              alt="위안청"
              referrerPolicy="no-referrer"
              className="h-3.5 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>위안청</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('스카니아')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '스카니아'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={SCANIA_LOGO_PATH}
              alt="스카니아"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>스카니아</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('볼보')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '볼보'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={VOLVO_LOGO_PATH}
              alt="볼보"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain bg-white/95 rounded-full p-0.5"
            />
            <span>볼보</span>
          </button>

          <button
            type="button"
            onClick={() => handleBrandChange('만')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[44px] shrink-0 ${
              selectedBrand === '만'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <img
              src={MAN_LOGO_PATH}
              alt="만(MAN)"
              referrerPolicy="no-referrer"
              className="h-4 w-auto object-contain bg-white/95 rounded px-1 py-0.5"
            />
            <span>만 (MAN)</span>
          </button>
        </div>
        )}
      </div>

      {/* Model Selection Tabs for Brands with Multiple Models */}
      {activeMode === 'passenger' && availableModels.length > 1 && (
        <div className="flex items-center gap-2 p-2 bg-slate-900/90 rounded-2xl border border-cyan-500/40 shadow-lg flex-wrap">
          <span className="text-xs font-bold text-cyan-300 px-2 flex items-center gap-1.5 shrink-0">
            <Car className="w-4 h-4 text-cyan-400" />
            <span>{selectedBrand} 모델 라인업 선택:</span>
          </span>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            {availableModels.map((cfg, idx) => (
              <button
                key={cfg.model}
                type="button"
                onClick={() => handleModelChange(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] shrink-0 ${
                  selectedModelIdx === idx
                    ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                    : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <span>{cfg.model}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950/60 font-mono">
                  {cfg.model === '현대 아이오닉5'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === '현대 아이오닉6'
                    ? '순수 전기 스트림라이너 세단 ⚡'
                    : cfg.model === '현대 아이오닉9'
                    ? '플래그십 3열 전기 SUV ⚡👑'
                    : cfg.model === '현대 아반떼'
                    ? '준중형 세단'
                    : cfg.model === '현대 쏘나타'
                    ? '중형 비즈니스 세단'
                    : cfg.model === '현대 그랜저'
                    ? '플래그십 준대형 세단 👑'
                    : cfg.model === '현대 투싼'
                    ? '글로벌 준중형 SUV'
                    : cfg.model === '현대 싼타페'
                    ? '정통 중형 패밀리 SUV 🏕️'
                    : cfg.model === '현대 팰리세이드'
                    ? '플래그십 대형 SUV 👑'
                    : cfg.model === '현대 스타리아'
                    ? '다목적 MPV (일반·HEV·EV) 🚐'
                    : cfg.model === '현대 캐스퍼'
                    ? '엔트리 경형 SUV 🏕️'
                    : cfg.model === '폭스바겐 아틀라스'
                    ? '대형 7인승 SUV'
                    : cfg.model === '폭스바겐 골프'
                    ? '아이코닉 해치백'
                    : cfg.model === '폭스바겐 ID.4'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === '폭스바겐 ID.5'
                    ? '쿠페형 순수 전기 SUV ⚡'
                    : cfg.model === '르노 그랑 콜레오스'
                    ? '하이브리드 SUV'
                    : cfg.model === '르노 필랑트'
                    ? '플래그십 세단'
                    : cfg.model === '르노 아르카나'
                    ? '쿠페형 하이브리드 SUV'
                    : cfg.model === '토요타 캠리'
                    ? '하이브리드 세단'
                    : cfg.model === '토요타 프리우스'
                    ? '초고연비 5세대 HEV'
                    : cfg.model === '토요타 라브4'
                    ? '글로벌 베스트셀러 HEV SUV 🌿'
                    : cfg.model === '토요타 시에나'
                    ? '프리미엄 미니밴 HEV 🚐'
                    : cfg.model === '토요타 알파드'
                    ? '프리미엄 의전 라운지 HEV 👑'
                    : cfg.model === '토요타 크라운'
                    ? '플래그십 크로스오버 HEV 👑'
                    : cfg.model === '토요타 타코마'
                    ? '오프로드 픽업트럭 🛻'
                    : cfg.model === '혼다 어코드'
                    ? '프리미엄 하이브리드 세단 e:HEV 🌿'
                    : cfg.model === '혼다 CR-V'
                    ? '글로벌 베스트셀러 하이브리드 SUV 🌿'
                    : cfg.model === '혼다 파일럿'
                    ? 'V6 3.5L 8인승 대형 SUV 🏔️'
                    : cfg.model === '기아 모닝'
                    ? '실용 도심형 경차'
                    : cfg.model === '기아 셀토스'
                    ? '글로벌 콤팩트 SUV'
                    : cfg.model === '기아 EV4'
                    ? '순수 전기 세단 ⚡'
                    : cfg.model === '기아 PV5'
                    ? '순수 전기 PBV 밴 ⚡🚐'
                    : cfg.model === 'EM오토 NO.0'
                    ? 'SDV 경형 밴 🚐'
                    : cfg.model === 'EM오토 NO.1'
                    ? 'SDV 경형 세단 🤖'
                    : cfg.model === 'EM오토 NO.2'
                    ? 'SDV 중형 세단 🤖'
                    : cfg.model === 'EM오토 NO.3'
                    ? 'SDV 대형 세단 👑'
                    : cfg.model === 'BYD 돌핀'
                    ? '순수 전기 해치백 ⚡'
                    : cfg.model === 'BYD 아토 3'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === 'BYD 씨라이언 06 DM-i'
                    ? '플러그인 하이브리드 SUV 🔌'
                    : cfg.model === 'BYD 씰'
                    ? '퍼포먼스 전기 세단 ⚡🏎️'
                    : cfg.model === 'BYD 씨라이언 7'
                    ? '순수 전기 쿠페 SUV ⚡'
                    : cfg.model === '지커 7X'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === '지커 007GT'
                    ? '순수 전기 슈팅브레이크 GT ⚡🏎️'
                    : cfg.model === 'MG ZS EV'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === '위안청 쎄아'
                    ? '순수 전기 상용밴 ⚡🚐'
                    : cfg.model === '쉐보레 트랙스 크로스오버'
                    ? '쿠페형 크로스오버 SUV'
                    : cfg.model === '쉐보레 트레일블레이저'
                    ? '정통 AWD 소형 SUV'
                    : cfg.model === '테슬라 모델3 하이랜드'
                    ? '순수 전기 세단 ⚡'
                    : cfg.model === '테슬라 모델 Y'
                    ? '순수 전기 SUV ⚡'
                    : cfg.model === 'BMW X4'
                    ? '쿠페형 스포츠 SUV (SAC) 🏎️'
                    : cfg.model === 'BMW i4'
                    ? '순수 전기 그란 쿠페 ⚡'
                    : cfg.model === '벤츠 C클래스'
                    ? '컴팩트 스포츠 세단 ⭐'
                    : cfg.model === '벤츠 E클래스'
                    ? '럭셔리 비즈니스 세단'
                    : cfg.model === '벤츠 GLB'
                    ? '패밀리 가솔린 SUV ⛽'
                    : cfg.model === '벤츠 EQS'
                    ? '플래그십 전기 세단 ⚡'
                    : cfg.model === 'GMC 아카디아'
                    ? '프로페셔널 대형 SUV'
                    : cfg.model === 'GMC 시에라'
                    ? '풀사이즈 V8 픽업트럭 🛻'
                    : cfg.model === 'GMC 캐니언'
                    ? 'AT4X 오프로드 픽업 🏔️'
                    : cfg.model === 'GMC 허머EV'
                    ? '슈퍼 일렉트릭 SUV ⚡'
                    : cfg.model === '캐딜락 에스컬레이드'
                    ? '아메리칸 플래그십 V8 SUV 👑'
                    : cfg.model === '렉서스 RX'
                    ? '럭셔리 하이브리드 SUV 🌿'
                    : cfg.model === '렉서스 LX'
                    ? '플래그십 풀사이즈 럭셔리 SUV 👑'
                    : '공식 모델'}
                </span>
              </button>
            ))}
            {selectedBrand === '현대' && (
              <>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('taxi')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-amber-400/15 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 transition-all min-h-[40px] shrink-0"
                >
                  <span>🚖 현대 쏘나타 택시</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black">
                    택시구매란 →
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('intercity_bus')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-400/40 transition-all min-h-[40px] shrink-0"
                >
                  <span>🚌 현대 유니버스</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500 text-white font-black">
                    시외버스구매란 →
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      )}


      {/* Model Title & Price Bar with Event Information */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 p-5 rounded-3xl bg-slate-900/60 border border-slate-800">
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <img
              src={currentConfig.logo}
              alt={currentConfig.brand}
              referrerPolicy="no-referrer"
              className={`h-6 w-auto object-contain ${
                currentConfig.brand === '아우디' || currentConfig.brand === '렉서스'
                  ? 'invert brightness-200'
                  : currentConfig.brand === '메르세데스 벤츠'
                  ? 'bg-white/95 p-0.5 rounded-full'
                  : currentConfig.brand === '기아' || currentConfig.brand === 'BYD' || currentConfig.brand === '지커' || currentConfig.brand === 'MG' || currentConfig.brand === '위안청' || currentConfig.brand === '캐딜락' || currentConfig.brand === '스카니아' || currentConfig.brand === '볼보' || currentConfig.brand === '만' || currentConfig.brand === 'EM오토'
                  ? 'bg-white/95 px-2 py-0.5 rounded-md'
                  : 'brightness-125'
              }`}
            />
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              {currentConfig.brand === 'EM오토'
                ? '발해제국-현대자동차 합작 브랜드 · EM오토(이엠오토)'
                : `${currentConfig.brand} 독점 라인업`}
            </span>
            {currentConfig.brand === 'EM오토' && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-[10px] font-bold">
                {currentConfig.model === 'EM오토 NO.0'
                  ? '🤖 소프트웨어 중심 스마트카 (SDV 경형 밴)'
                  : currentConfig.model === 'EM오토 NO.2'
                  ? '🤖 소프트웨어 중심 스마트카 (SDV 중형 세단)'
                  : currentConfig.model === 'EM오토 NO.3'
                  ? '👑 소프트웨어 중심 스마트카 (SDV 대형 플래그십 세단)'
                  : '🤖 소프트웨어 중심 스마트카 (SDV 경형 세단)'}
              </span>
            )}
            {activeEvents.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold animate-pulse">
                개발자 이벤트 적용 중
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {currentConfig.model}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">{currentConfig.tagline}</p>

          {/* Active Event Badges */}
          {activeEvents.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {activeEvents.map((evt) => (
                <div
                  key={evt.id}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold border flex items-center gap-1.5 ${
                    evt.priceChangeType === 'decrease'
                      ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300'
                      : 'bg-amber-950/70 border-amber-500/50 text-amber-300'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>[{evt.badge}] {evt.title}</span>
                  <span className="font-mono text-[11px] underline">
                    {evt.priceChangeType === 'decrease' ? '할인' : '인상'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Official & Event Price Box */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col items-start md:items-end shrink-0 shadow-inner">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>
              {activeEvents.length > 0 ? '이벤트 적용 최종 신차 출고가' : '황제 고시 신차 출고가'}
            </span>
            {isDeveloper && (
              <button
                onClick={onGoToDev}
                className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
              >
                <Sliders className="w-3 h-3" />
                <span>황제 국정·이벤트 통제</span>
              </button>
            )}
          </div>

          {/* If there's an active adjustment, show base price crossed out */}
          {totalAdjustment !== 0 && (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm line-through text-slate-500 font-mono">
                정가 {basePrice.toLocaleString()}원
              </span>
              <span
                className={`text-xs font-bold px-1.5 py-0.5 rounded font-mono ${
                  totalAdjustment < 0
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    : 'bg-rose-950 text-rose-400 border border-rose-500/40'
                }`}
              >
                {totalAdjustment < 0 ? `${totalAdjustment.toLocaleString()}원` : `+${totalAdjustment.toLocaleString()}원`}
              </span>
            </div>
          )}

          <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono tabular-nums tracking-tight mt-0.5">
            {finalPrice.toLocaleString()}
            <span className="text-base text-slate-300 ml-1 font-sans font-normal">원</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5">
            {totalAdjustment !== 0
              ? '개발자 이벤트 프로모션 반영가 · 공식 탁송료 포함'
              : '개별소비세 환급 기준 · 공식 탁송료 포함'}
          </span>
        </div>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Big Car Visual & Specs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Visual Display */}
          <div className="relative group rounded-3xl overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-2xl p-4 sm:p-7">
            {currentConfig.isTaxi && (
              <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-lg">
                  <span>🚖 택시 구매란 · 빈차 TAXI & 황색 번호판 장착</span>
                </span>
              </div>
            )}
            {currentConfig.isIntercityBus && (
              <div className="absolute top-5 left-5 z-10 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-black flex items-center gap-1.5 shadow-lg">
                  <span>🚌 시외버스 구매란 · 9대 권역 6정류장 시외직통 인가</span>
                </span>
              </div>
            )}

            <div className="aspect-[16/9] w-full flex items-center justify-center relative overflow-hidden rounded-2xl bg-black/40">
              <img
                src={currentConfig.image}
                alt={currentConfig.model}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300 pointer-events-none">
                <span className="font-semibold text-white">{currentConfig.model}</span>
                <span className="font-mono text-cyan-300">{selectedColor.name}</span>
              </div>
            </div>

            {/* Quick Spec Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t border-slate-800/80">
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>최고 출력</span>
                </div>
                <div className="text-base font-bold text-white font-mono tabular-nums">
                  {currentConfig.specs.power}
                </div>
                <span className="text-[10px] text-slate-500">{currentConfig.specs.powerSub}</span>
              </div>

              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Fuel className="w-3.5 h-3.5 text-emerald-400" />
                  <span>복합 연비</span>
                </div>
                <div className="text-base font-bold text-white font-mono tabular-nums">
                  {currentConfig.specs.fuelEco}
                </div>
                <span className="text-[10px] text-slate-500">{currentConfig.specs.fuelEcoSub}</span>
              </div>

              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                  <span>최대 토크</span>
                </div>
                <div className="text-base font-bold text-white font-mono tabular-nums">
                  {currentConfig.specs.torque}
                </div>
                <span className="text-[10px] text-slate-500">{currentConfig.specs.torqueSub}</span>
              </div>

              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  <span>변속 시스템</span>
                </div>
                <div className="text-base font-bold text-white font-mono truncate">
                  {currentConfig.specs.transmission}
                </div>
                <span className="text-[10px] text-slate-500">{currentConfig.specs.transmissionSub}</span>
              </div>
            </div>
          </div>

          {/* Technical Specs Detail Card */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-xs space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              <span>{currentConfig.model} 표준 제원 요약</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 text-slate-300">
              <div>
                <span className="text-slate-500">엔진 파워트레인:</span> {currentConfig.specs.engineType}
              </div>
              <div>
                <span className="text-slate-500">배기량:</span> {currentConfig.specs.displacement}
              </div>
              <div>
                <span className="text-slate-500">구동 방식:</span> {currentConfig.specs.drivetrain}
              </div>
              <div>
                <span className="text-slate-500">전장x전폭x전고:</span> {currentConfig.specs.dimension}
              </div>
              <div>
                <span className="text-slate-500">공차 중량:</span> {currentConfig.specs.curbWeight}
              </div>
              <div>
                <span className="text-slate-500">제조사:</span> {currentConfig.brand}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Configurator & Purchase Module (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center justify-between">
              <span>{currentConfig.model} 맞춤 출고</span>
              <span className="text-xs font-mono text-cyan-400">{currentConfig.brand} 정식 인증</span>
            </h2>

            {/* Taxi Commercial License Type Selector (개인택시 / 법인택시) */}
            {currentConfig.isTaxi && (
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-amber-950/30 border border-amber-400/50">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center justify-between gap-2 flex-wrap">
                  <span>00. 영업용 택시 면허 구분</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black font-mono">
                    황색 번호판 발급
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTaxiLicenseType('개인택시')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedTaxiLicenseType === '개인택시'
                        ? 'bg-amber-400/20 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black">🚖 개인택시</div>
                    <span className="text-[10px] text-slate-300 block mt-0.5">
                      고양특례시 개인운송 면허
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTaxiLicenseType('법인택시')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedTaxiLicenseType === '법인택시'
                        ? 'bg-amber-400/20 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black">🏢 법인택시</div>
                    <span className="text-[10px] text-slate-300 block mt-0.5">
                      발해운수·고양교통 소속
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Intercity Bus Commercial License Type & Route Planner Shortcut */}
            {currentConfig.isIntercityBus && (
              <div className="space-y-3 p-3.5 rounded-2xl bg-rose-950/30 border border-rose-500/45">
                <label className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center justify-between gap-2 flex-wrap">
                  <span>00. 시외직통버스 운행 면허 & 객실 등급</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500 text-white font-black font-mono">
                    9대 권역 · 6정류장 직통
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedIntercityLicenseType('시외직통 우등 (28석)')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedIntercityLicenseType === '시외직통 우등 (28석)'
                        ? 'bg-rose-500/20 border-rose-400 text-white shadow-md shadow-rose-500/15'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black">🚌 시외직통 우등 (28석)</div>
                    <span className="text-[10px] text-slate-300 block mt-0.5">
                      2+1 우등 리클라이닝 시트
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIntercityLicenseType('시외직통 프리미엄 (21석)')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedIntercityLicenseType === '시외직통 프리미엄 (21석)'
                        ? 'bg-rose-500/20 border-rose-400 text-white shadow-md shadow-rose-500/15'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black">👑 시외직통 프리미엄 (21석)</div>
                    <span className="text-[10px] text-slate-300 block mt-0.5">
                      황실 일등석 독립 부스
                    </span>
                  </button>
                </div>

                {onOpenIntercityBusModal && (
                  <button
                    type="button"
                    onClick={onOpenIntercityBusModal}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-cyan-500/50 text-cyan-300 text-xs font-black flex items-center justify-center gap-2 transition-colors"
                  >
                    <Bus className="w-4 h-4 text-rose-400" />
                    <span>✨ Gemini AI로 6정류장 시외버스 노선 개설하기 →</span>
                  </button>
                )}
              </div>
            )}

            {/* EM Auto Software-Defined Smart Car Powertrain Selector (반-SW 내연기관 / 완전-SW 순수전기) */}
            {(currentConfig.model === 'EM오토 NO.1' || currentConfig.model === 'EM오토 NO.0' || currentConfig.model === 'EM오토 NO.2' || currentConfig.model === 'EM오토 NO.3') && (
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950/85 border border-cyan-500/45">
                <label className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center justify-between gap-2 flex-wrap">
                  <span>00. 소프트웨어 중심 스마트카 옵션 (SDV)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 font-mono">
                    {selectedEmPowertrain === 'EV'
                      ? '⚡ 순수전기 (완전 소프트웨어 형태)'
                      : '⛽ 내연기관 (반 소프트웨어 개입)'}
                  </span>
                </label>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {currentConfig.model === 'EM오토 NO.0'
                    ? '발해제국-현대자동차 합작 하이루프 경형 스마트 밴으로, 주행 제어 아키텍처를 선택할 수 있습니다.'
                    : currentConfig.model === 'EM오토 NO.2'
                    ? '발해제국-현대자동차 합작 프리미엄 중형 스마트 세단으로, 주행 제어 아키텍처를 선택할 수 있습니다.'
                    : currentConfig.model === 'EM오토 NO.3'
                    ? '발해제국-현대자동차 합작 플래그십 대형 스마트 세단으로, 주행 제어 아키텍처를 선택할 수 있습니다.'
                    : '발해제국-현대자동차 합작 경형 스마트 세단으로, 주행 제어 아키텍처를 선택할 수 있습니다.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleEmPowertrainChange('ICE')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedEmPowertrain === 'ICE'
                        ? 'bg-amber-500/15 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>⛽ 내연기관 (반 소프트웨어)</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {currentConfig.model === 'EM오토 NO.3'
                        ? 'Semi-SDV · 2.5 터보 + SW 전자 개입 보조'
                        : currentConfig.model === 'EM오토 NO.2'
                        ? 'Semi-SDV · 1.6 터보 + SW 전자 개입 보조'
                        : 'Semi-SDV · 1.0 터보 + SW 전자 개입 보조'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEmPowertrainChange('EV')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedEmPowertrain === 'EV'
                        ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md shadow-cyan-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>⚡ 순수전기 (완전 소프트웨어)</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Full-SDV · 100% 통합 SW 구동 · OTA
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Lexus ES Powertrain Selector (하이브리드 / 전기 선택 가능) */}
            {currentConfig.model === '렉서스 ES' && (
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-600/60">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center justify-between">
                  <span>00. 파워트레인 선택 (하이브리드 / 순수 전기)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-mono">
                    {selectedLexusPowertrain === 'EV' ? '⚡ 순수 전기 (ES 350e/500e)' : '🌿 하이브리드 (ES 300h/350h)'}
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleLexusPowertrainChange('HEV')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedLexusPowertrain === 'HEV'
                        ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-md shadow-emerald-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>🌿 하이브리드</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      ES 300h / 350h (17.8km/L · 주유소)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLexusPowertrainChange('EV')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedLexusPowertrain === 'EV'
                        ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md shadow-cyan-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>⚡ 순수 전기</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      ES 350e / 500e (5.5km/kWh · 충전소)
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* BMW 5 Series Powertrain Selector (가솔린 / 전기 선택 가능) */}
            {currentConfig.model === 'BMW 5시리즈' && (
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950/80 border border-blue-500/40">
                <label className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center justify-between">
                  <span>00. 파워트레인 선택 (가솔린 / 전기)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-200 font-mono">
                    {selectedBmwPowertrain === 'EV' ? '⚡ 순수 전기 (i5)' : '⛽ 가솔린 터보'}
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBmwPowertrainChange('ICE')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedBmwPowertrain === 'ICE'
                        ? 'bg-amber-500/15 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>⛽ 가솔린</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      520i / 530i 터보 (주유소 이용)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBmwPowertrainChange('EV')}
                    className={`p-3 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedBmwPowertrain === 'EV'
                        ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md shadow-cyan-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <span>⚡ 순수 전기</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      BMW i5 EV (전기충전소 이용)
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Hyundai Staria Powertrain Selector (일반 / 하이브리드 / 순수 전기 3종 선택) */}
            {currentConfig.model === '현대 스타리아' && (
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950/80 border border-cyan-500/40">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center justify-between">
                  <span>00. 파워트레인 선택 (일반 / 하이브리드 / 전기)</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-mono">
                    {selectedStariaPowertrain === 'EV'
                      ? '⚡ 순수 전기 (스타리아 EV)'
                      : selectedStariaPowertrain === 'HEV'
                      ? '🌿 1.6 터보 하이브리드'
                      : '⛽ 일반 (2.2 디젤 / 3.5 LPi)'}
                  </span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleStariaPowertrainChange('ICE')}
                    className={`p-2.5 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedStariaPowertrain === 'ICE'
                        ? 'bg-amber-500/15 border-amber-400 text-white shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1">
                      <span>⛽ 일반</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      디젤/LPi (10.8km/L · 주유)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStariaPowertrainChange('HEV')}
                    className={`p-2.5 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedStariaPowertrain === 'HEV'
                        ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-md shadow-emerald-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1">
                      <span>🌿 하이브리드</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      1.6T HEV (13.0km/L · 주유)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStariaPowertrainChange('EV')}
                    className={`p-2.5 rounded-xl border text-left transition-all min-h-[48px] ${
                      selectedStariaPowertrain === 'EV'
                        ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-md shadow-cyan-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1">
                      <span>⚡ 순수 전기</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      800V EV (4.7km/kWh · 충전)
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* 1. Trim Selection */}
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                01. 트림 (Trim) 선택
              </label>
              <div className="space-y-2.5">
                {currentConfig.trims.map((t) => {
                  const isSelected = selectedTrim === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setSelectedTrim(t.name)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-all min-h-[44px] ${
                        isSelected
                          ? 'bg-cyan-950/40 border-cyan-500 text-white shadow-md shadow-cyan-950/50'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-white">{t.name}</span>
                        {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                      </div>
                      <p className="text-xs text-slate-400 leading-snug">{t.sub}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {t.features.map((f) => (
                          <span
                            key={f}
                            className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Color Selection (Touch friendly $\ge 44px$) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  02. 외장 컬러
                </label>
                <span className="text-xs font-medium text-white">{selectedColor.name}</span>
              </div>
              <div className="flex items-center gap-3.5 flex-wrap">
                {currentConfig.colors.map((c) => {
                  const isSelected = selectedColor.name === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`relative w-12 h-12 min-h-[48px] min-w-[48px] rounded-full border-2 transition-transform flex items-center justify-center ${
                        isSelected
                          ? 'scale-110 border-cyan-400 shadow-lg shadow-cyan-500/20'
                          : 'border-slate-700 hover:border-slate-500'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {isSelected && (
                        <Check
                          className={`w-5 h-5 ${
                            c.hex === '#f8fafc' ? 'text-black' : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Custom License Plate (Optional) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-400">
                  {currentConfig.isIntercityBus
                    ? '시외버스 영업용 번호판 지정 (선택 사항)'
                    : currentConfig.isTaxi
                    ? '영업용 황색 번호판 지정 (선택 사항)'
                    : '희망 번호판 (선택 사항)'}
                </label>
                <span className="text-[11px] text-slate-500">
                  {currentConfig.isIntercityBus
                    ? '미입력 시 고양70~79 바/사/아/자 랜덤 발급'
                    : currentConfig.isTaxi
                    ? '미입력 시 고양 바/사/아/자 랜덤 발급'
                    : '미입력 시 랜덤 생성'}
                </span>
              </div>
              <input
                type="text"
                value={customPlateInput}
                onChange={(e) => setCustomPlateInput(e.target.value)}
                placeholder={
                  currentConfig.isIntercityBus
                    ? '예: 고양70사 7701 / 경기70아 8200'
                    : currentConfig.isTaxi
                    ? '예: 서울23차 3389 / 고양31바 4820'
                    : '예: 77발 7777'
                }
                maxLength={12}
                className={`w-full px-4 py-2.5 rounded-xl focus:outline-none text-sm font-mono min-h-[44px] border ${
                  currentConfig.isTaxi || currentConfig.isIntercityBus
                    ? 'bg-amber-400/95 border-amber-300 text-slate-950 placeholder-slate-700 font-black'
                    : 'bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-400'
                }`}
              />
            </div>

            {/* Price & Balance Summary */}
            <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>내 현재 보유 자금</span>
                <span className="font-mono text-white tabular-nums">
                  {isDeveloper ? '∞ 무한대 (황제 국고)' : `${currentUser.balance.toLocaleString()}원`}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  {currentConfig.isIntercityBus
                    ? '시외버스 출고 차량 가격'
                    : currentConfig.isTaxi
                    ? '택시 출고 차량 가격'
                    : '신차 차량 가격'}
                </span>
                <span className="font-mono text-cyan-400 font-semibold tabular-nums">
                  -{finalPrice.toLocaleString()}원
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>신차 취득세 ({acqTaxInfo.effectiveRatePct}%)</span>
                <span className="font-mono text-amber-300 font-semibold tabular-nums">
                  {acqTaxInfo.taxAmount > 0 ? `-${acqTaxInfo.taxAmount.toLocaleString()}원` : '0원 (면세)'}
                </span>
              </div>
              <div className="border-t border-slate-800 pt-2 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">구매 후 예상 잔액</span>
                <span
                  className={`font-mono font-bold text-sm tabular-nums ${
                    canAfford ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {isDeveloper
                    ? '∞ 무한대 (황제)'
                    : canAfford
                    ? `${(currentUser.balance - totalWithTax).toLocaleString()}원`
                    : '잔액 부족'}
                </span>
              </div>
            </div>

            {/* Purchase CTA */}
            {canAfford ? (
              <button
                type="button"
                onClick={handleBuy}
                disabled={isPurchasing}
                className={`w-full py-4 px-6 font-extrabold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 text-base active:scale-[0.99] min-h-[48px] ${
                  currentConfig.isIntercityBus
                    ? 'bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white shadow-rose-500/25'
                    : currentConfig.isTaxi
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/25'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/25'
                }`}
              >
                <Car className="w-5 h-5" />
                <span>
                  {isPurchasing
                    ? '출고 처리 및 차고 등록 중...'
                    : currentConfig.isIntercityBus
                    ? `🚌 ${currentConfig.model} (${selectedIntercityLicenseType}) 구매하기 (${finalPrice.toLocaleString()}원)`
                    : currentConfig.isTaxi
                    ? `🚖 ${currentConfig.model} (${selectedTaxiLicenseType}) 구매하기 (${finalPrice.toLocaleString()}원)`
                    : `${currentConfig.model} 신차 구매하기 (${finalPrice.toLocaleString()}원)`}
                </span>
              </button>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled
                  className="w-full py-3.5 px-6 bg-slate-800 text-slate-500 font-bold rounded-2xl cursor-not-allowed text-sm min-h-[48px]"
                >
                  자금이 부족합니다 ({currentUser.balance.toLocaleString()}원 보유)
                </button>
                <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded-xl text-xs text-amber-300 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">황제 폐하께 하사금을 청원하세요!</p>
                    <p className="text-amber-400/80 mt-0.5">
                      황제 폐하께서 [황제 집무실]에서 시민들에게 하사금(월급)을 지급하시면 자금이 충전됩니다.
                    </p>
                    <button
                      type="button"
                      onClick={onGoToDev}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white bg-amber-600/80 hover:bg-amber-500 px-3 py-1.5 rounded-lg min-h-[36px]"
                    >
                      <span>황제 집무실로 이동하기</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
