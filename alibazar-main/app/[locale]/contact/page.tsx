import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/info/ContactForm";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const t = makeT(getDictionary(locale));

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Breadcrumbs
          locale={locale}
          items={[{ href: `/${locale}/contact`, label: t("nav.contact") }]}
        />

        <header className="mt-4 mb-10 max-w-2xl">
          <h1 className="display text-3xl sm:text-4xl text-brand-green">
            {t("contactPage.title")}
          </h1>
          <p className="mt-3 text-ink-500 leading-7">
            {t("contactPage.subtitle")}
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact info + social */}
          <aside className="space-y-4">
            <div className="rounded-2xl bg-white border border-brand-gold/20 p-6">
              <h2 className="display text-lg text-brand-green mb-4">
                {t("contactPage.directTitle")}
              </h2>
              <ul className="space-y-4 text-sm">
                <li>
                  <div className="text-xs text-ink-500 mb-1">
                    {t("contactPage.emailLabel")}
                  </div>
                  <a
                    href="mailto:info@alibazar.com"
                    dir="ltr"
                    className="text-brand-green hover:text-brand-goldText font-medium"
                  >
                    info@alibazar.com
                  </a>
                </li>
                <li>
                  <div className="text-xs text-ink-500 mb-1">
                    {t("contactPage.phoneLabel")}
                  </div>
                  <a
                    href="tel:+982188888888"
                    dir="ltr"
                    className="text-brand-green hover:text-brand-goldText font-medium"
                  >
                    +98 21 8888 8888
                  </a>
                </li>
                <li>
                  <div className="text-xs text-ink-500 mb-1">
                    {t("contactPage.hoursLabel")}
                  </div>
                  <span className="text-ink-700">
                    {t("contactPage.hoursValue")}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-brand-gold/20 p-6">
              <h2 className="display text-lg text-brand-green mb-4">
                {t("contactPage.chatTitle")}
              </h2>
              <div className="space-y-3">
                <a
                  href="https://wa.me/989123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#25D366] text-white font-medium hover:opacity-90 transition"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.5 3.5A11 11 0 0 0 3.5 17l-1.5 5 5-1.5A11 11 0 1 0 20.5 3.5Z" />
                  </svg>
                  WhatsApp
                </a>
                <a
                  href="https://t.me/alibazar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0088cc] text-white font-medium hover:opacity-90 transition"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 3 2 11l6 2 2 7 3-4 6 4 3-17Z" />
                  </svg>
                  Telegram
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}