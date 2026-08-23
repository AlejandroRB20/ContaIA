'use client';

/**
 * Notificaciones efímeras del prototipo `/demo` — usadas por acciones
 * secundarias no implementadas ("Función disponible próximamente") y por
 * confirmaciones simuladas (carga completada, cambios guardados, etc.).
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ToastTone = 'info' | 'success' | 'error';

interface ToastItem {
  readonly id: string;
  readonly message: string;
  readonly tone: ToastTone;
}

interface ToastContextValue {
  readonly showToast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_CLASSES: Record<ToastTone, string> = {
  info: 'border-action/30 bg-white text-foreground',
  success: 'border-success/30 bg-white text-foreground',
  error: 'border-danger/30 bg-white text-foreground',
};

const TONE_DOT: Record<ToastTone, string> = {
  info: 'bg-action',
  success: 'bg-success',
  error: 'bg-danger',
};

export function ToastProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: ToastTone = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((current) => [...current, { id, message, tone }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="gap-sm fixed bottom-4 right-4 z-50 flex w-[min(360px,calc(100vw-2rem))] flex-col"
        role="status"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`gap-sm rounded-md border px-4 py-3 text-sm shadow-md ${TONE_CLASSES[toast.tone]}`}
          >
            <div className="flex items-start gap-2">
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TONE_DOT[toast.tone]}`} />
              <span>{toast.message}</span>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe usarse dentro de <ToastProvider>.');
  }
  return context;
}
