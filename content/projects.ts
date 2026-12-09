import type { Project, Screenshot } from "./schema";

// The projects (PRJ-1..12), Ahmad's own apps. Every word is taken from each project's repository
// (its README, requirements document, rules, in-app text and commit history) and listed in
// docs/resume-content.md for Ahmad to confirm.

type Size = { width: number; height: number };

/** A screenshot in public/projects/<slug>/, named <slug>-<device>-<name>.png, at the project's own
 *  pixel sizes. `tone` is the app's ground, shown while the picture loads. */
const shots =
  (slug: string, tone: string, size: { phone: Size; desktop?: Size }) =>
  (device: "phone" | "desktop", name: string, alt: string, caption: string): Screenshot => ({
    src: `/projects/${slug}/${slug}-${device}-${name}.png`,
    ...(device === "phone" ? size.phone : size.desktop!),
    alt,
    caption,
    device,
    tone,
  });

// Battuta: taken in the live web app with Playwright, as a guest in its dark theme, with demo
// travels, at phone size (390 × 844 at 4×) and laptop size (1440 × 900 at 3×)
const battuta = shots("battuta", "#0e1415", { phone: { width: 1560, height: 3376 }, desktop: { width: 4320, height: 2700 } });
const phone = (name: string, alt: string, caption: string) => battuta("phone", name, alt, caption);
const desktop = (name: string, alt: string, caption: string) => battuta("desktop", name, alt, caption);

// The Seventh Card: Ahmad's own iPhone screenshots (1206 × 2622), phone only, in his order
const seventh = (name: string, alt: string, caption: string) =>
  shots("seventh-card", "#184838", { phone: { width: 1206, height: 2622 } })("phone", name, alt, caption);

