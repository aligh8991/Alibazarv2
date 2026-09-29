import Link from "next/link";
import type { Locale } from "@/lib/types";

export interface Crumb { href: string; label: string; }

export function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  return (
      <nav aria-label="Breadcrumb" className="text-xs text-ink-500">
            <ol className="flex flex-wrap items-center gap-1.5">
                    <li><Link href={`/${locale}`} className="hover:text-brand-green">{locale === "fa" ? "خانه" : "Home"}</Link></li>
                            {items.map((c, i) => (
                                      <li key={c.href} className="flex items-center gap-1.5">
                                                  <span aria-hidden className="text-brand-gold">›</span>
                                                              {i === items.length - 1
                                                                            ? <span className="text-brand-green font-medium">{c.label}</span>
                                                                                          : <Link href={c.href} className="hover:text-brand-green">{c.label}</Link>}
                                                                                                    </li>
                                                                                                            ))}
                                                                                                                  </ol>
                                                                                                                      </nav>
                                                                                                                        );
                                                                                                                        }