import { TagVariant } from "./projects";
import { BASE_PATH } from "./config";

export interface CheckRow {
  check: string;
  result: string;
  variant: TagVariant;
}

export interface CaseStudy {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  role: string;
  stack: string;
  status: string;
  links: { label: string; href: string; placeholder?: boolean }[];
  sprites?: {
    images: { src: string; alt: string }[];
    caption: string;
  };
  sections: {
    number: string;
    heading: string;
    content: string[];
    bullets?: string[];
  }[];
  checks?: {
    rows: CheckRow[];
    notCheckedYet: string;
    footnote: string;
  };
  whatsNext: {
    content: string;
    aiNote?: string;
  };
}

export const arenaClimbCaseStudy: CaseStudy = {
  slug: "arena-climb",
  title: "Arena Climb",
  eyebrow: "CASE STUDY · CUSTOMER-FACING BUILDS · IS218, FALL 2026",
  summary:
    "A Knight / Archer / Wizard game where you climb ranks against a computer that reads your habits.",
  role: "Solo: research, decisions, checks (AI-assisted build)",
  stack: "Flask, Flask-Login, PostgreSQL / SQLite, pytest, Playwright, GitHub Actions",
  status: "Finished · 63 tests passing (CI green) · peer reviewed",
  links: [
    { label: "Code (GitHub)", href: "https://github.com/Jefferson2036-droid/is218-individual-game" },
    {
      label: "Research site",
      href: "https://jefferson2036-droid.github.io/is218-individual-game/",
    },
    {
      label: "Latest green CI run (#47880366659)",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/actions/runs/47880366659",
    },
    {
      label: "Peer review issue #5",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/issues/5",
    },
    {
      label: "Project record",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/blob/main/docs/project-record.md",
    },
    { label: "Change from peer review (PR #6)", href: "https://github.com/Jefferson2036-droid/is218-individual-game/pull/6" },
    { label: "Try it: setup steps", href: "https://github.com/Jefferson2036-droid/is218-individual-game#run-it" },
  ],
  sprites: {
    images: [
      { src: `${BASE_PATH}/img/knight-px.png`, alt: "Knight sprite" },
      { src: `${BASE_PATH}/img/archer-px.png`, alt: "Archer sprite" },
      { src: `${BASE_PATH}/img/wizard-px.png`, alt: "Wizard sprite" },
    ],
    caption: "Fighters rendered in Blender from free CC0 models (Quaternius), then pixelated.",
  },
  sections: [
    {
      number: "01",
      heading: "Problem",
      content: [
        "Rock paper scissors settles arguments, but nothing makes you play a second match. I wanted a reason to keep playing that still fits in one minute.",
      ],
    },
    {
      number: "02",
      heading: "Who it was for",
      content: [
        "College students filling a few minutes between classes on their phones. I compared this audience with a once-a-day \"Wordle-style\" player and chose the quick, 2048-style loop because I could test it with classmates.",
      ],
    },
    {
      number: "03",
      heading: "What I built",
      content: [
        "What I decided and checked: I chose the quick-competitor audience, the Knight/Archer/Wizard theme, cutting coins and gear to keep scope focused, switching from FastAPI to Flask + Flask-Login for supported authentication, and using the Strategy pattern instead of a single procedural function. I reviewed the diffs and verified every claim below by running pytest and checking GitHub Actions.",
        "Code written with AI assistance (Claude and Antigravity) for the Review 2 slice and the Review 3 integrated build on main:",
      ],
      bullets: [
        "Authentication: sign up, sign in, and CSRF-protected POST-only sign out with Flask-Login, Werkzeug password hashing, and open-redirect validation on the next parameter.",
        "Server-decided best-of-5 matches: the browser sends only a pick with X-CSRFToken; the server validates picks, runs each round, and records rounds and finished matches.",
        "Opponent Strategy classes (RandomStrategy, WinStayLoseShiftStrategy, PredictorStrategy, ChampionStrategy) selected by rank.",
        "Saved results pages (/results and /results/<match_id>) so players can reopen past matches.",
        "Private dashboard (stars to next rank, wins, losses, streak, last 10 matches) and account maintenance: display name change and password change that signs out every other session.",
        "Sessions that expire after 2 hours, and saves that count only once even if a pick is sent twice.",
      ],
    },
    {
      number: "04",
      heading: "How I checked it",
      content: [],
    },
    {
      number: "05",
      heading: "Peer review: issue, change, retry",
      content: [
        "Task I gave my classmate Sarosh, without coaching: create an account, finish a match, find the result again, change the display name, then make a second account and play again.",
        "What happened: everything worked. Each account saw only its own matches, and the display-name change saved. His suggestion: explain how the ranking and star system works, so new players know how to progress (issue #5).",
        "What I changed: I added a \"How climbing works\" panel to the dashboard (PR #6). It explains stars, the win-streak bonus, the rank ladder and that the computer gets smarter at each rank. It opens automatically for new players, and its rank names and star targets come straight from the game rules in the code, so the text cannot drift out of date. A new test checks it.",
        "Retry: Sarosh repeats the same task and records the result on issue #5.",
      ],
    },
    {
      number: "06",
      heading: "What's next",
      content: [],
    },
  ],
  checks: {
    rows: [
      {
        check: "Unit tests: rules (12), progression (8), opponent strategies (15), match logic (6)",
        result: "41 PASSED",
        variant: "done",
      },
      {
        check: "Flask integration tests (auth, open-redirect defense, POST sign-out, CSRF, isolation)",
        result: "12 PASSED",
        variant: "done",
      },
      {
        check: "Playwright browser journey test on 375 px mobile viewport",
        result: "1 PASSED",
        variant: "done",
      },
      {
        check: "GitHub Actions CI workflow on main (63 pytest tests total)",
        result: "GREEN (#47880366659)",
        variant: "done",
      },
      {
        check: "Wrong password, second user's access, expired session, repeated save, password change signs out other sessions",
        result: "PASSED · REVIEW 3",
        variant: "done",
      },
      {
        check: "Classmate peer review (issue #5) and fix (PR #6), with a test for the new panel",
        result: "DONE",
        variant: "done",
      },
      {
        check: "A/B playtest: does \"1 star to the next rank\" make players play again?",
        result: "1 REVIEWER · FULL TEST NOT RUN",
        variant: "progress",
      },
    ],
    notCheckedYet:
      "Not checked yet: a hosted public URL (the game runs locally with the setup steps) and an A/B playtest with more players.",
    footnote: "Results come from the public project record in is218-individual-game. Anything not run says so.",
  },
  whatsNext: {
    content:
      "Run the A/B playtest with more players, host the game at a public URL, and keep all checks green on every push.",
    aiNote:
      "How AI helped: I used Claude to search sources, draft planning docs and mockups, and write early prototype/API code, and Antigravity for the Flask rebuild, Strategy pattern refactor, security fixes, and tests. I made the product and architecture choices, and every result above comes from a check that actually ran.",
  },
};

