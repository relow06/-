import {
  ObanggiFlagColor,
  SajuFiveElements,
  SajuSummary,
  ShamanHouseInfo,
  TarotCardDrawn,
} from '../types';

export const SHAMAN_FORTUNE_HOUSES: ShamanHouseInfo[] = [
  {
    id: 'house-baekho-shindang',
    name: '정발산 백호신당 (일산구)',
    masterName: '백호천녀 만신',
    specialty: '오방기 신점 · 공수 · 액막이 부적',
    district: '일산구',
    address: '발해제국 일산구 정발산로 42 (정발산 숲길)',
    lat: 37.6584,
    lng: 126.7745,
    feeKRW: 30000,
    badge: '신점·부적',
    accentColor: '#f43f5e',
  },
  {
    id: 'house-bamridan-tarot',
    name: '밤리단길 달빛 사주·타로',
    masterName: '루나 마스터',
    specialty: '78/22 메이저 타로 · 연애·인연 궁합',
    district: '일산구',
    address: '발해제국 일산구 일산로 380번길 18 (밤리단길)',
    lat: 37.6652,
    lng: 126.7834,
    feeKRW: 20000,
    badge: '타로·궁합',
    accentColor: '#a855f7',
  },
  {
    id: 'house-haengju-myeongri',
    name: '행주산성 천지명리관',
    masterName: '청운 도사',
    specialty: '정통 사주팔자 · 60갑자 · 대운·재물운',
    district: '덕양구',
    address: '발해제국 덕양구 행주로 15번길 89 (행주산성 앞)',
    lat: 37.5968,
    lng: 126.8245,
    feeKRW: 25000,
    badge: '사주·명리',
    accentColor: '#f59e0b',
  },
  {
    id: 'house-daehwa-yongsin',
    name: '대화동 용신 보살집',
    masterName: '용화 보살',
    specialty: '차량 안전고사 · 부동산 매매운 · 사업운',
    district: '일산구',
    address: '발해제국 일산구 중앙로 1560 (대화역 인근)',
    lat: 37.6758,
    lng: 126.7488,
    feeKRW: 35000,
    badge: '안전·재물',
    accentColor: '#06b6d4',
  },
];

export const FORTUNE_TOPICS = [
  '오늘의 총운 & 제국 기운',
  '재물·주식·부동산 매매운',
  '연애·인연·캐릭터 궁합',
  '직장·사업·관직 승진운',
  '신차 출고 & 고양시 안전운전',
] as const;

export const EARTHLY_HOURS = [
  { id: 'unknown', label: '시간 모름 (삼주 풀이)', branchIdx: 0, branchName: '자시(예비)' },
  { id: 'ja', label: '자시 (23:30~01:29)', branchIdx: 0, branchName: '자(子)' },
  { id: 'chuk', label: '축시 (01:30~03:29)', branchIdx: 1, branchName: '축(丑)' },
  { id: 'in', label: '인시 (03:30~05:29)', branchIdx: 2, branchName: '인(寅)' },
  { id: 'myo', label: '묘시 (05:30~07:29)', branchIdx: 3, branchName: '묘(卯)' },
  { id: 'jin', label: '진시 (07:30~09:29)', branchIdx: 4, branchName: '진(辰)' },
  { id: 'sa', label: '사시 (09:30~11:29)', branchIdx: 5, branchName: '사(巳)' },
  { id: 'o', label: '오시 (11:30~13:29)', branchIdx: 6, branchName: '오(午)' },
  { id: 'mi', label: '미시 (13:30~15:29)', branchIdx: 7, branchName: '미(未)' },
  { id: 'sin', label: '신시 (15:30~17:29)', branchIdx: 8, branchName: '신(申)' },
  { id: 'yu', label: '유시 (17:30~19:29)', branchIdx: 9, branchName: '유(酉)' },
  { id: 'sul', label: '술시 (19:30~21:29)', branchIdx: 10, branchName: '술(戌)' },
  { id: 'hae', label: '해시 (21:30~23:29)', branchIdx: 11, branchName: '해(亥)' },
] as const;

export interface MajorArcanaTemplate {
  id: number;
  numeral: string;
  nameKr: string;
  nameEn: string;
  emoji: string;
  uprightKeywords: string[];
  reversedKeywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
}

