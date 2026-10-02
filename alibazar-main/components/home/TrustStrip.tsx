import { Container } from "@/components/ui/Container";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function TrustStrip({ locale }: { locale: Locale }) {
  const t = makeT(getDictionary(locale));

  const badges = [
    {
      label: "eNamad",
      sub: t("trust.enamad"),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4Z" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "ISO 9001",
      sub: t("trust.iso"),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "HACCP",
      sub: t("trust.haccp"),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 3v6l-5 9a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3L15 9V3" />
          <path d="M8 3h8" />
        </svg>
      ),
    },
    {
      label: t("trust.postName"),
      sub: t("trust.post"),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 7h11v9H3z" />
          <path d="M14 10h4l3 3v3h-7" />
          <circle cx="7" cy="18" r="1.5" />
          <circle cx="17" cy="18" r="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-10 bg-white border-y border-brand-gold/20">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {badges.map((b, i) => (
            <div
              key={b.label}
              className={`flex items-center gap-3 ltr:text-left rtl:text-right ${
                // subtle vertical divider on desktop between items
                i > 0 ? "lg:ltr:border-l lg:rtl:border-r lg:ltr:pl-6 lg:rtl:pr-6 lg:border-brand-gold/20" : ""
              }`}
            >
              <div className="w-11 h-11 shrink-0 rounded-full border border-brand-gold/50 grid place-items-center text-brand-goldText">
                {b.icon}
              </div>
              <div className="text-xs min-w-0">
                <div className="font-semibold text-brand-green truncate">{b.label}</div>
                <div className="text-ink-500 truncate">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}