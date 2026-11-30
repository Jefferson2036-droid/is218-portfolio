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
  status: "Integrated build done · 62 tests passing (CI green)",
  links: [
    { label: "Code (GitHub)", href: "https://github.com/Jefferson2036-droid/is218-individual-game" },
    {
      label: "Research site",
      href: "https://jefferson2036-droid.github.io/is218-individual-game/",
    },
    {
      label: "Latest green CI run (#46526685435)",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/actions/runs/46526685435",
    },
    {
      label: "PR #2 (merged)",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/pull/4",
    },
    {
      label: "Project record",
      href: "https://github.com/Jefferson2036-droid/is218-individual-game/blob/main/docs/project-record.md",
    },
    { label: "Live app [ADD]", href: "#", placeholder: true },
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
        check: "GitHub Actions CI workflow on main (62 pytest tests total)",
        result: "GREEN (#46526685435)",
        variant: "done",
      },
      {
        check: "Wrong password, second user's access, expired session, repeated save, password change signs out other sessions",
        result: "PASSED · REVIEW 3",
        variant: "done",
      },
      {
        check: "A/B playtest: does \"1 star to the next rank\" make classmates play again?",
        result: "NOT RUN",
        variant: "progress",
      },
      {
        check: "Partner review and keyboard-only playtest",
        result: "NOT RUN",
        variant: "progress",
      },
    ],
    notCheckedYet:
      "Not checked yet: live deployed app URL, A/B playtest with real players, and partner review.",
    footnote: "Results come from the public project record in is218-individual-game. Anything not run says so.",
  },
  whatsNext: {
    content:
      "Run the A/B playtest with real players, deploy a live app URL, act on a classmate's review, and keep all checks green on every push.",
    aiNote:
      "How AI helped: I used Claude to search sources, draft planning docs and mockups, and write early prototype/API code, and Antigravity for the Flask rebuild, Strategy pattern refactor, security fixes, and tests. I made the product and architecture choices, and every result above comes from a check that actually ran.",
  },
};

export const customerStudioCaseStudy: CaseStudy = {
  slug: "customer-studio",
  title: "Customer Studio (team)",
  eyebrow: "CASE STUDY · CUSTOMER-FACING BUILDS · STARTING",
  summary:
    "Team workflow project addressing how a simulated customer's request moves into a coordinator queue and handoff.",
  role: "Planned: workflow integration and automated checks (planned)",
  stack: "To be decided once the team forms [ADD]",
  status: "Starting — team forming",
  links: [
    {
      label: "Portfolio repo",
      href: "https://github.com/Jefferson2036-droid/is218-portfolio",
    },
    {
      label: "Career research site",
      href: "/is218-portfolio/",
    },
    { label: "Team repo [ADD]", href: "#", placeholder: true },
    { label: "Live app [ADD]", href: "#", placeholder: true },
  ],
  sections: [
    {
      number: "01",
      heading: "Problem",
      content: [
        "When a customer submits a request, teams need a clear, trackable path from the initial intake to a coordinator queue and final handoff so requests do not get lost or stalled.",
      ],
    },
    {
      number: "02",
      heading: "Who it was for",
      content: [
        "A simulated customer submitting a request, and the coordinator or delivery team managing the queue and handoff.",
      ],
    },
    {
      number: "03",
      heading: "What I built",
      content: [
        "Nothing is built yet (status: Starting, team forming). No teammates, stories, or results are listed before the team agrees on them.",
      ],
      bullets: [
        "Planned role (planned): contribute to the simulated customer request -> coordinator queue -> handoff workflow and write automated checks for my part once the team forms and picks the stack.",
      ],
    },
    {
      number: "04",
      heading: "How I checked it",
      content: [],
    },
    {
      number: "05",
      heading: "What's next",
      content: [],
    },
  ],
  checks: {
    rows: [
      {
        check: "Team formation and shared workflow scope",
        result: "STARTING",
        variant: "progress",
      },
      {
        check: "Automated checks for customer request, queue, and handoff",
        result: "NOT RUN",
        variant: "progress",
      },
    ],
    notCheckedYet:
      "Not checked yet: no application code, tests, or live deployment exist yet because the team is still forming.",
    footnote: "Status is reported directly from the current project state. Nothing is invented or claimed ahead of time.",
  },
  whatsNext: {
    content:
      "Form the team, agree on the simulated customer workflow and stack, define my individual slice, and build and verify the first working milestone.",
  },
};
