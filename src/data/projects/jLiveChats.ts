import jlivechatsImg from "@/assets/projects/jlivechats.jpg";
import { Project } from "@/types/project";

export const jLiveChatsProject: Project = {
  id: "proj-3",
  title: "JLiveChats -- Real-Time Multi-User Chat Client",
  slug: "jlivechats",
  shortDescription:
    "Multi-user real-time Java chat system evolved from multi-threaded TCP/IP Sockets & Swing GUI to a Spring Boot 3.3.0 WebSockets (STOMP/SockJS) web platform with Google OAuth2, H2 JPA persistence, and Render deployment.",
  description:
    "Real-time multi-user chat software started in Java using raw TCP Sockets and Java Swing GUI, then evolved into a modern web chat application built with Spring Boot 3.3.0, WebSockets (STOMP + SockJS), Google OAuth2, Spring Security, and H2 persistence deployed on Render.",
  category: "Full Stack",
  projectType: "Java Networking & Spring Boot Real-Time Web App",
  role: "Backend & Systems Engineer",
  status: "Published",
  featured: false,
  displayOrder: 7,
  period: "Aug 2024 – Sep 2024",
  startDate: "2024-08",
  endDate: "2024-09",
  highlights: [
    "V1 TCP/IP Desktop Core: Multi-threaded Java ServerSocket managing concurrent ClientHandler threads with sub-second room broadcasting",
    "V2 Spring Boot WebSocket Upgrade: Bidirectional STOMP messaging with SockJS fallback, `#general`/`#random`/`#announcements`/`#help` channels, and emoji reactions",
    "Auth & Persistence: Custom BCrypt auth + Google OAuth2 login paired with JPA/Hibernate H2 message history persistence"
  ],
  tags: ["Full Stack", "Java", "Spring Boot", "WebSockets", "Sockets", "AWS", "Networking"],
  technologies: [
    "Java 21",
    "Spring Boot 3.3.0",
    "WebSocket (STOMP + SockJS)",
    "Spring Security & OAuth2",
    "Java Swing / AWT",
    "TCP/IP Sockets",
    "H2 / JPA / Hibernate",
    "Docker & Render"
  ],
  problem:
    "Understanding low-level TCP/IP socket synchronization and abruptly dropped connections from first principles—before translating those real-time messaging workflows onto the web with WebSockets, STOMP channels, OAuth2, and persistent chat history.",
  approach:
    "Evolved the system across two architectural phases:\n\n• Phase 1 (Raw Java TCP Sockets + Swing): Dedicated `ClientHandler` threads managed in thread pools, synchronized channel lists (`CopyOnWriteArrayList`), socket keepalives, and a Swing/AWT UI.\n• Phase 2 (Spring Boot 3.3.0 WebSockets): Replaced manual socket framing with STOMP broker destinations (`WebSocketConfig`, `WebSocketController`), SockJS browser fallback, BCrypt + Google OAuth2 authentication (`SecurityConfig`, `SessionAuthenticationFilter`), and H2 JPA history.",
  architecture:
    "Multi-Channel Real-Time Architecture:\n\n• Desktop Roots: Java `ServerSocket` + `ClientHandler` thread pools on AWS EC2 communicating over custom TCP stream framing.\n• Web Tier (V2): Embedded Tomcat 10 + Thymeleaf templates + Spring Security + STOMP/SockJS broker managing live presence, typing indicators, and multi-channel broadcasts backed by JPA repositories.",
  keyFeatures: [
    "Multi-Threaded TCP Socket Server & Java Swing Client (V1)",
    "Spring Boot 3.3.0 WebSocket + STOMP + SockJS Multi-Channel Chat (`#general`, `#random`, `#announcements`, `#help`)",
    "Typing Indicators, Live User Presence & Emoji Message Reactions",
    "BCrypt Credentials + Google OAuth2 Single Sign-On with Session Security",
    "H2 Database Message History Persistence (last 50 messages) via JPA/Hibernate",
    "Containerized Deployment (`Dockerfile` + `render.yaml`)"
  ],
  challenges:
    "Key technical bottlenecks encountered across V1 and V2:\n\n• Thread Synchronization & Abrupt Socket Drops (V1): Concurrent room broadcasts and client disconnects risked race conditions and leaked threads.\n• Google OAuth2 `redirect_uri_mismatch` on Render (V2): Hosted callback URLs failed when OAuth config pointed only to `localhost:8080`.\n• Duplicate DOM Reaction Nodes & Security Filter Wiring (V2): Message reaction elements duplicated on re-renders and STOMP endpoints needed proper session security config.",
  solutions:
    "Engineering solutions implemented (verified in repo commits & docs):\n\n• Synchronized Broadcasters & Cleanup Hooks (V1): Used `CopyOnWriteArrayList` and graceful socket shutdown handlers.\n• Explicit Render OAuth Redirect Registration (V2): Registered `https://jlivechats.onrender.com/login/oauth2/code/google` and documented `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` env setup (`GOOGLE_OAUTH_FIX.md`).\n• DOM & Endpoint Fixes (V2 commits f990aec, 33f5f28, cc5e3f8): Fixed duplicate `reactionsDiv` node appends, cleaned STOMP endpoints, removed inline `onclick` handlers, switched logging to SLF4J, and implemented DB persistence.",
  results:
    "Verified engineering deliverables:\n\n• Working multi-threaded Java TCP/IP chat engine plus Spring Boot 3.3.0 STOMP/SockJS web release.\n• Clean security, SLF4J logging, DOM reaction de-duplication, and persistence fixes verified in V2 commits.\n• Deployed service configuration tested on AWS EC2 (V1) and Render (`https://jlivechats.onrender.com` in V2).",
  learnings:
    "Core takeaways and skills acquired:\n\n• Low-level TCP/IP socket streaming, concurrency locks, and abrupt disconnect recovery.\n• Translating raw socket concepts into Spring Boot STOMP WebSockets, SockJS fallbacks, and Spring Security OAuth2 bridges.\n• Practical DOM state hygiene and production OAuth callback configuration.",
  github_url: "https://github.com/bhola-dev58/JLiveChats",
  deployed_url: undefined,
  image: jlivechatsImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "Built original multi-threaded Java TCP Socket + Swing chat server/client (V1) and upgraded to Spring Boot 3.3.0 STOMP WebSockets + Google OAuth2 (V2)"
    ]
  },

  beginning: {
    origin: "[TODO: Share why you decided to build a raw Java socket chat app first and later upgrade it into a Spring Boot WebSocket platform.]",
    initialGoal: "Understand real-time networking below high-level abstractions before adopting production Java web tooling."
  },

  developmentJourney: [
    {
      stage: "1. Raw TCP/IP Sockets & Java Swing Desktop App",
      summary: "Implemented multi-threaded `ServerSocket` with `ClientHandler` pools and synchronized channel broadcasting.",
      keyDecision: "Built protocol framing directly over TCP streams first to learn connection lifecycle and thread safety hands-on.",
      outcome: "Achieved concurrent desktop messaging under 1 second on AWS EC2."
    },
    {
      stage: "2. Spring Boot 3.3.0, STOMP WebSockets & Google OAuth2",
      summary: "Upgraded architecture to browser-based STOMP/SockJS messaging, JPA/H2 persistence, and Spring Security + Google OAuth2.",
      keyDecision: "Bridged HTTP session authentication cleanly with WebSockets (`SessionAuthenticationFilter`) and SockJS fallbacks.",
      outcome: "Delivered multi-channel browser chat with typing indicators, reactions, and persistent history."
    },
    {
      stage: "3. Security Hardening, DOM & STOMP Fixes",
      summary: "Fixed Google OAuth2 `redirect_uri_mismatch`, eliminated duplicate `reactionsDiv` DOM appends (f990aec), removed inline onclick handlers, and migrated logs to SLF4J (33f5f28).",
      keyDecision: "Audited HTML rendering and Spring Security configs rather than patching symptoms.",
      outcome: "Clean WebSocket routing, proper persistence via `ChatApiController`, and safer CSP-friendly templates."
    }
  ],

  technicalChallenges: [
    {
      title: "Google OAuth2 `Error 400: redirect_uri_mismatch` on Render Deployment",
      problem: "Google Sign-In worked on `localhost:8080` but failed with HTTP 400 after deploying JLiveChats to Render.",
      whyDifficult: "OAuth2 providers strictly validate exact HTTPS host callbacks, and proxy headers behind PaaS load balancers must match registered URIs.",
      initialAttempt: "Deployed only local OAuth credentials expecting Spring Security defaults to adapt automatically.",
      failedOutcome: "Every Google OAuth login attempt returned `redirect_uri_mismatch`.",
      rootCauseInvestigation: "Compared the failing callback query string against Google Cloud Console Authorized Redirect URIs (`GOOGLE_OAUTH_FIX.md`).",
      solution: "Registered `https://jlivechats.onrender.com/login/oauth2/code/google` in Google Cloud Console alongside `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` env vars.",
      verification: "Documented step-by-step verification workflow in `GOOGLE_OAUTH_FIX.md` and `DEPLOYMENT.md`.",
      learned: "Always align OAuth Authorized Origins and Redirect URIs per environment early during deployment setup."
    },
    {
      title: "Duplicate DOM Nodes on Reaction Updates & Inline Event Cleanup (Commits f990aec, 33f5f28)",
      problem: "Emoji reaction containers duplicated inside rendered chat bubbles, and Thymeleaf/JS templates contained unsafe inline `onclick` handlers.",
      whyDifficult: "Imperative DOM appends inside shared `displayMessage` helpers fire repeatedly if reaction updates re-invoke bubble creation.",
      initialAttempt: "Appending a fresh `reactionsDiv` inside every `displayMessage` execution.",
      failedOutcome: "Duplicate reaction bars accumulated beneath messages.",
      rootCauseInvestigation: "Inspected rendered message nodes in browser DevTools.",
      solution: "Removed duplicate appends in `displayMessage`, removed inline `onclick` attributes in favor of clean JS listeners, tightened STOMP endpoints, and replaced raw stdout logging with SLF4J.",
      verification: "Verified clean single-node reaction rendering and SLF4J output.",
      learned: "Keep imperative DOM mutations idempotent and avoid inline HTML event strings."
    }
  ],

  learningResources: [
    {
      name: "Spring Boot WebSocket / STOMP, Spring Security OAuth2 & Java Networking Docs",
      kind: "Official Docs",
      howUsed: "Referenced STOMP broker configuration, `ServerSocket` concurrency APIs, and Google OAuth2 callback routing."
    },
    {
      name: "Additional Learning Resources",
      kind: "Tutorial / Video",
      howUsed: "[TODO: Add any tutorials, Java books, or AI tools you used while learning TCP sockets and Spring Boot.]"
    }
  ],

  implementationStatus: {
    implemented: [
      "Multi-threaded TCP Java Swing client/server AND Spring Boot 3.3.0 STOMP/SockJS web chat with Google OAuth2, H2 JPA history, typing status, and emoji reactions"
    ],
    tested: [
      "Manual end-to-end verification documented in `VERIFICATION_REPORT.md`."
    ],
    deployed: [
      "Containerized via `Dockerfile` + `render.yaml` (`jlivechats.onrender.com` documented in deployment/OAuth guide; note `deployed_url` left unset until confirmed active)."
    ],
    limitationsAndPlanned: [
      "H2 in-memory storage resets across fresh container restarts until migrated to an external managed database (PostgreSQL)."
    ]
  },

  reflection: {
    doDifferently: [
      "Persist chat history in PostgreSQL instead of embedded H2 and add automated Spring MockMvc / WebSocket integration tests."
    ]
  },

  interviewPrep: {
    pitch30s:
      "JLiveChats started as a raw multi-threaded Java TCP/IP Socket + Swing chat app to master concurrency and streams, which I later upgraded to Spring Boot 3.3.0 with STOMP WebSockets, SockJS, Google OAuth2, and H2 JPA persistence.",
    story2m:
      "To really understand how chat servers handle concurrent users, I first avoided frameworks and built a raw `ServerSocket` + `ClientHandler` thread pool using synchronized lists for broadcasting on AWS EC2. Once I understood thread safety and abrupt disconnect recovery, I built V2 with Spring Boot 3.3.0—implementing STOMP pub/sub channels, SockJS fallbacks, BCrypt + Google OAuth2 auth, and JPA history while fixing real deployment issues like `redirect_uri_mismatch` and DOM reaction duplication.",
    deepDive5m:
      "Comparing V1 and V2 highlights real systems tradeoffs: V1 manages low-level socket framing and keepalives manually with `CopyOnWriteArrayList`, while V2 delegates broker routing to Spring's STOMP registry (`WebSocketConfig`) bridged with Spring Security sessions (`SessionAuthenticationFilter`). Key bug fixes included deduplicating DOM reaction appends, cleaning inline event handlers, introducing SLF4J structured logging, and registering environment-specific Google OAuth callbacks.",
    qa: [
      {
        category: "Technology Selection",
        question: "Why build raw TCP sockets in Java first before switching to Spring Boot WebSockets?",
        answer: "Implementing `ServerSocket`, thread pools, and synchronized broadcasts by hand gave me first-principles clarity on blocking I/O and race conditions before relying on STOMP abstractions."
      },
      {
        category: "Challenge & Problem Solving",
        question: "How did you fix the `redirect_uri_mismatch` OAuth error after deploying to Render?",
        answer: "Updated Google Cloud Console Authorized Redirect URIs to include `https://jlivechats.onrender.com/login/oauth2/code/google` and configured Render env variables."
      },
      {
        category: "Architecture & Trade-offs",
        question: "What limitation exists with H2 persistence in V2 right now?",
        answer: "In-memory H2 loses messages when instances restart cleanly; swapping Hibernate's datasource dialect to PostgreSQL is straightforward for durable history."
      }
    ]
  }
};
