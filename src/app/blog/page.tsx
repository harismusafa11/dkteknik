import type { Metadata } from "next";
import Link from "next/link";
import { ScrollConductorBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { BlogDirectoryClient } from "@/components/BlogDirectoryClient";
import { EmergencyCtaAndFooter } from "@/components/EmergencyCtaAndFooter";
import { SITE_INFO } from "@/data/content";
import { SITE_URL } from "@/data/blog";
import { buildBlogIndexSchemaGraph, OG_IMAGE_URL, safeJsonLd } from "@/lib/seo";

const BLOG_TITLE = "Blog & Area Layanan Penangkal Petir dan CCTV";
const BLOG_DESC =
  "Artikel panduan teknis & area layanan jasa penangkal petir serta instalasi CCTV DK TEKNIK di Pemalang, Pekalongan, Kajen, Batang, Jogja, Jakarta, Bekasi, Cikarang.";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESC,
  alternates: {
    canonical: `${SITE_URL}/blog`,
    languages: {
      "id-ID": `${SITE_URL}/blog`,
    },
  },
  openGraph: {
    title: `${BLOG_TITLE} | ${SITE_INFO.brandName}`,
    description: BLOG_DESC,
    url: `${SITE_URL}/blog`,
    type: "website",
    locale: "id_ID",
    siteName: SITE_INFO.brandName,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Blog & Area Layanan DK TEKNIK - Penangkal Petir & CCTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BLOG_TITLE} | ${SITE_INFO.brandName}`,
    description: BLOG_DESC,
    images: [OG_IMAGE_URL],
  },
};

export default function BlogIndexPage() {
  const blogIndexSchema = buildBlogIndexSchemaGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogIndexSchema) }}
      />
      <ScrollConductorBar />
      <Navbar solid />
      <main id="konten-utama" className="pt-[74px] bg-[#f7f9fc]">
        {/* Header Banner */}
        <section className="bg-[#001e48] text-white py-14 sm:py-20 border-b border-white/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-300">
              <Link href="/" className="hover:text-[#fdaf00]">
                Beranda
              </Link>
              <span className="mx-2">/</span>
              <span className="text-[#fdaf00]">Blog</span>
            </nav>

            <h1 className="heading-section mt-4 font-extrabold text-white max-w-3xl">
              Artikel Spesialis Penangkal Petir &amp; Instalasi CCTV Per Daerah
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Panduan teknis pemilihan sistem konvensional vs elektrostatis, uji Earth Tester,
              sertifikasi Disnaker, serta informasi layanan terdekat {SITE_INFO.brandName} di
              berbagai kota dan kawasan industri di Indonesia.
            </p>
          </div>
        </section>

        {/* Interactive Directory */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BlogDirectoryClient />
          </div>
        </section>
      </main>
      <EmergencyCtaAndFooter />
    </>
  );
}
