import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { EmergencyCtaAndFooter } from "@/components/EmergencyCtaAndFooter";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan (404)",
  description:
    "Halaman yang Anda cari tidak tersedia. Kembali ke beranda DK TEKNIK untuk informasi pemasangan penangkal petir dan instalasi CCTV.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return (
    <>
      <Navbar solid />
      <main
        id="konten-utama"
        className="pt-[74px] min-h-[70vh] bg-[#f7f9fc] flex items-center"
      >
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="font-mono text-xs font-semibold text-[#0b3d78]">
            ERROR 404 / HALAMAN TIDAK DITEMUKAN
          </p>
          <h1 className="heading-section mt-3 font-extrabold text-[#001e48]">
            Halaman yang Anda Cari Tidak Tersedia
          </h1>
          <p className="mt-4 text-base text-[#334155] leading-relaxed">
            Tautan mungkin sudah dipindahkan atau alamat URL kurang tepat. Anda dapat
            kembali ke beranda, meninjau layanan penangkal petir &amp; CCTV, atau membuka
            artikel panduan daerah kami.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded bg-[#001e48] px-6 py-3 text-sm font-bold text-white hover:bg-[#0b3d78]"
            >
              Kembali ke Beranda
            </Link>
            <Link
              href="/#layanan"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded border border-[#001e48] bg-white px-6 py-3 text-sm font-bold text-[#001e48] hover:bg-[#eef3fa]"
            >
              Lihat Layanan Kami
            </Link>
            <Link
              href="/blog"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded border border-[#c8d5e6] bg-white px-6 py-3 text-sm font-semibold text-[#334155] hover:border-[#001e48]"
            >
              Buka Blog &amp; Area Layanan
            </Link>
          </div>
        </section>
      </main>
      <EmergencyCtaAndFooter />
    </>
  );
}
