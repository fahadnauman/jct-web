import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { BrandThemeProvider } from "@/components/providers/BrandThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { RfqProvider } from "@/components/providers/RfqProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "JCT — Jubail Corporation Trading Co. | One Stop For All Your Construction Needs",
  description:
    "Authorized distributor of Jotun, Hempel, Sigma, waterproofing & construction chemicals and industrial hardware across Saudi Arabia's Eastern Province.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${jakarta.variable} ${plexArabic.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <LanguageProvider>
          <BrandThemeProvider>
            <RfqProvider>{children}</RfqProvider>
          </BrandThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
