import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 3800);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          maxWidth: '360px',
          pointerEvents: 'none',
        }}
      >
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isSuccess = toast.type === 'success';
          const borderColor = isError
            ? 'rgba(239, 68, 68, 0.4)'
            : isSuccess
            ? 'rgba(16, 185, 129, 0.4)'
            : 'rgba(99, 102, 241, 0.4)';
          const accentColor = isError ? '#ef4444' : isSuccess ? '#10b981' : '#6366f1';

          return (
            <div
              key={toast.id}
              role="status"
              style={{
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 14px',
                borderRadius: '10px',
                background: 'var(--bg-card, #111827)',
                color: 'var(--text-primary, #f9fafb)',
                border: `1px solid ${borderColor}`,
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.35)',
                fontSize: '0.86rem',
                fontWeight: 500,
              }}
            >
              {isError ? (
                <AlertCircle size={18} color={accentColor} style={{ flexShrink: 0 }} />
              ) : isSuccess ? (
                <CheckCircle2 size={18} color={accentColor} style={{ flexShrink: 0 }} />
              ) : (
                <Info size={18} color={accentColor} style={{ flexShrink: 0 }} />
              )}
              <span style={{ flex: 1, lineHeight: 1.35 }}>{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                aria-label="Cerrar notificación"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted, #9ca3af)',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                }}
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast debe usarse dentro de un ToastProvider');
  }
  return ctx;
};