export const MAJOR_ARCANA_CARDS: MajorArcanaTemplate[] = [
  {
    id: 0,
    numeral: '0',
    nameKr: '바보',
    nameEn: 'The Fool',
    emoji: '🦋',
    uprightKeywords: ['새로운 시작', '자유로운 도전', '설렘'],
    reversedKeywords: ['성급함', '준비 부족', '방심 주의'],
    uprightMeaning: '두려움 없이 새로운 길이나 첫 거래, 새 드라이브 코스에 도전하면 뜻밖의 행운이 열립니다.',
    reversedMeaning: '충동적인 지출이나 확인 없는 계약은 피하고 한 박자 숨을 고르는 것이 좋습니다.',
  },
  {
    id: 1,
    numeral: 'I',
    nameKr: '마법사',
    nameEn: 'The Magician',
    emoji: '🪄',
    uprightKeywords: ['창조력', '실행력', '기회 포착'],
    reversedKeywords: ['실력 발휘 지연', '과장 주의', '망설임'],
    uprightMeaning: '당신이 가진 재능과 자원이 빛을 발하는 때입니다. 계획했던 사업이나 거래가 술술 풀립니다.',
    reversedMeaning: '말보다 행동이 필요한 시기입니다. 허황된 제안에 현혹되지 않도록 꼼꼼히 따져보세요.',
  },
  {
    id: 2,
    numeral: 'II',
    nameKr: '여사제',
    nameEn: 'The High Priestess',
    emoji: '🌙',
    uprightKeywords: ['직관', '지혜', '내면의 통찰'],
    reversedKeywords: ['속마음 숨김', '예민함', '비밀 노출'],
    uprightMeaning: '조용히 흐름을 관망하며 직감을 믿으세요. 겉으로 드러나지 않은 핵심 단서가 보입니다.',
    reversedMeaning: '감정에 치우쳐 판단이 흐려질 수 있습니다. 주변의 조언을 객관적으로 들어보세요.',
  },
  {
    id: 3,
    numeral: 'III',
    nameKr: '여황제',
    nameEn: 'The Empress',
    emoji: '👑',
    uprightKeywords: ['풍요', '결실', '화목한 인연'],
    reversedKeywords: ['과소비 경계', '정체', '자기돌봄 필요'],
    uprightMeaning: '재물과 애정이 풍성하게 차오르는 대길의 카드입니다. 부동산·생활의 안정과 기쁨이 따릅니다.',
    reversedMeaning: '체력 소모나 과도한 욕심으로 균형이 흔들릴 수 있으니 여유로운 휴식이 필요합니다.',
  },
  {
    id: 4,
    numeral: 'IV',
    nameKr: '황제',
    nameEn: 'The Emperor',
    emoji: '🦁',
    uprightKeywords: ['권위', '리더십', '단단한 기반'],
    reversedKeywords: ['고집', '융통성 부족', '압박감'],
    uprightMeaning: '대발해제국의 기상처럼 흔들리지 않는 추진력으로 목표를 쟁취하고 큰 책임을 완수합니다.',
    reversedMeaning: '지나친 독단은 갈등을 부를 수 있습니다. 동료·캐릭터와의 호흡을 맞춰보세요.',
  },
  {
    id: 5,
    numeral: 'V',
    nameKr: '교황',
    nameEn: 'The Hierophant',
    emoji: '📜',
    uprightKeywords: ['조언', '전통', '신뢰할 귀인'],
    reversedKeywords: ['틀 깨기', '고정관념 탈피', '독자 노선'],
    uprightMeaning: '윗사람이나 경험 많은 귀인의 도움으로 막혀 있던 일의 해법을 얻게 됩니다.',
    reversedMeaning: '기존 방식만 고집하기보다 나만의 새로운 아이디어를 과감히 시도할 때 돌파구가 열립니다.',
  },
  {
    id: 6,
    numeral: 'VI',
    nameKr: '연인',
    nameEn: 'The Lovers',
    emoji: '💞',
    uprightKeywords: ['조화', '인연', '최선의 선택'],
    reversedKeywords: ['갈등', '선택 유보', '오해'],
    uprightMeaning: '소중한 인연이나 파트너·캐릭터와의 시너지가 최고조에 달합니다. 마음이 이끄는 선택이 길합니다.',
    reversedMeaning: '사소한 오해가 쌓이지 않도록 진솔한 대화가 필요합니다. 결정을 하루 미루는 것도 방법입니다.',
  },
  {
    id: 7,
    numeral: 'VII',
    nameKr: '전차',
    nameEn: 'The Chariot',
    emoji: '🚘',
    uprightKeywords: ['돌진', '승리', '순조로운 이동'],
    reversedKeywords: ['과속 주의', '방향 재점검', '제동 필요'],
    uprightMeaning: '거침없이 앞으로 나아가는 전차처럼 주행, 배달, 사업 계약 모두 빠른 승리를 거둡니다.',
    reversedMeaning: '무리한 속도전보다는 안전 운전과 정비 점검에 신경 써야 손실을 막을 수 있습니다.',
  },
  {
    id: 8,
    numeral: 'VIII',
    nameKr: '힘',
    nameEn: 'Strength',
    emoji: '🐯',
    uprightKeywords: ['인내', '부드러운 카리스마', '극복'],
    reversedKeywords: ['자신감 저하', '감정 기복', '피로'],
    uprightMeaning: '부드러움으로 강함을 이기는 기운입니다. 어려운 협상이나 난관도 끈기 있게 풀어냅니다.',
    reversedMeaning: '스스로를 너무 몰아세우지 마세요. 차분히 에너지를 충전하면 금세 기운을 되찾습니다.',
  },
  {
    id: 9,
    numeral: 'IX',
    nameKr: '은둔자',
    nameEn: 'The Hermit',
    emoji: '🏮',
    uprightKeywords: ['성찰', '지혜 탐구', '차분한 정리'],
    reversedKeywords: ['고립 경계', '소통 필요', '지나친 고민'],
    uprightMeaning: '혼자만의 사색 속에서 가장 현명한 해답을 찾게 됩니다. 내실을 다지기에 최적의 날입니다.',
    reversedMeaning: '혼자 끙끙 앓기보다 신뢰하는 사람이나 동료와 생각을 나누면 의외로 쉽게 풀립니다.',
  },
  {
    id: 10,
    numeral: 'X',
    nameKr: '운명의 수레바퀴',
    nameEn: 'Wheel of Fortune',
    emoji: '🎡',
    uprightKeywords: ['대반전', '행운의 전환점', '타이밍'],
    reversedKeywords: ['변수 주의', '잠시의 지연', '순응'],
    uprightMeaning: '기다리던 행운의 흐름이 돌아옵니다! 뜻밖의 횡재수나 반가운 소식이 문 앞까지 왔습니다.',
    reversedMeaning: '예상치 못한 작은 변수가 생길 수 있으나, 흐름이 지나가면 다시 안정되니 침착하세요.',
  },
  {
    id: 11,
    numeral: 'XI',
    nameKr: '정의',
    nameEn: 'Justice',
    emoji: '⚖️',
    uprightKeywords: ['공정', '정직한 대가', '계약 성사'],
    reversedKeywords: ['불균형', '서류 재확인', '편향 주의'],
    uprightMeaning: '땀 흘린 만큼 정확한 보상이 돌아옵니다. 계약·법무·세금 관련 처리가 깔끔하게 마무리됩니다.',
    reversedMeaning: '계약 조건이나 이해관계를 한 번 더 꼼꼼히 따져봐야 손해를 보지 않습니다.',
  },
  {
    id: 12,
    numeral: 'XII',
    nameKr: '매달린 사람',
    nameEn: 'The Hanged Man',
    emoji: '🔮',
    uprightKeywords: ['발상의 전환', '잠시의 멈춤', '깊은 깨달음'],
    reversedKeywords: ['무의미한 고집', '답답함 해소 임박', '출구'],
    uprightMeaning: '관점을 180도 바꾸어 바라보면 막혀 있던 문제에서 완전히 새로운 기회가 발견됩니다.',
    reversedMeaning: '이제 기다림의 시간이 끝나가고 있습니다. 미련을 버리고 다음 단계로 움직이세요.',
  },
  {
    id: 13,
    numeral: 'XIII',
    nameKr: '죽음 (변화)',
    nameEn: 'Death',
    emoji: '🌒',
    uprightKeywords: ['완전한 쇄신', '구습 청산', '새 출발'],
    reversedKeywords: ['변화 거부', '미련', '정체'],
    uprightMeaning: '낡은 것을 정리하고 완전히 새로운 국면으로 넘어가는 강렬한 재탄생의 징조입니다.',
    reversedMeaning: '지나간 일이나 오래된 습관에 매달리면 새 복이 들어올 자리가 좁아집니다.',
  },
  {
    id: 14,
    numeral: 'XIV',
    nameKr: '절제',
    nameEn: 'Temperance',
    emoji: '🏺',
    uprightKeywords: ['조화', '건강 회복', '안정적 균형'],
    reversedKeywords: ['극단 주의', '조급함', '불균형'],
    uprightMeaning: '일과 여가, 지출과 저축이 완벽한 균형을 이룹니다. 마음이 평온해지고 일상이 순탄합니다.',
    reversedMeaning: '무리한 일정이나 과한 욕심을 조금 덜어내고 페이스를 조절할 필요가 있습니다.',
  },
  {
    id: 15,
    numeral: 'XV',
    nameKr: '악마 (유혹)',
    nameEn: 'The Devil',
    emoji: '⛓️',
    uprightKeywords: ['강렬한 욕망', '집착 경계', '매력'],
    reversedKeywords: ['해방', '나쁜 습관 극복', '자유'],
    uprightMeaning: '강력한 성취욕과 매력이 돋보이나, 달콤한 유혹이나 과도한 집착만 경계하면 큰 이득을 얻습니다.',
    reversedMeaning: '그동안 발목을 잡던 고민이나 압박에서 벗어나 홀가분한 자유를 되찾는 길조입니다.',
  },
  {
    id: 16,
    numeral: 'XVI',
    nameKr: '탑',
    nameEn: 'The Tower',
    emoji: '⚡',
    uprightKeywords: ['갑작스런 각성', '틀 깨기', '액땜'],
    reversedKeywords: ['위기 모면', '피해 최소화', '작은 경고'],
    uprightMeaning: '예상 밖의 충격적인 변화가 있으나, 이는 더 단단한 집을 짓기 위한 하늘의 큰 액땜입니다.',
    reversedMeaning: '큰 위기를 아슬아슬하게 피해 가니 오늘의 작은 점검이 큰 사고를 막아줍니다.',
  },
  {
    id: 17,
    numeral: 'XVII',
    nameKr: '별',
    nameEn: 'The Star',
    emoji: '🌟',
    uprightKeywords: ['희망', '소원 성취', '맑은 영감'],
    reversedKeywords: ['기대감 조절', '잠시의 실망', '재충전'],
    uprightMeaning: '밤하늘의 북극성처럼 바라는 소망에 밝은 빛이 비춥니다. 치유와 행운이 함께합니다.',
    reversedMeaning: '목표가 당장 보이지 않는다고 낙담하지 마세요. 구름 뒤에서 별은 여전히 빛나고 있습니다.',
  },
  {
    id: 18,
    numeral: 'XVIII',
    nameKr: '달',
    nameEn: 'The Moon',
    emoji: '🌕',
    uprightKeywords: ['섬세한 감수성', '숨겨진 진실', '꿈'],
    reversedKeywords: ['안개 걷힘', '오해 해소', '진실 드러남'],
    uprightMeaning: '불확실한 안갯속 같지만 세심하게 살피면 숨은 보석을 찾아냅니다. 밤길 운전은 차분히 하세요.',
    reversedMeaning: '불안과 혼란이 서서히 걷히고 사실이 명확하게 드러나 마음이 후련해집니다.',
  },
  {
    id: 19,
    numeral: 'XIX',
    nameKr: '태양',
    nameEn: 'The Sun',
    emoji: '☀️',
    uprightKeywords: ['최고의 대길', '환희', '성공과 명예'],
    reversedKeywords: ['잠깐의 지연', '자만 경계', '성공 임박'],
    uprightMeaning: '모든 먹구름이 걷히고 눈부신 성공과 기쁨이 쏟아지는 타로 최고의 길운 카드입니다!',
    reversedMeaning: '결과는 분명히 좋으나 마지막 순간까지 겸손함을 유지하면 복이 두 배가 됩니다.',
  },
  {
    id: 20,
    numeral: 'XX',
    nameKr: '심판',
    nameEn: 'Judgement',
    emoji: '📯',
    uprightKeywords: ['기쁜 소식', '재기', '결실의 부름'],
    reversedKeywords: ['자기 의심', '결단 지연', '마무리 필요'],
    uprightMeaning: '그동안의 노력이 드디어 빛을 보고 반가운 연락이나 합격·계약 소식이 들려옵니다.',
    reversedMeaning: '지나간 실수에 발목 잡히지 말고 과감히 새 결정을 내릴 시점입니다.',
  },
  {
    id: 21,
    numeral: 'XXI',
    nameKr: '세계',
    nameEn: 'The World',
    emoji: '🌍',
    uprightKeywords: ['완성', '성취', '해외·원거리 행운'],
    reversedKeywords: ['마지막 1% 마무리', '완성 직전', '재도전'],
    uprightMeaning: '하나의 큰 목표가 완벽하게 마무리되며 풍요와 명예가 함께 찾아오는 완결의 축복입니다.',
    reversedMeaning: '목표가 코앞까지 왔습니다. 서두르지 말고 마지막 단추만 꼼꼼히 채우면 완성됩니다.',
  },
];

