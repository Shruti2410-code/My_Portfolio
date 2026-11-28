# PROJECT_SPEC.md: Shruti's IDE-style portfolio

Read this whole file before every task. It is the source of truth. If something here conflicts with your own idea, follow this file. If something is missing, ask me instead of guessing.

---

## 1. Goal

A unique portfolio website for Shruti, a Java and Spring Boot backend developer and competitive programmer (B.Tech CSE 2027) who is looking for SDE roles.

- It must look like a Windows-style coding environment (an IDE), so a visitor instantly knows this is a coder who loves problem solving and Java.
- It must still be understandable to non-programmers: plain-English labels, clear numbers, no commands to type.
- Every part should feel personal and creative, never like a generic template.
- Shared on LinkedIn, resumes, and with recruiters.

---

## 2. Working rules for the AI tool

- Work on ONE phase at a time (see section 9). Show a short plan first, then build.
- Do not add any package or library without asking me first.
- Keep all text, numbers, and links in `src/data/`. No personal content typed directly inside components.
- Keep all colors in CSS variables in `src/styles/theme.css`. No hard-coded colors elsewhere.
- Commit to Git after each working step with a clear message.
- Explain any non-obvious code in short comments. I must be able to explain every part in an interview.
- Do not invent content. If a detail is marked TODO, leave a clearly visible placeholder and tell me.
- No extra effects beyond this spec: no sound, no confetti, no additional tickers, no picture emojis.

---

## 3. Tech stack

- React + Vite, JavaScript (not TypeScript), plain CSS (CSS variables, no CSS framework).
- Phases 1 to 4 build the COMPLETE website: every screen and animation in this spec, as a front-end site. It runs in the browser and needs no server of its own, because all content lives in `src/data/`. Deploy on Vercel or GitHub Pages.
- A custom window manager (drag, minimize, maximize, close). Ask before adding a drag library.
- Phase 5 (after the full site works) adds a small Spring Boot backend in a separate `backend/` folder for live LeetCode stats. The front-end must always keep working from `contest.js` as a fallback if the backend is down.

---

## 4. Design tokens (put in `theme.css` as CSS variables)

| Token | Value | Use |
|---|---|---|
| `--bg-page` | `#0d0e12` | Page and intro background |
| `--bg-window` | `#1e1f26` | Window body |
| `--bg-panel` | `#191a20` | Sidebars, cards |
| `--bg-titlebar` | `#16171c` | Title bars, tab strip |
| `--bg-taskbar` | `#101114` | Taskbar, ticker |
| `--border` | `#333640` | Hairlines |
| `--border-strong` | `#4b5060` | Buttons, chips |
| `--text` | `#c9d1d9` | Main text |
| `--text-muted` | `#8b93a1` | Secondary text |
| `--text-dim` | `#949ca9` | Comments, captions |
| `--white` | `#ffffff` | Headings |
| `--accent` | `#e5c07b` | Gold: main accent, matches LinkedIn banner |
| `--keyword` | `#c678dd` | Code keywords |
| `--string` | `#98c379` | Code strings, success, BUILD SUCCESS |
| `--number` | `#d19a66` | Code numbers |
| `--danger` | `#f06a63` | LIVE BUILD label, error text |
| `--danger-bg` | `#c42b1c` | Window close hover background |
| `--run` | `#2cbb5d` | Run button |

Fonts: JetBrains Mono (code, labels, windows) and a clean sans-serif (large headings, plain-English text). Self-host or use a font service only after asking me.

Style rules: flat design, no gradients, no heavy shadows. The only glow is on the profile photo.

---

## 5. App shell (Windows look)

- **Title bar** (32px): small icon + window title on the left; minimize, maximize, close on the RIGHT (Windows style, not Mac). Close button turns red (`--danger`) on hover.
- **Left activity strip + explorer** with these items: About me, Skills, Projects, Contests, Contact, Resume.pdf (downloads the PDF).
- **Taskbar** at the bottom: Windows icon on the left, one button per open window, clock on the right.
- **Window manager:** click an explorer item to open a window. Windows can be dragged by the title bar, minimized to the taskbar, maximized, closed. Clicking a window brings it to the front. Default window size is a share of the desktop area (the area above the taskbar): About me about 90% of width and height, all other windows about 80%, with a minimum of 640x420 and always clamped to the desktop area. Keep the 32px cascade, but keep windows fully on screen. Maximize and un-maximize keep working.
- On first load, the About me window opens automatically (configurable in the window manager).
- **Mobile (under about 700px):** no dragging. Windows stay full screen, the explorer becomes a simple menu, and the taskbar is a simple bottom bar.

