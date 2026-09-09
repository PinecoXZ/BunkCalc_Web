<div align="center">

# 🌐 BunkCalc — Landing Page

### _The official product website for BunkCalc._

[![Version](https://img.shields.io/badge/version-2.2.1-blue?style=for-the-badge)](https://github.com/PinecoXZ/BunkCalc_Web)
[![Version](https://img.shields.io/badge/version-2.2.2-blue?style=for-the-badge)](https://github.com/PinecoXZ/BunkCalc_Web)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

A **modern, responsive, and secure** marketing website that lets students learn about BunkCalc v2.2.1 and download the Android APK directly.
A **modern, responsive, and secure** marketing website that lets students learn about BunkCalc v2.2.2 and download the Android APK directly.

---

</div>

## ✨ Pages

| Page | Route | Description |
|---|---|---|
| 🏠 **Home** | `/` | Hero section, v2.2.1 feature showcase, phone mockup, and direct download CTA |
| 🏠 **Home** | `/` | Hero section, v2.2.2 feature showcase, phone mockup, and direct download CTA |
| 🛟 **Support** | `/support` | Setup guide and frequently asked questions |
| 🔏 **Privacy** | `/privacy` | Full privacy policy detailing the zero-collection and on-device biometric architecture |
| 📜 **Terms** | `/terms` | Terms of service |

---

## 🎯 Highlights

- **🎨 Premium Design** — Dark mode support, glassmorphism navbar, smooth Framer Motion animations, and a phone mockup hero section
- **📱 Mobile-First** — Fully responsive from 320px phones to wide desktop displays
- **⚡ Lightning Fast** — Static site with <2KB HTML, ~32KB CSS, ~389KB JS (gzipped: ~123KB total)
- **🔒 Security Hardened** — Strict Content Security Policy, no external scripts, no tracking
- **📦 Direct APK Download** — The APK is served directly from `/bunkcalc.apk` — no app store needed
- **🧭 SPA Navigation** — React Router with smooth scroll-to-hash support and scroll restoration
- **Hero Phone Mockup**: Interactive, responsive CSS-based Android phone mockup showcasing the live app UI.
- **Biometric Security Spotlight**: Visual cards explaining the hardware-level Fingerprint & PIN security architecture.
- **Features Showcase**: 9 modular feature cards highlighting quick marking, QR timetable sharing, weekly strategy, holiday management, and export options.
- **Version Badges**: Live dynamic badges showing `v2.2.2` release status with smooth animations.
- **Direct APK Download**: One-click download of the signed Android APK (`/bunkcalc.apk`) with security verification badges.
- **Theme Support**: Seamless light, dark, and OLED-friendly design matching the mobile app's look and feel.
- **Full Responsive Layout**: Mobile-first design that looks stunning on phones, tablets, and wide monitors.

---

## 🏗️ Tech Stack
## 🏗️ Architecture

```
Framework      React 19 + TypeScript 6
Styling        Tailwind CSS 4 (Vite plugin)
Animations     Framer Motion 12
Icons          Lucide React
Routing        React Router DOM 7
Build          Vite 8
```

---

## 📂 Project Structure

```
landing-page-pro/
├── public/                     # Static assets
│   ├── bunkcalc.apk            # Downloadable Android APK
│   ├── version.json            # v2.2.1 OTA update definition
│   ├── version.json            # v2.2.2 OTA update definition
│   ├── favicon.png             # 32×32 favicon (BunkCalc logo)
│   ├── icon-192.png            # PWA icon
│   ├── icon-512.png            # Large icon
│   └── apple-touch-icon.png    # iOS Safari home screen icon
├── src/
│   ├── components/             # Shared UI components
│   │   ├── Navbar.tsx             # Fixed glassmorphism navigation bar
│   │   └── Footer.tsx             # 4-column footer with links
│   ├── pages/                  # Route-level page components
│   │   ├── Home.tsx               # Hero + v2.2.1 features grid + banner CTA
│   │   ├── Home.tsx               # Hero + v2.2.2 features grid + banner CTA
│   │   ├── Support.tsx            # Setup guide + FAQ
│   │   ├── Privacy.tsx            # Privacy policy (v2.2.1)
│   │   └── Terms.tsx              # Terms of service (v2.2.1)
│   │   ├── Privacy.tsx            # Privacy policy (v2.2.2)
│   │   └── Terms.tsx              # Terms of service (v2.2.2)
│   ├── assets/                 # Bundled assets
│   │   └── hero.png               # Hero section image
│   ├── App.tsx                 # Root layout + router
│   ├── App.css                 # App-level styles
│   ├── main.tsx                # React entry point
│   └── index.css               # Tailwind imports + global styles
├── index.html                  # HTML entry (with CSP + favicons)
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
└── .gitignore
├── package.json                # Dependencies + build scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite bundler config
```

---

## 🚀 Getting Started
## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 20
- **npm** ≥ 10
- **Node.js**: `v18+` (recommended: `v20+`)
- **npm**: `v9+`

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd landing-page-pro
# Clone the repository
git clone https://github.com/PinecoXZ/BunkCalc_Web.git
cd BunkCalc_Web

# 2. Install dependencies
# Install dependencies
npm install

# 3. Start the dev server
# Start the development server
npm run dev
```

The site will be available at `http://localhost:5173`.
The site will be running at `http://localhost:5173`.

### Production Build

```bash
# Build for production
# Typecheck and bundle for production
npm run build

# Preview the production build
# Preview the production build locally
npm run preview
```

---
The output bundle is generated in the `dist/` directory, ready for deployment to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## 🔒 Security

Even as a static marketing page, security best practices are enforced:

| Layer | Implementation |
|---|---|
| **Content Security Policy** | Strict CSP `<meta>` tag — only self-hosted scripts, styles, and assets are allowed |
| **Referrer Policy** | `no-referrer-when-downgrade` prevents leaking sensitive headers |
| **No External Scripts** | Zero third-party analytics, tracking pixels, or ad networks |
| **No User Input** | The site has no forms, text fields, or API endpoints — zero injection surface |
| **No Secrets** | The site is fully static with no backend, API keys, or tokens |
| **Git Hygiene** | `.gitignore` blocks `.env` files, OS junk (`Thumbs.db`, `.DS_Store`), and build artifacts |

---

## 📋 Scripts
## 🛡️ Security & Performance

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview the production build locally |
- **Zero External Trackers**: No Google Analytics, no Facebook Pixel, no third-party telemetry scripts.
- **Content Security Policy (CSP)**: Strict headers protecting against XSS and unauthorized script injection.
- **Pure Vector UI**: All icons are loaded from `lucide-react` (zero heavy raster assets, instant loading).
- **Sub-Second Load Times**: Powered by Vite 8 with code-splitting and asset compression.

---

## 🔗 Relationship to BunkCalc App
## 📱 Relation to Mobile App

This landing page is the **public-facing website** for the [BunkCalc mobile app].

| Concern | Landing Page | Mobile App |
|---|---|---|
| **Purpose** | Marketing + APK download | The actual attendance tracker |
| **Platform** | Web (any browser) | Android (Capacitor) |
| **Data** | None — fully static | Local-only (Preferences API) |
| **Version** | `2.2.1` | `2.2.1` |
| **Version** | `2.2.2` | `2.2.2` |

---

## 📄 License

This project is **private** and not open-source. All rights reserved.

---

<div align="center">

**The front door to BunkCalc — designed to impress, built to convert.**

`v2.2.1` · Developed by [PinecoXZ](https://github.com/PinecoXZ)
`v2.2.2` · Developed by [PinecoXZ](https://github.com/PinecoXZ)

</div>
