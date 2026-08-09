# PROMPTS.md — ABTalks Redesign — AI Usage Log


---

## Prompt 1 — Project Setup

> I'm building a redesign of ABTalks (https://www.abtalks.in) for a hackathon. ABTalks runs a 60-day coding challenge for Indian college students. Students pick a track, commit to building every day, and maintain a public streak by submitting a GitHub commit and a LinkedIn post each day. Most users are college students using this on their phones at night.
>
> I need a Next.js 14 app (App Router) with the following three pages:
> - `/` — Landing page for a first-time visitor who's never heard of ABTalks
> - `/dashboard` — Student home screen after login (mocked data, no real auth)
> - `/day/12` — A single challenge day view where a student can read the task and submit proof of work
>
> Set up the project using `npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"` but first run with `--help` to see all the options. Use `npm run dev` for local development. Don't use a database — use mocked JSON data instead.
>
> The design should be:
> - Mobile-first, 390px viewport is the primary target
> - Dark mode by default (deep dark backgrounds, not pitch black — think #0A0A0F or #0D0D14)
> - Modern, premium feel — like Notion meets Linear meets a coding bootcamp
> - Use the font "Plus Jakarta Sans" for headings and "Inter" for body text (both from Google Fonts)
> - Use vibrant accent colors — a primary brand purple (#7C3AED / violet-600), and a warm amber (#F59E0B) for streak/gamification elements
> - Use glassmorphism cards (semi-transparent backgrounds with backdrop-blur)
> - Smooth micro-animations on hover and on load
> - No placeholders — all content should look real and believable
>
> Start by initializing the project and setting up global styles, fonts, and the color design system in `globals.css` and `tailwind.config.ts`.

---

## Prompt 2 — Mock Data Layer

> Now create a mock data file at `src/data/mockData.ts`. This file should export:
>
> 1. `currentUser` — a realistic Indian college student:
>    - Name: Arjun Sharma
>    - College: BITS Pilani
>    - Track: 60-Day Coding Challenge
>    - Current streak: 18 days
>    - Longest streak: 23 days
>    - Days completed: 18 out of 60
>    - Avatar: use a placeholder avatar URL (ui-avatars.com or similar)
>    - Joined: July 1, 2025
>    - LinkedIn: linkedin.com/in/arjun-sharma-dev
>    - GitHub: github.com/arjun-sharma
>
> 2. `challengeTracks` — array of 4 available tracks:
>    - 60-Day Coding Challenge (active, most popular)
>    - 31 Days AI Cohort
>    - Vibe Code Hackathon
>    - Claude Challenge
>    Each should have: id, name, description, duration, difficulty, color, icon emoji, enrolledCount, status
>
> 3. `streakData` — last 60 days of streak data (array of objects with date and status: 'completed' | 'missed' | 'upcoming')
>    Make days 1-17 completed, day 18 'today', the rest upcoming. Sprinkle 2 realistic missed days around day 8 and day 14.
>
> 4. `dayChallenge` — the full data for Day 12 of the challenge:
>    - Title: "Build a GitHub Profile README Generator"
>    - Difficulty: Medium
>    - Estimated time: 2-3 hours
>    - Tech tags: React, API, GitHub
>    - Full task description (3-4 paragraphs, realistic and educational)
>    - Learning objectives (4 items)
>    - Resources list (3-4 links with title and URL)
>    - Submission requirements: GitHub commit URL + LinkedIn post URL
>
> 5. `leaderboard` — top 5 students with name, college, streak, avatar URL, rank
>
> 6. `testimonials` — 6 realistic testimonials from Indian students with name, college, quote about how ABTalks changed their career, and a before/after (before: no projects, after: got internship at Razorpay etc.)

---

## Prompt 3 — Landing Page (/)

> Build the landing page at `src/app/page.tsx`. This is for a student who has never heard of ABTalks before. It should be convincing enough that they're willing to commit to a 60-day challenge.
>
> Sections (in order, mobile-first layout):
>
> **1. Navbar**
> - ABTalks logo (text logo — "AB" in bold purple, "Talks" in white)
> - "Sign In" button (ghost style, top right)
> - No hamburger menu needed on mobile
>
> **2. Hero Section**
> - A animated headline that cycles through words: "Code." → "Build." → "Ship." → "Get Hired." (typewriter or fade animation)
> - Subheadline: "60 days. One commit a day. One post a day. That's all it takes to go from nobody to somebody."
> - Two CTAs: "Start the Challenge →" (primary, purple) and "See How It Works" (secondary, ghost)
> - Below CTAs: small social proof line — "Join 10,000+ students building in public"
> - A subtle animated background — maybe floating code particles or a gradient mesh animation
>
> **3. Stats Row**
> - Three stats side by side (or stacked on very small screens): 10,000+ Members | 500+ Projects Shipped | 100+ Hiring Partners
> - Animate the numbers counting up when they scroll into view
>
> **4. How It Works**
> - Section title: "Three things. Every day."
> - Three steps with icons:
>   1. Learn — Pick your track. Follow the structured daily curriculum.
>   2. Build — Commit to GitHub. Ship something real.
>   3. Post — Share on LinkedIn. Build your personal brand.
> - Clean card layout, stacked on mobile
>
> **5. Challenge Tracks**
> - Section title: "Pick Your Track"
> - Cards for each of the 4 tracks from mockData
> - Each card shows: name, emoji, duration, enrolled count, difficulty badge
> - Primary CTA on each card: "Enroll Now"
> - The 60-Day Coding Challenge card should be highlighted as "Most Popular"
>
> **6. Streak Showcase (Thoughtful Idea)**
> - Show a visual heatmap/grid of 60 days (like GitHub contribution graph)
> - Caption: "Your 60 days will look like this. Make them count."
> - Use the brand purple for filled days, dark gray for empty
> - This is a static demo showing a "dream" completed streak
>
> **7. Testimonials**
> - Section title: "Students who shipped."
> - Horizontally scrollable cards on mobile, grid on desktop
> - Use testimonials from mockData
> - Each card: quote, name, college, before/after transformation
>
> **8. Final CTA**
> - Big bold section: "60 days from now, you could be different."
> - Subtext: "No fluff. No theory without practice. Just daily reps."
> - Button: "I'm Ready. Start the Challenge."
>
> **9. Footer**
> - Simple: ABTalks logo, tagline, email, links to GitHub/LinkedIn
>
> Design notes:
> - Use scroll-triggered fade-in animations (use IntersectionObserver or CSS animation classes)
> - All text should feel human and slightly motivational — like it was written by a founder who cares
> - Dark background throughout, vibrant purple accents

---

## Prompt 4 — Student Dashboard (/dashboard)

> Build the dashboard page at `src/app/dashboard/page.tsx`. This is the screen a student sees right after logging in. It should feel like a home base — energetic, clear, motivating. Use mocked data from `src/data/mockData.ts`.
>
> **Layout — Mobile First:**
>
> **1. Top Bar**
> - Left: ABTalks logo
> - Right: Avatar (circle) with the student's initials or photo
> - No full nav bar — just a minimal top strip
>
> **2. Welcome Banner**
> - "Good evening, Arjun 👋" (time-aware greeting — use JS Date to determine morning/afternoon/evening)
> - Below: "Day 18 of 60. You're on a 18-day streak. Keep it up."
> - Streak number in amber/orange, big and bold
>
> **3. Today's Task Card**
> - Prominent card with a slight purple glow border
> - "Today's Challenge: Day 18"
> - Challenge title (use a believable name like "Build a REST API with Express + MongoDB")
> - Difficulty badge, estimated time
> - Status: "Not submitted yet" (show a pulsing dot indicator)
> - CTA button: "Start Today's Challenge →" linking to /day/18
> - If the student has already submitted: show green checkmark and "Submitted"
>
> **4. Streak Calendar (Thoughtful Feature)**
> - A compact 7-day row showing the last 7 days + today
> - Each day is a circle: filled purple for completed, red for missed, gray for upcoming, glowing amber for today
> - Below the row: full 60-day heatmap grid (like GitHub contributions) showing all 60 days
> - Tap/click a day to see what the challenge was (tooltip or modal)
>
> **5. Progress Ring**
> - An SVG circular progress indicator showing 18/60 (30%)
> - Animated on load (stroke-dashoffset animation)
> - Center text: "30%" and "18 of 60 days"
> - Below: a horizontal progress bar with milestone markers at 25%, 50%, 75%, 100%
>
> **6. Quick Stats Row**
> - 4 mini-stat cards: Current Streak | Longest Streak | Days Left | Total Submissions
> - Horizontal scroll on mobile
>
> **7. Leaderboard Teaser**
> - Section: "How you rank"
> - Show top 3 + the current user's position
> - Name, college, streak count, rank badge
> - "View Full Leaderboard" link
>
> **8. Achievement Badges (Thoughtful Idea)**
> - Row of earned badges: "Week 1 Warrior", "Commit Streak", "LinkedIn Legend"
> - Locked badges greyed out with a lock icon: "Day 30 Survivor", "60-Day Champion"
> - This gamifies the experience without needing a real backend
>
> **9. Bottom Nav Bar**
> - Fixed at bottom, mobile-style tab bar
> - 4 tabs: Home (active), Challenge, Leaderboard, Profile
> - Purple highlight on active tab
>
> Design notes:
> - The overall feeling should be: motivating, not overwhelming
> - Use glassmorphism cards with a #0D0D14 base background
> - Amber/orange for anything streak-related
> - Purple for progress and primary actions

---

## Prompt 5 — Challenge Day (/day/12)

> Build the challenge day page at `src/app/day/[day]/page.tsx` using Next.js dynamic routing. For now, regardless of the `day` param, show the mock data for Day 12 from mockData.ts (we'll treat it as a static demo).
>
> This is where students spend the most time. It should feel focused and distraction-free.
>
> **Layout — Mobile First:**
>
> **1. Header**
> - Back arrow (→ Dashboard)
> - "Day 12" label in muted text
> - Difficulty badge (Medium → yellow, Hard → red, Easy → green)
> - A timer/countdown: estimated time
>
> **2. Task Overview**
> - Big title: "Build a GitHub Profile README Generator"
> - Tags: React, API, GitHub (small pill badges)
> - Status bar: Not Started → In Progress → Submitted (step indicator)
>
> **3. Task Description**
> - Full task description in readable typography
> - Use a slightly lighter card background to section it off
> - Include: what to build, why it matters, what the output should look like
>
> **4. Learning Objectives**
> - Checklist-style list (not interactive, just visual)
> - 4 items from mockData
>
> **5. Resources Section**
> - Titled "Resources"
> - List of 3-4 links (title + URL + domain favicon emoji)
> - Styled as cards that open in new tab
>
> **6. Submission Form (The Core Feature)**
> This is the most important part. Make it feel polished.
>
> - Section heading: "Submit Your Work for Day 12"
> - Two input fields:
>   1. GitHub Commit URL — placeholder: "https://github.com/your-username/repo/commit/abc123"
>      - Validation: must start with "https://github.com"
>      - Below the field: helper text "Paste the URL of your specific commit, not just the repo"
>   2. LinkedIn Post URL — placeholder: "https://www.linkedin.com/posts/your-post..."
>      - Validation: must start with "https://www.linkedin.com"
>      - Below: "Share what you built today. Even a short post counts."
>
> - A "Tips for your LinkedIn post" expandable accordion:
>   - "Tag #ABTalks and #60DayChallenge"
>   - "Show a screenshot of what you built"
>   - "Keep it real — what did you struggle with?"
>
> - Submit button: "Submit Day 12" (disabled until both fields are valid)
> - On successful submission (mock): show a full-screen celebration animation
>   - Confetti burst
>   - Text: "Day 12 Complete!"
>   - "Your streak is now 13 days"
>   - "Share this moment" button (copies a pre-written LinkedIn post to clipboard)
>
> **7. Day Navigation**
> - "Day 11" and "Day 13" at the bottom
> - Day 13 should be slightly grayed out with a lock icon if it's a future day
>
> Design notes:
> - The submission flow is the key interaction — make it feel rewarding to complete
> - Use form validation with real-time feedback (border turns green when valid, red when invalid)
> - The celebration screen after submit is the "thoughtful idea" — make it shareable and delightful

---

## Prompt 6 — Polish Pass and Responsiveness

> Do a full polish pass on all three pages. Here's what I want you to check and fix:
>
> 1. **Mobile (390px)**: Open each page at 390px width. Fix any overflow, clipping, font sizes that are too large, buttons that are too small to tap (minimum 44px touch target), or content that doesn't fit.
>
> 2. **Animations**: Add scroll-triggered fade-in animations to sections on the landing page. Use IntersectionObserver with a reusable `useInView` hook or a simple CSS animation class added when element enters viewport.
>
> 3. **Loading states**: Add a subtle skeleton loader for the dashboard stats while they "load" (just a 500ms fake delay for visual polish).
>
> 4. **Micro-interactions**:
>    - Buttons should have a slight scale transform on tap (`active:scale-95`)
>    - Cards should lift on hover (`hover:-translate-y-1 hover:shadow-lg transition-all`)
>    - The streak circles on the calendar should pulse gently on the current day
>
> 5. **Edge case: First day** — On `/day/1`, show a welcome banner: "Welcome to Day 1! Your journey starts now." with extra encouragement text.
>
> 6. **Edge case: Missed day** — If a student views a day they missed (we'll just simulate it with a prop), show a banner: "You missed this day. That's okay — streaks can be rebuilt. Here's what was covered:" and still show the full task content.
>
> 7. **Edge case: Empty profile / New user** — On the dashboard, if currentStreak is 0, show: "Ready to start? Your first commit is the hardest one." with a big CTA instead of the streak calendar.
>
> 8. **SEO**: Add proper `<title>` and `<meta name="description">` tags to each page using Next.js metadata API. Also add an `og:image` meta tag pointing to a placeholder.
>
> 9. **Accessibility**: All images have alt text. All buttons have aria-labels. Color contrast passes WCAG AA. Touch targets are large enough.

---

## Prompt 7 — README and Final Setup

> Create a proper `README.md` for this project. Include:
>
> - Project name: "ABTalks Redesigned"
> - One-paragraph description of what ABTalks is and what this project does
> - A "Route Map" section in exactly this format (required by the hackathon):
>   ```
>   /
>   /dashboard
>   /day/12
>   ```
> - Tech stack: Next.js 14, TypeScript, Tailwind CSS, Framer Motion (if used)
> - How to run locally: `npm install` then `npm run dev`
> - Note that all data is mocked — no database or auth needed
> - A section: "Design Decisions" explaining:
>   - Why dark mode: students use this late at night
>   - Why the streak calendar is prominent: consistency is the core value prop
>   - Why the submission flow has a celebration moment: intrinsic motivation
>   - Why mobile-first: most students are on phone, at night, after college
>
> Also create a `.env.local.example` file with placeholder values (even if not currently used, it's good practice):
> ```
> NEXT_PUBLIC_APP_URL=http://localhost:3000
> NEXT_PUBLIC_APP_NAME=ABTalks
> ```
>
> Finally, make sure `next.config.js` allows images from external domains (ui-avatars.com etc.) by adding them to the `images.remotePatterns` config.

---

## Prompt 8 — Thoughtful Feature: "Consistency Score"

> I want to add one more thoughtful, original feature to make this stand out from other redesigns.
>
> Add a "Consistency Score" system to the dashboard. Here's how it works:
>
> - It's a score out of 100 shown prominently on the dashboard
> - It's calculated from:
>   - Streak length (40% weight)
>   - Submission quality pattern (did they submit on time or late?) — simulate this with mock data
>   - LinkedIn engagement (likes/comments on their posts) — mock this data
>   - Days from last missed day (more days since a miss = higher score)
> - The score has a label: 0-40 = "Getting Started", 41-60 = "Building Momentum", 61-80 = "On Fire", 81-100 = "Elite Coder"
> - Show a breakdown tooltip/accordion: "Your streak contributes X points, LinkedIn posts contribute Y points..."
> - This helps recruiters see not just if someone completed, but HOW they completed — quality of consistency
>
> Add this card below the progress ring on the dashboard. Make it visually distinctive with a gradient border.

---

## Prompt 9 — Deployment Prep

> I need to deploy this to Vercel. Help me:
>
> 1. Make sure there are no build errors by running `npm run build` and fixing any TypeScript or ESLint errors that come up.
>
> 2. Check that the dynamic route `/day/[day]` works correctly — confirm it works fine with Vercel's default SSR/SSG handling.
>
> 3. Confirm that all three required routes return a proper 200 response:
>    - `/`
>    - `/dashboard`
>    - `/day/12`
>
> 4. Add a `vercel.json` if needed to set any headers or redirects. Otherwise, confirm no special config is needed.
>
> 5. Remind me to add environment variables in the Vercel dashboard matching `.env.local.example`.

---

## Prompt 10 — Final QA Pass

> Do a final QA sweep of the entire application. Check every single page at 390px width (mobile) and at 1280px (desktop):
>
> 1. Landing page (`/`):
>    - Does the hero animation work?
>    - Are the CTA buttons properly sized?
>    - Does the testimonials scroll work on mobile?
>    - Does the streak showcase section render correctly?
>    - Is the footer readable?
>
> 2. Dashboard (`/dashboard`):
>    - Does the time-aware greeting show correctly?
>    - Is the progress ring animating?
>    - Is the streak calendar rendering all 60 days?
>    - Does the bottom nav stay fixed to the bottom?
>    - Do the achievement badges show both earned and locked states?
>
> 3. Challenge Day (`/day/12`):
>    - Does the form validation work (GitHub URL, LinkedIn URL)?
>    - Does the submit button disable correctly until both fields are valid?
>    - Does the confetti/celebration screen appear on mock submit?
>    - Does the "Share" button copy to clipboard?
>    - Does the day navigation (Day 11, Day 13) work?
>
> Fix anything that's broken or looks off. When you're done, give me a summary of all the routes and what each page contains.

---

*This log was created as part of the ABTalks Redesign submission for the Vibe Code Hackathon 2025. All prompts were written iteratively during the build process.*