---

## 6. Boot intro (plays before the homepage)

Total length about 3.5 seconds. Always show a **Skip intro** button in the top-right corner. Play once per visit (use `sessionStorage`).

1. Small header: `building Shruti's world...`
2. Four lines appear one by one, 450ms apart, each with a gold tag. Under them a thin gold progress bar fills as the lines appear, with the small caption `Learn. Backtrack. Optimize. Repeat.`
   - `> Backtracking from yesterday's bugs... [fixed]`
   - `> Optimizing O(n²) into O(n log n)... [faster]`
   - `> Waking up the API Gateway... [online]`
   - `> Loading contest rating 1735... [still climbing]` (read the number from `contest.js`)
3. Then a full-screen end state:
   - Small green line: `[INFO] BUILD SUCCESS`
   - Large white text types out `Hello, World.` letter by letter, about 45ms per letter, with a blinking gold cursor.
   - After it finishes, `I'm Shruti :)` fades in and slides up (from 14px below, 0.5s), in gold.
   - Then the homepage opens. Nothing else on this screen: no subtitle, no tagline.
4. Use only the text smiley `:)`. No picture emojis anywhere.
5. If the visitor prefers reduced motion, skip the typing and the slide and show the end state briefly.

---

## 7. Screens

### 7.1 Home (About me)

- **Window:** default size 1000x580 on desktop, always clamped to the desktop area (at most about 90% width and 85% height). If the window is smaller, the window body scrolls.
- **Header row:** profile photo on the left, name and animated role on the right.
  - **Profile photo:** circle, about 130px, 2px gold border, with a soft pulsing gold glow (about 2.4s loop). Photo file: `public/profile.jpg` (TODO: I will provide).
  - **Name:** `Shruti Prajapati` (large heading).
  - **Animated role line:** under the name, a typewriter loop that types a role, holds about 1.4s, erases it, then types the next, repeating forever. Roles come from `src/data/profile.js`: `Java Backend Developer`, `Spring Boot Developer`, `Competitive Programmer`. Type about 70ms per character, erase about 40ms per character, with a blinking gold cursor. Start only after the intro has finished. Clean up timers on unmount. Reduced motion: show the first role as static text. Screen readers read one static label (`Java Backend Developer`) and the animated text is `aria-hidden`.
- **Two columns below the header:** code on the left, Run output on the right, like an IDE run pane. Both panels reserve their height so nothing jumps. The content should fit without scrolling at the default size.
- **AboutMe.java code block**, styled like an editor, with a green **Run** button in its header. The Run button pulses gently until it is clicked. The code shows only the fields and `main` (the `introduce()` method body is not displayed):

```java
public class AboutMe {
    String name = "Shruti Prajapati";
    String role = "Java & Spring Boot Developer";
    String building = "API Gateway";
    int leetCodeRating = 1735;
    boolean openToSDE = true;

    public static void main(String[] args) {
        new AboutMe().introduce();
    }
}
```

- Values still come from `src/data/`.
- **Run behaviour:** clicking Run makes the output panel flash (a brief gold border/glow, about 300ms), then the lines appear quickly, about 100ms apart. Keep the `Running...` and `Run again` states and timer cleanup. Before the first run, the output panel shows a dim hint: `Press Run to execute AboutMe.main()`. Reduced motion: no flash, output appears at once.
- **Run output** still prints the five fields plus the final exit-code line:
  - `> Running AboutMe.main()...`
  - `Name       : Shruti Prajapati`
  - `Role       : Java & Spring Boot Developer`
  - `Building   : API Gateway`
  - `LeetCode   : 1735 rating | Top 11.84%`
  - `Status     : Open to SDE roles`
  - `Process finished with exit code 0`
- **700px and below:** stacked layout (photo, code, then output). When Run is clicked, smoothly scroll the output into view.

### 7.2 Skills (`Skills.java`)

