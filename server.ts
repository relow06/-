import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isTransientGeminiError(errMsg: string): boolean {
  const upper = errMsg.toUpperCase();
  return (
    upper.includes('503') ||
    upper.includes('UNAVAILABLE') ||
    upper.includes('429') ||
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('ETIMEDOUT') ||
    upper.includes('ECONNRESET') ||
    upper.includes('FETCH FAILED')
  );
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const INTERCITY_BUS_ALLOWED_REGIONS = [
  '발해제국 (경기도 고양시)',
  '대한민국 경기도 전역',
  '대한민국 충청남도 천안시',
  '대한민국 충청남도 아산시',
  '대한민국 세종특별자치시',
  '대한민국 강원도 춘천시',
  '대한민국 인천광역시',
  '대한민국 서울특별시 (대한민국 수도)',
  '대한민국 강원도 철원군',
] as const;

interface KoreanNewsItem {
  id: string;
  outletId: string;
  outletName: string;
  category: string;
  title: string;
  link: string;
  pubDate: string;
  summary: string;
}

interface OutletFeedConfig {
  id: string;
  name: string;
  category: string;
  url: string;
}

const OUTLET_FEEDS: OutletFeedConfig[] = [
  {
    id: 'yonhap',
    name: '연합뉴스',
    category: '통신사',
    url: 'https://www.yna.co.kr/rss/news.xml',
  },
  {
    id: 'kbs',
    name: 'KBS 뉴스',
    category: '공영방송',
    url: 'https://news.google.com/rss/search?q=site:news.kbs.co.kr&hl=ko&gl=KR&ceid=KR:ko',
  },
  {
    id: 'mbc',
    name: 'MBC 뉴스',
    category: '지상파',
    url: 'https://news.google.com/rss/search?q=site:imnews.imbc.com&hl=ko&gl=KR&ceid=KR:ko',
  },
  {
    id: 'sbs',
    name: 'SBS 뉴스',
    category: '지상파',
    url: 'https://news.sbs.co.kr/news/TopicRssFeed.do?plink=RSSREADER',
  },
  {
    id: 'ytn',
    name: 'YTN',
    category: '보도전문',
    url: 'https://news.google.com/rss/search?q=site:ytn.co.kr&hl=ko&gl=KR&ceid=KR:ko',
  },
  {
    id: 'jtbc',
    name: 'JTBC 뉴스',
    category: '종편',
    url: 'https://news.google.com/rss/search?q=site:news.jtbc.co.kr&hl=ko&gl=KR&ceid=KR:ko',
  },
  {
    id: 'donga',
    name: '동아일보',
    category: '종합일간지',
    url: 'https://rss.donga.com/total.xml',
  },
  {
    id: 'khan',
    name: '경향신문',
    category: '종합일간지',
    url: 'https://www.khan.co.kr/rss/rssdata/total_news.xml',
  },
  {
    id: 'hani',
    name: '한겨레',
    category: '종합일간지',
    url: 'https://www.hani.co.kr/rss/',
  },
  {
    id: 'hankyung',
    name: '한국경제',
    category: '경제지',
    url: 'https://www.hankyung.com/feed/all-news',
  },
];

const CACHE_TTL_MS = 120 * 1000;
const feedCache = new Map<string, { fetchedAt: number; items: KoreanNewsItem[] }>();

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_match, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });
}

function stripTags(input: string): string {
  return decodeHtmlEntities(input)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1] : '';
}

