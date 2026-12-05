import developerPortfolioImg from "@/assets/projects/developer-portfolio.jpg";
import { Project } from "@/types/project";

export const developerPortfolioProject: Project = {
  id: "proj-portfolio",
  title: "Full-Stack Developer Portfolio & Headless Admin CMS",
  slug: "developer-portfolio",
  shortDescription:
    "A production-grade, full-stack developer portfolio and headless CMS engineered with React 18, TypeScript, Three.js 3D physics, and a decoupled Express/MongoDB REST API.",
  description:
    "A full-stack portfolio platform and headless administrative CMS engineered for recruiter discovery, interactive engineering journey case studies, and live content management.\n\nBuilt on React 18, Vite, and TypeScript with Tailwind CSS and Framer Motion, it features real-time 3D Three.js magnetic particle physics, instant client-side state caching via TanStack React Query, and an administrative CMS with JWT authentication for dynamic management of projects, experiences, skills, and certifications.\n\nThe system includes documentation-grade project journey pages with sticky navigation, progressive-disclosure technical challenges, interview preparation panels, and resilient static-fallback hydration ensuring sub-second availability across edge CDNs even when the backend API is cold-starting.",
  category: "Full Stack",
  projectType: "Full-Stack Web App & Headless CMS",
  role: "Full-Stack Software Engineer & UI/UX Designer",
  status: "Published",
  featured: true,
  displayOrder: 5,
  period: "Apr 2026 – Present",
  startDate: "2026-04",
  endDate: "Present",
  highlights: [
    "Interactive 3D Particle Physics: Engineered real-time Three.js magnetic field canvas responding to cursor dynamics smoothly",
    "Headless Admin CMS Architecture: Built full CRUD administrative panels with JWT authentication for dynamic management of projects, experiences, skills, and certifications",
    "Engineering Journey Case Studies: Structured 12-part project storytelling pages featuring root-cause challenge teardowns, architecture diagrams, and interview prep",
    "Resilient Instant Hydration: Engineered TanStack React Query initialData + fail-fast GET timeouts so case studies load in <1s regardless of backend cold-starts",
    "Containerized & Cloud Deployed: Configured Docker Compose orchestration alongside Vercel edge deployment"
  ],
  tags: ["Full Stack", "React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Three.js", "Tailwind CSS", "Docker"],
  technologies: [
    "React 18",
    "TypeScript",
    "Vite",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "Three.js",
    "Tailwind CSS",
    "Framer Motion",
    "TanStack React Query",
    "JWT Auth",
    "Docker & Compose"
  ],
  problem:
    "Conventional developer portfolios only show static title-and-link cards, hide the actual problem-solving process behind code, require full Git commits for tiny resume tweaks, and fail or hang when free-tier backend APIs sleep.",
  approach:
    "Architected a decoupled full-stack platform pairing a fast React 18/TypeScript SPA with an Express/MongoDB REST API:\n\n• Storytelling Presentation Tier: Documentation-grade journey pages (`DocLayout` + sticky `TableOfContents` scroll-spy), compact 6-card homepage capping with dedicated `See More` archive routes, and Three.js ambient physics.\n• Headless CMS & Auth: JWT-authenticated admin managers (`ProjectManager`, `ProfileManager`, `Skills`, `Experience`, `Certifications`) with live documentation previews.\n• Fail-Fast Resilience Layer: Synchronous `initialData` hydration + `AbortController` GET timeouts (`3500ms`) ensuring instant renders even during server cold starts.",
  architecture:
    "Decoupled Full-Stack Architecture:\n\n• Client Tier: React 18, Vite, TypeScript, Tailwind CSS, Radix UI primitives, Framer Motion, and Three.js.\n• Data & Sync Layer: TanStack React Query with `hydrateProjectAssets` / `hydrateCertificationAssets` and `useSkills` legacy-taxonomy protection.\n• Backend REST API: Express.js service (`server/`) providing authenticated CRUD endpoints connected to MongoDB Atlas.",
  keyFeatures: [
    "Interactive 3D Three.js background & clean dark/light theme support",
    "Headless Admin CMS Dashboard with JWT auth and live case study preview",
    "12-section Engineering Storytelling reader with progressive disclosure & Interview Prep tabs",
    "Sub-second initialData + AbortController hydration across all public and `/my-work/:slug` routes",
    "High-resolution bundled certificate thumbnails & custom 16:9 project cover illustrations",
    "Automated integrity test suite (`node --test tests/portfolio.test.mjs`)"
  ],
  challenges:
    "Key engineering challenges solved in this codebase:\n\n• Slow Cold-Start Blocking on `/my-work/:slug`: `useProjectBySlug` lacked `initialData` and React Query retried 3 times without request timeouts, stalling Case Study loads on deployed builds.\n• PDF Certificate Blank Thumbnails: PDF certificates rendered no default preview thumbnails in browsers compared to PNG/JPG uploads.\n• Stale Backend DB Override: Old database entries overwrote updated local bundled image assets or legacy skill categories.",
  solutions:
    "Architectural fixes implemented & verified:\n\n• Instant Case Study Hydration: Added synchronous `initialData` to `useProjectBySlug`, fallback lookup from `useProjects()`, eager loading of `ProjectDetailPage`, and a 3.5s `AbortController` GET timeout.\n• Pre-Rendered Certificate Thumbnails: Generated crisp JPG preview thumbnails under `src/assets/certificates/previews/` hydrated via `hydrateCertificationAssets`.\n• Smart Asset Hydration: Preserved local Vite-bundled covers & updated 6-card skills taxonomy whenever API records contained legacy placeholder URLs or schemas.",
  results:
    "Verified engineering outcomes:\n\n• Sub-second Case Study route transitions with zero blocking spinners for published portfolio projects.\n• Automated integrity checks (`tests/portfolio.test.mjs`) validating asset resolution, privacy rules, route definitions, card caps, and timeout guards.\n• Clean Vercel production bundling via `vite build` and strict TypeScript typechecking.",
  learnings:
    "Key engineering lessons:\n\n• React Query `initialData` vs async `queryFn` caching tradeoffs on serverless backends.\n• Balancing static Vite asset bundling (`import` -> hashed CDN assets) with dynamic headless CMS updates.\n• Accessible component patterns (avoiding interactive `<a>` nested inside `<button>`, proper `aria-current`, scroll-spy IntersectionObserver).",
  github_url: "https://github.com/bhola-dev58/Portfolio",
  deployed_url: "https://bhola-yadav.vercel.app/",
  image: developerPortfolioImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "Designed and implemented the React/TypeScript frontend, Three.js particle background, Express/MongoDB headless CMS API, certificate preview pipeline, and engineering storytelling architecture"
    ]
  },

  beginning: {
    origin: "[TODO: Share your personal story on why you upgraded your portfolio from a standard showcase into a storytelling engineering portfolio.]",
    initialGoal: "Demonstrate engineering maturity, transparent learning workflows, and resilient full-stack design directly in the portfolio itself."
  },

  developmentJourney: [
    {
      stage: "1. Core Portfolio & Headless Express/MongoDB CMS",
      summary: "Built core sections, Express REST API (`server/`), JWT admin login, and CRUD managers for projects, skills, certifications, education, and profile.",
      keyDecision: "Backed every React Query hook with synchronous static fallbacks so the frontend stays 100% available offline or on edge static hosting.",
      outcome: "Eliminated broken blank states when database connections sleep."
    },
    {
      stage: "2. Visual Polish, Privacy Hardening & Performance Tuning",
      summary: "Replaced blank PDF card boxes with rendered JPG previews, generated unified 16:9 covers, capped home grids at 6 cards with `See More` archive routes, and fixed slow `/my-work/:slug` loading.",
      keyDecision: "Added `initialData` to `useProjectBySlug`, eager-imported `ProjectDetailPage`, and enforced a 3.5s `AbortController` GET timeout.",
      outcome: "Instant case study navigation (<1s) verified cleanly across production Vite builds."
    },
    {
      stage: "3. Project Journey & Storytelling Restructuring",
      summary: "Modularized project stories into typed datasets and reusable progressive-disclosure storytelling components (`StoryTimeline`, `ChallengeCaseList`, `InterviewPrepPanel`).",
      keyDecision: "Kept backward compatibility with existing flat CMS fields while introducing structured A–L storytelling blocks.",
      outcome: "Seamless upgrade across both curated TypeScript stories and CMS-created projects."
    }
  ],

  technicalChallenges: [
    {
      title: "Case Study Cold-Start Stalls on Production Deployments",
      problem: "Opening `/my-work/:slug` on the deployed site showed 'Loading engineering documentation...' for several seconds.",
      whyDifficult: "Even though `INITIAL_PROJECTS` held the case study locally, `useProjectBySlug` waited on an un-timeouted fetch() to a sleeping API plus React Query's 3 default retries.",
      initialAttempt: "Only provided static fallback inside `queryFn` catch/error handling.",
      failedOutcome: "React Query kept `isLoading === true` until HTTP timeouts finished.",
      rootCauseInvestigation: "Audited `useProjectBySlug`, `apiFetch`, and React Query options in `src/lib/api.ts` and `src/App.tsx`.",
      solution: "Added synchronous `initialData` on `useProjectBySlug`, cached lookup from `useProjects()`, a 3.5s `AbortController` GET timeout in `apiFetch`, and eager bundling of `ProjectDetailPage`.",
      verification: "Verified with automated regression test in `tests/portfolio.test.mjs` and production `vite build`.",
      learned: "Fallback logic inside `queryFn` still blocks UI renders; instant UX requires synchronous `initialData` plus bounded HTTP timeouts."
    }
  ],

  learningResources: [
    {
      name: "TanStack React Query, Vite, Radix UI & Tailwind CSS Docs",
      kind: "Official Docs",
      howUsed: "Referenced `initialData` caching semantics, accessible Accordion/Tabs primitives, and Vite asset hashing."
    },
    {
      name: "Browser DevTools & Automated Test Verification",
      kind: "Experimentation",
      howUsed: "Used Vite bundle output inspection and `node --test` assertions to catch chunk size spikes, asset regressions, and privacy leaks."
    }
  ],

  implementationStatus: {
    implemented: [
      "Public portfolio sections, `/my-work` explorer, 12-section `/my-work/:slug` storytelling pages, `/projects/all` & `/certifications` archive pages, and Admin CMS dashboard"
    ],
    tested: [
      "Automated `node --test tests/portfolio.test.mjs` integrity checks, TypeScript check (`tsc --noEmit`), and Vite production build."
    ],
    deployed: [
      "Hosted on Vercel (`https://bhola-yadav.vercel.app/`)."
    ],
    limitationsAndPlanned: [
      "Admin CMS form (`ProjectManager.tsx`) edits standard fields directly while rich structured arrays (`technicalChallenges`, `interviewPrep`) are maintained in code modules."
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Add any personal UX or backend lessons you would change in the next iteration of your portfolio.]"
    ]
  },

  interviewPrep: {
    pitch30s:
      "I built my developer portfolio as a decoupled React/TypeScript + Express/MongoDB headless CMS featuring real-time Three.js physics, structured 12-part engineering journey case studies, JWT-protected admin editing, and instant `initialData` resilience.",
    story2m:
      "I didn't want a fragile static site or a slow SPA that breaks when a free-tier API sleeps. So I paired an Express + MongoDB CMS with synchronous Vite-bundled `initialData`, fail-fast `AbortController` timeouts, smart asset hydration so local high-res covers never get overridden by stale URLs, and documentation-grade storytelling pages organized cleanly with accessible Radix components and automated integrity tests.",
    deepDive5m:
      "The data layer merges static strongly-typed datasets (`src/data/projects/`) with remote CMS mutations via TanStack React Query. Assets like PDF certificates get pre-rendered JPG previews hydrated automatically, section grids cap homepage noise at 6 items with dedicated archive routes, and every `/my-work/:slug` page renders an auto-generated scroll-spy Table of Contents alongside interactive challenges and interview prep tabs.",
    qa: [
      {
        category: "Architecture & Trade-offs",
        question: "Why combine a MongoDB CMS with static `initialData` in TypeScript?",
        answer: "Static `initialData` guarantees sub-second initial paint and 100% uptime on edge CDNs even if the backend API is offline, while the Admin CMS still lets me publish updates dynamically."
      },
      {
        category: "Challenge & Problem Solving",
        question: "How did you ensure `/my-work/:slug` opens in under a second?",
        answer: "Moved `useProjectBySlug` fallback from `queryFn` to synchronous `initialData`, added a 3.5s `AbortController` GET timeout, reduced retries, and eagerly imported `ProjectDetailPage`."
      }
    ]
  }
};