export const customerStudioCaseStudy: CaseStudy = {
  slug: "customer-studio",
  title: "Bench & Bolt service desk (team)",
  eyebrow: "CASE STUDY · CUSTOMER-FACING BUILDS · GROUP CUSTOMER STUDIO, IS218",
  summary:
    "A staff tool for a bike repair shop: enter a repair request, find it in one queue, and move it through the agreed steps to handoff, with a record of who did what.",
  role: "Team of two with Sarosh Aboobakker. I built the service desk dashboard, staff sign-in and activity log, and reviewed Sarosh's workflow.",
  stack: "Python, Flask, SQLite, Jinja templates, CSS, pytest, Playwright (my review), GitHub Actions",
  status: "Working · 35 tests passing · classmate reviewed and retried",
  links: [
    { label: "Team repo (code)", href: "https://github.com/SaroshAboobakker/repair-shop-studio" },
    { label: "Try it: setup steps and demo logins", href: "https://github.com/SaroshAboobakker/repair-shop-studio#how-to-run-the-application" },
    { label: "Project record", href: "https://github.com/SaroshAboobakker/repair-shop-studio/blob/main/PROJECT-RECORD.md" },
    { label: "My dashboard (PR #2, reviewed by Sarosh)", href: "https://github.com/SaroshAboobakker/repair-shop-studio/pull/2" },
    { label: "Classmate review (issue #3)", href: "https://github.com/SaroshAboobakker/repair-shop-studio/issues/3" },
    { label: "Change from that review (PR #4)", href: "https://github.com/SaroshAboobakker/repair-shop-studio/pull/4" },
    { label: "Test run and setup steps (PR #5)", href: "https://github.com/SaroshAboobakker/repair-shop-studio/pull/5" },
  ],
  sections: [
    {
      number: "01",
      heading: "Problem",
      content: [
        "Our simulated customer, Maya Chen, runs Bench & Bolt, a fictional neighborhood bike repair shop. Repair requests arrive as paper notes and messages, so the coordinator can't see what is waiting, what was accepted, or who handled it.",
        "She needs one place to enter a request, see it in a queue, decide on it, and hand it off, without promising a booking or a payment she hasn't made.",
      ],
    },
    {
      number: "02",
      heading: "Who it was for",
      content: [
        "Shop staff at the front desk and the coordinator who decides on repairs. We chose staff intake over a public rider form: it covers the whole workflow with one role and avoids protecting staff actions from the public.",
      ],
    },
    {
      number: "03",
      heading: "What I built",
      content: [
        "Sarosh built the first version: the intake form, the queue, the status rules (Pending review → Accepted or Declined, Accepted → Completed) and the SQLite storage, using the Repository pattern. I joined, wrote the team plan, and built the part a shop employee actually works in.",
        "I mocked up three dashboard directions (split view, status columns, and a shop-floor overview) and chose the split \"service desk\": the queue on the left and the selected request on the right, so the coordinator can review and decide without leaving the page.",
      ],
      bullets: [
        "Staff sign-in with three fictional profiles (no sign-up page); passwords stored only as hashes, every page behind sign-in, and a check on every form.",
        "Queue with search and status filters, a progress bar per request, and only the buttons the current status allows.",
        "Activity log that saves who created a request and who changed its status; a refused change adds nothing.",
        "21 new tests (35 total), a GitHub Actions test run, and setup steps with one task for a new person.",
        "Customer change request (a Needs Follow-up flag): I estimated the data, screen and test changes and we deferred it, because the customer kit says not to add new scope during the finishing week.",
      ],
    },
    {
      number: "04",
      heading: "How I checked it",
      content: [],
    },
    {
      number: "05",
      heading: "Peer review: issue, change, retry",
      content: [
        "Task given to a classmate outside our team (Mo), without coaching: sign in as the front desk, enter a city-bike brake repair, try a blank entry, accept and complete it, try to complete a pending one, and restart.",
        "What happened: the workflow worked, but the plan called intake a coordinator job while the login was front desk, so it wasn't clear the front desk could do it (issue #3).",
        "What we changed: the plan now says the coordinator is a job, not a permission, and all three profiles can do every coordinator task (PR #4).",
        "Retry: Mo reread the plan and confirmed the permissions question is resolved. He also got the app running on his own computer, but his browser disconnected before he could check the restart, so that part is covered by our own checks.",
      ],
    },
    {
      number: "06",
      heading: "What's next",
      content: [],
    },
  ],
  checks: {
    rows: [
      { check: "Automated tests (pytest), fresh clone of main", result: "35 PASSED", variant: "done" },
      { check: "Sarosh's review of my dashboard: sign in, create, accept, complete, blank refused, restart", result: "PASSED (PR #2)", variant: "done" },
      { check: "My review of Sarosh's workflow: browser walkthrough, Pending → Completed refused, restart", result: "PASSED", variant: "done" },
      { check: "Classmate review (issue #3), fix (PR #4, reviewed by Sarosh) and retry", result: "RESOLVED", variant: "done" },
      { check: "GitHub Actions test run", result: "ADDED · FIRST RUN PENDING", variant: "progress" },
      { check: "Final acceptance with the simulated customer", result: "NOT RUN", variant: "progress" },
    ],
    notCheckedYet:
      "Not checked yet: a classmate-run restart check in a browser (Mo's browser disconnected), the first GitHub Actions run, and the final simulated-customer acceptance. The Needs Follow-up flag is deferred, not built.",
    footnote: "Results come from the team repo's project record, pull request reviews and issue #3. Maya Chen is a simulated customer (AI role-play), not a real client.",
  },
  whatsNext: {
    content:
      "Build the deferred Needs Follow-up flag, limit repeated wrong passwords, and give each person a private password instead of public demo logins.",
    aiNote:
      "How AI helped: I used Claude to compare layouts, draft code, tests and documentation, and run checks. I chose the design and scope, decided to defer the change request, and checked the results.",
  },
};


