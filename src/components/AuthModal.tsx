import React, { useState } from 'react';
import { useSimulationStore } from '../store/simulationStore';
import { UserPlus, LogIn, X, CheckCircle, ShieldAlert, ArrowRight, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice: (msg: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccessNotice }) => {
  const { users, currentUserId, registerUser, loginUser, switchUserById } = useSimulationStore();
  const [activeMode, setActiveMode] = useState<'register' | 'switch'>('register');
  const [nicknameInput, setNicknameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = nicknameInput.trim();
    if (!trimmed) {
      setErrorMsg('닉네임을 입력해주세요.');
      return;
    }
    if (trimmed.length < 2) {
      setErrorMsg('닉네임은 2글자 이상 입력해주세요.');
      return;
    }
    const result = registerUser(trimmed);
    if (!result.success) {
      setErrorMsg(result.message || '가입에 실패했습니다.');
      return;
    }
    onSuccessNotice(`환영합니다! [${trimmed}] 닉네임으로 가입되었습니다. (정착 지원금 10,000,000원 지급)`);
    setNicknameInput('');
    onClose();
  };

  const handleQuickSwitch = (userId: string, name: string) => {
    switchUserById(userId);
    onSuccessNotice(`[${name}] 계정으로 전환되었습니다.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-900/50">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-cyan-400" />
              <span>대발해제국 시민 등록</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              1인 1닉네임 등록으로 즉시 자동차 시뮬레이션을 시작하세요.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selectors */}
        <div className="grid grid-cols-2 p-1.5 bg-slate-950/70 border-b border-slate-800 text-xs font-medium">
          <button
            onClick={() => {
              setActiveMode('register');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg transition-all ${
              activeMode === 'register'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            신규 닉네임 회원가입
          </button>
          <button
            onClick={() => {
              setActiveMode('switch');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg transition-all ${
              activeMode === 'switch'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            기존 계정 목록 ({users.length}명)
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {activeMode === 'register' ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  희망 닉네임 (1인 1닉네임)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={nicknameInput}
                    onChange={(e) => {
                      setNicknameInput(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="예: 현대아반떼매니아, 속도의제왕, 발해주민"
                    maxLength={16}
                    autoFocus
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors text-sm"
                  />
                  <div className="absolute right-3 top-3 text-xs text-slate-500 font-mono">
                    {nicknameInput.length}/16
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  * 비밀번호나 복잡한 절차 없이, 고유한 닉네임만 지정하면 즉시 가입됩니다.
                </p>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 p-3 bg-red-950/50 border border-red-800/80 rounded-xl text-xs text-red-300">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="p-3.5 bg-slate-950/50 border border-slate-800/80 rounded-xl text-xs space-y-1 text-slate-300">
                <div className="flex items-center gap-1.5 font-semibold text-cyan-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>신규 가입 시민 혜택 & 신분 규정</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  가입 즉시 <strong className="text-white font-mono">10,000,000원</strong>의 정착 자금과 <strong className="text-amber-300">[🌾 평민 · 평민(무직업)]</strong> 신분이 부여됩니다.
                  이후 <strong>평민 직업 센터</strong>에서 무직업·배달기사·우버기사·택시기사·경무관·소방관 중 선택해 모두 동일하게 <strong className="text-emerald-300">500,000원</strong>씩 벌 수 있습니다!
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-colors shadow-lg shadow-cyan-500/20 text-sm flex items-center justify-center gap-2"
              >
                <span>이 닉네임으로 평민 시민 등록하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-400 mb-2">
                테스트 및 시뮬레이션을 위해 등록된 시민(평민/황족) 또는 황제 계정으로 즉시 전환할 수 있습니다.
              </p>
              <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                {users.map((u) => {
                  const isCurrent = u.id === currentUserId;
                  const isDev = u.role === 'developer';
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handleQuickSwitch(u.id, u.nickname)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                        isCurrent
                          ? 'bg-amber-950/30 border-amber-500/80 shadow-sm'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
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
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-white">
                              {u.nickname}
                            </span>
                            {isDev ? (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 shadow-sm">
                                👑 황제
                              </span>
                            ) : (
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  u.socialRank === '황족'
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                    : 'bg-slate-800 text-slate-300'
                                }`}
                              >
                                {u.socialRank === '황족' ? '⚜️ 황족' : '🌾 평민'}
                              </span>
                            )}
                            {!isDev && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                                {u.job || '평민(무직업)'}
                              </span>
                            )}
                            {isCurrent && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-300">
                                현재 접속중
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-mono text-slate-400 tabular-nums">
                            {isDev ? '황제 국고: 무한대 (∞)' : `보유 자금: ${u.balance.toLocaleString()}원`}
                          </span>
                        </div>
                      </div>
                      <LogIn className="w-4 h-4 text-slate-400 hover:text-cyan-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
