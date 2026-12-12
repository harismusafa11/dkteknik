import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BLOG_POSTS,
  SITE_URL,
  getBlogPostBySlug,
  getRelatedPosts,
} from "@/data/blog";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/content";
import { buildBlogPostSchemaGraph, safeJsonLd } from "@/lib/seo";
import { ScrollConductorBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { EmergencyCtaAndFooter } from "@/components/EmergencyCtaAndFooter";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const ogImg = `${SITE_URL}${post.coverImage}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        "id-ID": pageUrl,
      },
    },
    openGraph: {
      title: `${post.metaTitle} | ${SITE_INFO.brandName}`,
      description: post.metaDescription,
      url: pageUrl,
      type: "article",
      locale: "id_ID",
      siteName: SITE_INFO.brandName,
      publishedTime: post.publishedAt,
      authors: [SITE_INFO.brandName],
      images: [{ url: ogImg, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.metaTitle} | ${SITE_INFO.brandName}`,
      description: post.metaDescription,
      images: [ogImg],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post.slug, 4);
  const waHref = buildWhatsAppUrl(post.whatsappText);
  const postSchemaGraph = buildBlogPostSchemaGraph(post);

  return (
    <>
      <ScrollConductorBar />
      <Navbar solid />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(postSchemaGraph) }}
      />

      <main id="konten-utama" className="pt-[74px] bg-[#f7f9fc]">
        {/* Article Hero Header */}
        <section className="bg-[#001e48] text-white py-14 sm:py-18 border-b border-white/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-300">
              <Link href="/" className="hover:text-[#fdaf00]">
                Beranda
              </Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-[#fdaf00]">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span className="text-[#fdaf00]">{post.city}</span>
            </nav>

            <div className="mt-5 max-w-4xl">
              <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                AREA LAYANAN: {post.city.toUpperCase()} ({post.province.toUpperCase()}) /{" "}
                <time dateTime={post.publishedAt}>{post.publishedAt}</time> /{" "}
                {post.readTime.toUpperCase()}
              </p>
              <h1 className="heading-section mt-3 font-extrabold text-white">
                {post.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {post.subAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Article Body + Sticky Local Consultation Sidebar */}
        <article className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Main Content */}
              <div className="lg:col-span-8">
                <figure className="overflow-hidden rounded-lg border border-[#dbe3ee] bg-[#071429]">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    width={960}
                    height={600}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full max-h-[460px] object-cover"
                  />
                  <figcaption className="px-5 py-3.5 bg-[#001e48] text-xs text-slate-200">
                    {post.coverAlt}
                  </figcaption>
                </figure>

                <div className="mt-10 space-y-10 bg-white rounded-lg border border-[#dbe3ee] p-6 sm:p-10">
                  {post.sections.map((sec) => (
                    <section key={sec.heading}>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#001e48]">
                        {sec.heading}
                      </h2>
                      <div className="mt-3.5 space-y-3.5 text-base text-[#334155] leading-relaxed">
                        {sec.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                      {sec.bullets && (
                        <ul className="mt-4 space-y-2.5 border-l-2 border-[#fdaf00] pl-5 text-sm sm:text-base text-[#0b192c]">
                          {sec.bullets.map((bullet) => (
                            <li key={bullet} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}

                  {/* Contextual Internal Links to Core Landing Page Sections */}
                  <section className="border-t border-[#dbe3ee] pt-6">
                    <p className="text-sm text-[#334155] leading-relaxed">
                      Ingin meninjau rincian layanan lengkap kami? Lihat{" "}
                      <Link
                        href="/#layanan"
                        className="font-semibold text-[#001e48] underline underline-offset-4 hover:text-[#0b3d78]"
                      >
                        layanan penangkal petir &amp; instalasi CCTV
                      </Link>
                      , pelajari{" "}
                      <Link
                        href="/#sistem-petir"
                        className="font-semibold text-[#001e48] underline underline-offset-4 hover:text-[#0b3d78]"
                      >
                        perbandingan sistem konvensional vs elektrostatis
                      </Link>
                      , atau lihat{" "}
                      <Link
                        href="/#dokumentasi"
                        className="font-semibold text-[#001e48] underline underline-offset-4 hover:text-[#0b3d78]"
                      >
                        portofolio proyek klien DK TEKNIK
                      </Link>
                      .
                    </p>
                  </section>

                  {/* Local FAQ Block */}
                  {post.localFaq.length > 0 && (
                    <section className="border-t border-[#dbe3ee] pt-8">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#001e48]">
                        Pertanyaan Umum Layanan di {post.city}
                      </h2>
                      <dl className="mt-5 space-y-5">
                        {post.localFaq.map((item) => (
                          <div
                            key={item.q}
                            className="rounded bg-[#f7f9fc] border border-[#dbe3ee] p-5"
                          >
                            <dt className="font-bold text-[#001e48] text-base">
                              {item.q}
                            </dt>
                            <dd className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
                              {item.a}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}
                </div>
              </div>

              {/* Sticky Regional Conversion Sidebar */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                <div className="rounded-lg bg-[#001e48] text-white p-6">
                  <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                    KONSULTASI LAYANAN {post.city.toUpperCase()}
                  </p>
                  <h2 className="mt-2 text-xl font-extrabold text-white">
                    Konsultasi &amp; Estimasi Transparan
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                    Diskusikan kebutuhan penangkal petir konvensional/elektrostatis, perbaikan
                    grounding, Uji Riksa Disnaker, atau paket CCTV di {post.city} langsung
                    dengan teknisi DK TEKNIK.
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded bg-[#fdaf00] px-5 py-3 text-sm font-bold text-[#001e48] hover:bg-[#e39d00]"
                  >
                    Hubungi via WhatsApp
                  </a>
                  <Link
                    href="/#estimasi"
                    className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded border border-white/50 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Hitung Kebutuhan di Konfigurator
                  </Link>
                </div>

                {/* Earth Tester Real Proof Card */}
                <div className="rounded-lg bg-white border border-[#dbe3ee] p-5">
                  <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                    STANDAR PENGUKURAN NYATA
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <img
                      src="/images/earth-tester-068.webp"
                      alt="Hasil ukur Digital Earth Tester 0.68 Ohm pada panel busbar tembaga"
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="h-20 w-20 rounded object-cover shrink-0 border border-[#dbe3ee]"
                    />
                    <div>
                      <p className="font-mono text-xl font-extrabold text-[#001e48]">
                        0.68 &Omega;
                      </p>
                      <p className="mt-1 text-xs text-[#334155] leading-relaxed">
                        Setiap instalasi grounding diuji memakai Digital Earth Tester sesuai
                        standar SNI (&lt; 5 Ohm).
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Internal SEO Cross-Links to Neighboring Regions */}
            <section className="mt-16 pt-12 border-t border-[#dbe3ee]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                    AREA LAYANAN &amp; ARTIKEL TERKAIT
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#001e48]">
                    Layanan DK TEKNIK di Daerah Lainnya
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#001e48] hover:text-[#0b3d78]"
                >
                  Lihat Semua {BLOG_POSTS.length} Artikel
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="block rounded-lg border border-[#dbe3ee] bg-white p-5 transition-colors hover:border-[#001e48]"
                  >
                    <p className="font-mono text-[11px] font-semibold text-[#0b3d78]">
                      {rel.city.toUpperCase()}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-[#001e48] leading-snug">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                      {rel.subAreas.slice(0, 3).join(", ")}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <EmergencyCtaAndFooter />
    </>
  );
}
