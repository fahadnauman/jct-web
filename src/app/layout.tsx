import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Arabic,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { QuoteDrawerProvider } from "@/components/QuoteDrawer";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-accent",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-plex",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Jubail Corporation Trading Co. (JCT) | Est. 1422 H — Eastern Province, KSA",
  description:
    "Premier construction hardware flagship and authorized coatings franchise (Jotun, Hempel, Sigma) in Saudi Arabia's Eastern Province since 1422 H.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-travertine text-charcoal">
        {/* Matte architectural stone noise layer */}
        <div
          aria-hidden
          className="travertine-noise pointer-events-none fixed inset-0 z-50"
        />
        <LanguageProvider>
          <QuoteDrawerProvider>{children}</QuoteDrawerProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