export const portfolioCaseStudy: CaseStudy = {
  slug: "portfolio",
  title: "This portfolio",
  eyebrow: "CASE STUDY · PORTFOLIO · IS218, FALL 2026",
  summary:
    "A portfolio built from real job-posting research, so a reviewer can quickly find evidence that I can do the work.",
  role: "Solo: research, decisions, checks (AI-assisted build)",
  stack: "Next.js (static export), GitHub Pages, Playwright checks, GitHub Actions",
  status: "Finished · peer reviewed",
  links: [
    { label: "Code (GitHub)", href: "https://github.com/Jefferson2036-droid/is218-portfolio" },
    { label: "Career research site", href: "https://jefferson2036-droid.github.io/is218-portfolio/" },
    { label: "Peer review issue #4", href: "https://github.com/Jefferson2036-droid/is218-portfolio/issues/4" },
    { label: "Project record", href: "https://github.com/Jefferson2036-droid/is218-portfolio/blob/main/docs/project-record.md" },
    { label: "Résumé (PDF)", href: `${BASE_PATH}/resume.pdf` },
  ],
  sections: [
    {
      number: "01",
      heading: "Problem",
      content: [
        "Target role: Forward Deployed Software Engineer (Palantir's new-grad posting). One responsibility from that posting: embed with a customer's team and own a problem from start to finish.",
        "Nearer term: JPMorganChase's 2027 Data & AI summer internship, which fits my December 2027 graduation and asks for building data and AI solutions under governance and privacy rules.",
        "The problem: a reviewer has about a minute to decide whether I can do that kind of work, so the site has to show proof fast, not just list skills.",
      ],
    },
    {
      number: "02",
      heading: "Who it was for",
      content: [
        "An early-career reviewer for applied data and AI roles in any industry. I compared this with an engineering lead at one AI company and chose the broader reader to keep my options open.",
      ],
    },
    {
      number: "03",
      heading: "What I built",
      content: [
        "I built two layouts from the same content and compared them: \"Featured story\" (one big case study first) and \"Two areas\" (data and AI in business next to customer-facing builds). I chose Two areas because a reviewer sees both sides of my work in one glance. The other layout is archived.",
      ],
      bullets: [
        "Case studies with the same five headings every time, so a reviewer always knows where to look.",
        "A \"what these roles ask for, and my proof\" table where every skill links to evidence, and skills I don't have yet say Learning.",
        "My TD Bank experience as real-world responsibility, plus my résumé, GitHub and LinkedIn on every page.",
        "Automated phone-width, keyboard-focus and link checks that run before every deploy.",
      ],
    },
    {
      number: "04",
      heading: "How I checked it",
      content: [],
    },
    {
      number: "05",
      heading: "Peer review: issue, change, retry",
      content: [
        "Task I gave my classmate Sarosh, without coaching: find my game project, its code, my résumé and my LinkedIn.",
        "What happened: he found Arena Climb, its code and my LinkedIn, but the résumé link was still a placeholder (issue #4).",
        "What I changed: I added my résumé as a PDF (phone number removed) so the header, footer, homepage and About links open it, and I replaced the About placeholder with my own introduction.",
        "Retry: Sarosh repeats the same task and records the result on issue #4.",
      ],
    },
    {
      number: "06",
      heading: "What's next",
      content: [],
    },
  ],
  checks: {
    rows: [
      { check: "No sideways scrolling at 375 px and desktop width (every page)", result: "PASSED · EVERY DEPLOY", variant: "done" },
      { check: "Keyboard focus visible on every link and button", result: "PASSED · EVERY DEPLOY", variant: "done" },
      { check: "Internal links (including the résumé PDF)", result: "PASSED · EVERY DEPLOY", variant: "done" },
      { check: "Classmate review (issue #4) and résumé fix", result: "DONE", variant: "done" },
      { check: "My own check on a real phone", result: "NOT RUN", variant: "progress" },
    ],
    notCheckedYet:
      "Not checked yet: a check on my own phone. LinkedIn blocks automated link checks, so that link was opened by hand.",
    footnote: "Results come from the deploy runs and project record in is218-portfolio. Anything not run says so.",
  },
  whatsNext: {
    content:
      "Fill in the Customer Studio case study with my real contribution once my team's work exists, and add a real photo.",
    aiNote:
      "How AI helped: I used Claude to compare job postings, lay out options and draft documents and mockups, and Antigravity to build the site and its checks. I picked the direction, reader, layout, voice and what to show, and checked the results on the live site.",
  },
};