const HEAVENLY_STEMS = [
  { han: '갑(甲)', el: '목' as const },
  { han: '을(乙)', el: '목' as const },
  { han: '병(丙)', el: '화' as const },
  { han: '정(丁)', el: '화' as const },
  { han: '무(戊)', el: '토' as const },
  { han: '기(己)', el: '토' as const },
  { han: '경(庚)', el: '금' as const },
  { han: '신(辛)', el: '금' as const },
  { han: '임(壬)', el: '수' as const },
  { han: '계(癸)', el: '수' as const },
];

const EARTHLY_BRANCHES = [
  { han: '자(子)', el: '수' as const, animal: '쥐 🐭' },
  { han: '축(丑)', el: '토' as const, animal: '소 🐮' },
  { han: '인(寅)', el: '목' as const, animal: '호랑이 🐯' },
  { han: '묘(卯)', el: '목' as const, animal: '토끼 🐰' },
  { han: '진(辰)', el: '토' as const, animal: '용 🐲' },
  { han: '사(巳)', el: '화' as const, animal: '뱀 🐍' },
  { han: '오(午)', el: '화' as const, animal: '말 🐴' },
  { han: '미(未)', el: '토' as const, animal: '양 🐑' },
  { han: '신(申)', el: '금' as const, animal: '원숭이 🐵' },
  { han: '유(酉)', el: '금' as const, animal: '닭 🐔' },
  { han: '술(戌)', el: '토' as const, animal: '개 🐶' },
  { han: '해(亥)', el: '수' as const, animal: '돼지 🐷' },
];

function computeJulianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;
}

export function calculateSajuReading(params: {
  birthDate: string;
  birthHourId: string;
  gender: '남' | '여';
  topic: string;
  subjectName: string;
  partnerName?: string;
}): {
  sajuSummary: SajuSummary;
  fortuneScore: number;
  headline: string;
  detailedReading: string;
  advice: string;
} {
  const safeParts = params.birthDate.split('-').map((n) => parseInt(n, 10));
  const year = !Number.isNaN(safeParts[0]) ? Math.min(2099, Math.max(1920, safeParts[0])) : 1998;
  const month = !Number.isNaN(safeParts[1]) ? Math.min(12, Math.max(1, safeParts[1])) : 5;
  const day = !Number.isNaN(safeParts[2]) ? Math.min(31, Math.max(1, safeParts[2])) : 15;

  // Year pillar (Sexagenary)
  const yearStemIdx = ((year - 4) % 10 + 10) % 10;
  const yearBranchIdx = ((year - 4) % 12 + 12) % 12;

  // Month pillar (approx solar term based on month)
  const monthBranchIdx = (month + 1) % 12; // Feb -> In(2)
  const monthStemStart = (yearStemIdx % 5) * 2 + 2;
  const monthStemIdx = (monthStemStart + (month - 1)) % 10;

  // Day pillar (Julian day sexagenary offset: JD 2451545 (2000-01-01) was 甲戌? Wait: 2000-01-01 was 戊午 (stem 4, branch 6))
  const jd = computeJulianDay(year, month, day);
  const dayOffset = jd - 2451545;
  const dayStemIdx = ((4 + dayOffset) % 10 + 10) % 10;
  const dayBranchIdx = ((6 + dayOffset) % 12 + 12) % 12;

  // Hour pillar
  const hourMeta =
    EARTHLY_HOURS.find((h) => h.id === params.birthHourId) || EARTHLY_HOURS[0];
  const hourBranchIdx = hourMeta.branchIdx;
  const hourStemStart = (dayStemIdx % 5) * 2;
  const hourStemIdx = (hourStemStart + hourBranchIdx) % 10;

  const yearPillar = `${HEAVENLY_STEMS[yearStemIdx].han}${EARTHLY_BRANCHES[yearBranchIdx].han}`;
  const monthPillar = `${HEAVENLY_STEMS[monthStemIdx].han}${EARTHLY_BRANCHES[monthBranchIdx].han}`;
  const dayPillar = `${HEAVENLY_STEMS[dayStemIdx].han}${EARTHLY_BRANCHES[dayBranchIdx].han}`;
  const hourPillar =
    params.birthHourId === 'unknown'
      ? '미상(삼주)'
      : `${HEAVENLY_STEMS[hourStemIdx].han}${EARTHLY_BRANCHES[hourBranchIdx].han}`;

  const fiveElements: SajuFiveElements = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  const pillarsToCount = [
    HEAVENLY_STEMS[yearStemIdx].el,
    EARTHLY_BRANCHES[yearBranchIdx].el,
    HEAVENLY_STEMS[monthStemIdx].el,
    EARTHLY_BRANCHES[monthBranchIdx].el,
    HEAVENLY_STEMS[dayStemIdx].el,
    EARTHLY_BRANCHES[dayBranchIdx].el,
  ];
  if (params.birthHourId !== 'unknown') {
    pillarsToCount.push(HEAVENLY_STEMS[hourStemIdx].el, EARTHLY_BRANCHES[hourBranchIdx].el);
  }
  pillarsToCount.forEach((el) => {
    fiveElements[el] += 1;
  });

  const dayMasterElement = HEAVENLY_STEMS[dayStemIdx].el;
  const zodiacAnimal = EARTHLY_BRANCHES[yearBranchIdx].animal;

  // Today's date hash mixed with natal day pillar for consistent daily Saju luck
  const now = new Date();
  const todaySeed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const baseHash = Math.abs(year * 31 + month * 17 + day * 13 + dayStemIdx * 7 + todaySeed);

  const wealthLuck = 68 + ((baseHash + fiveElements['금'] * 5 + fiveElements['토'] * 3) % 31);
  const loveLuck = 66 + ((baseHash * 3 + fiveElements['화'] * 6 + fiveElements['목'] * 4) % 33);
  const careerLuck = 70 + ((baseHash * 5 + fiveElements['목'] * 5 + fiveElements['수'] * 4) % 29);
  const drivingLuck = 74 + ((baseHash * 7 + fiveElements['토'] * 6 + fiveElements['금'] * 3) % 25);
  const fortuneScore = Math.round((wealthLuck + loveLuck + careerLuck + drivingLuck) / 4);

  const elementTraits: Record<'목' | '화' | '토' | '금' | '수', { trait: string; color: string; dir: string }> = {
    목: { trait: '봄나무처럼 뻗어나가는 창의력과 성장의 기운', color: '청록 · 에메랄드 그린', dir: '동쪽 (일산 호수방면)' },
    화: { trait: '태양처럼 열정적이고 사람들을 이끄는 카리스마', color: '선홍 · 골든 앰버', dir: '남쪽 (행주산성·한강 방면)' },
    토: { trait: '산처럼 묵직하고 신뢰와 재물을 모으는 포용력', color: '황금 · 샌드 베이지', dir: '중앙 (정발산 중심)' },
    금: { trait: '단단한 결단력과 흔들리지 않는 원칙·명예운', color: '퓨어 화이트 · 플래티넘 실버', dir: '서쪽 (대화·킨텍스 방면)' },
    수: { trait: '유연한 지혜와 상황을 꿰뚫는 통찰·유통의 기운', color: '딥 네이비 · 미드나잇 블랙', dir: '북쪽 (덕양 북부 방면)' },
  };

  const masterInfo = elementTraits[dayMasterElement];
  const weakestEl = (Object.entries(fiveElements) as Array<[keyof SajuFiveElements, number]>).sort(
    (a, b) => a[1] - b[1]
  )[0][0];

  const partnerLine = params.partnerName
    ? ` 특히 [${params.partnerName}]와의 기운이 서로의 부족한 오행(${weakestEl})을 자연스럽게 채워주는 귀인 상생 궁합으로 나타납니다.`
    : '';

  const headline = `${params.subjectName}님의 일간 [${HEAVENLY_STEMS[dayStemIdx].han} · ${dayMasterElement}] — ${
    fortuneScore >= 86
      ? '천을귀인이 비추는 만사형통 대운'
      : fortuneScore >= 78
      ? '안정과 성취가 조화로운 길운'
      : '내실을 다지며 기회를 기다리는 평온한 운'
  }`;

  const detailedReading = `${params.subjectName}님(${year}년 ${zodiacAnimal}생, ${params.gender})의 사주 원국은 [${yearPillar} · ${monthPillar} · ${dayPillar} · ${hourPillar}]입니다. 타고난 일간(日干)인 '${HEAVENLY_STEMS[dayStemIdx].han}'은 ${masterInfo.trait}을 지녔습니다. 현재 오행 중 부족한 '${weakestEl}' 기운을 보완해 주면 [${params.topic}] 분야에서 막힘이 풀리고 귀인의 도움이 들어옵니다.${partnerLine}`;

  const advice = `오늘의 개운 비책: '${masterInfo.color}' 계열 의상이나 차량 컬러를 가까이하고, '${masterInfo.dir}' 방향으로 이동하면 재물운(${wealthLuck}점)과 안전운(${drivingLuck}점)이 한층 높아집니다.`;

  return {
    sajuSummary: {
      birthDate: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      birthHourLabel: hourMeta.label,
      gender: params.gender,
      yearPillar,
      monthPillar,
      dayPillar,
      hourPillar,
      zodiacAnimal,
      dayMasterElement,
      fiveElements,
      wealthLuck,
      loveLuck,
      careerLuck,
      drivingLuck,
      luckyColor: masterInfo.color,
      luckyNumber: (dayStemIdx + dayBranchIdx + 3) % 9 + 1,
      luckyDirection: masterInfo.dir,
    },
    fortuneScore,
    headline,
    detailedReading,
    advice,
  };
}

