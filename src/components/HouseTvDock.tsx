import React, { useCallback, useEffect, useState } from 'react';
import { useSimulationStore } from '../store/simulationStore';
import { HouseProperty, ImperialBroadcastCategory } from '../types';
import {
  Crown,
  ExternalLink,
  Maximize2,
  Megaphone,
  Newspaper,
  Radio,
  RefreshCw,
  Send,
  Trash2,
  Tv,
  X,
} from 'lucide-react';

export interface KoreanNewsItem {
  id: string;
  outletId: string;
  outletName: string;
  category: string;
  title: string;
  link: string;
  pubDate: string;
  summary: string;
}

export type TvChannelId = 'imperial' | 'kr_news' | 'car' | 'lake';

const KOREAN_MEDIA_OUTLETS: Array<{ id: string; label: string; badge: string }> = [
  { id: 'all', label: '전체 종합', badge: 'LIVE' },
  { id: 'yonhap', label: '연합뉴스', badge: '통신' },
  { id: 'kbs', label: 'KBS', badge: '공영' },
  { id: 'mbc', label: 'MBC', badge: '지상파' },
  { id: 'sbs', label: 'SBS', badge: '지상파' },
  { id: 'ytn', label: 'YTN', badge: '24시보도' },
  { id: 'jtbc', label: 'JTBC', badge: '종편' },
  { id: 'donga', label: '동아일보', badge: '일간' },
  { id: 'khan', label: '경향신문', badge: '일간' },
  { id: 'hani', label: '한겨레', badge: '일간' },
  { id: 'hankyung', label: '한국경제', badge: '경제' },
];

const IMPERIAL_CATEGORIES: ImperialBroadcastCategory[] = [
  '황제 칙령',
  '정부 발표',
  '긴급 속보',
  '경제·부동산',
  '시민 제보',
];

