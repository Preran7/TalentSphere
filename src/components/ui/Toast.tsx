import { useEffect, useState } from 'react';
import { CheckCircle, Zap, X } from 'lucide-react';

interface ToastProps {
  message: string;
  xp?: number;
  type?: 'success' | 'xp' | 'info';
  onClose: () => void;
}

export function Toast({ message, xp, type = 'success', onClose }: ToastProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onClose, 200);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 bg-zinc-900 text-white rounded-lg shadow-lg toast-slide-in ${
        isExiting ? 'opacity-0 translate-y-[-10px]' : ''
      } transition-all duration-200`}
    >
      {type === 'success' && <CheckCircle className="w-5 h-5 text-white" />}
      {type === 'xp' && <Zap className="w-5 h-5 text-white xp-pulse" />}
      <span className="text-sm font-medium">{message}</span>
      {xp !== undefined && (
        <span className="text-sm font-bold bg-white/20 px-2 py-0.5 rounded">+{xp} XP</span>
      )}
      <button
        onClick={() => {
          setIsExiting(true);
          setTimeout(onClose, 200);
        }}
        className="ml-2 text-white/60 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Array<{ id: string; message: string; xp?: number; type?: 'success' | 'xp' | 'info' }>;
  removeToast: (id: string) => void;
}

export function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          xp={toast.xp}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}
