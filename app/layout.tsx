import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AliBazar",
  description: "Premium Iranian products",
};

/**
 * Root layout — only one <html> / <body> in the tree.
 * Locale layout supplies lang/dir via a wrapper and does NOT nest html/body.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