function formatBroadcastTime(isoOrDate: string): string {
  const parsed = Date.parse(isoOrDate);
  if (Number.isNaN(parsed)) return '';
  return new Date(parsed).toLocaleString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

interface HouseTvDockProps {
  houseName: string;
  isKoreanPalaceView?: boolean;
  initialChannel?: TvChannelId;
  onSuccessNotice: (msg: string) => void;
  defaultOpenFullscreen?: boolean;
  onCloseFullscreenOnly?: () => void;
}

export const HouseTvDock: React.FC<HouseTvDockProps> = ({
  houseName,
  isKoreanPalaceView = false,
  initialChannel = 'imperial',
  onSuccessNotice,
  defaultOpenFullscreen = false,
  onCloseFullscreenOnly,
}) => {
  const { currentUser, isDeveloper, imperialNews, publishImperialNews, deleteImperialNews } =
    useSimulationStore();

  const [isTvOn, setIsTvOn] = useState(true);
  const [tvChannel, setTvChannel] = useState<TvChannelId>(initialChannel);
  const [selectedNewsOutlet, setSelectedNewsOutlet] = useState<string>('all');
  const [koreanNewsItems, setKoreanNewsItems] = useState<KoreanNewsItem[]>([]);
  const [koreanNewsLoading, setKoreanNewsLoading] = useState<boolean>(false);
  const [koreanNewsError, setKoreanNewsError] = useState<string | null>(null);
  const [koreanNewsUpdatedAt, setKoreanNewsUpdatedAt] = useState<string | null>(null);
  const [activeTickerIdx, setActiveTickerIdx] = useState<number>(0);
  const [activeImperialIdx, setActiveImperialIdx] = useState<number>(0);
  const [isTvFullscreenOpen, setIsTvFullscreenOpen] = useState<boolean>(defaultOpenFullscreen);

  // Imperial Government Broadcast Composer ("내가 뉴스 내기")
  const [isComposerOpen, setIsComposerOpen] = useState<boolean>(false);
  const [newsCategory, setNewsCategory] = useState<ImperialBroadcastCategory>('정부 발표');
  const [newsHeadline, setNewsHeadline] = useState<string>('');
  const [newsBody, setNewsBody] = useState<string>('');
  const [newsUrgent, setNewsUrgent] = useState<boolean>(true);

  const loadKoreanNews = useCallback(async (outlet: string, forceRefresh = false) => {
    setKoreanNewsLoading(true);
    setKoreanNewsError(null);
    try {
      const url = `/api/korean-news?outlet=${encodeURIComponent(outlet)}${
        forceRefresh ? '&refresh=1' : ''
      }`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        items?: KoreanNewsItem[];
        updatedAt?: string;
        error?: string;
      };
      if (Array.isArray(data.items) && data.items.length > 0) {
        setKoreanNewsItems(data.items);
        setActiveTickerIdx(0);
        setKoreanNewsUpdatedAt(data.updatedAt || new Date().toISOString());
      } else {
        setKoreanNewsItems([]);
        setKoreanNewsError(data.error || '현재 불러온 뉴스 기사가 없습니다.');
      }
    } catch {
      setKoreanNewsError('한국 언론 실시간 피드 서버 연결을 확인하고 있습니다.');
    } finally {
      setKoreanNewsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isTvOn && !isTvFullscreenOpen) return;
    if (tvChannel !== 'kr_news' && !isTvFullscreenOpen) return;
    void loadKoreanNews(selectedNewsOutlet);
  }, [isTvOn, tvChannel, selectedNewsOutlet, isTvFullscreenOpen, loadKoreanNews]);

  useEffect(() => {
    if (!isTvOn || tvChannel !== 'kr_news' || koreanNewsItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveTickerIdx((prev) => (prev + 1) % koreanNewsItems.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isTvOn, tvChannel, koreanNewsItems.length]);

  useEffect(() => {
    if (!isTvOn || tvChannel !== 'imperial' || imperialNews.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveImperialIdx((prev) => (prev + 1) % imperialNews.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isTvOn, tvChannel, imperialNews.length]);

  const handlePublishNews = (e: React.FormEvent) => {
    e.preventDefault();
    const res = publishImperialNews({
      category: newsCategory,
      headline: newsHeadline,
      body: newsBody,
      isUrgent: newsUrgent,
    });
    if (res.success) {
      onSuccessNotice(res.message);
      setNewsHeadline('');
      setNewsBody('');
      setIsComposerOpen(false);
      setActiveImperialIdx(0);
      setTvChannel('imperial');
    } else {
      onSuccessNotice(res.message);
    }
  };

  const handleDeleteBroadcast = (id: string) => {
    const res = deleteImperialNews(id);
    if (res.success) {
      onSuccessNotice(res.message);
      setActiveImperialIdx(0);
    } else {
      onSuccessNotice(res.message);
    }
  };

  const closeFullscreen = () => {
    setIsTvFullscreenOpen(false);
    if (onCloseFullscreenOnly) {
      onCloseFullscreenOnly();
    }
  };

  const renderFullscreenModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-5xl rounded-3xl bg-slate-950 border-2 border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* TV Top Bezel */}
        <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                tvChannel === 'imperial'
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                  : 'bg-rose-600/20 border-rose-500/50 text-rose-400'
              }`}
            >
              {tvChannel === 'imperial' ? (
                <Crown className="w-4 h-4" />
              ) : (
                <Radio className="w-4 h-4 animate-pulse" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2 flex-wrap">
                <span>
                  {houseName} ·{' '}
                  {isKoreanPalaceView ? '자개 스마트 병풍 4K' : '100인치 4K OLED TV'}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-600 text-white font-black">
                  LIVE ON AIR
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 truncate">
                {tvChannel === 'imperial'
                  ? `발해제국 황실정부방송 (CH 1) · 내가 직접 뉴스 보도 · 총 ${imperialNews.length}건 송출 중`
                  : `대한민국 실시간 언론 (KBS · MBC · SBS · YTN · JTBC · 연합뉴스 · 일간지)${
                      koreanNewsUpdatedAt ? ` · ${formatBroadcastTime(koreanNewsUpdatedAt)}` : ''
                    }`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => setTvChannel('imperial')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-colors ${
                tvChannel === 'imperial'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              👑 황실정부방송
            </button>
            <button
              type="button"
              onClick={() => setTvChannel('kr_news')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-colors ${
                tvChannel === 'kr_news'
                  ? 'bg-rose-600 text-white border-rose-400 shadow'
                  : 'bg-slate-800 text-rose-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              🇰🇷 한국언론 LIVE
            </button>
            {tvChannel === 'imperial' ? (
              <button
                type="button"
                onClick={() => setIsComposerOpen((v) => !v)}
                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1 shadow"
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>{isComposerOpen ? '작성 닫기' : '내가 뉴스 내기'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void loadKoreanNews(selectedNewsOutlet, true)}
                disabled={koreanNewsLoading}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300 flex items-center gap-1.5 border border-slate-700 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${koreanNewsLoading ? 'animate-spin' : ''}`} />
                <span>새로고침</span>
              </button>
            )}
            <button
              type="button"
              onClick={closeFullscreen}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="TV 닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-Bar: Imperial Composer OR Korean Outlet Selector */}
        {tvChannel === 'imperial' ? (
          isComposerOpen && (
            <form
              onSubmit={handlePublishNews}
              className="p-4 bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border-b border-amber-500/40 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 text-xs font-black text-amber-300">
                  <Megaphone className="w-4 h-4" />
                  <span>
                    황실정부방송 뉴스 송출국 (보도자: {currentUser.nickname} · 전 가구 TV 실시간 동시 방영)
                  </span>
                </div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-rose-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsUrgent}
                    onChange={(e) => setNewsUrgent(e.target.checked)}
                    className="rounded accent-rose-500"
                  />
                  <span>🚨 긴급 속보 배너 표시</span>
                </label>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {IMPERIAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewsCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                      newsCategory === cat
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  value={newsHeadline}
                  onChange={(e) => setNewsHeadline(e.target.value)}
                  placeholder="송출할 뉴스 제목(헤드라인)을 입력하세요..."
                  className="sm:col-span-5 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
                <input
                  type="text"
                  value={newsBody}
                  onChange={(e) => setNewsBody(e.target.value)}
                  placeholder="상세 보도 내용 (생략 시 자동 요약 문구 입력)..."
                  className="sm:col-span-5 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>뉴스 내기</span>
                </button>
              </div>
            </form>
          )
        ) : (
          <div className="px-5 py-2.5 bg-slate-900/70 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto">
            {KOREAN_MEDIA_OUTLETS.map((outlet) => (
              <button
                key={outlet.id}
                type="button"
                onClick={() => setSelectedNewsOutlet(outlet.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap shrink-0 border transition-colors ${
                  selectedNewsOutlet === outlet.id
                    ? 'bg-rose-600 text-white border-rose-400 shadow'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {outlet.label}
                <span className="ml-1 text-[10px] opacity-75 font-mono">{outlet.badge}</span>
              </button>
            ))}
          </div>
        )}

        {/* Main Screen Content */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {tvChannel === 'imperial' ? (
            imperialNews.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-400 space-y-3">
                <p>현재 송출 중인 황실정부방송 뉴스가 없습니다.</p>
                <button
                  type="button"
                  onClick={() => setIsComposerOpen(true)}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs"
                >
                  📢 첫 뉴스 직접 내기
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {imperialNews.map((item) => {
                  const canDelete =
                    isDeveloper ||
                    currentUser.socialRank === '황제' ||
                    item.authorId === currentUser.id;
                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                        item.isUrgent
                          ? 'bg-gradient-to-br from-amber-950/45 via-slate-900 to-rose-950/30 border-amber-400/60'
                          : 'bg-slate-900/90 border-slate-800'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.isUrgent && (
                              <span className="px-2 py-0.5 rounded bg-rose-600 text-white font-black text-[10px] animate-pulse">
                                긴급 속보
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 font-black">
                              {item.category}
                            </span>
                            <span className="text-cyan-300 font-bold">{item.anchorName}</span>
                          </div>
                          <span className="text-slate-400 font-mono">
                            {formatBroadcastTime(item.publishedAt)}
                          </span>
                        </div>
                        <h4 className="text-sm font-black text-white leading-snug">
                          {item.headline}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">{item.body}</p>
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                        <span className="text-amber-300/90 font-bold">
                          👑 대발해제국 황실정부방송 (전 가구 동시 송출)
                        </span>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeleteBroadcast(item.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>내리기</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : koreanNewsLoading && koreanNewsItems.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400 font-mono">
              📡 한국 주요 언론사 실시간 뉴스 피드를 수신하고 있습니다...
            </div>
          ) : koreanNewsError && koreanNewsItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-rose-300 space-y-3">
              <p>{koreanNewsError}</p>
              <button
                type="button"
                onClick={() => void loadKoreanNews(selectedNewsOutlet, true)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
              >
                다시 연결하기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {koreanNewsItems.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-rose-400/70 hover:bg-slate-900 transition-all flex flex-col justify-between gap-2.5 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40 font-black">
                          {item.outletName}
                        </span>
                        <span className="text-slate-500 font-semibold">{item.category}</span>
                      </span>
                      <span className="text-slate-400 font-mono">
                        {formatBroadcastTime(item.pubDate)}
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-white group-hover:text-rose-200 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-cyan-300 font-bold">
                    <span className="flex items-center gap-1">
                      <Newspaper className="w-3.5 h-3.5" />
                      <span>원문 기사 보기</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Breaking News Ticker */}
        <div
          className={`px-5 py-2.5 border-t flex items-center gap-3 text-xs ${
            tvChannel === 'imperial'
              ? 'bg-amber-950/80 border-amber-500/40'
              : 'bg-rose-950/80 border-rose-500/40'
          }`}
        >
          <span
            className={`px-2 py-0.5 rounded font-black text-[10px] shrink-0 ${
              tvChannel === 'imperial' ? 'bg-amber-400 text-slate-950' : 'bg-rose-600 text-white'
            }`}
          >
            {tvChannel === 'imperial' ? '황실정부방송 속보' : '한국 언론 속보'}
          </span>
          <span className="text-white font-bold truncate">
            {tvChannel === 'imperial'
              ? imperialNews[activeImperialIdx]
                ? `[${imperialNews[activeImperialIdx].category} · ${imperialNews[activeImperialIdx].anchorName}] ${imperialNews[activeImperialIdx].headline}`
                : '대발해제국 황실정부방송 정상 송출 중'
              : koreanNewsItems[activeTickerIdx]
              ? `[${koreanNewsItems[activeTickerIdx].outletName}] ${koreanNewsItems[activeTickerIdx].title}`
              : '한국 주요 언론사 수신 중...'}
          </span>
        </div>
      </div>
    </div>
  );

  // If used purely as a launchable modal (e.g. from RealEstateMarket cards)
  if (onCloseFullscreenOnly) {
    return isTvFullscreenOpen ? renderFullscreenModal() : null;
  }

  return (
    <>
      <div
        className={`lg:col-span-7 lg:ml-auto w-full max-w-xl backdrop-blur-md rounded-2xl p-2.5 shadow-2xl space-y-2 ${
          isKoreanPalaceView
            ? 'bg-[#1a0f0a]/85 border-2 border-amber-500/60'
            : 'bg-black/80 border-2 border-slate-700/80'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-1 flex-wrap">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-200">
            {isKoreanPalaceView ? (
              <Crown className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Tv className="w-3.5 h-3.5 text-cyan-400" />
            )}
            <span>
              {isKoreanPalaceView ? '황실 나전칠기 스마트 병풍 4K' : '100인치 4K OLED TV'}
            </span>
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setIsTvOn(true);
                setTvChannel('imperial');
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-black transition-colors ${
                tvChannel === 'imperial'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-amber-300 hover:text-white bg-slate-800/70'
              }`}
            >
              👑 황실정부방송
            </button>
            <button
              type="button"
              onClick={() => {
                setIsTvOn(true);
                setTvChannel('kr_news');
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-black transition-colors ${
                tvChannel === 'kr_news'
                  ? 'bg-rose-600 text-white shadow'
                  : 'text-slate-300 hover:text-white bg-slate-800/70'
              }`}
            >
              🇰🇷 한국언론 LIVE
            </button>
            <button
              type="button"
              onClick={() => {
                setIsTvOn(true);
                setTvChannel('car');
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                tvChannel === 'car' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              카레이싱
            </button>
            <button
              type="button"
              onClick={() => {
                setIsTvOn(true);
                setTvChannel('lake');
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                tvChannel === 'lake'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isKoreanPalaceView ? '한강누각' : '힐링캠'}
            </button>
            <button
              type="button"
              onClick={() => setIsTvFullscreenOpen(true)}
              className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600/80 hover:bg-indigo-500 text-white flex items-center gap-1"
              title="TV 크게 보기"
            >
              <Maximize2 className="w-2.5 h-2.5" />
              <span>확대</span>
            </button>
            <button
              type="button"
              onClick={() => setIsTvOn(!isTvOn)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                isTvOn ? 'bg-slate-700 text-cyan-300' : 'bg-red-950 text-red-400'
              }`}
            >
              {isTvOn ? 'OFF' : 'ON'}
            </button>
          </div>
        </div>

        {isTvOn ? (
          tvChannel === 'imperial' ? (
            <div className="rounded-xl p-2.5 bg-slate-950/95 border border-amber-500/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span className="px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-black">
                    CH 1 황실정부방송
                  </span>
                  <span className="text-slate-400 font-mono">
                    실시간 보도 {imperialNews.length}건
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsComposerOpen((v) => !v)}
                  className="px-2 py-0.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[10px] flex items-center gap-1"
                >
                  <Megaphone className="w-3 h-3" />
                  <span>{isComposerOpen ? '닫기' : '내가 뉴스 내기'}</span>
                </button>
              </div>

              {isComposerOpen && (
                <form
                  onSubmit={handlePublishNews}
                  className="p-2 rounded-lg bg-slate-900 border border-amber-500/40 space-y-1.5"
                >
                  <div className="flex items-center gap-1 flex-wrap">
                    {IMPERIAL_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewsCategory(cat)}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${
                          newsCategory === cat
                            ? 'bg-amber-400 text-slate-950 border-amber-300'
                            : 'bg-slate-950 text-slate-400 border-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={newsHeadline}
                    onChange={(e) => setNewsHeadline(e.target.value)}
                    placeholder="뉴스 헤드라인 입력..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-[11px] text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newsBody}
                      onChange={(e) => setNewsBody(e.target.value)}
                      placeholder="상세 내용 (선택)..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-[11px] text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] shrink-0"
                    >
                      송출
                    </button>
                  </div>
                </form>
              )}

              {imperialNews[activeImperialIdx] && (
                <div className="p-2 rounded-lg bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-500/35">
                  <div className="flex items-center justify-between gap-2 text-[10px] mb-0.5">
                    <span className="inline-flex items-center gap-1 font-black text-amber-300">
                      {imperialNews[activeImperialIdx].isUrgent && (
                        <span className="px-1.5 py-0.2 rounded bg-rose-600 text-white animate-pulse">
                          속보
                        </span>
                      )}
                      <span>{imperialNews[activeImperialIdx].category}</span>
                      <span className="text-cyan-300">
                        · {imperialNews[activeImperialIdx].anchorName}
                      </span>
                    </span>
                    <span className="text-slate-400 font-mono">
                      {formatBroadcastTime(imperialNews[activeImperialIdx].publishedAt)}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-white leading-snug line-clamp-1">
                    {imperialNews[activeImperialIdx].headline}
                  </h4>
                  <p className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
                    {imperialNews[activeImperialIdx].body}
                  </p>
                </div>
              )}

              <div className="space-y-1 max-h-[66px] overflow-y-auto pr-0.5">
                {imperialNews.slice(0, 3).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveImperialIdx(idx)}
                    className={`w-full flex items-center justify-between gap-2 px-1.5 py-1 rounded text-[11px] text-left transition-colors ${
                      idx === activeImperialIdx ? 'bg-amber-500/15 text-amber-100' : 'hover:bg-white/5 text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 font-bold text-[9px] shrink-0">
                        {item.category}
                      </span>
                      <span className="truncate">{item.headline}</span>
                    </span>
                    <span className="text-[9px] text-slate-500 shrink-0">{item.anchorName}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : tvChannel === 'kr_news' ? (
            <div className="rounded-xl p-2.5 bg-slate-950/95 border border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 overflow-x-auto pb-0.5 max-w-full">
                  {KOREAN_MEDIA_OUTLETS.map((outlet) => (
                    <button
                      key={outlet.id}
                      type="button"
                      onClick={() => setSelectedNewsOutlet(outlet.id)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shrink-0 border transition-colors ${
                        selectedNewsOutlet === outlet.id
                          ? 'bg-rose-500/25 text-rose-200 border-rose-400/60'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {outlet.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => void loadKoreanNews(selectedNewsOutlet, true)}
                  disabled={koreanNewsLoading}
                  className="p-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 disabled:opacity-50"
                  title="한국 언론 최신 기사 새로고침"
                >
                  <RefreshCw className={`w-3 h-3 ${koreanNewsLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {koreanNewsLoading && koreanNewsItems.length === 0 ? (
                <div className="py-3 text-center text-[11px] text-slate-400 font-mono">
                  📡 KBS · MBC · SBS · YTN · JTBC · 연합뉴스 실시간 수신 중...
                </div>
              ) : koreanNewsError && koreanNewsItems.length === 0 ? (
                <div className="py-2.5 text-center text-[11px] text-rose-300">
                  {koreanNewsError}
                </div>
              ) : (
                <>
                  {koreanNewsItems[activeTickerIdx] && (
                    <a
                      href={koreanNewsItems[activeTickerIdx].link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-2 rounded-lg bg-gradient-to-r from-rose-950/60 via-slate-900 to-slate-900 border border-rose-500/35 hover:border-rose-400 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] mb-0.5">
                        <span className="inline-flex items-center gap-1 font-black text-rose-300">
                          <span className="px-1.5 py-0.2 rounded bg-rose-600 text-white animate-pulse">
                            LIVE 속보
                          </span>
                          <span>{koreanNewsItems[activeTickerIdx].outletName}</span>
                        </span>
                        <span className="text-slate-400 font-mono flex items-center gap-1">
                          {formatBroadcastTime(koreanNewsItems[activeTickerIdx].pubDate)}
                          <ExternalLink className="w-2.5 h-2.5" />
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-white leading-snug line-clamp-1">
                        {koreanNewsItems[activeTickerIdx].title}
                      </h4>
                    </a>
                  )}

                  <div className="space-y-1 max-h-[82px] overflow-y-auto pr-0.5">
                    {koreanNewsItems.slice(0, 4).map((item) => (
                      <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-1.5 py-1 rounded hover:bg-white/5 text-[11px] transition-colors group"
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span className="px-1.5 py-0.2 rounded bg-slate-800 text-cyan-300 font-bold text-[9px] shrink-0">
                            {item.outletName}
                          </span>
                          <span className="text-slate-200 group-hover:text-white truncate">
                            {item.title}
                          </span>
                        </span>
                        <ExternalLink className="w-2.5 h-2.5 text-slate-500 group-hover:text-cyan-300 shrink-0" />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="rounded-xl p-2.5 bg-slate-950/90 border border-white/10 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="px-1.5 py-0.2 rounded bg-red-600 text-white font-black animate-pulse">
                  LIVE
                </span>
                <span className="text-slate-400 font-mono">
                  {tvChannel === 'car'
                    ? '모터스포츠 슈퍼카 채널 (CH 7)'
                    : isKoreanPalaceView
                    ? '행주산성 한강 야경 실시간 전경 (CH 11)'
                    : '일산 호수공원 4K 라이브 (CH 11)'}
                </span>
              </div>
              <h4 className="text-xs font-black text-white truncate">
                {tvChannel === 'car'
                  ? '⚡ EM오토 NO.1 & 현대 아이오닉5·아우디 A6 고양대로 고속 주행 테스트'
                  : isKoreanPalaceView
                  ? '🏯 행주궁 누각에서 바라보는 한강 노을과 방화대교 황실 야경'
                  : '🌿 일산 호수공원 평화누리길 음악분수 및 힐링 라이브'}
              </h4>
            </div>
          )
        ) : (
          <div className="rounded-xl py-3 text-center text-slate-500 text-[11px] font-mono bg-slate-950/80 border border-white/5">
            {isKoreanPalaceView ? '[자개 스마트 병풍 절전 모드]' : '[OLED TV 대기 모드]'}
          </div>
        )}
      </div>

      {isTvFullscreenOpen && renderFullscreenModal()}
    </>
  );
};

interface HouseTvModalLauncherProps {
  house: HouseProperty | null;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
  initialChannel?: TvChannelId;
}

export const HouseTvModalLauncher: React.FC<HouseTvModalLauncherProps> = ({
  house,
  onClose,
  onSuccessNotice,
  initialChannel = 'imperial',
}) => {
  if (!house) return null;
  const isKoreanPalace =
    house.decoration?.wallpaper === 'korean_palace_dancheong' || house.houseType === '궁전';
  return (
    <HouseTvDock
      key={`${house.id}-${initialChannel}`}
      houseName={house.name}
      isKoreanPalaceView={isKoreanPalace}
      initialChannel={initialChannel}
      onSuccessNotice={onSuccessNotice}
      defaultOpenFullscreen={true}
      onCloseFullscreenOnly={onClose}
    />
  );
};
