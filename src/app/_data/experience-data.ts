import type { ExperienceItem } from "@/app/_types/experience";
import type { NdaArchitectureSpec } from "@/app/_types/home";

export const smartKandangNdaSpec: NdaArchitectureSpec = {
  classification: "NDA RESTRICTED // UI SCREENSHOTS WITHHELD",
  scopeLabel: "WEB, MOBILE ANDROID & ISOLATED DEVOPS SCOPE",
  nodes: [
    {
      zone: "01 // WEB & NESTJS CORE",
      title: "Next.js App Router & NestJS Modular",
      detail: "15 modul domain API, pemantauan real-time, grafik rentang tanggal, dan threshold alert.",
      primary: true,
    },
    {
      zone: "02 // MOBILE & FIREBASE",
      title: "Flutter Layered & Firebase FCM",
      detail: "GetIt service locator, 14 domain Provider terpisah, dan notifikasi alert prioritas Android.",
    },
    {
      zone: "03 // CHATBOT & ALERTING",
      title: "Integrasi Chatbot & Multi-Channel Alert",
      detail: "Integrasi antarmuka tanya-jawab kondisi kandang ke web/mobile serta notifikasi desktop dan HP.",
    },
    {
      zone: "04 // ISOLATED DEVOPS CENTER",
      title: "Control Plane, Zero-GHCR & MQTT OTA",
      detail: "Stack & DB terpisah (11 model), 0-retry auto-rollback, Ephemeral PAT, Operator PIN, dan OTA.",
      primary: true,
    },
  ],
  footnote:
    "Tangkapan layar antarmuka tidak dipublikasikan karena kerahasiaan perusahaan. Topologi dan metrik merefleksikan arsitektur server, aplikasi, dan DevOps terverifikasi.",
};

