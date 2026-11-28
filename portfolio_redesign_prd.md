# Master Upgrade PRD — Shruti Prajapati Portfolio (v2.0 IDE Edition)

> **Instructions for the AI Orchestrator (OpenCode):**
> Read this entire document before editing any file. This is an **in-place upgrade** of an existing React + Vite + plain CSS portfolio — **do not destroy the project, do not rewrite it in TypeScript, and do not add Tailwind or external UI libraries**. Execute the work in the exact 4-Wave subagent order specified in Section 3 so parallel agents never touch the same files, then run every verification check in Section 5 before concluding.

---

## 0. Hard Constraints & Preservation Rules

1. **Tech Stack Lock:** React 18 + Vite + plain JavaScript + plain CSS only. **Do NOT run `npm install` for new UI/animation/icon libraries.** Use crisp inline SVGs and pure CSS. (Inter font is loaded cleanly via `<link>` in `index.html`; JetBrains Mono stays self-hosted via `@fontsource/jetbrains-mono`.)
2. **Preserve Core Identity:** This must remain **Shruti Prajapati's dark Code IDE portfolio**. Keep her name, photo (`/profile.jpg`), resume (`/resume.pdf`), favicon (`/favicon.svg`), OG image (`/og-image.png`), `vercel.json`, `vite.config.js`, all real URLs, email assembly logic, and all real LeetCode stats in `src/data/contest.js`.
3. **Preserve Signature Concepts (Upgraded, Not Deleted):**
   - Keep the **Boot Intro loading screen** — make it sleeker, sharper, and **~1.7 seconds** (half the old length).
   - Keep the **Interactive `AboutMe.java` Run button** — make it alive on load and interactive.
   - Keep the **Envelope metaphor in Projects** — fix the UX hierarchy by showing **3 unmistakable Project Cards first**, and when inspecting a project, clicking an envelope opens a **large, tactile overlapping Letter Sheet** right out of the envelope instead of dumping plain text below it.
   - Keep the **`Skills.java` code-line style** — surface proof comments by default instead of hiding them.
   - Keep the **Java `NullPointerException` 404 screen** — upgrade its styling to match the new dark IDE palette.
4. **Fix All Structural & Visual Problems Identified in Review:**
   - Remove the empty 48px left `activity-strip` and fuse branding + navigation into one unified IDE Explorer sidebar.
   - Remove the mismatched Windows desktop metaphor (floating cascading windows + Windows 4-square taskbar logo) and replace it with an **authentic Code IDE workspace** (full-bleed closable Editor Tabs + Top IDE Command Bar + Bottom IDE Status Bar).
   - Replace the muddy, washed-out charcoal/beige color palette with a crisp, high-contrast **Dark Modern IDE palette** with real surface elevation, rounded corners, subtle glows, and fixed typography hierarchy (`Inter` for UI/prose, `JetBrains Mono` for code/metrics).
   - Eliminate all visible `TODO:` placeholder strings in the UI.
   - Preserve full keyboard accessibility and `prefers-reduced-motion` support across CSS and JS.

---

## 1. Visual Design System (Exact Tokens)

All colors, shadows, radii, and fonts **must** live in `src/styles/theme.css` as `:root` custom properties. Components must never hard-code arbitrary hex colors.

### 1.1 Exact `:root` CSS Variables (`src/styles/theme.css`)

Copy these exact tokens into `src/styles/theme.css`:

```css
:root {
  /* Core Surfaces — distinct elevation ladder (never muddy/identical) */
  --bg-page: #090b10;          /* Deepest obsidian canvas */
  --bg-sidebar: #0e121b;       /* Explorer sidebar & top bar */
  --bg-editor: #121723;        /* Main editor workspace background */
  --bg-surface: #171e2e;       /* Cards, panels, code editor */
  --bg-surface-hover: #1e273b; /* Interactive hover surface */
  --bg-terminal: #0b0e15;      /* Terminal / run output background */
  --bg-titlebar: #0c1018;      /* Top command bar & tab strip */
  --bg-statusbar: #0c1018;     /* Bottom IDE status bar */

  /* Borders */
  --border: #222b3e;
  --border-strong: #33415c;
  --border-accent: rgba(245, 185, 66, 0.45);

  /* Text Hierarchy — strictly ordered from brightest to dimmest */
  --white: #f8fafc;            /* Headings, active items, hero numbers */
  --text: #cbd5e1;             /* Primary readable body text */
  --text-muted: #94a3b8;       /* Secondary labels, descriptions */
  --text-dim: #64748b;         /* Line numbers, comments, hints (ALWAYS dimmer than muted) */

  /* Vibrant IDE Accents (Java Gold + Spring Emerald + Sky Blue) */
  --accent: #f5b942;           /* Crisp warm IDE gold */
  --accent-soft: rgba(245, 185, 66, 0.12);
  --accent-glow: rgba(245, 185, 66, 0.28);
  --run: #22c55e;              /* Spring Boot emerald green */
  --run-soft: rgba(34, 197, 94, 0.14);
  --info: #38bdf8;             /* Crisp sky blue for secondary highlights & links */
  --info-soft: rgba(56, 189, 248, 0.12);

  /* Code Syntax Tokens */
  --keyword: #c084fc;          /* Vibrant violet */
  --type: #38bdf8;             /* Sky blue for classes/types */
  --string: #4ade80;           /* Bright emerald string */
  --number: #fb923c;           /* Crisp orange number */
  --danger: #f87171;           /* Coral red */
  --danger-bg: #dc2626;

  /* Envelope & Letter Stationery Tokens (Dark-mode harmonious warm parchment) */
  --env-body: #1a2234;
  --env-flap: #232d45;
  --paper-bg: #f6efe0;
  --paper-border: #d9c8a3;
  --paper-ink: #171c28;
  --paper-muted: #4b5563;
  --paper-accent: #8a5a08;

  /* Radii & Shadows */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 999px;
  --shadow-card: 0 8px 24px rgba(0, 0, 0, 0.28);
  --shadow-modal: 0 24px 64px rgba(0, 0, 0, 0.65);

  /* Typography */
  --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* IDE Shell Dimensions */
  --topbar-h: 40px;
  --tabs-h: 38px;
  --statusbar-h: 28px;
  --sidebar-w: 236px;
}
```

