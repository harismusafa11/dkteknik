import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_INFO } from "@/data/content";
import { SITE_URL } from "@/data/blog";
import { buildGlobalSchemaGraph, OG_IMAGE_URL, safeJsonLd } from "@/lib/seo";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const HOME_TITLE = `${SITE_INFO.brandName} | Jasa Penangkal Petir SNI & Instalasi CCTV`;
const HOME_DESCRIPTION =
  "Jasa pemasangan penangkal petir SNI (konvensional & elektrostatis), grounding uji Earth Tester, Disnaker, dan instalasi CCTV rapi sejak 2015 di Indonesia.";

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_INFO.brandName}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_INFO.brandName,
  authors: [{ name: SITE_INFO.brandName, url: SITE_URL }],
  creator: SITE_INFO.brandName,
  publisher: SITE_INFO.brandName,
  category: "Construction & Security Services",
  keywords: [
    "jasa pemasangan penangkal petir",
    "kontraktor penangkal petir",
    "spesialis penangkal petir",
    "instalasi grounding penangkal petir",
    "uji riksa disnaker penangkal petir",
    "jasa pemasangan CCTV",
    "instalasi CCTV rumah dan kantor",
    "penangkal petir Pemalang Pekalongan Batang",
    "penangkal petir Jogja Cilacap Jakarta Bekasi Cikarang",
    "DK Teknik",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_INFO.brandName,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "DK TEKNIK - Jasa Pemasangan Penangkal Petir SNI & Instalasi CCTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  verification:
    gscVerification || bingVerification
      ? {
          google: gscVerification,
          other: bingVerification ? { "msvalidate.01": bingVerification } : undefined,
        }
      : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#001e48",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalSchema = buildGlobalSchemaGraph();

  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg.webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#fdaf00] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#001e48] focus:rounded"
        >
          Langsung ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(globalSchema) }}
        />
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
