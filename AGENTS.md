# AGENTS.md

`PROJECT_SPEC.md` is the source of truth for this repo. Read it in full before any task; if it conflicts with your assumptions, follow it. If something is missing, ask Shruti instead of guessing. The repo currently contains only the spec, so treat the folder tree in §8 as the intended structure, not as existing code, and build in the phase order it defines.

## Workflow
- One phase at a time (spec §9). Show a short plan first, then build. The user tests and commits after each phase; do not jump ahead.
- Commit to Git after each working step with a clear message.
- Ask before adding any package or library, including a drag library or a font service. No TypeScript and no CSS framework — React + Vite, JavaScript, plain CSS.

## Where things live
- All user-facing text, numbers, and links go in `src/data/` (`profile.js`, `projects.js`, `contest.js`). Never type personal content into components; UI numbers (rating, rank, counts) must be read from data.
- All colors live as CSS variables in `src/styles/theme.css`; no hard-coded colors elsewhere.
- `backend/` is Phase 5 only — do not create it while building Phases 1–4.

## Content honesty and privacy
- Do not invent content. Anything the user still owes (profile photo, resume PDF, email, domain, real contest history, project links, Eventify text, "what I learned" points, confirmation of the gateway/analytics descriptions) stays as a clearly visible TODO, and tell the user.
- Gatekeeper is `in progress` — never present it as finished. The smart-gateway and analytics one-liners are guesses and must remain marked TODO until confirmed.
- No phone number anywhere on the site, including the public `resume.pdf`. Assemble the email in JavaScript at runtime; never write it as plain text in the page source.

## UI constraints that are easy to break
- Only the Projects window has a ticker. No sound, confetti, picture emojis, or other extra effects; the only smiley is the text `:)`.
- Honor `prefers-reduced-motion`: skip the intro typing/slide and show static ticker text.
- The boot intro plays once per visit (`sessionStorage`) with a Skip button always visible. Mobile (<~700px): no dragging, full-screen windows, explorer becomes a simple menu.

## Phase 5 boundary
- The front end is static and must keep working from `contest.js` when the backend is down; failures and slow responses are silent.
- Backend: Spring Boot in `backend/`, `GET /api/leetcode/stats`, CORS limited to the portfolio domain, no secrets in the repo. Ask before choosing a host. Start only after Phase 4 is finished and deployed.

## Verification
- There are no developer scripts or CI yet. Use each phase's "Done when" checklist in spec §9 to decide when work is complete.
