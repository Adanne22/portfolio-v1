import type { Metadata } from "next";
import SmoothScroll from "./smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Princess Cummings Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
