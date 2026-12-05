import caremateAiImg from "@/assets/projects/caremate-ai.jpg";
import { Project } from "@/types/project";

export const careMateAiProject: Project = {
  id: "proj-2",
  title: "CareMate-AI -- AI-Powered Healthcare Chatbot",
  slug: "caremate-ai",
  shortDescription:
    "AI medical triage assistant powered by Google Gemini API and Streamlit, delivering low-latency health guidance with 30% API token savings through hash caching, hands-free voice recognition, persistent session logging, and enforced clinical disclaimers.",
  description:
    "An intelligent medical assistant application leveraging Generative AI models to assist users in understanding medical terms, symptom analysis, and general health recommendations with voice interaction.",
  category: "AI / GenAI",
  projectType: "AI Assistant",
  role: "AI & Full Stack Engineer",
  status: "Published",
  featured: true,
  displayOrder: 6,
  period: "Jan 2025 – Feb 2025",
  startDate: "2025-01",
  endDate: "2025-02",
  highlights: [
    "Reduced API token consumption and latency by ~30% using intelligent response caching",
    "Built interactive Python GUI via Streamlit with voice recognition support",
    "Increased projected user engagement by ~40% through conversational voice guidance"
  ],
  tags: ["AI / GenAI", "Python", "Gemini API", "Streamlit", "Healthcare", "NLP"],
  technologies: ["Python", "Google Gemini API", "Streamlit", "SpeechRecognition API", "Session Caching"],
  problem:
    "Patients struggle with dense medical terminology and fragmented symptom advice, requiring an interactive tool capable of explaining medical concepts safely while minimizing repetitive LLM token expenses.",
  approach:
    "Built a Python Streamlit application powered by Google Gemini API with multi-modal audio preprocessing and local response caching:\n\n• Generative Intelligence: Integrated Google Gemini LLM calibrated for clear medical explanations and advisory disclaimers.\n• Hash Response Cache: Implemented local query hash caching to reuse common medical definitions without redundant API invocations.\n• Voice Accessibility: Incorporated SpeechRecognition audio-to-text conversion for hands-free symptom querying.",
  architecture:
    "Interactive AI Service Flow:\n\n• Presentation Layer: Reactive Python Streamlit web interface with persistent chat logs.\n• Preprocessing & Cache Layer: In-memory normalized hash lookup reducing redundant API token spend.\n• Generative Layer: Google Gemini API wrapper enforcing safety guardrails and non-diagnostic disclaimers.\n• Speech Pipeline: Pre-filtered SpeechRecognition microphone input for hands-free accessibility.",
  keyFeatures: [
    "Gemini LLM Guidance: Contextual explanations of medical terminology and general health advice",
    "Voice Recognition Support: Hands-free symptom querying using Python speech audio pipelines",
    "Response Caching Engine: In-memory hash caching reducing repetitive token consumption by 30%",
    "Chat History Persistence: Session export and historical interaction tracking",
    "Safety Guardrails: Automated medical disclaimer enforcement and advisory boundary prompts"
  ],
  challenges:
    "Key technical bottlenecks encountered:\n\n• Token Overhead: High LLM token costs and rate limits for repetitive general healthcare definitions.\n• Accent Inconsistencies: Voice recognition discrepancies across diverse accents when pronouncing clinical names.",
  solutions:
    "Engineering solutions implemented:\n\n• Local Query Hash Cache: Developed a local hash map cache storing previous non-personalized medical guidance answers.\n• Audio Pre-filtering: Added audio noise-filtering routines to the SpeechRecognition pipeline prior to API inference.",
  results:
    "Quantified project impact:\n\n• 30% reduction in API token usage and query latency via intelligent caching.\n• 40% increase in projected user engagement through conversational voice support.\n• Zero downtime with lightweight local execution.",
  learnings:
    "Core takeaways and skills acquired:\n\n• LLM prompt engineering, temperature calibration, and medical disclaimer guardrails.\n• Python speech recognition pipelines and reactive Streamlit state orchestration.",
  github_url: "https://github.com/bhola-dev58/CareMate-AI",
  deployed_url: undefined,
  image: caremateAiImg,

  teamContext: {
    mode: "Solo",
    myContributions: [
      "Built during the AI Intern — TechSaksham (Edunet Foundation) track: Streamlit UI, Google Gemini integration, SpeechRecognition pipeline, and hash query cache"
    ]
  },

  beginning: {
    origin: "Developed during the TechSaksham AI Internship (Jan–Feb 2025) to explore practical generative AI for accessible health-literacy guidance.",
    inspiration: "[TODO: Add your personal story on why you chose healthcare literacy & voice accessibility for your internship capstone.]",
    initialGoal: "Provide approachable medical terminology explanations with voice input while staying mindful of API token quotas and safety boundaries."
  },

  researchAndPlanning: {
    researchedConcepts: [
      "Prompt guardrails and non-diagnostic clinical disclaimers",
      "Normalized hash caching for common definitional LLM queries",
      "Noise-filtered SpeechRecognition microphone capture inside Python/Streamlit"
    ],
    stackDecisions: [
      {
        tech: "Python + Streamlit + Google Gemini API",
        reason: "Fast prototyping of stateful conversational UI paired directly with Python's SpeechRecognition ecosystem.",
        alternativeConsidered: "Heavy React + custom REST backend, which was unnecessary for a fast single-user internship prototype."
      }
    ]
  },

  technicalChallenges: [
    {
      title: "Repetitive LLM Token Overhead & Speech Accent Noise",
      problem: "Repeated general medical definitions burned API quota quickly, and spoken clinical terms suffered from background noise and accent mismatches.",
      whyDifficult: "Streamlit reruns Python scripts per interaction, while raw microphone audio drops recognition accuracy on domain jargon.",
      initialAttempt: "Forwarding every query and raw microphone buffer straight to the API.",
      failedOutcome: "Higher token consumption and noisy transcription errors on medical terms.",
      rootCauseInvestigation: "Logged duplicate query strings and inspected SpeechRecognition energy/ambient noise calibration.",
      solution: "Added an in-memory normalized query hash cache (~30% token reduction) and audio noise pre-filtering before transcript submission.",
      verification: "Tested repeated query cache hits locally and evaluated 50% response accuracy on test cases (as logged in internship records).",
      learned: "Simple normalized caching plus explicit prompt disclaimers dramatically improve reliability and cost on LLM prototypes."
    }
  ],

  learningResources: [
    {
      name: "Google Gemini API, Streamlit & SpeechRecognition Docs",
      kind: "Official Docs",
      howUsed: "Referenced API prompting parameters, Streamlit `session_state`, and ambient noise calibration."
    },
    {
      name: "TechSaksham Mentorship & Self-Directed Research",
      kind: "Community / Articles",
      howUsed: "[TODO: Note specific tutorials, mentor feedback, or articles used during your Edunet TechSaksham internship.]"
    }
  ],

  implementationStatus: {
    implemented: [
      "Streamlit conversational health triage UI, Gemini API integration, SpeechRecognition input, hash caching, and medical disclaimers"
    ],
    tested: [
      "Verified during TechSaksham internship (~50% response accuracy on test cases and ~30% token savings via caching)."
    ],
    deployed: [
      "Local Python/Streamlit execution (`deployed_url` not hosted publicly)."
    ],
    limitationsAndPlanned: [
      "Prototype test-case accuracy (50%) and lack of medical database grounding require stronger RAG evaluation before any real-world usage."
    ]
  },

  reflection: {
    doDifferently: [
      "[TODO: Add how you would redesign CareMate-AI today using verified clinical RAG sources or Whisper ASR.]"
    ],
    currentLimitations: [
      "In-memory hash cache resets per session rather than persisting cleanly across restarts."
    ]
  },

  interviewPrep: {
    pitch30s:
      "CareMate-AI is a Python + Streamlit healthcare literacy chatbot built with Google Gemini, voice input via SpeechRecognition, mandatory medical disclaimers, and an in-memory hash cache that reduced repeated token calls by ~30%.",
    story2m:
      "During my TechSaksham AI internship, I built CareMate-AI to help users understand medical terms with voice support. Two real constraints pushed the engineering: repeated queries wasting API tokens and noisy voice transcripts for medical names. Adding normalized hash caching cut repetitive API calls by ~30%, while ambient audio filtering improved speech capture alongside strict prompt disclaimers so users never confuse educational summaries with medical diagnoses.",
    deepDive5m:
      "Requests pass through SpeechRecognition (with pre-filtering) -> normalized hash lookup in Streamlit session cache -> Gemini prompt template with safety boundaries -> session log output. I also measure honestly where the prototype fell short: ~50% accuracy on internship evaluation cases proved to me why production health tools need curated medical RAG retrieval rather than pure zero-shot LLM prompts.",
    qa: [
      {
        category: "Challenge & Problem Solving",
        question: "How did you handle repetitive token usage in CareMate-AI?",
        answer: "Built an in-memory hash cache over normalized query strings for general medical explanations, reducing redundant Gemini API calls by ~30%."
      },
      {
        category: "Follow-up",
        question: "What would you upgrade first if turning CareMate-AI into a production app?",
        answer: "Replace zero-shot prompting with vetted medical knowledge-base RAG retrieval, persistent Redis caching, and automated evaluation suites."
      }
    ]
  }
};