### 1.2 Typography Rule
- Set `body` default font to `var(--font-sans)` at `14px` (`line-height: 1.55`).
- Apply `var(--font-mono)` **only** to code blocks, terminal output, file names (`AboutMe.java`, `Gatekeeper.md`), line numbers, status bar items, keyboard badges (`Ctrl+K`), and large stat digits.
- Add Inter font in `index.html` inside `<head>`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
    rel="stylesheet"
  />
  ```

---

## 2. Subagent Execution Architecture (Zero-Conflict File Ownership)

Execute in **4 strict waves**. Do not start a wave until the previous wave finishes without errors. Within Waves 2 and 3, spawn subagents in parallel — each agent may **ONLY** create or edit files explicitly assigned to it.

| Wave | Subagent | Execution Mode | Owned Files (EXCLUSIVE) |
| :--- | :--- | :--- | :--- |
| **Wave 1** | **Agent 1: Foundation & Data** | Sequential (Run first) | `index.html`, `src/styles/theme.css`, `src/styles/animations.css`, `src/data/profile.js`, `src/data/projects.js` |
| **Wave 2** | **Agent 2A: IDE Shell & Navigation** | Parallel with 2B | `src/hooks/useWorkspaceTabs.js` (NEW), `src/components/shell/TopBar.jsx` (NEW), `src/components/shell/Explorer.jsx`, `src/components/shell/EditorTabs.jsx` (NEW), `src/components/shell/Taskbar.jsx`, `src/components/shell/CommandPalette.jsx` (NEW), `src/styles/shell.css` |
| **Wave 2** | **Agent 2B: Boot Intro & 404** | Parallel with 2A | `src/components/boot/BootIntro.jsx`, `src/components/windows/NotFound.jsx`, `src/styles/boot-and-404.css` (NEW) |
| **Wave 3** | **Agent 3A: About Me & Interactive Runner** | Parallel with 3B, 3C | `src/components/home/ProfileGlow.jsx`, `src/components/home/RunCodeBlock.jsx`, `src/styles/home.css` |
| **Wave 3** | **Agent 3B: Projects Grid & Envelope Letter** | Parallel with 3A, 3C | `src/components/windows/ProjectsWindow.jsx`, `src/styles/projects.css` (NEW) |
| **Wave 3** | **Agent 3C: Skills, Contests & Contact** | Parallel with 3A, 3B | `src/components/windows/SkillsWindow.jsx`, `src/components/windows/ContestsWindow.jsx`, `src/components/windows/ContactWindow.jsx`, `src/styles/views.css` (NEW) |
| **Wave 4** | **Orchestrator: Integration & QA** | Sequential (Run last) | `src/App.jsx`, `src/main.jsx`, cleanup of obsolete `src/components/shell/WindowFrame.jsx`, `src/hooks/useWindowManager.js`, `src/styles/phase3.css`, `src/styles/phase4.css`, plus full verification suite |

---

## 3. Detailed Specifications by Subagent

### Wave 1 — Agent 1: Foundation & Data

#### 3.1 `index.html`
- Update `<meta name="theme-color" content="#090b10" />`.
- Add Google Fonts `<link>` tags for `Inter` (weights 400, 500, 600, 700, 800) inside `<head>`.
- Keep all existing Open Graph, Twitter, favicon, and root div tags intact.

#### 3.2 `src/styles/theme.css`
- Replace contents completely with the exact `:root` variables from **Section 1.1**.

#### 3.3 `src/styles/animations.css`
- Define clean keyframes:
  - `cursor-blink`: crisp opacity blink (`0%, 49% -> 1; 50%, 100% -> 0`).
  - `avatar-pulse`: subtle gold-to-emerald ring glow using `var(--accent-glow)` and `var(--run-soft)`.
  - `run-pulse`: emerald ring pulse on the Run button.
  - `fade-up`: `opacity: 0; transform: translateY(10px)` to `opacity: 1; transform: translateY(0)`.
  - `letter-unfurl`: smooth spring-like modal entrance (`opacity: 0; transform: translateY(24px) scale(0.96)` to `opacity: 1; transform: translateY(0) scale(1)`).
  - `status-ping`: subtle pulse for the green `Open to SDE roles` dot.
- Keep the global `@media (prefers-reduced-motion: reduce)` override at the bottom forcing `animation-duration: 0.001ms !important`, `animation-iteration-count: 1 !important`, `transition-duration: 0.001ms !important`, and `scroll-behavior: auto !important`.

#### 3.4 `src/data/profile.js`
- Keep all existing personal data (`name`, `role`, `roles`, `codeRole`, `building`, `openToSDE`, `emailParts`, `resume`, `links`).
- Add these additive fields (do not delete existing keys):
  - `tagline`: `'Building resilient Spring Boot microservices, clean REST APIs, and solving algorithmic problems daily.'`
  - `location`: `'India'`
  - Update `skills` array: add a `category` (`'Core' | 'Backend' | 'Database'`) to each item, and fill the empty proof string for `Spring Security (JWT)` with `'stateless auth & protected API routes'`.
  - Update `boot`:
    - `header: 'shruti-ide · maven build'`
    - `caption: 'Learn. Backtrack. Optimize. Repeat.'`
    - `lines`: 3 crisp lines (not 4, so boot stays fast):
      1. `{ text: 'Compiling AboutMe.java & Spring context...', tag: 'ok' }`
      2. `{ text: 'Mounting microservices (Gatekeeper, Eventify)...', tag: 'ready' }`
      3. `{ text: 'Syncing LeetCode rating {rating} (Top {topPercent}%)...', tag: 'climbing', usesRating: true }`
    - `buildSuccess: '[INFO] BUILD SUCCESS in 0.42s'`
    - `hello: "Hello, I'm Shruti."`
    - `subline: 'Java & Spring Boot Backend Developer'`
    - `skip: 'Skip'`

#### 3.5 `src/data/projects.js`
- Keep all 3 projects (`gatekeeper`, `eventify`, `sorting-visualizer`), their real GitHub links, summaries, services, stacks, and statuses.
- Add to each project:
  - `tagline`: crisp 1-sentence pitch for the Project Card grid:
    - Gatekeeper: `'Microservices API gateway with live request routing, policy management, and access analytics.'`
    - Eventify: `'Full-stack college event platform with venue booking, QR attendance tracking, and verifiable certificates.'`
    - Sorting Visualizer: `'Real-time multithreaded Java Swing desktop app visualizing classic sorting algorithms step by step.'`
  - `themeType`: `'gateway' | 'eventify' | 'visualizer'` (used to render custom inline SVG visual banners on cards).
  - `envelopes`: rename the 3 envelopes to clear, scannable labels while keeping Shruti's charming stationery copy:
    - `what`: `{ label: 'Overview', greeting: 'Dear visitor,', line: 'What this project solves.' }`
    - `how`: `{ label: 'Architecture', greeting: 'Under the hood,', line: 'Services & system design.' }`
    - `tech`: `{ label: 'Stack & Learnings', greeting: 'Built with,', line: 'Tech choices & takeaways.' }`
- **CRITICAL — Remove visible `TODO:` strings:** Replace `learned: 'TODO: provide 2-3 points'` on `gatekeeper` and `eventify` with honest technical takeaways strictly derived from their existing summaries (add a JS comment `// Shruti: feel free to edit these points anytime`):
  - `gatekeeper.learned`:
    - `'Splitting gateway routing, policy management, and event analytics into three independent Spring Boot services.'`
    - `'Designing an 8-table normalized MySQL schema with foreign keys and unique constraints.'`
    - `'Managing repeatable, version-controlled database schema evolution with Flyway migrations.'`
  - `eventify.learned`:
    - `'Structuring a clean Spring Boot 3 (Java 21) REST API consumed by an Angular frontend.'`
    - `'Modeling event creation, venue booking, and QR-based attendance workflows in MySQL 8.'`
    - `'Generating verifiable participant certificates tied to recorded attendance.'`

