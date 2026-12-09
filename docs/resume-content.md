# Resume Content — Ahmad Almudhi

Content for the interactive resume site.

**Site URL:** https://ahmadalmudhi.github.io

---

## Progress

| Section | Text | Images / files |
|---|---|---|
| Profile & summary | ✅ Done | — |
| Experience | ✅ Done (3 roles) | — |
| Projects | ⏳ Placeholders on the site until you add them (everything else is finished and live) | ⏳ Placeholder screenshots until you add the real ones |
| Skills | ✅ Done (2 groups, 16 skills) | — |
| Education | ✅ Done (2 entries) | — |
| Certifications | ✅ Done (2, with verification links) | ✅ `public/certificates/pspo-i.webp`, `psm-i.webp` (from the PDFs in `docs/content_files/`) |
| Resume PDF | — | ✅ `public/resume/Ahmad-Almudhi-Resume.pdf` (from `docs/content_files/Ahmad_Almudhi-Resume.pdf`) |
| LinkedIn link | ✅ Done | — |

---

## Profile

| Field | Value |
|---|---|
| Full name | Ahmad Almudhi |
| Job title | Software Engineer |
| Location | Riyadh, Saudi Arabia |
| Email | a.almudhi1419@gmail.com |
| Phone | Not shown on the site (only in the PDF) |
| LinkedIn | https://www.linkedin.com/in/ahmad-almudhi |
| GitHub | https://github.com/AhmadAlmudhi |

### Summary
> Software engineer specializing in Flutter, with additional experience across web development. Co-founded a clothing brand, making product decisions based on customer demand. PSPO I, PSM I certified.

### Site copy written from these facts (confirm or change)
The design needed a few lines of copy. Each one restates facts above; nothing new is claimed.

| Where | Copy |
|---|---|
| Hero | The name and the summary above, nothing else (the tagline and the "In numbers" figures were removed, 30 Oct 2026) |
| Education | Exactly the CV's lines (see Education below); no paragraph |
| Contact | Feel free to contact me at any time. |

---

## Experience
Newest first. Dates as on the CV. The site shows a duration only for past roles, calculated as end month minus start month in full words; the current role shows none.

### Frontend Developer — Muvi Cinemas
**02/2025 – Present** (no duration shown)
- Rebuilt the cinema booking app from scratch in Flutter, replacing two native apps with one cross-platform product.
- Reconstructed undocumented product requirements by tracing the existing app's behavior and gathering intended logic from IT and business stakeholders.
- Built and prioritized my own backlog from those requirements, writing user stories to define behavior across each user flow.
- Built an internal dashboard used by the IT department to monitor transactions and catch data errors across all 23 branches.
- Delivered in-seat ordering for suite guests end to end, from menu to seat.
- Developed a customer feedback platform capturing post-visit ratings from guests.

Skill tags: Flutter, Dart, BLoC, REST API integration, Requirements gathering, User stories, Backlog management, Stakeholder management

### Co-Founder — VEGA Styles
**05/2021 – 05/2025** · 4 years
- Shipped 12 collections across online and in-person channels, deciding what to produce next based on customer demand, past sales, and co-founders' input.
- Used samples to catch problems early, changing fabric, color, and print specs before committing to full production.

Skill tags: Prioritization, Prototyping, Stakeholder management

### Angular Developer — Jameel
**03/2022 – 09/2022** · 6 months · Tamheer program
- Improved an operations dashboard used to monitor captain activity, redesigning table layouts and surfacing more data per view.
- Reduced clicks needed for common monitoring tasks, making it faster for the operations team to spot issues during a shift.

Skill tags: Angular, JavaScript

---

## Projects
_For now the site shows one project, Battuta. More can be added later in `content/projects.ts`._

