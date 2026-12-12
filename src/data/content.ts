export const SITE_INFO = {
  brandName: "DK TEKNIK",
  tagline: "Spesialis Penangkal Petir dan Instalasi CCTV",
  foundedYear: 2015,
  whatsappRaw: "085222988400",
  whatsappDisplay: "0852-2298-8400",
  whatsappIntl: "628522988400",
  email: "support@dkteknikid.com",
  instagramUrl: "https://www.instagram.com/dk_teknik_penangkal_petir_cctv/",
  instagramHandle: "@dk_teknik_penangkal_petir_cctv",
  facebookUrl: "https://www.facebook.com/dediparabolaa",
  facebookHandle: "facebook.com/dediparabolaa",
  address: "Jalan Raya Ahmad Yani, Comal, Pemalang",
  mapLat: -6.91267,
  mapLng: 109.54204,
  mapsUrl: "https://maps.app.goo.gl/WyjaYaLtQ5A5ZRPu8?g_st=aw",
  mapsEmbedUrl: "https://maps.google.com/maps?q=-6.91267,109.54204&z=16&output=embed",
  coverage: "Seluruh Indonesia",
  operatingHours: "Melayani Seluruh Indonesia",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Penangkal Petir", href: "/#sistem-petir" },
  { label: "Keunggulan", href: "/#standar-uji" },
  { label: "Cara Kerja", href: "/#alur-kerja" },
  { label: "Portofolio", href: "/#dokumentasi" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
] as const;

export interface ServiceDivision {
  id: "petir" | "cctv";
  tabLabel: string;
  code: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  items: {
    name: string;
    detail: string;
  }[];
  ctaText: string;
  whatsappPreset: string;
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "petir",
    tabLabel: "Penangkal Petir & Grounding",
    code: "DIVISI 01",
    title: "Proteksi Petir Eksternal, Sistem Grounding & Uji Riksa Disnaker",
    summary:
      "Perancangan dan pemasangan proteksi sambaran petir standar SNI untuk rumah tinggal, ruko, gedung bertingkat, gudang, hingga pabrik di seluruh Indonesia, dilengkapi pengukuran tahanan tanah terukur.",
    image: "/images/kurn-r150.webp",
    imageAlt: "Unit head terminal penangkal petir elektrostatis KURN R.150 asli di lokasi pemasangan",
    imageCaption: "Pemasangan head terminal KURN R.150 asli bersama boks resmi di ketinggian proyek.",
    items: [
      {
        name: "Penangkal Petir Konvensional (Splitzen)",
        detail: "Tombak tembaga murni untuk rumah tinggal, ruko, dan bangunan bertingkat rendah.",
      },
      {
        name: "Penangkal Petir Elektrostatis (Radius)",
        detail: "Proteksi radius luas menggunakan Kurn, Viking, Thomas, dan Flash Vectron untuk gedung dan kawasan industri.",
      },
      {
        name: "Pembuatan & Perbaikan Sistem Grounding",
        detail: "Pengeboran dan penanaman batang tembaga (copper rod) serta kabel BC agar arus petir tersalur aman ke bumi.",
      },
      {
        name: "Pengukuran Nilai Tahanan Tanah (Earth Tester)",
        detail: "Pengujian resistansi pembumian memakai alat ukur standar Digital Earth Tester dengan angka terbaca transparan.",
      },
      {
        name: "Maintenance, Pengecekan & Perbaikan",
        detail: "Inspeksi berkala head terminal, sambungan kabel konduktor, bak kontrol, dan pemulihan nilai Ohm grounding.",
      },
      {
        name: "Bongkar Pasang Tiang / Tower Penangkal Petir",
        detail: "Pemasangan pipa galvanis, tiang monopole, hingga kawat seling penguat sesuai elevasi atap bangunan.",
      },
      {
        name: "Pengurusan Sertifikasi / Uji Riksa Disnaker",
        detail: "Pendampingan dokumen kelayakan operasi K3 instalasi penyalur petir sesuai regulasi Dinas Tenaga Kerja.",
      },
    ],
    ctaText: "Konsultasi Penangkal Petir via WhatsApp",
    whatsappPreset:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan / perbaikan penangkal petir dan sistem grounding. Mohon informasi estimasi serta jadwal survei lokasi. Terima kasih.",
  },
  {
    id: "cctv",
    tabLabel: "Instalasi CCTV & Keamanan",
    code: "DIVISI 02",
    title: "Sistem Pemantauan CCTV Resolusi Tinggi, Access Door & Alarm",
    summary:
      "Pemasangan jalur kabel rapi tanpa merusak estetika ruangan, sudut pandang kamera terukur tanpa blind spot, serta konfigurasi pantauan langsung dari HP maupun PC secara real-time.",
    image: "/images/cctv-indoor.webp",
    imageAlt: "Teknisi DK TEKNIK memasang kamera CCTV indoor rapi pada plafon ruang komersial",
    imageCaption: "Instalasi kamera CCTV indoor dengan jalur kabel tersembunyi di plafon area komersial.",
    items: [
      {
        name: "Pemasangan Paket CCTV Baru (2, 4, 8, 16 Channel)",
        detail: "Konfigurasi lengkap DVR/NVR, hard disk penyimpanan rekaman, power supply, hingga penarikan kabel terproteksi.",
      },
      {
        name: "CCTV Indoor & Outdoor (Analog / IP Camera)",
        detail: "Kamera tahan cuaca untuk perimeter luar bangunan dan kamera dome/turret tajam untuk ruangan dalam.",
      },
      {
        name: "CCTV Wireless / Smart Camera",
        detail: "Instalasi cepat untuk kebutuhan praktis rumah atau toko dengan notifikasi gerak langsung ke ponsel.",
      },
      {
        name: "Setting Pantauan Online via HP & PC",
        detail: "Konfigurasi aplikasi resmi Hikvision, Dahua, Ezviz, atau HiLook agar lokasi dapat dipantau kapan saja dari jarak jauh.",
      },
      {
        name: "Perbaikan, Maintenance & Bongkar Pasang CCTV",
        detail: "Penanganan kamera buram, no signal, penggantian konektor/adaptor, serta relokasi perangkat ke bangunan baru.",
      },
      {
        name: "Access Door, Mesin Absensi & Sistem Alarm",
        detail: "Integrasi kontrol akses pintu kantor/gudang, absensi karyawan, dan sistem peringatan keamanan tambahan.",
      },
    ],
    ctaText: "Konsultasi Paket CCTV via WhatsApp",
    whatsappPreset:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan / perbaikan sistem CCTV untuk lokasi kami. Mohon rekomendasi paket dan estimasi biayanya. Terima kasih.",
  },
];

