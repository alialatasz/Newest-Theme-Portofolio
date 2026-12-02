export type Lang = "Id" | "Eng";
export type ThemeId = "yellow" | "cyber" | "matrix" | "coral";
export type ProjectId = "asmara" | "sharendrop" | "virtualtour";
export type ProjectFilter = "all" | ProjectId;

export interface ChatMessage {
  id: number;
  sender: "assistant" | "user";
  text: string;
  time: string;
}

export interface TerminalLog {
  type: "sys" | "user" | "out" | "err";
  text: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyDetail {
  id: ProjectId;
  title: string;
  subtitle: string;
  category: string;
  statusBadge: string;
  role: string;
  context: string;
  stack: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
  benchmarkNote: string;
  problem: string;
  solution: string;
  architecture: string;
  demoCta: string;
  liveUrl?: string;
  repoUrl?: string;
  screenshots?: ProjectScreenshot[];
}

export interface ThemeTokens {
  bg: string;
  text: string;
  card: string;
  pop: string;
  border: string;
  label: string;
}

export const HERO_PORTRAIT_FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='768' height='1024' viewBox='0 0 768 1024'%3E%3Crect width='768' height='1024' fill='%23121212'/%3E%3Ctext x='50%25' y='48%25' text-anchor='middle' fill='%23FDE047' font-family='monospace' font-size='52' font-weight='bold'%3EALI ALATAS%3C/text%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' fill='%23FFFFFF' font-family='monospace' font-size='24'%3EUNNES COMP ENG // 2024%3C/text%3E%3C/svg%3E";

export const themeConfig: Record<ThemeId, ThemeTokens> = {
  yellow: { bg: "#fcfaf7", text: "#121212", card: "#ffffff", pop: "#fde047", border: "#121212", label: "Yellow Pop" },
  cyber: { bg: "#0a0a0a", text: "#f5f5f5", card: "#141414", pop: "#ffffff", border: "#f5f5f5", label: "Cyber Dark" },
  matrix: { bg: "#090e0b", text: "#86efac", card: "#101c15", pop: "#86efac", border: "#86efac", label: "Matrix Lime" },
  coral: { bg: "#fffdf9", text: "#121212", card: "#ffffff", pop: "#fb7185", border: "#121212", label: "Retro Coral" },
};

export interface EstimatorOption {
  id: string;
  label: string;
  baseMinIdr: number;
  baseMaxIdr: number;
  baseMinUsd: number;
  baseMaxUsd: number;
  duration: string;
  deliverables: string[];
}

export interface EstimatorAddon {
  id: string;
  label: string;
  addIdr: number;
  addUsd: number;
}

export const estimatorData: Record<
  Lang,
  {
    disciplines: EstimatorOption[];
    timelines: { id: string; label: string; multiplier: number; badge: string }[];
    addons: EstimatorAddon[];
  }
> = {
  Id: {
    disciplines: [
      {
        id: "web",
        label: "Aplikasi Web Full-Stack (Next.js)",
        baseMinIdr: 2500000,
        baseMaxIdr: 6000000,
        baseMinUsd: 180,
        baseMaxUsd: 420,
        duration: "2 - 4 Minggu",
        deliverables: [
          "Arsitektur Next.js App Router + TypeScript",
          "UI Responsif Mobile & Desktop",
          "Integrasi REST API & Database PostgreSQL",
          "Deploy Produksi & Panduan Penggunaan",
        ],
      },
      {
        id: "uiux",
        label: "Sistem Desain UI/UX & Visual",
        baseMinIdr: 1500000,
        baseMaxIdr: 3500000,
        baseMinUsd: 110,
        baseMaxUsd: 260,
        duration: "1 - 2 Minggu",
        deliverables: [
          "Wireframe Alur Pengguna (User Flow)",
          "High-Fidelity Figma & Design System",
          "Prototipe Interaktif Desktop & Mobile",
          "Aset Ekspor Siap Developer",
        ],
      },
      {
        id: "systems",
        label: "Rekayasa Software C / C++ & CLI",
        baseMinIdr: 1500000,
        baseMaxIdr: 4500000,
        baseMinUsd: 110,
        baseMaxUsd: 320,
        duration: "1 - 3 Minggu",
        deliverables: [
          "Kode Modular C / C++ Terstruktur",
          "Optimasi Memori & Struktur Data",
          "Build CLI / Utilitas Desktop",
          "Dokumentasi Teknis & Uji Kasus",
        ],
      },
    ],
    timelines: [
      { id: "urgent", label: "Kilat (< 2 Minggu)", multiplier: 1.25, badge: "SPRINT PRIORITAS (+25%)" },
      { id: "standard", label: "Standar (1 Bulan)", multiplier: 1.0, badge: "JADWAL NORMAL" },
      { id: "flexible", label: "Fleksibel / Retainer", multiplier: 0.95, badge: "BERTAHAP" },
    ],
    addons: [
      { id: "design", label: "Kustom Figma Design System", addIdr: 750000, addUsd: 55 },
      { id: "auth", label: "Autentikasi RBAC & Dasbor Admin", addIdr: 1200000, addUsd: 85 },
      { id: "seo", label: "Audit SEO, Open Graph & Analytics", addIdr: 500000, addUsd: 35 },
    ],
  },
  Eng: {
    disciplines: [
      {
        id: "web",
        label: "Full-Stack Web App (Next.js)",
        baseMinIdr: 2500000,
        baseMaxIdr: 6000000,
        baseMinUsd: 180,
        baseMaxUsd: 420,
        duration: "2 - 4 Weeks",
        deliverables: [
          "Next.js App Router + TypeScript Architecture",
          "Mobile & Desktop Responsive UI",
          "REST API & PostgreSQL Database Integration",
          "Production Deployment & Handover Docs",
        ],
      },
      {
        id: "uiux",
        label: "UI/UX & Visual Design System",
        baseMinIdr: 1500000,
        baseMaxIdr: 3500000,
        baseMinUsd: 110,
        baseMaxUsd: 260,
        duration: "1 - 2 Weeks",
        deliverables: [
          "User Flow & Information Architecture",
          "High-Fidelity Figma & Design Tokens",
          "Interactive Desktop & Mobile Prototype",
          "Developer-Ready Export Package",
        ],
      },
      {
        id: "systems",
        label: "C / C++ Software & Systems",
        baseMinIdr: 1500000,
        baseMaxIdr: 4500000,
        baseMinUsd: 110,
        baseMaxUsd: 320,
        duration: "1 - 3 Weeks",
        deliverables: [
          "Clean Modular C / C++ Implementation",
          "Memory & Algorithm Optimization",
          "Compiled CLI / Desktop Executable",
          "Technical Docs & Verification Cases",
        ],
      },
    ],
    timelines: [
      { id: "urgent", label: "Urgent (< 2 Weeks)", multiplier: 1.25, badge: "PRIORITY SPRINT (+25%)" },
      { id: "standard", label: "Standard (1 Month)", multiplier: 1.0, badge: "STANDARD PACE" },
      { id: "flexible", label: "Flexible / Retainer", multiplier: 0.95, badge: "MILESTONE-BASED" },
    ],
    addons: [
      { id: "design", label: "Custom Figma Design System", addIdr: 750000, addUsd: 55 },
      { id: "auth", label: "RBAC Auth & Admin Dashboard", addIdr: 1200000, addUsd: 85 },
      { id: "seo", label: "Technical SEO, OG & Analytics", addIdr: 500000, addUsd: 35 },
    ],
  },
};

export const content = {
  Id: {
    ticker: [
      "ALI ALATAS // TEKNIK KOMPUTER UNNES 2024",
      "TERBUKA UNTUK FREELANCE & MAGANG TEKNOLOGI",
      "SOFTWARE ENGINEER & CREATIVE UI/UX DESIGNER",
      "3 PROYEK UNGGULAN + REKAM JEJAK TERVERIFIKASI",
      "C / C++ / REACT / NEXT.JS / WEBRTC / THREE.JS",
    ],
    nav: {
      askAi: "TANYA ASISTEN",
      cvBtn: "RESUME / CV",
      menu: "MENU",
      close: "TUTUP",
      dir: "DIREKTORI // NAVIGASI CEPAT",
      themeHint: "Ganti Palet Warna",
      links: [
        { label: "01. TENTANG", href: "#about" },
        { label: "02. TERMINAL", href: "#terminal" },
        { label: "03. LAYANAN", href: "#services" },
        { label: "04. KREDENSIAL", href: "#credentials" },
        { label: "05. PROYEK", href: "#projects" },
        { label: "06. ESTIMASI", href: "#estimator" },
        { label: "07. KONTAK", href: "#contact" },
      ],
    },
    hero: {
      tag: "[ PORTOFOLIO RESMI ALI ALATAS ]",
      titleLine1: "REKAYASA",
      titleBadge: "KOMPUTER",
      titleLine2: "& PENGEMBANG WEB",
      figTag: "DOKUMENTASI 01. ALI ALATAS",
      stamp: "UNNES 2024",
      polaroidRole: "MAHASISWA // PENGEMBANG",
      polaroidLoc: "SEMARANG, ID",
      bioTitle1: "TENTANG SAYA",
      bioDesc1:
        "Halo! Saya Ali Alatas, mahasiswa S1 Teknik Komputer di Universitas Negeri Semarang (UNNES) angkatan 2024. Saya mendedikasikan fokus saya pada persimpangan antara rekayasa perangkat lunak sistemik, performa algoritma yang tangguh, serta desain antarmuka digital yang ekspresif dan ramah pengguna.",
      bioTitle2: "FILOSOFI REKAYASA & KARYA",
      bioDesc2:
        "Mulai dari pemecahan masalah algoritma menggunakan C dan C++, pengembangan aplikasi web modern dengan React & Next.js, hingga perancangan identitas visual UI/UX grafis — saya percaya bahwa perangkat lunak yang hebat harus berkinerja tinggi, terstruktur, dan menyelesaikan masalah nyata tanpa kompromi.",
      chips: [
        "UNNES Teknik Komputer ('24 - '28)",
        "C / C++ & Algoritma Sistem",
        "React / Next.js / Tailwind CSS",
        "UI/UX & Desain Grafis",
        "Humas & Jaringan Media FMI",
      ],
      cvAction: "LIHAT RESUME ATS",
      terminalAction: "BUKA TERMINAL CLI",
    },
    terminal: {
      title: "ALI-TERMINAL // UNNES COMPUTER ENG CLI v2.0",
      badge: "BASH SIMULATOR",
      boot1: "UNNES Computer Engineering System Console [Versi 2.0.0]",
      boot2: "Ketik 'help' atau klik tombol perintah cepat di bawah untuk eksplorasi.",
      welcome:
        "Perintah tersedia: 'help', 'skills', 'projects', 'certs', 'education', 'contact', 'clear', 'sudo hire ali'.",
      placeholder: "ketik perintah disini...",
      unknown: "Perintah tidak dikenali. Ketik 'help' untuk daftar perintah.",
      granted: "[ACCESS GRANTED] Membuka WhatsApp Ali Alatas...",
      helpOut:
        "Daftar Perintah:\n- skills        : Keahlian bahasa C/C++, Web & Desain\n- projects      : Ringkasan ASMARA, ShareNDrop & Virtual Tour ID\n- certs         : Sertifikasi Dicoding & Coursera terverifikasi\n- education     : Riwayat studi UNNES & organisasi\n- contact       : Kontak resmi, Email & LinkedIn\n- clear         : Bersihkan konsol\n- sudo hire ali : Hubungi langsung via WhatsApp",
      skillsOut:
        "Bahasa    : C, C++, JavaScript, TypeScript, HTML/CSS, SQL\nFramework : React, Next.js, Tailwind CSS, Node.js, Prisma\nProtokol  : WebRTC, WebSockets, REST API, WebGL (Three.js)\nDesain    : Figma, Wireframing, Identitas Visual, Desain Grafis",
      projectsOut:
        "1. ASMARA          - Manajemen & Rekapitulasi Data (Next.js / PostgreSQL)\n2. ShareNDrop      - Transfer File P2P Lokal Cepat (WebRTC / WebSockets)\n3. Virtual Tour ID - Eksplorasi Panorama 360 WebGL (Three.js / Spatial UI)",
      certsOut:
        "Sertifikasi Terverifikasi (LinkedIn Profile):\n1. Memulai Pemrograman dengan Bahasa C (Dicoding)\n2. Develop a Company Website with Wix (Coursera | Sep 2025 | ID: 515APN2UNGAR)\n3. Getting Started with Microsoft Excel (Coursera | Sep 2025 | ID: KSY5TJ28HIE5)",
      eduOut:
        "Universitas Negeri Semarang (UNNES) | Aug 2024 - Aug 2028\nProgram Studi : S1 Teknik Komputer (Computer Engineering)\nOrganisasi    : FMI UNNES - Divisi Humas, Jaringan, dan Media (2025 - Sekarang)\nSMA Al Ma'hadul Islami | MIPA (2019 - 2022) - Bendahara OSIS & Sekum EOS",
      contactOut:
        "Email    : alialatas1214@gmail.com\nWhatsApp : +62 823 2217 5894 (wa.me/6282322175894)\nLinkedIn : linkedin.com/in/ali-alatas-a782a4338",
    },
    services: {
      tag: "[ 02 // BIDANG KEAHLIAN ]",
      title: "LAYANAN & SPESIALISASI",
      badge: "FULL-STACK & DESAIN",
      col1Badge: "01 // SISTEM & KODE",
      col1Count: "5 BIDANG",
      col1Title: "PENGEMBANGAN SOFTWARE",
      col1Items: [
        { name: "01. ARSITEKTUR FRONT-END", tag: "REACT/NEXT" },
        { name: "02. BACK-END & REST API", tag: "NODE/SQL" },
        { name: "03. OPTIMASI SISTEM & SEO", tag: "PERFORMA" },
        { name: "04. APLIKASI PERANGKAT LUNAK", tag: "DESKTOP" },
        { name: "05. REKAYASA SISTEM C / C++", tag: "UTAMA" },
      ],
      col2Badge: "02 // VISUAL & PENGALAMAN",
      col2Count: "4 BIDANG",
      col2Title: "DESAIN KREATIF",
      col2Items: [
        { name: "01. DESAIN UI/UX HIGH-FIDELITY", tag: "FIGMA" },
        { name: "02. BRANDING & IDENTITAS VISUAL", tag: "BRAND" },
        { name: "03. MOTION & MIKRO-INTERAKSI", tag: "ANIMASI" },
        { name: "04. DESAIN GRAFIS & MEDIA", tag: "CETAK/WEB" },
      ],
    },
    credentials: {
      tag: "[ 03 // REKAM JEJAK TERVERIFIKASI ]",
      title: "PENDIDIKAN, SERTIFIKASI & ORGANISASI",
      badge: "DATA LINKEDIN RESMI",
      eduTitle: "PENDIDIKAN AKADEMIK",
      eduList: [
        {
          inst: "Universitas Negeri Semarang (UNNES)",
          role: "S1 Teknik Komputer (Computer Engineering)",
          period: "Agu 2024 - Agu 2028",
          detail:
            "Fokus pada pemrograman sistem C/C++, algoritma, arsitektur komputer, jaringan, dan rekayasa web modern.",
        },
        {
          inst: "SMA Al Ma'hadul Islami",
          role: "Jurusan MIPA (Matematika & Ilmu Pengetahuan Alam)",
          period: "2019 - 2022",
          detail: "Aktif sebagai pengurus inti OSIS dan English Organization of School (EOS) selama masa studi.",
        },
      ],
      certTitle: "LISENSI & SERTIFIKASI",
      certList: [
        {
          name: "Memulai Pemrograman dengan Bahasa C",
          issuer: "Dicoding Indonesia",
          meta: "Dasar C, Pointer, Memori & Kontrol Alur",
        },
        {
          name: "Develop a Company Website with Wix",
          issuer: "Coursera Project Network",
          meta: "Terbit Sep 2025 // Credential ID: 515APN2UNGAR",
        },
        {
          name: "Getting Started with Microsoft Excel",
          issuer: "Coursera Project Network",
          meta: "Terbit Sep 2025 // Credential ID: KSY5TJ28HIE5",
        },
      ],
      orgTitle: "KEPEMIMPINAN & ORGANISASI",
      orgList: [
        {
          org: "Forum Mahasiswa Islam (FMI) UNNES",
          role: "Divisi Humas, Jaringan, dan Media",
          period: "Mar 2025 - Sekarang",
        },
        {
          org: "OSIS SMA Al Ma'hadul Islami",
          role: "Bendahara Umum (2021-2022) & Divisi Acara (2019-2020)",
          period: "2 Periode",
        },
        {
          org: "EOS (English Organization of School)",
          role: "Sekretaris Umum & Divisi Acara",
          period: "2 Periode",
        },
      ],
    },
    projects: {
      tag: "[ 04 // GALERI KARYA ]",
      title: "PROYEK UNGGULAN",
      desc: "3 Proyek rekayasa Ali Alatas lengkap dengan pratinjau blueprint antarmuka & rincian deliverables. Filter kategori atau buka studi kasus.",
      filters: [
        { id: "all" as ProjectFilter, label: "SEMUA (3)" },
        { id: "asmara" as ProjectFilter, label: "SISTEM & DATA" },
        { id: "sharendrop" as ProjectFilter, label: "JARINGAN P2P" },
        { id: "virtualtour" as ProjectFilter, label: "3D WEBGL" },
      ],
      cards: [
        {
          id: "asmara" as ProjectId,
          num: "PROYEK 01",
          cat: "PLATFORM SISTEM",
          status: "INTERNAL SYSTEM",
          title: "ASMARA",
          sub: "Sistem Manajemen & Rekapitulasi Terpadu",
          role: "Peran: Full-Stack & UI/UX Architect",
          desc: "Platform terpadu untuk efisiensi rekapitulasi data, manajemen alur kerja administratif, dan analitik real-time berkinerja tinggi untuk kebutuhan operasional institusi.",
          headerBg: "#fb7185",
          subBg: "#fde047",
          stack: ["Next.js 14", "TypeScript", "Tailwind", "PostgreSQL"],
          btn: "LIHAT STUDI KASUS ->",
        },
        {
          id: "sharendrop" as ProjectId,
          num: "PROYEK 02",
          cat: "JARINGAN P2P",
          status: "P2P ENGINE",
          title: "ShareNDrop",
          sub: "Transfer File Lokal Kecepatan Tinggi",
          role: "Peran: Systems & Protocol Developer",
          desc: "Aplikasi pengiriman file multi-platform peer-to-peer tanpa batasan ukuran file, memanfaatkan protokol WebRTC & WebSockets untuk transfer data lokal tanpa perantara cloud.",
          headerBg: "#38bdf8",
          subBg: "#86efac",
          stack: ["WebRTC", "WebSockets", "React", "Node.js"],
          btn: "LIHAT STUDI KASUS ->",
        },
        {
          id: "virtualtour" as ProjectId,
          num: "PROYEK 03",
          cat: "3D IMERSIF",
          status: "WEBGL SHOWCASE",
          title: "Virtual Tour ID",
          sub: "Eksplorasi Virtual Interaktif 360",
          role: "Peran: 3D Front-end & Spatial UI Engineer",
          desc: "Platform tur virtual 360 derajat interaktif untuk eksplorasi kampus dan destinasi arsitektur di Indonesia, dengan rendering spasial WebGL, audio ambien, dan navigasi titik informatif.",
          headerBg: "#86efac",
          subBg: "#c084fc",
          stack: ["Three.js", "WebGL 360", "Tailwind", "Spatial UI"],
          btn: "LIHAT STUDI KASUS ->",
        },
      ],
    },
    modalUi: {
      closeBtn: "[ TUTUP / ESC ]",
      previewLabel: "PRATINJAU BLUEPRINT SISTEM // INTERACTIVE UI SPEC:",
      screenshotLabel: "PRATINJAU VISUAL ANTARMUKA:",
      stackLabel: "ARSITEKTUR TECH STACK:",
      deliverablesLabel: "OUTPUT & DELIVERABLES UTAMA:",
      problemLabel: "TANTANGAN SISTEM // PROBLEM:",
      solutionLabel: "SOLUSI REKAYASA // SOLUTION:",
      flowLabel: "ALUR DATA & PROTOKOL // DATA FLOW:",
      benchmarkPrefix: "CATATAN PENGUKURAN:",
      liveDemoBtn: "BUKA LIVE DEMO ->",
      repoBtn: "LIHAT SOURCE CODE ->",
      requestDemoBtn: "MINTA AKSES DEMO / WALKTHROUGH VIA WA ->",
      rolePrefix: "PERAN",
      contextPrefix: "KONTEKS",
    },
    calculator: {
      tag: "[ 05 // KALKULATOR LINGKUP & ESTIMASI ]",
      title: "RANCANG & HITUNG PROYEK ANDA",
      desc: "Konfigurasikan layanan, jadwal, dan fitur tambahan untuk melihat estimasi investasi awal, deliverables, serta mengirim brief via WhatsApp, Email, atau Salin Teks.",
      typeLabel: "1. PILIH KATEGORI LAYANAN",
      timelineLabel: "2. TARGET WAKTU PENGERJAAN",
      addonLabel: "3. MODUL TAMBAHAN (OPSIONAL)",
      detailsLabel: "4. DATA KLIEN & CATATAN SINGKAT",
      namePlaceholder: "Nama / Perusahaan Anda (Wajib diisi) *",
      emailPlaceholder: "Email kontak Anda (Opsional, mis. nama@perusahaan.com)",
      notesPlaceholder: "Ceritakan singkat kebutuhan atau referensi proyek Anda (maks. 300 karakter)...",
      summaryTitle: "RINGKASAN ESTIMASI & DELIVERABLES",
      estRangeLabel: "ESTIMASI INVESTASI AWAL",
      estDurationLabel: "PERKIRAAN DURASI",
      estScopeLabel: "CAKUPAN DELIVERABLES",
      estDisclaimer: "* Estimasi bersifat indikatif untuk penawaran awal; harga final disesuaikan setelah diskusi teknis.",
      errorName: "Mohon isi Nama / Perusahaan terlebih dahulu sebelum mengirim atau menyalin brief.",
      errorCooldown: "Draf baru saja diproses. Tunggu sebentar sebelum mengirim ulang.",
      btnWa: "KIRIM BRIEF VIA WHATSAPP ->",
      btnEmail: "KIRIM VIA EMAIL ->",
      btnCopy: "SALIN BRIEF PROPOSAL",
      copiedBrief: "BRIEF TERSALIN!",
    },
    cta: {
      badge: "AJUKAN KERJA SAMA",
      titleLine1: "PUNYA IDE PROYEK?",
      titleLine2: "MARI KITA BANGUN BERSAMA.",
      desc: "Tersedia untuk proyek freelance, magang teknik komputer, kolaborasi rekayasa software, dan perancangan antarmuka digital.",
      primaryBtn: "MULAI RANCANG PROYEK ->",
      secondaryBtn: "TANYA ASISTEN AI",
      btnBadge: "BOT",
    },
    footer: {
      col1: "01 // TELEPON / WHATSAPP",
      col2: "02 // EMAIL RESMI",
      col3: "03 // PROFIL TERVERIFIKASI",
      requestRepo: "MINTA AKSES DEMO / GITHUB",
      copyBtn: "SALIN",
      copiedBtn: "TERSALIN!",
      copy: "HAK CIPTA 2026 ALI ALATAS. DIBANGUN DENGAN TEMA NEO-BRUTALISM.",
    },
    resume: {
      title: "CURRICULUM VITAE // RINGKASAN ATS",
      closeBtn: "[ TUTUP / ESC ]",
      headline: "Mahasiswa S1 Teknik Komputer UNNES | Software Engineer & Creative UI/UX Designer",
      locLine: "Kota Semarang, Jawa Tengah, Indonesia | alialatas1214@gmail.com | +62 823 2217 5894",
      linkedinLine: "LinkedIn: linkedin.com/in/ali-alatas-a782a4338",
      secEdu: "PENDIDIKAN // EDUCATION",
      edu1Title: "Universitas Negeri Semarang (UNNES)",
      edu1Sub: "S1 Teknik Komputer (Computer Engineering) | Agu 2024 - Agu 2028",
      edu2Title: "SMA Al Ma'hadul Islami",
      edu2Sub: "Jurusan MIPA (Science & Mathematics) | 2019 - 2022",
      secSkills: "KEAHLIAN TEKNIS // TECHNICAL SKILLS",
      skillLines: [
        { label: "Bahasa Pemrograman:", val: "C, C++, JavaScript, TypeScript, HTML/CSS, SQL" },
        { label: "Web & Framework:", val: "React, Next.js, Node.js, Tailwind CSS, Prisma ORM" },
        { label: "Jaringan & 3D:", val: "WebRTC, WebSockets, Three.js / WebGL, Object-Oriented Programming" },
        { label: "Alat Desain:", val: "Figma, UI/UX Wireframing, Desain Grafis, Canva" },
      ],
      secCerts: "LISENSI & SERTIFIKASI // CERTIFICATIONS",
      certLines: [
        "Memulai Pemrograman dengan Bahasa C - Dicoding Indonesia",
        "Develop a Company Website with Wix - Coursera Project Network (Sep 2025, ID: 515APN2UNGAR)",
        "Getting Started with Microsoft Excel - Coursera Project Network (Sep 2025, ID: KSY5TJ28HIE5)",
      ],
      secProjects: "PROYEK PILIHAN // FEATURED PROJECTS",
      projectLines: [
        "ASMARA - Sistem Manajemen & Rekapitulasi Data Terpadu (Next.js 14, TypeScript, PostgreSQL)",
        "ShareNDrop - Aplikasi Transfer File P2P Lokal Tanpa Batas Ukuran (WebRTC, WebSockets, React)",
        "Virtual Tour ID - Platform Eksplorasi Virtual Panorama 360 Interaktif (Three.js, WebGL)",
      ],
      secOrg: "ORGANISASI & KEPEMIMPINAN // LEADERSHIP",
      orgLines: [
        { title: "Forum Mahasiswa Islam (FMI) UNNES", desc: "Divisi Humas, Jaringan, dan Media (Mar 2025 - Sekarang)" },
        { title: "OSIS SMA Al Ma'hadul Islami", desc: "Bendahara Umum & Divisi Acara (2 Periode, 2019 - 2022)" },
        { title: "EOS (English Organization of School)", desc: "Sekretaris Umum & Divisi Acara (2 Periode, 2019 - 2022)" },
      ],
      printBtn: "CETAK / SIMPAN PDF (ATS)",
      linkedinBtn: "LIHAT PROFIL LINKEDIN ->",
    },
    chat: {
      title: "ASISTEN VIRTUAL ALI v2.0",
      status: "ONLINE // RESPON INSTAN",
      welcome:
        "Halo! Saya asisten virtual Ali Alatas. Silakan tanya seputar 3 proyeknya (ASMARA, ShareNDrop, Virtual Tour ID), kuliah Teknik Komputer UNNES, sertifikasi C/Coursera, atau info kontak & estimasi proyek.",
      chips: [
        { label: "3 PROYEK", query: "Ceritakan 3 proyek unggulan Ali (ASMARA, ShareNDrop, Virtual Tour ID)" },
        { label: "LATAR BELAKANG", query: "Tentang kuliah UNNES, sertifikasi, dan organisasi Ali" },
        { label: "KEAHLIAN", query: "Apa saja tech stack dan keahlian teknis Ali?" },
        { label: "KONTAK", query: "Bagaimana cara kontak WhatsApp dan kerja sama dengan Ali?" },
      ],
      placeholder: "Ketik pertanyaan Anda...",
      send: "KIRIM ->",
      typing: "MENGETIK...",
    },
  },
  Eng: {
    ticker: [
      "ALI ALATAS // COMPUTER ENGINEERING UNNES 2024",
      "OPEN FOR FREELANCE & TECH INTERNSHIPS",
      "SOFTWARE ENGINEER & CREATIVE UI/UX DESIGNER",
      "3 FEATURED PROJECTS + VERIFIED CREDENTIALS",
      "C / C++ / REACT / NEXT.JS / WEBRTC / THREE.JS",
    ],
    nav: {
      askAi: "ASK ASSISTANT",
      cvBtn: "RESUME / CV",
      menu: "MENU",
      close: "CLOSE",
      dir: "DIRECTORY // QUICK NAVIGATION",
      themeHint: "Switch Color Palette",
      links: [
        { label: "01. ABOUT", href: "#about" },
        { label: "02. TERMINAL", href: "#terminal" },
        { label: "03. SERVICES", href: "#services" },
        { label: "04. CREDENTIALS", href: "#credentials" },
        { label: "05. PROJECTS", href: "#projects" },
        { label: "06. ESTIMATOR", href: "#estimator" },
        { label: "07. CONTACT", href: "#contact" },
      ],
    },
    hero: {
      tag: "[ OFFICIAL PORTFOLIO OF ALI ALATAS ]",
      titleLine1: "COMPUTER",
      titleBadge: "ENGINEER",
      titleLine2: "& CREATIVE DEV.",
      figTag: "FIGURE 01. ALI ALATAS",
      stamp: "UNNES 2024",
      polaroidRole: "STUDENT // DEVELOPER",
      polaroidLoc: "SEMARANG, ID",
      bioTitle1: "ABOUT ME",
      bioDesc1:
        "Hello! I am Ali Alatas, an undergraduate Computer Engineering student at Universitas Negeri Semarang (UNNES), class of 2024. I dedicate my focus to the intersection of systematic software engineering, resilient algorithmic performance, and expressive, user-friendly digital interfaces.",
      bioTitle2: "ENGINEERING PHILOSOPHY",
      bioDesc2:
        "From low-level algorithmic problem solving in C and C++, modern full-stack web applications using React & Next.js, to bold visual UI/UX design — I believe that exceptional software must be high-performance, structured, and solve real-world problems directly.",
      chips: [
        "UNNES Computer Engineering ('24 - '28)",
        "C / C++ & System Algorithms",
        "React / Next.js / Tailwind CSS",
        "UI/UX & Graphic Direction",
        "Public Relations & Media FMI UNNES",
      ],
      cvAction: "VIEW ATS RESUME",
      terminalAction: "OPEN CLI TERMINAL",
    },
    terminal: {
      title: "ALI-TERMINAL // UNNES COMPUTER ENG CLI v2.0",
      badge: "BASH SIMULATOR",
      boot1: "UNNES Computer Engineering System Console [Version 2.0.0]",
      boot2: "Type 'help' or tap a quick command chip below to inspect Ali's profile.",
      welcome:
        "Commands: 'help', 'skills', 'projects', 'certs', 'education', 'contact', 'clear', 'sudo hire ali'.",
      placeholder: "type command here...",
      unknown: "Unrecognized command. Type 'help' to see available commands.",
      granted: "[ACCESS GRANTED] Opening WhatsApp draft to Ali Alatas...",
      helpOut:
        "Available Commands:\n- skills        : Languages, web frameworks & design tools\n- projects      : Summary of ASMARA, ShareNDrop & Virtual Tour ID\n- certs         : Verified Dicoding & Coursera credentials\n- education     : UNNES academic & leadership background\n- contact       : Direct email, WhatsApp & LinkedIn\n- clear         : Clear terminal output\n- sudo hire ali : Launch direct WhatsApp collaboration link",
      skillsOut:
        "Languages  : C, C++, JavaScript, TypeScript, HTML/CSS, SQL\nFrameworks : React, Next.js, Tailwind CSS, Node.js, Prisma\nProtocols  : WebRTC, WebSockets, REST APIs, WebGL (Three.js)\nDesign     : Figma, UI/UX Wireframing, Visual Identity, Graphic Design",
      projectsOut:
        "1. ASMARA          - Integrated Management & Recap System (Next.js / PostgreSQL)\n2. ShareNDrop      - High-Speed Local P2P File Sharing (WebRTC / WebSockets)\n3. Virtual Tour ID - Interactive 360 Panoramic WebGL Tour (Three.js / Spatial UI)",
      certsOut:
        "Verified Certifications (LinkedIn):\n1. Getting Started with C Programming (Dicoding Indonesia)\n2. Develop a Company Website with Wix (Coursera | Sep 2025 | ID: 515APN2UNGAR)\n3. Getting Started with Microsoft Excel (Coursera | Sep 2025 | ID: KSY5TJ28HIE5)",
      eduOut:
        "Universitas Negeri Semarang (UNNES) | Aug 2024 - Aug 2028\nDegree       : B.Eng in Computer Engineering\nOrganization : FMI UNNES - Public Relations, Network & Media (Mar 2025 - Present)\nHigh School  : SMA Al Ma'hadul Islami | Science & Math (2019-2022) - OSIS Treasurer & EOS Secretary",
      contactOut:
        "Email    : alialatas1214@gmail.com\nWhatsApp : +62 823 2217 5894 (wa.me/6282322175894)\nLinkedIn : linkedin.com/in/ali-alatas-a782a4338",
    },
    services: {
      tag: "[ 02 // CAPABILITIES ]",
      title: "SERVICES & EXPERTISE",
      badge: "FULL-STACK & DESIGN",
      col1Badge: "01 // SYSTEM & CODE",
      col1Count: "5 DISCIPLINES",
      col1Title: "SOFTWARE DEVELOPMENT",
      col1Items: [
        { name: "01. FRONT-END ARCHITECTURE", tag: "REACT/NEXT" },
        { name: "02. BACK-END & REST APIS", tag: "NODE/SQL" },
        { name: "03. SYSTEM OPTIMIZATION & SEO", tag: "PERF" },
        { name: "04. APPLICATION SOFTWARE", tag: "DESKTOP" },
        { name: "05. C / C++ SYSTEM ENGINEERING", tag: "CORE" },
      ],
      col2Badge: "02 // VISUAL & EXPERIENCE",
      col2Count: "4 DISCIPLINES",
      col2Title: "CREATIVE DESIGN",
      col2Items: [
        { name: "01. HIGH-FIDELITY UX/UI DESIGN", tag: "FIGMA" },
        { name: "02. BRANDING & VISUAL IDENTITY", tag: "BRAND" },
        { name: "03. MOTION & MICRO-INTERACTIONS", tag: "ANIMATION" },
        { name: "04. GRAPHIC DESIGN & DIRECTION", tag: "PRINT/WEB" },
      ],
    },
    credentials: {
      tag: "[ 03 // VERIFIED TRACK RECORD ]",
      title: "EDUCATION, CREDENTIALS & LEADERSHIP",
      badge: "LINKEDIN VERIFIED",
      eduTitle: "ACADEMIC EDUCATION",
      eduList: [
        {
          inst: "Universitas Negeri Semarang (UNNES)",
          role: "Undergraduate Computer Engineering",
          period: "Aug 2024 - Aug 2028",
          detail:
            "Focused on C/C++ systems programming, data structures, computer architecture, networking, and modern web engineering.",
        },
        {
          inst: "SMA Al Ma'hadul Islami",
          role: "Science & Mathematics (MIPA)",
          period: "2019 - 2022",
          detail: "Served two leadership terms across Student Council (OSIS) and English Organization of School (EOS).",
        },
      ],
      certTitle: "LICENSES & CERTIFICATIONS",
      certList: [
        {
          name: "Memulai Pemrograman dengan Bahasa C",
          issuer: "Dicoding Indonesia",
          meta: "C Fundamentals, Memory Control & Structured Logic",
        },
        {
          name: "Develop a Company Website with Wix",
          issuer: "Coursera Project Network",
          meta: "Issued Sep 2025 // Credential ID: 515APN2UNGAR",
        },
        {
          name: "Getting Started with Microsoft Excel",
          issuer: "Coursera Project Network",
          meta: "Issued Sep 2025 // Credential ID: KSY5TJ28HIE5",
        },
      ],
      orgTitle: "LEADERSHIP & ORGANIZATIONS",
      orgList: [
        {
          org: "Forum Mahasiswa Islam (FMI) UNNES",
          role: "Public Relations, Network & Media Division",
          period: "Mar 2025 - Present",
        },
        {
          org: "OSIS SMA Al Ma'hadul Islami",
          role: "General Treasurer (2021-2022) & Event Division (2019-2020)",
          period: "2 Terms",
        },
        {
          org: "EOS (English Organization of School)",
          role: "General Secretary & Event Division",
          period: "2 Terms",
        },
      ],
    },
    projects: {
      tag: "[ 04 // WORKS GALLERY ]",
      title: "FEATURED PROJECTS",
      desc: "3 Engineered works by Ali Alatas with interactive UI architecture blueprints & deliverables. Filter by discipline or open case studies.",
      filters: [
        { id: "all" as ProjectFilter, label: "ALL (3)" },
        { id: "asmara" as ProjectFilter, label: "SYSTEMS & DATA" },
        { id: "sharendrop" as ProjectFilter, label: "P2P NETWORKING" },
        { id: "virtualtour" as ProjectFilter, label: "3D WEBGL" },
      ],
      cards: [
        {
          id: "asmara" as ProjectId,
          num: "PROJECT 01",
          cat: "SYSTEM PLATFORM",
          status: "INTERNAL SYSTEM",
          title: "ASMARA",
          sub: "Integrated Management & Recapitulation System",
          role: "Role: Full-Stack & UI/UX Architect",
          desc: "A comprehensive platform for structured data management, administrative workflow automation, and high-performance real-time analytics for institutional operations.",
          headerBg: "#fb7185",
          subBg: "#fde047",
          stack: ["Next.js 14", "TypeScript", "Tailwind", "PostgreSQL"],
          btn: "EXPLORE CASE STUDY ->",
        },
        {
          id: "sharendrop" as ProjectId,
          num: "PROJECT 02",
          cat: "P2P NETWORKING",
          status: "P2P ENGINE",
          title: "ShareNDrop",
          sub: "High-Speed Local File Sharing",
          role: "Role: Systems & Protocol Developer",
          desc: "A cross-platform peer-to-peer file transfer web application with zero file size restrictions, leveraging WebRTC & WebSockets for direct local network data drops without cloud intermediaries.",
          headerBg: "#38bdf8",
          subBg: "#86efac",
          stack: ["WebRTC", "WebSockets", "React", "Node.js"],
          btn: "EXPLORE CASE STUDY ->",
        },
        {
          id: "virtualtour" as ProjectId,
          num: "PROJECT 03",
          cat: "IMMERSIVE 3D",
          status: "WEBGL SHOWCASE",
          title: "Virtual Tour ID",
          sub: "Interactive 360 Virtual Exploration",
          role: "Role: 3D Front-end & Spatial UI Engineer",
          desc: "An interactive 360-degree virtual tour platform for architectural and campus exploration in Indonesia, featuring spatial WebGL rendering, ambient audio, and informative hotspots.",
          headerBg: "#86efac",
          subBg: "#c084fc",
          stack: ["Three.js", "WebGL 360", "Tailwind", "Spatial UI"],
          btn: "EXPLORE CASE STUDY ->",
        },
      ],
    },
    modalUi: {
      closeBtn: "[ CLOSE / ESC ]",
      previewLabel: "SYSTEM BLUEPRINT PREVIEW // INTERACTIVE UI SPEC:",
      screenshotLabel: "INTERFACE VISUAL PREVIEW:",
      stackLabel: "TECH STACK ARCHITECTURE:",
      deliverablesLabel: "KEY OUTPUTS & DELIVERABLES:",
      problemLabel: "SYSTEM CHALLENGE // PROBLEM:",
      solutionLabel: "ENGINEERING SOLUTION // SOLUTION:",
      flowLabel: "DATA FLOW & PROTOCOL:",
      benchmarkPrefix: "BENCHMARK CONTEXT:",
      liveDemoBtn: "OPEN LIVE DEMO ->",
      repoBtn: "VIEW SOURCE REPO ->",
      requestDemoBtn: "REQUEST DEMO / WALKTHROUGH VIA WA ->",
      rolePrefix: "ROLE",
      contextPrefix: "CONTEXT",
    },
    calculator: {
      tag: "[ 05 // PROJECT SCOPE & ESTIMATE ]",
      title: "CONFIGURE & ESTIMATE PROJECT",
      desc: "Select your discipline, target timeline, and optional modules to preview estimated investment, scope deliverables, and send your brief via WhatsApp, Email, or Copy.",
      typeLabel: "1. SELECT SERVICE DISCIPLINE",
      timelineLabel: "2. TARGET TIMELINE",
      addonLabel: "3. OPTIONAL SCOPE MODULES",
      detailsLabel: "4. CLIENT DETAILS & BRIEF NOTES",
      namePlaceholder: "Your Name / Company (Required) *",
      emailPlaceholder: "Your Email (Optional, e.g. name@company.com)",
      notesPlaceholder: "Describe goals, key features, or references (max 300 chars)...",
      summaryTitle: "LIVE ESTIMATE & DELIVERABLES SUMMARY",
      estRangeLabel: "INDICATIVE INVESTMENT RANGE",
      estDurationLabel: "ESTIMATED TIMELINE",
      estScopeLabel: "INCLUDED DELIVERABLES",
      estDisclaimer: "* Indicative starting range only; final quote is finalized after technical scoping.",
      errorName: "Please enter your Name / Company before sending or copying the brief.",
      errorCooldown: "Brief just dispatched. Please wait a moment before sending again.",
      btnWa: "SEND BRIEF VIA WHATSAPP ->",
      btnEmail: "SEND VIA EMAIL ->",
      btnCopy: "COPY PROPOSAL BRIEF",
      copiedBrief: "BRIEF COPIED!",
    },
    cta: {
      badge: "OPEN FOR COLLABORATION",
      titleLine1: "HAVE A VISION?",
      titleLine2: "LET'S BUILD SOMETHING LOUD.",
      desc: "Available for freelance projects, computer engineering internships, software collaborations, and interface design.",
      primaryBtn: "CONFIGURE PROJECT BRIEF ->",
      secondaryBtn: "ASK AI ASSISTANT",
      btnBadge: "BOT",
    },
    footer: {
      col1: "01 // TELEPHONE / WHATSAPP",
      col2: "02 // OFFICIAL INBOX",
      col3: "03 // VERIFIED CHANNELS",
      requestRepo: "REQUEST GITHUB / LIVE DEMO",
      copyBtn: "COPY",
      copiedBtn: "COPIED!",
      copy: "COPYRIGHT 2026 ALI ALATAS. ALL RIGHTS RESERVED. // CRAFTED WITH NEO-BRUTALISM.",
    },
    resume: {
      title: "CURRICULUM VITAE // ATS SUMMARY",
      closeBtn: "[ CLOSE / ESC ]",
      headline: "Computer Engineering Undergraduate at UNNES | Software Engineer & Creative UI/UX Designer",
      locLine: "Semarang, Central Java, Indonesia | alialatas1214@gmail.com | +62 823 2217 5894",
      linkedinLine: "LinkedIn: linkedin.com/in/ali-alatas-a782a4338",
      secEdu: "EDUCATION",
      edu1Title: "Universitas Negeri Semarang (UNNES)",
      edu1Sub: "Bachelor of Computer Engineering (S1 Teknik Komputer) | Aug 2024 - Aug 2028",
      edu2Title: "SMA Al Ma'hadul Islami",
      edu2Sub: "Science & Mathematics Track (MIPA) | 2019 - 2022",
      secSkills: "TECHNICAL SKILLS",
      skillLines: [
        { label: "Languages:", val: "C, C++, JavaScript, TypeScript, HTML/CSS, SQL" },
        { label: "Web & Frameworks:", val: "React, Next.js, Node.js, Tailwind CSS, Prisma ORM" },
        { label: "Core & Networking:", val: "WebRTC, WebSockets, Three.js / WebGL, Object-Oriented Programming" },
        { label: "Design Tools:", val: "Figma, UI/UX Wireframing, Graphic Design, Canva" },
      ],
      secCerts: "LICENSES & CERTIFICATIONS",
      certLines: [
        "Memulai Pemrograman dengan Bahasa C - Dicoding Indonesia",
        "Develop a Company Website with Wix - Coursera Project Network (Sep 2025, ID: 515APN2UNGAR)",
        "Getting Started with Microsoft Excel - Coursera Project Network (Sep 2025, ID: KSY5TJ28HIE5)",
      ],
      secProjects: "SELECTED ENGINEERING PROJECTS",
      projectLines: [
        "ASMARA - Integrated Management & Recapitulation Platform (Next.js 14, TypeScript, PostgreSQL)",
        "ShareNDrop - Cross-Platform Local P2P File Sharing App (WebRTC, WebSockets, React)",
        "Virtual Tour ID - Interactive 360 Panoramic WebGL Exploration Platform (Three.js, Spatial UI)",
      ],
      secOrg: "ORGANIZATIONS & LEADERSHIP",
      orgLines: [
        { title: "Forum Mahasiswa Islam (FMI) UNNES", desc: "Public Relations, Network & Media Division (Mar 2025 - Present)" },
        { title: "OSIS SMA Al Ma'hadul Islami", desc: "General Treasurer & Event Division (2 Terms, 2019 - 2022)" },
        { title: "EOS (English Organization of School)", desc: "General Secretary & Event Division (2 Terms, 2019 - 2022)" },
      ],
      printBtn: "PRINT / SAVE PDF (ATS)",
      linkedinBtn: "VIEW LINKEDIN PROFILE ->",
    },
    chat: {
      title: "ALI VIRTUAL ASSISTANT v2.0",
      status: "ONLINE // INSTANT RESPONSE",
      welcome:
        "Hello! I am Ali Alatas's virtual assistant. Ask me about his 3 featured projects (ASMARA, ShareNDrop, Virtual Tour ID), Computer Engineering at UNNES, verified C/Coursera credentials, or scope estimation.",
      chips: [
        { label: "3 PROJECTS", query: "Tell me about Ali's 3 featured projects (ASMARA, ShareNDrop, Virtual Tour ID)" },
        { label: "BACKGROUND", query: "About Ali's UNNES education, certifications, and leadership" },
        { label: "TECH STACK", query: "What are Ali's skills and tech stack?" },
        { label: "CONTACT", query: "How can I contact WhatsApp or collaborate with Ali?" },
      ],
      placeholder: "Type your message...",
      send: "SEND ->",
      typing: "TYPING...",
    },
  },
} as const;

export const caseStudies: Record<Lang, Record<ProjectId, CaseStudyDetail>> = {
  Id: {
    asmara: {
      id: "asmara",
      title: "ASMARA",
      subtitle: "Aplikasi Sistem Manajemen & Rekapitulasi Terpadu",
      category: "SYSTEM & DATA ARCHITECTURE",
      statusBadge: "INTERNAL SYSTEM",
      role: "Full-Stack Developer & UI/UX Designer",
      context: "Arsitektur Platform Web Data Terpusat",
      stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "RBAC Auth"],
      deliverables: [
        "Skema database relasional PostgreSQL terindeks via Prisma",
        "Kontrol akses berbasis peran (RBAC) & audit trail aktivitas",
        "Ekspor laporan rekapitulasi terstruktur secara instan",
      ],
      metrics: [
        { label: "LATENSI QUERY", value: "< 45ms Lokal" },
        { label: "SKALA DATA", value: "10,000+ Baris" },
        { label: "OTOMASI REKAP", value: "Ekspor 1-Klik" },
      ],
      benchmarkNote: "Metrik mencerminkan target desain dan pengujian skema query terindeks pada lingkungan pengembangan lokal.",
      problem:
        "Pengelolaan arsip dan rekapitulasi data administratif institusional sebelumnya terfragmentasi dalam spreadsheet terpisah yang rentan terhadap konflik versi dan lambat saat dicari.",
      solution:
        "Membangun arsitektur terpusat dengan Next.js App Router dan database relasional terindeks PostgreSQL + Prisma, dilengkapi kontrol akses peran (RBAC) serta dasbor rekap real-time.",
      architecture: "Client (Next.js App Router) -> Middleware Auth -> REST API & Prisma -> PostgreSQL Indexed Tables",
      demoCta: "Halo Ali, saya ingin meminta pratinjau demo atau penjelasan teknis lebih lanjut untuk proyek ASMARA.",
    },
    sharendrop: {
      id: "sharendrop",
      title: "ShareNDrop",
      subtitle: "Platform Transfer File Lokal & Peer-to-Peer",
      category: "NETWORKING & REAL-TIME PROTOCOL",
      statusBadge: "P2P ENGINE",
      role: "Systems & Front-end Network Engineer",
      context: "Eksplorasi Protokol P2P WebRTC",
      stack: ["WebRTC DataChannel", "WebSockets", "Node.js", "React", "Chunked Buffer", "Tailwind CSS"],
      deliverables: [
        "Signalling server WebSocket ringan untuk handshake cepat",
        "Streaming file biner terpecah (chunked) via RTCDataChannel",
        "Antarmuka drop file lintas perangkat tanpa penyimpanan cloud",
      ],
      metrics: [
        { label: "JALUR DATA", value: "Direct P2P LAN" },
        { label: "UKURAN FILE", value: "Chunked Stream" },
        { label: "STORAGE CLOUD", value: "0 Byte Disimpan" },
      ],
      benchmarkNote: "Transfer berlangsung langsung antar-browser di jaringan lokal; kecepatan mengikuti bandwidth router/Wi-Fi pengguna.",
      problem:
        "Ketergantungan pada server cloud pihak ketiga saat berbagi file besar antar-perangkat dalam jaringan Wi-Fi yang sama membuang kuota internet dan membatasi ukuran berkas.",
      solution:
        "Memanfaatkan WebRTC RTCDataChannel dengan pemecahan berkas berbasis chunk untuk transfer langsung antar-perangkat, sementara server WebSocket hanya bertugas sebagai signalling handshake awal.",
      architecture: "Device A <--- WebSocket Signalling Handshake ---> Device B === Direct WebRTC P2P Channel ===",
      demoCta: "Halo Ali, saya tertarik melihat demo langsung atau arsitektur kode proyek ShareNDrop.",
    },
    virtualtour: {
      id: "virtualtour",
      title: "Virtual Tour ID",
      subtitle: "Platform Eksplorasi Panorama 360 Interaktif",
      category: "SPATIAL COMPUTING & WEBGL",
      statusBadge: "WEBGL SHOWCASE",
      role: "3D Web Developer & Spatial UI Designer",
      context: "Visualisasi Lingkungan & Tur Kampus",
      stack: ["Three.js", "WebGL", "Equirectangular 360", "React", "Raycaster Hotspots", "Tailwind CSS"],
      deliverables: [
        "Pipeline rendering bola equirectangular Three.js 360 derajat",
        "Navigasi titik hotspot interaktif berbasis Raycaster",
        "Kontrol kamera mulus untuk desktop mouse dan sentuhan mobile",
      ],
      metrics: [
        { label: "TARGET RENDER", value: "60 FPS Halus" },
        { label: "SUDUT PANDANG", value: "360 x 180 Deg" },
        { label: "NAVIGASI", value: "Spatial Hotspots" },
      ],
      benchmarkNote:
        "Target 60 FPS dicapai melalui optimasi tekstur progresif dan pembatasan geometri scene Three.js di perangkat desktop maupun mobile.",
      problem:
        "Survei lokasi kampus atau bangunan secara fisik terkendala jarak geografis, sementara penampil panorama berat sering tersendat pada perangkat mobile.",
      solution:
        "Merancang scene Three.js ringan dengan pemetaan tekstur bola equirectangular, navigasi hotspot berbasis raycaster, dan kontrol sudut kamera responsif.",
      architecture: "WebGL Canvas -> Three.js PerspectiveCamera & SphereGeometry -> Raycaster -> Spatial Info Hotspots",
      demoCta: "Halo Ali, boleh saya coba demo atau lihat detail proyek Virtual Tour ID?",
    },
  },
  Eng: {
    asmara: {
      id: "asmara",
      title: "ASMARA",
      subtitle: "Integrated Management & Recapitulation System",
      category: "SYSTEM & DATA ARCHITECTURE",
      statusBadge: "INTERNAL SYSTEM",
      role: "Full-Stack Developer & UI/UX Designer",
      context: "Centralized Institutional Data Web Platform",
      stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma ORM", "RBAC Auth"],
      deliverables: [
        "Indexed PostgreSQL relational schema powered by Prisma ORM",
        "Role-Based Access Control (RBAC) & activity audit views",
        "Structured one-click reporting & data recapitulation",
      ],
      metrics: [
        { label: "QUERY LATENCY", value: "< 45ms Local" },
        { label: "DATA SCALE", value: "10,000+ Rows" },
        { label: "REPORTING", value: "1-Click Export" },
      ],
      benchmarkNote: "Metrics reflect architectural targets and indexed schema benchmarks in a local development environment.",
      problem:
        "Institutional archive tracking and administrative recapitulation were previously fragmented across disconnected spreadsheets prone to version conflicts and slow lookups.",
      solution:
        "Built a unified Next.js App Router architecture backed by indexed PostgreSQL + Prisma schemas, Role-Based Access Control (RBAC), and real-time summary dashboards.",
      architecture: "Client (Next.js App Router) -> Auth Middleware -> REST API & Prisma -> Indexed PostgreSQL Tables",
      demoCta: "Hello Ali, I would like to request a walkthrough or live demo access for the ASMARA project.",
    },
    sharendrop: {
      id: "sharendrop",
      title: "ShareNDrop",
      subtitle: "High-Speed Local & Peer-to-Peer File Transfer",
      category: "NETWORKING & REAL-TIME PROTOCOL",
      statusBadge: "P2P ENGINE",
      role: "Systems & Front-end Network Engineer",
      context: "WebRTC P2P Networking Implementation",
      stack: ["WebRTC DataChannel", "WebSockets", "Node.js", "React", "Chunked Buffer", "Tailwind CSS"],
      deliverables: [
        "Lightweight WebSocket signalling server for fast peer discovery",
        "Chunked binary file streaming over encrypted RTCDataChannel",
        "Cross-device drag-and-drop web UI with zero cloud persistence",
      ],
      metrics: [
        { label: "DATA PATH", value: "Direct P2P LAN" },
        { label: "FILE STREAM", value: "Chunked Binary" },
        { label: "CLOUD STORAGE", value: "Zero Persistence" },
      ],
      benchmarkNote:
        "Transfers happen directly browser-to-browser on the local network; throughput scales with the user's Wi-Fi/LAN link.",
      problem:
        "Relying on public cloud servers to move large files between devices on the same local Wi-Fi wastes external bandwidth and imposes upload size caps.",
      solution:
        "Leveraged WebRTC RTCDataChannel with binary chunk streaming for direct peer-to-peer delivery, confining Node.js WebSockets strictly to lightweight initial handshake signalling.",
      architecture: "Device A <--- WebSocket Signalling Handshake ---> Device B === Direct WebRTC P2P Channel ===",
      demoCta: "Hello Ali, I'd love to see a live demo or technical breakdown of ShareNDrop.",
    },
    virtualtour: {
      id: "virtualtour",
      title: "Virtual Tour ID",
      subtitle: "Interactive 360 Panoramic Exploration Platform",
      category: "SPATIAL COMPUTING & WEBGL",
      statusBadge: "WEBGL SHOWCASE",
      role: "3D Web Developer & Spatial UI Designer",
      context: "Interactive Spatial Campus & Destination Showcase",
      stack: ["Three.js", "WebGL", "Equirectangular 360", "React", "Raycaster Hotspots", "Tailwind CSS"],
      deliverables: [
        "360-degree equirectangular WebGL rendering pipeline in Three.js",
        "Interactive spatial hotspot transitions using Raycaster",
        "Responsive drag/touch camera orbit for desktop and mobile",
      ],
      metrics: [
        { label: "RENDER TARGET", value: "Smooth 60 FPS" },
        { label: "SPATIAL FOV", value: "360 x 180 Deg" },
        { label: "INTERACTION", value: "Spatial Hotspots" },
      ],
      benchmarkNote:
        "60 FPS target achieved through progressive texture loading and minimal scene draw calls across desktop and mobile browsers.",
      problem:
        "Remote campus visits and architectural walkthroughs are limited by geography, while heavy panoramic viewers frequently lag on mobile hardware.",
      solution:
        "Engineered a streamlined Three.js rendering pipeline mapping equirectangular textures onto sphere geometry with Three.js raycaster hotspots and touch-friendly controls.",
      architecture: "WebGL Canvas -> Three.js PerspectiveCamera & SphereGeometry -> Raycaster -> Spatial Info Hotspots",
      demoCta: "Hello Ali, can I preview the Virtual Tour ID demo or source overview?",
    },
  },
};

