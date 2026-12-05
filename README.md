<div align="center">

# 🌐 BunkCalc — Web & API

### _Official landing page & serverless proxy for BunkCalc._

[![Version](https://img.shields.io/badge/version-2.3.0-blue?style=for-the-badge)](https://github.com/PinecoXZ/BunkCalc_App)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)

Product showcase, live interactive bunk simulator, GitHub Releases APK distribution, and serverless AI scan proxy for [BunkCalc](https://github.com/PinecoXZ/BunkCalc_App).

</div>

---

## ✨ Highlights

- **Midnight Kinetic Glass UI** — Dark-first obsidian glassmorphism with responsive Light/Dark mode across mobile, tablet, and desktop.
- **Interactive Bunk & Widget Preview** — Try the live Hero simulator, native Android widget preview, and *"Can I Bunk Today?"* slider meter right in the browser.
- **Dynamic GitHub Releases Download** — All download CTAs and `/api/download` (`/bunkcalc.apk` redirect) resolve automatically to the latest release APK on `PinecoXZ/BunkCalc_App`.
- **Keyless AI Scan Proxy (`/api/scan`)** — Keeps AI vision keys strictly in Vercel server environment variables rather than inside distributed client APKs.
- **Privacy-First Analytics** — Cookieless Vercel Web Analytics for aggregate page insights with strict CSP and legal pages (`/support`, `/privacy`, `/terms`).

---

## 🏗️ Tech Stack

```text
Frontend   React 19 + TypeScript 6 + Tailwind CSS 4 + Reicon React
Routing    React Router DOM 7
Serverless Vercel Functions (api/download.ts, api/scan.ts)
Analytics  @vercel/analytics (cookieless)
Build      Vite 8 + Vitest
```

---

## 📂 Project Structure

```text
landing-page-pro/
├── api/                 # Vercel serverless functions (/api/download, /api/scan)
├── public/              # Static icons & fallback version.json (v2.3.0)
├── src/
│   ├── components/      # Navbar & Footer
│   ├── pages/           # Home, Support, Download, Privacy, Terms
│   └── lib/             # Attendance math & GitHub latest release hook
├── index.html           # Strict CSP meta & favicons
├── vercel.json          # SPA rewrites & /bunkcalc.apk redirect
└── package.json
```

---

## 🚀 Quick Start

```bash
pnpm install    # Install dependencies
pnpm dev        # Start local Vite dev server
pnpm test       # Run unit tests
pnpm lint       # Run ESLint
pnpm build      # Typecheck & bundle dist/
```

Configure `AI_API_KEY` in Vercel Environment Variables before deploying `/api/scan`.

---

<div align="center">

`v2.3.0` · Companion site for [BunkCalc_App](https://github.com/PinecoXZ/BunkCalc_App) by [PinecoXZ](https://github.com/PinecoXZ)

</div>