export const LIGHTNING_COMPARISON = [
  {
    id: "konvensional",
    badge: "PROTEKSI LANGSUNG BANGUNAN KECIL - MENENGAH",
    name: "Penangkal Petir Konvensional (Splitzen)",
    image: "/images/splitzen-roof.webp",
    imageAlt: "Dua tombak penangkal petir splitzen terpasang kokoh pada bubungan atap bangunan",
    idealFor: "Rumah tinggal, ruko, musala, kantor skala kecil, dan bangunan 1 hingga 3 lantai.",
    mechanism:
      "Menggunakan ujung tombak tembaga (splitzen) pada titik tertinggi atap yang bekerja pasif menerima sambaran dan menyalurkannya melalui kabel BC ke sistem pembumian.",
    specs: [
      "Splitzen tembaga murni dengan isolator dudukan",
      "Kabel penghantar Bare Copper (BC) sesuai spesifikasi bangunan",
      "Pipa pelindung konduktor dan klem penambat rapi",
      "Sistem grounding terukur menggunakan Earth Tester",
      "Biaya pemasangan lebih ekonomis dengan perawatan mudah",
    ],
    whatsappMessage:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi dan meminta estimasi pemasangan Penangkal Petir Konvensional (Splitzen) untuk bangunan kami. Terima kasih.",
  },
  {
    id: "elektrostatis",
    badge: "PROTEKSI RADIUS LUAS GEDUNG & INDUSTRI",
    name: "Penangkal Petir Elektrostatis (Radius / ESE)",
    image: "/images/electrostatic-mast.webp",
    imageAlt: "Tiang penangkal petir elektrostatis dengan kawat seling berdiri di atas atap gedung",
    idealFor: "Gedung bertingkat, pabrik, gudang logistik, rumah sakit, sekolah, SPBU, dan kawasan terbuka.",
    mechanism:
      "Menggunakan head terminal aktif (Kurn, Viking, Thomas, Flash Vectron) yang melepaskan ion ke udara untuk memandu sambaran petir dalam cakupan radius perlindungan yang jauh lebih luas.",
    specs: [
      "Pilihan merk resmi: Kurn, Viking, Thomas, Flash Vectron",
      "Cakupan perlindungan radius luas untuk satu kawasan bangunan",
      "Tiang penyangga galvanis / tower dilengkapi kawat seling kuat",
      "Bak kontrol grounding & pengukuran Earth Tester sesuai standar SNI",
      "Dapat dilengkapi pengurusan Sertifikasi / Uji Riksa Disnaker",
    ],
    whatsappMessage:
      "Selamat pagi/siang/malam Tim DK TEKNIK,\n\nSaya ingin berkonsultasi mengenai pemasangan Penangkal Petir Elektrostatis (Radius) beserta pengurusan Uji Riksa Disnaker. Terima kasih.",
  },
] as const;