export const projects: Project[] = [
  {
    slug: "battuta",
    title: "Battuta",
    tagline: "Explore 249 countries, record the ones you've visited, and plan the next trip.",
    kind: "multiplatform",
    role: "Personal project",
    featured: true,
    overview:
      "An app for exploring every country in the world, keeping track of the ones you've visited, and planning the next trip, named after Ibn Battuta, the 14th-century traveler from Tangier. It runs in any modern browser, on a phone or a computer, with no account and no install; Android and iOS build from the same Flutter code.",
    problem:
      "People who travel keep track of their trips in notes, photos, or memory. They have no quick, private way to see which countries they have visited, how much of the world they have covered, and where they want to go next. Most tools that do this require an account up front, need a connection, or are not available in Arabic.",
    contributions: [
      "Wrote the product requirements document: every feature as numbered requirements with priorities and testable acceptance criteria, kept current through 22 revisions as the app grew.",
      "Built the app in Flutter from one codebase for the web, Android and iOS, with Riverpod and go_router.",
      "Made it local-first: travels are saved on the device first (Drift, SQLite, also on the web), so the app works without an account or a connection.",
      "Added optional accounts with Firebase Authentication and sync through Cloud Firestore, with security rules that enforce last write wins and the shape of each entry.",
      "Drew the world map in the app itself from bundled Natural Earth data, with no map service.",
      "Set up CI and delivery with GitHub Actions: formatting, analysis, tests and web, Android and iOS builds on every pull request, a preview site per pull request, deploys from version tags, and a weekly redeploy with fresh country data.",
    ],
    features: [
      "Explore 249 countries and territories with their flags: search in English or Arabic, filter by region, language or currency, and sort by name, population or area.",
      "Country details: capital, population, area, languages, currencies, time zones and neighbors, with Open in Maps.",
      "Mark countries as visited with a date, rating and notes, or add them to a wishlist with a priority and target year. A passport stamp lands on the flag when a visit is saved.",
      "Quick select: pick several countries and mark them all as visited at once, with one Undo.",
      "Stats on a world map: visited countries in amber, the wishlist hatched. Zoom in, focus on a region, replay your trips in date order, and share an image of your map.",
      "English or Arabic with a full right-to-left layout, and light and dark themes.",
    ],
    impact: [
      "Live at battuta-travel.web.app, released in four versions so far (1.0.0 to 1.3.0).",
      "Covered by 45 test files; sync is tested against the Firebase emulators.",
    ],
    skills: [
      "Flutter",
      "Dart",
      "Riverpod",
      "go_router",
      "Drift (SQLite)",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Hosting",
      "GitHub Actions",
    ],
    screenshots: [
      phone(
        "explore",
        "Battuta on a phone, dark theme: Explore, round country flags with visited ticks on France, the United States, China, Spain, Mexico and Italy",
        "Explore on a phone: every country, most visited first.",
      ),
      phone(
        "country",
        "Battuta on a phone, dark theme: Brazil's details, its flag with a Visited 2023 stamp, the visit date, five stars and a note, and the facts",
        "A country's details, stamped once it's visited.",
      ),
      phone(
        "travels",
        "Battuta on a phone, dark theme: My travels, twenty visited countries grouped by year with their flags, ratings, dates and notes",
        "My travels: visits by year, with ratings and notes.",
      ),
      phone(
        "stats",
        "Battuta on a phone, dark theme: Stats, 20 of 249 countries visited, 8 percent of the world, and a world map with the Americas, Asia and Australia in amber and Russia hatched",
        "Stats and the world map the app draws itself.",
      ),
      phone(
        "arabic",
        "Battuta on a phone in Arabic: My travels in a right-to-left layout with Arabic country names and dates",
        "The same screen in Arabic, right to left.",
      ),
      phone(
        "welcome",
        "Battuta on a phone, dark theme: the welcome screen, the logo among round flags, three lines on what the app does, and Continue as guest",
        "Welcome: no account needed.",
      ),
      desktop(
        "explore",
        "Battuta on a laptop, dark theme: Explore sorted by area, Russia and Greenland on the wishlist, Canada, China, the United States, Brazil, Australia and India visited",
        "Explore on a laptop, largest countries first.",
      ),
      desktop(
        "country",
        "Battuta on a laptop, dark theme: Brazil's details in two columns, the stamped flag and visit card on the left, facts and ten neighboring countries on the right",
        "Country details in two columns, with the neighbors' flags.",
      ),
      desktop(
        "stats",
        "Battuta on a laptop, dark theme: Stats with the world map, visited countries in amber and the wishlist hatched, region filters, Replay my travels and Share my map",
        "Stats on a laptop: the map, Replay and Share, and visits by region.",
      ),
    ],
    links: { live: "https://battuta-travel.web.app", github: "https://github.com/AhmadAlmudhi/Battuta" },
  },
  {
    slug: "seventh-card",
    title: "The Seventh Card",
    tagline: "A real-time card game for 2 to 8 players, each playing on their own phone.",
    kind: "game",
    role: "Personal project",
    featured: true,
    overview:
      "The Seventh Card (الورقة السابعة) is a real-time, press-your-luck card game. Make a private room and share its 6-digit code with friends, or tap Quick Play to be matched at a table of four, with Robo, the game's computer player, in any empty seat. Each turn you Hit to take a card or Stay to keep your points: a number you already have busts you for the round, and seven different numbers end it at once, leaving everyone else on 0. It is built in Flutter for iPhone, Android and the web, in Arabic (the default) and English, with a store of boards, card designs, avatars, frames and emotes, many drawn from Saudi regions.",
    contributions: [
      "Wrote the whole ruleset as a pure TypeScript engine: each action takes the game from one state to the next with the events it caused, with no network, storage or timers, so every rule is tested on its own.",
      "Built the server on Cloudflare Workers and Durable Objects: a room per game over WebSockets, a matchmaker that seats Quick Play tables of four, and a wallet per player. The server runs every rule, so players can't cheat.",
      "Built the app in Flutter for iPhone, Android and the web, in Arabic (right to left) and English, and checked every screen in both languages on four phone sizes and two text sizes, so no text is cut short.",
      "Wrote Robo, the computer player: for each special card it works out how every choice changes each player's round and total, counts the cards left in the deck, and aims at the leader.",
      "Built the game's economy: gold from games, a daily gift, daily and weekly challenges and achievements, rewarded ads paid only once the server verifies Google's signature, coin packs whose App Store transactions the server checks, and Sign in with Apple or Google to keep a wallet across phones.",
      "Kept it smooth and readable: every update plays one beat at a time with sound and haptics, boards are drawn once and reused, and Reduce Motion is respected.",
      "Turned friends' play-tests into rules: new cards (Swap, Steal, Shield Breaker, minus cards), a rounds mode, and the Seventh Card leaving everyone else on 0.",
      "Built a stats dashboard for running the game: anonymous usage, retention at day 1, 7 and 30, active players and store activity, with a PDF report.",
    ],
    features: [
      "Quick Play: matched tables of four, with Robo in the empty seats; or a private room for 2 to 8 players, with a 6-digit code and a share link.",
      "Six special cards: Freeze, Draw Three, Shield, Swap, Steal and Shield Breaker, with + and − cards and x2.",
      "Play to a winning score or for rounds (first to win 3, 5, 7 or 10), in Normal or Hard Mode, with tie-break rounds.",
      "A store of 8 boards, 10 card designs, 30 avatars, 18 frames and 15 emotes, bought with gold earned by playing, from rewarded ads or coin packs.",
      "Rewards: a 7-day daily gift, daily and weekly challenges, and achievements whose top tiers unlock looks the store never sells.",
      "Emotes during play, light-hearted awards on the results screen, and a tutorial game against Robo with a tip for each new moment.",
      "Arabic (the default, right to left) and English, sound and haptics, and accounts with Sign in with Apple or Google.",
    ],
    impact: [
      "Robo's wrong special-card choices cut from 11.4% to 9.5%, measured on 5,130 choices each played out 80 times.",
      "Every screen checked in Arabic and English on four phone sizes and two text sizes: 364 cut texts and 15 overflows brought down to none.",
      "Over 600 automated tests across the rules engine, the server and the app, plus a nightly simulation of 10,000 games that checks every rule after every move.",
    ],
    skills: [
      "Flutter",
      "Dart",
      "TypeScript",
      "Cloudflare Workers",
      "Durable Objects",
      "WebSockets",
      "StoreKit 2",
      "Google AdMob",
      "Sign in with Apple and Google",
      "Vitest",
      "GitHub Actions",
    ],
    screenshots: [
      seventh(
        "home",
        "The Seventh Card on an iPhone: the home screen with the logo, your name and avatar, 1350 gold, Quick Play, Create room, Join room, Tutorial game, Store and Rewards",
        "Home: Quick Play, a room with friends, the store and rewards.",
      ),
      seventh(
        "najd-board",
        "The Seventh Card on an iPhone, on a Najdi board: your turn in round 4, a 5 drawn in the middle, your row of five numbers with a Shield, +6 and x2, and the Hit and Stay buttons",
        "Your turn, on a Najdi board: Hit or Stay.",
      ),
      seventh(
        "bust",
        "The Seventh Card on an iPhone: a second 8 drawn by another player, stamped Bust!, one player frozen, and your row of six numbers",
        "A duplicate number: bust, and that round scores 0.",
      ),
      seventh(
        "swap",
        "The Seventh Card on an iPhone, on a night-sky board: a Swap card and the prompt to choose two players whose number cards trade places",
        "Swap: pick two players to trade their numbers.",
      ),
      seventh(
        "scores",
        "The Seventh Card on an iPhone: the round 4 scores over the table, three players scoring and one busted, and the next round in 12 seconds",
        "The round's scores, then the next round deals itself.",
      ),
      seventh(
        "lobby",
        "The Seventh Card on an iPhone: a room's lobby on a Sadu-patterned board, with the 6-digit code, Copy code and Share link, four players with their avatars, and Start game",
        "The lobby: share the code and start the game.",
      ),
      seventh(
        "store",
        "The Seventh Card on an iPhone: the store's card designs, Classic in use and Najd, Geometric and Al-Ahsa for gold, with tabs for boards, avatars, frames and emotes",
        "The store: boards, card designs, avatars, frames and emotes.",
      ),
      seventh(
        "quick-play",
        "The Seventh Card on an iPhone: a Quick Play game to 200 on a playing-card board, against Robo, Robo 2 and another player",
        "Quick Play: matched with others, Robo in the empty seats.",
      ),
      seventh(
        "tutorial",
        "The Seventh Card on an iPhone: the tutorial game against Robo, with the tip Watch the colors explaining that red numbers are the most common",
        "The tutorial against Robo, with a tip for each new moment.",
      ),
    ],
  },
];
