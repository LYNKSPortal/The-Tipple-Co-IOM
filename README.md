# The Tipple Co™

The official website for **The Tipple Co™** — a mobile bar hire company bringing beautifully converted bars, professional drinks service, and unforgettable event experiences to weddings, private parties, corporate events, and celebrations across the **Isle of Man**.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Runtime:** Node.js

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, intro, bar showcase |
| `/our-bars` | Overview of all mobile bar options |
| `/the-tipple-truck` | The Tipple Truck bar page |
| `/the-tipple-tap` | The Tipple Tap bar page |
| `/the-tipple-tin` | The Tipple Tin bar page |
| `/packages` | Packages & pricing |
| `/about` | About The Tipple Co |
| `/faqs` | Frequently asked questions |
| `/contact` | Contact & availability |
| `/terms` | Terms & conditions |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/            # Next.js App Router pages
│   ├── page.tsx    # Homepage
│   ├── our-bars/
│   ├── the-tipple-truck/
│   ├── the-tipple-tap/
│   ├── the-tipple-tin/
│   ├── packages/
│   ├── about/
│   ├── faqs/
│   ├── contact/
│   └── terms/
└── components/     # Shared components
    ├── Header.tsx
    ├── Footer.tsx
    └── BarSubNav.tsx
public/             # Static assets (images, logos)
```

---

## Repository

[https://github.com/LYNKSPortal/The-Tipple-Co-IOM](https://github.com/LYNKSPortal/The-Tipple-Co-IOM)