export const QUALITY_ADVANTAGES = [
  {
    code: "01",
    title: "Teknisi Berpengalaman & Profesional",
    desc: "Ditangani langsung tim teknisi lapangan yang aktif mengerjakan instalasi penangkal petir, grounding, dan CCTV sejak 2015.",
  },
  {
    code: "02",
    title: "Bergaransi Pekerjaan & Produk",
    desc: "Setiap instalasi disertai jaminan kualitas pekerjaan dan keaslian perangkat yang dipasang.",
  },
  {
    code: "03",
    title: "Survei Lokasi & Konsultasi Teknis",
    desc: "Tim kami meninjau kondisi atap, jalur kabel, titik pengeboran tanah, dan sudut kamera untuk memberikan rekomendasi sistem paling tepat.",
  },
  {
    code: "04",
    title: "Material Standar SNI & Produk Original",
    desc: "Menggunakan konduktor tembaga, head terminal, dan kamera dari merk resmi berstandar SNI tanpa komponen tiruan.",
  },
  {
    code: "05",
    title: "Pengukuran Grounding dengan Earth Tester",
    desc: "Nilai resistansi tanah dibuktikan langsung di lokasi memakai Digital Earth Tester, bukan sekadar perkiraan.",
  },
  {
    code: "06",
    title: "Harga Transparan & Terjangkau",
    desc: "Rincian material, panjang kabel, dan biaya kerja disepakati sejak awal tanpa biaya tersembunyi.",
  },
  {
    code: "07",
    title: "Pengerjaan Cepat, Aman & Rapi",
    desc: "Penarikan kabel teratur, dudukan tiang kokoh, dan area kerja dibersihkan kembali setelah selesai instalasi.",
  },
  {
    code: "08",
    title: "Jangkauan Proyek Seluruh Indonesia",
    desc: "Melayani survei, pemasangan baru, hingga perawatan berkala untuk proyek rumah, gedung, dan pabrik di berbagai kota Indonesia.",
  },
] as const;

