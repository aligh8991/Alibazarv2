import { Container } from "@/components/ui/Container";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const pillars = [
  {
    key: "batchTested",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 3v6l-5 9a2 2 0 0 0 1.7 3h12.6a2 2 0 0 0 1.7-3L15 9V3" />
        <path d="M8 3h8" />
        <path d="M9 14h6" />
      </svg>
    ),
  },
  {
    key: "handSelected",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 3h12l-1 5H7L6 3Z" />
        <path d="M8 8v10a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V8" />
        <path d="M10 13h4" />
      </svg>
    ),
  },
  {
    key: "securePack",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 7 12 3l9 4v10l-9 4-9-4V7Z" />
        <path d="M3 7l9 4 9-4" />
        <path d="M12 21V11" />
      </svg>
    ),
  },
  {
    key: "shipping",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </svg>
    ),
  },
];

export function WhyAliBazar({ locale }: { locale: Locale }) {
  const t = makeT(getDictionary(locale));

  return (
    <section className="py-16 bg-brand-green text-white">
      <Container>
        <div className="text-center mb-10">
          <h2 className="display text-2xl sm:text-3xl font-bold text-brand-goldText">
            {t("sections.why.title")}
          </h2>
          <p className="mt-2 text-white/75">{t("sections.why.subtitle")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.key}
              className="rounded-2xl bg-white/5 border border-brand-gold/20 p-6 text-center backdrop-blur"
            >
              <div className="mx-auto w-14 h-14 grid place-items-center rounded-full bg-brand-gold/15 text-brand-goldText mb-4">
                {p.icon}
              </div>
              <h3 className="font-semibold text-white">{t(`why.${p.key}.title`)}</h3>
              <p className="mt-2 text-sm text-white/75 leading-6">
                {t(`why.${p.key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}