export const OBANGGI_MEANINGS: Record<
  ObanggiFlagColor,
  {
    colorHex: string;
    bgClass: string;
    meaning: string;
    scoreBase: number;
    talismanTitle: string;
    oracleLine: string;
  }
> = {
  백기: {
    colorHex: '#f8fafc',
    bgClass: 'bg-slate-100 text-slate-950 border-white',
    meaning: '칠성신령(七星) · 맑은 천기 & 소원성취 대길',
    scoreBase: 92,
    talismanTitle: '칠성 만사형통 백옥부',
    oracleLine:
      '방울 소리가 맑고 높게 울리니 하늘의 칠성님과 조상님이 길을 환히 비추십니다. 망설이던 일에 손을 대면 큰 결실이 따르는 맑은 공수입니다.',
  },
  홍기: {
    colorHex: '#ef4444',
    bgClass: 'bg-red-600 text-white border-red-300',
    meaning: '장군신명(將軍) · 막힌 기운 돌파 & 재물·경사',
    scoreBase: 88,
    talismanTitle: '적토마 재물대통 만복부',
    oracleLine:
      '붉은 홍기가 펄럭이니 장군신이 앞장서 액운을 베고 재물과 승진의 기운을 밀어 올립니다. 대담하게 움직일수록 큰 몫을 챙기게 됩니다.',
  },
  황기: {
    colorHex: '#f59e0b',
    bgClass: 'bg-amber-400 text-slate-950 border-amber-200',
    meaning: '대신할머니 · 귀인 상봉 & 부동산·가택 평안',
    scoreBase: 86,
    talismanTitle: '황룡 가택·부동산 수호부',
    oracleLine:
      '누런 황기가 잡히니 집안과 터전이 편안해지고 멀리서 반가운 귀인이 찾아오는 수입니다. 집이나 땅, 계약 문제가 순조롭게 합의됩니다.',
  },
  청기: {
    colorHex: '#3b82f6',
    bgClass: 'bg-blue-600 text-white border-blue-300',
    meaning: '용신도령(龍神) · 학업·직장·차량 안전 수호',
    scoreBase: 82,
    talismanTitle: '청룡 무사고 안전운행부',
    oracleLine:
      '푸른 청기는 차분한 지혜와 수호의 징표입니다. 서두르지 않고 순리를 따르면 사고와 구설을 피하고 실속 있는 성과를 거두게 됩니다.',
  },
  흑기: {
    colorHex: '#1e293b',
    bgClass: 'bg-slate-800 text-slate-100 border-slate-500',
    meaning: '액땜 경고 · 조심과 절제 후 전화위복',
    scoreBase: 73,
    talismanTitle: '현무 삼재소멸 액막이부',
    oracleLine:
      '검은 흑기는 먼저 알고 피해 가라는 영험한 경고 공수입니다. 오늘 큰 투자나 무리한 과속은 삼가고 차분히 액땜하면 오히려 큰 복으로 바뀝니다.',
  },
};

