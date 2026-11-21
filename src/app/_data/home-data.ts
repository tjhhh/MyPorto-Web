import type {
  NavLink,
  Project,
  ProjectTechIconMap,
  SocialLink,
  TechStackCategory,
} from "@/app/_types/home";
import { smartKandangNdaSpec } from "./experience-data";

export const allProjects: Project[] = [
  {
    title: "SmartKandang",
    slug: "smartkandang",
    description:
      "Platform website dan aplikasi mobile Android untuk pemantauan suhu, kelembapan, serta gas amonia kandang ayam secara real-time, lengkap dengan grafik riwayat tanggal, notifikasi threshold desktop & FCM Android, integrasi chatbot, dan DevOps Control Plane terisolasi (NDA).",
    image: "",
    visualMode: "nda-schematic",
    ndaSpec: smartKandangNdaSpec,
    tags: ["NextJS", "NestJS", "PostgreSQL", "Flutter", "Firebase", "Docker", "Cloudflare Tunnel"],
    type: "Web & Mobile - Telemetry & DevOps Platform",
    role: "Fullstack",
    team: "Group",
    repoUrl: null,
    liveUrl: null,
    detailHref: "/projects/smartkandang",
    coreCapabilities: [
      "Web Dashboard (Next.js, NestJS, PostgreSQL) & Mobile Android (Flutter, Firebase FCM) dengan grafik tanggal dan alert threshold",
      "Arsitektur modular: 15 modul domain NestJS, Next.js route-groups, serta Flutter Layered + GetIt & 14 Providers plus integrasi chatbot",
      "Isolated DevOps Control Plane (Zero-GHCR Git Runner, 0-Retry Auto-Rollback, Ephemeral PAT, Operator PIN, & Pure-MQTT Chunked OTA)",
    ],
  },
  {
    title: "FutsalPro",
    slug: "futsalpro",
    description:
      "Website full-stack untuk manajemen futsal dengan booking, notifikasi email, dan alur pembayaran online.",
    image: "/futsalpro/FutsalPro_TN.jpg",
    tags: ["NextJS", "Tailwind", "Supabase", "Resend", "Midtrans", "Vercel", "PostgreSQL"],
    type: "Website - Full Stack",
    role: "Fullstack",
    team: "Solo",
    repoUrl: "https://github.com/tjhhh/FutsalPro",
    liveUrl: "https://futsalpro.my.id",
    detailHref: "/projects/futsalpro",
  },
  {
    title: "RideAssist",
    slug: "rideassist",
    description:
      "Aplikasi mobile asistensi berkendara dengan arsitektur ringan untuk pengalaman real-time dan stabil.",
    image: "/rideassist/RideAssists_TN.jpg",
    tags: ["Flutter", "Firebase"],
    type: "Mobile - App Development",
    role: "App Development",
    team: "Solo",
    repoUrl: "https://github.com/tjhhh/ServiceLog-RideAssisst",
    liveUrl: null,
    detailHref: "/projects/rideassist",
  },
  {
    title: "IDAMAN-TSL",
    slug: "idaman-tsl",
    description:
      "Sistem informasi data pemanfaatan tumbuhan dan satwa liar untuk Balai Besar Konservasi Sumber Daya Alam (BBKSDA) Jawa Barat.",
    image:
      "/idamantsl/IDAMANTSL_TN.jpg",
    tags: ["NextJS", "Tailwind"],
    type: "Website - Frontend",
    role: "Frontend",
    team: "Group",
    repoUrl: null,
    liveUrl: null,
    detailHref: "/projects/idaman-tsl",
  },
  {
    title: "HikePass Mobile",
    slug: "hikepass-mobile",
    description:
      "Aplikasi mobile untuk kebutuhan pendakian dengan autentikasi, manajemen data, dan notifikasi email.",
    image: "/hikepass-mobile/Hikepass-Mobile_TN.jpg",
    tags: ["Flutter", "Supabase", "GetX", "Resend"],
    type: "Mobile - App Development",
    role: "App Development",
    team: "Group",
    repoUrl: "https://github.com/hikepassapp/hikepassApp",
    liveUrl: null,
    detailHref: "/projects/hikepass-mobile",
  },
  {
    title: "HikePass Website",
    slug: "hikepass-website",
    description:
      "Website full-stack pendukung ekosistem HikePass untuk pengelolaan data dan operasional pengguna.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80",
    tags: ["Vue", "Laravel", "NodeJS"],
    type: "Website - Full Stack",
    role: "Fullstack",
    team: "Group",
    repoUrl: "https://github.com/orgs/hikepassapp/repositories",
    liveUrl: null,
    detailHref: "/projects/hikepass-website",
  },
  {
    title: "HijauKu",
    slug: "bank-sampah",
    description:
      "Website informatif dan kalkulator daur ulang digital HijauKu untuk menyederhanakan pengelolaan sampah warga.",
    image: "/hijauku/HijauKu_TN.jpg",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    type: "Website - Frontend",
    role: "Frontend",
    team: "Group",
    repoUrl: null,
    liveUrl: "https://simplix07.github.io/bankSampah1.2/",
    detailHref: "/projects/bank-sampah",
  },
];

export const featuredProjectTitles = [
  "SmartKandang",
  "FutsalPro",
  "RideAssist",
  "IDAMAN-TSL",
  "HikePass Mobile",
  "HikePass Website",
  "HijauKu",
];

export const featuredProjects: Project[] = allProjects.filter((project) =>
  featuredProjectTitles.includes(project.title),
);

export const projectTechIcons: ProjectTechIconMap = {
  NextJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Tailwind: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  Supabase: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  Resend: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/resend.svg",
  Midtrans: "https://midtrans.com/assets/img/logo.svg",
  Vercel: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/vercel.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  NestJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "Cloudflare Tunnel": "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/cloudflare.svg",
  Flutter: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  Firebase: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  "NextJS (Server)": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  GetX: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/flutter.svg",
  Vue: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  Laravel: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  NodeJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
};

export const techStack: TechStackCategory[] = [
  {
    label: "Frontend",
    items: [
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Vue",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
      },
      {
        name: "Tailwind CSS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "HTML5",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "Bootstrap",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "Flutter",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      },
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    label: "Backend & Database",
    items: [
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "REST API",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "NestJS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
      },
      {
        name: "Firebase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      },
      {
        name: "Laravel",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
      },
      {
        name: "MySQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "Prisma",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
      },
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
    ],
  },
  {
    label: "Tools",
    items: [
      {
        name: "Figma",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "Vercel",
        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/vercel.svg",
      },
      {
        name: "Supabase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
      },
      {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg",
      },
      {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "Docker",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Cloudflare Tunnel",
        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/cloudflare.svg",
      },
      {
        name: "Linux",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
    ],
  },
];

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#tech" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const footerSocialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mffauzaannn/" },
  { label: "GitHub", href: "https://github.com/tjhhh" },
];

export const heroProfile = {
  name: "M. Fauzan",
  role: "Software Engineer",
  // Letakkan file foto diri di /public/profile.jpg (atau ganti path ini sesuai nama file foto kamu)
  image: "/fotoMe.jpg",
  location: "Bandung, ID",
};
