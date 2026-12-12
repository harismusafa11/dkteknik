"use client";

import React, { useMemo, useState } from "react";
import { SITE_INFO, buildWhatsAppUrl } from "@/data/content";
import { MaskedHeading, RevealBlock, ScrollAccentLine, ScrollScrubBlock } from "./MotionPrimitives";

const PROPERTY_TYPES = [
  "Rumah Tinggal / Ruko",
  "Kantor / Sekolah / Klinik",
  "Gedung Bertingkat",
  "Pabrik / Gudang / Proyek",
] as const;

const SERVICE_OPTIONS = [
  "Penangkal Petir Konvensional (Splitzen)",
  "Penangkal Petir Elektrostatis (Radius)",
  "Grounding & Uji Earth Tester",
  "Sertifikasi / Uji Riksa Disnaker",
  "Paket CCTV 2 / 4 Channel",
  "Paket CCTV 8 / 16 Channel",
  "CCTV Wireless / Perbaikan CCTV",
  "Access Door, Mesin Absensi & Alarm",
] as const;

type SubmitState = "idle" | "loading" | "success" | "error";

export function SurveyEstimatorSection() {
  const [propertyType, setPropertyType] = useState<string>(PROPERTY_TYPES[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    SERVICE_OPTIONS[0],
  ]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function toggleService(service: string) {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    if (submitState === "error") {
      setSubmitState("idle");
      setErrorMessage("");
    }
  }

  const composedMessage = useMemo(() => {
    const servicesText =
      selectedServices.length > 0
        ? selectedServices.join(", ")
        : "Belum ditentukan (mohon rekomendasi teknis)";
    const lines = [
      "Selamat pagi/siang/malam Tim DK TEKNIK,",
      "",
      "Saya ingin mengajukan permohonan konsultasi dan estimasi pemasangan dengan rincian berikut:",
      `- Jenis Bangunan: ${propertyType}`,
      `- Layanan Dibutuhkan: ${servicesText}`,
      name.trim() ? `- Nama / Instansi: ${name.trim()}` : null,
      city.trim() ? `- Kota / Lokasi Proyek: ${city.trim()}` : null,
      phone.trim() ? `- Kontak / WhatsApp: ${phone.trim()}` : null,
      notes.trim() ? `- Catatan Tambahan: ${notes.trim()}` : null,
      "",
      "Mohon informasi penjadwalan survei lokasi dan estimasi penawarannya. Terima kasih.",
    ].filter((line) => line !== null);
    return lines.join("\n");
  }, [propertyType, selectedServices, name, city, phone, notes]);

  const waDirectUrl = buildWhatsAppUrl(composedMessage);

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !city.trim() || !phone.trim()) {
      setSubmitState("error");
      setErrorMessage(
        "Mohon lengkapi Nama, Kota/Lokasi proyek, dan Nomor WhatsApp agar tim kami dapat menghubungi Anda."
      );
      return;
    }

    if (selectedServices.length === 0) {
      setSubmitState("error");
      setErrorMessage("Pilih minimal satu kebutuhan layanan di atas sebelum mengirim.");
      return;
    }

    setSubmitState("loading");
    window.setTimeout(() => {
      setSubmitState("success");
    }, 550);
  }

  function handleReset() {
    setSubmitState("idle");
    setErrorMessage("");
    setName("");
    setCity("");
    setPhone("");
    setNotes("");
    setSelectedServices([SERVICE_OPTIONS[0]]);
  }

  return (
    <section id="estimasi" className="bg-[#f7f9fc] py-20 sm:py-24 lg:py-28 border-b border-[#dbe3ee]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5">
            <RevealBlock>
              <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                05 / KONFIGURATOR SURVEI &amp; PENAWARAN
              </p>
            </RevealBlock>
            <MaskedHeading className="heading-section mt-2.5 font-extrabold text-[#001e48]">
              Susun Kebutuhan Bangunan Anda untuk Estimasi Transparan
            </MaskedHeading>
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base text-[#334155] leading-relaxed">
                Biaya pemasangan penangkal petir dan CCTV bergantung pada tinggi atap,
                panjang jalur kabel, merk unit yang dipilih, serta jumlah titik kamera.
                Pilih spesifikasi kebutuhan Anda di samping agar tim DK TEKNIK langsung
                menyiapkan estimasi biaya dan jadwal survei lokasi.
              </p>
            </RevealBlock>
            <ScrollAccentLine className="mt-6" />

            {/* Live Message Preview Panel */}
            <ScrollScrubBlock fromY={56} className="mt-8">
              <div className="rounded-lg bg-[#001e48] text-white p-6">
                <p className="font-mono text-xs font-semibold text-[#fdaf00]">
                  RINGKASAN KONSULTASI ANDA
                </p>
                {selectedServices.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Belum ada layanan dipilih. Silakan centang minimal satu layanan di
                    formulir untuk menyusun ringkasan otomatis ke WhatsApp.
                  </p>
                ) : (
                  <>
                    <dl className="mt-4 space-y-3 text-sm">
                      <div>
                        <dt className="text-slate-300 text-xs font-mono">TIPE BANGUNAN</dt>
                        <dd className="font-semibold text-white mt-0.5">{propertyType}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-300 text-xs font-mono">
                          LAYANAN DIPILIH ({selectedServices.length})
                        </dt>
                        <dd className="mt-1 text-slate-100 leading-relaxed">
                          {selectedServices.join(", ")}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-3 border-t border-white/15 pt-3 text-xs text-slate-300">
                      Terhubung langsung ke WhatsApp resmi DK TEKNIK
                    </p>
                  </>
                )}

                <a
                  href={waDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded bg-[#fdaf00] px-5 py-3 text-sm font-bold text-[#001e48] transition-colors hover:bg-[#e39d00]"
                >
                  Minta Penawaran via WhatsApp
                </a>
              </div>
            </ScrollScrubBlock>
          </div>

          {/* Right Interactive Configurator & Request Form */}
          <div className="lg:col-span-7">
            <ScrollScrubBlock fromY={72}>
              <div className="rounded-lg bg-white border border-[#dbe3ee] p-6 sm:p-8">
                {submitState === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-6 space-y-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#0b3d78]">
                      PERMINTAAN SURVEI SIAP DIKIRIM
                    </p>
                    <h3 className="text-2xl font-extrabold text-[#001e48]">
                      Data Konsultasi Anda Telah Disusun, {name}
                    </h3>
                    <p className="text-base text-[#334155] leading-relaxed">
                      Klik tombol di bawah untuk langsung membuka WhatsApp DK TEKNIK dengan
                      pesan kebutuhan yang sudah rapi terisi, atau kirim juga melalui email
                      ke {SITE_INFO.email}. Tim kami akan segera menindaklanjuti.
                    </p>
                    <pre className="whitespace-pre-wrap rounded bg-[#f7f9fc] border border-[#dbe3ee] p-4 text-sm text-[#0b192c] font-sans leading-relaxed">
                      {composedMessage}
                    </pre>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <a
                        href={waDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[50px] items-center justify-center rounded bg-[#fdaf00] px-6 py-3 text-sm sm:text-base font-bold text-[#001e48] hover:bg-[#e39d00]"
                      >
                        Buka WhatsApp Sekarang
                      </a>
                      <a
                        href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                          `Permintaan Survei DK TEKNIK - ${city}`
                        )}&body=${encodeURIComponent(composedMessage)}`}
                        className="inline-flex min-h-[50px] items-center justify-center rounded border border-[#001e48] px-5 py-3 text-sm font-semibold text-[#001e48] hover:bg-[#001e48] hover:text-white"
                      >
                        Kirim via Email
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[50px] items-center justify-center rounded border border-[#c8d5e6] px-5 py-3 text-sm font-semibold text-[#334155] hover:bg-[#f0f4fa]"
                      >
                        Ubah Pilihan
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
                    {/* Step 1: Property Type */}
                    <fieldset>
                      <legend className="text-sm font-bold text-[#001e48]">
                        1. Pilih Jenis Bangunan / Lokasi
                      </legend>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PROPERTY_TYPES.map((type) => {
                          const active = propertyType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setPropertyType(type)}
                              className={`min-h-[46px] rounded border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                                active
                                  ? "border-[#001e48] bg-[#001e48] text-white"
                                  : "border-[#c8d5e6] bg-[#f7f9fc] text-[#0b192c] hover:border-[#001e48]"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Step 2: Multi-Select Services */}
                    <fieldset>
                      <legend className="text-sm font-bold text-[#001e48]">
                        2. Pilih Kebutuhan Layanan (boleh lebih dari satu)
                      </legend>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICE_OPTIONS.map((service) => {
                          const checked = selectedServices.includes(service);
                          return (
                            <label
                              key={service}
                              className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded border px-3.5 py-2.5 text-sm transition-colors ${
                                checked
                                  ? "border-[#0b3d78] bg-[#eef4fc] font-semibold text-[#001e48]"
                                  : "border-[#dbe3ee] bg-white text-[#334155] hover:border-[#9fb4ce]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleService(service)}
                                className="h-4 w-4 accent-[#001e48] shrink-0"
                              />
                              <span>{service}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Step 3: Contact Details */}
                    <div className="border-t border-[#dbe3ee] pt-6">
                      <p className="text-sm font-bold text-[#001e48]">
                        3. Data Kontak untuk Penjadwalan Survei Lokasi
                      </p>
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="survey-name"
                            className="block text-sm font-semibold text-[#0b192c]"
                          >
                            Nama Lengkap / Instansi <span className="text-[#b91c1c]">*</span>
                          </label>
                          <input
                            id="survey-name"
                            type="text"
                            maxLength={100}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Nama Anda atau nama perusahaan"
                            required
                            className="mt-1.5 block min-h-[46px] w-full rounded border border-[#b6c5d8] bg-white px-3.5 py-2.5 text-sm text-[#0b192c] placeholder:text-[#64748b] focus:border-[#001e48]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="survey-phone"
                            className="block text-sm font-semibold text-[#0b192c]"
                          >
                            Nomor WhatsApp / Telepon <span className="text-[#b91c1c]">*</span>
                          </label>
                          <input
                            id="survey-phone"
                            type="tel"
                            maxLength={25}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="08xxxxxxxxxx"
                            required
                            className="mt-1.5 block min-h-[46px] w-full rounded border border-[#b6c5d8] bg-white px-3.5 py-2.5 text-sm text-[#0b192c] placeholder:text-[#64748b] focus:border-[#001e48]"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="survey-city"
                            className="block text-sm font-semibold text-[#0b192c]"
                          >
                            Kota &amp; Lokasi Pemasangan <span className="text-[#b91c1c]">*</span>
                          </label>
                          <input
                            id="survey-city"
                            type="text"
                            maxLength={100}
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Contoh: Pemalang, Pekalongan, Tegal, Semarang, atau kota lainnya"
                            required
                            className="mt-1.5 block min-h-[46px] w-full rounded border border-[#b6c5d8] bg-white px-3.5 py-2.5 text-sm text-[#0b192c] placeholder:text-[#64748b] focus:border-[#001e48]"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="survey-notes"
                            className="block text-sm font-semibold text-[#0b192c]"
                          >
                            Catatan Tambahan (Opsional)
                          </label>
                          <textarea
                            id="survey-notes"
                            rows={3}
                            maxLength={500}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Tuliskan perkiraan tinggi bangunan, jumlah titik kamera, atau merk yang diinginkan"
                            className="mt-1.5 block w-full rounded border border-[#b6c5d8] bg-white px-3.5 py-2.5 text-sm text-[#0b192c] placeholder:text-[#64748b] focus:border-[#001e48]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Error state with clear text + icon (not color-only) */}
                    {submitState === "error" && errorMessage && (
                      <div
                        role="alert"
                        className="rounded border-2 border-[#b91c1c] bg-[#fef2f2] p-4 text-sm font-medium text-[#7f1d1d]"
                      >
                        <strong>Periksa isian formulir:</strong> {errorMessage}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitState === "loading"}
                        className="inline-flex min-h-[52px] items-center justify-center rounded bg-[#001e48] px-7 py-3 text-sm sm:text-base font-bold text-white transition-colors hover:bg-[#0b3d78] disabled:opacity-65"
                      >
                        {submitState === "loading"
                          ? "Menyusun Estimasi..."
                          : "Ajukan Estimasi & Survei"}
                      </button>
                      <p className="text-xs text-[#475569]">
                        Terhubung langsung ke WhatsApp resmi DK TEKNIK
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </ScrollScrubBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