function parseRssXml(xml: string, config: OutletFeedConfig, limit = 15): KoreanNewsItem[] {
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const items: KoreanNewsItem[] = [];

  for (let i = 0; i < itemMatches.length && items.length < limit; i++) {
    const rawItem = itemMatches[i];
    let title = stripTags(extractTag(rawItem, 'title'));
    const link = decodeHtmlEntities(extractTag(rawItem, 'link')).trim();
    const pubDateRaw = stripTags(extractTag(rawItem, 'pubDate'));
    const descriptionRaw = stripTags(extractTag(rawItem, 'description'));
    const sourceRaw = stripTags(extractTag(rawItem, 'source'));

    if (!title || !link) continue;

    // Google News appends " - 언론사명" at end of title
    if (sourceRaw && title.endsWith(` - ${sourceRaw}`)) {
      title = title.slice(0, -(sourceRaw.length + 3)).trim();
    } else if (title.endsWith(` - ${config.name}`)) {
      title = title.slice(0, -(config.name.length + 3)).trim();
    }

    const summary =
      descriptionRaw && descriptionRaw !== title
        ? descriptionRaw.slice(0, 180)
        : `${config.name} 실시간 보도 기사`;

    items.push({
      id: `${config.id}-${i}-${Buffer.from(link).toString('base64').slice(0, 12)}`,
      outletId: config.id,
      outletName: sourceRaw || config.name,
      category: config.category,
      title,
      link,
      pubDate: pubDateRaw || new Date().toISOString(),
      summary,
    });
  }

  return items;
}

