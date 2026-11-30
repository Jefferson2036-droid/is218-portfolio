# Task: Review 3 — Integrated Build (portfolio)

Read `AGENTS.md` first; its rules (including animations) apply. Build on `main`. Due **Wed Dec 2, 10 a.m.**

## Goal (from Canvas)
"Choose the portfolio layout that helps your reader find your work." Show the creative and group case studies, what Jefferson personally built, his résumé, his own GitHub and LinkedIn profiles, and working links to his projects. Describe group work in progress honestly. Try the site on a phone and with a keyboard, open the links, and explain how the layout and wording fit the chosen reader. Use only claims that can be supported.

## Work on a branch
Issue "Review 3: integrated build", branch `review-3-integrated`, small commits, pull request that closes the issue.

## Build steps
1. **Choose layout B "Two areas"** (Jefferson's choice). Remove the layout switcher from the visible pages. Keep `/option-a/` reachable only from the record as the archived comparison, with a small "Archived layout option" note on that page.
2. **Arena Climb case study:** update from `is218-individual-game` (read its `docs/project-record.md` on GitHub at build time): Review 2 slice plus the Review 3 dashboard and account maintenance **only if that PR is merged**; otherwise say "in progress". Link the game repo, its research site (https://jefferson2036-droid.github.io/is218-individual-game/) and the latest green test run. "What I built" says which parts Jefferson decided and checked and which code AI wrote.
3. **Customer Studio case study:** keep it honest. Status "Starting — team forming", no invented teammates, stories or results. Show only the problem the project addresses (a simulated customer's request → coordinator queue → handoff) and the role Jefferson plans to take, labeled "planned".
4. **Résumé:** link `resume.pdf` in the header, footer and About page. If `site/public/resume.pdf` is missing, keep the `[ADD résumé PDF]` label and list it in the PR description.
5. **Profiles and links:** GitHub https://github.com/Jefferson2036-droid, LinkedIn https://www.linkedin.com/in/jefferson-rodas, both research sites, both repos. Add a short "Links" block on each case study.
6. **Claims check:** go through every sentence in `site/src/content/`; remove or reword anything not backed by a link or record (no counters, no endorsements).
7. **Reader fit:** add a section to `docs/frontend.md` titled "Why layout B" explaining in 4–6 plain sentences how the two-areas layout and wording help an early-career reviewer find the work (see `docs/reader.md`). Keep Jefferson's voice simple and direct.

## Checks (record actual results)
- Automated: a Playwright script (Chromium) that visits every page at 375 px wide and at desktop width, asserts no horizontal scroll, tabs through every link/button and asserts a visible focus outline, and requests every internal and external link (report any non-200). Add it as `site/tests/site-check.spec.ts` with an npm script `npm run check`, and run it in the Pages workflow before deploy.
- Manual (Jefferson): phone check on his real phone and a keyboard-only pass. Leave rows in the record for him with "NOT RUN" until he fills them.

## Definition of done
- [ ] `npm run build` and `npm run check` pass; Pages deploy green; live at https://jefferson2036-droid.github.io/is218-portfolio/site/.
- [ ] `docs/project-record.md` has a new top section with exactly this heading: `## Review 3 — Integrated Build`, with links to the live site, the PR, the check output, the "Why layout B" section, and Changed / Checked / Next. Unrun checks say NOT RUN.
- [ ] Pull request opened; do not merge until Jefferson approves.

## Out of scope
Headshot and new visual design (waiting for Jefferson's photo and his own intro text), analytics, new pages.