export const WORK_PROCESS_STEPS = [
  {
    step: "01",
    title: "Konsultasi Kebutuhan",
    detail:
      "Sampaikan jenis bangunan, luas area, atau jumlah titik CCTV yang dibutuhkan. Tim kami siap memberikan rekomendasi sistem yang paling sesuai.",
  },
  {
    step: "02",
    title: "Survei Lokasi",
    detail:
      "Teknisi meninjau titik tertinggi atap, kondisi tanah untuk grounding, jalur kabel konduktor, hingga sudut pantauan kamera CCTV langsung di lapangan.",
  },
  {
    step: "03",
    title: "Desain Jalur & Penawaran Transparan",
    detail:
      "Anda menerima rincian spesifikasi merk original (SNI), panjang material, estimasi waktu pengerjaan, dan penawaran biaya yang jelas sebelum kerja dimulai.",
  },
  {
    step: "04",
    title: "Instalasi Rapi & Standar Keamanan",
    detail:
      "Pemasangan tiang, head terminal, pengeboran copper rod grounding, serta instalasi kamera CCTV dikerjakan secara rapi, cepat, dan aman.",
  },
  {
    step: "05",
    title: "Uji Earth Tester, Setting Online & Garansi",
    detail:
      "Kami mengukur nilai tahanan tanah dengan Earth Tester di hadapan Anda, menguji pantauan CCTV di HP/PC, menyerahkan garansi, serta membantu Uji Riksa Disnaker bila diperlukan.",
  },
] as const;

export const BRAND_PARTNERS = {
  lightning: [
    { name: "KURN", note: "Elektrostatis Radius (R.85 / R.150)" },
    { name: "VIKING", note: "Head Terminal Elektrostatis" },
    { name: "THOMAS", note: "Proteksi Petir Radius Aktif" },
    { name: "FLASH VECTRON", note: "Early Streamer Emission" },
    { name: "SPLITZEN TEMBAGA", note: "Sistem Konvensional SNI" },
  ],
  cctv: [
    { name: "HIKVISION", note: "Analog HD & IP Camera" },
    { name: "DAHUA", note: "CCTV Komersial & Industri" },
    { name: "EZVIZ", note: "Smart & Wireless Camera" },
    { name: "HILOOK", note: "Paket CCTV Ekonomis Andal" },
    { name: "SMART CCTV", note: "Pantauan Online HP & PC" },
  ],
} as const;

export interface IndustrySector {
  id: "pabrik" | "kantor" | "rs" | "hotel" | "peternakan" | "sekolah" | "hunian" | "spbu";
  title: string;
  desc: string;
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: "pabrik",
    title: "Pabrik & Industri",
    desc: "Manufaktur, asphalt plant, stone crusher, dan gudang logistik.",
  },
  {
    id: "kantor",
    title: "Gedung Perkantoran",
    desc: "Kantor komersial, instansi pemerintahan, dan ruko bertingkat.",
  },
  {
    id: "rs",
    title: "Rumah Sakit & Klinik",
    desc: "RS pemerintah, swasta, puskesmas, dan fasilitas laboratorium.",
  },
  {
    id: "hotel",
    title: "Hotel & Rekreasi",
    desc: "Akomodasi wisata, kolam renang publik, dan gedung serbaguna.",
  },
  {
    id: "peternakan",
    title: "Peternakan & Agribisnis",
    desc: "Kandang modern skala besar, silo pakan, dan gudang hasil bumi.",
  },
  {
    id: "sekolah",
    title: "Sekolah & Kampus",
    desc: "Gedung pendidikan, ruang server sekolah, dan asrama.",
  },
  {
    id: "hunian",
    title: "Hunian & Tempat Ibadah",
    desc: "Rumah tinggal, kawasan perumahan, dan masjid atau musala.",
  },
  {
    id: "spbu",
    title: "SPBU & Area Terbuka",
    desc: "Stasiun pengisian bahan bakar, menara pantau, dan lapangan.",
  },
];

export interface ClientProject {
  id: string;
  clientName: string;
  sector: string;
  src: string;
  caption: string;
  objectPosition?: string;
}

