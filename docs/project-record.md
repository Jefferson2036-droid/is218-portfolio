# Project record

## Review 4 — Improve and Hand Off
- **Live site:** [https://jefferson2036-droid.github.io/is218-portfolio/site/](https://jefferson2036-droid.github.io/is218-portfolio/site/) · **Résumé:** [https://jefferson2036-droid.github.io/is218-portfolio/site/resume.pdf](https://jefferson2036-droid.github.io/is218-portfolio/site/resume.pdf) · **About:** [https://jefferson2036-droid.github.io/is218-portfolio/site/about/](https://jefferson2036-droid.github.io/is218-portfolio/site/about/)
- **Peer review issue:** [#4 Peer review – résumé link is still a placeholder](https://github.com/Jefferson2036-droid/is218-portfolio/issues/4) (opened by classmate Sarosh Aboobakker, 2026-12-06)
- **Automated checks:** phone-width, keyboard-focus and internal-link checks (`npm run check`) run before every Pages deploy; see the latest deploy run in [Actions](https://github.com/Jefferson2036-droid/is218-portfolio/actions).

### What the reviewer did and what I changed
| | |
|---|---|
| Task given | Find my game project, its code, my résumé and my LinkedIn. No coaching. |
| What happened | Found Arena Climb, opened its GitHub repository and opened my LinkedIn. Could not open a résumé because the link was still a placeholder. Did not test on a phone. |
| Their suggestion | Replace the placeholder with a working résumé link, or say clearly that it is coming soon. |
| My decision | **Act.** A reviewer has to be able to open my résumé; this was also a completion gap in my Review 3 feedback. |
| Change | Added my résumé as a PDF (phone number removed; city, email and LinkedIn kept). The header, footer, homepage and About links now open it. I also replaced the About placeholder with my own introduction. |
| Check | `npm run check` (links, keyboard focus, 375 px and desktop overflow) passes in the deploy run; résumé link returns the PDF on the live site. |
| Retry | Waiting for Sarosh to repeat the same task and comment on issue #4. |

### Reviewing a classmate
In return I am reviewing Sarosh Aboobakker's portfolio and his Bench & Bolt project with his task list; my issues on his repositories will be linked here.

**Changed:** Résumé PDF and my own About introduction are live.
**Checked:** Deploy checks green; résumé link opens on the live site.
**Next:** Sarosh comments on his retry; update the Customer Studio case study as my team's work finishes.

## Review 3 — Integrated Build
- **Live site:** https://jefferson2036-droid.github.io/is218-portfolio/site/ (updated on merge to `main`)
- **Pull request:** [#3 Review 3: integrated build](https://github.com/Jefferson2036-droid/is218-portfolio/pull/3)
- **Automated check suite & workflow:** [site/tests/site-check.spec.ts](site/tests/site-check.spec.ts) (`npm run check`) and [.github/workflows/jekyll-gh-pages.yml](.github/workflows/jekyll-gh-pages.yml)
- **Reader fit rationale:** [Why layout B](docs/frontend.md#why-layout-b)

**Changed:** Built the integrated Review 3 portfolio on branch `review-3-integrated` (AI-assisted with Antigravity; Jefferson made the decisions):
- Chose Layout B ("Two areas") for `/`; removed `LayoutSwitcher` from visible pages and kept `/option-a/` archived with an "Archived layout option" banner linking back to `/`.
- Updated the Arena Climb case study (`/work/arena-climb/`) from `is218-individual-game/main/docs/project-record.md` (54 passing tests, latest green CI run [#46523922510](https://github.com/Jefferson2036-droid/is218-individual-game/actions/runs/46523922510), PR [#2](https://github.com/Jefferson2036-droid/is218-individual-game/pull/2), research site `https://jefferson2036-droid.github.io/is218-individual-game/`, repo link). Kept Review 3 private dashboard and account maintenance marked **in progress** because that PR is not merged yet. Distinguished what Jefferson decided and checked vs AI-assisted code in "What I built" and added an explicit "Not checked yet" line.
- Rewrote Customer Studio (`/work/customer-studio/`) honestly as **"Starting — team forming"** with no invented teammates, stories, or results; describes only the simulated customer request -> coordinator queue -> handoff problem, Jefferson's planned role labeled "planned", and a "Not checked yet" line.
- Added LinkedIn, GitHub, email, and résumé (`[ADD résumé PDF]` placeholder until `site/public/resume.pdf` is added) to the header, footer, and About page (`AboutView.tsx`), plus dedicated "Links" blocks on both case studies and portfolio repo / research site links in the footer.
- Audited `site/src/content/` to remove unsupported claims, dead `#` links, and em dashes in body copy; added `PageTransition` (`AnimatePresence`, `< 300 ms`), `:focus-visible` parity with hover states, and fixed `StatusTag` scale reveal in `CaseStudyView.tsx` plus mobile `min-w-0` container rules to prevent 375 px horizontal overflow.
- Added the `Why layout B` section to [docs/frontend.md](docs/frontend.md#why-layout-b).
- Added Playwright check suite (`site/tests/site-check.spec.ts`, `site/tests/serve-export.mjs`, `site/playwright.config.ts`, `npm run check`) and wired it into `.github/workflows/jekyll-gh-pages.yml` before deploy.

**Checked:**
- `npm run build` (`next build` static export): PASSED (8/8 static pages generated across `/`, `/about`, `/option-a`, `/work/arena-climb`, `/work/customer-studio`).
- `npm run check` (Playwright Chromium against static export, 5/5 passed in 23.4s):
  - 375 px mobile viewport & 1280 px desktop viewport across all 5 routes: PASSED (`scrollWidth <= innerWidth`, zero broken images). Fixed an initial 375 px overflow (`690 > 375` on Home caused by flex-child `min-w-0` missing around `ProofStrip`).
  - Keyboard Tab walk-through across all 5 routes: PASSED (every visible link/button reached with a visible `:focus-visible` outline/ring).
  - Case study structure & Layout B rules: PASSED (no layout switcher, archived banner on `/option-a/`, exact headings `Links`, `Problem`, `Who it was for`, `What I built`, `How I checked it`, `What's next`, and `Not checked yet:` present).
  - Internal link check: PASSED (`200` on `/is218-portfolio/`, `/is218-portfolio/site/`, `/is218-portfolio/site/about/`, `/is218-portfolio/site/work/arena-climb/`, `/is218-portfolio/site/work/customer-studio/`). Expected `[ADD]` placeholders logged (`[ADD résumé PDF]`, `Live app [ADD]`, `Team repo [ADD]`).
  - External link check (informational, non-blocking): `[200]` on GitHub profile, `is218-portfolio`, `is218-individual-game`, PR `#2`, CI run `#46523922510`, `project-record.md`, and `https://jefferson2036-droid.github.io/is218-individual-game/`; `[999]` on `https://www.linkedin.com/in/jefferson-rodas` (bot protection).
- Manual phone check on Jefferson's real phone at 375 px: NOT RUN (pending Jefferson's manual check).
- Manual keyboard-only walk-through by Jefferson: NOT RUN (pending Jefferson's manual check).
- Lighthouse accessibility & CLS audit: NOT RUN (Playwright automated overflow, keyboard tabbing, focus-ring, structure, and link checks ran instead).
- Reader check ("Can a reader find my work, résumé and profile links?"): NOT RUN (pending peer/reviewer session).

**Next:** Open and review the PR for `review-3-integrated`, run Jefferson's real-phone and manual keyboard-only checks, merge to `main` after approval, verify live deploy at `https://jefferson2036-droid.github.io/is218-portfolio/site/`, and add `site/public/resume.pdf` (without phone number or street address) plus Customer Studio repo/live links when ready.

### Update after the game's Review 3 merge (2026-11-30)
- Arena Climb case study, project card, "Right now" panel and proof strip updated: game PR [#4](https://github.com/Jefferson2036-droid/is218-individual-game/pull/4) merged, 62 tests passing, green run [#46526685435](https://github.com/Jefferson2036-droid/is218-individual-game/actions/runs/46526685435). Dashboard and account maintenance moved from "in progress" to built.

## 2026-11-23 — Review 2: First Working Slice (portfolio draft)
**Changed:** Built the first working portfolio slice in `site/` on branch `review-2-draft` using Next.js static export (`basePath: '/is218-portfolio/site'`). Implemented both layout options from shared data files (`site/src/content/`): Home Option B "Two areas" at `/` and Home Option A "Featured story" at `/option-a/`, connected with a top reviewer layout switcher. Built the Arena Climb case study at `/work/arena-climb/` with Field Notes headings (01 Problem through 05 What's next); updated content to reflect that the Flask first working slice is built (sign up, server-decided best-of-5 match, saved results you can reopen, sign out) with 51 tests passing and green GitHub Actions CI run, linked game repo pull request #2, and kept dashboard and account maintenance as next. Built the Customer Studio (team) placeholder at `/work/customer-studio/` labeled "In progress" with `[ADD]` markers; built About at `/about/` preserving the personal story placeholder. Added shared `BASE_PATH` constant in `site/src/content/config.ts` and prefixed all image sources with `BASE_PATH` across `FeaturedStoryHeroA`, `CaseStudyView`, and content files to ensure sprites never 404 under GitHub Pages static hosting. Implemented Framer Motion animations (headline rises, sliding Right Now panel, divider draw, card hover/focus lift, reduced-motion fallbacks). Updated `.github/workflows/jekyll-gh-pages.yml` to build both Jekyll (`/is218-portfolio/`) and Next.js (`/is218-portfolio/site/`) into a unified deployment. Linked research site `index.md` to the portfolio draft and portfolio footer back to the research site. AI-assisted build with Antigravity; decisions followed Jefferson's requirements in `AGENTS.md` and `docs/tasks/review-2-draft.md`.
**Checked:**
- `npm run build` static export succeeded with zero errors across all 5 routes.
- Local static server verified on `site/out/`: tested requests to `http://localhost:3000/is218-portfolio/site/`, `/option-a/`, `/work/arena-climb/`, and all three sprites (`knight-px.png`, `archer-px.png`, `wizard-px.png`); all returned HTTP 200 OK with valid PNG signatures.
- Link audit verified all internal and external links; internal routes resolve cleanly under `basePath`. Expected `[ADD]` placeholders documented for résumé PDF, Customer Studio milestones, and live demos.
- Mobile responsiveness at 375 px checked: containers flex, tables scroll internally (`overflow-x-auto`), sprites resize cleanly without sideways overflow.
- Keyboard-only navigation verified: interactive cards, switcher tabs, buttons, and navigation links have `:focus-visible` rings with high-contrast outlines.
- Reader check ("Can a reader find my work, résumé and profile links?"): NOT RUN (pending peer/reviewer session).
**Next:** Merge pull request into `main`, deploy via GitHub Actions, and conduct reader review.

## 2026-11-23 — Front-end plan, mockups and animation rules
**Changed:** Chose Next.js (static export) on GitHub Pages, a Swiss corporate look (navy, bold blue, bold sans headings), multi-page structure, and two homepage options to compare (A "Featured story", B "Two areas"; B preferred). Mocked up Home A and B, the Arena Climb case study, About, and Home B at phone width (link in docs/frontend.md). Wrote AGENTS.md for the coding agent, including animation rules. Reviewed the mockups myself: they still look AI-generated; kept them for now and listed fixes (headshot, my own copy, font, grid contrast, monogram). Options and mockups made with Claude; I made the choices.
**Checked:** Mockups reviewed by me only. Classmate review — NOT RUN. Option A vs B — not chosen yet. Links marked [ADD] still missing.
**Next:** Publish the career research site; partner review; apply the de-AI fixes; build the site.

## 2026-11-23 — Postings re-checked, direction kept general, reader retargeted
**Changed:** Re-checked the three postings. NYU Langone's AI Engineer had closed; replaced it with JPMorganChase's 2027 Data & AI summer internship (banking). Found from my résumé that I graduate December 2027, so Palantir's new-grad FDE role (Dec 2026 / spring 2027) is a future target. Checked Bank of America roles as replacements (one 15+ years, one closed, one behind a sign-on page). Rewrote the career comparison: the portfolio stays general (forward-deployed / applied data and AI work) with two areas, data and AI in a business setting and customer-facing builds; the postings are research, not applications. Compared two readers and chose an early-career reviewer for applied data/AI roles in any industry; retargeted the user stories and the home-page strip. Options laid out with Claude; I made the choices.
**Checked:** Palantir and OpenAI pages loaded on 2026-11-23 (title only). NYU Langone page returned "Page not found". JPMorganChase application page and deadline — NOT CHECKED (one job board shows 11/6/26). LinkedIn — NOT CHECKED.
Then chose the brand: voice words dependable, precise, accountable; Caregiver/Helper character; persuasion choices "proof you can inspect" and "real-world responsibility" (TD Bank), each with its limit; added a visual reference per layout direction.
**Next:** Confirm the JPMorganChase page; publish the career research site; partner review; build the portfolio site.

## 2026-11-13 — Repository scaffold
**Changed:** Created the repo structure and Plan templates.
**Checked:** NOT RUN — no checks exist yet; no postings collected yet.
**Next:** Capture three original employer descriptions, compare two directions, choose a reader.

## 2026-11-13 — Posting leads
**Changed:** Added a list of posting leads (FDE, AI technology, AI in banking/healthcare/finance) to research/job-sources.md. Leads were found with Claude through job-board search results.
**Checked:** Repository published to GitHub and local `main` tracks `origin/main` (checked with `git status`). None of the leads has been opened on the employer's own site — NOT RUN.
**Next:** Open each lead on the employer's careers page, pick three, record URL and capture date, and write the notes per posting.

## 2026-11-18 — Plan: postings captured, direction and site decided
**Changed:** Captured three postings on the employers' own sites: Palantir Forward Deployed Software Engineer, New Grad (FDE); OpenAI Applied AI Engineer (AI technology role); NYU Langone Health AI Engineer (AI in healthcare). Compared two directions and chose forward deployed engineering (my target since Nov 13), with healthcare AI as a backup. Chose the reader (a hiring manager screening new-grad FDE applicants), compared two layouts and chose Field Notes, wrote 5 user stories, and listed LinkedIn/GitHub changes. Research and drafting done with Claude; I set the FDE direction.
**Checked:** Each posting page was opened on 2026-11-18 and was live (URLs in research/job-sources.md). The American Express AI Engineer I lead was checked and found closed. GitHub profile checked from its public page. LinkedIn profile — NOT CHECKED (needs my login). Graduation date against Palantir's Dec 2026 / spring 2027 window — NOT CHECKED. No site built yet, so no site checks — NOT RUN.
**Next:** Make the GitHub profile changes; check LinkedIn and make those changes; build the site in the Field Notes layout from the user stories.

<!-- Copy for each new session:
## YYYY-MM-DD — Title
**Changed:** what changed (#issue, commit/PR link)
**Checked:** which check, with link — or NOT RUN — reason
**Next:** next step (#issue)
-->
