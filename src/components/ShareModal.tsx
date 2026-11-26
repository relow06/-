import React, { useState } from 'react';
import {
  Copy,
  Check,
  Globe,
  Share2,
  Smartphone,
  X,
  ExternalLink,
  QrCode,
  AlertTriangle,
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
}

const DEFAULT_PUBLIC_SHARE_URL =
  'https://ais-pre-qfcxrghkugzki6thgqhgju-684807320193.asia-northeast1.run.app';

function resolvePublicShareUrl(): {
  publicUrl: string;
  currentOrigin: string;
  isDevOrigin: boolean;
} {
  if (typeof window === 'undefined' || !window.location?.origin) {
    return {
      publicUrl: DEFAULT_PUBLIC_SHARE_URL,
      currentOrigin: DEFAULT_PUBLIC_SHARE_URL,
      isDevOrigin: false,
    };
  }

  const origin = window.location.origin;
  const hostname = window.location.hostname || '';

  if (hostname.startsWith('ais-dev-')) {
    return {
      publicUrl: origin.replace('://ais-dev-', '://ais-pre-'),
      currentOrigin: origin,
      isDevOrigin: true,
    };
  }

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return {
      publicUrl: DEFAULT_PUBLIC_SHARE_URL,
      currentOrigin: origin,
      isDevOrigin: true,
    };
  }

  return {
    publicUrl: origin,
    currentOrigin: origin,
    isDevOrigin: false,
  };
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, onSuccessNotice }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const { publicUrl, currentOrigin, isDevOrigin } = resolvePublicShareUrl();

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(publicUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = publicUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onSuccessNotice('다른 사용자 접속용 공개 사이트 주소가 클립보드에 복사되었습니다!');
      setTimeout(() => setCopied(false), 3000);
    } catch (e) {
      console.error(e);
      onSuccessNotice(`공개 사이트 주소: ${publicUrl}`);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '대발해제국 인생서버',
          text: '대발해제국 인생서버에서 글로벌 자동차 신차·중고차, 고양시 드라이브, 부동산, 직업을 즐겨보세요!',
          url: publicUrl,
        });
      } catch {
        // user cancelled or share failed
      }
    } else {
      handleCopy();
    }
  };

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    publicUrl
  )}&bgcolor=020617&color=22d3ee&qzone=1`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">외부 사용자 공유 사이트 주소</h2>
              <p className="text-xs text-slate-400">다른 PC·모바일에서 접속할 수 있는 공개 링크</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Warning if opened from ais-dev */}
        {isDevOrigin && (
          <div className="p-3.5 rounded-2xl bg-amber-950/50 border border-amber-500/40 space-y-1.5 text-[11px] text-amber-100 leading-relaxed">
            <div className="flex items-center gap-1.5 font-bold text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>개발용 주소(ais-dev)가 아닌 공개 공유 주소(ais-pre)를 사용하세요!</span>
            </div>
            <p className="text-amber-200/90">
              현재 접속 중인 <span className="font-mono text-[10px] break-all">{currentOrigin}</span> 은 개발자 본인 전용 주소라 다른 사람이 접속할 수 없습니다. 아래 <strong>ais-pre 공개 공유 주소</strong>를 복사해 전달해 주세요.
            </p>
            <p className="text-amber-200/80">
              * 공개 주소가 404/권한 오류로 열린다면, AI Studio 상단 우측 <strong>Share(공유) / Deploy</strong>에서 <strong>앱 공유(공개)</strong> 또는 <strong>최신 버전 배포</strong>를 1회 실행해 주세요.
            </p>
          </div>
        )}

        {/* URL Display & Copy */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>다른 사용자 접속용 공개 웹 주소</span>
            </span>
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold"
            >
              <span>새 창 테스트</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </label>
          <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-2xl border border-slate-700">
            <input
              type="text"
              readOnly
              value={publicUrl}
              className="bg-transparent text-cyan-300 font-mono text-xs flex-1 select-all focus:outline-none truncate px-1"
            />
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-colors shrink-0 flex items-center gap-1.5 shadow"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-slate-950" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '복사됨' : '주소 복사'}</span>
            </button>
          </div>
        </div>

        {/* QR Code for Mobile Scanning */}
        <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-center space-y-3">
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-300 font-semibold">
            <QrCode className="w-4 h-4 text-cyan-400" />
            <span>스마트폰 카메라로 스캔하여 모바일 접속</span>
          </div>

          <div className="w-44 h-44 mx-auto rounded-2xl bg-slate-900 border border-cyan-500/30 p-2 flex items-center justify-center shadow-lg">
            <img
              src={qrImageUrl}
              alt="대발해제국 인생서버 QR 코드"
              className="w-full h-full object-contain rounded-xl"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            모바일 브라우저에 최적화되어 한 손으로 신차 출고, 중고 거래, 고양시 드라이브를 즐길 수 있습니다.
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="flex gap-2">
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-slate-700"
            >
              <Share2 className="w-4 h-4 text-cyan-400" />
              <span>모바일로 공유하기</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20"
          >
            <Copy className="w-4 h-4" />
            <span>공개 링크 복사</span>
          </button>
        </div>
      </div>
    </div>
  );
};
