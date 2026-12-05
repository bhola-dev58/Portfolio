import cmritPlacementImg from "@/assets/projects/cmrit-placement-portal.jpg";
import { Project } from "@/types/project";

export const cmritPlacementProject: Project = {
  id: "cmrit-placement-portal",
  title: "CMRIT Placement Management System",
  slug: "cmrit-placement-portal",
  shortDescription:
    "Enterprise campus placement & training platform built for CMR Institute of Technology with 7 role-based portals, Google Sheets API v4 batch sync, coordinate-based pdfjs-dist mark card parsing, mock test engine, Socket.IO real-time updates, and Docker Compose deployment.",
  description:
    "A full-stack campus placement management and training platform built for CMR Institute of Technology (CMRIT) using React 18, Vite, Node.js, Express 5, and MongoDB.\n\nThe platform unifies placement operations across seven distinct role-based portals (Student, Faculty Placement Coordinator, Placement Officer, Placement Trainer, HOD, Placement Director, and Admin) backed by JWT authentication, Google Sheets API v4 synchronization, automated VTU PDF mark-card parsing, and an integrated mock test & placement readiness tracking suite.",
  category: "Full Stack",
  projectType: "Enterprise Full-Stack Web App",
  role: "Full-Stack Developer (Team of 4)",
  status: "Published",
  featured: true,
  displayOrder: 4,
  period: "Aug 2026 – Nov 2026",
  startDate: "2026-08",
  endDate: "2026-11",

  highlights: [
    "7-Role RBAC Architecture: Scoped dashboards for Students, FPC, Placement Officer, Trainer, HOD, Director, and Admin",
    "Google Sheets API v4 Sync: Idempotent USN-keyed mark synchronization grouped by academic batches (TylBatch / TylMarksV2)",
    "Coordinate-Based PDF Mark Card Parser: Uses pdfjs-dist Y-coordinate row grouping and P/F reverse scanning to extract VTU subject marks",
    "Mock Tests & Placement Readiness: Timed test engine, QuestionBank, PlacementReadinessIndex scoring, resume verification, and waiver workflows",
    "Production Security & Dockerization: JWT auth, bcrypt hashing, Helmet, rate limiting, MongoDB/XSS sanitization, Socket.IO alerts, and Docker Compose"
  ],

  tags: ["Full Stack", "React.js", "Node.js", "Express.js", "MongoDB", "Docker", "Socket.IO", "JWT"],
  technologies: [
    "React 18",
    "Vite",
    "Tailwind CSS",
    "Bootstrap",
    "Recharts",
    "Node.js",
    "Express 5",
    "MongoDB",
    "Mongoose",
    "Socket.IO",
    "Google Sheets API v4",
    "pdfjs-dist",
    "JWT",
    "Docker"
  ],

  problem:
    "Campus placement workflows across departments rely heavily on fragmented spreadsheets, manual mark verification from semester PDFs, ad-hoc student notifications, and isolated trainer evaluations, making batch-wide placement readiness tracking and drive eligibility checks error-prone and slow.",

  approach:
    "Engineered a decoupled MERN architecture combining automated data ingestion pipelines with strict role-scoped governance:\n\n• 7-Role Portal & RBAC Middleware: Auth middleware (`protect` & `authorize(...roles)`) isolates permissions across Student, FPC, Placement Officer, Placement Trainer, HOD, Placement Director, and Admin routes.\n• Google Sheets Sync Engine: Connects via Service Account credentials (`googleapis`) to upsert student TYL marks (Aptitude, Soft Skills, Language, Programming, Core) by unique USN without duplicating records.\n• Coordinate-Aware PDF Parser: Extracts geometric `(x, y)` text tokens via `pdfjs-dist`, groups misaligned rows within a 5px vertical tolerance, and scans backwards from Result (`P`/`F`) anchors to reliably extract Internal, External, and Total marks.\n• Assessment & Verification Workflows: Added timed mock tests (`MockTestAttempt`, `QuestionBank`), soft-skills trainer resume verification, KYC checks, and waiver requests.",

  architecture:
    "Decoupled Client-Server & Real-Time Architecture:\n\n• Frontend Client (React 18 + Vite): Role-based routing dashboards, Recharts placement analytics, html2pdf.js resume builder, Excel (`xlsx`) reporting, and Socket.IO real-time client.\n• API Tier (Node.js + Express 5): 18 modular route groups secured with JWT cookies/tokens, Helmet security headers, `express-rate-limit`, `express-mongo-sanitize`, and XSS middleware.\n• Data Tier (MongoDB + Mongoose): 31+ normalized domain schemas covering `UserRole`, `StudentProfile`, `Drive`, `Company`, `Application`, `TylMarksV2`, `TylBatch`, `MockTest`, `Resume`, `AuditLog`, and `Notification`.\n• Deployment & Automation: Multi-service `docker-compose.yml` (client, API, MongoDB) plus automated setup scripts (`setup.sh`, `setup.bat`, `setup.ps1`).",

  keyFeatures: [
    "Role-Based Access Control across 7 Campus & Placement Stakeholders",
    "Automated Google Sheets API v4 Synchronization with USN-Keyed Upserts",
    "Loose-Mode Coordinate PDF Mark Card Parser via pdfjs-dist",
    "Timed Student Mock Test Catalog, Attempt Tracking & Question Bank",
    "Placement Drive Management, Eligibility Filtering & Shortlisted Records",
    "Trainer Subject Scoping, Resume Verification & Waiver Workflows",
    "Real-Time Student Notifications & Broadcasts via Socket.IO",
    "One-Command Docker Compose Stack with Seeding & Cross-Platform Setup Scripts"
  ],

  challenges:
    "Key technical bottlenecks solved:\n\n• Misaligned PDF Mark Card Extraction: Standard linear text extractors scramble tabular VTU semester PDFs when dates or remarks shift column alignment.\n• Multi-Batch Sheet Synchronization Drift: Importing large spreadsheet cohorts risked duplicate student rows or crashing on empty/non-numeric placeholders.\n• Strict Role Boundaries Across Staff Portals: Trainers, HODs, and placement officers required finely scoped visibility by subject domain and graduation batch without leaking cross-department records.",

  solutions:
    "Architectural interventions implemented:\n\n• Geometric Row Reconstruction: Implemented a 5px Y-coordinate row grouping pass paired with backwards P/F anchor scanning in `pdfjs-dist` with manual human-in-the-loop review before commit.\n• Idempotent Batch-Isolated Upserts: Keyed spreadsheet imports cleanly on student USN under `TylBatch` records while gracefully skipping blank/non-numeric tokens.\n• Scoped RBAC & Audit Logging: Enforced subject-level trainer assignments, global batch selectors in the staff navbar, and immutable `AuditLog` tracking across critical academic mutations.",

  results:
    "Engineering deliverables & verified capabilities:\n\n• 31+ Mongoose Domain Schemas & 18 Express API Route Modules powering end-to-end campus placement operations.\n• 7 Distinct Role Portals secured with JWT authentication, bcrypt hashing, rate limiting, and NoSQL/XSS protection.\n• ~100% Parsing Accuracy validated on benchmark VTU semester mark sheets using coordinate reconstruction.\n• Full Docker Compose & Cross-Platform Setup orchestration enabling single-command local provisioning.",

  learnings:
    "Core engineering takeaways:\n\n• Designing complex multi-tenant RBAC hierarchies cleanly across frontend route guards and backend Express middleware.\n• Geometric PDF token reconstruction algorithms for resilient real-world document parsing.\n• Idempotent third-party spreadsheet synchronization pipelines using Google Service Accounts.\n• Hardening Node.js/Express APIs with layered security middleware, audit trails, and containerized orchestration.",

  github_url: "https://github.com/cmrit-repo/cmrit-placement-bureau",
  deployed_url: undefined,
  image: cmritPlacementImg,

  teamContext: {
    mode: "Team",
    collaborators: [
      "Bhola Yadav (@bhola-dev58)",
      "Deepak Bhat (@Deepakbhat-18)",
      "Hitesh Golla (@Hiteshgolla)",
      "Himanshu Nikam (@whitesdam)"
    ],
    myContributions: [
      "[TODO: Specify which modules you personally implemented vs your collaborators (e.g., Trainer subject scoping, Mock Test UI, Google Sheets sync, PDF mark card parser, or Docker setup).]"
    ]
  },

  beginning: {
    origin: "[TODO: Share in your own words how the CMRIT Placement Management System project started with your team and what problem motivated it on campus.]",
    initialGoal: "Unify fragmented student profiles, placement drives, TYL mark tracking, and mock test preparation into a single role-based campus portal."
  },

  problemAnalysis: {
    summary: "Placement offices, trainers, HODs, and students operated across disconnected Google Sheets, semester mark PDFs, and manual notification channels.",
    whoExperiencesIt: "Students applying for drives, Placement Trainers tracking TYL batches, FPCs/HODs auditing department stats, and Placement Officers managing drives.",
    whyItMatters: "Mistakes in CGPA, backlog checks, or synced marks can disqualify eligible students or delay drive shortlists."
  },

  researchAndPlanning: {
    researchedConcepts: [
      "Google Sheets API v4 batch reads mapped dynamically across columns H to AH",
      "`pdfjs-dist` raw `(x, y)` coordinate extraction vs plain linear text streams",
      "JWT + role middleware (`protect`, `authorize(...roles)`) across 7 campus stakeholders",
      "CSS Modules external styling rules documented in repository AGENTS.md"
    ],
    stackDecisions: [
      {
        tech: "MERN Stack (React 18 + Express 5 + MongoDB + Mongoose)",
        reason: "Matched team velocity and allowed clean separation between 18 backend API routes and role-grouped frontend pages.",
        alternativeConsidered: "Monolithic server templates or FastAPI rewrite (tracked later in PRD V2 roadmap)."
      },
      {
        tech: "`pdfjs-dist` Geometric Coordinate Parser",
        reason: "VTU mark sheets shift columns around dates/remarks; grouping by 5px Y-coordinates and scanning backwards from `P`/`F` recovers clean marks.",
        alternativeConsidered: "Linear regex over raw extracted text, which breaks across multi-line cells."
      }
    ]
  },

  developmentJourney: [
    {
      stage: "1. Domain Modeling, Auth & 7 Role Portals",
      summary: "Structured 31+ Mongoose models (`UserRole`, `StudentProfile`, `Drive`, `TylMarksV2`, `AuditLog`) and role-based routing.",
      keyDecision: "Centralized authorization in `protect` and `authorize(...roles)` middleware across 18 route modules.",
      outcome: "Consistent access isolation across Student, FPC, Trainer, HOD, Officer, Director, and Admin workflows."
    },
    {
      stage: "2. Google Sheets Sync & PDF Mark Card Extraction",
      summary: "Built USN-keyed idempotent Google Sheet synchronization (`TylBatch`) and coordinate-aware VTU PDF mark extraction with human-in-the-loop editing.",
      keyDecision: "Skipped blank/dash placeholders gracefully and validated parsed rows in an editable preview before database commit.",
      outcome: "Validated ~100% parsing fidelity on VTU semester mark cards without crashing on noisy sheets."
    },
    {
      stage: "3. Trainer Scoping, Mock Tests & Responsive Polish",
      summary: "Scoped trainer mark pages by subject (commit 8402364), restricted resume verification to soft-skills trainers (8345c86), added global navbar batch selectors (2b5d9c0), and fixed action dropdown clipping via portals (cd00fdc).",
      keyDecision: "Rendered table action dropdowns using portal backdrops and persisted bundled IBM Plex Sans webfonts (7b6fb76).",
      outcome: "Zero dropdown clipping inside scrollable tables and clean responsive workflows across viewports."
    }
  ],

  technicalChallenges: [
    {
      title: "VTU Mark Card Column Misalignment in PDF Parsing",
      problem: "Standard PDF text streams scrambled Internal, External, and Total marks whenever date strings or optional remarks shifted columns.",
      whyDifficult: "Tabular cells in PDFs lack semantic HTML table tags—only raw canvas coordinates.",
      initialAttempt: "Sequential regex extraction across extracted PDF text strings.",
      failedOutcome: "Merged rows and misplaced marks across irregular semester mark sheets.",
      rootCauseInvestigation: "Inspected token ordering output from `pdfjs-dist` and observed vertical drift vs anchor labels.",
      solution: "Implemented a loose-mode coordinate parser: group tokens within a 5px Y-coordinate tolerance, sort left-to-right, and scan backwards from the `P`/`F` Result anchor with manual review before saving.",
      verification: "Validated across sample VTU result sheets (`test_data/`).",
      learned: "Spatial `(x, y)` clustering plus tail-anchored scanning beats brittle positional regex on PDFs."
    },
    {
      title: "Trainer Table Action Dropdown Clipping & Subject Isolation (Commits 8402364, cd00fdc)",
      problem: "Trainer mark/resume views lacked subject scoping, and mock test row action dropdowns clipped inside `overflow` table containers.",
      whyDifficult: "Dropdown menus positioned inside horizontally scrollable tables get cropped by parent overflow boundaries.",
      initialAttempt: "Standard inline relative/absolute dropdown containers inside table rows.",
      failedOutcome: "Menus clipped beneath container borders on tighter viewports.",
      rootCauseInvestigation: "Inspected z-index and overflow stacking contexts in trainer mock test pages.",
      solution: "Rendered action menus using a portal backdrop (cd00fdc), assigned trainer subjects in staff models (63da28a), and added global batch selectors in the navbar (2b5d9c0).",
      verification: "Verified dropdown interaction cleanly across trainer management views without clipping.",
      learned: "Portal rendering is the cleanest fix for floating overlays inside responsive data tables."
    }
  ],

  learningResources: [
    {
      name: "Google Sheets API v4, pdfjs-dist, Mongoose & Socket.IO Docs",
      kind: "Official Docs",
      howUsed: "Referenced Service Account auth, `pdfjs-dist` text item transforms (`transform[4]`, `transform[5]`), and Express security middleware."
    },
    {
      name: "Team Collaboration & Design Rules (`doc/`, `AGENTS.md`)",
      kind: "Community / Articles",
      howUsed: "Documented architecture, API contracts, and externalized CSS module standards so all 4 collaborators followed unified conventions."
    }
  ],

  architectureDeepDive: {
    overview: "React 18 + Vite client communicating over REST + Socket.IO with a 5.x Express backend, MongoDB (31+ schemas), Google Sheets v4 sync, and Docker Compose orchestration.",
    workflowSteps: [
      "Trainer clicks Sync -> POST /api/tyl-marks/sync -> Google Sheets API v4 rows 5+ -> USN-keyed upsert into TylMarksV2",
      "Student uploads semester PDF -> pdfjs-dist Y-grouping + reverse P/F scan -> editable verification -> SemesterRecord save",
      "Drive created -> eligibility checks across CGPA/backlogs -> Application tracking & Socket.IO Notifications"
    ],
    securityConsiderations: [
      "JWT protection + authorize(...roles) middleware across 7 role tiers",
      "Helmet, express-rate-limit, express-mongo-sanitize, xss-clean & AuditLog persistence"
    ]
  },

  implementationStatus: {
    implemented: [
      "7 role-based portals, 31+ Mongoose models, 18 route modules, Google Sheets sync, pdfjs-dist mark parser, mock test catalog/attempts, resume verification, and Docker Compose"
    ],
    tested: [
      "Seed scripts (`seed_education.js`, `seed_placement_marks.js`) & `test_data/` validation; automated Playwright/PyTest migration targeted in PRD V2."
    ],
    deployed: [
      "Containerized locally via Docker Compose (`docker-compose.yml` & `docker-compose.prod.yml`) and cross-platform setup scripts."
    ],
    limitationsAndPlanned: [
      "PRD.md tracks future V2 roadmap items: FastAPI rewrite, Cloudinary asset CDN, Redis Pub/Sub Socket scaling, and >80% automated E2E coverage."
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Add what architectural or team workflow improvement you would make next time based on working with 4 collaborators.]"
    ],
    currentLimitations: [
      "Lacks automated E2E and backend integration test coverage in the current Express repository."
    ]
  },

  interviewPrep: {
    pitch30s:
      "I co-engineered the CMRIT Placement Management System—a full-stack MERN platform serving 7 campus roles with Google Sheets API v4 batch sync, a coordinate-based pdfjs-dist VTU mark card parser, mock tests, Socket.IO notifications, and Docker Compose.",
    story2m:
      "Working in a 4-developer team, we replaced fragmented campus placement spreadsheets with a structured MERN application featuring 31+ Mongoose models and 18 route groups across 7 role portals. Two standout engineering features were our idempotent Google Sheets sync keyed by student USN across batches, and a coordinate-aware `pdfjs-dist` parser that reconstructs rows by Y-coordinates and scans backwards from Result anchors so misaligned VTU mark PDFs still parse reliably with human review.",
    deepDive5m:
      "On the backend, Express middleware (`protect` and `authorize(...roles)`) enforces scoped access across Students, FPCs, Trainers, HODs, Officers, Directors, and Admin alongside Helmet, rate limiting, NoSQL/XSS sanitization, and audit logs. For marks ingestion, both automated Google Sheets API v4 pipelines and `pdfjs-dist` extraction tolerate missing values gracefully. Recent commits refined subject-scoped trainer analytics, soft-skills resume verification, global batch selection, and portal-backed table menus.",
    qa: [
      {
        category: "Challenge & Problem Solving",
        question: "Why did standard PDF text extraction fail on semester mark cards and how did you fix it?",
        answer: "Linear PDF extraction merges misaligned table columns. Grouping tokens within 5px Y-coordinates, sorting left-to-right, and scanning backwards from the `P`/`F` column reliably recovers Internal, External, and Total marks."
      },
      {
        category: "Architecture & Trade-offs",
        question: "How did your team keep UI consistency across 7 distinct portals?",
        answer: "We maintained shared documentation in `doc/` and strict workspace styling guidelines (`AGENTS.md`) enforcing external CSS modules, bundled IBM Plex Sans typography, and reusable components."
      },
      {
        category: "Technical",
        question: "How does your Google Sheets sync avoid duplicating students across repeated syncs?",
        answer: "Records are isolated per academic cohort (`TylBatch`) and upserted idempotently by unique USN (`TylMarksV2`)."
      },
      {
        category: "Architecture & Trade-offs",
        question: "What would you prioritize to scale this portal beyond single-instance hosting?",
        answer: "Adding a Redis Pub/Sub adapter for Socket.IO horizontal scaling, externalizing file storage to Cloudinary CDN, and automating Playwright/API regression suites (as planned in PRD V2)."
      }
    ]
  }
};
