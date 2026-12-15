import type { ProjectDetailPageData } from "@/app/_types/project-detail";
import { smartKandangNdaSpec } from "./experience-data";

export const smartKandangProjectData: ProjectDetailPageData = {
  sectionLabel: "Detail",
  projectName: "SmartKandang",
  backHref: "/projects",
  backLabel: "Back to Projects",
  visualMode: "nda-schematic",
  ndaSpec: smartKandangNdaSpec,
  navLinks: [
    { label: "Overview", href: "#overview" },
    { label: "Challenge", href: "#challenge" },
    { label: "Pipeline", href: "#pipeline" },
    { label: "Stack", href: "#stack" },
    { label: "Capabilities", href: "#capabilities" },
  ],
  hero: {
    tags: [
      "Web & Mobile",
      "Modular Architecture",
      "Chatbot Integration",
      "Isolated DevOps",
    ],
    title: "SmartKandang: Platform Pemantauan Telemetri Suhu, Kelembapan, dan Gas Amonia Kandang Ayam",
    description:
      "Platform website dan aplikasi mobile Android untuk memantau suhu, kelembapan, serta gas amonia kandang ayam secara real-time dengan antarmuka nyaman dibaca, riwayat grafik per rentang tanggal, notifikasi threshold desktop dan handphone, integrasi chatbot, serta DevOps Control Plane terisolasi. Tangkapan layar UI dirahasiakan sesuai NDA perusahaan.",
    image: {
      src: "",
      alt: "SmartKandang Web, Mobile Android, and Isolated DevOps Architecture Topology",
    },
    metrics: [
      { label: "NestJS Modules", value: "15" },
      { label: "Flutter Providers", value: "14" },
      { label: "Rollback Policy", value: "0-Retry" },
      { label: "Ops DB Models", value: "11" },
    ],
    primaryAction: { label: "", href: "" },
    secondaryAction: { label: "", href: "" },
  },
  overview: {
    title: "Telemetri Real-Time Lintas Platform & Ops Terisolasi",
    lead: "SmartKandang memudahkan peternak memantau suhu, kelembapan, dan kadar gas amonia secara real-time lewat browser desktop maupun aplikasi Android, lengkap dengan peringatan otomatis saat sensor melewati batas aman.",
    pillars: [
      {
        tag: "Web",
        title: "Dashboard & DevOps UI",
        summary:
          "Next.js App Router (route-groups) untuk telemetri real-time, grafik rentang tanggal, chatbot kandang, dan kontrol rilis.",
      },
      {
        tag: "Android",
        title: "Mobile Parity & Alert",
        summary:
          "Flutter Layered Architecture dengan 14 domain Provider, GetIt DI, dan notifikasi threshold langsung via FCM.",
      },
      {
        tag: "Backend",
        title: "Modular Domain API",
        summary:
          "NestJS 15 modul domain di atas PostgreSQL agar telemetri, alert, dan integrasi AI tetap terpisah rapi.",
      },
      {
        tag: "DevOps",
        title: "Isolated Control Plane",
        summary:
          "Stack Docker terpisah (docker-compose.ops.yml) dan Cloudflare Tunnel agar rollback tetap berjalan meski aplikasi utama crash.",
      },
    ],
    paragraphs: [
      "SmartKandang memudahkan peternak memantau suhu, kelembapan, dan kadar gas amonia secara real-time lewat browser desktop maupun aplikasi Android, lengkap dengan peringatan otomatis saat sensor melewati batas aman.",
    ],
  },
  challenge: {
    title: "Konsistensi State Lintas Platform & Isolasi Siklus Rilis Produksi",
    problem:
      "Memisahkan komponen pemantauan real-time, grafik riwayat tanggal, dan state autentikasi di web serta Android rawan memicu ketergantungan antar-fitur. Di sisi operasional, menaruh pipeline deploy pada container atau database yang sama dengan aplikasi utama berisiko melumpuhkan rollback saat crash loop, sementara GHCR membatasi build minutes dan kuota.",
    solution:
      "Saya membagi batas domain secara tegas: 15 modul fitur di NestJS, route-group modular di Next.js, serta Layered Architecture dengan 14 ChangeNotifier Providers dan GetIt di Flutter. Untuk rilis, DevOps Center diisolasi ke stack docker-compose.ops.yml dan database smartkandang_ops (11 model Prisma) bersama devops-agent Pure Node.js ESM dan Zero-GHCR Git Runner lokal.",
    bullets: [
      "Fault Isolation & 0-Retry Auto-Rollback: Stack dan database terpisah dengan Mutex Lock memastikan rollback otomatis ke versi stabil saat healthcheck gagal.",
      "Zero-GHCR Git Runner & Pure Node.js Agent: Agen ESM tanpa dependensi npm menarik source via git pull, menjalankan docker compose build lokal, dan mengalirkan live 4-stage stepper ke UI.",
      "Pure-MQTT Chunked OTA & Defense-in-Depth: Pengiriman chunk 1.024 byte bervalidasi 0xE9 + SHA-256 ke dual-bank ESP32, dilindungi Unified SSO SUPERADMIN, Operator PIN Guard (bcrypt), dan Ephemeral PAT.",
    ],
    result:
      "Platform pemantauan berjalan konsisten antara web dan Android dengan alur rilis dan pemulihan mandiri yang dapat diuji lebih dulu melalui toggle simulateHealthcheckFail sebelum deploy nyata.",
    flowSimulation: {
      heading: "Release & auto-rollback proof",
      description:
        "Bandingkan alur rilis normal dengan mekanisme pemulihan otomatis saat toggle simulateHealthcheckFail diaktifkan di DevOps Control Plane.",
      normalLabel: "Normal release",
      failureLabel: "Simulate healthcheck fail",
      normalSteps: [
        {
          step: "01",
          label: "Git pull & lock",
          status: "ok",
          detail:
            "devops-agent Pure Node.js ESM mengunci Mutex Lock dan menarik commit terbaru dengan Ephemeral PAT.",
        },
        {
          step: "02",
          label: "Local Docker build",
          status: "ok",
          detail:
            "Zero-GHCR Git Runner membangun image lokal tanpa memakai kuota build minutes atau container registry eksternal.",
        },
        {
          step: "03",
          label: "Healthcheck probe",
          status: "ok",
          detail:
            "Container baru lolos pengecekan healthcheck pada stack utama sementara stack ops tetap terisolasi.",
        },
        {
          step: "04",
          label: "Production active",
          status: "ok",
          detail:
            "Traffic Cloudflare Tunnel melayani rilis baru, status dicatat ke database smartkandang_ops, dan lock dilepas.",
        },
      ],
      failureSteps: [
        {
          step: "01",
          label: "Git pull & lock",
          status: "ok",
          detail:
            "devops-agent mengunci Mutex Lock dan mencatat snapshot revisi stabil terakhir di database smartkandang_ops.",
        },
        {
          step: "02",
          label: "Local Docker build",
          status: "ok",
          detail:
            "Image rilis kandidat selesai dibangun lokal dan dijalankan untuk verifikasi pra-tayang.",
        },
        {
          step: "03",
          label: "Healthcheck failed",
          status: "fail",
          detail:
            "simulateHealthcheckFail (atau crash boot nyata) memicu kegagalan probe; kebijakan 0-Retry langsung menghentikan rilis.",
        },
        {
          step: "04",
          label: "0-Retry auto-rollback",
          status: "recover",
          detail:
            "Control Plane di docker-compose.ops.yml tetap hidup dan otomatis mengembalikan layanan ke versi stabil terakhir.",
        },
      ],
    },
  },
  techStack: [
    {
      category: "Web Frontend",
      name: "Next.js, React & Tailwind CSS",
      usage:
        "Membangun antarmuka dashboard pemantauan real-time, filter riwayat sensor berbasis rentang tanggal dengan grafik akurat, halaman chatbot kondisi kandang, serta UI DevOps Control Plane menggunakan struktur route-group ((auth), (dashboard), (public)) dan api/ proxy SSO.",
    },
    {
      category: "Mobile Android",
      name: "Flutter, GetIt & 14 Domain Providers",
      usage:
        "Mengimplementasikan Layered Architecture (app/di, core/, data/, presentation/) dengan 14 ChangeNotifier Providers terpisah agar pemantauan sensor, riwayat tanggal, grafik, dan chat kondisi kandang di Android setara dengan versi web.",
    },
    {
      category: "Backend Modular",
      name: "NestJS & PostgreSQL",
      usage:
        "Mengelola 15 modul domain terpisah (admin, ai, alerts, audit, auth, coops, devices, edge-sync, health, ingestion, mqtt, notifications, public, telemetry, users) beserta common/ layer dan penyimpanan relasional PostgreSQL.",
    },
    {
      category: "Push Notification",
      name: "Firebase (FCM)",
      usage:
        "Menghubungkan sistem peringatan threshold backend dengan Firebase Cloud Messaging untuk mengirim notifikasi real-time berbasis Android ke handphone pengguna di samping notifikasi desktop web.",
    },
    {
      category: "Container & Networking",
      name: "Docker & Cloudflare Tunnel",
      usage:
        "Mengisolasi layanan aplikasi utama dan stack control plane (docker-compose.ops.yml) dalam container terpisah, serta mengekspos layanan secara aman lintas subdomain tanpa membuka port IP publik statis melalui Cloudflare Tunnel.",
    },
    {
      category: "DevOps Agent & OTA",
      name: "Pure Node.js ESM & Pure-MQTT OTA",
      usage:
        "Menjalankan runner ringan tanpa dependensi npm eksternal (termasuk klien MQTT 3.1.1 custom) untuk Git Runner lokal, 0-Retry Auto-Rollback, serta distribusi firmware OTA tervalidasi 0xE9 dan SHA-256.",
    },
  ],
  capabilities: [
    {
      icon: "activity",
      label: "Real-Time & History",
      title: "Pemantauan Sensor & Grafik Rentang Tanggal",
      description:
        "Menampilkan telemetri suhu, kelembapan, dan gas amonia secara real-time dengan antarmuka nyaman dibaca serta penarikan riwayat data berbasis rentang tanggal dan grafik akurat.",
    },
    {
      icon: "bell",
      label: "Multi-Channel Alert",
      title: "Peringatan Threshold Desktop & Android (FCM)",
      description:
        "Mendeteksi parameter sensor yang melewati ambang batas aman dan mengirimkan peringatan otomatis ke notifikasi desktop web serta perangkat Android melalui Firebase Cloud Messaging.",
    },
    {
      icon: "layers",
      label: "Modular State",
      title: "Flutter Layered Architecture & 14 Providers",
      description:
        "Memisahkan state tiap domain ke dalam 14 ChangeNotifier Providers di atas GetIt service locator dan struktur data/core/presentation yang rapi serta mudah dirawat.",
    },
    {
      icon: "globe",
      label: "Chatbot Integration",
      title: "Integrasi Chatbot Kondisi Kandang",
      description:
        "Menghubungkan fitur chatbot interaktif ke antarmuka web dan aplikasi mobile Android agar pengguna dapat menanyakan kondisi kandang langsung dari platform.",
    },
    {
      icon: "terminal",
      label: "Fault Isolation",
      title: "Isolated DevOps Center & Zero-GHCR Runner",
      description:
        "Berjalan pada database smartkandang_ops (11 model Prisma) dan container terpisah dengan Mutex Lock, 0-Retry Auto-Rollback, Chaos Dry-Run testing, serta Git Runner lokal ber-live 4-stage stepper.",
    },
    {
      icon: "shield",
      label: "Defense-in-Depth & OTA",
      title: "Unified SSO, Ephemeral PAT & Pure-MQTT OTA",
      description:
        "Mengamankan akses rilis via SSO SUPERADMIN, Operator PIN Guard (bcrypt), Ephemeral PAT dengan sanitasi log, serta orkestrasi Pure-MQTT Chunked OTA (1.024 B/chunk, 0xE9 + SHA-256, dual-bank rollback).",
    },
  ],
  metadata: {
    role: "Fullstack Developer",
    timeline: "Agustus 2026 - Present",
    category: "Web, Mobile Android & DevOps Control",
  },
  architecture: {
    title: "Modular Application & Isolated DevOps Pipeline",
    steps: [
      {
        title: "NestJS 15-Module Core & PostgreSQL",
        body: "Backend memecah setiap domain (telemetry, alerts, ai, auth, mqtt, devices, coops) ke modul terpisah di atas PostgreSQL untuk validasi, riwayat tanggal, dan deteksi threshold.",
        highlighted: true,
      },
      {
        title: "Next.js Web & Flutter Layered Mobile",
        body: "Dashboard Next.js berbasis route-group dan aplikasi Android Flutter (GetIt + 14 Providers) menyajikan grafik telemetri serta alur chatbot yang konsisten.",
      },
      {
        title: "Desktop & Android FCM Alerting",
        body: "Saat pembacaan sensor melewati batas aman, modul alerts & notifications mendorong peringatan ke notifikasi desktop web sekaligus handphone Android via Firebase FCM.",
      },
      {
        title: "Isolated DevOps & Pure-MQTT OTA",
        body: "Control plane terpisah (Docker + Cloudflare Tunnel) mengeksekusi Zero-GHCR Git Runner, 0-Retry Auto-Rollback, Ephemeral PAT, dan distribusi chunked OTA bervalidasi SHA-256.",
        highlighted: true,
      },
    ],
  },
  footer: {
    copyrightLabel: "SMARTKANDANG WEB, MOBILE & DEVOPS CASE STUDY · NDA ARCHIVE 2026",
    links: [
      { label: "Monograph Home", href: "/" },
      { label: "All Projects", href: "/projects" },
      { label: "Experience", href: "/#experience" },
    ],
  },
};
