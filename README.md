# ABTalks Redesigned

A mobile-first redesign of [ABTalks](https://www.abtalks.in) — the 60-day coding challenge platform for Indian college students. Built as a hackathon submission for the Vibe Code Hackathon 2025.

## What is ABTalks?

ABTalks runs structured coding challenges for Indian college students. The flagship product is the 60-Day Coding Challenge: students pick a track, commit to building every day, and maintain a public streak by submitting a GitHub commit and a LinkedIn post each day. The platform gamifies consistency — because consistency is what separates developers who get hired from those who don't.

This project is a full redesign of the student-facing experience with a premium dark UI, streak gamification, and a novel "Consistency Score" feature.

## Route Map

```
/
/dashboard
/day/12
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Vanilla CSS (custom design system)
- **Fonts**: Plus Jakarta Sans (headings), Inter (body) — via `next/font/google`
- **Data**: All mocked — no database, no auth required

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

All three routes are available:
- `/` — Landing page
- `/dashboard` — Student dashboard (Arjun Sharma, BITS Pilani, 18-day streak)
- `/day/12` — Challenge day: "Build a GitHub Profile README Generator"

## Design Decisions

### Why dark mode?
Students use ABTalks late at night, after college. A dark interface reduces eye strain and feels premium — like a product worth committing to for 60 days. The base color (`#0A0A0F`) is intentionally not pitch-black; it's warmer and easier on the eyes.

### Why the streak calendar is prominent
Consistency is the entire value proposition of ABTalks. The streak calendar — both the 7-day recent view and the full 60-day heatmap — makes progress visible and tangible. Seeing a filled row of purple dots is intrinsically motivating. Seeing a red missed-day is a gentle guilt mechanism.

### Why the submission flow has a celebration moment
Completing a challenge and submitting proof is the core daily action. We wanted that moment to feel _rewarding_, not bureaucratic. The confetti animation and "Share this moment" button (which pre-fills a LinkedIn post) turns submission into a celebration — and turns the celebration into distribution.

### Why mobile-first?
Most ABTalks students are college students checking in at night from their phones. The 390px viewport is the primary design target. Every layout decision — horizontal scroll for testimonials, fixed bottom nav, large touch targets (min 48px), single-column cards — was made for a student on a phone at midnight.

### Why the Consistency Score?
Raw streak length is a blunt metric. A student who submits at 11:59pm every day with a one-line commit is different from one who posts thoughtful LinkedIn updates and ships real features. The Consistency Score (0–100) weights streak, submission quality, LinkedIn engagement, and streak recovery — giving recruiters a richer signal than just "completed: yes/no".

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page (/)
│   ├── layout.tsx            # Root layout (fonts, metadata)
│   ├── globals.css           # Design system (colors, animations, utilities)
│   ├── dashboard/
│   │   └── page.tsx          # Student dashboard (/dashboard)
│   └── day/
│       └── [day]/
│           └── page.tsx      # Challenge day (/day/12)
├── data/
│   └── mockData.ts           # All mocked data (user, tracks, streak, etc.)
└── hooks/
    └── useInView.ts          # IntersectionObserver hook for scroll animations
```

## Features

- ✅ Animated headline (Code → Build → Ship → Get Hired)
- ✅ Count-up stats on scroll
- ✅ 60-day streak heatmap (landing + dashboard)
- ✅ SVG progress ring with stroke animation
- ✅ Glassmorphism cards with hover lift effects
- ✅ Real-time form validation (GitHub URL + LinkedIn URL)
- ✅ Canvas confetti on submission
- ✅ Consistency Score with breakdown accordion
- ✅ Achievement badges (earned + locked)
- ✅ Leaderboard teaser
- ✅ Skeleton loading states
- ✅ Time-aware greeting (morning/afternoon/evening)
- ✅ Fixed bottom navigation bar
- ✅ Edge cases: Day 1 welcome banner, missed day banner, new user state
- ✅ SEO metadata + OG tags on all pages
- ✅ Accessibility: aria-labels, aria-current, aria-expanded, semantic HTML

---

*Made for the Vibe Code Hackathon 2025. All data is mocked — no backend required.*
