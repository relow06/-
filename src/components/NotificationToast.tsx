import React, { useEffect, useRef } from 'react';
import { CheckCircle, X, Bell } from 'lucide-react';

interface NotificationToastProps {
  message: string | null;
  onClose: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ message, onClose }) => {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onCloseRef.current();
    }, 4500);
    return () => clearTimeout(timer);
  }, [message]);

  if (!message) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-[60] max-w-md sm:w-full animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-slate-900/95 backdrop-blur-md border border-cyan-500/50 shadow-2xl rounded-2xl p-4 flex items-start gap-3 text-slate-100">
        <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
          <CheckCircle className="w-4 h-4" />
        </div>
        <div className="flex-1 pr-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 mb-0.5">
            <Bell className="w-3.5 h-3.5" />
            <span>대발해 알림 센터</span>
          </div>
          <p className="text-xs text-slate-200 leading-snug">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
