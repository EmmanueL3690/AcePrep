# AcePrep — Premium React UI Starter

A responsive, interactive React frontend concept for a Nigerian examination preparation platform.

## Included experiences

- Multi-page public website: Home, Examinations, Features, How it works, About, FAQ and Privacy information.
- Two-way authentication screen with animated sliding visual panel.
- Responsive student dashboard with sidebar navigation.
- Light/dark theme switch with saved preference.
- CBT practice demo with question navigation, answer selection, submission and review.
- Past-question catalogue UI with search and filters.
- Subject cards, study planner with interactive task completion/addition, and performance views.
- Animated hero slider with three learning/product scenes.
- Rich emerald glassmorphism, bento cards, responsive layouts and back-to-top control.
- Framer Motion transitions and Recharts dashboard visual.

## Run locally

Requirements: Node.js 18+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## Demo access

Open `/auth`, enter any name/email/password and sign in. The demo stores a local sample user in browser localStorage and opens the dashboard. This is **not production authentication**.

The CBT module is a small interactive demonstration using sample questions. The subject catalogue, past-question entries, analytics and dashboard metrics are illustrative placeholders.

## Important production integration work

This ZIP is a self-contained frontend starter. It does not contain AcePrep's existing backend, database, licensed question bank, real student records, production authentication, email delivery, notifications or AI services.

Before production:
1. Connect the existing authentication provider and server-side authorization.
2. Replace demo/local state and illustrative metrics with real API data.
3. Connect the existing subject, syllabus and question bank.
4. Implement secure CBT attempt persistence, authoritative scoring, timing and submission on the server.
5. Connect planner persistence, bookmarks and student preferences.
6. Add reviewed privacy policy, terms, content licensing and student-data safeguards.
7. Test all flows with the real backend and on target devices.

## Notes

- Brand palette: emerald, forest green, mint, white, warm gold.
- Both themes are supported. The header theme control and dashboard appearance settings toggle light/dark.
- Reduced-motion preferences are respected.
- The visual auth illustration is built with CSS, so the starter does not rely on stock-photo URLs or external video hosting.
- Google Fonts are loaded remotely; a system font fallback is included.