---

### Wave 2 — Agent 2A: IDE Shell & Navigation

#### 3.6 `src/hooks/useWorkspaceTabs.js` (NEW)
Create a lightweight React hook managing IDE editor tabs (replacing the old floating window reducer):
- Exports `TAB_DEFS` (ordered array):
  1. `{ id: 'about', title: 'AboutMe.java', shortTitle: 'About', folder: 'src', ext: 'java', icon: 'java' }`
  2. `{ id: 'projects', title: 'Projects.md', shortTitle: 'Projects', folder: 'workspace', ext: 'md', icon: 'folder' }`
  3. `{ id: 'skills', title: 'Skills.java', shortTitle: 'Skills', folder: 'src', ext: 'java', icon: 'bolt' }`
  4. `{ id: 'contests', title: 'Contests.json', shortTitle: 'Contests', folder: 'stats', ext: 'json', icon: 'trophy' }`
  5. `{ id: 'contact', title: 'Contact.java', shortTitle: 'Contact', folder: 'src', ext: 'java', icon: 'mail' }`
- Hook `useWorkspaceTabs(initialOpen = ['about', 'projects'], initialActive = 'about')`:
  - State: `openIds` (array of open tab IDs), `activeId` (string or null).
  - `openTab(id)`: if `id` is not in `openIds`, append it; set `activeId = id`.
  - `closeTab(id)`: remove `id` from `openIds`. If `activeId === id`, switch `activeId` to the previous tab in `openIds`, or the next remaining tab, or `null` if none remain.
  - `selectTab(id)`: sets `activeId = id` (if not open, opens it).
  - Returns `{ tabs: TAB_DEFS, openIds, activeId, openTab, closeTab, selectTab }`.

#### 3.7 `src/components/shell/TopBar.jsx` (NEW)
Compact 40px IDE title/command bar spanning the full width at the top:
- **Left:** Mobile menu toggle button (`☰`, visible only on `<= 768px`), gold `S` monogram badge, and workspace title `shruti-portfolio` (hidden on very small screens) + subtle breadcrumb (`src / AboutMe.java`).
- **Center:** Interactive **Command Bar trigger button** styled like VS Code / IntelliJ search (`Search files or jump...` with a subtle `Ctrl+K` monospace badge). Clicking opens `CommandPalette`.
- **Right:** Crisp live availability pill: glowing green dot + `Open to SDE Roles` (clicking opens the `contact` tab) and a compact `Resume.pdf` link button opening `/resume.pdf` in a new tab.

