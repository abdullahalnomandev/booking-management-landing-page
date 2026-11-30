import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import { AntdProvider } from "@/providers/antd-provider";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTopButton } from "@/components/layout/scroll-to-top-button";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    siteName: siteConfig.name,
  },
};

export const viewport: Viewport = { themeColor: "#E0D4C6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Suspense fallback={null}>
          <AntdProvider>
            <SmoothScrollProvider>
              <Header />
              <main className="relative bg-white pt-(--header-h)">
                {children}
              </main>
              <Footer />
              <ScrollToTopButton />
            </SmoothScrollProvider>
          </AntdProvider>
        </Suspense>
      </body>
    </html>
  );
}
