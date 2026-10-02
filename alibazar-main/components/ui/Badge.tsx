export function Badge({ tone = "gold", children }:
  { tone?: "gold" | "red" | "green"; children: React.ReactNode }) {
    const tones = {
        gold: "bg-brand-gold text-brand-green",
            red: "bg-brand-red text-white",
                green: "bg-brand-green text-brand-goldText",
                  };
                    return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${tones[tone]}`}>{children}</span>;
                    }