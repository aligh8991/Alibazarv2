"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type ToastItem = {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

type ToastContextValue = {
  toast: (message: string, opts?: { actionLabel?: string; onAction?: () => void }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback(
    (message: string, opts?: { actionLabel?: string; onAction?: () => void }) => {
      const id = crypto.randomUUID();
      setItems((prev) => [...prev, { id, message, ...opts }]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== id));
      }, 2800);
    },
    []
  );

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
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-brand-green text-brand-cream shadow-cardHover px-5 py-3 text-sm font-medium animate-fadeIn max-w-sm"
          >
            <span className="flex-1">{t.message}</span>
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.();
                  dismiss(t.id);
                }}
                className="underline underline-offset-2 text-brand-goldText min-h-[44px] px-2"
              >
                {t.actionLabel}
              </button>
            )}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => dismiss(t.id)}
              className="min-w-[44px] min-h-[44px] grid place-items-center opacity-70 hover:opacity-100"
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