### Battuta — personal project
Web and mobile app · [battuta-travel.web.app](https://battuta-travel.web.app) · [github.com/AhmadAlmudhi/Battuta](https://github.com/AhmadAlmudhi/Battuta)

Everything below is taken from the Battuta README and `docs/Battuta_PRD.md` in that repo. **Please confirm**, especially "What I did" (it assumes you wrote the requirements document and built everything yourself).

**Card line:** Explore 249 countries, record the ones you've visited, and plan the next trip.

**Overview:** An app for exploring every country in the world, keeping track of the ones you've visited, and planning the next trip, named after Ibn Battuta, the 14th-century traveler from Tangier. It runs in any modern browser, on a phone or a computer, with no account and no install; Android and iOS build from the same Flutter code.

**The problem:** People who travel keep track of their trips in notes, photos, or memory. They have no quick, private way to see which countries they have visited, how much of the world they have covered, and where they want to go next. Most tools that do this require an account up front, need a connection, or are not available in Arabic.

**What I did**
- Wrote the product requirements document: every feature as numbered requirements with priorities and testable acceptance criteria, kept current through 22 revisions as the app grew.
- Built the app in Flutter from one codebase for the web, Android and iOS, with Riverpod and go_router.
- Made it local-first: travels are saved on the device first (Drift, SQLite, also on the web), so the app works without an account or a connection.
- Added optional accounts with Firebase Authentication and sync through Cloud Firestore, with security rules that enforce last write wins and the shape of each entry.
- Drew the world map in the app itself from bundled Natural Earth data, with no map service.
- Set up CI and delivery with GitHub Actions: formatting, analysis, tests and web, Android and iOS builds on every pull request, a preview site per pull request, deploys from version tags, and a weekly redeploy with fresh country data.

**Key features:** Explore with search in English or Arabic, filters and sorting · country details with neighbors and Open in Maps · visits with date, rating and notes, wishlist with priority and target year, the passport stamp · Quick select with one Undo · Stats on the world map with zoom, region focus, Replay and Share · English and Arabic (right to left), light and dark themes.

**Results:** Live at battuta-travel.web.app, released in four versions so far (1.0.0 to 1.3.0) · covered by 45 test files; sync is tested against the Firebase emulators.

**Built with:** Flutter, Dart, Riverpod, go_router, Drift (SQLite), Firebase Authentication, Cloud Firestore, Firebase Hosting, GitHub Actions.

**Screenshots** (`public/projects/battuta/`): retaken on 31 Oct 2026 in the live web app as a guest, in its **dark theme**: six at phone size (390 × 844 at 4×: Explore, Brazil's details, My travels, Stats, My travels in Arabic, Welcome) and three at laptop size (1440 × 900 at 3×: Explore sorted by area, Brazil's details, Stats). The travels in them are demo data entered for the screenshots, not your real trips: 20 visited countries, mostly large ones so the map fills with colour (the United States, Canada, Brazil, Argentina, Mexico, China, India, Kazakhstan, Saudi Arabia, Japan, Indonesia, Malaysia, Egypt, Morocco, South Africa, Australia, the United Kingdom, France, Italy, Spain), and 8 on the wishlist (Russia, Greenland, Mongolia, Peru, Chile, Tanzania, New Zealand, Norway). They were saved only in a test browser.

### The Seventh Card (الورقة السابعة) — personal project
Multiplayer game · no links on the site (the repo is private now, at your request on 6 Dec 2026)

Everything below is taken from the repo as of 6 Dec 2026 (155 commits): its rules and constants, the game's own How to play and store text, and the commit history. **Please confirm**, especially "What I did" and the Results.

**Card line:** A real-time card game for 2 to 8 players, each playing on their own phone.

**Overview:** The Seventh Card (الورقة السابعة) is a real-time, press-your-luck card game. Make a private room and share its 6-digit code with friends, or tap Quick Play to be matched at a table of four, with Robo, the game's computer player, in any empty seat. Each turn you Hit to take a card or Stay to keep your points: a number you already have busts you for the round, and seven different numbers end it at once, leaving everyone else on 0. It is built in Flutter for iPhone, Android and the web, in Arabic (the default) and English, with a store of boards, card designs, avatars, frames and emotes, many drawn from Saudi regions.

**What I did**
- Wrote the whole ruleset as a pure TypeScript engine: each action takes the game from one state to the next with the events it caused, with no network, storage or timers, so every rule is tested on its own.
- Built the server on Cloudflare Workers and Durable Objects: a room per game over WebSockets, a matchmaker that seats Quick Play tables of four, and a wallet per player. The server runs every rule, so players can't cheat.
- Built the app in Flutter for iPhone, Android and the web, in Arabic (right to left) and English, and checked every screen in both languages on four phone sizes and two text sizes, so no text is cut short.
- Wrote Robo, the computer player: for each special card it works out how every choice changes each player's round and total, counts the cards left in the deck, and aims at the leader.
- Built the game's economy: gold from games, a daily gift, daily and weekly challenges and achievements, rewarded ads paid only once the server verifies Google's signature, coin packs whose App Store transactions the server checks, and Sign in with Apple or Google to keep a wallet across phones.
- Kept it smooth and readable: every update plays one beat at a time with sound and haptics, boards are drawn once and reused, and Reduce Motion is respected.
- Turned friends' play-tests into rules: new cards (Swap, Steal, Shield Breaker, minus cards), a rounds mode, and the Seventh Card leaving everyone else on 0.
- Built a stats dashboard for running the game: anonymous usage, retention at day 1, 7 and 30, active players and store activity, with a PDF report.

**Key features:** Quick Play (tables of four, Robo in empty seats) or a private room for 2 to 8 with a 6-digit code · six special cards: Freeze, Draw Three, Shield, Swap, Steal, Shield Breaker, plus + and − cards and x2 · play to a winning score or for rounds (3, 5, 7 or 10), Normal or Hard Mode, tie-breaks · a store of 8 boards, 10 card designs, 30 avatars, 18 frames and 15 emotes, for gold earned by playing, rewarded ads or coin packs · rewards: a 7-day daily gift, daily and weekly challenges, achievements with looks the store never sells · emotes, awards on the results screen, a tutorial against Robo · Arabic and English, sound and haptics, Sign in with Apple or Google.

**Results:** Robo's wrong special-card choices cut from 11.4% to 9.5% (5,130 choices, each played out 80 times) · every screen checked in Arabic and English on four phone sizes and two text sizes: 364 cut texts and 15 overflows brought down to none · over 600 automated tests (219 app tests and 404 server tests counted on 6 Dec 2026), plus a nightly simulation of 10,000 games.

**Not claimed:** the iPhone app has App Store builds (build 8) but Apple's store doesn't list it yet, so the site doesn't say it's on the App Store. Tell me when it's live if you want that added.

**Built with:** Flutter, Dart, TypeScript, Cloudflare Workers, Durable Objects, WebSockets, StoreKit 2, Google AdMob, Sign in with Apple and Google, Vitest, GitHub Actions.

**Screenshots** (`public/projects/seventh-card/`): your nine iPhone screenshots (6 Dec 2026), in your order: home, your turn on a Najdi board, a bust, choosing a Swap, the round scores, the lobby, the store's card designs, a Quick Play game, the tutorial.

---

## Skills

**Product:** Requirements gathering · User stories · Backlog management · Prioritization · Stakeholder management · Prototyping · Agile & Scrum

**Technical:** Flutter · Dart · BLoC · REST API integration · Firebase · Supabase · Git · Angular · JavaScript

---

## Education

As on the CV:

### Flutter Development Bootcamp (200 hours)
**Tuwaiq Academy** — Saudi Federation for Cybersecurity, Programming & Drones
04/2023 – 06/2023

### Software Engineering, Bachelor's degree
**King Saud University**
09/2017 – 01/2021

---

## Certifications

| Certificate | Issuer | Issued | Credential ID | Verify |
|---|---|---|---|---|
| Professional Scrum Product Owner I (PSPO I) | Scrum.org | 11 Aug 2026 | 1341720 | [scrum.org/certificates/1341720](https://www.scrum.org/certificates/1341720) |
| Professional Scrum Master I (PSM I) | Scrum.org | 28 Aug 2026 | 1345408 | [scrum.org/certificates/1345408](https://www.scrum.org/certificates/1345408) |

They never expire. Scrum.org's verify page asks for your email before it shows your name and date, so the site shows a hint and a copy-email button next to "Verify".

Images: `public/certificates/pspo-i.webp` and `public/certificates/psm-i.webp`, rendered from `docs/content_files/Professional Scrum Product Owner I.pdf` and `Professional Scrum Master I.pdf` and cropped to the certificate edges.

---

## Decisions

- English only.
- Experience before Education.
- Not shown in Google search results (link-only).
- No "open to work" badge.
- No custom domain.
- Email only on the site; phone only in the PDF. The phone stays in the PDF (recruiters need it); it never appears in the site's HTML, and `robots.txt` keeps the PDF out of search engines.
- Identity: your theme image (`docs/content_files/my_theme.png`) decides colours, type and ornament (30 Oct 2026, PRD v1.4); the design skill decides the rest. One theme, no light/dark.
- Projects: Battuta (30 Oct 2026) and The Seventh Card (9 Nov 2026); the four Muvi placeholders were removed.

---

## Still to add
- [x] Battuta with phone and desktop screenshots (the only project for now)
- [x] The Seventh Card (9 Nov 2026)
- [ ] More projects, if you want them
- [x] PSPO I and PSM I certificate images
- [x] Resume PDF
