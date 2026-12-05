export interface StoryBeginning {
  origin?: string;
  inspiration?: string;
  initialGoal?: string;
  expectations?: string;
}

export interface ProblemAnalysis {
  summary?: string;
  whoExperiencesIt?: string;
  whyItMatters?: string;
  existingLimitations?: string[];
  plannedImprovements?: string[];
}

export interface StackDecision {
  tech: string;
  reason: string;
  alternativeConsidered?: string;
}

export interface ResearchAndPlanning {
  researchedConcepts?: string[];
  stackDecisions?: StackDecision[];
  architectureSummary?: string;
  roadmap?: string[];
  assumptionsAndUncertainties?: string[];
}

export interface JourneyStage {
  stage: string;
  summary: string;
  keyDecision: string;
  outcome?: string;
}

export interface ChallengeCase {
  title: string;
  problem: string;
  whyDifficult: string;
  initialAttempt: string;
  failedOutcome?: string;
  rootCauseInvestigation: string;
  resourcesConsulted?: string[];
  alternativesConsidered?: string[];
  solution: string;
  verification: string;
  learned: string;
}

export interface LearningResource {
  name: string;
  kind:
    | "Official Docs"
    | "Tutorial / Video"
    | "AI Assistant"
    | "GitHub / Issues"
    | "Community / Articles"
    | "Experimentation";
  howUsed: string;
}

export interface ArchitectureDeepDive {
  overview?: string;
  communicationFlow?: string;
  databaseDesign?: string[];
  apiStructure?: string[];
  workflowSteps?: string[];
  securityConsiderations?: string[];
  performanceConsiderations?: string[];
  aiMlWorkflow?: string[];
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
}

export interface ImplementationStatus {
  implemented: string[];
  tested: string[];
  deployed: string[];
  limitationsAndPlanned: string[];
}

export interface TeamContext {
  mode: "Solo" | "Team";
  collaborators?: string[];
  myContributions?: string[];
}

export interface ReflectionData {
  doDifferently?: string[];
  reconsiderations?: string[];
  currentLimitations?: string[];
  nextToExplore?: string[];
}

export type InterviewQuestionCategory =
  | "Technical"
  | "Challenge & Problem Solving"
  | "Technology Selection"
  | "Architecture & Trade-offs"
  | "Follow-up";

export interface InterviewQuestion {
  category: InterviewQuestionCategory;
  question: string;
  answer: string;
}

export interface InterviewPrep {
  pitch30s?: string;
  story2m?: string;
  deepDive5m?: string;
  qa: InterviewQuestion[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  category?: string;
  projectType?: string;
  role?: string;
  status?: "Draft" | "Published" | "Archived";
  featured?: boolean;
  displayOrder?: number;
  period?: string;
  startDate?: string;
  endDate?: string;
  highlights: string[];
  tags: string[];
  technologies?: string[];
  problem?: string;
  approach?: string;
  architecture?: string;
  keyFeatures?: string[];
  challenges?: string;
  solutions?: string;
  results?: string;
  learnings?: string;
  github_url?: string;
  deployed_url?: string;
  doc_url?: string;
  image?: string;
  images?: string[];
  architectureImage?: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;

  // Extended Project Journey & Engineering Storytelling Fields
  beginning?: StoryBeginning;
  problemAnalysis?: ProblemAnalysis;
  researchAndPlanning?: ResearchAndPlanning;
  developmentJourney?: JourneyStage[];
  technicalChallenges?: ChallengeCase[];
  learningResources?: LearningResource[];
  architectureDeepDive?: ArchitectureDeepDive;
  implementationStatus?: ImplementationStatus;
  teamContext?: TeamContext;
  handsOnExperience?: string[];
  reflection?: ReflectionData;
  interviewPrep?: InterviewPrep;
}

export const isTodoText = (value?: string): boolean =>
  Boolean(value && /^\s*\[TODO:/i.test(value));
