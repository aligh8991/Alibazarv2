import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getDictionary, makeT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export default function Footer({ locale }: { locale: Locale }) {
  const t = makeT(getDictionary(locale));
  const link = (p: string) => `/${locale}${p}`;

  return (
    <footer className="mt-16 sm:mt-20 bg-brand-greenDeep text-white/85 mb-0 pb-0">
      <div className="h-0.5 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
      <Container className="py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="font-extrabold text-2xl text-white">
            {locale === "fa"
              ? <>علی‌<span className="text-brand-goldText">بازار</span></>
              : <>Ali<span className="text-brand-goldText">Bazar</span></>}
          </div>
          <p className="mt-3 text-sm leading-6 text-white/75 max-w-sm">{t("footer.about")}</p>
          <div className="mt-5 flex items-center gap-3">
            <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} aria-label="WhatsApp" className="w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 3.5 17l-1.5 5 5-1.5A11 11 0 1 0 20.5 3.5Z"/></svg>
            </a>
            <a href="https://t.me/alibazar" aria-label="Telegram" className="w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 3 2 11l6 2 2 7 3-4 6 4 3-17Z"/></svg>
            </a>
            <a href="https://instagram.com/alibazar" aria-label="Instagram" className="w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
            </a>
          </div>
        </div>

        <FooterCol title={t("footer.quickLinks")} links={[
          { href: link("/shop"), label: t("nav.shop") },
          { href: link("/gifts"), label: t("nav.gifts") },
          { href: link("/wholesale"), label: t("nav.wholesale") },
          { href: link("/journal"), label: t("nav.journal") },
          { href: link("/about"), label: t("nav.about") },
        ]} />

        <FooterCol title={t("footer.customerService")} links={[
          { href: link("/shipping"), label: t("footer.shipping") },
          { href: link("/returns"), label: t("footer.returns") },
          { href: link("/faq"), label: t("footer.faq") },
          { href: link("/contact"), label: t("footer.contact") },
        ]} />

        <div>
          <h4 className="text-brand-goldText font-semibold mb-3 text-sm">{t("footer.trustBadges")}</h4>
          <div className="flex flex-wrap gap-3">
            {["ISO", "HACCP", "eNamad"].map(b => (
              <div key={b} className="w-14 h-14 rounded-lg border border-brand-gold/40 grid place-items-center text-[10px] text-brand-goldText">{b}</div>
            ))}
          </div>
          <div className="mt-6">
            <LanguageSwitcher current={locale} labels={{ fa: "فارسی", en: "English" }} />
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>{t("footer.rights")}</span>
          <div className="flex gap-4">
            <Link href={link("/privacy")} className="hover:text-brand-goldText">{t("footer.privacy")}</Link>
            <Link href={link("/terms")} className="hover:text-brand-goldText">{t("footer.terms")}</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-brand-goldText font-semibold mb-3 text-sm">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map(l => <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-brand-goldText transition">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}