Keep the sentence + grey arrow + gold value style and these six skills only. All text comes from `src/data/profile.js`.

- Add a line-number gutter in dim color: skills are lines 1 to 6, blinking gold cursor on line 7.
- Medium text size: row text, gold pills, and line numbers about 15px (`clamp(14px, 0.9vw + 8px, 17px)`, never larger than 17px). Row height about 40px. Proof comment text is 13px, dim. Keep the gold pill style, grey arrow with about 12px space on each side, and line numbers vertically centered with their row. Content should not need a scrollbar in a normal-sized window.
- On open, rows slide in from the left one after another (about 150ms apart, 0.45s each). Each gold value then pops in as a small pill with a quick gold glow.
- Proof comments take no space when closed (height 0, no margin/padding/border reserved), so rows sit evenly. On hover, keyboard focus, or tap, the comment slides open below its row (about 0.25s, height to about 24px, plus fade) and pushes rows below down; it closes when hover/focus leaves. Put proof inside the same row container as the text so hovering the comment keeps it open. Rows with empty proof (Spring Security) never expand.
- Hover or keyboard focus on a row: dark highlight, 2px gold left bar, arrow shifts about 5px to the right.
- Proof comments come from `src/data/profile.js` (a `proof` field per skill). Java proof is built from `src/data/contest.js` (`problemsSolved` rounded down to hundreds + `javaSolved`): "400+ LeetCode problems solved, 396 in Java"; Spring Boot: "used in: Gatekeeper, Eventify"; REST APIs: "used in: Gatekeeper, Eventify"; MySQL: "used in: Gatekeeper, Eventify"; Flyway: "used in: Gatekeeper"; Spring Security (JWT): leave the proof empty for now (no comment shown).
- On touch screens, tapping a row toggles its comment. Rows are keyboard-focusable.
- Reduced motion: no slide or pop, everything visible at once, comments still open on hover or tap.
- No ticker in this window. Only list these six skills from `src/data/profile.js`.

### 7.3 Projects

Window title: `Projects`. Explorer inside the window lists the projects as files: `Gatekeeper.md`, `Eventify.md`, `SortingVisualizer.md`. Works with any number of projects (file list, selected state, envelopes reset on switch). Do NOT use the traditional heading, description, tech-stack layout. Use this layout:

1. **Ticker strip at the top**: for projects with status `in progress`, a red `LIVE BUILD` label on the left; for completed projects, a `TECH STACK` label in the same style but using `--accent` instead of red. Then the project's tech stack scrolls right-to-left like a news ticker. About 16 seconds per loop, pauses on hover. Respect reduced motion (show static text).
2. **Project name** (large, white) plus a small status badge (`in progress` in gold on a dark gold background; `completed` in a quiet green-tinted badge using `--string`).
3. **Three envelopes in a row**: `What it is`, `How it's built`, `Tech stack`.
   - Each is a dark envelope with a triangular flap. On click the flap opens (rotateX 180deg, about 0.45s), and a paper slides up from inside the envelope.
   - The paper uses theme vars (`--paper-bg`, `--paper-border`, `--paper-ink`, `--paper-accent`) and must NEVER be blank. First line is bold (700) in `--paper-accent`; second line is regular in `--paper-ink`; paper text has at least 7:1 contrast. Keep JetBrains Mono.
     - What it is: `Dear visitor,` / `here's what this is.`
     - How it's built: `Psst...` / `here's how it works.`
     - Tech stack: `Ingredients:` / `what I cooked it with.`
   - The selected envelope gets a gold border and a gold label.
4. **A letter panel** below the envelopes. Initially it says `Click an envelope to open it` (with a gentle bounce). On click it shows that envelope's content, sliding up with a 0.4s fade. For "What it is", keep a `// what it is` label on top; description text is about 15px with line-height about 1.7; the panel grows to fit (no clipped text, no inner scrollbar on desktop).
   - **Gatekeeper - What it is:** "Gatekeeper is a microservices-based API gateway and management platform built with Java and Spring Boot. It is split into three services: a gateway that handles and forwards live client requests, a management service for users, routes and gateway policies, and an analytics service that processes access events and provides request statistics. Data is stored in an 8-table MySQL schema with foreign keys and unique constraints, with changes managed through version-controlled Flyway migrations."
   - **Gatekeeper - How it's built:** three services: `smart-gateway` (handles and forwards live client requests), `api-management` (manages users, routes and gateway policies), `analytics` (processes access events and provides request statistics).
   - **Gatekeeper - Tech stack:** gold-outlined chips: Java, Spring Boot, MySQL, Flyway.
   - **Eventify - What it is:** "Eventify is a college event management platform. Organizers can create events and book venues, attendance is tracked with QR codes, and verifiable certificates can be issued to participants. The backend is a Spring Boot 3 service (Java 21, Maven) with a MySQL 8 database, and the frontend is built in Angular."
   - **Eventify - How it's built:** three parts: `backend` (Spring Boot 3, Java 21, Maven), `frontend` (Angular), `database` (MySQL 8).
   - **Eventify - Tech stack:** gold-outlined chips: Java, Spring Boot, Angular, MySQL.
   - **Sorting Visualizer - What it is:** "Sorting Visualizer is a Java desktop app that shows how popular sorting algorithms work in real time. Bubble, Selection, Insertion and Merge Sort are drawn as color-coded bars that rearrange as the algorithm runs, with colors changing for comparisons and swaps. You can randomize the data, choose the array size (5 to 150 bars), adjust the animation speed, and pick the algorithm. Built with Java Swing and AWT."
   - **Sorting Visualizer - How it's built:** three parts: `visualizer panel` (draws the bars and their colors), `control panel` (controls for algorithm, array size and speed), `sorting algorithms` (one class per algorithm behind a common SortAlgorithm interface (OOP)).
   - **Sorting Visualizer - Tech stack:** gold-outlined chips: Java, Swing, AWT, OOP, Multithreading.
