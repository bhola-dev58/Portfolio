import trustmossImg from "@/assets/projects/trustmoss.jpg";
import { Project } from "@/types/project";

export const trustMossProject: Project = {
  id: "trustmoss",
  title: "TrustMoss — Real-Time Trust, Security & Reliability Gateway for AI Agents",
  slug: "trustmoss",
  category: "AI / ML",
  projectType: "Enterprise AI Safety Gateway & Real-Time Guardrails",
  role: "Lead Full-Stack & AI Systems Architect",
  status: "Published",
  featured: true,
  displayOrder: 2,
  period: "Sep 2026 – Present",
  startDate: "2026-09",
  endDate: "Present",

  shortDescription:
    "Enterprise runtime trust and security gateway for autonomous AI voice and text agents, achieving sub-45ms P95 latency with sub-15ms Moss vector retrieval, speculative parallel NLI groundedness verification, WebRTC circuit breaking, and HITL hot-patching.",

  description:
    "TrustMoss is an enterprise runtime trust and security gateway engineered to eliminate hallucinations, prompt injections, and PII exfiltration in autonomous multi-agent voice and text systems with sub-45ms P95 overhead.\n\nDeveloped for the YC Fall 2026 x Moss: Zero Latency Builder Sprint, TrustMoss sits as an active zero-trust verification intermediary between client ingress (duplex WebRTC voice or text chat) and LLM response generation.\n\nBy coupling Moss hybrid sparse-dense vector retrieval (<15ms) with ultra-fast generation (Groq Llama-3.1-8B and Gemini Flash), the platform introduces a speculative parallel Natural Language Inference (NLI) pipeline to evaluate premise-hypothesis entailment in under 5ms. In addition, an automated WebRTC audio circuit breaker suppresses hallucinated speech in-flight, while an encrypted Human-in-the-Loop (HITL) triage console enables 1-click atomic knowledge index hot-patching with zero downtime.",

  problem:
    "Enterprise deployment of autonomous AI agents and conversational Voice AI systems suffers from four critical, interconnected failure modes that prevent production rollout:\n\n• Hallucination & Ungrounded Answers: Standard RAG pipelines blindly feed retrieved context into LLMs. When semantic relevance is low (<= 0.60), the model hallucinates plausible-sounding but erroneous facts.\n• Security & Compliance Liabilities: Inbound prompt injections (OWASP LLM01), jailbreaks, and accidental egress of PII violate GDPR, HIPAA, and the EU AI Act.\n• Severe Real-Time Latency Budgets: Conversational voice agents require turnarounds under 300ms. Traditional multi-pass LLM judges add 400–800ms of lag, making real-time verification in voice conversations historically impossible.\n• Knowledge Drift & High MTTR: When bad responses are flagged, engineering teams spend an average of 4.2 minutes per incident manually diagnosing logs, editing documents, and triggering expensive, full-reindexing downtime windows.",

  approach:
    "Architected an 8-stage synchronous real-time trust pipeline and asynchronous governance loop across 24 formal architectural nodes:\n\n• Stage 1 — Inbound Guardrails: Screens inbound prompts and WebRTC transcripts for prompt injection, jailbreaks, and PII entropy before reaching model reasoning.\n• Stage 2 — Sub-15ms Moss Retrieval: Queries Moss hybrid vector engine with calibrated domain namespaces (security, healthcare, finance), extracting top-k contextual evidence.\n• Stage 3 — Pre-Generation Relevance Gating: Drops retrieved chunks scoring below cosine similarity tau = 0.60 to prevent prompt poisoning.\n• Stage 4 — Constrained LLM Generation: Directs high-speed inference via Groq Llama-3.1-8B-Instant or Gemini Flash with strict CRISPE system constraints.\n• Stage 5 — Outbound Data Sanitization: Scans token candidate streams for PII and credential leakage via Microsoft Presidio and compiled regex.\n• Stage 6 — Speculative Parallel NLI (<5ms): Evaluates early token buffers with a 4-bit distilled cross-encoder in parallel with stream generation.\n• Stage 7 — Dynamic Circuit Breaker: Computes a composite Trust Score and automatically suppresses ungrounded or toxic responses before transmission (3 strikes fast-fail for 300s).\n• Stage 8 — Closed-Loop HITL Hot-Patching: Encrypts tripped incidents with AES-256-GCM and routes them to a triage console for 1-click atomic vector index hot-patching with Git-like rollback.",

  architecture:
    "Decoupled 24-node microservices architecture engineered for high-concurrency real-time agent verification:\n\n• Ingress & Client Layer: Next.js 14 App Router operations console with streaming HUD and LiveKit WebRTC duplex voice client for real-time streaming.\n• Synchronous Real-Time Trust Fabric: FastAPI ASGI orchestrator dispatching parallel sub-services for inbound guardrails, Moss vector retrieval (<15ms), speculative NLI evaluation (<5ms), and in-flight circuit breaking.\n• Asynchronous Governance Loop: Celery workers and an Index Version Registry ('Git for Moss') managing staged shadow index hot-patches and automated rollback commit logs.\n• Persistence & Security: PostgreSQL 16 with JSONB document indexing for telemetry, Redis 7 for sliding turn sessions and circuit breaker strike counters, and HashiCorp Vault KV v2 for zero-downtime secret rotation.",

  highlights: [
    "<45ms P95 End-to-End Latency: Achieves real-time trust verification overhead without violating conversational voice turnaround budgets.",
    "<15ms Context Retrieval: Powered by Moss hybrid sparse-dense vector retrieval with domain namespace prefixing.",
    "<5ms Groundedness Evaluation: Replaced 400ms+ LLM-as-a-judge pipelines with speculative parallel NLI cross-encoders.",
    "Real-Time WebRTC Voice Circuit Breaker: Intercepts in-flight audio packets via LiveKit to prevent hallucinated speech from reaching user ears.",
    "93% MTTR Reduction: Cut incident remediation from 4.2 minutes to 18 seconds via 1-click atomic shadow index hot-patching.",
    "257+ Automated Tests & Zero CVEs: 100% test pass rate with an 85%+ coverage gate and clean Bandit/pip-audit security scans."
  ],

  tags: [
    "AI / ML",
    "Python",
    "FastAPI",
    "Next.js",
    "WebRTC",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Terraform",
    "Security"
  ],

  technologies: [
    "Next.js 14 (App Router)",
    "React 18",
    "FastAPI",
    "Python 3.12",
    "Moss Vector Engine",
    "Groq (Llama-3.1-8B)",
    "Gemini Flash",
    "LiveKit (WebRTC)",
    "PostgreSQL 16 (JSONB)",
    "Redis 7",
    "HashiCorp Vault",
    "Microsoft Presidio",
    "Grafana k6 OSS",
    "Terraform",
    "Docker & Compose",
    "Pytest (257+ Tests)"
  ],

  keyFeatures: [
    "Sub-15ms Moss hybrid vector retrieval with domain context prefixing",
    "Speculative parallel NLI (<5ms) for microsecond factual consistency evaluation",
    "Dynamic tri-state Trust Score aggregator (PASS/WARN/FAIL) and automated strike circuit breaker",
    "LiveKit WebRTC voice gateway with in-flight audio packet suppression",
    "Real-time microsecond latency waterfall HUD powered by OpenTelemetry W3C traceparents",
    "Closed-loop Human-in-the-Loop (HITL) triage portal with side-by-side NLI token diffs",
    "1-Click atomic knowledge index hot-patching with Git-like semantic commit rollback",
    "Native Grafana k6 OSS performance testing engine with automated P95 < 45ms SLA gating",
    "Cryptographic audit trail with SHA-256 Merkle leaf hashing and GDPR/EU AI Act compliance export",
    "Unified multi-tier secrets cascade (HashiCorp Vault -> AWS Secrets Manager -> .env)"
  ],

  challenges:
    "Key engineering bottlenecks resolved:\n\n• The Verification vs Latency Dilemma: Traditional LLM-as-a-judge pipelines introduce 300–800ms of latency, destroying real-time conversational voice cadence.\n• In-Flight Audio Interception: Standard post-generation checks cannot prevent already-transmitted WebRTC audio packets from playing in user ears.\n• Atomic Zero-Downtime Index Updates: Modifying live vector databases normally requires full re-indexing or locking tables, risking stale reads.\n• Local High-Concurrency Benchmarking: Cloud load testing services require paid SaaS subscriptions and internet routing, compromising local development privacy.\n• Multi-Tier Secret Resilience: Managing secure key rotation across production Vault clusters while ensuring zero-downtime fallback to local environments.",

  solutions:
    "Innovative architectural solutions implemented:\n\n• Speculative Parallel NLI: Evaluates drafted token buffers in parallel with stream generation using a 4-bit cross-encoder, cutting verification overhead to <5ms.\n• Chunk-Buffered WebRTC Interceptor: Buffers audio packets behind a 200ms speculative window, issuing packet suppression signals if groundedness trips mid-sentence.\n• Git-Like Index Version Registry: Writes human corrections to a staged shadow index and promotes it via an atomic pointer swap in <1ms after automated sanity tests pass.\n• Native Grafana k6 OSS Orchestrator: Built an embedded load test engine executing 5 standard traffic profiles locally with automated P95 < 45ms SLA assertions.\n• Cascading SecretProvider: Engineered a dynamic key resolution chain (Vault KV v2 -> AWS Secrets Manager -> .env) with TTL caching and instant cache invalidation hooks.",

  results:
    "Quantified engineering benchmarks and operational impact:\n\n• 93% Reduction in End-to-End Latency: Maintained <45ms P95 overhead compared to 650–1200ms traditional guardrail baselines.\n• 98.5% Lower Groundedness Evaluation Overhead: Reduced factuality verification from 350–700ms down to <5ms.\n• 93% Operational MTTR Reduction: Dropped knowledge remediation time from 4.2 minutes down to 18 seconds.\n• 84% Operator Alert Fatigue Reduction: Filtered false positives down to 16% through NLI confidence thresholds.\n• 257+ Automated Tests: Achieved 100% test pass rate with strict 85%+ coverage gate and 0 High/Critical CVEs.",

  learnings:
    "Core technical insights and architectural mastery:\n\n• Microsecond latency budget optimization for synchronous real-time voice and text agent pipelines.\n• Natural Language Inference (NLI) mathematical formulations and speculative cross-encoder evaluation.\n• WebRTC SFU media pipelines, live packet suppression, and duplex audio streaming with LiveKit.\n• Immutable cryptographic audit ledgers, Merkle tree hashing, and enterprise regulatory compliance (GDPR / EU AI Act).\n• Declarative cloud infrastructure using Terraform, multi-stage Docker containerization, and automated canary deployments.",

  github_url: "https://github.com/bhola-dev58/TrustMoss",
  deployed_url: "https://trustmoss.vercel.app",
  doc_url: "https://github.com/bhola-dev58/TrustMoss#readme",
  image: trustmossImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "8-stage zero-trust verification gateway architecture across Next.js 14, FastAPI, Moss Vector Engine, Redis 7, and PostgreSQL 16",
      "Speculative parallel NLI cross-encoder pipeline, WebRTC packet buffer circuit breaker, and HITL atomic shadow index swap"
    ]
  },

  beginning: {
    origin: "Built during the YC Fall 2026 x Moss: Zero Latency Builder Sprint to tackle hallucination and security risks in real-time voice/text AI agents without breaking latency budgets.",
    inspiration: "[TODO: Add your personal takeaway on why agent trust scoring and real-time voice interception excited you during the sprint.]",
    initialGoal: "Verify groundedness, PII safety, and prompt-injection resilience within a <45ms P95 overhead instead of 400–800ms LLM-as-a-judge delays."
  },

  problemAnalysis: {
    summary: "Real-time AI voice and chat agents face an impossible trade-off: skip guardrails and risk hallucinations/PII leaks, or run secondary LLM judges and ruin conversational cadence.",
    whoExperiencesIt: "Voice AI developers, customer support automation teams, and regulated enterprise deployments requiring GDPR/HIPAA/EU AI Act auditability.",
    whyItMatters: "Once an ungrounded voice packet reaches WebRTC playback, post-hoc logging cannot undo spoken misinformation.",
    existingLimitations: [
      "LLM-as-a-judge checks add 300–800ms latency.",
      "Standard streaming pipelines transmit audio chunks before groundedness scores return.",
      "Manual vector index fixes require slow full re-indexing."
    ]
  },

  researchAndPlanning: {
    researchedConcepts: [
      "Moss hybrid sparse-dense vector retrieval (<15ms)",
      "4-bit cross-encoder NLI premise-hypothesis entailment vs heavyweight generative judges",
      "LiveKit WebRTC packet window buffering for mid-utterance suppression",
      "SHA-256 Merkle tree audit ledgers and Vault KV v2 secrets rotation"
    ],
    stackDecisions: [
      {
        tech: "FastAPI + Distilled 4-bit NLI Cross-Encoder",
        reason: "Evaluates entailment on token buffers in <5ms synchronously alongside fast LLM streaming (Groq / Gemini Flash).",
        alternativeConsidered: "Secondary LLM judge prompts adding 400–800ms per turn."
      },
      {
        tech: "Redis 7 + PostgreSQL 16 JSONB + HashiCorp Vault",
        reason: "Redis handles sliding turn state and 3-strike circuit breaker counters at sub-ms latency, while PostgreSQL persists Merkle telemetry and Vault rotates secrets cleanly.",
        alternativeConsidered: "Storing hot circuit-breaker state in SQL rows under high concurrency."
      }
    ]
  },

  developmentJourney: [
    {
      stage: "1. Ingress Guardrails & Pre-Generation Gating",
      summary: "Added inbound prompt injection detection, Presidio PII scanning, and cosine threshold filtering (tau = 0.60) on Moss retrieval.",
      keyDecision: "Filtered low-relevance chunks before prompt injection into Groq/Gemini inference so weak context never feeds hallucinations.",
      outcome: "Eliminated ungrounded context injection cleanly at the retrieval boundary."
    },
    {
      stage: "2. Speculative NLI & WebRTC Packet Circuit Breaker",
      summary: "Paired token-buffer NLI scoring with a 200ms chunk-buffered LiveKit interceptor.",
      keyDecision: "Evaluated entailment speculatively in parallel with stream generation rather than blocking until stream end.",
      outcome: "Maintained <45ms P95 verification overhead with in-flight suppression."
    },
    {
      stage: "3. HITL Index Hot-Patching & Load Testing",
      summary: "Implemented 'Git for Moss' staged shadow index swaps via Celery workers and embedded Grafana k6 SLA benchmarks.",
      keyDecision: "Swapped validated shadow index pointers atomically in <1ms instead of triggering full index rebuild downtime.",
      outcome: "Cut remediation MTTR from 4.2 minutes to 18 seconds across 257+ automated tests."
    }
  ],

  technicalChallenges: [
    {
      title: "Verification Latency vs. Real-Time Conversational Voice Cadence",
      problem: "Running an LLM judge to check every voice turn added 350–700ms delay, breaking interactive speech.",
      whyDifficult: "Sequential verification waits for full token completion before audio/text starts streaming.",
      initialAttempt: "Single-pass post-generation judge evaluation.",
      failedOutcome: "Turn-around time exceeded conversational tolerances (>650ms).",
      rootCauseInvestigation: "Profiled pipeline stages with OpenTelemetry traceparents and isolated judge inference time.",
      solution: "Replaced generative judges with a speculative 4-bit NLI cross-encoder evaluating drafted token buffers in parallel (<5ms).",
      verification: "Benchmarked across 5 Grafana k6 traffic profiles gating P95 < 45ms.",
      learned: "Speculative parallel checks unlock sub-50ms guardrails for live voice streams."
    },
    {
      title: "Preventing Already-Transmitted Hallucinated WebRTC Audio Packets",
      problem: "Post-generation trust failures happen after early audio frames have already played for the user.",
      whyDifficult: "WebRTC RTP audio streams play continuously as TTS frames arrive.",
      initialAttempt: "Aborting text stream only after NLI threshold trips.",
      failedOutcome: "Leading partial audio phrases still played on client speakers.",
      rootCauseInvestigation: "Inspected LiveKit SFU frame dispatch timing against NLI verdict emission.",
      solution: "Added a 200ms chunk-buffered speculative interceptor before LiveKit audio emission to suppress ungrounded packets in-flight.",
      verification: "Verified packet suppression triggers on induced hallucination test cases.",
      learned: "Micro-buffering media frames creates an actionable safety window without hurting conversational flow."
    }
  ],

  learningResources: [
    {
      name: "LiveKit WebRTC, FastAPI, Microsoft Presidio & Grafana k6 Docs",
      kind: "Official Docs",
      howUsed: "Referenced WebRTC SFU room audio pipelines, Presidio anonymizer analyzers, and k6 threshold SLA scripting."
    },
    {
      name: "Additional Sprint & AI Research Sources",
      kind: "AI Assistant",
      howUsed: "[TODO: Note the exact papers, blogs, or AI tools you consulted during the YC x Moss sprint.]"
    }
  ],

  architectureDeepDive: {
    overview: "8-stage synchronous real-time verification fabric (Next.js console + LiveKit + FastAPI + Moss + Groq/Gemini + Redis) paired with Celery HITL hot-patching and Merkle compliance audit logs.",
    workflowSteps: [
      "Ingress -> Prompt injection & Presidio PII screen",
      "Moss hybrid retrieval (<15ms) gated at cosine similarity tau >= 0.60",
      "Groq Llama-3.1-8B / Gemini Flash generation + parallel 4-bit NLI (<5ms)",
      "Trust Score -> WebRTC circuit breaker / 3-strike fast-fail",
      "AES-256-GCM incident log -> HITL 1-click atomic shadow index swap"
    ],
    securityConsiderations: [
      "AES-256-GCM encrypted HITL incident payloads",
      "HashiCorp Vault KV v2 -> AWS Secrets Manager -> .env cascading secret provider",
      "SHA-256 Merkle leaf audit trail & clean Bandit/pip-audit scans (0 High/Critical CVEs)"
    ]
  },

  implementationStatus: {
    implemented: [
      "8-stage real-time guardrail pipeline & speculative parallel NLI",
      "LiveKit WebRTC circuit breaker & OpenTelemetry latency waterfall HUD",
      "HITL triage console with atomic shadow index rollback & Vault secret cascade"
    ],
    tested: [
      "257+ Pytest unit & integration tests passing with 85%+ coverage gate and local k6 P95 < 45ms assertions"
    ],
    deployed: [
      "Frontend operations console deployed on Vercel (`https://trustmoss.vercel.app`) with Terraform + Docker Compose infra templates."
    ],
    limitationsAndPlanned: [
      "[TODO: List any features or multi-region live traffic scaling still planned beyond the hackathon/sprint build.]"
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Add what architectural trade-off or component you would simplify in v2.]"
    ],
    currentLimitations: [
      "NLI confidence thresholds require calibration per regulated domain (healthcare vs finance)."
    ]
  },

  interviewPrep: {
    pitch30s:
      "TrustMoss is a zero-trust runtime safety gateway for AI voice and text agents that achieves sub-45ms P95 verification latency using Moss hybrid retrieval, speculative 4-bit NLI checking, a WebRTC audio circuit breaker, and atomic HITL knowledge hot-patching.",
    story2m:
      "Most agent guardrails fail in voice conversations because LLM-as-a-judge checks add half a second of silence. In TrustMoss, I replaced heavy generative judges with a speculative parallel NLI cross-encoder evaluating buffered tokens in under 5ms alongside sub-15ms Moss retrieval gated at tau = 0.60. For WebRTC voice, a 200ms speculative audio buffer lets the circuit breaker drop packets mid-sentence before misinformation plays, while any tripped response enters an encrypted HITL console for 1-click shadow index hot-patching.",
    deepDive5m:
      "Architecture splits into a synchronous hot path and an asynchronous governance loop. The hot path validates ingress for injections/PII, queries calibrated domain namespaces in Moss, enforces cosine relevance gating, streams Groq/Gemini tokens through Presidio filtering and speculative NLI, and aggregates a composite Trust Score backed by Redis strike counters. The async loop logs SHA-256 Merkle proofs to PostgreSQL JSONB and runs atomic shadow index swaps via Celery, validated against 257+ tests and Grafana k6 latency SLAs.",
    qa: [
      {
        category: "Architecture & Trade-offs",
        question: "Why use a distilled NLI cross-encoder instead of an LLM-as-a-judge?",
        answer: "An LLM judge introduces 350–700ms sequential latency, violating sub-300ms voice turnaround targets, whereas checking premise-hypothesis entailment with a 4-bit cross-encoder finishes in <5ms."
      },
      {
        category: "Challenge & Problem Solving",
        question: "How do you update faulty RAG knowledge without index lock downtime?",
        answer: "Human edits write into a staged shadow index, pass automated sanity checks, and promote via an atomic pointer swap in <1ms with Git-style rollback."
      },
      {
        category: "Technical",
        question: "What happens when the Trust Score fails 3 times consecutively?",
        answer: "Redis 7 strike counters trip the circuit breaker into a 300s fast-fail cooldown state and route the encrypted incident to HITL triage."
      },
      {
        category: "Technology Selection",
        question: "How does your secrets lookup remain resilient across local dev and cloud?",
        answer: "A cascading SecretProvider resolves HashiCorp Vault KV v2 -> AWS Secrets Manager -> local .env with TTL caching."
      },
      {
        category: "Follow-up",
        question: "How did you verify the <45ms P95 overhead claim?",
        answer: "Embedded a local Grafana k6 OSS suite testing 5 traffic profiles with P95 < 45ms assertions alongside 257+ pytest checks and OpenTelemetry W3C timing traces."
      }
    ]
  }
};
