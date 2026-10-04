"use client";
import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function LanguageSwitcher({ current, labels }:
  { current: Locale; labels: Record<Locale, string> }) {
    const router = useRouter();
      const pathname = usePathname();

        const switchTo = (loc: Locale) => {
            const parts = pathname.split("/").filter(Boolean);
                parts[0] = loc;
                    router.push("/" + parts.join("/"));
                      };

                        return (
                            <div className="inline-flex rounded-full border border-brand-gold/40 overflow-hidden">
                                  {locales.map(l => (
                                          <button key={l} onClick={() => switchTo(l)} aria-current={current === l}
                                                    className={`px-3 py-1.5 text-xs font-medium transition
                                                                ${current === l ? "bg-brand-green text-brand-goldText" : "text-white/85 hover:bg-white/10"}`}>
                                                                          {labels[l]}
                                                                                  </button>
                                                                                        ))}
                                                                                            </div>
                                                                                              );
                                                                                              }