<div align="center">

# 🌐 BunkCalc — Landing Page

### _The official product website for BunkCalc._

[![Version](https://img.shields.io/badge/version-2.2.7-blue?style=for-the-badge)](https://github.com/PinecoXZ/BunkCalc_Web)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

A **modern, responsive, and secure** marketing website that lets students learn about BunkCalc v2.2.7 and download the Android APK directly.

---

</div>

## ✨ Pages

| Page | Route | Description |
|---|---|---|
| 🏠 **Home** | `/` | Hero section, interactive Panic Calculator, v2.2.7 features showcase, and direct APK download |
| 🛟 **Support** | `/support` | Sideloading installation guide and frequently asked questions |
| 🔏 **Privacy** | `/privacy` | Full privacy policy detailing the zero-collection, offline-first biometric architecture |
| 📜 **Terms** | `/terms` | Student agreement and academic responsibility terms of service |

---

## 🎯 Highlights

- **🎨 Neo-Brutalist Visual Identity** — Bold high-contrast borders, offset shadows, amber accents, and Light/Dark mode themes
- **📱 Mobile-First & Responsive** — Pixel-perfect layouts adapted from 320px phones to ultrawide desktop monitors
- **⚡ Ultra Fast & Lightweight** — Static build powered by Vite 8 with optimized asset bundles and sub-second loading
- **🔒 Security Hardened** — Strict Content Security Policy (CSP), zero third-party telemetry, no analytics cookies, no tracking scripts
- **📦 Direct APK Distribution** — Direct downloads of signed Android releases (`/bunkcalc.apk`) with live version sync
- **🧭 Client-Side Routing** — React Router 7 with smooth anchor scrolling and instant page transitions
- **🧮 Interactive Panic Calculator** — Real-time bunk margin simulation directly in the browser

---

## 🏗️ Tech Stack

```
Framework      React 19 + TypeScript 6
Styling        Tailwind CSS 4 (Vite plugin)
Animations     Framer Motion 12
Icons          Reicon React
Routing        React Router DOM 7
Build          Vite 8
```

---

## 📂 Project Structure

```
landing-page-pro/
├── public/                     # Static assets
│   ├── bunkcalc.apk            # Downloadable Android APK
│   ├── version.json            # v2.2.7 OTA update definition
│   ├── favicon.png             # 32×32 favicon (BunkCalc logo)
│   ├── icon-192.png            # PWA icon
│   ├── icon-512.png            # High-res icon
│   └── apple-touch-icon.png    # iOS Safari home screen icon
├── src/
│   ├── components/             # Shared UI components
│   │   ├── Navbar.tsx             # Fixed glassmorphism navigation bar
│   │   ├── Footer.tsx             # Multi-column footer with links
│   │   └── GithubIcon.tsx         # Vector GitHub brand icon
│   ├── pages/                  # Route-level page components
│   │   ├── Home.tsx               # Hero + interactive calculator + features grid + CTA
│   │   ├── Support.tsx            # Setup guide + FAQ
│   │   ├── Privacy.tsx            # Privacy policy (v2.2.7)
│   │   └── Terms.tsx              # Terms of service (v2.2.7)
│   ├── constants.ts            # Single source of truth for APP_VERSION
│   ├── App.tsx                 # Root layout + router setup
│   ├── main.tsx                # React entry point
│   └── index.css               # Tailwind imports + global styles
├── index.html                  # HTML entry (with strict CSP + favicons)
├── package.json                # Dependencies + build scripts (v2.2.7)
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite bundler config
└── eslint.config.js
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: `v20+`
- **pnpm**: `v10+`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/PinecoXZ/BunkCalc_Web.git
cd BunkCalc_Web

# 2. Install dependencies
pnpm install

# 3. Start the dev server
pnpm dev
```

The site will be running at `http://localhost:5173`.

### Production Build

```bash
# Typecheck and bundle for production
pnpm build

# Run unit tests
pnpm test

# Preview the production build locally
pnpm preview
```

The output bundle is generated in `dist/`, ready for zero-config deployment to Vercel, Netlify, or Cloudflare Pages.

---

## 🛡️ Security & Privacy

Even as a static marketing website, security best practices are strictly enforced:

| Layer | Implementation |
|---|---|
| **Content Security Policy** | Strict CSP `<meta>` tag — only self-hosted scripts, styles, and assets are permitted |
| **Referrer Policy** | `no-referrer-when-downgrade` prevents leaking origin data |
| **Zero Trackers** | No Google Analytics, no Facebook Pixel, no telemetry scripts |
| **Client-Side Calculator Only** | No backend forms or external API endpoints — all interactive simulations run locally in the browser |
| **Zero Secrets** | 100% static client-side bundle with no backend dependencies or API keys |

---

## 📱 Relation to Mobile App

This landing page is the **public-facing web presence** for the BunkCalc mobile application:

| Concern | Landing Page (`landing-page-pro`) | Mobile App (`BunkCalc1`) |
|---|---|---|
| **Purpose** | Marketing + direct APK distribution | Attendance tracking & bunk prediction |
| **Platform** | Web (Vite + React SPA) | Android (Capacitor + React SPA) |
| **Data** | Static (no persistent state) | Local-only (Capacitor Preferences) |
| **Current Release** | `v2.2.7` | `v2.2.7` (versionCode 14) |

---

## 📄 License

This project is **private** and not open-source. All rights reserved.

---

<div align="center">

**The front door to BunkCalc — designed to impress, built to convert.**

`v2.2.7` · Developed by [PinecoXZ](https://github.com/PinecoXZ)

</div>
