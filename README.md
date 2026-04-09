# 📅 Premium Wall Calendar

A beautiful, production-grade interactive wall calendar built with **Next.js 14**, **Tailwind CSS**, and **date-fns**. Features a premium hero image section, smooth date range selection, and a Notion-inspired notes panel with full localStorage persistence.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🖼️ **Wall Calendar Hero** | Full-bleed seasonal photo per month with gradient overlay, month/year typography, and decorative punch-hole detail |
| 📅 **Date Range Selection** | Click once to set start, click again to set end. Live hover preview of range highlight. Swap logic if end < start |
| 📝 **Notes Panel** | Attach color-coded notes to any date. Edit inline, delete, and search across all notes |
| 💾 **localStorage Persistence** | Notes survive page refreshes — no backend needed |
| 📖 **All Notes Drawer** | Slide-in panel listing every note grouped by date with full-text search |
| 🎉 **Holiday Labels** | US public holidays shown beneath calendar cells (desktop) |
| 📱 **Fully Responsive** | Single-column stacked layout on mobile, side-by-side on desktop |
| ✨ **Premium Animations** | Fade-in, scale-in, slide-up transitions throughout |

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **date-fns** — date manipulation
- **Lucide React** — icons
- **Framer Motion** (available, used via Tailwind animations)
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body) + DM Mono

---

## 📁 Project Structure

```
calendar-app/
├── app/
│   ├── globals.css          # Base styles, fonts, CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Entry point
├── components/
│   ├── calendar/
│   │   ├── CalendarApp.tsx  # Main orchestrating component
│   │   ├── HeroSection.tsx  # Hero image + month/year header
│   │   ├── CalendarGrid.tsx # 7-col grid + weekday labels
│   │   ├── DateCell.tsx     # Individual date button
│   │   └── RangeInfo.tsx    # Selected range info bar
│   └── notes/
│       ├── NotesPanel.tsx   # Add/edit/delete notes for a date
│       └── AllNotesDrawer.tsx # Slide-in all-notes search panel
├── hooks/
│   ├── useDateRange.ts      # Date range selection state
│   └── useNotes.ts          # Notes CRUD + localStorage
├── lib/
│   ├── calendarUtils.ts     # Grid builder, holidays, hero images
│   └── utils.ts             # cn() helper (clsx + tw-merge)
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## 🚀 Setup & Running

### Prerequisites
- **Node.js** 18.17 or later
- **npm** / **yarn** / **pnpm**

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Start development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

### 3. Open in browser

```
http://localhost:3000
```

### 4. Build for production

```bash
npm run build
npm run start
```

---

## 🎨 Design Decisions

- **Cormorant Garamond** display font gives the calendar an editorial, premium magazine feel
- **CSS custom properties** (`--bg-base`, `--text-primary`, etc.) for consistent theming
- **Grain texture** overlay on body for tactile depth
- **Hole-punch details** at the top of the calendar card for the wall calendar aesthetic
- **Seasonal Unsplash images** automatically swap each month
- **Indigo/Violet gradient** for selected date endpoints — modern and clean

---

## 📝 How to Use

1. **Navigate months** — Use the `‹` `›` arrows or the **Today** button in the hero image
2. **Select a date range** — Click any date to start; click another to complete the range
3. **Add a note** — With a date selected, type in the notes panel and press **Add Note** (or `⌘↵`)
4. **Choose a note color** — Pick from 5 swatches before saving
5. **Edit / delete** — Hover any note card to reveal action icons
6. **View all notes** — Click **All Notes** in the top-right header to open the search drawer

---

## 🔧 Customisation

- **Hero images** — Edit `HERO_IMAGES` in `lib/calendarUtils.ts` to swap Unsplash photos
- **Holidays** — Edit `US_HOLIDAYS` in the same file to add/change holidays
- **Color theme** — Adjust CSS variables in `app/globals.css`
- **Font pairing** — Change font imports in `globals.css` and `tailwind.config.ts`

---

*Built as a Frontend Engineering Challenge — premium, real-world UI.*
