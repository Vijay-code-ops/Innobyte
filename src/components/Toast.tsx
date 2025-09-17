import React from 'react';
import { X, CheckCircle, XCircle, Info } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Toast: React.FC = () => {
  const { toasts, removeToast } = useToast();

  const getToastIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-400 animate-pulse" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-400 animate-pulse" />;
      default:
        return <Info className="h-5 w-5 text-cyan-400 animate-pulse" />;
    }
  };

  const getToastStyles = (type: string) => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-slate-800/90 border-green-500/50 text-green-100 cyber-glow-success',
          glow: 'from-green-500/20 to-emerald-500/20',
          accent: 'bg-green-400'
        };
      case 'error':
        return {
          container: 'bg-slate-800/90 border-red-500/50 text-red-100 cyber-glow-error',
          glow: 'from-red-500/20 to-pink-500/20',
          accent: 'bg-red-400'
        };
      default:
        return {
          container: 'bg-slate-800/90 border-cyan-500/50 text-cyan-100 cyber-glow',
          glow: 'from-cyan-500/20 to-blue-500/20',
          accent: 'bg-cyan-400'
        };
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-3">
      {toasts.map((toast) => {
        const styles = getToastStyles(toast.type);
        return (
          <div
            key={toast.id}
            className="relative group animate-fade-in-up"
          >
            {/* Cyber glow border */}
            <div className={`absolute inset-0 bg-gradient-to-r ${styles.glow} rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-300`}></div>
            
            {/* Toast container */}
            <div className={`relative max-w-sm w-full ${styles.container} border backdrop-blur-xl rounded-xl shadow-2xl p-4 transform transition-all duration-300 ease-in-out`}>
              {/* Animated scan line */}
              <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-current to-transparent animate-scan-line opacity-50`}></div>
              
              {/* Accent line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${styles.accent} rounded-l-xl animate-pulse`}></div>
              
              <div className="flex items-start pl-3">
                <div className="flex-shrink-0 relative">
                  {getToastIcon(toast.type)}
                  {/* Icon glow effect */}
                  <div className={`absolute inset-0 ${styles.accent} rounded-full opacity-20 blur-sm animate-pulse`}></div>
                </div>
                
                <div className="ml-3 w-0 flex-1">
                  <p className="text-sm font-medium leading-relaxed">{toast.message}</p>
                </div>
                
                <button
                  onClick={() => removeToast(toast.id)}
                  className="ml-4 flex-shrink-0 p-1 rounded-md hover:bg-white/10 transition-all duration-200 transform hover:scale-110 group/close"
                >
                  <X className="h-4 w-4 text-current opacity-60 group-hover/close:opacity-100 transition-opacity duration-200" />
                </button>
              </div>
              
              {/* Floating particles */}
              <div className="absolute top-2 right-8 w-1 h-1 bg-current opacity-30 rounded-full animate-particle-float"></div>
              <div className="absolute bottom-3 right-12 w-0.5 h-0.5 bg-current opacity-40 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Toast;