#### 3.8 `src/components/shell/Explorer.jsx`
**Unified IDE Sidebar** (no empty 48px activity strip anywhere!):
- Props: `{ tabs, activeId, openIds, onSelect, mobileOpen, onCloseMobile }`.
- **Header:** `EXPLORER` uppercase tracked label + workspace folder `▾ SHRUTI-PORTFOLIO`.
- **Structured File Tree:**
  - Group 1 (`▾ src`): `AboutMe.java`, `Skills.java`, `Contact.java`
  - Group 2 (`▾ workspace`): `Projects.md`
  - Group 3 (`▾ stats`): `Contests.json`
  - Standalone link at bottom of tree: `Resume.pdf` (`<a href="/resume.pdf" target="_blank" rel="noreferrer">` with an external-link indicator icon).
- Each file item shows:
  - Distinct color-coded inline SVG file icon (orange-gold cup/brackets for `.java`, sky-blue icon for `.md`, emerald braces for `.json`, coral document for `.pdf`).
  - Active left gold accent indicator (`2px solid var(--accent)`), brighter surface (`var(--bg-surface)`), and white text when selected.
  - Small subtle dot indicator if the file is currently open in a tab.
- **Pinned Sidebar Footer (replaces dead space):** Compact row of 3 icon links (`GitHub`, `LinkedIn`, `LeetCode`) pulled directly from `profile.links`, with crisp tooltips and hover glow.
- **Mobile (`<= 768px`):** Renders as a clean slide-over drawer when `mobileOpen` is true (with dark overlay backdrop and Escape/backdrop click to close), so mobile never gets a cramped horizontal scroll bar fighting with tabs.

#### 3.9 `src/components/shell/EditorTabs.jsx` (NEW)
Authentic IDE editor tab bar directly above the main workspace:
- Props: `{ tabs, openIds, activeId, onSelect, onClose }`.
- Renders one tab per ID in `openIds`.
- Each tab has: file icon, `tab.title`, and a small `×` close button (`aria-label="Close {title}"`, stops click propagation).
- Active tab features: `background: var(--bg-editor)`, top `2px solid var(--accent)` highlight, white text, seamless bottom merge into the editor canvas (no bottom border on active tab).
- Inactive tabs sit on `var(--bg-titlebar)` with muted text and subtle hover lift.
- Horizontally scrollable with hidden/thin scrollbar if many tabs are open on smaller widths.

#### 3.10 `src/components/shell/Taskbar.jsx`
Refactor `Taskbar.jsx` into an **authentic 28px IDE Status Bar** (remove the Windows 4-square logo and taskbar window buttons completely):
- Props: `{ activeTab, onOpenTab }`.
- **Left items:**
  - Git branch indicator with inline SVG branch icon: `main`
  - Stack badge: `Java 21 · Spring Boot 3`
- **Right items:**
  - Clickable LeetCode stat pill (`LC 1735 · Top 11.84%`, imported from `contest.js`) — clicking jumps directly to `contests` tab!
  - Active file encoding/type (`UTF-8`, hidden on `< 640px`)
  - Live `HH:MM` clock (keeps the existing 1-second interval with cleanup).

#### 3.11 `src/components/shell/CommandPalette.jsx` (NEW)
Lightweight `Ctrl+K` / `Cmd+K` quick-jump modal:
- Props: `{ open, onClose, tabs, onSelect }`.
- Global `keydown` listener in `App.jsx` toggles palette on `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'` and closes on `Escape`.
- Inside modal: auto-focused search input filtering all 5 IDE files + quick actions (`Download Resume.pdf`, `Open GitHub`, `Open LinkedIn`, `Open LeetCode`).
- Supports `ArrowUp`, `ArrowDown`, `Enter`, and click selection. Closes immediately after selection.

#### 3.12 `src/styles/shell.css`
- Full CSS Grid IDE layout:
  ```css
  .shell {
    display: grid;
    grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
    grid-template-rows: var(--topbar-h) minmax(0, 1fr) var(--statusbar-h);
    height: 100dvh;
    background: var(--bg-page);
  }
  ```
- Main editor column (`grid-column: 2; grid-row: 2`) is a vertical flex column: `EditorTabs` on top + scrollable `.editor-canvas` below.
- `.editor-canvas` has a **subtle radial ambient highlight** at the top-right (`radial-gradient(circle at 85% 0%, rgba(245, 185, 66, 0.06), transparent 45%), radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.04), transparent 40%)`) over `var(--bg-editor)` so the workspace feels rich and dimensional, never flat gray.
- Empty workspace state (if user closes every tab): show a sleek IDE Welcome Empty State centered in `.editor-canvas` with `S` watermark, quick shortcut buttons (`Open AboutMe.java`, `Browse Projects.md`, `Press Ctrl+K to search`).
- Custom thin dark scrollbars (`scrollbar-width: thin`).
- Responsive `@media (max-width: 768px)`: single column (`grid-template-columns: 1fr`), sidebar transforms into slide-over drawer, topbar hides non-essential text, editor padding tightens cleanly.

---

### Wave 2 — Agent 2B: Boot Intro & 404