export const CLIENT_PORTFOLIO: ClientProject[] = [
  {
    id: "pt-saka-pilar-utama",
    clientName: "PT Saka Pilar Utama",
    sector: "Asphalt Mixing Plant",
    src: "/images/client-saka-pilar.webp",
    caption: "Pemasangan sistem penangkal petir di struktur menara Asphalt Mixing Plant PT Saka Pilar Utama.",
    objectPosition: "center 20%",
  },
  {
    id: "pt-elisabeth",
    clientName: "PT Elisabeth",
    sector: "Gedung & Fasilitas Usaha",
    src: "/images/client-elisabeth.webp",
    caption: "Instalasi tiang penangkal petir elektrostatis dengan kawat seling penguat di area atap PT Elisabeth.",
    objectPosition: "center 25%",
  },
  {
    id: "pt-leea-footwear",
    clientName: "PT Leea Footwear Indonesia",
    sector: "Pabrik & Kawasan Industri",
    src: "/images/client-leea-footwear.webp",
    caption: "Pemasangan tiang penyalur petir radius tinggi di menara pabrik PT Leea Footwear Indonesia.",
    objectPosition: "center 18%",
  },
  {
    id: "peternakan-ketanggungan-brebes",
    clientName: "Peternakan Ayam Ketanggungan, Brebes",
    sector: "Agribisnis & Peternakan",
    src: "/images/client-ketanggungan.webp",
    caption: "Instalasi menara penangkal petir untuk proteksi kandang dan peralatan kelistrikan peternakan di Ketanggungan, Brebes.",
    objectPosition: "center 40%",
  },
  {
    id: "pemecah-batu-plant",
    clientName: "Pemecah Batu Plant",
    sector: "Stone Crusher & Silo Plant",
    src: "/images/client-pemecah-batu.webp",
    caption: "Pemasangan sistem proteksi petir di atas menara silo dan unit pemecah batu plant.",
    objectPosition: "center 30%",
  },
  {
    id: "kolam-renang-banyubiru",
    clientName: "Kolam Renang Banyubiru, Pekalongan",
    sector: "Fasilitas Rekreasi & Publik",
    src: "/images/client-banyubiru.webp",
    caption: "Pemasangan tiang penangkal petir untuk keamanan area terbuka Kolam Renang Banyubiru, Pekalongan.",
    objectPosition: "center 25%",
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: "petir" | "grounding" | "cctv";
  categoryLabel: string;
  caption: string;
  span?: "tall" | "wide" | "normal";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "kurn-r150",
    src: "/images/kurn-r150.webp",
    title: "Head Terminal KURN R.150 Original",
    category: "petir",
    categoryLabel: "Penangkal Petir",
    caption: "Unit elektrostatis KURN R.150 beserta kemasan resmi sebelum pemasangan di elevasi atas.",
    span: "tall",
  },
  {
    id: "earth-tester-068",
    src: "/images/earth-tester-068.webp",
    title: "Hasil Uji Earth Tester 0.68 Ohm",
    category: "grounding",
    categoryLabel: "Grounding & Uji",
    caption: "Pengukuran resistansi grounding pada panel busbar tembaga mencapai 0.68 Ohm, jauh di bawah ambang aman SNI.",
    span: "normal",
  },
  {
    id: "splitzen-install",
    src: "/images/splitzen-install.webp",
    title: "Instalasi Splitzen di Bubungan Atap",
    category: "petir",
    categoryLabel: "Penangkal Petir",
    caption: "Pemasangan dua titik tombak splitzen konvensional pada struktur atap rumah/bangunan.",
    span: "wide",
  },
  {
    id: "cctv-indoor",
    src: "/images/cctv-indoor.webp",
    title: "Instalasi CCTV Indoor Area Komersial",
    category: "cctv",
    categoryLabel: "CCTV",
    caption: "Pemasangan kamera CCTV indoor dengan jalur kabel tersembunyi agar interior tetap bersih dan rapi.",
    span: "normal",
  },
  {
    id: "electrostatic-mast",
    src: "/images/electrostatic-mast.webp",
    title: "Tiang Penangkal Petir & Kawat Seling",
    category: "petir",
    categoryLabel: "Penangkal Petir",
    caption: "Pemasangan tiang penyangga penangkal petir elektrostatis lengkap dengan tarikan kawat seling penguat.",
    span: "normal",
  },
  {
    id: "grounding-rod",
    src: "/images/grounding-rod.webp",
    title: "Penanaman Copper Rod & Kabel BC",
    category: "grounding",
    categoryLabel: "Grounding & Uji",
    caption: "Pemasangan batang pembumian tembaga dengan sambungan kopling presisi ke dalam lubang grounding.",
    span: "tall",
  },
  {
    id: "cctv-outdoor",
    src: "/images/cctv-outdoor.webp",
    title: "Pemasangan CCTV Outdoor & Junction Box",
    category: "cctv",
    categoryLabel: "CCTV",
    caption: "Instalasi kamera bullet outdoor lengkap dengan kotak pelindung sambungan agar tahan hujan dan panas.",
    span: "normal",
  },
  {
    id: "steel-mast",
    src: "/images/steel-mast.webp",
    title: "Proteksi Petir Rangka Baja Proyek",
    category: "petir",
    categoryLabel: "Penangkal Petir",
    caption: "Pemasangan tiang penangkal petir melampaui puncak rangka atap baja pada proyek bangunan komersial.",
    span: "normal",
  },
  {
    id: "earth-tester-160",
    src: "/images/earth-tester-160.webp",
    title: "Uji Tahanan Tanah Lapangan 1.60 Ohm",
    category: "grounding",
    categoryLabel: "Grounding & Uji",
    caption: "Pengukuran langsung menggunakan DUOYI DY4100 Digital Earth Tester menunjukkan nilai 1.60 Ohm.",
    span: "normal",
  },
];

