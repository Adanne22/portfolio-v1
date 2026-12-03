import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import SmoothScroll from "@/components/layout/smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Princess Cummings Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScroll />
        <ThemeProvider attribute="data-theme" defaultTheme="system" storageKey="portfolio-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