#### 3.13 `src/components/boot/BootIntro.jsx`
Keep `hasSeenIntro()` and `shruti-portfolio:intro-seen` in `sessionStorage` with `try/catch`.
Make it **fast (~1.7 seconds total)**, modern, and sharp:
- **Visual design:** Centered sleek IDE splash card (`width: min(520px, 100%)`, `background: var(--bg-surface)`, `border: 1px solid var(--border-strong)`, `border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-modal)`, subtle top gold-to-emerald gradient accent bar).
- **Phase 1 (`boot`, ~650ms total):**
  - Top row inside card: glowing `S` badge + `profile.boot.header` (`shruti-ide · maven build`) + always-visible `Skip` button (`Esc` also skips).
  - 3 lines appear rapidly at `180ms` intervals (replacing `{rating}` with `contest.rating` and `{topPercent}` with `contest.topPercent`).
  - Smooth animated gold-to-emerald progress bar fills to 100%.
- **Phase 2 (`end`, ~750ms total):**
  - Snaps cleanly to `[INFO] BUILD SUCCESS in 0.42s` in bright emerald (`var(--run)`).
  - Displays `Hello, I'm Shruti.` in crisp bold `Inter` (`clamp(28px, 5vw, 40px)`) with fade-up entrance (no slow 2-second character typing!).
  - Displays `Java & Spring Boot Backend Developer` underneath in gold (`var(--accent)`).
- **Phase 3 (`fadeout`, 280ms):**
  - Smooth opacity + subtle scale-out (`transform: scale(1.02)`), marks sessionStorage, calls `onComplete()`.
- **Reduced Motion:** Shows final `end` state immediately for `350ms`, then finishes.
- All timers stored in a ref and cleaned up properly on skip/unmount.

#### 3.14 `src/components/windows/NotFound.jsx`
- Keep the exact Java `NullPointerException` stack trace charm.
- Style as a centered dark IDE crash dialog card (`border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-modal)`, red/amber/green subtle IDE header dots or `404.java` tab header) with a primary gold CTA button `Back to Workspace` (`href="/"`).

#### 3.15 `src/styles/boot-and-404.css` (NEW)
- Contains all styles for `BootIntro.jsx` and `NotFound.jsx`, strictly using `theme.css` variables.

---

### Wave 3 — Agent 3A: About Me Hero & Interactive Runner

#### 3.16 `src/components/home/ProfileGlow.jsx`
Transforms the "boring first look" into a high-impact developer hero banner at the top of `AboutMe.java`:
- Props: `{ onNavigate }` (callback accepting a tab ID like `'projects'`, `'contests'`, `'contact'`).
- **Layout:** Elevated Hero Card (`background: var(--bg-surface)`, `border: 1px solid var(--border)`, `border-radius: var(--radius-lg)`, `padding: 24px`, subtle gold/blue gradient rim) containing:
  1. **Left — Avatar Block:** `104px × 104px` circular `/profile.jpg` with crisp gold ring + subtle `avatar-pulse` glow and an overlapping live emerald status dot at bottom-right.
  2. **Right — Identity & Actions:**
     - Small monospace greeting pill: `// available for SDE roles`
     - Bold `<h1>` `Shruti Prajapati` (`font-family: var(--font-sans)`, `font-weight: 800`, `clamp(28px, 3.6vw, 40px)`, `letter-spacing: -0.02em`).
     - Animated typing role line (keeps her typing/erasing loop across `profile.roles`, accessible `.sr-only` fallback, reduced-motion static pin) in crisp `var(--accent)`.
     - Concise 1-line `profile.tagline` in `var(--text-muted)`.
     - **Direct CTA Row (above the fold!):**
       - Primary Gold Button: `View Projects →` (calls `onNavigate('projects')`)
       - Secondary Button: `Resume.pdf` (opens `/resume.pdf` in new tab)
       - Ghost Button: `Contact Me` (calls `onNavigate('contact')`)
  3. **Bottom Strip inside or directly below Hero — 3 Interactive KPI Stat Pills** (grid of 3 cards, clickable to jump to the relevant tab!):
     - Pill 1 → `contests`: **`1735`** · `LeetCode Rating · Top 11.84%` (gold accent)
     - Pill 2 → `contests`: **`403`** · `Problems Solved · 61d Streak` (emerald accent)
     - Pill 3 → `projects`: **`3`** · `Java & Spring Boot Builds` (sky-blue accent)
     *(All numbers imported dynamically from `contest.js` and `projects.js`!)*

#### 3.17 `src/components/home/RunCodeBlock.jsx`
Upgrades her signature `AboutMe.java` code runner so it is **alive, rich, and interactive**:
- Props: `{ onNavigate }`.
- **Left Panel (`AboutMe.java` Editor):**
  - Clean IDE panel header with `AboutMe.java` filename, subtle `Java 21` badge, and prominent emerald **▶ Run** button (`background: var(--run-soft)`, `border-color: var(--run)`, pulsing subtly when idle).
  - Upgraded hand-written syntax highlighter distinguishing:
    - `KEYWORDS` (`public`, `class`, `void`, `static`, `new`, `int`, `boolean`, `true`, `false`, `final`) → `var(--keyword)`
    - `TYPES` (`String`, `List`, `AboutMe`) → `var(--type)` (crisp sky blue — previously types shared the same color as keywords!)
    - Strings → `var(--string)`
    - Numbers → `var(--number)`
    - Comments (`// ...`) → `var(--text-dim)`
