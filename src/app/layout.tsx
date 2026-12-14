import type { Metadata } from "next";
import { Space_Grotesk, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { DEFAULT_SITE_SETTINGS } from "@/config/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://thekrishyn.com"
  ),
  title: {
    default: DEFAULT_SITE_SETTINGS.SEOSettings.siteTitle,
    template: "%s | THE KRISHYN",
  },
  description: DEFAULT_SITE_SETTINGS.SEOSettings.siteDescription,
  openGraph: {
    title: DEFAULT_SITE_SETTINGS.SEOSettings.siteTitle,
    description: DEFAULT_SITE_SETTINGS.SEOSettings.siteDescription,
    type: "website",
    siteName: "THE KRISHYN",
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SITE_SETTINGS.SEOSettings.siteTitle,
    description: DEFAULT_SITE_SETTINGS.SEOSettings.siteDescription,
    images: ["/images/og-cover.svg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-[#0B0B0D] text-[#F5F3EF] font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
