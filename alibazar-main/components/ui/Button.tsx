import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";
import Link from "next/link";

/**
 * Button variants:
 * - primary: solid red (add-to-cart, checkout, submit)
 * - secondary: green outline
 * - tertiary: underlined text
 * - destructive: red outline (remove/delete)
 * - gold: solid gold (homepage hero / accent CTAs)
 * - ghost: transparent with border (hero secondary on dark bg)
 */

type Variant = "primary" | "secondary" | "tertiary" | "destructive" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.98] " +
  "disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-red text-white hover:bg-brand-redDark active:bg-brand-redDark " +
    "rounded-full shadow-sm",
  secondary:
    "bg-transparent text-brand-green border-2 border-brand-green hover:bg-brand-green/5 " +
    "active:bg-brand-green/10 rounded-full",
  tertiary:
    "bg-transparent text-brand-green underline underline-offset-4 hover:text-brand-greenDeep " +
    "rounded-sm px-1",
  destructive:
    "bg-transparent text-brand-red border-2 border-brand-red hover:bg-brand-red/5 " +
    "active:bg-brand-red/10 rounded-full",
  gold:
    "bg-brand-gold text-brand-green hover:bg-brand-goldLight active:bg-brand-goldLight " +
    "rounded-full shadow-sm",
  ghost:
    "bg-transparent text-brand-green border border-brand-green/40 hover:bg-brand-green/10 " +
    "rounded-full",
};

const sizes: Record<Size, string> = {
  sm: "min-h-[36px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-6 py-3 text-sm",
  lg: "min-h-[48px] px-8 py-3.5 text-base",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className = "", ...props }, ref) {
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      />
    );
  }
);

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
