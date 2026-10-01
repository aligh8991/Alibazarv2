"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[50vh] grid place-items-center px-4 py-16 text-center">
      <div>
        <h1 className="display text-2xl text-brand-green mb-2">خطایی رخ داد</h1>
        <p className="text-sm text-ink-500 mb-6">Something went wrong. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          className="min-h-[48px] px-8 rounded-full bg-brand-red text-white font-semibold hover:bg-brand-redDark transition"
        >
          تلاش مجدد / Retry
        </button>
      </div>
    </div>
  );
}