5. **Buttons:** `View code` (GitHub link) and optionally `What I learned`. Sorting Visualizer learned points: 1) turn a sorting algorithm into a real-time visual, with bars that change color on every comparison and swap; 2) animation in Java Swing: update data step by step, then repaint the screen; 3) run sorting on a background thread (multithreading) so the window never freezes; 4) give user control by adjusting animation speed and array size. Gatekeeper/Eventify learned points remain TODO.

**Honesty rules:**
- Gatekeeper and Eventify status are `in progress`. Never present them as finished.
- Keep project links and content in `src/data/projects.js`.

### 7.4 Contests

Window title: `Contests.exe`. All numbers come from `src/data/contest.js`.

- Big gold-white number: **1735** with a green `rising` indicator.
- Line under it: `Top 11.84% of LeetCode contest participants`, then `Global rank 103,981 of 894,294`.
- Rating line graph (SVG) from March 2026 to now. Draw it from the rating history array in `src/data/contest.js`, scaled automatically. Keep labels `Mar 2026` and `Nov 2026`, no axis numbers, and label the final point with `contest.rating`.
- Four stat cards: contests attended **16**, problems solved **403**, active days this year **244**, longest streak **61 days**.
- Difficulty bars: Easy **161**, Medium **224**, Hard **18**.
- Bottom status line: `> build passed: 16 contests | status: still climbing`
- Optional later: a small badge shelf (6 badges) and a mini submission heatmap.

### 7.5 Contact (`Contact.java`)

Keep it simple. No console, no commands.

- A short line: `Open to SDE roles`.
- Three clickable lines, each with a **Copy** button: Email, LinkedIn (`linkedin.com/in/shrutipjp`), GitHub (`github.com/Shruti2410-code`). Optionally LeetCode (`Shruti_2410`).
- **No phone number on the site.** The phone number goes only on the PDF resume.
- Do not write the email as plain text in the page source. Assemble it in JavaScript at runtime from parts in `src/data/profile.js`.
- A **Download resume** button (file: `public/resume.pdf`, TODO). This public copy must NOT contain my phone number. I will provide a web version of my resume; the version with my phone number is only for sending directly to recruiters.

### 7.6 404 page

Styled as a crash window titled `404.exe`:

```
Exception in thread "main" java.lang.NullPointerException:
  this page doesn't exist (yet).
    at Portfolio.render(404.java:1)
    at Visitor.wrongTurn(Link.java:42)
```

Below it, in gold: `Don't worry, no bugs were harmed. Let's get you back.` and a `Back to home` button.