- **Right Panel (`CONSOLE · JVM OUTPUT`):**
  - **Auto-runs automatically 400ms after first mount** (so first-time visitors NEVER stare at an empty dead gray box!), and visitors can still click **▶ Run again** anytime to replay the crisp staggered execution animation.
  - Terminal output renders with authentic Spring Boot / JVM style color-coded lines:
    - `[JVM]` executing `AboutMe.main()`
    - Aligned key-value rows (`Name`, `Role`, `Building`, `LeetCode`, `Status`) with color-coded keys (`var(--info)`) and values (`var(--white)` / `var(--run)`).
    - `Process finished with exit code 0` in emerald (`var(--run)`).
  - **Interactive Terminal Quick-Commands Bar** at the bottom of the output panel:
    - Label: `Quick inspect:` followed by 3 clickable monospace command chips:
      - `> open projects` → calls `onNavigate('projects')`
      - `> show skills` → calls `onNavigate('skills')`
      - `> view contests` → calls `onNavigate('contests')`
    - Turns the output console into a live navigation launcher!

#### 3.18 `src/styles/home.css`
- Clean spacing, responsive 2-column grid for `.run-code` on desktop (`>= 860px`) stacking to 1-column on narrow viewports (`< 860px`), 3-column KPI strip stacking cleanly on mobile (`<= 640px`), zero hard-coded hex colors.

---

### Wave 3 — Agent 3B: Projects Grid & Overlapping Envelope Letter

This is the single biggest UX fix from the review. Follow the two-stage flow strictly:

#### 3.19 `src/components/windows/ProjectsWindow.jsx`
Implements a clean **2-Mode View** inside the Projects tab:

##### Mode A: Project Showcase Grid (Default when opening `Projects.md`)
- Top section header: `Projects` title + concise subtitle (`Selected backend systems, full-stack builds, and Java apps. Click any project to inspect it.`).
- **3-Column Responsive Card Grid** (`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`) displaying all 3 projects side-by-side (`Gatekeeper`, `Eventify`, `Sorting Visualizer`).
- Every Project Card includes:
  1. **Custom Visual Banner (`120px` height):** A crisp, styled dark-gradient banner containing a **unique inline SVG illustration** per `project.themeType`:
     - `gateway` (Gatekeeper): Clean 3-node microservices architecture mini-diagram (`Client` → `Gateway` → `Auth / Analytics` → `MySQL`) rendered in gold/sky/emerald strokes.
     - `eventify` (Eventify): Stylized Event Ticket + QR grid + Verified checkmark graphic in sky/emerald/gold strokes.
     - `visualizer` (Sorting Visualizer): Ascending color-coded sorting bars with active comparison highlights in violet/gold/emerald.
  2. **Status Badge** floating cleanly in top-right of banner (`in progress` in warm gold pill, `completed` in emerald pill).
  3. **Project Title** (`project.name`, bold `Inter`), **1-line `project.tagline`**, and **Tech Stack chips** (max 4 pills).
  4. **Card Footer:** Primary `Inspect Project →` button (enters Mode B for that project) + subtle `GitHub ↗` external link button.

##### Mode B: Project Inspector + Oversized Overlapping Envelope Letter
Triggered when the user clicks any project card (or switches projects via compact top pills):
- **Top Bar:** `← All Projects` back button on the left + compact switcher pills (`Gatekeeper.md`, `Eventify.md`, `SortingVisualizer.md`) on the right.
- **Project Hero Strip:** Project Name + Status pill + Static Tech Stack pill bar (NO distracting scrolling red breaking-news marquee!) + prominent `View Code on GitHub ↗` button.
- **Interactive Envelopes Section (Her Original Dream, Executed Right):**
  - Clear micro-prompt: `Choose a sealed note to open the letter`
  - **3 Sleek Interactive Envelopes** in a 3-column row (`Overview`, `Architecture`, `Stack & Learnings`):
    - Styled with crisp dark-navy envelope body (`var(--env-body)`), angled SVG/CSS top flap (`var(--env-flap)`), subtle gold wax-seal dot in the center, cream paper peeking out (`var(--paper-bg)`), and envelope title below.
    - Hovering smoothly lifts the envelope (`translateY(-4px)`) and peeks the paper slightly higher.
  - **CRITICAL — Oversized Overlapping Letter Modal (NO plain box sitting below the envelopes!):**
    - Clicking any envelope sets `openEnvelope` (`'what' | 'how' | 'tech'`) and opens a **large, tactile overlapping Letter Sheet** centered over the workspace with a blurred dark backdrop (`rgba(9, 11, 16, 0.72)`, `backdrop-filter: blur(6px)`).
    - **Letter Sheet Styling:**
      - `width: min(640px, 92vw)`, `max-height: 82vh`, `overflow-y: auto`, warm stationery paper (`background: var(--paper-bg)`, `color: var(--paper-ink)`, `border: 1px solid var(--paper-border)`, `border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-modal)`), animated with `letter-unfurl`.
      - Top header strip inside letter: Project name badge + Envelope greeting (`Dear visitor,` / `Under the hood,` / `Built with,`) in `var(--paper-accent)` + crisp Close button (`×`, keyboard-accessible).
      - **Letter Body by Type:**
        - `what` (**Overview**): Full readable `project.summary` with generous line-height (`1.75`) + quick highlights.
        - `how` (**Architecture**): Clean structured component/service breakdown cards listing each `service.name` and `service.role` (styled as crisp blueprint rows inside the letter).
        - `tech` (**Stack & Learnings**): Tech stack chips at top + clean bulleted **What I Learned** list (`project.learned` — guaranteed array, zero `TODO` text!).
      - **Letter Footer:** Previous / Next envelope navigation buttons (`← Overview` / `Architecture →` / `Stack & Learnings →`) so the visitor can flip seamlessly through all 3 letters without even closing the modal!
    - Dismisses cleanly via Close `×` button, clicking the backdrop, or pressing `Escape`.