export function generateShamanReading(params: {
  flag: ObanggiFlagColor;
  topic: string;
  subjectName: string;
  partnerName?: string;
  masterName: string;
  talismanMode?: boolean;
}): {
  fortuneScore: number;
  headline: string;
  detailedReading: string;
  advice: string;
  talismanTitle: string;
} {
  const meta = OBANGGI_MEANINGS[params.flag];
  const jitter = Math.floor(Math.random() * 7) - 2;
  const fortuneScore = Math.min(99, Math.max(65, meta.scoreBase + jitter));

  const partnerPhrase = params.partnerName
    ? ` [${params.partnerName}]와의 인연줄 또한 신령의 붉은 실로 단단히 이어져 서로에게 복을 나누는 형국입니다.`
    : '';

  const headline = params.talismanMode
    ? `[${meta.talismanTitle}] 신당 영험 부적 봉안 완료`
    : `[${params.flag}] ${meta.meaning}`;

  const detailedReading = `${params.masterName}의 공수: "${params.subjectName}님, [${params.topic}]을(를) 두고 뽑은 오방기에서 '${params.flag}'가 나왔습니다. ${meta.oracleLine}${partnerPhrase}"`;

  const advice =
    params.flag === '흑기'
      ? `액막이 비책: 오늘 주행 전 차량 점검을 한 번 살피고, '${meta.talismanTitle}'의 기운을 품은 채 큰 지출은 내일로 미루세요.`
      : `신당 비책: '${meta.talismanTitle}'의 기운이 함께하니 자신감을 갖고 오늘 목표한 일을 차근차근 추진하세요!`;

  return {
    fortuneScore,
    headline,
    detailedReading,
    advice,
    talismanTitle: meta.talismanTitle,
  };
}