async function fetchOutletFeed(config: OutletFeedConfig, forceRefresh = false): Promise<KoreanNewsItem[]> {
  const cached = feedCache.get(config.id);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.items;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(config.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BalhaeTVNewsReader/1.0)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const xml = await response.text();
    const parsed = parseRssXml(xml, config, 12);
    if (parsed.length > 0) {
      feedCache.set(config.id, { fetchedAt: Date.now(), items: parsed });
    }
    return parsed;
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  const cliPortIdx = process.argv.indexOf('--port');
  const cliPort =
    cliPortIdx !== -1 && process.argv[cliPortIdx + 1]
      ? Number(process.argv[cliPortIdx + 1])
      : NaN;
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  const defaultAppPort = Number(process.env.DEFAULT_APP_PORT) || 3000;
  const safeEnvPort =
    Number.isFinite(envPort) && envPort > 0 && envPort !== nginxPort ? envPort : 0;
  const PORT =
    Number.isFinite(cliPort) && cliPort > 0
      ? cliPort
      : process.env.NODE_ENV === 'development'
      ? defaultAppPort
      : safeEnvPort || defaultAppPort;

  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Gemini AI Intercity Bus 4-Stop Recommendation API (Origin + 4 AI Stops + Destination = 6 Stops)
  app.post('/api/intercity-bus/recommend-stops', async (req, res) => {
    const {
      originRegion,
      originStop,
      destinationRegion,
      destinationStop,
      busModel,
    } = (req.body || {}) as {
      originRegion?: string;
      originStop?: string;
      destinationRegion?: string;
      destinationStop?: string;
      busModel?: string;
    };

    if (!originRegion || !originStop || !destinationRegion || !destinationStop) {
      res.status(400).json({
        error: '출발지 권역·정류장과 목적지 권역·정류장을 모두 입력해 주세요.',
      });
      return;
    }

    const allowedSet = new Set<string>(INTERCITY_BUS_ALLOWED_REGIONS);
    if (!allowedSet.has(originRegion) || !allowedSet.has(destinationRegion)) {
      res.status(400).json({
        error: '허가된 시외직통버스 운행가능 권역(9개 권역) 내에서만 노선을 개설할 수 있습니다.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error: 'GEMINI_API_KEY가 설정되어 있지 않습니다. Settings > Secrets 패널에서 API 키를 설정해 주세요.',
      });
      return;
    }

    const vehicleLabel =
      busModel === '스카니아 투어링'
        ? '스카니아 투어링(Scania Touring)'
        : busModel === '볼보 9700'
        ? '볼보 9700(Volvo 9700)'
        : busModel === '만 라이온스 코치'
        ? "만 라이온스 코치(MAN Lion's Coach)"
        : '현대 유니버스 / 스카니아 투어링 / 볼보 9700 / 만 라이온스 코치';

    const prompt = `당신은 대한민국 및 발해제국(경기도 고양시) 시외직통버스(${vehicleLabel}) 노선 설계 전문가입니다.

사용자가 개설하려는 시외직통버스 노선 정보:
- 출발지 권역: ${originRegion}
- 출발지 정류장(1번 정류장): ${originStop}
- 목적지 권역: ${destinationRegion}
- 목적지 정류장(6번 정류장): ${destinationStop}

운행 허가된 전체 권역(이 권역들 내의 실제 주요 시외버스 터미널·역·환승정류소·톨게이트 거점 위주로 경유지를 선정하세요):
${INTERCITY_BUS_ALLOWED_REGIONS.map((r, i) => `${i + 1}. ${r}`).join('\n')}

요구사항:
1. 출발지(1번)와 목적지(6번) 사이에 실제 도로/고속도로 이동 동선에 맞게 순서대로 정차할 **정확히 4개의 중간 경유 정류장(2, 3, 4, 5번)**을 추천하세요. (출발지·목적지와 중복 금지)
2. 각 중간 정류장의 실제 WGS84 위도(lat: 33.0~38.6)·경도(lng: 124.5~130.0)를 정확하게 기입하세요.
3. 고양시는 "발해제국 (경기도 고양시)"로 표기하며, 경유지 지역(region)은 위 9개 허가 권역 명칭 중 가장 알맞은 이름으로 작성하세요.
4. 노선 이름(routeName), 추천 사유(rationale), 전체 예상 거리(estimatedDistanceKm), 전체 소요시간(estimatedDurationMin), 합리적인 편도 요금(recommendedFareKRW, 100원 단위)을 제안하세요.`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        routeName: {
          type: Type.STRING,
          description: '추천 시외버스 노선명 (예: 고양백석 ↔ 천안종합 직통)',
        },
        rationale: {
          type: Type.STRING,
          description: 'Gemini가 해당 4개 중간 정류장과 고속도로 동선을 선정한 이유 요약',
        },
        estimatedDistanceKm: {
          type: Type.NUMBER,
          description: '총 노선 거리 (km)',
        },
        estimatedDurationMin: {
          type: Type.INTEGER,
          description: '총 예상 소요 시간 (분)',
        },
        recommendedFareKRW: {
          type: Type.INTEGER,
          description: '추천 편도 승차권 요금 (원)',
        },
        intermediateStops: {
          type: Type.ARRAY,
          description: '출발지와 목적지 사이의 정확히 4개 중간 정류장 (주행 순서대로)',
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: '정류장 또는 버스터미널 이름',
              },
              region: {
                type: Type.STRING,
                description: '소속 권역 이름',
              },
              addressOrLandmark: {
                type: Type.STRING,
                description: '정류장 위치 설명 또는 인근 도로·고속도로 랜드마크',
              },
              lat: {
                type: Type.NUMBER,
                description: 'WGS84 위도',
              },
              lng: {
                type: Type.NUMBER,
                description: 'WGS84 경도',
              },
              etaMinutesFromStart: {
                type: Type.INTEGER,
                description: '출발지로부터 해당 정류장까지 누적 소요시간(분)',
              },
            },
            required: [
              'name',
              'region',
              'addressOrLandmark',
              'lat',
              'lng',
              'etaMinutesFromStart',
            ],
          },
        },
      },
      required: [
        'routeName',
        'rationale',
        'estimatedDistanceKm',
        'estimatedDurationMin',
        'recommendedFareKRW',
        'intermediateStops',
      ],
    };

    const callModelWithRetry = async (
      model: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite',
      maxAttempts: number,
      timeoutMs: number
    ) => {
      let lastErr: unknown = null;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
              abortSignal: AbortSignal.timeout(timeoutMs),
              systemInstruction:
                '응답은 반드시 순수 JSON만 반환하고 JSON 스키마를 준수하며, 중간 정류장 배열(intermediateStops)은 정확히 4개 항목만 반환하세요.',
              responseMimeType: 'application/json',
              responseSchema,
              ...(model === 'gemini-4-hydrogen'
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          });
          const rawText = (response.text || '')
            .trim()
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/i, '')
            .trim();
          if (!rawText) {
            throw new Error(`Empty response from ${model}`);
          }
          const parsed = JSON.parse(rawText) as {
            routeName: string;
            rationale: string;
            estimatedDistanceKm: number;
            estimatedDurationMin: number;
            recommendedFareKRW: number;
            intermediateStops: Array<{
              name: string;
              region: string;
              addressOrLandmark: string;
              lat: number;
              lng: number;
              etaMinutesFromStart: number;
            }>;
          };
          if (!Array.isArray(parsed.intermediateStops) || parsed.intermediateStops.length < 4) {
            throw new Error(
              `Invalid intermediateStops length (${parsed.intermediateStops?.length ?? 0}) from ${model}`
            );
          }
          return { usedModel: model, parsed };
        } catch (err) {
          lastErr = err;
          const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
          const isTimeout =
            msg.includes('AbortError') ||
            msg.includes('TimeoutError') ||
            msg.includes('aborted');
          const shouldRetry =
            attempt < maxAttempts &&
            (isTransientGeminiError(msg) ||
              isTimeout ||
              msg.includes('Empty response') ||
              msg.includes('Invalid intermediateStops') ||
              err instanceof SyntaxError);
          if (!shouldRetry) break;
          await delay(400 * attempt);
        }
      }
      throw lastErr;
    };

    try {
      let result:
        | {
            usedModel: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
            parsed: {
              routeName: string;
              rationale: string;
              estimatedDistanceKm: number;
              estimatedDurationMin: number;
              recommendedFareKRW: number;
              intermediateStops: Array<{
                name: string;
                region: string;
                addressOrLandmark: string;
                lat: number;
                lng: number;
                etaMinutesFromStart: number;
              }>;
            };
          }
        | undefined;

      try {
        result = await callModelWithRetry('gemini-4-hydrogen', 1, 9000);
      } catch (primaryErr) {
        const primaryMsg =
          primaryErr instanceof Error ? `${primaryErr.name}: ${primaryErr.message}` : String(primaryErr);
        const canFailover =
          isTransientGeminiError(primaryMsg) ||
          primaryMsg.includes('AbortError') ||
          primaryMsg.includes('TimeoutError') ||
          primaryMsg.includes('aborted');
        if (canFailover) {
          result = await callModelWithRetry('gemini-3.1-flash-lite', 2, 12000);
        } else {
          throw primaryErr;
        }
      }

      const { usedModel, parsed } = result;
      const validatedStops = parsed.intermediateStops.slice(0, 4).map((s, idx) => ({
        name: String(s.name || '').trim() || `경유 정류소 ${idx + 2}`,
        region: String(s.region || '').trim() || '대한민국 경기도 전역',
        addressOrLandmark: String(s.addressOrLandmark || '').trim() || '주요 환승 정류소',
        lat: Number.isFinite(Number(s.lat)) && Number(s.lat) >= 33.0 && Number(s.lat) <= 38.6 ? Number(s.lat) : 37.5,
        lng: Number.isFinite(Number(s.lng)) && Number(s.lng) >= 124.5 && Number(s.lng) <= 130.0 ? Number(s.lng) : 127.0,
        etaMinutesFromStart: Math.max(5, Math.round(Number(s.etaMinutesFromStart) || (idx + 1) * 20)),
      }));

      res.json({
        model: usedModel,
        routeName: String(parsed.routeName || `${originStop} ➔ ${destinationStop}`).trim(),
        rationale: String(parsed.rationale || '').trim(),
        estimatedDistanceKm: Math.max(5, Number((Number(parsed.estimatedDistanceKm) || 60).toFixed(1))),
        estimatedDurationMin: Math.max(15, Math.round(Number(parsed.estimatedDurationMin) || 75)),
        recommendedFareKRW: Math.max(2000, Math.round((Number(parsed.recommendedFareKRW) || 8500) / 100) * 100),
        intermediateStops: validatedStops,
      });
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      const status =
        errMsg.includes('403') || errMsg.includes('PERMISSION_DENIED')
          ? 403
          : errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')
          ? 429
          : errMsg.includes('503') || errMsg.includes('UNAVAILABLE')
          ? 503
          : errMsg.includes('400') || errMsg.includes('API_KEY_INVALID')
          ? 400
          : 500;
      res.status(status).json({
        error:
          status === 400 || status === 403
            ? 'Gemini API 키가 유효하지 않거나 권한이 없습니다. Settings > Secrets 패널을 확인해 주세요.'
            : status === 429
            ? 'Gemini API 호출 한도(429)에 도달했습니다. 잠시 후 다시 시도하거나 유료 등급 키를 확인해 주세요.'
            : status === 503
            ? 'Gemini 서버가 일시적인 요청 과부하(503) 상태입니다. 잠시 후 다시 시도해 주세요.'
            : 'Gemini AI 정류장 추천 호출 중 오류가 발생했습니다.',
        details: errMsg,
      });
    }
  });

  app.get('/api/korean-news', async (req, res) => {
    const requestedOutlet = typeof req.query.outlet === 'string' ? req.query.outlet : 'all';
    const forceRefresh = req.query.refresh === '1';

    try {
      const targetOutlets =
        requestedOutlet === 'all'
          ? OUTLET_FEEDS
          : OUTLET_FEEDS.filter((o) => o.id === requestedOutlet);

      if (targetOutlets.length === 0) {
        res.status(400).json({ error: '지원하지 않는 언론사 코드입니다.' });
        return;
      }

      const settled = await Promise.allSettled(
        targetOutlets.map((cfg) => fetchOutletFeed(cfg, forceRefresh))
      );

      let combined: KoreanNewsItem[] = [];
      const errors: string[] = [];

      settled.forEach((result, idx) => {
        if (result.status === 'fulfilled') {
          combined = combined.concat(result.value);
        } else {
          errors.push(`${targetOutlets[idx].name}: ${String(result.reason)}`);
        }
      });

      // Interleave/sort newest first when aggregated
      if (requestedOutlet === 'all') {
        combined.sort((a, b) => {
          const ta = Date.parse(a.pubDate);
          const tb = Date.parse(b.pubDate);
          if (Number.isNaN(ta) || Number.isNaN(tb)) return 0;
          return tb - ta;
        });
        combined = combined.slice(0, 36);
      }

      res.json({
        outlet: requestedOutlet,
        outlets: OUTLET_FEEDS.map((o) => ({
          id: o.id,
          name: o.name,
          category: o.category,
        })),
        updatedAt: new Date().toISOString(),
        items: combined,
        errors,
      });
    } catch (err) {
      res.status(500).json({
        error: '한국 언론 피드를 불러오는 중 오류가 발생했습니다.',
        details: String(err),
        items: [],
      });
    }
  });

  // Real-time Weather API (OpenWeatherMap primary + Open-Meteo fallback) for Goyang Drive auto weather & day/night VFX
  const WEATHER_CACHE_TTL_MS = 180 * 1000;
  const weatherCache = new Map<
    string,
    {
      fetchedAtMs: number;
      payload: Record<string, unknown>;
    }
  >();

  type NormalizedWeatherCondition = 'clear' | 'cloudy' | 'rain' | 'snow';
  type WeatherIntensity = 'light' | 'moderate' | 'heavy';

  function getConfiguredOpenWeatherMapKey(): string {
    const raw = (process.env.OPENWEATHERMAP_API_KEY || '').trim();
    if (!raw || raw === 'MY_OPENWEATHERMAP_API_KEY') return '';
    return raw;
  }

  function mapOpenWeatherMapPayload(data: {
    coord?: { lat?: number; lon?: number };
    weather?: Array<{ id?: number; main?: string; description?: string; icon?: string }>;
    main?: { temp?: number; feels_like?: number; humidity?: number };
    visibility?: number;
    wind?: { speed?: number };
    clouds?: { all?: number };
    rain?: { '1h'?: number; '3h'?: number };
    snow?: { '1h'?: number; '3h'?: number };
    dt?: number;
    sys?: { sunrise?: number; sunset?: number };
    name?: string;
  }) {
    const primary = data.weather?.[0] || {};
    const code = Number(primary.id ?? 800);
    const owmDesc = String(primary.description || '').trim();
    const iconCode = String(primary.icon || '');
    const cloudCover = Math.round(Number(data.clouds?.all ?? 0));
    const rain1h = Number(data.rain?.['1h'] ?? data.rain?.['3h'] ?? 0);
    const snow1h = Number(data.snow?.['1h'] ?? data.snow?.['3h'] ?? 0);
    const dt = Number(data.dt ?? Math.floor(Date.now() / 1000));
    const sunrise = Number(data.sys?.sunrise ?? 0);
    const sunset = Number(data.sys?.sunset ?? 0);
    const isDay =
      sunrise > 0 && sunset > 0
        ? dt >= sunrise && dt < sunset
        : !iconCode.endsWith('n');

    let condition: NormalizedWeatherCondition = 'clear';
    let intensity: WeatherIntensity = 'light';
    let conditionLabel = '맑음';
    let detailLabel = owmDesc || '맑은 하늘';
    let hasThunder = false;

    if ((code >= 600 && code <= 622) || snow1h > 0) {
      condition = 'snow';
      conditionLabel = '눈';
      if (code === 602 || code === 622 || snow1h >= 3) {
        intensity = 'heavy';
        detailLabel = owmDesc || '함박눈 / 대설';
      } else if (code === 600 || code === 620) {
        intensity = 'light';
        detailLabel = owmDesc || '약한 눈';
      } else {
        intensity = 'moderate';
        detailLabel = owmDesc || '눈 내림';
      }
    } else if (
      (code >= 200 && code <= 232) ||
      (code >= 300 && code <= 321) ||
      (code >= 500 && code <= 531) ||
      rain1h > 0
    ) {
      condition = 'rain';
      conditionLabel = '비';
      if (code >= 200 && code <= 232) {
        hasThunder = true;
        intensity = 'heavy';
        detailLabel = owmDesc || '뇌우 및 폭우';
      } else if (code >= 300 && code <= 321) {
        intensity = 'light';
        detailLabel = owmDesc || '이슬비';
      } else if (code === 502 || code === 503 || code === 504 || code === 522 || rain1h >= 7) {
        intensity = 'heavy';
        detailLabel = owmDesc || '강한 비 / 폭우';
      } else if (code === 500 || code === 520) {
        intensity = 'light';
        detailLabel = owmDesc || '가벼운 비';
      } else {
        intensity = 'moderate';
        detailLabel = owmDesc || '비 내림';
      }
    } else if ((code >= 701 && code <= 781) || (code >= 803 && code <= 804) || cloudCover >= 55) {
      condition = 'cloudy';
      conditionLabel = '흐림';
      intensity = cloudCover >= 85 ? 'heavy' : 'moderate';
      detailLabel = owmDesc || (code >= 701 && code <= 781 ? '안개 / 박무' : '흐림');
    } else {
      condition = 'clear';
      conditionLabel = '맑음';
      intensity = 'light';
      detailLabel = owmDesc || (code === 801 || code === 802 ? '구름 조금' : '쾌청함');
    }

    const recommendedVision: 'day' | 'night' =
      condition === 'rain' || condition === 'snow'
        ? 'night'
        : condition === 'cloudy'
        ? !isDay || cloudCover >= 70
          ? 'night'
          : 'day'
        : isDay
        ? 'day'
        : 'night';

    return {
      provider: 'OpenWeatherMap API',
      openWeatherMapActive: true,
      cityName: data.name || '고양시',
      latitude: Number((data.coord?.lat ?? 37.6584).toFixed(4)),
      longitude: Number((data.coord?.lon ?? 126.832).toFixed(4)),
      observedAt: new Date(dt * 1000).toISOString(),
      fetchedAt: new Date().toISOString(),
      temperatureC: Number((data.main?.temp ?? 0).toFixed(1)),
      apparentTemperatureC: Number((data.main?.feels_like ?? data.main?.temp ?? 0).toFixed(1)),
      humidityPct: Math.round(Number(data.main?.humidity ?? 0)),
      cloudCoverPct: cloudCover,
      precipitationMm: Number(rain1h.toFixed(2)),
      snowfallCm: Number((snow1h / 10).toFixed(2)),
      windSpeedKmh: Number((Number(data.wind?.speed ?? 0) * 3.6).toFixed(1)),
      visibilityM: Math.round(Number(data.visibility ?? 10000)),
      weatherCode: code,
      condition,
      intensity,
      hasThunder,
      conditionLabel,
      detailLabel,
      isDay,
      recommendedVision,
    };
  }

  function mapOpenMeteoWeather(current: {
    weather_code?: number;
    precipitation?: number;
    rain?: number;
    showers?: number;
    snowfall?: number;
    cloud_cover?: number;
    is_day?: number;
  }): {
    condition: NormalizedWeatherCondition;
    intensity: WeatherIntensity;
    hasThunder: boolean;
    conditionLabel: string;
    detailLabel: string;
    isDay: boolean;
    recommendedVision: 'day' | 'night';
  } {
    const code = Number(current.weather_code ?? 0);
    const snowfall = Number(current.snowfall ?? 0);
    const rainAmt = Number(current.rain ?? 0) + Number(current.showers ?? 0) + Number(current.precipitation ?? 0);
    const cloudCover = Number(current.cloud_cover ?? 0);
    const isDay = Number(current.is_day ?? 1) === 1;

    const snowCodes = new Set([71, 73, 75, 77, 85, 86]);
    const rainCodes = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
    const cloudyCodes = new Set([2, 3, 45, 48]);

    let condition: NormalizedWeatherCondition = 'clear';
    let intensity: WeatherIntensity = 'light';
    let hasThunder = false;
    let conditionLabel = '맑음';
    let detailLabel = '맑은 하늘';

    if (snowfall > 0 || snowCodes.has(code)) {
      condition = 'snow';
      conditionLabel = '눈';
      intensity = code === 75 || code === 86 || snowfall >= 1.5 ? 'heavy' : code === 71 || code === 85 ? 'light' : 'moderate';
      detailLabel = code === 75 || code === 86 ? '강설 / 함박눈' : '눈 내림';
    } else if (rainAmt > 0 || rainCodes.has(code)) {
      condition = 'rain';
      conditionLabel = '비';
      hasThunder = code >= 95;
      intensity =
        code >= 95 || code === 65 || code === 82 || rainAmt >= 7
          ? 'heavy'
          : (code >= 51 && code <= 57) || code === 61 || code === 80
          ? 'light'
          : 'moderate';
      detailLabel =
        code >= 95
          ? '뇌우 및 폭우'
          : code >= 80
          ? '소나기'
          : code >= 51 && code <= 57
          ? '이슬비'
          : '비 내림';
    } else if (cloudyCodes.has(code) || cloudCover >= 60) {
      condition = 'cloudy';
      conditionLabel = '흐림';
      intensity = cloudCover >= 85 ? 'heavy' : 'moderate';
      detailLabel =
        code === 45 || code === 48
          ? '안개 낌'
          : cloudCover >= 85 || code === 3
          ? '짙은 흐림'
          : '구름 많음';
    } else {
      condition = 'clear';
      conditionLabel = '맑음';
      intensity = 'light';
      detailLabel = code === 1 ? '대체로 맑음' : '쾌청함';
    }

    const recommendedVision: 'day' | 'night' =
      condition === 'rain' || condition === 'snow'
        ? 'night'
        : condition === 'cloudy'
        ? !isDay || cloudCover >= 70
          ? 'night'
          : 'day'
        : isDay
        ? 'day'
        : 'night';

    return {
      condition,
      intensity,
      hasThunder,
      conditionLabel,
      detailLabel,
      isDay,
      recommendedVision,
    };
  }

  app.get('/api/weather', async (req, res) => {
    const rawLat = Number(req.query.lat);
    const rawLng = Number(req.query.lng);
    const lat = Number.isFinite(rawLat) && rawLat >= -90 && rawLat <= 90 ? rawLat : 37.6584;
    const lng = Number.isFinite(rawLng) && rawLng >= -180 && rawLng <= 180 ? rawLng : 126.832;
    const forceRefresh = req.query.refresh === '1';

    const owmApiKey = getConfiguredOpenWeatherMapKey();
    const cacheKey = `${owmApiKey ? 'owm' : 'om'}:${lat.toFixed(2)},${lng.toFixed(2)}`;
    const cached = weatherCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAtMs < WEATHER_CACHE_TTL_MS) {
      res.json({ ...cached.payload, cached: true });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      if (owmApiKey) {
        try {
          const owmUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(
            lat.toFixed(4)
          )}&lon=${encodeURIComponent(lng.toFixed(4))}&appid=${encodeURIComponent(
            owmApiKey
          )}&units=metric&lang=kr`;

          const owmRes = await fetch(owmUrl, {
            signal: controller.signal,
            headers: {
              'User-Agent': 'BalhaeEmpireDriveWeather/1.0',
              Accept: 'application/json',
            },
          });

          if (!owmRes.ok) {
            throw new Error(`OWM_HTTP_${owmRes.status}`);
          }

          const owmJson = await owmRes.json();
          const payload = mapOpenWeatherMapPayload(owmJson);
          weatherCache.set(cacheKey, { fetchedAtMs: Date.now(), payload });
          res.json(payload);
          return;
        } catch (owmErr) {
          console.warn(
            'OpenWeatherMap upstream failed, falling back to Open-Meteo:',
            owmErr instanceof Error ? owmErr.message : 'UNKNOWN'
          );
        }
      }

      const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
        lat.toFixed(4)
      )}&longitude=${encodeURIComponent(
        lng.toFixed(4)
      )}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,wind_speed_10m&timezone=Asia%2FSeoul`;

      const response = await fetch(apiUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'BalhaeEmpireDriveWeather/1.0',
          Accept: 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error(`Weather upstream HTTP ${response.status}`);
      }
      const data = (await response.json()) as {
        current?: {
          time?: string;
          temperature_2m?: number;
          relative_humidity_2m?: number;
          apparent_temperature?: number;
          is_day?: number;
          precipitation?: number;
          rain?: number;
          showers?: number;
          snowfall?: number;
          weather_code?: number;
          cloud_cover?: number;
          wind_speed_10m?: number;
        };
      };

      const current = data.current || {};
      const mapped = mapOpenMeteoWeather(current);
      const payload = {
        provider: owmApiKey ? 'OpenWeatherMap Fallback (Open-Meteo)' : 'Open-Meteo Real-Time API',
        openWeatherMapActive: false,
        fallbackUsed: Boolean(owmApiKey),
        cityName: '고양시',
        latitude: Number(lat.toFixed(4)),
        longitude: Number(lng.toFixed(4)),
        observedAt: current.time || new Date().toISOString(),
        fetchedAt: new Date().toISOString(),
        temperatureC: Number((current.temperature_2m ?? 0).toFixed(1)),
        apparentTemperatureC: Number((current.apparent_temperature ?? current.temperature_2m ?? 0).toFixed(1)),
        humidityPct: Math.round(Number(current.relative_humidity_2m ?? 0)),
        cloudCoverPct: Math.round(Number(current.cloud_cover ?? 0)),
        precipitationMm: Number(Number(current.precipitation ?? 0).toFixed(2)),
        snowfallCm: Number(Number(current.snowfall ?? 0).toFixed(2)),
        windSpeedKmh: Number(Number(current.wind_speed_10m ?? 0).toFixed(1)),
        visibilityM: mapped.condition === 'rain' || mapped.condition === 'snow' ? 4500 : 10000,
        weatherCode: Number(current.weather_code ?? 0),
        ...mapped,
      };

      weatherCache.set(cacheKey, { fetchedAtMs: Date.now(), payload });
      res.json(payload);
    } catch (err) {
      if (cached) {
        res.json({ ...cached.payload, cached: true, stale: true });
        return;
      }
      res.status(502).json({
        error: '실시간 날씨 API 데이터를 불러오지 못했습니다.',
        details: err instanceof Error ? err.name : 'WEATHER_FETCH_ERROR',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const publicDir = path.resolve(__dirname, 'public');
  const hasDistBuild = fs.existsSync(path.join(distDir, 'index.html'));
  const shouldUseViteDev =
    process.env.NODE_ENV === 'development' ||
    (!hasDistBuild && process.env.NODE_ENV !== 'production');

  if (shouldUseViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.use(express.static(publicDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
