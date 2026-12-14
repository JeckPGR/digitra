export type Language = "id" | "en";

export const languages: {
  code: Language;
  flag: string;
  label: string;
  shortLabel: string;
}[] = [
  { code: "id", flag: "🇮🇩", label: "Indo", shortLabel: "ID" },
  { code: "en", flag: "🇬🇧", label: "English", shortLabel: "EN" },
];

export const siteConfig = {
  name: "Digitra",
  fullName: "Digitra AI-Augmented Engineering & Digital Execution",
  founded: "2025",
  email: "digitraofficialid@gmail.com",
  whatsappNumber: "6285177896515",
};

export const siteCopy = {
  id: {
    site: {
      tagline:
        "Talenta IT & Eksekusi Digital Berbasis AI-Augmented Workflow untuk UMKM",
      footerSummary:
        "Partner eksekusi digital dan talenta IT berbasis AI workflow yang dikurasi tenaga ahli (human-in-the-loop) — rilis 2–3x lebih cepat dengan biaya efisien untuk UMKM & bisnis berkembang.",
      availabilityBadge: "Slot Konsultasi & Spesialis AI Tersedia Minggu Ini",
      navCta: "Konsultasi Gratis",
      menuTitle: "Navigasi",
      contactTitle: "Konsultasi Langsung",
      contactDescription:
        "Ceritakan kendala operasional atau target proyek digital Anda. Kami bantu petakan solusi yang paling cepat dan hemat budget.",
      contactCta: "Chat via WhatsApp",
      copyright: "All rights reserved.",
    },
    theme: {
      switchLabel: "Mode tampilan",
      dark: "Malam",
      light: "Terang",
    },
    navLinks: [
      { href: "/", label: "Beranda" },
      { href: "/services", label: "Layanan" },
      { href: "/services/gas", label: "GAS Security" },
      { href: "/contact", label: "Kontak" },
    ],
    whatsapp: {
      defaultTopic: "konsultasi solusi digital AI-augmented",
      newBriefTopic: "konsultasi brief proyek atau penempatan spesialis AI",
      startProjectLabel: "Mulai konsultasi di WhatsApp",
      chatUs: "Chat Kami",
      chatWhatsApp: "Konsultasi Gratis",
      packageWebsite: "WhatsApp Paket Website",
      customGas: "Custom GAS Keamanan Tinggi",
      askPackage: "Diskusikan Kebutuhan Anda",
      consultViaWhatsApp: "Konsultasi via WhatsApp",
      openWhatsApp: "Hubungi via WhatsApp",
    },
    serviceHighlights: [
      {
        title: "AI-Augmented IT Outsourcing",
        href: "/services#outsourcing",
        eyebrow: "01 · Talenta Terkurasi",
        summary:
          "Developer, automation engineer, hingga kreator video/aset AI yang bekerja dengan coding agent & workflow AI—eksekusi 2–3x lebih cepat tanpa biaya gaji tim besar.",
      },
      {
        title: "Fast-Track Project Handling",
        href: "/services#company-profile",
        eyebrow: "02 · Rilis Hitungan Hari",
        summary:
          "Pengerjaan website, company profile, aplikasi bisnis, hingga aset kreatif siap pakai dalam hitungan hari/minggu, bukan berbulan-bulan.",
      },
      {
        title: "Penempatan Spesialis Efisiensi AI",
        href: "/services/gas",
        eyebrow: "03 · Solusi AI-Oriented",
        summary:
          "Kami menempatkan spesialis yang paham AI langsung di bisnis Anda untuk membedah alur kerja, menaikkan efisiensi tim, dan merancang solusi berbasis AI.",
      },
    ],
    home: {
      hero: {
        badge: "AI-Augmented Talent · Kurasi Senior Engineer",
        titleStart: "Bangun Sistem, Web & Konten",
        titleMuted: "3x Lebih Cepat,",
        titleEnd: "Biaya Setengahnya.",
        description:
          "Developer, spesialis efisiensi AI, dan kreator kami memadukan kecepatan workflow AI dengan kurasi senior engineer (human-in-the-loop)—rapi, aman, langsung siap dipakai bisnis Anda.",
        primaryCta: "Konsultasi Gratis",
        secondaryCta: "Lihat Layanan",
        trustLine: "50+ Proyek & Sistem Rilis · Rata-rata 4–14 Hari Kerja",
      },
      comparison: {
        eyebrow: "Mengapa Digitra",
        title: "Kecepatan AI, dengan standar kerapian tenaga ahli.",
        description:
          "Agensi konvensional lambat dan mahal; memakai AI mentah tanpa ahli menghasilkan sistem rapuh. Digitra menyatukan keduanya.",
        traditionalTitle: "Vendor / Agensi Tradisional",
        traditionalBadge: "Cara Lama",
        digitraTitle: "AI-Augmented Talent Digitra",
        digitraBadge: "Standar Baru",
        rows: [
          {
            metric: "Kecepatan Rilis",
            traditional: "1–3 bulan penuh rapat dan revisi berlarut",
            digitra: "4–14 hari kerja (2–3x lebih cepat)",
          },
          {
            metric: "Efisiensi Biaya",
            traditional: "Overhead agensi & biaya tim besar yang mahal",
            digitra: "Hemat 50–70%, sesuai skala dan prioritas UMKM",
          },
          {
            metric: "Kualitas & Keamanan",
            traditional: "Sering template kaku atau AI mentah tanpa audit",
            digitra: "Human-in-the-Loop QA + audit keamanan senior engineer",
          },
          {
            metric: "Dampak Operasional",
            traditional: "Sekadar kirim file, tim klien bingung pakai",
            digitra: "Spesialis AI kami mendampingi langsung hingga alur tim efisien",
          },
        ],
      },
      pillars: {
        eyebrow: "3 Pilar Layanan Utama",
        title: "Satu partner eksekusi untuk teknologi, otomasi, dan aset bisnis.",
        description:
          "Pilih model kerja yang paling sesuai dengan fase bisnis Anda—dari menyewa talenta, memborong proyek cepat jadi, hingga otomasi operasional menyeluruh.",
        featured: {
          tag: "Pilar 01 · Paling Diminati Founder",
          title: "AI-Augmented IT Outsourcing",
          description:
            "Akses talenta developer, automation engineer, hingga kreator video/aset AI yang menguasai coding agent dan AI production pipeline setiap hari.",
          bullets: [
            "Output setara tim senior dengan biaya jauh lebih hemat",
            "Sudah terlatih menggunakan AI coding, otomasi, & aset kreatif",
            "Seluruh hasil dikurasi dan diaudit senior engineer",
          ],
          cta: "Request Talenta",
        },
        cards: [
          {
            tag: "Pilar 02 · Rilis Hitungan Hari",
            title: "Fast-Track Project Handling",
            description:
              "Pengerjaan utuh website company profile, landing page konversi, web app internal, hingga konten & video promosi berbasis AI dalam hitungan hari/minggu.",
            examples: [
              "Landing Page & Company Profile (3–7 hari)",
              "Custom Web App / Booking / Katalog",
              "Desain Brand, Feeds & Produksi Video AI",
            ],
            href: "/services",
            cta: "Lihat Paket Proyek",
          },
          {
            tag: "Pilar 03 · Embedded AI Specialist",
            title: "Penempatan Spesialis Efisiensi AI",
            description:
              "Orang yang paham AI ditempatkan langsung di tim Anda untuk mencari celah efisiensi operasional, memangkas kerja manual, dan membangun solusi yang AI-oriented.",
            examples: [
              "Audit bottleneck operasional & alur kerja berbasis AI",
              "Otomasi admin, WhatsApp bisnis, stok & hitung HPP",
              "Integrasi Google Workspace & sistem GAS aman",
            ],
            href: "/services/gas",
            cta: "Pelajari Solusi AI & GAS",
          },
        ],
        showcaseTitle: "Hasil nyata yang sudah langsung dipakai bisnis klien",
        showcaseSubtitle:
          "Klik gambar mana saja untuk melihat detail antarmuka sistem dan website produksi kami.",
      },
      gasSecurity: {
        eyebrow: "GAS Versi Keamanan Tingkat Tinggi",
        title: "Otomasi Google Workspace tanpa biaya server, dengan proteksi data tingkat enterprise.",
        description:
          "Ringan berjalan di Google Apps Script tanpa sewa VPS bulanan, namun dirancang dengan kontrol akses dan sanitasi data ketat agar operasional UMKM aman.",
        ctaPrimary: "Konsultasi Sistem GAS",
        ctaSecondary: "Detail Arsitektur GAS",
        pillars: [
          {
            title: "Zero Third-Party Leakage",
            badge: "100% Milik Klien",
            description:
              "Database tetap di Google Drive & Sheets akun bisnis Anda, bukan di server pihak ketiga.",
          },
          {
            title: "RBAC & Audit Log",
            badge: "Kontrol Akses",
            description:
              "Hak akses Owner, Admin, dan Kasir dipisah ketat lengkap dengan log aktivitas.",
          },
          {
            title: "Validasi Server-Side",
            badge: "Anti Manipulasi",
            description:
              "Sanitasi input dan proteksi formula injection mencegah manipulasi stok atau nota.",
          },
          {
            title: "Isolasi Token Terenkripsi",
            badge: "PropertiesService",
            description:
              "API key WhatsApp dan webhook disimpan terisolasi di server, tidak terekspos di client.",
          },
        ],
      },
      workflow: {
        eyebrow: "Cara Kerja (Human-in-the-Loop)",
        title: "AI mempercepat fondasi. Manusia berpengalaman menjaga kualitas & keamanan.",
        description:
          "Empat langkah terstruktur dari bedah masalah hingga sistem benar-benar jalan di operasional bisnis Anda.",
        steps: [
          {
            step: "01",
            title: "Bedah Masalah & Scope Konkret",
            badge: "Hari 1",
            description:
              "Kami memetakan bottleneck bisnis atau target proyek Anda menjadi daftar fitur jelas, timeline pasti, dan estimasi biaya transparan.",
          },
          {
            step: "02",
            title: "Eksekusi Berbasis AI Workflow",
            badge: "2–3x Lebih Cepat",
            description:
              "Talenta kami memanfaatkan coding agent, automation pipeline, dan AI tools terkurasi untuk membangun arsitektur serta UI jauh lebih cepat.",
          },
          {
            step: "03",
            title: "Kurasi & Audit Senior (Human-in-the-Loop)",
            badge: "Quality & Security",
            description:
              "Senior engineer memeriksa logika bisnis, responsivitas mobile & laptop, serta keamanan data sebelum hasil dikirimkan ke Anda.",
          },
          {
            step: "04",
            title: "Serah Terima Siap Pakai & Pendampingan",
            badge: "Production Ready",
            description:
              "Sistem langsung live, disertai panduan singkat tim, penyerahan penuh source code / akses Google Workspace, dan support pasca-rilis.",
          },
        ],
      },
      heroStats: [
        { value: "3x", label: "Eksekusi Lebih Cepat" },
        { value: "50+", label: "Proyek & Sistem Rilis" },
        { value: "65%", label: "Efisiensi Biaya IT" },
        { value: "100%", label: "Kurasi Senior Engineer" },
      ],
      process: {
        eyebrow: "Cara Kerja",
        title: "Dapatkan tim digital berkecepatan AI dengan kontrol tenaga ahli.",
        description:
          "Kami membantu UMKM dan bisnis berkembang membangun sistem operasional, website, dan aset digital lebih cepat dengan biaya jauh lebih efisien.",
        items: [
          {
            title: "Scope jelas",
            text: "Kebutuhan bisnis dipetakan dulu agar fitur, workflow, dan timeline punya target konkret.",
          },
          {
            title: "Kecepatan AI + Kurasi Ahli",
            text: "AI mempercepat eksekusi harian, sementara engineer senior memastikan kode rapi dan aman.",
          },
          {
            title: "Siap dipakai tim",
            text: "Website, dashboard, dan otomasi langsung responsif, mudah dioperasikan, dan siap jalan.",
          },
        ],
      },
      serviceSection: {
        eyebrow: "Layanan Kami",
        title: "Solusi digital yang langsung berdampak pada efisiensi dan omzet.",
        exploreCta: "Pelajari Lebih Lanjut",
        chips: [
          "AI IT Outsourcing",
          "Fast-Track Web & App",
          "AI-Oriented Ops",
          "High-Security GAS",
          "WhatsApp Automation",
          "Video & Brand Assets",
        ],
      },
      testimonials: {
        eyebrow: "Testimoni Klien",
        title: "Dipakai nyata dalam operasional harian bisnis UMKM.",
        items: [
          {
            quote:
              "Fitur otomatisasi HPP-nya benar-benar menyelamatkan bisnis saya. Sekarang saya bisa tracking profit asli tiap hari, plus riwayat keluar masuk bahan baku tercatat sangat detail. Dengan biaya yang sangat terjangkau, aplikasi ini jauh melampaui ekspektasi.",
            name: "Fahmi Rizal",
            role: "Owner, Kala Kopi Kiosk",
          },
          {
            quote:
              "Sistem manajemen F&B ini bikin dapur dan kasir jadi jauh lebih sinkron. Dulu pusing hitung margin tiap menu, sekarang potong stok dan hitung bahan baku sudah otomatis. Enggak nyangka kafe kami bisa punya sistem se-powerful ini secepat itu.",
            name: "Sarah Amalia",
            role: "Operations Manager, Tropis Eatery & Space",
          },
          {
            quote:
              "Kesan pertamanya: keren banget! Desain company profile-nya eksklusif dan sama sekali gak kelihatan kayak template pasaran. Pengerjaannya juga super cepat, cuma 4 hari udah jadi 4 halaman yang informasinya detail dengan biaya sangat masuk akal.",
            name: "Andry",
            role: "Founder, tanipremium.id",
          },
        ],
      },
      faq: {
        eyebrow: "Pertanyaan Umum",
        title: "Hal yang sering ditanyakan pemilik bisnis",
        cta: "Tanya Tim Digitra di WhatsApp",
      },
      closing: {
        eyebrow: "Mulai Sekarang · Konsultasi Tanpa Komitmen",
        title: "Siap mempercepat eksekusi digital bisnis Anda minggu ini?",
        description:
          "Ceritakan kebutuhan website, otomasi admin/WhatsApp, sistem GAS keamanan tinggi, atau kebutuhan talenta AI-augmented Anda. Konsultasi awal 100% gratis.",
        cta: "Konsultasi Gratis via WhatsApp",
        secondaryCta: "Jadwalkan / Kirim Brief",
      },
      topics: {
        getStarted: "konsultasi proyek atau talenta AI-augmented",
        faq: "diskusi layanan Digitra untuk bisnis saya",
        closing: "konsultasi gratis solusi digital UMKM",
      },
    },
    packageTabs: {
      landing: {
        label: "Landing Page",
        description:
          "Sangat cocok untuk mempromosikan satu produk, menayangkan iklan, menguji ide bisnis, atau membuat halaman penjualan yang terfokus dengan potensi konversi tinggi.",
      },
      company: {
        label: "Company Profile",
        description:
          "Website bisnis profesional yang dirancang untuk memperkuat kredibilitas merek, menampilkan layanan dan portofolio, serta membuat calon klien lebih cepat percaya.",
      },
    },
    landingPackages: [
      {
        name: "Starter",
        price: "Rp 450.000",
        label: "Landing Page",
        features: [
          "Durasi Pengerjaan 3–5 hari",
          "4x revisi minor",
          "2x revisi mayor",
          "Maksimal 4 section",
          "SEO dasar",
          "Responsive mobile & laptop",
          "Copywriting dari klien",
          "Domain dan hosting tidak termasuk",
          "Pengiriman kode sumber via GitHub / ZIP",
          "Maintenance 1 Bulan",
        ],
      },
      {
        name: "Intermediate",
        price: "Rp 950.000",
        label: "Best Value",
        featured: true,
        features: [
          "Durasi Pengerjaan 3–4 hari",
          "Layanan prioritas VIP",
          "6x revisi minor",
          "2x revisi mayor untuk layout",
          "Maksimal 7 section",
          "SEO Menengah",
          "Responsive mobile & laptop",
          "Interaksi & animasi halus",
          "Copywriting profesional termasuk",
          "Domain & hosting termasuk (.com, .net, .online)",
          "Pengiriman kode sumber via GitHub / ZIP",
          "Maintenance 3 Bulan",
        ],
      },
    ],
    companyProfilePackages: [
      {
        name: "Starter",
        price: "Rp 900.000",
        label: "Company Profile",
        features: [
          "Untuk UMKM dan bisnis baru",
          "Durasi 6 hari",
          "2x revisi minor",
          "2x revisi mayor untuk layout",
          "Maksimal 3 halaman",
          "Konten teks dari klien",
          "SEO Basic",
          "Responsive mobile dan desktop",
          "Pengiriman kode sumber via GitHub / ZIP",
          "Domain dan hosting tidak termasuk",
        ],
      },
      {
        name: "Intermediate",
        price: "Rp 1.700.000",
        label: "Best Value",
        featured: true,
        features: [
          "Untuk perusahaan mapan dan profesional",
          "Durasi 4–7 hari dengan VIP fast response",
          "4x revisi minor",
          "2x revisi mayor",
          "Maksimal 5 halaman",
          "Copywriting profesional dari bullet points",
          "Animasi ringan dan UI modern",
          "SEO Profesional (Metadata & Teknis)",
          "Pengiriman kode sumber via GitHub / ZIP",
          "Domain dan hosting tidak termasuk",
        ],
      },
    ],
    servicesPage: {
      hero: {
        eyebrow: "Layanan Digitra",
        title: "Eksekusi IT & sistem operasional cepat untuk UMKM dan bisnis berkembang.",
        description:
          "Mulai dari penyaluran talenta IT berbasis AI-augmented workflow, pengerjaan cepat website & aset digital (Fast-Track Project), hingga penempatan spesialis yang paham AI di bisnis Anda untuk efisiensi dan solusi AI-oriented.",
        chips: ["AI Outsourcing", "Fast-Track Project", "AI Efficiency & GAS"],
      },
      outsourcing: {
        eyebrow: "01 / AI-Augmented IT Outsourcing",
        title: "Talenta IT & kreator AI terkurasi, 2–3x lebih produktif.",
        description:
          "Cocok untuk founder atau tim bisnis yang butuh tenaga eksekusi harian (Full-Stack Developer, Automation Engineer, hingga Kreator Video/Aset AI) tanpa biaya rekrutmen dan gaji tim besar. Setiap output tetap melalui quality check senior engineer.",
        highlights: [
          "Developer Full-Stack (Next.js, React, Node/Go/Python)",
          "Automation & AI Workflow Engineer (WhatsApp, API, Vector DB)",
          "AI Creative & Video Producer (Remotion, brand assets, feeds)",
        ],
        cta: "Diskusi Kebutuhan Talenta",
      },
      gas: {
        eyebrow: "02 / Spesialis Efisiensi AI & Sistem GAS Aman",
        title: "Solusi AI-Oriented & Sistem Operasional GAS High-Security",
        description:
          "Spesialis kami yang paham AI turun langsung ke operasional bisnis Anda untuk menemukan celah efisiensi dan merancang solusi AI-oriented—didukung aplikasi Google Apps Script keamanan tinggi tanpa sewa server bulanan.",
        learnMore: "Pelajari Arsitektur GAS",
        detail: {
          eyebrow: "Spesialis AI & GAS High-Security",
          title: "Efisiensi operasional berbasis AI tanpa biaya software enterprise.",
          description:
            "Dirancang agar tim Anda punya pendamping paham AI yang merapikan proses harian—mulai dari otomasi admin, tracking order, HPP otomatis, hingga POS dengan proteksi data ketat.",
          imageLabel: "Dashboard operasional GAS Digitra",
          groups: [
            {
              title: "Arsitektur Keamanan Tinggi",
              items: [
                "Data 100% di Google Drive/Sheets milik klien (Zero 3rd-Party Storage)",
                "Role-Based Access Control (Owner, Admin, Kasir) + Audit Trail",
                "Server-side sanitization & token terisolasi di PropertiesService",
              ],
            },
            {
              title: "Cakupan Solusi AI-Oriented",
              items: [
                "Otomasi rekap admin & notifikasi WhatsApp bisnis",
                "Dashboard stok, HPP otomatis, & kasir/POS internal",
                "Workflow approval bertahap & generator invoice PDF",
              ],
            },
            {
              title: "Output Siap Pakai",
              items: [
                "Aplikasi web GAS terpasang di Workspace klien",
                "Dokumentasi & training singkat untuk tim operasional",
                "Dukungan penyesuaian alur seiring pertumbuhan bisnis",
              ],
            },
          ],
        },
      },
      website: {
        eyebrow: "03 / Fast-Track Project Handling",
        title: "Company Profile, Landing Page & Web App",
        description:
          "Website dan aplikasi bisnis profesional yang dirilis dalam hitungan hari, bukan bulan. AI workflow mempercepat fondasi pengembangan, sementara tim desain dan senior engineer kami memastikan visual tajam, responsif di mobile/laptop, dan siap mengonversi pengunjung.",
        learnMore: "Lihat Detail Website",
        topic: "paket Fast-Track Website Company Profile dan Landing Page",
        detail: {
          eyebrow: "Detail Website & Web App",
          title: "Struktur halaman tajam untuk menjelaskan bisnis dan mendorong aksi.",
          description:
            "Dibangun dengan Next.js modern tanpa template pasaran. Cocok untuk company profile, halaman kampanye iklan, katalog produk, hingga sistem booking.",
          imageLabel: "Mockup website produksi Digitra",
          groups: [
            {
              title: "Landing Page Konversi",
              items: [
                "Fokus pada satu penawaran atau campaign iklan",
                "Copywriting diarahkan ke CTA WhatsApp / booking",
                "Rilis cepat 3–4 hari kerja dengan SEO teknis",
              ],
            },
            {
              title: "Company Profile & Web App",
              items: [
                "Struktur lengkap layanan, portofolio, dan kredibilitas",
                "Responsif sempurna di HP maupun laptop",
                "Source code penuh diserahkan via GitHub / ZIP",
              ],
            },
          ],
        },
      },
      design: {
        eyebrow: "04 / Brand Assets & Creative",
        title: "Desain logo, materi promosi, dan konten media sosial profesional.",
        description:
          "Didukung alur kerja kreatif modern dan kurasi desainer berpengalaman untuk menghasilkan logo, brosur, poster, serta feed media sosial yang konsisten, bersih, dan siap pakai baik untuk iklan digital maupun cetak.",
        detail: {
          title: "Aset visual brand yang terkurasi dan ramah budget UMKM.",
          description:
            "Setiap paket desain disusun dengan brief yang jelas, eksplorasi konsep yang relevan dengan pasar Anda, revisi transparan, dan file akhir lengkap siap cetak maupun upload.",
        },
      },
      workflow: {
        eyebrow: "Workflow Eksekusi",
        title: "Cepat berkat AI, rapi berkat kurasi tenaga ahli.",
      },
      faq: {
        eyebrow: "FAQ",
        title: "Sebelum kita mulai",
      },
      recommendation: {
        title: "Bingung pilih layanan atau paket yang paling pas?",
        description:
          "Kirim brief singkat atau ceritakan masalah operasional Anda—kami bantu petakan solusi paling cepat dan hemat biaya.",
        cta: "Konsultasi Gratis Sekarang",
      },
    },
    gasExamples: [
      {
        title: "Aplikasi Manajemen Usaha Kuliner",
        badge: "F&B + Auto HPP",
        image: "/GAS/BusinessFnB-V2.png",
        description:
          "Sinkronisasi dapur-kasir real-time, hitung HPP otomatis, kontrol bahan baku, dan kasir POS terintegrasi di Google Workspace.",
        button: "Tanya Detail",
      },
      {
        title: "Aplikasi Reseller Akun Premium",
        badge: "Reseller & Billing",
        image: "/GAS/BusinessAppPremium-V2.png",
        description:
          "Pelacakan pelanggan, pengingat jatuh tempo sewa otomatis, hak akses staf (RBAC), dan rekap profit akurat.",
        button: "Tanya Detail",
      },
      {
        title: "Aplikasi Manajemen Laundry Sepatu",
        badge: "8-Stage Tracker",
        image: "/GAS/BusinessShoeLaundry.png",
        description:
          "POS input order cepat, tracking status 8 tahap, kalender deadline, link invoice pelanggan, serta audit log.",
        button: "Tanya Detail",
      },
    ],
    gasProblems: {
      eyebrow: "Problem Operasional UMKM",
      title: "Ketika operasional mulai bocor karena serba manual.",
      description:
        "Order tersebar di chat WhatsApp, stok tidak sinkron, HPP masih dikira-kira, dan spreadsheet rawan terhapus atau dimanipulasi staf tanpa jejak.",
      items: [
        {
          title: "Data Tersebar & Rawan Hilang",
          description:
            "Informasi penting tercecer di catatan kertas, chat pribadi, dan file Excel berbeda sehingga sulit diaudit.",
        },
        {
          title: "Spreadsheet Tanpa Proteksi",
          description:
            "Semua staf bisa mengedit sel sensitif secara langsung tanpa pembatasan peran (RBAC) atau riwayat perubahan.",
        },
        {
          title: "Rekap & Follow-up Menyita Waktu",
          description:
            "Admin habis waktu menyalin ulang nota, mengecek status order satu per satu, dan membuat laporan harian.",
        },
        {
          title: "Profit Asli Tidak Terlihat",
          description:
            "Owner kesulitan melihat margin bersih, kebocoran bahan baku, atau bottleneck tim secara real-time.",
        },
      ],
    },
    gasAudience: {
      eyebrow: "Cocok Untuk",
      title: "Sistem internal aman untuk bisnis yang bertumbuh.",
      description:
        "Pendampingan Spesialis Efisiensi AI & GAS High-Security cocok untuk UMKM, bisnis F&B, jasa laundry/retail, distributor, hingga tim operasional yang ingin naik kelas tanpa biaya SaaS mahal.",
      note:
        "Tidak perlu membangun sistem raksasa sekaligus. Spesialis AI kami memetakan dan menyelesaikan satu proses paling krusial di bisnis Anda terlebih dahulu.",
      items: [
        {
          title: "Bisnis masih manual / kertas",
          description:
            "Transisi mulus dari nota tulis dan rekap harian ke aplikasi web internal yang simpel dipakai kasir dan admin.",
        },
        {
          title: "Operasional berbasis WhatsApp",
          description:
            "Rapikan request order, reminder jatuh tempo, approval, dan notifikasi otomatis langsung terhubung ke sistem.",
        },
        {
          title: "Pengguna Excel / Google Sheets",
          description:
            "Ubah spreadsheet mentah menjadi aplikasi web berantarmuka bersih dengan validasi server-side dan proteksi akses.",
        },
        {
          title: "Owner yang butuh kontrol penuh",
          description:
            "Data tetap 100% di Google Drive perusahaan Anda sendiri—aman dari vendor lock-in maupun biaya server bulanan.",
        },
      ],
    },
    gasBenefits: [
      {
        title: "Zero Server Overhead",
        subtitle:
          "Berjalan langsung di infrastruktur Google Cloud / Workspace tanpa biaya sewa VPS atau database bulanan.",
      },
      {
        title: "100% Data Milik Klien",
        subtitle:
          "Seluruh database Google Sheets dan file Drive berada di akun bisnis Anda, transparan dan bebas vendor lock-in.",
      },
      {
        title: "RBAC & Audit Trail",
        subtitle:
          "Pemisahan hak akses per jabatan (Owner, Manager, Admin, Kasir) lengkap dengan pencatatan log aktivitas.",
      },
      {
        title: "Server-Side Validation",
        subtitle:
          "Validasi input, sanitasi payload, dan anti formula injection menjaga integritas angka transaksi dan stok.",
      },
      {
        title: "Secret Isolation",
        subtitle:
          "API key WhatsApp dan token rahasia disimpan di PropertiesService terisolasi, tidak pernah tampil di client-side.",
      },
      {
        title: "Terhubung Google Workspace",
        subtitle:
          "Sinkron otomatis dengan Gmail, Drive, Docs invoice, Calendar deadline, dan notifikasi WhatsApp.",
      },
      {
        title: "Dirancang Spesialis AI Kami",
        subtitle:
          "Alur UI dibuat sederhana mengikuti kebiasaan kerja tim di lapangan agar adopsi langsung mulus.",
      },
      {
        title: "Biaya Jauh Lebih Efisien",
        subtitle:
          "Fungsionalitas setara software ERP ringan dengan investasi sekali bangun yang masuk akal untuk UMKM.",
      },
    ],
    gasShowcases: [
      {
        title: "Shoe Laundry Management",
        image: "/GAS/BusinessShoeLaundry.png",
      },
      {
        title: "Fashion Retail POS",
        image: "/GAS/BusinessFashion-V2.png",
      },
      {
        title: "Digital Reseller App",
        image: "/GAS/BusinessAppPremium-V2.png",
      },
      {
        title: "F&B Business Management",
        image: "/GAS/BusinessFnB-V2.png",
      },
    ],
    websiteShowcases: [
      {
        title: "Charcoal Pro Company Profile",
        badge: "Company Profile",
        image: "/lancom/CharcoalPro-CompanyProfile.png",
      },
      {
        title: "Paja Barbershop Booking App",
        badge: "Booking App",
        image: "/lancom/PajaBarbershop-BookingApp.png",
      },
      {
        title: "Tani Premium Landing Page",
        badge: "Landing Page",
        image: "/lancom/TaniPremium.Landing.png",
      },
    ],
    designPackages: [
      {
        title: "Logo Design",
        packages: [
          "Starter - Rp 200K, cocok untuk logo usaha baru, 3 konsep logo, all file format, dan 3x revisi",
          "Top - Rp 400K, pilihan seimbang dengan 4 konsep logo, all file format, 4x revisi, dan 3D mockup",
          "Premium - Rp 750K, untuk brand yang butuh output lebih matang, 5 konsep logo, VIP support, all file format, revisi fleksibel, dan 3D mockup",
        ],
      },
      {
        title: "Brosur / Poster",
        packages: [
          "Easy - Rp 25K, 2 desain brosur atau poster promosi, all file format, dan 2x revisi",
          "Medium - Rp 50K, 3 desain, all file format, 2x revisi, dan 3D mockup untuk presentasi yang lebih menarik",
          "Hard - Rp 75K, 3 desain premium, VIP support, all file format, 3x revisi, dan 3D mockup",
        ],
      },
      {
        title: "Social Media Feeds",
        packages: [
          "Paket feeds social media dibuat custom sesuai jumlah konten, gaya visual, target campaign, dan kebutuhan CTA copywriting.",
        ],
      },
    ],
    designPackageCards: {
      bestValueLabel: "Pilihan terbaik",
      tierCtaPrefix: "Chat Paket",
      sections: [
        {
          eyebrow: "Logo",
          title: "Logo Design",
          description:
            "Pembuatan logo profesional untuk bisnis dan merek yang membutuhkan identitas visual yang kuat, mudah diingat, dan siap digunakan untuk keperluan komersial.",
          topic: "paket Logo Design",
          tiers: [
            {
              name: "Starter",
              price: "Rp 200K",
              note: "Untuk logo usaha baru",
              features: ["3 konsep logo", "All file format", "3x revisi"],
            },
            {
              name: "Top",
              price: "Rp 400K",
              note: "Paket seimbang untuk brand yang ingin tampil lebih rapi",
              featured: true,
              features: [
                "4 konsep logo",
                "All file format",
                "4x revisi",
                "3D mockup",
              ],
            },
            {
              name: "Premium",
              price: "Rp 750K",
              note: "Untuk brand yang butuh eksplorasi visual lebih matang",
              features: [
                "5 konsep logo",
                "VIP support",
                "All file format",
                "Revisi fleksibel",
                "3D mockup",
              ],
            },
          ],
        },
        {
          eyebrow: "Print & Promo",
          title: "Brosur / Poster",
          description:
            "Desain promosi untuk menu, brosur, poster, kampanye, dan materi bisnis yang dirancang jelas dan profesional.",
          topic: "paket Brosur atau Poster",
          tiers: [
            {
              name: "Easy",
              price: "Rp 25K",
              note: "Untuk kebutuhan desain promosi sederhana",
              features: ["2 desain", "All file format", "2x revisi"],
            },
            {
              name: "Medium",
              price: "Rp 50K",
              note: "Untuk materi promosi dengan kebutuhan visual lebih lengkap",
              featured: true,
              features: [
                "3 desain",
                "All file format",
                "2x revisi",
                "3D mockup",
              ],
            },
            {
              name: "Hard",
              price: "Rp 75K",
              note: "Untuk desain promosi premium dengan support ekstra",
              features: [
                "3 desain premium",
                "VIP support",
                "All file format",
                "3x revisi",
                "3D mockup",
              ],
            },
          ],
        },
      ],
      feeds: {
        eyebrow: "Social Media Feeds & AI Creative",
        title: "Paket feed dan aset konten dibuat custom sesuai target kampanye.",
        description:
          "Desain feed Instagram dan aset visual kampanye yang dikurasi profesional agar selaras dengan branding bisnis Anda dan langsung siap unggah.",
        topic: "paket feeds social media custom dengan CTA copywriting",
        cta: "Diskusikan Kebutuhan Konten",
        detailHref: "/services/socmed",
        detailLabel: "Lihat Detail Feeds",
        highlights: [
          "Jumlah konten fleksibel",
          "Arah visual brand konsisten",
          "CTA copywriting tajam",
          "File siap upload",
        ],
      },
    },
    designFaqs: [
      {
        question: "Berapa harga jasa desain logo di Digitra?",
        answer:
          "Harga jasa desain logo Digitra mulai dari Rp 200.000 untuk paket Starter yang sudah mencakup pilihan konsep, file siap pakai, dan revisi.",
      },
      {
        question: "Apakah Digitra menyediakan jasa desain feeds Instagram profesional?",
        answer:
          "Ya. Digitra menyediakan desain feeds Instagram profesional yang disesuaikan dengan warna brand, target audiens, dan CTA kampanye bisnis Anda.",
      },
      {
        question: "Berapa lama pembuatan desain brosur atau poster?",
        answer:
          "Dengan alur kerja yang terstruktur, materi desain promosi standar biasanya selesai dalam 1–3 hari kerja setelah materi dasar lengkap.",
      },
      {
        question: "Apa saja file akhir yang didapat dari layanan desain Digitra?",
        answer:
          "Anda mendapatkan file siap upload untuk media sosial, file resolusi tinggi siap cetak, serta file sumber untuk paket logo.",
      },
      {
        question: "Mengapa memilih Digitra untuk aset visual bisnis?",
        answer:
          "Kami menggabungkan kecepatan produksi modern dengan kurasi desainer berpengalaman sehingga hasilnya konsisten, profesional, dan efisien di budget UMKM.",
      },
    ],
    workflowSteps: [
      {
        title: "Bedah Kebutuhan & Scope",
        description:
          "Kami memetakan target bisnis, bottleneck operasional, atau brief proyek secara ringkas agar eksekusi langsung tepat sasaran.",
      },
      {
        title: "Eksekusi AI-Augmented Workflow",
        description:
          "Talenta Digitra menggunakan AI coding agent, automation tools, dan pipeline produksi modern untuk mempercepat pengerjaan 2–3x lipat.",
      },
      {
        title: "Kurasi & Audit Senior (Human-in-the-Loop)",
        description:
          "Tenaga ahli melakukan quality control ketat, pengecekan responsivitas, serta audit keamanan sebelum serah terima penuh ke klien.",
      },
    ],
    contactPage: {
      hero: {
        eyebrow: "Konsultasi Digitra",
        title: "Ceritakan kendala atau proyek digital bisnis Anda.",
        description:
          "Butuh talenta IT AI-augmented, website cepat jadi, atau penempatan spesialis yang paham AI untuk efisiensi bisnis & sistem GAS aman? Diskusikan bersama kami secara gratis.",
        primaryCta: "Chat via WhatsApp",
        secondaryCta: "Email Digitra",
        topic: "konsultasi proyek atau penempatan spesialis AI Digitra",
      },
      brief: {
        title: "Siapkan info singkat (opsional)",
        description:
          "Cukup kirim poin kasarnya via WhatsApp—tim kami akan bantu merapikan menjadi scope kerja dan estimasi biaya.",
        items: [
          "Kebutuhan utama (Talent / Project Cepat / Spesialis Efisiensi AI)",
          "Masalah operasional atau target bisnis saat ini",
          "Referensi website, sistem, atau visual jika ada",
          "Target waktu rilis yang diinginkan",
          "Kisaran budget agar solusi kami paling pas",
        ],
      },
      topics: {
        eyebrow: "Pilih Fokus Diskusi",
        title: "Mulai dari layanan yang paling Anda butuhkan.",
      },
      route: {
        eyebrow: "Jalur Kontak",
        title: "Pilih channel yang paling nyaman untuk Anda.",
        cards: [
          {
            title: "WhatsApp",
            action: "Buka WhatsApp Sekarang",
            topic: "konsultasi cepat",
            description:
              "Respons cepat untuk diskusi kebutuhan bisnis, demo sistem GAS & otomasi AI, serta estimasi pengerjaan.",
          },
          {
            title: "Email",
            action: siteConfig.email,
            description:
              "Cocok untuk pengiriman dokumen SOP, brief detail, lampiran file, atau kebutuhan kerja sama perusahaan.",
          },
        ],
      },
    },
    faqs: [
      {
        question: "Apa bedanya Digitra dengan agensi digital atau IT outsourcing tradisional?",
        answer:
          "Agensi tradisional biasanya butuh berminggu-minggu hanya untuk setup awal dan membebankan overhead tinggi. Di Digitra, setiap talenta bekerja dengan AI-augmented workflow sehingga fondasi teknis maupun aset kreatif selesai 2–3x lebih cepat—lalu dikurasi ketat oleh senior engineer (human-in-the-loop) agar hasilnya rapi, aman, dan bukan output AI mentah.",
      },
      {
        question: "Apa maksud penempatan Spesialis Efisiensi AI di bisnis kami?",
        answer:
          "Kami menempatkan spesialis yang benar-benar paham AI langsung di operasional tim Anda—membedah kerja admin manual di WhatsApp, rekap stok/HPP, atau bottleneck harian—lalu merancang dan memasang solusi AI-oriented yang langsung menaikkan efisiensi kerja.",
      },
      {
        question: "Bagaimana keamanan aplikasi GAS (Google Apps Script) versi Digitra?",
        answer:
          "Berbeda dengan skrip spreadsheet biasa, GAS versi keamanan tingkat tinggi dari Digitra menyimpan 100% database di Google Drive/Sheets milik Anda sendiri (zero third-party server leakage), menerapkan Role-Based Access Control (RBAC), pencatatan audit log, validasi server-side anti formula injection, serta isolasi token API di PropertiesService.",
      },
      {
        question: "Seberapa cepat pengerjaan proyek di Fast-Track Project Handling?",
        answer:
          "Landing page dan company profile selesai dalam 3–7 hari kerja setelah materi dasar siap. Untuk sistem web app atau otomasi operasional AI-oriented, umumnya rilis versi siap pakai dalam 5–14 hari kerja.",
      },
      {
        question: "Apakah source code dan kontrol sistem sepenuhnya menjadi milik klien?",
        answer:
          "Ya, 100%. Untuk proyek web dan aplikasi custom, seluruh source code kami serahkan penuh melalui GitHub atau ZIP. Untuk sistem GAS & Google Workspace, seluruh skrip dan database berada langsung di akun bisnis Anda tanpa ketergantungan vendor.",
      },
    ],
  },
  en: {
    site: {
      tagline:
        "AI-Augmented IT Talent & Rapid Digital Execution for Growing Businesses",
      footerSummary:
        "Your digital execution & IT talent partner powered by AI-augmented workflows and senior human-in-the-loop curation — 2–3x faster delivery at MSME-friendly cost.",
      availabilityBadge: "Consultation & AI Specialist Slots Open This Week",
      navCta: "Free Consultation",
      menuTitle: "Navigation",
      contactTitle: "Direct Contact",
      contactDescription:
        "Share your operational bottleneck or next digital goal. We will map the fastest, most cost-efficient execution plan.",
      contactCta: "Chat on WhatsApp",
      copyright: "All rights reserved.",
    },
    theme: {
      switchLabel: "Color mode",
      dark: "Dark",
      light: "Light",
    },
    navLinks: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/services/gas", label: "GAS Security" },
      { href: "/contact", label: "Contact" },
    ],
    whatsapp: {
      defaultTopic: "AI-augmented digital execution consultation",
      newBriefTopic: "new project or AI efficiency brief",
      startProjectLabel: "Start consultation on WhatsApp",
      chatUs: "Chat Us",
      chatWhatsApp: "Free Consultation",
      packageWebsite: "WhatsApp Website Package",
      customGas: "Custom High-Security GAS",
      askPackage: "Discuss Your Needs",
      consultViaWhatsApp: "Consult via WhatsApp",
      openWhatsApp: "Open WhatsApp",
    },
    serviceHighlights: [
      {
        title: "AI-Augmented IT Outsourcing",
        href: "/services#outsourcing",
        eyebrow: "01 · Curated Talent",
        summary:
          "Developers, automation engineers, and AI creative producers equipped with coding agents and AI pipelines—delivering 2–3x faster without heavy agency overhead.",
      },
      {
        title: "Fast-Track Project Handling",
        href: "/services#company-profile",
        eyebrow: "02 · Launch in Days",
        summary:
          "End-to-end delivery of conversion websites, web apps, and brand/video assets shipped in days or weeks instead of months.",
      },
      {
        title: "Embedded AI Efficiency Specialist",
        href: "/services/gas",
        eyebrow: "03 · AI-Oriented Ops",
        summary:
          "An AI-fluent specialist embedded into your business to audit workflows, boost team efficiency, and build practical AI-oriented solutions.",
      },
    ],
    home: {
      hero: {
        badge: "AI-Augmented Talent · Senior Engineer QA",
        titleStart: "Ship Systems, Web & Assets",
        titleMuted: "3x Faster,",
        titleEnd: "at Half the Cost.",
        description:
          "Our developers, AI efficiency specialists, and creators combine daily AI workflow speed with senior human-in-the-loop curation—clean, secure, and ready for growing businesses.",
        primaryCta: "Free Consultation",
        secondaryCta: "Explore Services",
        trustLine: "50+ Systems & Sites Live · Avg. 4–14 Day Delivery",
      },
      comparison: {
        eyebrow: "Why Digitra",
        title: "AI speed, backed by senior engineering judgment.",
        description:
          "Traditional agencies move slowly and charge steep retainers; raw AI without experienced oversight creates brittle code. Digitra delivers the best of both.",
        traditionalTitle: "Traditional Agency / Outsourcer",
        traditionalBadge: "Old Model",
        digitraTitle: "Digitra AI-Augmented Talent",
        digitraBadge: "New Standard",
        rows: [
          {
            metric: "Delivery Speed",
            traditional: "1–3 months of meetings and drawn-out handoffs",
            digitra: "4–14 business days (2–3x faster turnaround)",
          },
          {
            metric: "Cost Efficiency",
            traditional: "Heavy agency overhead and rigid retainers",
            digitra: "50–70% more efficient, tailored to MSME budgets",
          },
          {
            metric: "Quality & Security",
            traditional: "Rigid templates or unverified AI-generated bugs",
            digitra: "Human-in-the-Loop QA + senior security audit",
          },
          {
            metric: "Real Adoption",
            traditional: "Files tossed over the fence with no ops fit",
            digitra: "AI specialist works directly with your team until workflows run smoothly",
          },
        ],
      },
      pillars: {
        eyebrow: "3 Core Pillars",
        title: "One execution partner for software, automation, and digital assets.",
        description:
          "Choose the engagement model that fits your stage—dedicated AI-native talent, fast-track turnkey builds, or hands-on operational engineering.",
        featured: {
          tag: "Pillar 01 · Most Popular for Founders",
          title: "AI-Augmented IT Outsourcing",
          description:
            "On-demand developers, automation engineers, and AI video/asset creators trained on coding agents and modern AI workflows.",
          bullets: [
            "Senior-level throughput at a fraction of traditional hiring costs",
            "Native fluency with AI coding agents, automation & creative pipelines",
            "Every deliverable curated and reviewed by senior engineers",
          ],
          cta: "Request Talent",
        },
        cards: [
          {
            tag: "Pillar 02 · Days, Not Months",
            title: "Fast-Track Project Handling",
            description:
              "Turnkey company profiles, high-converting landing pages, web apps, and AI creative/video assets launched in days or weeks.",
            examples: [
              "Landing Pages & Company Profiles (3–7 days)",
              "Custom Booking, Catalog & Internal Web Apps",
              "Brand Visuals, Feeds & AI Video Production",
            ],
            href: "/services",
            cta: "View Project Packages",
          },
          {
            tag: "Pillar 03 · Embedded AI Specialist",
            title: "Embedded AI Efficiency Specialist",
            description:
              "We place an AI-fluent specialist inside your workflow to uncover manual bottlenecks, boost operational efficiency, and implement AI-oriented solutions.",
            examples: [
              "Operational bottleneck audit & AI-oriented workflow design",
              "Admin, WhatsApp Business, stock & auto-COGS automation",
              "Google Workspace & High-Security GAS integration",
            ],
            href: "/services/gas",
            cta: "Explore AI Efficiency & GAS",
          },
        ],
        showcaseTitle: "Real systems & websites actively running for clients",
        showcaseSubtitle:
          "Click any preview to inspect the live interface and production detail.",
      },
      gasSecurity: {
        eyebrow: "High-Security GAS Edition",
        title: "Google Workspace automation with zero server bills and enterprise safeguards.",
        description:
          "Runs lightly on Google Apps Script with no monthly VPS costs, engineered with strict access control and payload validation for MSME security.",
        ctaPrimary: "Consult High-Security GAS",
        ctaSecondary: "GAS Architecture",
        pillars: [
          {
            title: "Zero Third-Party Leakage",
            badge: "100% Client Owned",
            description:
              "Your database stays inside your own Google Drive & Sheets, never on third-party servers.",
          },
          {
            title: "RBAC & Audit Log",
            badge: "Access Control",
            description:
              "Strict Owner, Admin, and Cashier permission layers backed by activity audit logs.",
          },
          {
            title: "Server-Side Validation",
            badge: "Tamper Proof",
            description:
              "Input sanitization and formula-injection guards protect stock and financial ledgers.",
          },
          {
            title: "Encrypted Secret Isolation",
            badge: "PropertiesService",
            description:
              "WhatsApp API keys and webhooks stay isolated server-side, never exposed to clients.",
          },
        ],
      },
      workflow: {
        eyebrow: "How It Works (Human-in-the-Loop)",
        title: "AI accelerates the build. Senior experts guard quality and security.",
        description:
          "Four clear stages from operational discovery to production handover.",
        steps: [
          {
            step: "01",
            title: "Scope & Bottleneck Mapping",
            badge: "Day 1",
            description:
              "We translate your operational pain points or project brief into concrete deliverables, fixed timelines, and transparent pricing.",
          },
          {
            step: "02",
            title: "AI-Augmented Sprint Execution",
            badge: "2–3x Faster",
            description:
              "Our talents deploy coding agents, automation pipelines, and AI creative workflows to build clean foundations rapidly.",
          },
          {
            step: "03",
            title: "Senior Human-in-the-Loop QA",
            badge: "Quality & Security",
            description:
              "Senior engineers audit business logic, mobile/desktop responsiveness, and security safeguards before anything reaches you.",
          },
          {
            step: "04",
            title: "Production Handover & Support",
            badge: "Ready to Use",
            description:
              "Live deployment with concise team guides, full source code or Google Workspace ownership, and post-launch support.",
          },
        ],
      },
      heroStats: [
        { value: "3x", label: "Faster Execution" },
        { value: "50+", label: "Systems & Sites Live" },
        { value: "65%", label: "IT Cost Efficiency" },
        { value: "100%", label: "Senior QA Curated" },
      ],
      process: {
        eyebrow: "How We Work",
        title: "Get an AI-speed digital team with senior engineering control.",
        description:
          "We help growing businesses ship operational systems, websites, and digital assets faster at a fraction of traditional agency costs.",
        items: [
          {
            title: "Clear scope",
            text: "Requirements are mapped upfront so deliverables, workflows, and timelines stay predictable.",
          },
          {
            title: "AI Speed + Expert Curation",
            text: "AI accelerates daily implementation while senior engineers guarantee clean, secure output.",
          },
          {
            title: "Ready for your team",
            text: "Responsive, practical, and immediately usable across desktop and mobile.",
          },
        ],
      },
      serviceSection: {
        eyebrow: "Our Services",
        title: "Digital execution built for speed, margin, and real adoption.",
        exploreCta: "Explore Service",
        chips: [
          "AI IT Outsourcing",
          "Fast-Track Web & App",
          "AI-Oriented Ops",
          "High-Security GAS",
          "WhatsApp Automation",
          "Video & Brand Assets",
        ],
      },
      testimonials: {
        eyebrow: "Client Stories",
        title: "Proven in real daily MSME operations.",
        items: [
          {
            quote:
              "The automated COGS feature genuinely saved my business. Now I can track real profit every day, and every ingredient stock movement is recorded in detail. At such an accessible cost, this exceeded our expectations.",
            name: "Fahmi Rizal",
            role: "Owner, Kala Kopi Kiosk",
          },
          {
            quote:
              "This F&B management system keeps the kitchen and cashier in sync. We used to struggle calculating menu margins, and now stock deduction and costing run automatically.",
            name: "Sarah Amalia",
            role: "Operations Manager, Tropis Eatery & Space",
          },
          {
            quote:
              "Seriously impressive! The company profile design feels exclusive and nothing like a generic template. Delivery took just 4 days for 4 detailed pages at a very sensible budget.",
            name: "Andry",
            role: "Founder, tanipremium.id",
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        title: "Common questions from founders",
        cta: "Ask Digitra on WhatsApp",
      },
      closing: {
        eyebrow: "Get Started · Zero-Friction Consultation",
        title: "Ready to ship your next system or project 3x faster?",
        description:
          "Tell us about your website goals, admin/WhatsApp automation, High-Security GAS system, or AI-augmented talent needs. Initial consultation is 100% free.",
        cta: "Free Consultation via WhatsApp",
        secondaryCta: "Send Project Brief",
      },
      topics: {
        getStarted: "AI-augmented talent or project consultation",
        faq: "discussing Digitra services for my business",
        closing: "free MSME digital execution consultation",
      },
    },
    packageTabs: {
      landing: {
        label: "Landing Page",
        description:
          "Ideal for promoting a flagship offer, running paid ads, validating ideas, or building a focused high-conversion sales page.",
      },
      company: {
        label: "Company Profile",
        description:
          "A crisp, trustworthy multi-page business website built to present services, proof, and capture qualified leads.",
      },
    },
    landingPackages: [
      {
        name: "Starter",
        price: "Rp 450.000",
        label: "Landing Page",
        features: [
          "3–5 business day turnaround",
          "4 minor revisions",
          "2 major revisions",
          "Up to 4 sections",
          "Basic technical SEO",
          "Responsive mobile & laptop",
          "Client-provided copy",
          "Domain & hosting excluded",
          "Full source code via GitHub / ZIP",
          "1-month maintenance",
        ],
      },
      {
        name: "Intermediate",
        price: "Rp 950.000",
        label: "Best Value",
        featured: true,
        features: [
          "3–4 day VIP turnaround",
          "Priority support",
          "6 minor revisions",
          "2 major layout revisions",
          "Up to 7 sections",
          "Intermediate SEO",
          "Responsive mobile & laptop",
          "Refined UI interactions",
          "Conversion copywriting included",
          "Domain & hosting included (.com, .net, .online)",
          "Full source code via GitHub / ZIP",
          "3-month maintenance",
        ],
      },
    ],
    companyProfilePackages: [
      {
        name: "Starter",
        price: "Rp 900.000",
        label: "Company Profile",
        features: [
          "For MSMEs and new ventures",
          "6-day turnaround",
          "2 minor revisions",
          "2 major layout revisions",
          "Up to 3 pages",
          "Client-provided text content",
          "Basic SEO",
          "Responsive mobile & desktop",
          "Full source code via GitHub / ZIP",
          "Domain & hosting excluded",
        ],
      },
      {
        name: "Intermediate",
        price: "Rp 1.700.000",
        label: "Best Value",
        featured: true,
        features: [
          "For growing & established companies",
          "4–7 day VIP turnaround",
          "4 minor revisions",
          "2 major revisions",
          "Up to 5 pages",
          "Professional copywriting from bullet points",
          "Refined UI & clean transitions",
          "Technical & metadata SEO",
          "Full source code via GitHub / ZIP",
          "Domain & hosting excluded",
        ],
      },
    ],
    servicesPage: {
      hero: {
        eyebrow: "Digitra Services",
        title: "Fast-track IT execution & operational systems for growing businesses.",
        description:
          "From AI-augmented IT talent outsourcing and rapid turnkey web/asset projects to embedding an AI-fluent specialist inside your business for efficiency and High-Security GAS systems.",
        chips: ["AI Outsourcing", "Fast-Track Project", "AI Efficiency & GAS"],
      },
      outsourcing: {
        eyebrow: "01 / AI-Augmented IT Outsourcing",
        title: "Curated AI-native IT talent & creators, 2–3x more productive.",
        description:
          "Ideal for founders who need reliable daily execution (Full-Stack Developers, Automation Engineers, AI Video & Asset Creators) without heavy payroll or recruiting overhead—every output verified by senior engineers.",
        highlights: [
          "Full-Stack Engineers (Next.js, React, Node/Go/Python)",
          "Automation & AI Workflow Engineers (WhatsApp, APIs, Vector DB)",
          "AI Creative & Video Producers (Remotion, brand kits, feeds)",
        ],
        cta: "Discuss Talent Needs",
      },
      gas: {
        eyebrow: "02 / AI Efficiency Specialist & GAS Apps",
        title: "AI-Oriented Solutions & High-Security Google Apps Script Systems",
        description:
          "Our AI-fluent specialists embed into your operations to boost team efficiency and ship AI-oriented workflows—backed by High-Security Google Apps Script with zero server fees, RBAC, and audit logs.",
        learnMore: "Explore GAS Architecture",
        detail: {
          eyebrow: "AI Efficiency & High-Security GAS",
          title: "AI-oriented operational systems without enterprise software cost.",
          description:
            "Designed so your team gains an AI-savvy partner who simplifies daily work—admin automation, order tracking, COGS math, and POS under strict data security.",
          imageLabel: "Digitra GAS operational dashboard",
          groups: [
            {
              title: "High-Security Architecture",
              items: [
                "100% client-owned Google Drive/Sheets data (Zero 3rd-party storage)",
                "Role-Based Access Control (Owner, Admin, Cashier) + Audit Trail",
                "Server-side sanitization & isolated secrets in PropertiesService",
              ],
            },
            {
              title: "AI-Oriented Ops Scope",
              items: [
                "Admin recap & WhatsApp Business workflow automation",
                "Real-time inventory, auto-COGS & internal POS dashboards",
                "Layered approvals & automated PDF invoice generation",
              ],
            },
            {
              title: "Production Output",
              items: [
                "Live GAS web app deployed inside client Google Workspace",
                "Short team onboarding guide & operational SOP",
                "Flexible iteration as your business scales",
              ],
            },
          ],
        },
      },
      website: {
        eyebrow: "03 / Fast-Track Project Handling",
        title: "Company Profile, Landing Page & Web Apps",
        description:
          "Conversion-oriented websites and web apps shipped in days, not months. AI workflows accelerate scaffolding while our designers and senior engineers polish responsiveness, speed, and messaging.",
        learnMore: "View Website Details",
        topic: "Fast-Track Website Company Profile and Landing Page package",
        detail: {
          eyebrow: "Website & Web App Details",
          title: "Sharp page structure built to explain value and drive leads.",
          description:
            "Built on modern Next.js with zero cookie-cutter bloat. Ideal for company profiles, ad campaigns, product catalogs, and booking apps.",
          imageLabel: "Digitra production website mockup",
          groups: [
            {
              title: "Conversion Landing Page",
              items: [
                "Focused around a single offer or paid campaign",
                "Copy directed to high-intent WhatsApp / booking CTA",
                "3–4 day turnaround with technical SEO",
              ],
            },
            {
              title: "Company Profile & Web App",
              items: [
                "Complete services, proof, and trust architecture",
                "Clean across mobile and desktop viewports",
                "Full source code transferred via GitHub / ZIP",
              ],
            },
          ],
        },
      },
      design: {
        eyebrow: "04 / Brand Assets & Creative",
        title: "Logo design, promotional materials, and consistent social feeds.",
        description:
          "Modern creative pipelines curated by experienced designers to deliver logos, brochures, posters, and social feeds ready for digital campaigns and print.",
        detail: {
          title: "Curated brand visuals built for growing business budgets.",
          description:
            "Clear briefs, relevant visual concepts, transparent revision rounds, and full commercial-ready final files.",
        },
      },
      workflow: {
        eyebrow: "Execution Workflow",
        title: "Fast via AI, polished via senior engineering review.",
      },
      faq: {
        eyebrow: "FAQ",
        title: "Before we start",
      },
      recommendation: {
        title: "Not sure which service or package fits best?",
        description:
          "Send a short brief or explain your bottleneck—we will recommend the fastest, most cost-effective route.",
        cta: "Free Consultation",
      },
    },
    gasExamples: [
      {
        title: "Food & Beverage Management App",
        badge: "F&B + Auto COGS",
        image: "/GAS/BusinessFnB-V2.png",
        description:
          "Real-time kitchen-cashier sync, automated COGS (HPP), ingredient stock control, and integrated POS on Google Workspace.",
        button: "Ask for details",
      },
      {
        title: "Premium Account Reseller App",
        badge: "Reseller & Billing",
        image: "/GAS/BusinessAppPremium-V2.png",
        description:
          "Customer tracking, automated renewal reminders, strict staff role permissions (RBAC), and accurate profit reporting.",
        button: "Ask for details",
      },
      {
        title: "Shoe Laundry Management App",
        badge: "8-Stage Tracker",
        image: "/GAS/BusinessShoeLaundry.png",
        description:
          "Fast POS entry, 8-stage status tracker, deadline calendar, customer invoice links, and full activity audit logs.",
        button: "Ask for details",
      },
    ],
    gasProblems: {
      eyebrow: "Operational Bottlenecks",
      title: "When manual tracking starts leaking profit.",
      description:
        "Orders scattered across WhatsApp chats, out-of-sync stock, guessed COGS margins, and unprotected spreadsheets anyone can accidentally overwrite.",
      items: [
        {
          title: "Scattered Data",
          description:
            "Critical records sit across paper notes, chat threads, and multiple files with no single source of truth.",
        },
        {
          title: "Unprotected Spreadsheets",
          description:
            "Staff editing raw sheet cells directly with no role restrictions (RBAC) or change audit trail.",
        },
        {
          title: "Time-Consuming Recaps",
          description:
            "Admins waste hours copying invoices, checking order stages manually, and compiling daily reports.",
        },
        {
          title: "Blind Spots on Profit",
          description:
            "Owners cannot quickly see net margin, ingredient waste, or operational bottlenecks in real time.",
        },
      ],
    },
    gasAudience: {
      eyebrow: "Best Fit",
      title: "Secure internal systems for growing teams.",
      description:
        "Embedded AI Efficiency & High-Security GAS fits MSMEs, F&B outlets, laundry/retail services, distributors, and operations teams seeking efficiency without steep SaaS fees.",
      note:
        "You do not need a giant ERP overnight. Our AI specialist tackles your single highest-impact bottleneck first.",
      items: [
        {
          title: "Manual / paper workflows",
          description:
            "Smooth transition from paper receipts to a clean internal web app your cashier and admin love using.",
        },
        {
          title: "WhatsApp-heavy teams",
          description:
            "Structure incoming orders, reminders, approvals, and automated notifications cleanly.",
        },
        {
          title: "Excel / Sheets teams",
          description:
            "Upgrade raw spreadsheets into validated web interfaces with role access and tamper-proof logic.",
        },
        {
          title: "Owners demanding data ownership",
          description:
            "Data stays 100% in your company Google Drive—zero vendor lock-in or recurring VPS bills.",
        },
      ],
    },
    gasBenefits: [
      {
        title: "Zero Server Overhead",
        subtitle:
          "Runs natively on Google Cloud / Workspace infrastructure with no monthly VPS or database hosting bills.",
      },
      {
        title: "100% Client Data Ownership",
        subtitle:
          "All Sheets databases and Drive files remain inside your own business account with zero lock-in.",
      },
      {
        title: "RBAC & Audit Trail",
        subtitle:
          "Role separation across Owner, Manager, Admin, and Cashier backed by activity logs.",
      },
      {
        title: "Server-Side Validation",
        subtitle:
          "Payload sanitization and formula-injection protection safeguard transaction and stock integrity.",
      },
      {
        title: "Encrypted Secret Isolation",
        subtitle:
          "WhatsApp API keys and webhooks stay isolated in PropertiesService, never leaked to client HTML.",
      },
      {
        title: "Connected to Google Workspace",
        subtitle:
          "Native sync with Gmail, Drive, Docs invoices, Calendar deadlines, and WhatsApp alerts.",
      },
      {
        title: "Crafted by AI Specialists",
        subtitle:
          "Workflows match how your staff already operates so adoption happens on day one.",
      },
      {
        title: "Superior ROI for MSMEs",
        subtitle:
          "Lightweight ERP capabilities at a practical one-time build investment.",
      },
    ],
    gasShowcases: [
      {
        title: "Shoe Laundry Management",
        image: "/GAS/BusinessShoeLaundry.png",
      },
      {
        title: "Fashion Retail POS",
        image: "/GAS/BusinessFashion-V2.png",
      },
      {
        title: "Digital Reseller App",
        image: "/GAS/BusinessAppPremium-V2.png",
      },
      {
        title: "F&B Business Management",
        image: "/GAS/BusinessFnB-V2.png",
      },
    ],
    websiteShowcases: [
      {
        title: "Charcoal Pro Company Profile",
        badge: "Company Profile",
        image: "/lancom/CharcoalPro-CompanyProfile.png",
      },
      {
        title: "Paja Barbershop Booking App",
        badge: "Booking App",
        image: "/lancom/PajaBarbershop-BookingApp.png",
      },
      {
        title: "Tani Premium Landing Page",
        badge: "Landing Page",
        image: "/lancom/TaniPremium.Landing.png",
      },
    ],
    designPackages: [
      {
        title: "Logo Design",
        packages: [
          "Starter - Rp 200K, ideal for new business logos, 3 concepts, all formats, and 3 revisions",
          "Top - Rp 400K, balanced choice with 4 concepts, all formats, 4 revisions, and 3D mockup",
          "Premium - Rp 750K, 5 concepts, VIP support, all formats, flexible revisions, and 3D mockup",
        ],
      },
      {
        title: "Brochure / Poster",
        packages: [
          "Easy - Rp 25K, 2 promotional designs, all formats, and 2 revisions",
          "Medium - Rp 50K, 3 designs, all formats, 2 revisions, and 3D mockup",
          "Hard - Rp 75K, 3 premium designs, VIP support, all formats, 3 revisions, and 3D mockup",
        ],
      },
      {
        title: "Social Media Feeds",
        packages: [
          "Custom feed packages tailored to your content volume, brand direction, and campaign CTA goals.",
        ],
      },
    ],
    designPackageCards: {
      bestValueLabel: "Best value",
      tierCtaPrefix: "Chat Package",
      sections: [
        {
          eyebrow: "Logo",
          title: "Logo Design",
          description:
            "Clean, memorable commercial brand logos tailored for growing businesses.",
          topic: "Logo Design package",
          tiers: [
            {
              name: "Starter",
              price: "Rp 200K",
              note: "For new business logos",
              features: ["3 logo concepts", "All file formats", "3 revisions"],
            },
            {
              name: "Top",
              price: "Rp 400K",
              note: "Balanced package for a sharper brand identity",
              featured: true,
              features: [
                "4 logo concepts",
                "All file formats",
                "4 revisions",
                "3D mockup",
              ],
            },
            {
              name: "Premium",
              price: "Rp 750K",
              note: "Deeper visual exploration & priority care",
              features: [
                "5 logo concepts",
                "VIP support",
                "All file formats",
                "Flexible revisions",
                "3D mockup",
              ],
            },
          ],
        },
        {
          eyebrow: "Print & Promo",
          title: "Brochure / Poster",
          description:
            "Promotional menus, brochures, posters, and campaign flyers built for clarity.",
          topic: "Brochure or Poster package",
          tiers: [
            {
              name: "Easy",
              price: "Rp 25K",
              note: "For lightweight promotional needs",
              features: ["2 designs", "All file formats", "2 revisions"],
            },
            {
              name: "Medium",
              price: "Rp 50K",
              note: "More complete visual presentation",
              featured: true,
              features: ["3 designs", "All file formats", "2 revisions", "3D mockup"],
            },
            {
              name: "Hard",
              price: "Rp 75K",
              note: "Premium promo designs with extra support",
              features: [
                "3 premium designs",
                "VIP support",
                "All file formats",
                "3 revisions",
                "3D mockup",
              ],
            },
          ],
        },
      ],
      feeds: {
        eyebrow: "Social Media Feeds & AI Creative",
        title: "Custom feed packages built around your campaign goals.",
        description:
          "Curated social media feeds and campaign assets aligned with your brand identity and ready to publish.",
        topic: "custom social media feed package with CTA copywriting",
        cta: "Discuss Content Needs",
        detailHref: "/services/socmed",
        detailLabel: "See Feed Details",
        highlights: [
          "Flexible content volume",
          "Consistent brand direction",
          "Conversion CTA copy",
          "Ready-to-upload files",
        ],
      },
    },
    designFaqs: [
      {
        question: "How much does logo design cost at Digitra?",
        answer:
          "Digitra logo design starts at Rp 200.000 for Starter, including multiple concepts, commercial file formats, and revisions.",
      },
      {
        question: "Does Digitra design Instagram feeds?",
        answer:
          "Yes, we design cohesive Instagram feeds tailored to your brand palette, audience, and campaign CTAs.",
      },
      {
        question: "How fast are brochures or posters delivered?",
        answer:
          "Standard promotional assets ship within 1–3 business days once your brief and product photos are ready.",
      },
      {
        question: "Which final files do I receive?",
        answer:
          "Upload-ready social formats, print-ready high-resolution files, plus full source vector formats for logo packages.",
      },
      {
        question: "Why choose Digitra for creative assets?",
        answer:
          "We combine modern production velocity with experienced design curation—clean, reliable, and priced for growing businesses.",
      },
    ],
    workflowSteps: [
      {
        title: "Scope & Bottleneck Audit",
        description:
          "We map your business goals, operational bottlenecks, or project brief into clear deliverables.",
      },
      {
        title: "AI-Augmented Execution",
        description:
          "Digitra talents use AI coding agents, automation tools, and modern production workflows for 2–3x speed.",
      },
      {
        title: "Senior Human-in-the-Loop QA",
        description:
          "Senior experts audit quality, mobile/desktop responsiveness, and security before full handover.",
      },
    ],
    contactPage: {
      hero: {
        eyebrow: "Consult Digitra",
        title: "Tell us what your business needs next.",
        description:
          "Looking for AI-augmented IT talent, fast-track websites/apps, or an embedded AI specialist to boost efficiency with High-Security GAS? Start with a free consultation.",
        primaryCta: "Chat on WhatsApp",
        secondaryCta: "Email Digitra",
        topic: "Digitra project or AI efficiency consultation",
      },
      brief: {
        title: "Quick brief checklist (optional)",
        description:
          "Bullet points on WhatsApp are enough—we will help structure the scope and estimate.",
        items: [
          "Primary need (Talent / Fast-Track Project / AI Efficiency Specialist)",
          "Current operational bottleneck or business target",
          "Website, system, or visual references if any",
          "Desired launch timeline",
          "Target budget range",
        ],
      },
      topics: {
        eyebrow: "Choose Focus",
        title: "Start from the service you need.",
      },
      route: {
        eyebrow: "Contact Channels",
        title: "Pick the channel that fits your brief.",
        cards: [
          {
            title: "WhatsApp",
            action: "Open WhatsApp Now",
            topic: "quick consultation",
            description:
              "Fastest channel to discuss needs, preview GAS & AI workflow demos, and get clear estimates.",
          },
          {
            title: "Email",
            action: siteConfig.email,
            description:
              "Ideal for sending SOP documents, long briefs, attachments, or formal company proposals.",
          },
        ],
      },
    },
    faqs: [
      {
        question: "How is Digitra different from traditional digital agencies or outsourcers?",
        answer:
          "Traditional agencies move slowly and carry high overhead. Every Digitra talent uses AI-augmented workflows to ship foundations 2–3x faster—while senior engineers curate and audit every output (human-in-the-loop) so it is clean, secure, and never raw AI slop.",
      },
      {
        question: "What does Embedded AI Efficiency Specialist mean?",
        answer:
          "We place an AI-fluent specialist directly alongside your team to inspect manual bottlenecks—WhatsApp recaps, stock/COGS math, or daily admin—and implement practical AI-oriented solutions that immediately raise efficiency.",
      },
      {
        question: "How secure is Digitra's High-Security GAS edition?",
        answer:
          "Unlike casual spreadsheet scripts, our High-Security GAS keeps 100% of your data inside your Google Drive/Sheets (zero third-party server leakage), enforces Role-Based Access Control (RBAC), records audit logs, validates inputs server-side against formula injection, and isolates API tokens inside PropertiesService.",
      },
      {
        question: "How fast are Fast-Track projects delivered?",
        answer:
          "Landing pages and company profiles typically launch in 3–7 business days after materials are ready. Custom web apps or AI-oriented operational automations usually ship in 5–14 business days.",
      },
      {
        question: "Do I own 100% of the source code and data?",
        answer:
          "Yes. Web and custom app projects deliver complete source code via GitHub or ZIP. GAS & Google Workspace automations live directly inside your own business account with zero vendor lock-in.",
      },
    ],
  },
} as const;

export function whatsappLink(topic: string, language: Language = "id") {
  const message =
    language === "id"
      ? `Halo Digitra, saya ingin konsultasi tentang ${topic}.`
      : `Hello Digitra, I would like to consult about ${topic}.`;

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
}

export const navLinks = siteCopy.id.navLinks;
export const serviceHighlights = siteCopy.id.serviceHighlights;
export const heroStats = siteCopy.id.home.heroStats;
export const testimonials = siteCopy.id.home.testimonials.items;
export const gasExamples = siteCopy.id.gasExamples;
export const landingPackages = siteCopy.id.landingPackages;
export const companyProfilePackages = siteCopy.id.companyProfilePackages;
export const designPackages = siteCopy.id.designPackages;
export const workflowSteps = siteCopy.id.workflowSteps;
export const faqs = siteCopy.id.faqs;
