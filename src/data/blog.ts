export interface BlogPost {
  slug: string;
  city: string;
  province: string;
  regionGroup: "jateng-diy" | "jabodetabek-industri" | "panduan";
  regionLabel: string;
  subAreas: string[];
  lat: number;
  lng: number;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  localFaq: {
    q: string;
    a: string;
  }[];
  whatsappText: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dkteknikid.com";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "spesialis-penangkal-petir-pemalang",
    city: "Pemalang",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Comal", "Pemalang Kota", "Petarukan", "Ulujami", "Ampelgading", "Randudongkal", "Taman"],
    lat: -6.91267,
    lng: 109.54204,
    title: "Spesialis Penangkal Petir Pemalang & Instalasi CCTV Standar SNI",
    metaTitle: "Jasa Penangkal Petir Pemalang & Pasang CCTV SNI",
    metaDescription:
      "Jasa pasang penangkal petir Pemalang (Comal, Petarukan, Randudongkal) & instalasi CCTV rapi sejak 2015. Uji Earth Tester SNI & bergaransi.",
    keywords: [
      "spesialis penangkal petir Pemalang",
      "jasa pasang penangkal petir Pemalang",
      "penangkal petir Comal Pemalang",
      "jasa penangkal petir terdekat Pemalang",
      "pasang CCTV Pemalang",
    ],
    excerpt:
      "Berbasis langsung di Jalan Raya Ahmad Yani, Comal, Pemalang, tim DK TEKNIK melayani pemasangan penangkal petir konvensional, elektrostatis radius, perbaikan grounding, hingga instalasi CCTV dengan respon survei tercepat.",
    publishedAt: "2026-12-10",
    readTime: "5 menit baca",
    coverImage: "/images/kurn-r150.webp",
    coverAlt: "Pemasangan head terminal penangkal petir elektrostatis KURN R.150 oleh teknisi DK TEKNIK Pemalang",
    sections: [
      {
        heading: "Kebutuhan Proteksi Petir Bangunan di Wilayah Pemalang",
        paragraphs:
          [
            "Wilayah Kabupaten Pemalang membentang dari pesisir jalur Pantura (Comal, Ulujami, Petarukan, Taman) hingga dataran tinggi selatan seperti Randudongkal, Belik, dan Moga. Perubahan cuaca tropis dan area persawahan terbuka di sekitar jalur utama membuat rumah bertingkat, ruko, sekolah, gudang, serta pabrik membutuhkan sistem penyalur petir yang terukur.",
            "Karena workshop resmi DK TEKNIK berada di Jalan Raya Ahmad Yani, Comal, Pemalang, tim teknisi kami dapat menjadwalkan survei lokasi gratis dengan cepat untuk seluruh kecamatan di Kabupaten Pemalang."
          ],
      },
      {
        heading: "Layanan Penangkal Petir & CCTV yang Tersedia di Pemalang",
        paragraphs: [
          "Kami fokus pada dua layanan inti yang dikerjakan langsung oleh teknisi berpengalaman sejak 2015 dengan material standar SNI:"
        ],
        bullets: [
          "Pemasangan Penangkal Petir Konvensional (Splitzen tembaga) untuk rumah tinggal, ruko, dan musala di Pemalang.",
          "Pemasangan Penangkal Petir Elektrostatis Radius (Kurn, Viking, Thomas, Flash Vectron) untuk gedung, pabrik, dan gudang.",
          "Pembuatan dan perbaikan sistem grounding dengan bukti ukur Digital Earth Tester di lokasi proyek.",
          "Pengurusan Sertifikasi dan Uji Riksa Disnaker untuk kepatuhan K3 fasilitas komersial dan industri.",
          "Instalasi Paket CCTV 2, 4, 8, hingga 16 Channel (Hikvision, Dahua, Ezviz, HiLook) beserta setting pantauan HP dan PC."
        ],
      },
      {
        heading: "Standar Pengukuran Grounding dan Garansi Pekerjaan",
        paragraphs: [
          "Setiap instalasi penyalur petir di Pemalang selalu ditutup dengan pengujian nilai resistansi tanah menggunakan Digital Earth Tester. Pada dokumentasi lapangan kami, hasil pengukuran mencapai 0.68 Ohm hingga 1.60 Ohm, jauh lebih aman dibanding ambang batas SNI di bawah 5 Ohm. Seluruh pengerjaan disertai garansi resmi."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah survei penangkal petir dan CCTV di area Pemalang benar-benar gratis?",
        a: "Ya. Untuk seluruh wilayah Pemalang, Comal, Petarukan, Ulujami, hingga Randudongkal, konsultasi dan survei lokasi tidak dipungut biaya.",
      },
      {
        q: "Berapa lama pengerjaan pemasangan 1 titik penangkal petir di Pemalang?",
        a: "Untuk sistem konvensional rumah atau ruko umumnya selesai dalam 1 hari kerja, sedangkan elektrostatis gedung atau pabrik menyesuaikan tinggi tiang dan kondisi tanah pengeboran grounding.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / instalasi CCTV di wilayah Pemalang. Mohon informasi jadwal survei lokasi dan estimasinya. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-pekalongan",
    city: "Pekalongan",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Pekalongan Kota", "Wiradesa", "Kedungwuni", "Buaran", "Tirto", "Sragi"],
    lat: -6.8898,
    lng: 109.6746,
    title: "Spesialis Penangkal Petir Pekalongan, Grounding & CCTV Rapi",
    metaTitle: "Jasa Penangkal Petir Pekalongan & Instalasi CCTV",
    metaDescription:
      "Kontraktor penangkal petir Pekalongan (Wiradesa, Kedungwuni, Buaran) & pasang CCTV bergaransi. Uji Earth Tester transparan & material SNI.",
    keywords: [
      "spesialis penangkal petir Pekalongan",
      "jasa pasang penangkal petir Pekalongan",
      "penangkal petir Wiradesa Kedungwuni",
      "jasa penangkal petir terdekat Pekalongan",
      "instalasi CCTV Pekalongan",
    ],
    excerpt:
      "Melayani proteksi petir rumah produksi batik, gudang tekstil, ruko, gedung bertingkat, serta pemasangan CCTV di Kota dan Kabupaten Pekalongan dengan jarak tempuh singkat dari workshop Comal.",
    publishedAt: "2026-12-10",
    readTime: "5 menit baca",
    coverImage: "/images/splitzen-roof.webp",
    coverAlt: "Pemasangan splitzen penangkal petir pada atap bangunan untuk wilayah Pekalongan",
    sections: [
      {
        heading: "Proteksi Bangunan Komersial, Gudang Batik, dan Rumah di Pekalongan",
        paragraphs: [
          "Kota Pekalongan dan area sekitarnya seperti Wiradesa, Kedungwuni, Tirto, dan Buaran memiliki kepadatan tinggi bangunan ruko, rumah produksi tekstil, gudang penyimpanan, hotel, dan perkantoran. Lokasi yang berdekatan dengan pesisir utara membuat intensitas hujan petir tinggi pada musim penghujan.",
          "DK TEKNIK yang berpangkalan di Comal hanya berjarak sekitar 20 hingga 30 menit dari pusat Pekalongan, sehingga survei lokasi, pemasangan baru, maupun perawatan berkala dapat ditangani dengan cepat."
        ],
      },
      {
        heading: "Pilihan Sistem Penangkal Petir dan CCTV untuk Pekalongan",
        paragraphs: [
          "Pemilihan sistem disesuaikan dengan luas bangunan dan kebutuhan kepatuhan keselamatan gedung:"
        ],
        bullets: [
          "Sistem Konvensional Splitzen tembaga untuk ruko, rumah tinggal, dan showroom batik.",
          "Sistem Elektrostatis Radius (Kurn, Viking, Thomas, Flash Vectron) untuk pabrik tekstil, gudang luas, hotel, dan gedung sekolah.",
          "Perbaikan sistem grounding yang korosif akibat lingkungan pesisir menggunakan batang tembaga berkualitas dan uji Earth Tester.",
          "Pemasangan CCTV Indoor/Outdoor (Hikvision, Dahua, Ezviz, HiLook) serta Access Door dan mesin absensi untuk gudang dan tempat usaha."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah kondisi tanah pesisir Pekalongan memengaruhi kualitas grounding?",
        a: "Tanah pesisir umumnya lembap dan mudah mencapai resistansi rendah, namun rentan korosi bila material tidak standar. Kami memakai batang tembaga murni dan bak kontrol yang mudah diperiksa ulang dengan Earth Tester.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / instalasi CCTV di wilayah Pekalongan. Mohon informasinya. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-kajen",
    city: "Kajen",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Kajen", "Bojong", "Kesesi", "Karanganyar", "Wonopringgo", "Doro"],
    lat: -7.0273,
    lng: 109.5808,
    title: "Spesialis Penangkal Petir Kajen & Sekitarnya (Kab. Pekalongan)",
    metaTitle: "Jasa Penangkal Petir Kajen Pekalongan & Pasang CCTV",
    metaDescription:
      "Jasa pasang penangkal petir Kajen, Bojong, Kesesi, Karanganyar & instalasi CCTV standar SNI. Layanan Uji Riksa Disnaker & garansi resmi.",
    keywords: [
      "spesialis penangkal petir Kajen",
      "jasa penangkal petir Kajen",
      "pasang penangkal petir Kesesi Bojong",
      "jasa penangkal petir terdekat Kajen",
      "pasang CCTV Kajen",
    ],
    excerpt:
      "Layanan instalasi penangkal petir gedung pemerintahan, sekolah, rumah sakit, ruko, dan perumahan di Kajen, Bojong, Kesesi, serta Karanganyar oleh teknisi DK TEKNIK.",
    publishedAt: "2026-12-10",
    readTime: "4 menit baca",
    coverImage: "/images/electrostatic-mast.webp",
    coverAlt: "Tiang penangkal petir elektrostatis dengan kawat seling pada atap gedung di Kajen",
    sections: [
      {
        heading: "Kontur Perbukitan Kajen dan Pentingnya Sistem Penyalur Petir",
        paragraphs: [
          "Sebagai ibu kota Kabupaten Pekalongan, Kajen dan kecamatan penyangganya seperti Bojong, Kesesi, Karanganyar, serta Wonopringgo terus berkembang dengan gedung perkantoran, sekolah, kampus, fasilitas kesehatan, dan perumahan baru. Wilayah yang lebih tinggi dibanding pesisir Pantura cenderung mengalami frekuensi petir lebih intens saat awan cumulonimbus terbentuk.",
          "DK TEKNIK hadir melayani pemasangan penangkal petir konvensional maupun elektrostatis radius di Kajen dengan perhitungan tinggi tiang, jalur konduktor, dan pengeboran grounding yang disesuaikan dengan struktur tanah lokal."
        ],
      },
      {
        heading: "Cakupan Pekerjaan di Wilayah Kajen",
        paragraphs: [
          "Seluruh pekerjaan dilengkapi pengukuran langsung dan jaminan keaslian perangkat:"
        ],
        bullets: [
          "Pemasangan Penangkal Petir Elektrostatis radius luas untuk gedung instansi, rumah sakit, dan kampus di Kajen.",
          "Pemasangan Splitzen tembaga konvensional untuk perumahan dan ruko sekitar Alun-Alun Kajen hingga Bojong.",
          "Bongkar pasang tiang dan maintenance sistem penyalur petir lama yang sudah turun performa groundingnya.",
          "Pendampingan Uji Riksa / Sertifikasi Disnaker serta instalasi CCTV 2 hingga 16 channel."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK melayani pengurusan Uji Riksa Disnaker untuk gedung di Kajen?",
        a: "Ya. Kami membantu mulai dari pengecekan fisik, perbaikan nilai grounding agar memenuhi standar SNI, hingga kelengkapan sertifikasi Uji Riksa Disnaker.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya membutuhkan layanan pemasangan penangkal petir / CCTV di wilayah Kajen (Kab. Pekalongan). Mohon informasi jadwal survei lokasinya. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-batang",
    city: "Batang",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Batang Kota", "KITB Gringsing", "Subah", "Limpung", "Tulis", "Bandar"],
    lat: -6.9147,
    lng: 109.7313,
    title: "Spesialis Penangkal Petir Batang & Kawasan Industri KITB",
    metaTitle: "Kontraktor Penangkal Petir Batang & KITB SNI Disnaker",
    metaDescription:
      "Kontraktor penangkal petir Batang & KITB Gringsing. Pemasangan elektrostatis radius, grounding Earth Tester, Uji Riksa Disnaker, dan CCTV.",
    keywords: [
      "spesialis penangkal petir Batang",
      "kontraktor penangkal petir KITB Batang",
      "jasa pasang penangkal petir Batang",
      "uji riksa disnaker Batang",
      "pasang CCTV pabrik Batang",
    ],
    excerpt:
      "Mendukung proteksi petir skala industri dan komersial untuk pabrik, gudang logistik, proyek konstruksi di Batang hingga Kawasan Industri Terpadu Batang (KITB) Gringsing.",
    publishedAt: "2026-12-10",
    readTime: "5 menit baca",
    coverImage: "/images/steel-mast.webp",
    coverAlt: "Tiang penangkal petir terpasang di atas rangka baja proyek di wilayah Batang",
    sections: [
      {
        heading: "Standar Proteksi Petir untuk Pabrik dan Proyek di Batang",
        paragraphs: [
          "Pertumbuhan kawasan industri di Kabupaten Batang, khususnya koridor Tulis, Subah, hingga Kawasan Industri Terpadu Batang (KITB) di Gringsing, menuntut standar keselamatan kerja (K3) yang ketat pada setiap gudang baja dan fasilitas produksi.",
          "Bangunan berstruktur baja luas memiliki risiko tinggi tersambar petir langsung maupun terganggu induksi pada sistem otomasi dan CCTV. DK TEKNIK berpengalaman sejak 2015 memasang head terminal elektrostatis radius luas (Kurn, Viking, Thomas, Flash Vectron) beserta sistem pembumian terukur."
        ],
      },
      {
        heading: "Layanan Industri & Komersial di Kabupaten Batang",
        paragraphs: [
          "Kami melayani proyek baru maupun perawatan berkala fasilitas yang sudah beroperasi:"
        ],
        bullets: [
          "Instalasi Penangkal Petir Elektrostatis (Radius) dengan tiang galvanis dan kawat seling kokoh.",
          "Pembuatan bak kontrol grounding dan verifikasi resistansi menggunakan Digital Earth Tester.",
          "Pengurusan Sertifikasi dan Uji Riksa Disnaker sesuai regulasi K3 pabrik dan gudang.",
          "Pemasangan CCTV 8 hingga 16 Channel (IP Camera / Analog HD), Access Door, dan sistem keamanan perimeter."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK bisa survei langsung ke lokasi proyek di KITB atau Subah?",
        a: "Bisa. Lokasi workshop kami di Comal sangat dekat dengan akses Tol Trans Jawa menuju Batang dan Gringsing sehingga penjadwalan survei lokasi dapat dilakukan cepat.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nKami membutuhkan penawaran pemasangan penangkal petir / Uji Riksa Disnaker / instalasi CCTV untuk lokasi di Kabupaten Batang. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-tegal-brebes",
    city: "Tegal & Brebes",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Kota Tegal", "Slawi", "Adiwerna", "Brebes", "Bumiayu", "Tanjung"],
    lat: -6.8694,
    lng: 109.1402,
    title: "Spesialis Penangkal Petir Tegal, Slawi & Brebes Bergaransi",
    metaTitle: "Jasa Penangkal Petir Tegal, Slawi & Brebes SNI",
    metaDescription:
      "Jasa pasang penangkal petir Tegal, Slawi, Adiwerna, Brebes dan instalasi CCTV rapi. Material original SNI, uji Earth Tester & bergaransi.",
    keywords: [
      "spesialis penangkal petir Tegal",
      "jasa pasang penangkal petir Brebes",
      "penangkal petir Slawi",
      "jasa penangkal petir terdekat Tegal",
      "pasang CCTV Tegal Brebes",
    ],
    excerpt:
      "Melayani pemasangan penangkal petir rumah tinggal, ruko, bengkel industri logam, gudang pertanian, serta instalasi CCTV di seluruh wilayah Tegal, Slawi, dan Brebes.",
    publishedAt: "2026-12-09",
    readTime: "4 menit baca",
    coverImage: "/images/splitzen-install.webp",
    coverAlt: "Teknisi memasang penangkal petir splitzen pada bubungan atap bangunan di jalur Pantura Tegal Brebes",
    sections: [
      {
        heading: "Perlindungan Aset Properti dan Pergudangan di Tegal dan Brebes",
        paragraphs: [
          "Koridor Kota Tegal, Slawi, Adiwerna, hingga Brebes dan Bumiayu memiliki beragam bangunan komersial, sentra industri logam, gudang hasil bumi, hotel, hingga rumah tinggal. Akses Pantura dan Tol Pejagan-Pemalang membuat tim DK TEKNIK mudah menjangkau lokasi Anda untuk survei maupun pemasangan."
        ],
      },
      {
        heading: "Solusi Penangkal Petir & CCTV untuk Area Tegal dan Brebes",
        paragraphs: [
          "Setiap pekerjaan disesuaikan dengan skala bangunan dan anggaran yang transparan:"
        ],
        bullets: [
          "Penangkal Petir Konvensional Splitzen tembaga untuk rumah, toko, dan bangunan ruko.",
          "Penangkal Petir Elektrostatis Radius (Kurn, Viking, Thomas, Flash Vectron) untuk gudang, pabrik, dan sekolah.",
          "Pengukuran ulang tahanan grounding memakai Digital Earth Tester serta perbaikan instalasi lama.",
          "Paket CCTV Hikvision, Dahua, Ezviz, HiLook (2 sampai 16 channel) lengkap setting pantauan HP."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah melayani perbaikan penangkal petir atau CCTV yang sudah terpasang sebelumnya di Tegal?",
        a: "Ya. Kami menerima layanan pengecekan, pengukuran ulang grounding, bongkar pasang tiang, serta perbaikan dan relokasi CCTV di seluruh Tegal dan Brebes.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / instalasi CCTV untuk lokasi di wilayah Tegal / Brebes. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-semarang-kendal",
    city: "Semarang & Kendal",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Semarang", "Kawasan Industri Kendal (KIK)", "Ungaran", "Weleri", "Demak", "Salatiga"],
    lat: -6.9667,
    lng: 110.4167,
    title: "Spesialis Penangkal Petir Semarang & Kawasan Industri Kendal (KIK)",
    metaTitle: "Kontraktor Penangkal Petir Semarang & KIK Kendal",
    metaDescription:
      "Kontraktor penangkal petir Semarang, Ungaran, dan Kawasan Industri Kendal (KIK). Elektrostatis radius, uji Earth Tester, Disnaker & CCTV.",
    keywords: [
      "spesialis penangkal petir Semarang",
      "kontraktor penangkal petir Kendal KIK",
      "jasa pasang penangkal petir Semarang",
      "sertifikasi disnaker penangkal petir Semarang",
      "instalasi CCTV Semarang",
    ],
    excerpt:
      "Layanan instalasi penangkal petir elektrostatis, sistem pembumian terukur, sertifikasi Disnaker, dan instalasi CCTV untuk gedung bertingkat dan pabrik di Semarang, Kendal, hingga Ungaran.",
    publishedAt: "2026-12-09",
    readTime: "5 menit baca",
    coverImage: "/images/earth-tester-068.webp",
    coverAlt: "Hasil pengukuran grounding 0.68 Ohm menggunakan Digital Earth Tester pada panel busbar tembaga",
    sections: [
      {
        heading: "Tantangan Proteksi Petir di Semarang Atas, Pesisir, dan Kawasan Industri Kendal",
        paragraphs: [
          "Semarang memiliki kontur unik: kawasan industri pelabuhan dan KIK Kendal di pesisir utara, serta kawasan perkantoran, kampus, dan perumahan di perbukitan Semarang Atas dan Ungaran. Kedua karakter wilayah tersebut membutuhkan perhitungan sistem penyalur petir dan grounding yang akurat agar peralatan elektronik dan struktur bangunan aman.",
          "Melalui akses Tol Trans Jawa, tim teknisi DK TEKNIK rutin mengerjakan instalasi baru, pengujian tahanan tanah, serta pemasangan sistem keamanan CCTV di wilayah Semarang Raya dan Kendal."
        ],
      },
      {
        heading: "Layanan Terpadu untuk Gedung, Pabrik, dan Hunian",
        paragraphs: [
          "DK TEKNIK memastikan transparansi material dan hasil ukur di lapangan:"
        ],
        bullets: [
          "Pemasangan Penangkal Petir Elektrostatis merk original (Kurn, Viking, Thomas, Flash Vectron) dan Konvensional Splitzen.",
          "Pembuatan sistem grounding baru dan perbaikan resistansi tanah hingga di bawah standar SNI (dibuktikan langsung dengan Earth Tester).",
          "Pendampingan Uji Riksa Disnaker untuk pabrik di KIK Kendal, Kawasan Industri Wijaya Kusuma, dan gedung perkantoran Semarang.",
          "Instalasi CCTV IP Camera / Analog HD, Access Door, dan pemeliharaan berkala."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK melayani proyek skala pabrik di Kawasan Industri Kendal dan Semarang?",
        a: "Ya, kami melayani mulai dari survei teknis, penyusunan penawaran transparan, instalasi tiang/tower dan grounding, uji Earth Tester, hingga pengurusan sertifikasi Disnaker.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / CCTV untuk lokasi di Semarang atau Kendal. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-jogja",
    city: "Yogyakarta (Jogja)",
    province: "DI Yogyakarta",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Kota Yogyakarta", "Sleman", "Bantul", "Kulon Progo", "Gunungkidul", "Magelang", "Solo"],
    lat: -7.7956,
    lng: 110.3695,
    title: "Spesialis Penangkal Petir Jogja (Yogyakarta, Sleman & Bantul)",
    metaTitle: "Jasa Penangkal Petir Jogja (Sleman & Bantul) SNI",
    metaDescription:
      "Jasa pasang penangkal petir Jogja (Yogyakarta, Sleman, Bantul) & instalasi CCTV rapi untuk hotel, villa, kampus, RS, dan rumah. Bergaransi.",
    keywords: [
      "spesialis penangkal petir Jogja",
      "jasa pasang penangkal petir Yogyakarta",
      "penangkal petir Sleman Bantul",
      "jasa penangkal petir terdekat Jogja",
      "pasang CCTV Jogja",
    ],
    excerpt:
      "Solusi pemasangan penangkal petir standar SNI, grounding terukur untuk tanah vulkanik/berbatu, sertifikasi Disnaker, dan instalasi CCTV rapi untuk bangunan di Yogyakarta dan sekitarnya.",
    publishedAt: "2026-12-09",
    readTime: "5 menit baca",
    coverImage: "/images/earth-tester-160.webp",
    coverAlt: "Pengujian tahanan tanah menggunakan Digital Earth Tester 1.60 Ohm pada area tanah berbatu",
    sections: [
      {
        heading: "Karakter Tanah Yogyakarta dan Tantangan Pembuatan Grounding",
        paragraphs: [
          "Kawasan Daerah Istimewa Yogyakarta meliputi Kota Jogja, Sleman, Bantul, Kulon Progo, hingga Gunungkidul memiliki jenis tanah yang bervariasi, mulai dari tanah pasir vulkanik Merapi hingga lapisan kapur berbatu. Pada kondisi tanah tertentu, penanaman batang grounding asal-asalan sering menghasilkan nilai resistansi tinggi sehingga arus petir tidak terbuang maksimal.",
          "Tim DK TEKNIK menguji setiap titik pembumian menggunakan Digital Earth Tester untuk memastikan nilai tahanan memenuhi standar aman SNI sebelum sistem diserahterimakan."
        ],
      },
      {
        heading: "Layanan Penangkal Petir & CCTV untuk Properti di Jogja",
        paragraphs: [
          "Kami menangani kebutuhan proteksi dan keamanan berbagai jenis properti di Yogyakarta:"
        ],
        bullets: [
          "Penangkal Petir Konvensional (Splitzen) untuk rumah tinggal, homestay, kos eksklusif, dan villa di Sleman maupun Bantul.",
          "Penangkal Petir Elektrostatis Radius (Kurn, Viking, Thomas, Flash Vectron) untuk hotel, kampus, rumah sakit, mall, dan gedung perkantoran.",
          "Pengurusan Sertifikasi / Uji Riksa Disnaker bagi gedung publik dan perhotelan.",
          "Instalasi CCTV rapi (Hikvision, Dahua, Ezviz, HiLook) tanpa merusak estetika interior hotel, kafe, maupun rumah."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK melayani pemasangan penangkal petir hingga Sleman, Bantul, dan Kulon Progo?",
        a: "Ya, kami melayani seluruh wilayah DI Yogyakarta beserta area sekitar seperti Magelang, Klaten, dan Solo dengan jadwal survei dan pengerjaan yang fleksibel.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / CCTV di wilayah Yogyakarta (Jogja / Sleman / Bantul). Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-cilacap",
    city: "Cilacap",
    province: "Jawa Tengah",
    regionGroup: "jateng-diy",
    regionLabel: "Jawa Tengah & DIY",
    subAreas: ["Cilacap Kota", "Kroya", "Majenang", "Maos", "Sidareja", "Purwokerto", "Kebumen"],
    lat: -7.7279,
    lng: 109.0059,
    title: "Spesialis Penangkal Petir Cilacap & Kawasan Industri Pesisir Selatan",
    metaTitle: "Kontraktor Penangkal Petir Cilacap & Purwokerto",
    metaDescription:
      "Jasa pasang penangkal petir Cilacap (Kroya, Maos, Majenang, Purwokerto). Elektrostatis radius, grounding Earth Tester, Disnaker & CCTV.",
    keywords: [
      "spesialis penangkal petir Cilacap",
      "jasa pasang penangkal petir Cilacap",
      "kontraktor penangkal petir Cilacap Purwokerto",
      "jasa penangkal petir terdekat Cilacap",
      "pasang CCTV Cilacap",
    ],
    excerpt:
      "Proteksi petir berstandar SNI untuk kawasan industri pesisir Cilacap, gudang, pelabuhan, perkantoran, serta hunian di Cilacap, Kroya, Maos, hingga Purwokerto.",
    publishedAt: "2026-12-08",
    readTime: "5 menit baca",
    coverImage: "/images/grounding-rod.webp",
    coverAlt: "Penanaman batang grounding tembaga murni dan kabel bare copper untuk sistem pembumian standar SNI",
    sections: [
      {
        heading: "Risiko Petir Tinggi di Wilayah Pesisir Selatan Cilacap",
        paragraphs: [
          "Cilacap merupakan salah satu pusat industri dan pelabuhan penting di selatan Jawa Tengah. Paparan langsung Samudra Hindia serta keberadaan tangki penyimpanan, pabrik, gudang logistik, dan gedung operasional menjadikan sistem penangkal petir beserta grounding yang presisi sebagai kebutuhan keselamatan vital.",
          "DK TEKNIK melayani pemasangan penangkal petir baru, pengecekan berkala, perbaikan grounding, hingga pengurusan dokumen kelayakan K3 Disnaker untuk seluruh area Cilacap dan Banyumas/Purwokerto."
        ],
      },
      {
        heading: "Lingkup Pekerjaan di Cilacap dan Sekitarnya",
        paragraphs: [
          "Dikerjakan dengan komponen original bergaransi dan pengukuran terverifikasi:"
        ],
        bullets: [
          "Penangkal Petir Elektrostatis Radius (Kurn, Viking, Thomas, Flash Vectron) dengan tiang galvanis tahan korosi.",
          "Penangkal Petir Konvensional Splitzen untuk rumah, ruko, dan bangunan bertingkat rendah di Kroya, Maos, hingga Majenang.",
          "Pengukuran nilai tahanan tanah dengan Digital Earth Tester dan perbaikan grounding lama.",
          "Pemasangan CCTV Outdoor tahan cuaca, CCTV Indoor, Access Door, serta layanan perawatan berkala."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah material penangkal petir yang dipasang di Cilacap tahan terhadap udara laut?",
        a: "Kami memakai konduktor tembaga asli, head terminal original standar SNI, serta pipa dan klem galvanis berkualitas agar sistem awet menghadapi udara pesisir.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / Uji Riksa Disnaker / CCTV untuk area Cilacap. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-jakarta",
    city: "Jakarta",
    province: "DKI Jakarta",
    regionGroup: "jabodetabek-industri",
    regionLabel: "Jabodetabek & Industri",
    subAreas: ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Utara"],
    lat: -6.2088,
    lng: 106.8456,
    title: "Spesialis Penangkal Petir Jakarta: Gedung, Pabrik, Ruko & Rumah",
    metaTitle: "Kontraktor Penangkal Petir Jakarta SNI & Disnaker",
    metaDescription:
      "Kontraktor penangkal petir Jakarta (Pusat, Selatan, Timur, Barat, Utara). Pasang elektrostatis Kurn/Viking/Thomas, uji Earth Tester & CCTV.",
    keywords: [
      "spesialis penangkal petir Jakarta",
      "jasa pasang penangkal petir Jakarta",
      "kontraktor penangkal petir Jakarta",
      "jasa penangkal petir terdekat Jakarta",
      "uji riksa disnaker penangkal petir Jakarta",
    ],
    excerpt:
      "Melayani pemasangan, perawatan, bongkar pasang tiang, pengukuran grounding Earth Tester, dan pengurusan Uji Riksa Disnaker untuk gedung, perkantoran, dan perumahan di seluruh DKI Jakarta.",
    publishedAt: "2026-12-08",
    readTime: "5 menit baca",
    coverImage: "/images/hero-bg.webp",
    coverAlt: "Tiang penangkal petir elektrostatis berdiri di atap gedung komersial modern di Jakarta",
    sections: [
      {
        heading: "Proteksi Petir Wajib untuk Gedung Bertingkat dan Kawasan Padat Jakarta",
        paragraphs: [
          "Di seluruh wilayah Jakarta (Pusat, Selatan, Timur, Barat, dan Utara), kepadatan gedung bertingkat, ruko komersial, rumah mewah, hingga kawasan pergudangan memerlukan instalasi penyalur petir yang bukan hanya terpasang, melainkan lolos uji tahanan tanah dan memenuhi persyaratan K3 Disnaker.",
          "DK TEKNIK melayani pengerjaan proyek penangkal petir dan instalasi CCTV ke seluruh Indonesia termasuk Jabodetabek dengan tim teknisi berpengalaman sejak 2015."
        ],
      },
      {
        heading: "Layanan Lengkap DK TEKNIK untuk Area DKI Jakarta",
        paragraphs: [
          "Setiap penawaran disusun transparan sesuai hasil survei dan spesifikasi gedung:"
        ],
        bullets: [
          "Instalasi Penangkal Petir Elektrostatis (Kurn, Viking, Thomas, Flash Vectron) dan Konvensional Splitzen tembaga.",
          "Bongkar pasang tiang / tower penangkal petir pada rooftop gedung maupun pergudangan.",
          "Pengukuran nilai resistansi grounding menggunakan Digital Earth Tester serta perbaikan sistem lama.",
          "Pengurusan Sertifikasi / Uji Riksa Disnaker untuk kebutuhan audit keselamatan gedung.",
          "Instalasi CCTV 2 hingga 16 Channel (Analog / IP Camera / Wireless) beserta setting pantauan online HP dan PC."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK melayani maintenance berkala dan uji Earth Tester untuk gedung di Jakarta?",
        a: "Ya. Kami menerima panggilan maintenance, pengecekan head terminal, perbaikan grounding, serta pengujian ulang nilai Ohm untuk gedung kantor, gudang, maupun rumah tinggal di Jakarta.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan / perawatan penangkal petir atau instalasi CCTV di wilayah Jakarta. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-bekasi",
    city: "Bekasi",
    province: "Jawa Barat",
    regionGroup: "jabodetabek-industri",
    regionLabel: "Jabodetabek & Industri",
    subAreas: ["Kota Bekasi", "Tambun", "Cibitung", "MM2100", "Narogong", "Mustikajaya"],
    lat: -6.2383,
    lng: 106.9756,
    title: "Spesialis Penangkal Petir Bekasi: Pabrik, Gudang & Perumahan",
    metaTitle: "Jasa Penangkal Petir Bekasi & MM2100 SNI Disnaker",
    metaDescription:
      "Jasa pasang penangkal petir Bekasi (Tambun, Cibitung, MM2100, Narogong) & instalasi CCTV bergaransi. Material original SNI & uji Earth Tester.",
    keywords: [
      "spesialis penangkal petir Bekasi",
      "jasa pasang penangkal petir Bekasi",
      "penangkal petir Tambun Cibitung MM2100",
      "jasa penangkal petir terdekat Bekasi",
      "pasang CCTV Bekasi",
    ],
    excerpt:
      "Kontraktor pemasangan penangkal petir elektrostatis radius, splitzen konvensional, grounding terukur, Uji Riksa Disnaker, dan instalasi CCTV untuk wilayah Kota dan Kabupaten Bekasi.",
    publishedAt: "2026-12-08",
    readTime: "5 menit baca",
    coverImage: "/images/systems-bg.webp",
    coverAlt: "Sistem penyalur petir pada struktur atap baja gudang dan pabrik di wilayah Bekasi",
    sections: [
      {
        heading: "Solusi Proteksi Petir untuk Kawasan Industri & Hunian Bekasi",
        paragraphs: [
          "Bekasi dikenal sebagai salah satu koridor industri dan perumahan terpadat di Indonesia, mencakup Kota Bekasi, Tambun, Cibitung, Narogong, hingga Kawasan Industri MM2100. Frekuensi sambaran petir yang tinggi di wilayah penyangga timur Jakarta membuat pemasangan penangkal petir standar SNI sangat krusial untuk mencegah kerusakan mesin produksi, panel, dan properti."
        ],
      },
      {
        heading: "Keunggulan Layanan DK TEKNIK untuk Klien Bekasi",
        paragraphs: [
          "Kami menghadirkan pengerjaan rapi dengan transparansi spesifikasi material:"
        ],
        bullets: [
          "Pilihan lengkap head terminal elektrostatis original: Kurn, Viking, Thomas, dan Flash Vectron.",
          "Sistem konvensional Splitzen tembaga ekonomis untuk rumah tinggal dan ruko di perumahan Bekasi.",
          "Pembuatan grounding baru, bak kontrol, dan pengukuran resmi menggunakan Digital Earth Tester.",
          "Pengurusan Sertifikasi Uji Riksa Disnaker bagi perusahaan dan pabrik.",
          "Instalasi Paket CCTV Hikvision, Dahua, Ezviz, HiLook serta Access Door dan alarm."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah bisa menjadwalkan survei pemasangan penangkal petir di kawasan MM2100 atau Tambun?",
        a: "Bisa. Hubungi tim kami melalui WhatsApp untuk koordinasi jadwal survei lokasi dan penyusunan penawaran.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan penangkal petir / Uji Riksa Disnaker / CCTV di wilayah Bekasi. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-cikarang",
    city: "Cikarang",
    province: "Jawa Barat",
    regionGroup: "jabodetabek-industri",
    regionLabel: "Jabodetabek & Industri",
    subAreas: ["Jababeka", "EJIP", "Lippo Cikarang", "Delta Silicon", "GIIC Deltamas", "Karawang"],
    lat: -6.2846,
    lng: 107.1528,
    title: "Spesialis Penangkal Petir Cikarang (Jababeka, EJIP & Delta Silicon)",
    metaTitle: "Kontraktor Penangkal Petir Cikarang & Jababeka",
    metaDescription:
      "Kontraktor penangkal petir Cikarang (Jababeka, EJIP, Delta Silicon, Deltamas). Elektrostatis radius, Earth Tester, Uji Riksa Disnaker & CCTV.",
    keywords: [
      "spesialis penangkal petir Cikarang",
      "kontraktor penangkal petir Jababeka EJIP",
      "jasa pasang penangkal petir Cikarang",
      "uji riksa disnaker penangkal petir Cikarang",
      "pasang CCTV pabrik Cikarang",
    ],
    excerpt:
      "Melayani instalasi penangkal petir elektrostatis radius luas, bongkar pasang tiang/tower, perbaikan grounding Earth Tester, dan Uji Riksa Disnaker bagi pabrik di Cikarang hingga Karawang.",
    publishedAt: "2026-12-07",
    readTime: "5 menit baca",
    coverImage: "/images/kurn-r150.webp",
    coverAlt: "Unit elektrostatis KURN R.150 asli untuk proteksi pabrik dan gudang di Cikarang",
    sections: [
      {
        heading: "Standar K3 Penyalur Petir untuk Kawasan Industri Cikarang",
        paragraphs: [
          "Kawasan industri besar di Cikarang seperti Jababeka, EJIP, Hyundai, Lippo Cikarang, Delta Silicon, GIIC Deltamas, hingga koridor Karawang mewajibkan setiap bangunan pabrik dan gudang memiliki sistem proteksi petir yang berfungsi baik dan tersertifikasi Uji Riksa Disnaker.",
          "DK TEKNIK menangani seluruh siklus pekerjaan mulai dari perencanaan titik pasang, pemilihan head terminal radius sesuai luas lahan, pemasangan tiang dan konduktor, uji tahanan tanah Digital Earth Tester, hingga kelengkapan sertifikasi Disnaker."
        ],
      },
      {
        heading: "Layanan Industri Cikarang & Integrasi CCTV Area Pabrik",
        paragraphs: [
          "Satu tim terkoordinasi untuk proteksi petir sekaligus pengawasan keamanan pabrik:"
        ],
        bullets: [
          "Pemasangan Penangkal Petir Elektrostatis Radius (Kurn R.85 / R.150, Viking, Thomas, Flash Vectron).",
          "Bongkar pasang tiang / tower penangkal petir dan perbaikan sistem grounding lama yang nilai Ohm-nya naik.",
          "Pengukuran resmi nilai tahanan tanah menggunakan Digital Earth Tester.",
          "Pengurusan perpanjangan maupun penerbitan baru Sertifikasi / Uji Riksa Disnaker.",
          "Pemasangan CCTV 8 hingga 16 Channel (IP Camera / Analog HD), Access Door, dan mesin absensi pabrik."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK menangani perawatan tahunan dan cek ulang grounding pabrik di Jababeka atau Deltamas?",
        a: "Ya, kami melayani pengecekan berkala, pengukuran ulang Earth Tester, perbaikan koneksi kabel BC/bak kontrol, hingga pendampingan Uji Riksa Disnaker.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nPerusahaan kami membutuhkan jasa pemasangan penangkal petir / Uji Riksa Disnaker / CCTV di kawasan Cikarang. Mohon informasi penawarannya. Terima kasih.",
  },
  {
    slug: "spesialis-penangkal-petir-bandung-surabaya",
    city: "Bandung & Surabaya",
    province: "Jawa Barat & Jawa Timur",
    regionGroup: "jabodetabek-industri",
    regionLabel: "Jabodetabek & Industri",
    subAreas: ["Bandung", "Cimahi", "Cirebon", "Surabaya", "Sidoarjo", "Gresik", "Seluruh Indonesia"],
    lat: -6.9175,
    lng: 107.6191,
    title: "Kontraktor Penangkal Petir Bandung, Cirebon, Surabaya & Seluruh Indonesia",
    metaTitle: "Kontraktor Penangkal Petir Bandung & Surabaya",
    metaDescription:
      "Layanan proyek pemasangan penangkal petir elektrostatis, grounding Earth Tester, Disnaker, dan instalasi CCTV untuk Bandung hingga Surabaya.",
    keywords: [
      "spesialis penangkal petir Bandung",
      "spesialis penangkal petir Surabaya",
      "kontraktor penangkal petir seluruh Indonesia",
      "jasa pasang penangkal petir Cirebon Sidoarjo Gresik",
    ],
    excerpt:
      "DK TEKNIK melayani mobilisasi proyek pemasangan penangkal petir, grounding, dan sistem CCTV ke kota-kota besar di Jawa Barat, Jawa Timur, hingga luar pulau di seluruh Indonesia.",
    publishedAt: "2026-12-07",
    readTime: "4 menit baca",
    coverImage: "/images/steel-mast.webp",
    coverAlt: "Pemasangan tiang penangkal petir pada struktur baja proyek komersial luar kota",
    sections: [
      {
        heading: "Jangkauan Proyek Nasional dengan Standar Kualitas Seragam",
        paragraphs: [
          "Selain wilayah Jawa Tengah dan Jabodetabek, DK TEKNIK melayani permintaan instalasi penangkal petir dan CCTV di Bandung, Cimahi, Cirebon, Surabaya, Sidoarjo, Gresik, serta proyek-proyek komersial dan industri di seluruh Indonesia.",
          "Seluruh pengiriman material original (SNI) dan jadwal pengerjaan dirancang transparan sejak tahap konsultasi awal agar proyek di luar kota berjalan tepat waktu dan sesuai anggaran."
        ],
      },
      {
        heading: "Alur Kerja Proyek Luar Kota",
        paragraphs: [
          "Proses kerja terstruktur memudahkan koordinasi dengan pemilik bangunan maupun kontraktor utama:"
        ],
        bullets: [
          "Konsultasi kebutuhan via WhatsApp (kirim denah, foto atap, atau jumlah titik CCTV).",
          "Penjadwalan survei lokasi dan penyusunan penawaran spesifikasi material original SNI.",
          "Mobilisasi tim teknisi berpengalaman beserta alat ukur Digital Earth Tester.",
          "Serah terima disertai laporan hasil ukur grounding, uji pantauan CCTV online, dan garansi."
        ],
      },
    ],
    localFaq: [
      {
        q: "Bagaimana cara memesan jasa DK TEKNIK untuk proyek di luar Jawa Tengah?",
        a: "Anda cukup menghubungi tim kami melalui WhatsApp dengan menyebutkan kota lokasi dan jenis bangunan. Tim kami akan segera menyusun estimasi dan jadwal survei.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai proyek pemasangan penangkal petir / CCTV untuk lokasi luar kota. Terima kasih.",
  },
  {
    slug: "jasa-penangkal-petir-terdekat-standar-sni",
    city: "Seluruh Indonesia",
    province: "Panduan Layanan Terdekat",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["Pemalang", "Pekalongan", "Kajen", "Batang", "Tegal", "Semarang", "Jogja", "Cilacap", "Jakarta", "Bekasi", "Cikarang"],
    lat: -6.8906,
    lng: 109.5284,
    title: "Cara Memilih Jasa Penangkal Petir Terdekat yang Terukur & Standar SNI",
    metaTitle: "Jasa Penangkal Petir Terdekat Standar SNI & Earth Tester",
    metaDescription:
      "Mencari jasa penangkal petir terdekat? Pelajari 5 syarat kontraktor SNI: material original, uji Earth Tester < 5 Ohm, garansi, dan Disnaker.",
    keywords: [
      "jasa penangkal petir terdekat",
      "tukang penangkal petir terdekat",
      "jasa pasang penangkal petir terdekat",
      "spesialis penangkal petir terdekat",
      "harga pasang penangkal petir SNI",
    ],
    excerpt:
      "Panduan praktis sebelum memilih jasa penangkal petir terdekat di kota Anda agar tidak tertipu material non-standar atau grounding yang tidak pernah diukur dengan Earth Tester.",
    publishedAt: "2026-12-11",
    readTime: "6 menit baca",
    coverImage: "/images/earth-tester-068.webp",
    coverAlt: "Pengukuran resistansi tanah 0.68 Ohm memakai Digital Earth Tester sebagai standar jasa penangkal petir tepercaya",
    sections: [
      {
        heading: "Mengapa Memilih Jasa Penangkal Petir Tidak Boleh Sekadar Paling Murah",
        paragraphs: [
          "Saat mengetik kata kunci jasa penangkal petir terdekat di Google, Anda akan menemukan banyak penawaran dengan selisih harga cukup lebar. Perbedaan harga tersebut sering kali berasal dari kualitas tembaga kabel BC, keaslian head terminal elektrostatis, serta ada tidaknya pengujian nilai tahanan tanah.",
          "Penangkal petir yang terpasang tanpa sistem grounding memadai justru berbahaya karena arus sambaran tidak tersalur sempurna ke bumi."
        ],
      },
      {
        heading: "5 Checklist Wajib Sebelum Menyetujui Pemasangan",
        paragraphs: [
          "Pastikan kontraktor yang Anda pilih memenuhi lima standar teknis berikut:"
        ],
        bullets: [
          "Menyediakan survei lokasi dan konsultasi gratis sebelum menentukan sistem konvensional (Splitzen) atau elektrostatis radius.",
          "Menggunakan merk original dan material standar SNI (seperti Kurn, Viking, Thomas, Flash Vectron, serta konduktor tembaga asli).",
          "Membuktikan nilai resistansi grounding langsung di depan Anda menggunakan alat Digital Earth Tester (standar SNI di bawah 5 Ohm, ideal mendekati 1 Ohm).",
          "Memberikan rincian biaya transparan dan garansi pekerjaan maupun produk.",
          "Mampu menangani perawatan berkala, perbaikan instalasi lama, serta pengurusan Sertifikasi Uji Riksa Disnaker bila bangunan bersifat komersial atau industri."
        ],
      },
      {
        heading: "Jangkauan Layanan DK TEKNIK di Seluruh Indonesia",
        paragraphs: [
          "Berdiri sejak 2015 dengan kantor workshop di Jalan Raya Ahmad Yani, Comal, Pemalang, DK TEKNIK melayani pemasangan dan perbaikan penangkal petir serta instalasi CCTV ke seluruh wilayah Jawa Tengah, DI Yogyakarta, Jabodetabek, hingga seluruh Indonesia."
        ],
      },
    ],
    localFaq: [
      {
        q: "Bagaimana cara cek apakah DK TEKNIK melayani kota saya?",
        a: "DK TEKNIK melayani seluruh Indonesia. Anda bisa langsung menghubungi tim kami melalui tombol WhatsApp atau gunakan fitur cek area terdekat di halaman blog.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai jasa pemasangan penangkal petir standar SNI untuk bangunan kami. Terima kasih.",
  },
  {
    slug: "panduan-paket-cctv-rumah-kantor-pabrik",
    city: "Seluruh Indonesia",
    province: "Panduan CCTV & Keamanan",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["Rumah Tinggal", "Ruko & Toko", "Kantor", "Gudang & Pabrik"],
    lat: -6.8906,
    lng: 109.5284,
    title: "Panduan Memilih Paket CCTV 2, 4, 8, hingga 16 Channel & Pantauan HP",
    metaTitle: "Panduan Jasa Pasang CCTV 2, 4, 8 & 16 Channel",
    metaDescription:
      "Panduan memilih paket CCTV 2, 4, 8, hingga 16 channel (Hikvision, Dahua, Ezviz, HiLook) indoor, outdoor & wireless beserta pantauan HP/PC.",
    keywords: [
      "jasa pasang CCTV terdekat",
      "paket CCTV 4 channel 8 channel 16 channel",
      "pasang CCTV Hikvision Dahua Ezviz HiLook",
      "setting CCTV online HP",
    ],
    excerpt:
      "Cara menentukan jumlah channel CCTV, memilih tipe kamera indoor vs outdoor, memilih merk original (Hikvision, Dahua, Ezviz, HiLook), serta memastikan jalur kabel terpasang rapi.",
    publishedAt: "2026-12-11",
    readTime: "5 menit baca",
    coverImage: "/images/cctv-indoor.webp",
    coverAlt: "Teknisi DK TEKNIK memasang kamera CCTV indoor rapi pada plafon ruang usaha",
    sections: [
      {
        heading: "Menentukan Jumlah Channel CCTV Sesuai Skala Bangunan",
        paragraphs: [
          "Kebutuhan jumlah kamera bergantung pada titik akses masuk, area parkir, ruang transaksi, dan perimeter bangunan. Menentukan kapasitas DVR/NVR sejak awal mencegah biaya penggantian perangkat saat Anda ingin menambah titik kamera di kemudian hari."
        ],
        bullets: [
          "Paket 2 hingga 4 Channel: Ideal untuk rumah tinggal, garasi, teras depan, dan toko kecil.",
          "Paket 8 Channel: Cocok untuk ruko bertingkat, klinik, sekolah, dan kantor skala menengah.",
          "Paket 16 Channel atau lebih: Direkomendasikan untuk gudang logistik, pabrik, hotel, dan area parkir luas.",
          "Smart CCTV Wireless (Ezviz / Smart Camera): Praktis untuk pemasangan cepat tanpa penarikan kabel panjang."
        ],
      },
      {
        heading: "Kualitas Instalasi Kabel dan Setting Pantauan Online",
        paragraphs: [
          "Kamera berkualitas tinggi tetap bisa bermasalah bila konektor tidak rapat atau jalur kabel outdoor terbuka terhadap hujan. Tim DK TEKNIK menggunakan junction box pelindung di area luar, merapikan kabel di plafon, serta menuntaskan konfigurasi pantauan online ke HP dan PC sebelum serah terima."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK juga melayani perbaikan CCTV lama yang buram atau mati total?",
        a: "Ya. Selain pemasangan paket baru, kami melayani perbaikan, pengecekan adaptor/hard disk, maintenance, bongkar pasang relokasi CCTV, serta pemasangan Access Door, mesin absensi, dan alarm.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemilihan paket CCTV (2/4/8/16 channel) dan penjadwalan survei lokasi. Terima kasih.",
  },
  {
    slug: "biaya-pasang-penangkal-petir-rumah-pabrik",
    city: "Seluruh Indonesia",
    province: "Panduan Anggaran & Teknis",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["Rumah Tinggal", "Ruko & Kantor", "Gudang & Pabrik", "Sertifikasi Disnaker"],
    lat: -6.91267,
    lng: 109.54204,
    title: "Faktor Penentu Biaya Pasang Penangkal Petir Rumah, Gedung & Pabrik",
    metaTitle: "Biaya Pasang Penangkal Petir Rumah & Pabrik SNI",
    metaDescription:
      "Pelajari faktor penentu biaya pasang penangkal petir konvensional Splitzen vs elektrostatis radius, kabel BC, grounding Earth Tester & Disnaker.",
    keywords: [
      "biaya pasang penangkal petir",
      "harga pemasangan penangkal petir rumah",
      "biaya pasang penangkal petir elektrostatis",
      "harga penangkal petir pabrik",
      "rincian pasang penangkal petir SNI",
    ],
    excerpt:
      "Mengapa biaya pemasangan penangkal petir berbeda antara rumah tinggal, gedung bertingkat, dan pabrik? Simak 5 komponen utama penentu anggaran agar tidak salah memilih paket.",
    publishedAt: "2026-12-12",
    readTime: "6 menit baca",
    coverImage: "/images/edu-biaya-penangkal-petir.webp",
    coverAlt: "Instalasi head terminal penangkal petir elektrostatis dan kabel penghantar tembaga pada atap bangunan",
    sections: [
      {
        heading: "Mengapa Biaya Pasang Penangkal Petir Tidak Bisa Dipukul Rata",
        paragraphs: [
          "Calon pemilik bangunan sering menanyakan patokan harga pasti sebelum survei dilakukan. Pada praktiknya, dua bangunan dengan luas yang sama bisa membutuhkan spesifikasi berbeda karena ketinggian atap, jarak jalur kabel penghantar ke tanah, serta kondisi resistansi tanah di lokasi.",
          "Penawaran yang transparan selalu merinci seluruh komponen material sejak awal sehingga tidak ada biaya tambahan mendadak di tengah pengerjaan."
        ],
      },
      {
        heading: "5 Komponen Utama Penentu Biaya Instalasi",
        paragraphs: [
          "Berikut lima hal yang memengaruhi estimasi anggaran pemasangan sistem penyalur petir:"
        ],
        bullets: [
          "Jenis Sistem & Merk Head Terminal: Sistem konvensional Splitzen tembaga lebih ekonomis untuk rumah 1 hingga 3 lantai, sedangkan sistem elektrostatis radius (Kurn, Viking, Thomas, Flash Vectron) dirancang untuk cakupan gedung dan kawasan pabrik.",
          "Panjang & Ukuran Kabel Konduktor (BC): Makin tinggi bangunan dan makin jauh jarak dari atap ke bak kontrol grounding, makin panjang kabel Bare Copper (BC) dan pipa pelindung yang dibutuhkan.",
          "Ketinggian Tiang / Tower Penyangga: Pemasangan tiang pipa galvanis tinggi dengan kawat seling penguat pada atap gudang atau menara membutuhkan pekerjaan mekanikal ekstra.",
          "Kedalaman Pengeboran & Kondisi Tanah Grounding: Tanah berbatu atau kering kadang memerlukan penambahan batang tembaga (copper rod) agar nilai tahanan tanah memenuhi standar SNI di bawah 5 Ohm.",
          "Kebutuhan Uji Riksa Disnaker: Untuk gedung komersial dan pabrik, pengurusan sertifikasi kelayakan operasi K3 Disnaker menjadi bagian terpisah atau paket terpadu sesuai kebutuhan perusahaan."
        ],
      },
      {
        heading: "Cara Mendapatkan Estimasi yang Tepat & Transparan",
        paragraphs: [
          "Langkah paling aman adalah berkonsultasi terlebih dahulu mengenai jenis bangunan dan luas area yang ingin dilindungi. Tim DK TEKNIK melakukan peninjauan kondisi atap, jalur kabel, serta titik grounding di lapangan agar rincian material dan biayanya jelas sebelum pekerjaan dimulai."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah biaya pemasangan sudah termasuk pengukuran grounding dengan Earth Tester?",
        a: "Ya. Setiap pemasangan penangkal petir maupun pembuatan grounding oleh DK TEKNIK selalu diakhiri dengan pengukuran nilai tahanan tanah memakai Digital Earth Tester di hadapan pemilik bangunan.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai rincian estimasi pemasangan penangkal petir untuk bangunan kami. Terima kasih.",
  },
  {
    slug: "cara-membaca-hasil-uji-earth-tester-grounding-sni",
    city: "Seluruh Indonesia",
    province: "Panduan Pengukuran SNI",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["Digital Earth Tester", "Standar SNI < 5 Ohm", "Bak Kontrol", "Copper Rod"],
    lat: -6.91267,
    lng: 109.54204,
    title: "Cara Membaca Hasil Uji Earth Tester & Standar Nilai Grounding SNI",
    metaTitle: "Cara Uji Earth Tester & Standar Nilai Grounding SNI",
    metaDescription:
      "Panduan memahami cara kerja Digital Earth Tester, arti nilai tahanan tanah di bawah 5 Ohm standar SNI, serta dampaknya bagi keamanan bangunan.",
    keywords: [
      "cara membaca earth tester",
      "nilai grounding standar SNI",
      "berapa ohm grounding yang bagus",
      "jasa ukur tahanan tanah earth tester",
      "perbaikan grounding penangkal petir",
    ],
    excerpt:
      "Pemasangan tombak petir di atap tidak akan bekerja aman tanpa nilai grounding yang rendah. Pelajari arti angka pada layar Digital Earth Tester dan batas aman standar SNI.",
    publishedAt: "2026-12-12",
    readTime: "5 menit baca",
    coverImage: "/images/edu-earth-tester-sni.webp",
    coverAlt: "Teknisi mengukur resistansi grounding memakai alat Digital Earth Tester pada batang tembaga",
    sections: [
      {
        heading: "Fungsi Vital Sistem Grounding pada Penangkal Petir",
        paragraphs: [
          "Kepala penangkal petir hanya bertugas menangkap sambaran di titik tertinggi bangunan. Energi listrik bertegangan sangat tinggi tersebut kemudian harus dibuang secepat mungkin ke dalam bumi melalui kabel penghantar dan batang pembumian (grounding rod).",
          "Jika nilai tahanan tanah terlalu tinggi, arus petir tertahan dan berisiko meloncat ke jaringan listrik bangunan, merusak panel, server, hingga perangkat CCTV."
        ],
      },
      {
        heading: "Membaca Angka pada Digital Earth Tester",
        paragraphs: [
          "Pengukuran dilakukan memakai alat standar Digital Earth Tester (seperti DUOYI DY4100) dengan menghubungkan kabel uji ke busbar tembaga di bak kontrol serta dua pasak bantu di tanah:"
        ],
        bullets: [
          "Di bawah 5 Ohm (Standar Wajib SNI): Batas maksimal yang diperbolehkan untuk instalasi penyalur petir bangunan umum sesuai Standar Nasional Indonesia.",
          "Kisaran 1 hingga 2 Ohm (Sangat Baik): Menunjukkan arus sambaran dapat tersalur sangat lancar ke tanah. Pada dokumentasi lapangan DK TEKNIK, hasil ukur tercatat di angka 0.68 Ohm hingga 1.60 Ohm.",
          "Di atas 5 Ohm (Perlu Perbaikan): Sistem pembumian belum optimal. Perlu penambahan kedalaman batang tembaga, paralel titik grounding, atau pengecekan sambungan kabel BC yang korosif."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK melayani pengecekan dan perbaikan grounding lama yang nilai Ohm-nya tinggi?",
        a: "Ya. Kami melayani jasa pengukuran ulang memakai Earth Tester, pembersihan atau penggantian koneksi busbar bak kontrol, serta penambahan titik copper rod hingga resistansi turun di bawah batas aman SNI.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pengukuran Earth Tester dan perbaikan sistem grounding bangunan kami. Terima kasih.",
  },
  {
    slug: "syarat-pengurusan-sertifikasi-uji-riksa-disnaker-petir",
    city: "Seluruh Indonesia",
    province: "Panduan K3 & Legalitas",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["Uji Riksa Disnaker", "K3 Pabrik & Gedung", "Sertifikat Penyalur Petir", "Inspeksi Berkala"],
    lat: -6.91267,
    lng: 109.54204,
    title: "Syarat & Alur Pengurusan Sertifikasi Uji Riksa Disnaker Penyalur Petir",
    metaTitle: "Syarat Sertifikasi Uji Riksa Disnaker Penangkal Petir",
    metaDescription:
      "Panduan syarat dokumen, inspeksi fisik, uji grounding Earth Tester, dan alur penerbitan surat kelayakan K3 Uji Riksa Disnaker penyalur petir.",
    keywords: [
      "uji riksa disnaker penangkal petir",
      "syarat sertifikasi penangkal petir disnaker",
      "izin disnaker penyalur petir pabrik",
      "perpanjangan riksa uji penangkal petir",
    ],
    excerpt:
      "Gedung bertingkat, pabrik, rumah sakit, dan fasilitas publik wajib memiliki pengesahan kelayakan K3 penyalur petir. Simak persyaratan dan tahapan pengurusan Uji Riksa Disnaker.",
    publishedAt: "2026-12-12",
    readTime: "5 menit baca",
    coverImage: "/images/edu-uji-riksa-disnaker.webp",
    coverAlt: "Inspeksi K3 tiang penyalur petir di atap pabrik industri untuk kelengkapan Uji Riksa Disnaker",
    sections: [
      {
        heading: "Mengapa Bangunan Komersial & Industri Memerlukan Uji Riksa Disnaker",
        paragraphs: [
          "Sesuai peraturan keselamatan dan kesehatan kerja (K3) di Indonesia, instalasi penyalur petir pada tempat kerja seperti pabrik, gudang industri, gedung perkantoran, hotel, dan rumah sakit harus diperiksa dan diuji kelayakannya secara berkala.",
          "Dokumen hasil Uji Riksa Disnaker menjadi bukti kepatuhan hukum perusahaan saat audit keselamatan kerja maupun inspeksi operasional."
        ],
      },
      {
        heading: "Tahapan & Kelengkapan yang Diperiksa",
        paragraphs: [
          "Sebelum pengesahan diterbitkan, ada beberapa aspek teknis dan administratif yang dipastikan memenuhi syarat:"
        ],
        bullets: [
          "Pemeriksaan Fisik Instalasi: Pengecekan kondisi head terminal di puncak bangunan, kekokohan tiang/tower dan kawat seling, serta keutuhan kabel penghantar hingga ke tanah.",
          "Pengukuran Nilai Tahanan Grounding: Nilai resistansi pembumian diukur menggunakan Earth Tester dan harus memenuhi batas aman standar SNI.",
          "Kelengkapan Data Bangunan & Gambar Jalur: Data spesifikasi perangkat, denah penempatan tiang, serta jalur kabel konduktor menuju bak kontrol.",
          "Perbaikan Awal Sebelum Riksa: Jika ditemukan koneksi berkarat atau nilai Ohm melebihi ambang aman, perbaikan dilakukan terlebih dahulu sebelum pengujian resmi."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah DK TEKNIK bisa membantu pengurusan Uji Riksa Disnaker sekaligus perbaikan instalasi lama?",
        a: "Bisa. Tim kami dapat mengecek kondisi penangkal petir yang sudah ada, memperbaiki nilai grounding bila perlu, lalu mendampingi proses sertifikasi hingga terbit.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nPerusahaan kami ingin berkonsultasi mengenai persyaratan dan pengurusan Sertifikasi / Uji Riksa Disnaker untuk instalasi penangkal petir. Terima kasih.",
  },
  {
    slug: "perbedaan-cctv-ip-camera-vs-analog-hd",
    city: "Seluruh Indonesia",
    province: "Panduan CCTV & Keamanan",
    regionGroup: "panduan",
    regionLabel: "Panduan Teknis",
    subAreas: ["IP Camera", "Analog HD", "Hikvision & Dahua", "Ezviz & HiLook"],
    lat: -6.91267,
    lng: 109.54204,
    title: "Perbedaan CCTV IP Camera vs Analog HD untuk Rumah, Toko & Pabrik",
    metaTitle: "Perbedaan CCTV IP Camera vs Analog HD untuk Bangunan",
    metaDescription:
      "Bandingkan ketajaman gambar, instalasi kabel UTP vs coaxial, kapasitas NVR/DVR, dan pantauan HP antara CCTV IP Camera dan Analog HD.",
    keywords: [
      "perbedaan ip camera dan analog cctv",
      "bagus mana cctv ip camera atau analog",
      "jasa pasang cctv ip camera",
      "paket cctv hikvision dahua hilook",
    ],
    excerpt:
      "Bingung memilih sistem CCTV Analog HD atau IP Camera? Pelajari perbedaan kualitas gambar, jenis kabel, fleksibilitas jaringan, dan kecocokannya untuk rumah hingga pabrik.",
    publishedAt: "2026-12-12",
    readTime: "5 menit baca",
    coverImage: "/images/edu-ip-vs-analog-cctv.webp",
    coverAlt: "Perbandingan unit kamera CCTV IP Camera dengan kabel UTP dan kamera Analog HD dengan kabel coaxial",
    sections: [
      {
        heading: "Perbandingan Teknis CCTV Analog HD dan IP Camera",
        paragraphs: [
          "Kedua teknologi kamera pengawas ini sama-sama dapat dipantau secara online melalui HP maupun PC, memakai merk tepercaya seperti Hikvision, Dahua, maupun HiLook. Perbedaan utamanya terletak pada cara pemrosesan gambar dan infrastruktur kabelnya."
        ],
        bullets: [
          "Sistem Analog HD (DVR + Kabel Coaxial RG59/RG6): Harga perangkat lebih hemat, instalasi sederhana, dan sudah sangat memadai untuk rumah tinggal, toko, serta ruko skala kecil hingga menengah.",
          "Sistem IP Camera (NVR + Kabel UTP/LAN & PoE): Mengirimkan data video digital melalui jaringan LAN dengan detail gambar lebih tajam, mudah di-zoom tanpa pecah, serta lebih fleksibel untuk area pabrik, gudang luas, atau gedung bertingkat.",
          "Smart CCTV Wireless (Ezviz / Smart Camera): Menggunakan koneksi Wi-Fi sehingga cocok untuk ruangan yang sulit ditarik jalur kabel fisik."
        ],
      },
      {
        heading: "Cara Memilih yang Paling Sesuai Anggaran & Lokasi",
        paragraphs: [
          "Untuk kebutuhan 2 hingga 8 titik di rumah atau ruko, Analog HD sudah memberikan hasil jernih dengan biaya efisien. Sementara untuk kawasan pabrik atau kantor dengan jarak tarikan kabel antar-gedung, IP Camera jauh lebih rapi karena dapat memanfaatkan jaringan switch PoE."
        ],
      },
    ],
    localFaq: [
      {
        q: "Apakah merk Hikvision, Dahua, Ezviz, dan HiLook semuanya bisa dipantau dari satu aplikasi HP?",
        a: "Ya. Tim DK TEKNIK menuntaskan instalasi fisik sekaligus setting aplikasi resmi di HP dan PC Anda agar seluruh titik kamera mudah dipantau dari jarak jauh.",
      },
    ],
    whatsappText:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pilihan pemasangan CCTV Analog HD, IP Camera, atau Smart CCTV untuk lokasi kami. Terima kasih.",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 4): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  const others = BLOG_POSTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  // Prioritize same region group first for strong regional SEO internal linking
  const sameRegion = others.filter((p) => p.regionGroup === current.regionGroup);
  const differentRegion = others.filter((p) => p.regionGroup !== current.regionGroup);
  return [...sameRegion, ...differentRegion].slice(0, limit);
}

export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
