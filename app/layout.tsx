import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import SmoothScroll from "@/components/layout/smooth-scroll";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Princess Cummings Portfolio",
  description:
    "Selected work by Princess Karen Cummings, a senior product designer across fintech, health tech, and SaaS.",
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScroll />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
