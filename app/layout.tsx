import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AppShell } from "./components/app-shell";
import { LanguageProvider } from "./components/language-provider";
import { ThemeProvider } from "./components/theme-provider";
import { getSiteUrl } from "./lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const siteTitle =
  "Digitra | AI-Augmented IT Talent, Fast-Track Project & Spesialis Efisiensi AI";
const siteDescription =
  "Eksekusi digital 2–3x lebih cepat dan biaya setengahnya dengan talenta IT, spesialis efisiensi AI di bisnis Anda, kurasi senior engineer (human-in-the-loop), serta sistem GAS keamanan tingkat tinggi.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "ai augmented it outsourcing",
    "spesialis efisiensi ai umkm",
    "solusi ai oriented bisnis",
    "jasa web cepat umkm",
    "otomasi operasional umkm",
    "google apps script high security",
    "jasa pembuatan landing page",
    "automasi whatsapp bisnis",
    "digitra",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/digitra-transparent.png",
    apple: "/digitra-transparent.png",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Digitra",
    images: [
      {
        url: "/digitra-transparent.png",
        width: 756,
        height: 167,
        alt: "Digitra",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/digitra-transparent.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      data-theme="light"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full light antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-surface text-foreground">
        <Script id="digitra-init" strategy="beforeInteractive">
          {`try{var l=localStorage.getItem('digitra-language')==='en'?'en':'id';document.documentElement.dataset.theme='light';document.documentElement.classList.add('light');document.documentElement.lang=l}catch(e){}`}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <AppShell>{children}</AppShell>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
