import { SITE_INFO, TECHNICAL_FAQS } from "@/data/content";
import { BLOG_POSTS, SITE_URL, type BlogPost } from "@/data/blog";

export const OG_IMAGE_URL = `${SITE_URL}/images/og-dk-teknik.jpg`;
export const LOGO_URL = `${SITE_URL}/images/logo-light.webp`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Safely serializes JSON-LD payloads for inline <script> injection
 * by escaping `<` to `\u003c` to prevent </script> breakout.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const AREA_SERVED_CITIES = [
  "Pemalang",
  "Pekalongan",
  "Kajen",
  "Batang",
  "Tegal",
  "Brebes",
  "Semarang",
  "Kendal",
  "Yogyakarta",
  "Cilacap",
  "Jakarta",
  "Bekasi",
  "Cikarang",
  "Bandung",
  "Surabaya",
];

/**
 * Site-wide JSON-LD @graph rendered once in root layout.tsx:
 * Organization + LocalBusiness + WebSite (no duplicate FAQPage or page-specific schema).
 */
export function buildGlobalSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE_INFO.brandName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
          width: 460,
          height: 152,
        },
        image: OG_IMAGE_URL,
        email: SITE_INFO.email,
        telephone: "+6285222988400",
        foundingDate: String(SITE_INFO.foundedYear),
        sameAs: [SITE_INFO.instagramUrl, SITE_INFO.facebookUrl],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+6285222988400",
            contactType: "customer service",
            areaServed: "ID",
            availableLanguage: ["Indonesian"],
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": LOCAL_BUSINESS_ID,
        name: SITE_INFO.brandName,
        alternateName: `${SITE_INFO.brandName} - ${SITE_INFO.tagline}`,
        url: SITE_URL,
        image: [OG_IMAGE_URL, `${SITE_URL}/images/kurn-r150.webp`, `${SITE_URL}/images/earth-tester-068.webp`],
        logo: LOGO_URL,
        description: `${SITE_INFO.tagline}. Spesialis jasa pemasangan penangkal petir konvensional dan elektrostatis (Kurn, Viking, Thomas, Flash Vectron), sistem grounding terukur Earth Tester, Uji Riksa Disnaker, serta instalasi CCTV (Hikvision, Dahua, Ezviz, HiLook) sejak ${SITE_INFO.foundedYear}.`,
        telephone: "+6285222988400",
        email: SITE_INFO.email,
        foundingDate: String(SITE_INFO.foundedYear),
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jalan Raya Ahmad Yani, Comal",
          addressLocality: "Pemalang",
          addressRegion: "Jawa Tengah",
          postalCode: "52363",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_INFO.mapLat,
          longitude: SITE_INFO.mapLng,
        },
        hasMap: SITE_INFO.mapsUrl,
        sameAs: [SITE_INFO.instagramUrl, SITE_INFO.facebookUrl],
        parentOrganization: { "@id": ORG_ID },
        areaServed: [
          ...AREA_SERVED_CITIES.map((city) => ({ "@type": "City", name: city })),
          { "@type": "Country", name: "Indonesia" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Spesialis Penangkal Petir & Instalasi CCTV DK TEKNIK",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Jasa Pemasangan Penangkal Petir Konvensional (Splitzen) & Elektrostatis (Radius)",
                serviceType: "Instalasi Penangkal Petir",
                provider: { "@id": LOCAL_BUSINESS_ID },
                areaServed: "Indonesia",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pembuatan & Perbaikan Sistem Grounding serta Uji Tahanan Tanah (Earth Tester)",
                serviceType: "Sistem Pembumian / Grounding",
                provider: { "@id": LOCAL_BUSINESS_ID },
                areaServed: "Indonesia",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pengurusan Sertifikasi / Uji Riksa Penyalur Petir Disnaker",
                serviceType: "Sertifikasi K3 Penyalur Petir",
                provider: { "@id": LOCAL_BUSINESS_ID },
                areaServed: "Indonesia",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Jasa Pemasangan & Perbaikan CCTV (2, 4, 8, 16 Channel), Wireless, Access Door & Alarm",
                serviceType: "Instalasi CCTV & Sistem Keamanan",
                provider: { "@id": LOCAL_BUSINESS_ID },
                areaServed: "Indonesia",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: `${SITE_INFO.brandName} | ${SITE_INFO.tagline}`,
        description:
          "Website resmi DK TEKNIK, spesialis jasa pemasangan penangkal petir standar SNI, sistem grounding terukur Earth Tester, dan instalasi CCTV di Indonesia.",
        inLanguage: "id-ID",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/**
 * Homepage-only JSON-LD @graph: WebPage + BreadcrumbList + FAQPage (strictly matches visible FAQs on /).
 */
export function buildHomeSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE_INFO.brandName} | Jasa Penangkal Petir SNI & Instalasi CCTV`,
        description:
          "Jasa pemasangan penangkal petir SNI (konvensional & elektrostatis), grounding uji Earth Tester, Uji Riksa Disnaker, dan instalasi CCTV rapi sejak 2015.",
        inLanguage: "id-ID",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": LOCAL_BUSINESS_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: TECHNICAL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

/**
 * /blog Directory JSON-LD @graph: CollectionPage + ItemList + BreadcrumbList.
 */
export function buildBlogIndexSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#webpage`,
        url: `${SITE_URL}/blog`,
        name: `Blog & Area Layanan Penangkal Petir & CCTV | ${SITE_INFO.brandName}`,
        description:
          "Kumpulan artikel panduan teknis dan layanan pemasangan penangkal petir serta instalasi CCTV DK TEKNIK di berbagai kota dan kawasan industri Indonesia.",
        inLanguage: "id-ID",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": LOCAL_BUSINESS_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/blog#itemlist`,
        name: "Daftar Artikel & Area Layanan DK TEKNIK",
        numberOfItems: BLOG_POSTS.length,
        itemListElement: BLOG_POSTS.map((post, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/blog#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
        ],
      },
    ],
  };
}

/**
 * /blog/[slug] Article JSON-LD @graph: WebPage + Article + Service + BreadcrumbList + local FAQPage.
 * References #organization and #localbusiness via @id (zero duplicate org/business objects).
 */
export function buildBlogPostSchemaGraph(post: BlogPost) {
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const coverUrl = `${SITE_URL}${post.coverImage}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${post.metaTitle} | ${SITE_INFO.brandName}`,
      description: post.metaDescription,
      inLanguage: "id-ID",
      isPartOf: { "@id": WEBSITE_ID },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: coverUrl,
      },
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: post.title,
      description: post.metaDescription,
      image: [coverUrl],
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      inLanguage: "id-ID",
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      keywords: post.keywords.join(", "),
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: `Jasa Pemasangan Penangkal Petir & Instalasi CCTV ${post.city}`,
      description: post.excerpt,
      serviceType: "Pemasangan Penangkal Petir, Sistem Grounding & Instalasi CCTV",
      provider: { "@id": LOCAL_BUSINESS_ID },
      areaServed: [
        { "@type": "Place", name: post.city },
        ...post.subAreas.map((sub) => ({ "@type": "Place", name: sub })),
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.city, item: pageUrl },
      ],
    },
  ];

  if (post.localFaq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: post.localFaq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
