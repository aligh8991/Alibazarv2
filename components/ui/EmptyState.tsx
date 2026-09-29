export function EmptyState({ title, subtitle, icon }:
      { title: string; subtitle?: string; icon?: React.ReactNode }) {
        return (
            <div className="text-center py-16 px-6">
                  <div className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-brand-creamDark text-brand-green mb-4">
                          {icon ?? (
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                                <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" strokeLinecap="round"/>
                                                          </svg>
                                                                  )}
                                                                        </div>
                                                                              <h3 className="display text-lg text-brand-green">{title}</h3>
                                                                                    {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
                                                                                        </div>
                                                                                          );
                                                                                          }