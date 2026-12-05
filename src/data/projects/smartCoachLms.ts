import smartCoachLmsImg from "@/assets/projects/smart-coach-lms.jpg";
import { Project } from "@/types/project";

export const smartCoachLmsProject: Project = {
  id: "proj-1",
  title: "Smart Coach LMS -- Full-Stack Coaching Center Management Platform",
  slug: "smart-coach-lms",
  shortDescription:
    "Enterprise coaching platform and LMS built with Next.js App Router and Node.js, featuring automated Razorpay payment webhooks, a 6-month validity lifecycle engine, access-controlled YouTube Live lecture streaming, and RBAC portals for 100+ active learners.",
  description:
    "Smart Coach LMS (Gradify Academy) is a production-grade, full-stack educational management platform and LMS engineered to streamline batch scheduling, live lectures via the YouTube Live API, automated enrollment billing, and student lifecycle tracking for coaching institutes.\n\nBuilt on the Next.js App Router and a high-performance Express REST API connected to MongoDB Atlas, the platform eliminates operational bottlenecks by automating student onboarding, enrollment validity cycles, and batch roadmaps.\n\nIt features enterprise-grade financial integrations with the Razorpay Payment Gateway, utilizing cryptographic HMAC-SHA256 signature verification and atomic database operations to guarantee idempotent payment reconciliation. In addition, an automated 6-month validity engine manages rolling course expirations, renewal reminders, and retention discounts while role-based portals provide tailored workflows for Admins, Instructors, and Students.",
  category: "Full Stack",
  projectType: "SaaS Web Application",
  role: "Full Stack Software Engineer",
  status: "Published",
  featured: true,
  displayOrder: 3,
  period: "Feb 2025 – Present",
  startDate: "2025-02",
  endDate: "Present",
  highlights: [
    "100+ Active Students Managed: Scaled live production system for Gradify Academy with 100+ concurrent learners across hybrid coaching batches",
    "Idempotent Payment Webhook Engine: Handled automated Razorpay payment captures with 100% reconciliation accuracy via HMAC-SHA256 verification and atomic seat locking",
    "6-Month Automated Validity Cycle: Implemented automated course lifecycle engine with expiry reminders and single-click discounted renewals",
    "60% Administrative Overhead Reduction: Automated manual batch allocations, payment confirmations, and lecture notifications into a unified dashboard",
    "Integrated YouTube Live Streaming: Embedded scheduled lecture feeds with access control, preventing unauthorized video link distribution",
    "Sub-200ms API Performance: Optimized MongoDB query execution and compound indexing, sustaining fast dashboard render times under concurrent classroom usage"
  ],
  tags: ["Full Stack", "Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "TypeScript"],
  technologies: [
    "Next.js 14",
    "React 18",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "Mongoose",
    "Razorpay Payment Gateway",
    "YouTube Live API",
    "JWT Authentication",
    "Tailwind CSS",
    "Lucide React",
    "Postman"
  ],
  problem:
    "Educational coaching institutes faced severe operational friction attempting to manage dual offline and online batches across fragmented spreadsheets, manual WhatsApp broadcast groups, and paper registers.\n\nManual verification of bank transfers led to enrollment delays, course validity expirations were tracked manually—causing revenue leakage or accidental lockout—and sharing unlisted live stream links invited unauthorized course piracy without student engagement analytics.",
  approach:
    "Architected a scalable full-stack SaaS platform utilizing Next.js App Router and Node.js with MongoDB Atlas:\n\n• Stage 1 — Role-Based Access Control: Engineered multi-tier RBAC separating Admin operations (financial telemetry, instructor oversight) from Instructor tools (batch scheduling, curriculum delivery) and Student learning interfaces.\n• Stage 2 — Idempotent Payment Pipeline: Integrated Razorpay Checkout with server-side HMAC-SHA256 signature verification and atomic MongoDB transactions to eliminate duplicate enrollments during network drops.\n• Stage 3 — Automated Validity Engine: Built dynamic validity calculators supporting 6-month rolling access windows with automated renewal alerts and student retention discount mechanics.\n• Stage 4 — Secure Live Video Delivery: Connected the YouTube Live API with permission-gated player embeds to stream scheduled lectures directly inside the authenticated student portal.\n• Stage 5 — Real-Time Administrative Telemetry: Developed responsive dashboards providing instant insights into batch capacity utilization, active learners, and revenue metrics.",
  architecture:
    "Decoupled Full-Stack Architecture:\n\n• Client Presentation Tier: Next.js App Router with server-side rendering, dynamic student portals, Tailwind CSS layout, and optimistic UI transitions.\n• API & Business Logic Tier: High-throughput Node.js / Express.js REST API service with JWT authentication, custom role authorization middleware, and rate-limited endpoints.\n• Event & Webhook Pipeline: Asynchronous webhook listener verifying Razorpay cryptographic HMAC signatures with idempotent database writes.\n• Persistence Tier: MongoDB Atlas with compound indexes on enrollment statuses, compound student-course uniqueness keys, and time-to-live (TTL) expiration tracking.",
  keyFeatures: [
    "Multi-Tier Role-Based Access Control (Granular Admin, Instructor, and Student portals)",
    "Idempotent Razorpay Payment Gateway with Automated Webhook Reconciliation",
    "6-Month Course Validity Engine with Automated Expiration Reminders and Retention Discounts",
    "YouTube Live API Scheduled Broadcasts with Authenticated In-App Player Embeds",
    "Interactive Real-Time Administrative Analytics Dashboard Tracking Revenue and Enrollment Trends",
    "Comprehensive Batch & Curriculum Roadmapping with Lecture Syllabus Management",
    "Student Assignment Submission & Grading Workflow with Feedback Logging",
    "Automated Transaction Receipt Generation and Email Enrollment Confirmations"
  ],
  challenges:
    "Key technical bottlenecks encountered:\n\n• Webhook Race Conditions & Double Enrolling: Concurrent webhook deliveries during payment retries threatened duplicate enrollments and corrupted course seat counters.\n• Dynamic Validity Calculations: Accurately enforcing rolling 6-month validity periods across varying calendar month lengths without periodic cron service bottlenecks.\n• Unauthorized Lecture Link Leaks: Students sharing private YouTube streaming URLs outside the portal, undermining course exclusivity.\n• Complex RBAC Route Guarding: Managing protected route hierarchies across Next.js client navigation and Express API endpoints without token desynchronization.",
  solutions:
    "Engineering solutions implemented:\n\n• Atomic Idempotency Locks: Integrated MongoDB `findOneAndUpdate` atomic operations with unique transaction ID constraints to discard redundant webhook payloads.\n• Timestamp Normalization & Indexed Validity Queries: Engineered server-side UTC timestamp calculators paired with compound indexed date queries (`expiryDate <= now`) for instant access checks.\n• Domain-Restricted Video Player Embeds: Restricted YouTube embed permissions and injected time-expiring session tokens into student player viewports.\n• Unified JWT Middleware & Refresh Cycles: Standardized HTTP-only cookie JWT tokens with synchronized client auth state guards in Next.js middleware.",
  results:
    "Quantified project impact:\n\n• 100+ Active Students managed simultaneously across live batches on Gradify Academy.\n• 60% Reduction in administrative time spent on manual batch allotments and fee verifications.\n• 100% Payment Webhook Accuracy with zero recorded duplicate enrollments or dropped transactions.\n• <200ms Average API latency across student portal queries and lecture metadata fetches.",
  learnings:
    "Core takeaways and domain expertise gained:\n\n• Production financial transaction security, HMAC cryptographic signature verification, and idempotent webhook architecture.\n• Full-stack Next.js App Router patterns, server-side data fetching, and client hydration boundaries.\n• High-concurrency database locking, atomic updates, and compound indexing strategies in MongoDB.\n• Educational platform domain modeling, student lifecycle tracking, and third-party media API integrations.",
  github_url: "https://github.com/bhola-dev58/smart-coach-lms",
  deployed_url: "https://gradify.academy/",
  image: smartCoachLmsImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "Full-stack architecture across Next.js App Router (/lms, /lms/learn/[courseId], /courses), NextAuth/JWT auth, Mongoose models (User, Course, Enrollment, Payment, Notification), and Razorpay integration",
      "Assignment PDF viewer, live notification TTL indexing, course search/filter stabilization, and Docker / Kubernetes deployment manifests"
    ]
  },

  beginning: {
    origin: "[TODO: Add your personal story on how Gradify Academy / Smart Coach LMS began (e.g., working with a coaching institute or noticing manual spreadsheet tracking bottlenecks).]",
    initialGoal: "Replace manual payment checks, Excel enrollment tracking, and scattered lecture links with an integrated student portal and automated billing."
  },

  problemAnalysis: {
    summary: "Coaching centers struggle with manual fee verification, spreadsheet-tracked access expirations, and pirated private lecture URLs.",
    whoExperiencesIt: "Coaching administrators, batch instructors, and hybrid learners paying via UPI/cards.",
    whyItMatters: "Unverified payments or manual expiry tracking create revenue leakage and frustrating onboarding delays.",
    existingLimitations: [
      "Manual WhatsApp/UPI screenshot verification wastes hours weekly.",
      "Naive payment callbacks double-enroll students on retries."
    ]
  },

  researchAndPlanning: {
    researchedConcepts: [
      "Razorpay Checkout HMAC-SHA256 webhook verification & idempotent upserts",
      "MongoDB compound indexes and Notification TTL auto-expiration indexes",
      "Assignment review PDF viewing, tab-visibility bell refreshes, and Next.js Turbopack root config"
    ],
    stackDecisions: [
      {
        tech: "Next.js App Router + MongoDB Atlas",
        reason: "Unified React dashboard rendering with schema flexibility for batches, enrollments, assignments, and notifications.",
        alternativeConsidered: "Static landing page paired with Google Forms, lacking automated payment gating."
      },
      {
        tech: "Razorpay Webhooks + Atomic findOneAndUpdate",
        reason: "Supports UPI, cards, and netbanking natively in India while guaranteeing idempotent enrollment creation.",
        alternativeConsidered: "Client-side redirect confirmation only, which fails if users close tabs mid-payment."
      }
    ]
  },

  developmentJourney: [
    {
      stage: "1. Core Catalog, Auth & Student Learning Portal",
      summary: "Built public course browsing, NextAuth/JWT authentication, and `/lms/learn/[courseId]` dark-mode course player with lesson sidebars.",
      keyDecision: "Separated Admin/Instructor controls from student `/lms` portals using role middleware guards.",
      outcome: "Learners get a dedicated distraction-free workspace with progress tracking."
    },
    {
      stage: "2. Razorpay Billing & 6-Month Validity Lifecycle",
      summary: "Implemented Checkout + HMAC-SHA256 webhook verification and rolling UTC validity dates with renewal workflows.",
      keyDecision: "Applied unique transaction ID constraints and atomic writes instead of non-atomic read-check-insert logic.",
      outcome: "Zero duplicate enrollments across retries for 100+ active students."
    },
    {
      stage: "3. Assignments, Notifications & Reliability Hardening",
      summary: "Added assignment PDF viewer/submission reviews, Notification TTL indexes, tab-visibility bell polling, and fixed category filter edge cases (commits e0e8a68, f49b4ab, bc418ca).",
      keyDecision: "Added MongoDB TTL indexes for expiring alerts and replaced Mongoose remove/delete anti-patterns.",
      outcome: "Cleaner database hygiene, zero search crashes, and reliable live notification updates."
    }
  ],

  technicalChallenges: [
    {
      title: "Razorpay Webhook Retries & Duplicate Enrollment Race Conditions",
      problem: "Concurrent webhook retries during transient network hiccups could double-create Enrollment documents or skew seat counts.",
      whyDifficult: "Distributed payment gateways retry aggressively whenever acknowledgments lag slightly.",
      initialAttempt: "Check if enrollment exists in memory, then insert a new document.",
      failedOutcome: "Parallel webhook callbacks passed the read check simultaneously before either finished writing.",
      rootCauseInvestigation: "Reproduced overlapping webhook hits locally and audited Mongoose index enforcement.",
      solution: "Switched to atomic MongoDB `findOneAndUpdate` upsert locks paired with unique transaction constraints and HMAC-SHA256 signature verification.",
      verification: "Tested duplicate webhook delivery replays; confirmed idempotent single-enrollment guarantees.",
      learned: "Payment webhooks must always be designed idempotently at the database constraint layer."
    },
    {
      title: "Category Search Crash, Notification Growth & Model Cleanup (Commits f49b4ab, bc418ca)",
      problem: "Production refinements uncovered category filter crashes on unexpected values, unbounded Notification documents, and deprecated Enrollment deletion calls.",
      whyDifficult: "UI crashes surfaced under specific filter states while notification bloat accumulates silently over time.",
      initialAttempt: "Manual filter string comparisons and manual cleanup.",
      failedOutcome: "Edge-case filter values triggered runtime errors; stale alerts accumulated.",
      rootCauseInvestigation: "Reviewed PR feedback and Mongoose runtime logs in commit history.",
      solution: "Refactored DRY course formatting and safe category checks (f49b4ab), added Notification TTL indexing, added AssignmentSubmission required validation, and fixed Enrollment delete anti-patterns (bc418ca).",
      verification: "Verified category filtering, assignment submission validation, and tab-visibility bell refresh behavior.",
      learned: "Database TTL indexes and defensive UI formatting eliminate whole classes of silent production bugs."
    }
  ],

  learningResources: [
    {
      name: "Next.js, MongoDB Mongoose & Razorpay Webhooks Docs",
      kind: "Official Docs",
      howUsed: "Referenced App Router server/client boundaries, Mongoose TTL/compound indexes, and Razorpay HMAC signature verification."
    },
    {
      name: "CodeRabbit PR Audits & Community Discussions",
      kind: "GitHub / Issues",
      howUsed: "Evaluated PR review findings (such as PR #16 category search crash and DRY cleanup) before applying fixes."
    }
  ],

  architectureDeepDive: {
    overview: "Next.js App Router full-stack LMS + Express/API routes backed by MongoDB Atlas, Razorpay webhooks, YouTube Live API embeds, and Docker/Kubernetes manifests.",
    databaseDesign: [
      "User & Enrollment models with compound student-course keys and rolling UTC expiration dates",
      "Course, Payment, AssignmentSubmission (with required validators), and TTL-indexed Notification collections"
    ],
    securityConsiderations: [
      "HMAC-SHA256 Razorpay webhook signature validation",
      "Domain-restricted YouTube lecture embeds & HTTP-only JWT middleware"
    ]
  },

  implementationStatus: {
    implemented: [
      "Course catalog, multi-select filtering, student `/lms` player, assignment PDF review, Razorpay enrollment, 6-month validity tracking, and live bell notifications"
    ],
    tested: [
      "Webhook reconciliation, assignment validators, and PR lint/type review regressions verified cleanly."
    ],
    deployed: [
      "Live production LMS hosted at `https://gradify.academy/` with Docker + K8s/HPA configs in repository."
    ],
    limitationsAndPlanned: [
      "[TODO: Add any upcoming modules or billing enhancements planned next for Gradify Academy.]"
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Share what you would refactor in Next.js API handlers or billing state machines if rebuilding from scratch.]"
    ],
    currentLimitations: [
      "Embedded YouTube Live reliance could eventually move toward native signed HLS video streams."
    ]
  },

  interviewPrep: {
    pitch30s:
      "Smart Coach LMS (Gradify Academy) is a full-stack coaching platform built with Next.js, Node.js, and MongoDB that automates student onboarding for 100+ learners using HMAC-verified Razorpay webhooks, a 6-month rolling validity engine, and gated live lecture portals.",
    story2m:
      "Coaching centers often verify UPI screenshots manually and lose track of batch expirations. I built Gradify Academy to automate the full enrollment lifecycle: students pay via Razorpay Checkout, webhooks verify HMAC-SHA256 signatures and create idempotent enrollments in MongoDB, and a rolling 6-month validity engine handles reminders and renewals automatically. I later hardened assignment PDF reviews, notification TTL indexing, and filter reliability.",
    deepDive5m:
      "Key engineering decisions centered on financial reliability and query performance: using unique transaction constraints + atomic findOneAndUpdate to prevent duplicate webhook enrollments, normalizing UTC validity timestamps with compound MongoDB indexes to keep API responses under 200ms, and tightening Mongoose validators alongside TTL notification cleanup.",
    qa: [
      {
        category: "Challenge & Problem Solving",
        question: "How do you prevent duplicate enrollments if Razorpay sends the same webhook twice?",
        answer: "First verify the HMAC-SHA256 signature on the raw payload, then perform an atomic `findOneAndUpdate` keyed on unique transaction/order IDs so concurrent retries are safely ignored."
      },
      {
        category: "Technical",
        question: "How did you handle stale notifications growth in MongoDB?",
        answer: "Added a MongoDB TTL index on Notification documents (commit bc418ca) so expired alerts purge automatically without cron jobs."
      },
      {
        category: "Architecture & Trade-offs",
        question: "Why check UTC expiry timestamps on indexed queries instead of running nightly deactivation crons?",
        answer: "Comparing `expiryDate <= now` at query/middleware time avoids stale windows between cron runs and simplifies horizontal scaling."
      },
      {
        category: "Follow-up",
        question: "What security improvement would you prioritize next for video delivery?",
        answer: "Migrating from domain-restricted YouTube Live embeds to short-lived signed CDN HLS streams."
      }
    ]
  }
};