#### 3.20 `src/styles/projects.css` (NEW)
- All styles for the Project Showcase Grid, custom SVG banners, Project Inspector, tactile Envelope cards, and the oversized Overlapping Letter Modal (including full mobile responsiveness for `<= 768px`).

---

### Wave 3 — Agent 3C: Skills, Contests & Contact

#### 3.21 `src/components/windows/SkillsWindow.jsx`
- Keep her clever `Skills.java` line-numbered IDE editor look!
- Add a clean **Category Filter Bar** at the top (`All`, `Core`, `Backend`, `Database`) so visitors can slice skills or view all at once.
- **Surface Proof by Default:** Every skill row displays:
  - Line number (`01`, `02`, ...)
  - Main code statement: `I write code in` `->` `[Java]` (with crisp gold pill)
  - **Always-visible inline or sub-line proof comment** in syntax-comment styling: `// 400+ LeetCode problems solved, 396 in Java` — no hidden hover mystery! Hovering/focusing highlights the row with a crisp left gold accent bar and brightens the comment slightly.
- Keep the blinking cursor on the final line and reduced-motion support.

#### 3.22 `src/components/windows/ContestsWindow.jsx`
Upgrade her strongest quantitative proof point into a sleek analytics dashboard:
- **Hero Header Card:** Large bold `1735` rating (`var(--white)`), glowing emerald `▲ rising` badge, `Top 11.84% globally` highlight pill, and `Rank 103,981 / 894,294` + direct link to her LeetCode profile (`View LeetCode ↗`).
- **Upgraded Interactive SVG Rating Graph:**
  - Keep dynamic scaling from `contest.history`.
  - Add:
    - Subtle dashed horizontal gridlines (min, mid, max rating values labeled on left axis).
    - Soft vertical gold-to-transparent `<linearGradient>` area fill underneath the polyline (`<polygon>` or `<path>`).
    - Interactive hover/focus state on data points: hovering or focusing any point shows a crisp floating/SVG readout (`Contest #16 · Rating 1735`) and highlights that dot.
    - Final point highlighted in emerald (`var(--run)`) with rating callout.
- **4-Column Stat Cards** (`Contests Attended: 16`, `Problems Solved: 403`, `Active Days: 244`, `Longest Streak: 61 days`) with subtle icon accents and responsive 2-column grid on mobile.
- **Difficulty Breakdown Card:** Easy (`161`), Medium (`224`), Hard (`18`) with rounded progress bars, exact counts, AND calculated percentages (e.g., `55.6% Medium`).
- Keep her signature terminal footer line: `> build passed: 16 contests | 396 solved in Java | status: still climbing`.

#### 3.23 `src/components/windows/ContactWindow.jsx`
- Clean elevated layout:
  - **Availability Banner:** Emerald glowing status dot + `Open to SDE & Java Backend Roles` + crisp 1-line note (`Fastest response via Email or LinkedIn.`).
  - **2-Column Contact Card Grid** (1-column on mobile): Email (assembled dynamically via `profile.emailParts` — never hard-coded plain string), LinkedIn, GitHub, LeetCode. Each card has an inline SVG icon, label, clickable link, and a `Copy` button that turns emerald (`✓ Copied`) for 1.5s.
  - **Primary Action Footer:** Prominent gold button `Download Resume (PDF)` (`download="Shruti_Prajapati_Resume.pdf"`) + secondary `Send Email Directly` (`mailto:`) button.

#### 3.24 `src/styles/views.css` (NEW)
- Contains all styles for `SkillsWindow`, `ContestsWindow`, and `ContactWindow`, strictly using `theme.css` tokens and responsive rules for `<= 768px`.

---

### Wave 4 — Orchestrator: Integration & Cleanup

#### 3.25 `src/main.jsx`
Update CSS imports in this exact order:
```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import './styles/theme.css';
import './styles/animations.css';
import './styles/shell.css';
import './styles/boot-and-404.css';
import './styles/home.css';
import './styles/projects.css';
import './styles/views.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

#### 3.26 `src/App.jsx`
Wire everything cleanly:
- Check `isNotFound = !['/', '/index.html'].includes(window.location.pathname)`.
- Keep `BootIntro` gate via `hasSeenIntro()` (skipped if `isNotFound`).
- Use `useWorkspaceTabs(['about', 'projects'], 'about')` so visitors land on `AboutMe.java` with `Projects.md` already visible as a ready-to-click second tab!
- Manage `paletteOpen` (`Ctrl+K` / `Cmd+K` listener) and `mobileMenuOpen` (auto-closes when a tab is selected).
- Pass `onNavigate={openTab}` into `ProfileGlow` and `RunCodeBlock` so Hero CTAs, KPI pills, and Terminal Quick-Commands open the right IDE tabs seamlessly.
- Render:
  - `TopBar`
  - `Explorer` (left column / mobile drawer)
  - `<main className="workspace">` containing `EditorTabs` + `<div className="editor-canvas">` rendering the active tab view (or the sleek Empty Workspace welcome screen if all tabs are closed)
  - `Taskbar` (IDE Status Bar)
  - `CommandPalette` (when open)
  - `NotFound` overlay (when `isNotFound` is true)

#### 3.27 Safe Cleanup
After verifying no file imports them, delete the obsolete legacy files:
- `src/components/shell/WindowFrame.jsx`
- `src/hooks/useWindowManager.js`
- `src/styles/phase3.css`
- `src/styles/phase4.css`

---

## 4. Mandatory Self-Verification Protocol (Run Before Finishing)

The Orchestrator **MUST** run every single check below and fix any failure before reporting completion.

### Step 1: Production Build Check
```bash
npm run build
```
- **Pass criteria:** Exits with code `0`, zero warnings about unresolved imports, and creates `dist/`.

### Step 2: Static Hygiene & Regression Audits
Run these grep checks from the project root:

```bash
# 1. Zero visible TODO strings left in src/data or src/components
grep -rn "TODO:" src/data/ src/components/

