"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, haversineKm, type BlogPost } from "@/data/blog";

const REGION_TABS = [
  { id: "all", label: "Semua Artikel" },
  { id: "jateng-diy", label: "Jawa Tengah & DIY" },
  { id: "jabodetabek-industri", label: "Jabodetabek & Industri" },
  { id: "panduan", label: "Panduan Teknis" },
] as const;

type RegionTab = (typeof REGION_TABS)[number]["id"];
type GeoStatus = "idle" | "loading" | "found" | "error";

const REGIONAL_POSTS = BLOG_POSTS.filter((p) => p.regionGroup !== "panduan");

export function BlogDirectoryClient() {
  const [region, setRegion] = useState<RegionTab>("all");
  const [query, setQuery] = useState("");
  const [geoStatus, setGeoStatus] = useState<GeoStatus>("idle");
  const [nearestPost, setNearestPost] = useState<BlogPost | null>(null);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [geoError, setGeoError] = useState("");

  function handleDetectLocation() {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGeoStatus("error");
      setGeoError(
        "Browser Anda tidak mendukung deteksi lokasi otomatis. Pilih kota atau ketik nama daerah Anda pada kolom pencarian di bawah."
      );
      return;
    }

    setGeoStatus("loading");
    setGeoError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        let best = REGIONAL_POSTS[0];
        let bestDist = haversineKm(latitude, longitude, best.lat, best.lng);

        for (const post of REGIONAL_POSTS.slice(1)) {
          const dist = haversineKm(latitude, longitude, post.lat, post.lng);
          if (dist < bestDist) {
            bestDist = dist;
            best = post;
          }
        }

        setNearestPost(best);
        setDistanceKm(Math.round(bestDist));
        setGeoStatus("found");
      },
      () => {
        setGeoStatus("error");
        setGeoError(
          "Akses lokasi belum diizinkan. Silakan pilih kota atau ketik nama daerah Anda pada kolom pencarian di bawah."
        );
      },
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 300000 }
    );
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesRegion = region === "all" || post.regionGroup === region;
      if (!matchesRegion) return false;
      if (!q) return true;
      const haystack = [
        post.city,
        post.province,
        post.title,
        post.excerpt,
        ...post.subAreas,
        ...post.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [region, query]);

  return (
    <div>
      {/* Nearest Area Finder Banner inside /blog (NO duplicate WhatsApp area button) */}
      <div className="mb-10 rounded-lg bg-[#001e48] text-white p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[#fdaf00]">
              CARI ARTIKEL AREA TERDEKAT
            </p>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-white">
              Temukan Informasi Layanan Sesuai Lokasi Anda
            </h2>
          </div>
          <button
            type="button"
            onClick={handleDetectLocation}
            disabled={geoStatus === "loading"}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded bg-[#fdaf00] px-5 py-2.5 text-sm font-bold text-[#001e48] transition-colors hover:bg-[#e39d00] disabled:opacity-65"
          >
            {geoStatus === "loading"
              ? "Mencari Lokasi Terdekat..."
              : "Deteksi Lokasi Terdekat"}
          </button>
        </div>

        {geoStatus === "found" && nearestPost && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded border border-[#fdaf00]/50 bg-[#071429] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                AREA TERDEKAT: {nearestPost.city.toUpperCase()}
                {distanceKm !== null ? ` (~${distanceKm} KM)` : ""}
              </p>
              <p className="mt-1 text-base font-bold text-white">
                {nearestPost.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Mencakup: {nearestPost.subAreas.join(", ")}.
              </p>
            </div>
            <Link
              href={`/blog/${nearestPost.slug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded bg-white px-4 py-2 text-sm font-bold text-[#001e48] hover:bg-[#fdaf00]"
            >
              Baca Artikel {nearestPost.city}
            </Link>
          </div>
        )}

        {geoStatus === "error" && geoError && (
          <div
            role="alert"
            className="mt-4 rounded border border-white/25 bg-[#071429] p-4 text-sm text-slate-200"
          >
            {geoError}
          </div>
        )}
      </div>

      {/* Search + Region Filter Bar */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between pb-8 border-b border-[#dbe3ee]">
        <div
          role="group"
          aria-label="Filter wilayah artikel"
          className="flex flex-wrap gap-2"
        >
          {REGION_TABS.map((tab) => {
            const active = region === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(tab.id)}
                className={`min-h-[44px] rounded px-4 py-2 text-sm font-semibold border transition-colors ${
                  active
                    ? "bg-[#001e48] text-white border-[#001e48]"
                    : "bg-white text-[#001e48] border-[#c8d5e6] hover:border-[#001e48]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Cari kota atau topik penangkal petir dan CCTV
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kota: Pemalang, Kajen, Cikarang..."
            className="block min-h-[44px] w-full rounded border border-[#b6c5d8] bg-white px-4 py-2 text-sm text-[#0b192c] placeholder:text-[#64748b] focus:border-[#001e48]"
          />
        </div>
      </div>

      {/* Empty State with Clear Cause & Reset Action (R-27) */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#dbe3ee] bg-white p-10 text-center">
          <p className="text-lg font-bold text-[#001e48]">
            Belum ada artikel yang cocok dengan kata kunci &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-[#334155]">
            Coba ketik nama kota lain (seperti Pemalang, Pekalongan, Batang, Jogja, Cilacap,
            Jakarta, Bekasi, Cikarang) atau tampilkan semua artikel.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegion("all");
            }}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded bg-[#001e48] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0b3d78]"
          >
            Reset Pencarian &amp; Tampilkan Semua
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-[#dbe3ee] bg-white"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block aspect-[16/10] w-full overflow-hidden bg-[#001e48]"
              >
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-[#0b3d78]">
                    <span>{post.city.toUpperCase()}</span>
                    <span>{post.regionLabel}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-[#001e48] leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#0b3d78] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                    {post.excerpt}
                  </p>
                  <p className="mt-3 text-xs text-[#475569]">
                    Area: {post.subAreas.slice(0, 4).join(", ")}
                    {post.subAreas.length > 4 ? ", dll." : ""}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#eef2f7] flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex min-h-[40px] items-center text-sm font-bold text-[#001e48] hover:text-[#0b3d78]"
                  >
                    Baca Selengkapnya
                  </Link>
                  <span className="font-mono text-xs text-[#475569]">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
