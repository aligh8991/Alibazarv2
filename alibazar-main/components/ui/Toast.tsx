"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

type ToastItem = {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
};

type ToastOpts = {
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
};

type ToastContextValue = {
  toast: (message: string, opts?: ToastOpts) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, opts?: ToastOpts) => {
    const id = crypto.randomUUID();
    setItems((prev) => [...prev, { id, message, ...opts }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: string) =>
    setItems((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="fixed bottom-24 md:bottom-8 inset-x-0 z-[100] flex flex-col items-center gap-2 pointer-events-none px-4"
        aria-live="polite"
      >
        {items.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-2xl bg-brand-green text-brand-cream shadow-cardHover px-4 py-3 text-sm font-medium animate-fadeIn max-w-md w-full sm:w-auto"
          >
            <span className="flex-1 min-w-[8rem]">{t.message}</span>
            {t.secondaryLabel && t.onSecondary && (
              <button
                type="button"
                onClick={() => {
                  t.onSecondary?.();
                  dismiss(t.id);
                }}
                className="min-h-[40px] px-3 rounded-full border border-white/30 text-xs"
              >
                {t.secondaryLabel}
              </button>
            )}
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.();
                  dismiss(t.id);
                }}
                className="min-h-[40px] px-3 rounded-full bg-brand-gold text-brand-green text-xs font-semibold"
              >
                {t.actionLabel}
              </button>
            )}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismiss(t.id)}
              className="min-w-[40px] min-h-[40px] grid place-items-center opacity-70 hover:opacity-100"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      toast: (msg: string) => {
        if (typeof window !== "undefined") console.info("[toast]", msg);
      },
    };
  }
  return ctx;
}
