import Link from "next/link";

export function EmptyState({
  title,
  subtitle,
  icon,
  actionHref,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actionHref?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="text-center py-16 px-6">
      <div className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-brand-creamDark text-brand-green mb-4">
        {icon ?? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <h3 className="display text-lg text-brand-green">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-ink-500 max-w-sm mx-auto">{subtitle}</p>}
      {(actionHref || onAction) && actionLabel && (
        <div className="mt-6">
          {onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex min-h-[44px] items-center px-6 rounded-full bg-brand-red text-white text-sm font-semibold hover:bg-brand-redDark transition"
            >
              {actionLabel}
            </button>
          ) : (
            <Link
              href={actionHref!}
              className="inline-flex min-h-[44px] items-center px-6 rounded-full bg-brand-red text-white text-sm font-semibold hover:bg-brand-redDark transition"
            >
              {actionLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