export function generateTarotReading(params: {
  drawnCards: TarotCardDrawn[];
  topic: string;
  subjectName: string;
  partnerName?: string;
}): {
  fortuneScore: number;
  headline: string;
  detailedReading: string;
  advice: string;
} {
  const uprightCount = params.drawnCards.filter((c) => !c.reversed).length;
  const baseScore = 66 + uprightCount * 10 + Math.floor(Math.random() * 7);
  const fortuneScore = Math.min(99, baseScore);

  const [past, present, future] = params.drawnCards;
  const partnerNote = params.partnerName ? ` (${params.partnerName}와의 관계 포함)` : '';

  const headline = `${present.emoji} 핵심 카드 '${present.nameKr}(${present.reversed ? '역' : '정'})' → 미래 '${future.nameKr}(${future.reversed ? '역' : '정'})'`;

  const detailedReading = `${params.subjectName}님의 [${params.topic}]${partnerNote} 3카드 타로 해석입니다. 1) 흐름의 배경 [${past.nameKr} · ${past.reversed ? '역방향' : '정방향'}]: ${past.interpretation} 2) 현재의 중심 [${present.nameKr} · ${present.reversed ? '역방향' : '정방향'}]: ${present.interpretation} 3) 다가올 결과 [${future.nameKr} · ${future.reversed ? '역방향' : '정방향'}]: ${future.interpretation}`;

  const advice = `타로 조언: 미래 카드 '${future.nameKr}'의 핵심 키워드인 [${future.keywords.join(' · ')}]에 집중하여 현명한 선택을 내리세요.`;

  return {
    fortuneScore,
    headline,
    detailedReading,
    advice,
  };
}

let sharedShamanAudioCtx: AudioContext | null = null;

function getShamanAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedShamanAudioCtx || sharedShamanAudioCtx.state === 'closed') {
    sharedShamanAudioCtx = new AudioCtx();
  }
  return sharedShamanAudioCtx;
}

// Gentle Web Audio Shaman Brass Bell (방울 소리) chime synthesizer
export function playShamanBellSound() {
  try {
    const ctx = getShamanAudioContext();
    if (!ctx) return;

    const triggerChimes = () => {
      const now = ctx.currentTime;
      const chimeTimes = [0, 0.14, 0.28];

      chimeTimes.forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1180 + idx * 140, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.045, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + offset + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.35);
      });
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(triggerChimes).catch(() => {});
    } else {
      triggerChimes();
    }
  } catch {
    // Ignore audio context errors prior to user gesture
  }
}
