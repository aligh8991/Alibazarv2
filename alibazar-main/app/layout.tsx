import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AliBazar",
  description: "Premium Iranian products",
};

/**
 * Root layout — only one <html> / <body> in the tree.
 * Locale layout supplies lang/dir via a wrapper and does NOT nest html/body.
 * Fonts: Vazirmatn + Inter (body), Cormorant (EN display), Gulzar (homepage Nastaliq only).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Gulzar&family=Cormorant+Garamond:wght@500;600;700&family=Vazirmatn:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-greenDeep">{children}</body>
    </html>
  );
}