export const TECHNICAL_FAQS = [
  {
    question: "Apa perbedaan penangkal petir konvensional (Splitzen) dan elektrostatis (Radius)?",
    answer:
      "Penangkal petir konvensional memakai batang tembaga (splitzen) dengan cakupan terbatas, sehingga cocok untuk rumah tinggal atau ruko. Penangkal petir elektrostatis (seperti Kurn, Viking, Thomas, dan Flash Vectron) memancarkan ion secara aktif untuk melindungi radius jauh lebih luas, sehingga ideal untuk gedung bertingkat, gudang, pabrik, dan area terbuka.",
  },
  {
    question: "Berapa nilai tahanan grounding yang aman dan bagaimana cara membuktikannya?",
    answer:
      "Standar keamanan instalasi penangkal petir (SNI) mensyaratkan nilai resistansi tanah di bawah 5 Ohm, dan makin kecil nilainya (di bawah 2 Ohm atau mendekati 1 Ohm) penyaluran arus petir makin aman. Setiap pekerjaan DK TEKNIK selalu diukur langsung di lokasi memakai alat Digital Earth Tester sehingga angkanya dapat Anda saksikan sendiri.",
  },
  {
    question: "Apakah DK TEKNIK bisa membantu pengurusan sertifikasi Uji Riksa Disnaker?",
    answer:
      "Ya. Kami melayani pengurusan sertifikasi dan Uji Riksa kelayakan instalasi penyalur petir dari Dinas Tenaga Kerja (Disnaker) untuk kebutuhan kepatuhan K3 pabrik, gedung perkantoran, sekolah, maupun fasilitas publik.",
  },
  {
    question: "Apakah CCTV yang dipasang bisa dipantau dari HP walaupun saya sedang di luar kota?",
    answer:
      "Bisa. Setiap pemasangan paket CCTV (2, 4, 8, atau 16 channel) maupun Smart CCTV Wireless sudah termasuk konfigurasi pantauan online via aplikasi HP dan PC selama lokasi memiliki koneksi internet.",
  },
  {
    question: "Kantor DK TEKNIK di Comal, Pemalang. Apakah melayani proyek di luar kota?",
    answer:
      "Ya, kami melayani pemasangan, perawatan, dan perbaikan penangkal petir maupun CCTV ke seluruh wilayah Indonesia. Konsultasikan lokasi proyek Anda melalui tombol WhatsApp kami untuk penjadwalan survei.",
  },
  {
    question: "Apakah DK TEKNIK melayani perawatan berkala dan perbaikan instalasi lama?",
    answer:
      "Ya. Kami melayani pengecekan rutin, pengukuran ulang nilai tahanan grounding memakai Earth Tester, bongkar pasang tiang penangkal petir, serta perbaikan dan relokasi perangkat CCTV.",
  },
] as const;