# 2. Zero leftover references to deleted legacy files
grep -rn "useWindowManager\|WindowFrame\|phase3\.css\|phase4\.css\|activity-strip" src/

# 3. Verify no accidental external dependencies were added
cat package.json

# 4. Verify all critical public assets are still untouched
ls -la public/favicon.svg public/profile.jpg public/resume.pdf public/og-image.png
```
- **Pass criteria:**
  - Checks 1 and 2 return **empty output** (0 matches).
  - Check 3 shows only `react`, `react-dom`, `@fontsource/jetbrains-mono`, `vite`, `@vitejs/plugin-react`.
  - Check 4 confirms all 4 files exist.

### Step 3: CSS Variable Integrity Check
Verify every `var(--...)` referenced in `src/styles/*.css` and `src/components/**/*.jsx` is actually defined in `src/styles/theme.css`:
```bash
node -e '
const fs = require("fs");
const path = require("path");
const theme = fs.readFileSync("src/styles/theme.css", "utf8");
const defined = new Set([...theme.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map(m => m[1]));
defined.add("--i"); // local stagger var if used
function walk(dir, files = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, files);
    else if (/\.(css|jsx?)$/.test(p)) files.push(p);
  }
  return files;
}
let missing = [];
for (const file of walk("src")) {
  const txt = fs.readFileSync(file, "utf8");
  for (const m of txt.matchAll(/var\((--[a-z0-9-]+)/gi)) {
    if (!defined.has(m[1])) missing.push(`${file}: ${m[1]}`);
  }
}
if (missing.length) { console.error("MISSING CSS VARS:\n" + missing.join("\n")); process.exit(1); }
console.log("ALL CSS VARIABLES VALID (" + defined.size + " defined).");
'
```
- **Pass criteria:** Prints `ALL CSS VARIABLES VALID` and exits with code `0`.

### Step 4: Live Runtime & Interactive Flow Check
Start the dev or preview server (`npm run preview -- --port 4173`) and verify via headless browser (if available in environment) OR thorough DOM/component review against this checklist:

1. **Boot Intro (`/`):**
   - Loads cleanly, displays 3 rapid steps + progress bar, reveals `Hello, I'm Shruti.`, fades out in under 2 seconds.
   - `Skip` button and `Escape` key immediately dismiss it; reloading the same tab skips it via `sessionStorage`.
2. **IDE Shell & Navigation (Desktop `1440×900`):**
   - Zero empty left `activity-strip` — unified Explorer sidebar with `src/`, `workspace/`, `stats/`, `Resume.pdf`, and bottom social links.
   - Full-bleed Editor Tabs work: clicking sidebar opens/focuses tab, clicking `×` closes tab, closing all tabs shows Welcome Empty State.
   - `Ctrl+K` / clicking TopBar search opens Command Palette; typing filters files; `Enter` jumps; `Esc` closes.
   - Bottom IDE Status Bar shows `main`, `Java 21 · Spring Boot 3`, clickable `LC 1735`, and live clock (no Windows 4-square logo).
3. **About Me First Impression:**
   - Photo, name, typing role, 3 CTA buttons (`View Projects →`, `Resume.pdf`, `Contact Me`), and 3 KPI stat pills are all visible cleanly above the fold.
   - `RunCodeBlock` auto-runs on initial view with color-coded output; clicking `Run again` replays it; clicking terminal quick-commands opens the matching tabs.
4. **Projects Grid & Overlapping Envelope Letter:**
   - Opening `Projects.md` immediately displays **3 distinct Project Cards** with custom SVG visual banners (`Gatekeeper`, `Eventify`, `Sorting Visualizer`).
   - Clicking a card opens the Project Inspector with `← All Projects` back button and 3 tactile Envelopes.
   - Clicking an Envelope opens the **large overlapping Letter Modal** with warm stationery styling, complete text (zero `TODO`s), Prev/Next letter navigation, and clean close via `×` / backdrop / `Escape`.
5. **Skills, Contests & Contact:**
   - `Skills.java` shows proof comments visible by default and category filter pills work.
   - `Contests.json` renders gradient SVG chart with hover point inspection, 4 stat cards, and difficulty bars with percentages.
   - `Contact.java` renders assembled email, working Copy buttons (`Copied` state), and Resume download button.
6. **404 Route (`/nonexistent-page`):**
   - Skips boot intro and renders the upgraded dark IDE `NullPointerException` card with working `Back to Workspace` link.
7. **Mobile Viewport (`390×844`):**
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Hamburger button opens/closes the Explorer slide-over drawer cleanly.
   - Project cards stack to 1 column; overlapping Letter Modal fits comfortably inside `92vw` and scrolls smoothly.
8. **Console Cleanliness:**
   - Zero runtime React errors, zero uncaught exceptions, zero 404 asset requests.