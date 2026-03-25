<div align="center">

# 🖥️ Arch Portfolio

### *A developer portfolio inspired by the Arch Linux desktop environment*

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io/)

<br />

> *"btw, I use Arch"* — but as a portfolio website.

A full-stack personal portfolio that transforms your browser into a fully-themed **Hyprland/GNOME desktop environment**, complete with a waybar, window frames, interactive terminal, and real-time integrations.

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎨 Desktop Environment UI
- GTK/Adwaita-style window frames
- Waybar with workspace indicators & system tray
- Control center (theme toggle, glassmorphism, brightness)
- Shutdown animation & page transitions
- Real-time clock in the status bar

</td>
<td width="50%">

### 🖥️ Interactive Terminal
- Simulated filesystem (`~/.config/`, `~/.dotfiles/`)
- Neofetch-style system info display
- Commands: `cat`, `ls`, `neofetch`, `help`
- Typing animation with cursor blink

</td>
</tr>
<tr>
<td width="50%">

### 🎵 Spotify Integration
- Real-time "Now Playing" widget
- Album art, progress bar & track info
- Auto-fallback to recently played tracks
- 30-second polling interval

</td>
<td width="50%">

### 📊 GitHub & WakaTime Stats
- Live contribution graph visualization
- Language breakdown with animated bars
- Repository showcase with stars & topics
- WakaTime coding time analytics

</td>
</tr>
</table>

---

## 🗂️ Pages

| Route | Window Style | Description |
|-------|-------------|-------------|
| `/` | **Terminal** | Hero section, neofetch, featured projects, Spotify & GitHub widgets |
| `/projects` | **Thunar File Browser** | Project showcase with filtering |
| `/resume` | **Evince PDF Viewer** | Experience timeline, education, skills & certifications |
| `/about` | **Grimoire / Profile** | Code editor-style skills visualization, contribution graph |
| `/contact` | **Mail Client** | Vim-style contact form with line/column counters |

---

## 🛠️ Tech Stack

```
┌─────────────────────────────────────────────────────┐
│  Framework    │  Next.js 16 (App Router)            │
│  UI Library   │  React 19                           │
│  Language     │  TypeScript 5                       │
│  Styling      │  Tailwind CSS v4                    │
│  Animations   │  Framer Motion 12                   │
│  Icons        │  Lucide React                       │
│  Database     │  PostgreSQL + Prisma 7              │
│  Fonts        │  JetBrains Mono · Space Grotesk     │
│  Theme        │  Catppuccin (Mocha/Latte)           │
└─────────────────────────────────────────────────────┘
```

---

## 🎨 Design System — Caelestia

Built on the **Catppuccin** color palette with full dark/light mode support:

```
🌙 Dark Mode  (Mocha)  →  #1e1e2e
☀️ Light Mode (Latte)  →  #eff1f5

🔴 Love    🟠 Gold    🌸 Rose    🟢 Pine
🔵 Foam    🟣 Iris    💙 Highlight
```

**Extras:** Glassmorphism toggle · CRT scanlines · Gradient mesh backgrounds · `prefers-reduced-motion` support

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **PostgreSQL** database
- API keys for integrations (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/devnolife/arch-portfolio.git
cd arch-portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio"

# GitHub Integration
GITHUB_TOKEN="ghp_..."
GITHUB_USERNAME="your-username"

# Spotify Integration
SPOTIFY_CLIENT_ID="..."
SPOTIFY_CLIENT_SECRET="..."
SPOTIFY_REFRESH_TOKEN="..."

# WakaTime Integration
WAKATIME_API_KEY="..."
```

### Run Development Server

```bash
# Generate Prisma client & push schema
npx prisma generate
npx prisma db push

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — your desktop environment awaits.

---

## 📁 Project Structure

```
arch-portfolio/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── (pages)/          # Route pages
│   │   ├── api/              # API routes
│   │   │   ├── contact/      # Contact form handler
│   │   │   ├── github/       # GitHub data fetcher
│   │   │   ├── spotify/      # Now playing API
│   │   │   └── wakatime/     # Coding stats API
│   │   └── layout.tsx        # Root layout
│   ├── components/
│   │   ├── layout/
│   │   │   └── Shell.tsx     # Desktop environment wrapper
│   │   ├── ui/
│   │   │   ├── index.tsx     # WindowFrame, GlassPanel, Badge, Button
│   │   │   └── TiltCard.tsx  # 3D parallax tilt effect
│   │   └── widgets/
│   │       ├── SpotifyPlayer.tsx
│   │       ├── GitHubActivity.tsx
│   │       ├── GitHubCodingStats.tsx
│   │       └── InteractiveTerminal.tsx
│   ├── lib/                  # Utilities & helpers
│   └── generated/            # Prisma client (auto-generated)
├── prisma/
│   └── schema.prisma         # Database schema
├── public/                   # Static assets
└── package.json
```

---

## 🗄️ Database Schema

```prisma
GitHubProfile    →  Cached GitHub user data
GitHubRepo       →  Repository info & stats
Project          →  Featured portfolio projects
Experience       →  Work history timeline
Education        →  Academic background
Certification    →  Professional certifications
Skill            →  Skills by category & proficiency
ContactMessage   →  Form submissions
```

---

## 📱 Responsive Design

- **Desktop** — Full desktop environment with waybar, window frames & tilt cards
- **Tablet** — Adapted layouts with touch-friendly interactions
- **Mobile** — Hamburger menu, drawer navigation, safe area insets

---

## 🚢 Deployment

Deploy easily on **Vercel** with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/devnolife/arch-portfolio)

Or build for production:

```bash
npm run build
npm run start
```

---

## 👤 Author

**Andi Agung Dwi Arya**
*Full-Stack Developer & Lecturer — Universitas Muhammadiyah Makassar*

---

<div align="center">

Built with ❤️ and way too much rice 🍚

**[Live Demo](https://arch-portfolio.vercel.app)** · **[Report Bug](https://github.com/devnolife/arch-portfolio/issues)** · **[Request Feature](https://github.com/devnolife/arch-portfolio/issues)**

</div>