export function generateAssistantReply(query: string, lang: Lang): string {
  const q = query.toLowerCase();

  if (lang === "Id") {
    if (q.includes("asmara")) {
      return "[ ASMARA ] adalah platform manajemen & rekapitulasi data terpadu (Next.js 14, TypeScript, PostgreSQL, Prisma ORM) dengan RBAC dan target query terindeks < 45ms. Klik kartu ASMARA di bagian Proyek untuk melihat blueprint lengkapnya.";
    }
    if (q.includes("sharendrop")) {
      return "[ ShareNDrop ] adalah aplikasi transfer file peer-to-peer lokal tanpa penyimpanan cloud (0 byte di server), memanfaatkan WebRTC RTCDataChannel dan signalling WebSockets. Klik kartu ShareNDrop untuk melihat alur protokolnya.";
    }
    if (q.includes("virtual") || q.includes("tour") || q.includes("360") || q.includes("3d")) {
      return "[ Virtual Tour ID ] adalah platform eksplorasi 360 derajat berbasis Three.js & WebGL dengan hotspot raycaster interaktif dan target 60 FPS. Klik kartu Virtual Tour ID untuk detail arsitekturnya.";
    }
    if (q.includes("proyek") || q.includes("project") || q.includes("karya") || q.includes("demo")) {
      return "Berikut 3 proyek unggulan Ali Alatas:\n\n1. [ ASMARA ]: Sistem Manajemen & Rekapitulasi Data (Next.js & PostgreSQL).\n2. [ ShareNDrop ]: Transfer File P2P Lokal (WebRTC & WebSockets).\n3. [ Virtual Tour ID ]: Tur Virtual 360 Interaktif (Three.js & WebGL).\n\nGunakan filter pada seksi Proyek atau klik kartu untuk melihat blueprint dan meminta akses demo.";
    }
    if (q.includes("skill") || q.includes("stack") || q.includes("keahlian") || q.includes("c++") || q.includes("bahasa") || q.includes("figma")) {
      return "Tech Stack Ali Alatas:\n- Bahasa: C, C++, JavaScript, TypeScript, SQL\n- Web & Backend: React, Next.js, Node.js, Tailwind CSS, Prisma\n- Jaringan & 3D: WebRTC, WebSockets, Three.js / WebGL\n- Desain: Figma, UI/UX Wireframing, Visual Identity.";
    }
    if (q.includes("latar") || q.includes("tentang") || q.includes("siapa") || q.includes("unnes") || q.includes("kuliah") || q.includes("sertifi") || q.includes("organisasi") || q.includes("fmi")) {
      return "Ali Alatas adalah mahasiswa S1 Teknik Komputer UNNES angkatan 2024. Aktif di Humas, Jaringan, dan Media FMI UNNES, serta memiliki sertifikasi pemrograman C (Dicoding) dan Coursera (2025). Anda dapat membuka tombol [ RESUME / CV ] untuk versi ATS lengkap.";
    }
    if (q.includes("kontak") || q.includes("wa") || q.includes("whatsapp") || q.includes("email") || q.includes("hire") || q.includes("kerja") || q.includes("harga") || q.includes("estimasi")) {
      return "Anda dapat menghubungi Ali langsung melalui:\n- WhatsApp: +62 823 2217 5894\n- Email: alialatas1214@gmail.com\n- LinkedIn: linkedin.com/in/ali-alatas-a782a4338\n\nAtau gunakan bagian 05. ESTIMASI PROYEK di halaman ini untuk menghitung kisaran paket & membuat brief proposal.";
    }
    return "Terima kasih pertanyaannya! Anda dapat menanyakan tentang '3 proyek', 'ASMARA', 'skill / C++', 'UNNES / sertifikasi', atau 'kontak / estimasi' untuk detail spesifik.";
  }

  if (q.includes("asmara")) {
    return "[ ASMARA ] is an integrated institutional management and data recapitulation web platform (Next.js 14, TypeScript, PostgreSQL, Prisma ORM) featuring RBAC and indexed queries. Click the ASMARA card to view its architecture.";
  }
  if (q.includes("sharendrop")) {
    return "[ ShareNDrop ] is a local peer-to-peer file sharing web app built with WebRTC DataChannels and Node.js WebSockets, streaming chunks directly over LAN with zero cloud storage overhead.";
  }
  if (q.includes("virtual") || q.includes("tour") || q.includes("360") || q.includes("3d")) {
    return "[ Virtual Tour ID ] is an interactive 360-degree WebGL exploration app powered by Three.js SphereGeometry and Raycaster hotspots targeting 60 FPS.";
  }
  if (q.includes("project") || q.includes("work") || q.includes("demo")) {
    return "Ali Alatas's 3 Featured Projects:\n\n1. [ ASMARA ]: Integrated System Management & Analytics (Next.js & PostgreSQL).\n2. [ ShareNDrop ]: Local P2P File Sharing (WebRTC & WebSockets).\n3. [ Virtual Tour ID ]: Interactive 360 WebGL Exploration (Three.js).\n\nClick any card in the Projects section to inspect its wireframe blueprint and deliverables.";
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("c++") || q.includes("design") || q.includes("figma")) {
    return "Ali's Technical Stack:\n- Languages: C, C++, JavaScript, TypeScript, SQL\n- Web & Backend: React, Next.js, Node.js, Tailwind CSS, Prisma\n- Real-Time & 3D: WebRTC, WebSockets, Three.js / WebGL\n- Design: Figma, High-Fidelity UI/UX, Graphic Direction.";
  }
  if (q.includes("background") || q.includes("about") || q.includes("who") || q.includes("unnes") || q.includes("cert") || q.includes("education") || q.includes("leader")) {
    return "Ali Alatas is an undergraduate Computer Engineering student at Universitas Negeri Semarang (UNNES), Class of 2024. He serves in FMI UNNES PR & Media and holds verified C Programming (Dicoding) and Coursera (2025) credentials. Click [ RESUME / CV ] for the printable ATS resume.";
  }
  if (q.includes("contact") || q.includes("whatsapp") || q.includes("email") || q.includes("hire") || q.includes("collab") || q.includes("rate")) {
    return "You can reach Ali directly via:\n- WhatsApp: +62 823 2217 5894\n- Email: alialatas1214@gmail.com\n- LinkedIn: linkedin.com/in/ali-alatas-a782a4338\n\nYou can also configure a collaboration brief in Section 05 (Project Estimator) above.";
  }
  return "Thanks for asking! Try asking about 'projects', 'tech stack / C++', 'UNNES background & certs', or 'contact / WhatsApp' for instant answers.";
}
