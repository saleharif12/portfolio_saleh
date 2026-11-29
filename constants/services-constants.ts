import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Modern Web Applications",
    description:
      "Production-grade Next.js, React & Laravel (Blade) web apps that are fast, accessible, SEO-friendly, and built to scale.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "High-converting landing pages & marketing sites",
      "Dynamic SSR web applications (Next.js & Laravel Blade)",
      "Scalable SaaS platforms & SEO-optimized portals",
    ],
  },
  {
    id: 2,
    title: "Mobile App Development",
    description:
      "Cross-platform iOS & Android mobile apps with Flutter & Dart, Clean Architecture, and native-grade 60/120 FPS performance.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Unified iOS & Android apps from one codebase via Flutter",
      "Clean Architecture & Bloc/Riverpod state management",
      "Push notifications, offline-first sync & native device features",
    ],
  },
  {
    id: 3,
    title: "Admin Panels & CMS",
    description:
      "Powerful internal tools, custom admin portals, and CMS dashboards built with Laravel Blade or React/Next.js.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "Bespoke admin dashboards tailored to business operations",
      "Interactive data tables, filters & export reporting (Excel/PDF)",
      "Enterprise auth, granular RBAC & activity audit logging",
    ],
  },
  {
    id: 4,
    title: "APIs, Backends & Servers",
    description:
      "Robust RESTful APIs & real-time WebSockets using PHP (Laravel) and Node.js with MySQL, and cloud/server management (AWS, Hostinger, Bluehost & VPS).",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Robust RESTful APIs & real-time WebSockets architecture",
      "Relational database schema design & query optimization (MySQL)",
      "Production server deployment & cloud infrastructure (AWS, Hostinger, Bluehost & VPS)",
    ],
  },
];