export const professionalExperiences: ExperienceItem[] = [
  {
    id: "coe",
    company: "COE Integrated & Embedded System",
    institution: "Telkom University Surabaya",
    role: "Fullstack Developer",
    type: "Internship",
    period: "Agustus 2026 - Present",
    location: "Surabaya, ID",
    status: "Sedang berjalan",
    headline:
      "SmartKandang: Platform Pemantauan Telemetri Suhu, Kelembapan, dan Gas Amonia Kandang Ayam",
    summary:
      "Mengembangkan platform web dan aplikasi mobile Android untuk memantau suhu, kelembapan, serta gas amonia pada kandang ayam secara real-time. Dirancang dengan antarmuka yang bersih, nyaman dibaca, dan mudah digunakan oleh peternak maupun admin, dilengkapi riwayat grafik sensor serta chatbot untuk memantau kondisi kandang.",
    contributions: [
      {
        title: "Web Dashboard & Arsitektur Modular (Next.js, NestJS, PostgreSQL).",
        description:
          "Merancang dan membangun dashboard pemantauan real-time dengan NestJS Feature-Based Modular Architecture (15 modul domain) serta Next.js App Router berbasis route-group. Dilengkapi filter riwayat telemetri per rentang tanggal dengan grafik presisi, serta peringatan otomatis ke notifikasi desktop dan handphone saat parameter melewati ambang batas.",
      },
      {
        title: "Aplikasi Mobile Android & State Management (Flutter, Firebase).",
        description:
          "Mengembangkan aplikasi Android berarsitektur Layered Architecture dengan 14 domain Provider terpisah dan service locator GetIt untuk menjaga isolasi state. Menyediakan kapabilitas pemantauan dan riwayat data setara versi web, didukung Firebase Cloud Messaging (FCM) untuk pengiriman alert prioritas langsung ke perangkat Android.",
      },
      {
        title: "Integrasi AI Chatbot pada Web & Mobile.",
        description:
          "Mengintegrasikan layanan chatbot interaktif terkait kondisi kandang ke antarmuka web dan aplikasi Android, berfokus pada alur percakapan pengguna dan koneksi API frontend-backend tanpa menangani instalasi maupun perancangan logika inti model AI.",
      },
      {
        title: "DevOps Control Plane Terisolasi & Zero-GHCR Runner.",
        description:
          "Membangun web control plane terpisah pada stack Docker dan database mandiri (smartkandang_ops, 11 model Prisma) agar proses rilis dan 0-Retry Instant Auto-Rollback tetap berjalan meski backend utama mengalami gangguan. Dilengkapi Mutex Lock, live 4-stage stepper (fetch, build, deploy, healthcheck), serta Git Runner lokal yang menghilangkan ketergantungan kuota registry GHCR.",
      },
      {
        title: "Multi-Tier Agent, Pure-MQTT OTA & Keamanan Berlapis.",
        description:
          "Menghadirkan devops-agent Pure Node.js ESM tanpa dependensi npm eksternal serta orkestrasi Pure-MQTT Chunked OTA (validasi 0xE9 dan checksum SHA-256, dual-bank rollback, strategi rollout CANARY/ALL_ONLINE/MANUAL, serta remote diagnostics). Akses diamankan melalui Unified SSO khusus SUPERADMIN, Operator PIN Guard berbasis bcrypt, Ephemeral GitHub PAT dengan sanitasi log, serta simulasi dry-run rollback.",
      },
    ],
    metrics: [
      {
        value: "15",
        label: "NestJS Modules",
        desc: "Feature-based modular architecture per domain beserta shared common/ layer.",
      },
      {
        value: "14",
        label: "Flutter Providers",
        desc: "Layered architecture + GetIt DI dengan ChangeNotifier terisolasi per domain.",
      },
      {
        value: "0-Retry",
        label: "Auto-Rollback",
        desc: "Pemulihan instan otomatis saat healthcheck gagal, lengkap dengan Mutex Lock & dry-run chaos test.",
      },
      {
        value: "11",
        label: "Isolated Ops Models",
        desc: "Stack docker-compose.ops.yml dan database smartkandang_ops terpisah dari aplikasi utama.",
      },
      {
        value: "1.024 B",
        label: "Chunked MQTT OTA",
        desc: "Pembaruan firmware ESP32 via broker lokal bervalidasi 0xE9, SHA-256, dan dual-bank anti-brick.",
      },
      {
        value: "3-Layer",
        label: "Defense-in-Depth",
        desc: "Unified SSO khusus SUPERADMIN, Operator PIN Guard (bcrypt), dan Ephemeral PAT tanpa simpan token permanen.",
      },
    ],
    workflows: [
      "Merancang arsitektur modular lintas backend (NestJS feature modules), web (Next.js App Router route-groups), dan mobile (Flutter Layered Architecture + GetIt + 14 Providers).",
      "Mengelola siklus rilis terisolasi dengan Zero-GHCR Git Runner lokal, 4-stage deployment stepper, dan Chaos/Dry-Run testing (simulateHealthcheckFail) sebelum deploy produksi.",
      "Menjaga keamanan operasional dengan Unified SSO lintas subdomain (.smartkandang.site), Operator PIN Guard, Ephemeral PAT, dan sanitasi secret otomatis pada log.",
    ],
    techStack: [
      {
        category: "Frontend Web",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Mobile Android",
        items: ["Flutter", "Dart", "Provider (14 Domain)", "GetIt", "Firebase (FCM)"],
      },
      {
        category: "Backend & Database",
        items: ["NestJS", "Prisma ORM", "PostgreSQL"],
      },
      {
        category: "DevOps & Infrastructure",
        items: ["Docker", "Cloudflare Tunnel", "Pure Node.js ESM Agent", "Pure-MQTT OTA"],
      },
    ],
    caseStudy: {
      label: "Baca studi kasus SmartKandang",
      href: "/projects/smartkandang",
    },
  },
  {
    id: "media-inti",
    company: "CV. Media Inti Teknologi",
    institution: "",
    role: "Fullstack Developer",
    type: "Internship",
    period: "Juli - Agustus 2026",
    location: "Bandung, ID (Remote)",
    status: "Selesai",
    headline: "Quenza Conference Information System",
    summary:
      "Membangun sistem informasi konferensi bersama tim lintas disiplin, dengan fokus pada manajemen pengguna berbasis peran (RBAC), kontrol keamanan, dan portal CMS dinamis.",
    contributions: [
      {
        title: "Portal CMS dinamis & peta distribusi peserta.",
        description:
          "Membangun 15+ komponen React reusable bersama Inertia.js dan Tailwind CSS untuk administrasi konferensi serta peta interaktif sebaran peserta menggunakan Leaflet.js.",
      },
      {
        title: "Manajemen pengguna, RBAC & audit logging.",
        description:
          "Mengimplementasikan kontrol akses berbasis peran (RBAC), pengamanan sistem, pencatatan audit, dan pengujian otomatis PHPUnit untuk 4 peran pengguna pada backend Laravel.",
      },
      {
        title: "Kolaborasi lintas disiplin.",
        description:
          "Menyelaraskan implementasi dengan System Analyst, UI/UX Designer, AI Engineer, dan QA untuk menyelesaikan platform konferensi secara tepat waktu dalam periode magang 2 bulan.",
      },
    ],
    metrics: [
      { value: "4", label: "User Roles", desc: "RBAC, kontrol keamanan, audit logging, dan automated testing PHPUnit." },
      { value: "15+", label: "React Components", desc: "Komponen UI reusable beserta peta sebaran peserta berbasis Leaflet.js." },
      { value: "2 mo", label: "Time-to-Ship", desc: "Juli - Agustus 2026 (Remote)." },
    ],
    workflows: [
      "Kolaborasi lintas disiplin bersama System Analyst, UI/UX Designer, AI Engineer, dan QA Tester.",
      "Pengembangan full-stack Laravel + React (Inertia.js) dengan pengujian otomatis PHPUnit dan workflow Git.",
    ],
    techStack: [
      { category: "Frontend", items: ["React", "Inertia.js", "Tailwind CSS", "Leaflet.js"] },
      { category: "Backend & Database", items: ["Laravel", "PHP", "SQLite"] },
      { category: "Testing & Tools", items: ["PHPUnit", "Git", "GitHub", "Figma"] },
    ],
  },
];