### 7.7 Link preview (Open Graph)

So the link looks good when pasted on LinkedIn, WhatsApp, or messages:

- Add Open Graph and Twitter card tags in `index.html`: title `Shruti | Java Backend Developer Portfolio`, description `Java & Spring Boot backend developer. LeetCode 1735. Press Run to meet me.` and a 1200x630 image.
- Preview image: dark background, small green `[INFO] BUILD SUCCESS`, large `Hello, World. I'm Shruti :)`, and `Java & Spring Boot Backend Developer` in gold. Save as `public/og-image.png`.
- Add a favicon (a simple gold coffee-cup or `S` mark).

---

## 8. Folder structure

```
shruti-portfolio/
  PROJECT_SPEC.md
  README.md
  index.html
  public/            profile.jpg, resume.pdf, og-image.png, favicon
  src/
    components/
      boot/          BootIntro
      shell/         WindowFrame, Taskbar, Explorer
      home/          ProfileGlow, RunCodeBlock
      windows/       SkillsWindow, ProjectsWindow (EnvelopeCard, Ticker),
                     ContestsWindow, ContactWindow, NotFound
    data/            profile.js, projects.js, contest.js
    hooks/           useTypewriter, useWindowManager
    styles/          theme.css, animations.css
    App.jsx
    main.jsx
  docs/              screenshots of the design mockups
  backend/           Phase 5 only: Spring Boot service (do not create before Phase 5)
```

`profile.js`: name, role, links, skills. `projects.js`: each project's status, summary, services, stack, links. `contest.js`: rating, rank, percent, counts, history points.

---

## 9. Build phases (four phases, after each: I test, then we commit)

### Phase 1: Foundation and shell
- Vite + React setup, `theme.css` with the tokens above, empty `data/` files.
- Windows frame, explorer, taskbar, and the full window manager.
- **Done when:** windows open from the explorer, drag, minimize, maximize, close, and come to the front. The layout works on a phone with full-screen windows.

### Phase 2: Intro and home
- Boot intro (section 6) and the Home screen (section 7.1).
- **Done when:** the intro plays once per visit and Skip works; the photo glows; Run types the output; Run again works; reduced-motion is respected.

### Phase 3: Content windows
- Skills, Projects (with ticker and envelopes), Contests, and Contact, all reading from `data/`.
- **Done when:** every number and text comes from the data files; all links and Copy buttons work; envelopes open and show note paper text; nothing is blank.

### Phase 4: Polish and launch
- 404 page, Open Graph tags and image, favicon, accessibility pass, speed check, deploy, and a README.
- **Done when:** keyboard navigation works, text contrast is good, the page loads fast, the link preview shows correctly on LinkedIn, and the live link works.

### Phase 5: Spring Boot backend (starts only after Phase 4 is finished and deployed)
- A small Spring Boot service (Java, REST) in the `backend/` folder.
- One endpoint, `GET /api/leetcode/stats`, returns rating, top percent, global rank, contests attended, solved count by difficulty, and longest streak. It reads LeetCode's public data on the server and caches the result (refresh every few hours). LeetCode has no official public API for this, so handle failures and format changes gracefully.
- CORS allows only my portfolio domain. No secrets or keys in the repository.
- The Contests window calls this endpoint. If it fails or is slow, it falls back to `contest.js` with no visible error.
- Optional later: an endpoint for a contact form.
- Ask me before choosing a host for the backend.
- **Done when:** the Contests window shows live numbers, the fallback works when the backend is turned off, and the backend is deployed.

---

## 10. Content honesty

- Only claim what I can defend in an interview. Gatekeeper is in progress, and that must be visible.
- Skills are limited to the list in section 7.2.
- Numbers (rating, solved, streak) are updated by editing `contest.js` only.

---

## 11. Not doing (for now)

- No Run button on projects. Projects are not complete enough to run.
- No hire-me console or terminal commands.
- No sound, confetti, or extra tickers. The only ticker is in the Projects window.
- No phone number on the site.
- No backend during Phases 1 to 4. The Spring Boot service is Phase 5 only, after the full site is finished and working.

---

## 12. Open items I still need to provide

- Profile photo, web version of my resume PDF (without my phone number), and the final domain for the site.
- Short "What I learned" points for each project.
