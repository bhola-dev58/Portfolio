// Certificate & Internship Assets (bundled by Vite → hosted on Vercel CDN)
import awsCertPdf from "@/assets/certificates/AWS Certified Developer - Associate Certification.pdf";
import techsakshamPdf from "@/assets/certificates/AI-Transformative Learning with TechSaksham.pdf";
import azurePdf from "@/assets/certificates/Azure 303 for Beginners.pdf";
import mlPythonPdf from "@/assets/certificates/Explore Machine Learning using Python.pdf";
import flipkartGridJpg from "@/assets/certificates/Flipkart GRiD 6.0 - Software Development.jpg";
import fullstackPdf from "@/assets/certificates/Full-Stack-Web-Development-MASTERY-Course.pdf";
import jsFullstackJpg from "@/assets/certificates/JavaScript Full-Stack Development.jpg";
import linuxPng from "@/assets/certificates/Linux_mastery-certificate.png";
import javaPdf from "@/assets/certificates/Programming In Java.pdf";
import reactEcommercePng from "@/assets/certificates/React E-Commerce Platform Masterclass.png";
import awsCertThumb from "@/assets/certificates/previews/aws-developer-course.jpg";
import techsakshamThumb from "@/assets/certificates/previews/techsaksham-ai.jpg";
import azureThumb from "@/assets/certificates/previews/azure-303.jpg";
import mlPythonThumb from "@/assets/certificates/previews/ml-python.jpg";
import fullstackThumb from "@/assets/certificates/previews/fullstack-mastery.jpg";
import javaThumb from "@/assets/certificates/previews/programming-java.jpg";

export type {
  Project,
  StoryBeginning,
  ProblemAnalysis,
  StackDecision,
  ResearchAndPlanning,
  JourneyStage,
  ChallengeCase,
  LearningResource,
  ArchitectureDeepDive,
  ImplementationStatus,
  TeamContext,
  ReflectionData,
  InterviewQuestion,
  InterviewQuestionCategory,
  InterviewPrep,
} from "@/types/project";

export {
  brainTumorXaiProject,
  trustMossProject,
  smartCoachLmsProject,
  cmritPlacementProject,
  developerPortfolioProject,
  careMateAiProject,
  jLiveChatsProject,
  INITIAL_PROJECTS,
} from "@/data/projects";

export interface Experience {
  id: string;
  title: string;
  company_name: string;
  period: string;
  type: string;
  description: string[];
  internship_url?: string;
}

export interface SkillCategory {
  id?: string;
  _id?: string;
  category: string;
  items: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  url?: string;
  verifyUrl?: string;
  thumbnail?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export interface ProfileData {
  id?: string;
  email_personal: string;
  email_college?: string;
  phone_in?: string;
  phone_np?: string;
  address?: string;
  address_temp?: string;
  address_perm?: string;
  github: string;
  linkedin: string;
  leetcode: string;
  status_text: string;
  open_for: string;
}

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    title: "AI Code Debugger Intern",
    company_name: "Prasunet Company",
    period: "Mar 2025 – Apr 2025",
    type: "Internship",
    description: [
      "Built an AI-powered code debugging tool using MERN stack, reducing debugging time by ~30%",
      "Deployed scalable cloud-based infrastructure supporting 100+ concurrent users"
    ],
    internship_url: undefined
  },
  {
    id: "exp-2",
    title: "AI Intern -- TechSaksham",
    company_name: "Edunet Foundation",
    period: "Jan 2025 – Feb 2025",
    type: "Internship",
    description: [
      "Developed an AI chatbot for health diagnosis achieving 50% response accuracy on test cases",
      "Implemented voice recognition and chat logging features improving engagement"
    ],
    internship_url: techsakshamPdf
  },
  {
    id: "exp-3",
    title: "Computer Instructor",
    company_name: "Spangle Education & Computer Institute Pvt. Ltd.",
    period: "Jun 2021 – Dec 2022",
    type: "Work Experience",
    description: [
      "Delivered classroom & hands-on training to 100+ students in MS Office, HTML/CSS/JS, C/C++, and Hardware troubleshooting",
      "Designed lesson plans and assessments, mentoring students to achieve strong practical computing skills"
    ],
    internship_url: undefined
  }
];

export const INITIAL_SKILLS: SkillCategory[] = [
  {
    id: "skill-1",
    category: "Programming Languages",
    items: ["Java", "JavaScript", "Python", "C++", "SQL"]
  },
  {
    id: "skill-2",
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    id: "skill-3",
    category: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket Programming"]
  },
  {
    id: "skill-4",
    category: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL"]
  },
  {
    id: "skill-5",
    category: "AI / ML",
    items: ["Generative AI", "Agentic AI", "NLP", "Deep Learning", "CNN"]
  },
  {
    id: "skill-6",
    category: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Amplify)", "Docker", "CI/CD", "Git", "GitHub"]
  }
];

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: "cert-0",
    name: "AWS Certified Developer – Associate (Course Completion)",
    issuer: "Infosys Springboard, Aug 2026",
    url: awsCertPdf,
    verifyUrl: "https://verify.onwingspan.com",
    thumbnail: awsCertThumb
  },
  {
    id: "cert-1",
    name: "React E-Commerce Platform Masterclass",
    issuer: "Scaler (2026)",
    url: reactEcommercePng,
    thumbnail: reactEcommercePng
  },
  {
    id: "cert-2",
    name: "JavaScript Full-Stack Development",
    issuer: "Udemy (2025)",
    url: jsFullstackJpg,
    thumbnail: jsFullstackJpg
  },
  {
    id: "cert-3",
    name: "Full-Stack Web Development Mastery",
    issuer: "Udemy (2024)",
    url: fullstackPdf,
    thumbnail: fullstackThumb
  },
  {
    id: "cert-4",
    name: "Programming with Java",
    issuer: "NPTEL (2024)",
    url: javaPdf,
    thumbnail: javaThumb
  },
  {
    id: "cert-5",
    name: "Linux System Administration Mastery",
    issuer: "WsCube Tech",
    url: linuxPng,
    thumbnail: linuxPng
  },
  {
    id: "cert-6",
    name: "AI Transformative Learning — TechSaksham",
    issuer: "Microsoft & SAP via Edunet (2025)",
    url: techsakshamPdf,
    thumbnail: techsakshamThumb
  },
  {
    id: "cert-7",
    name: "Explore Machine Learning using Python",
    issuer: "Infosys Springboard (2025)",
    url: mlPythonPdf,
    thumbnail: mlPythonThumb
  },
  {
    id: "cert-8",
    name: "Azure 303 for Beginners",
    issuer: "Simplilearn SkillUp",
    url: azurePdf,
    thumbnail: azureThumb
  },
  {
    id: "cert-9",
    name: "Flipkart GRID 6.0 — Software Development Track",
    issuer: "Unstop / Flipkart (2024)",
    url: flipkartGridJpg,
    thumbnail: flipkartGridJpg
  }
];

export const INITIAL_EDUCATION: Education[] = [
  {
    id: "edu-1",
    institution: "CMR Institute of Technology",
    degree: "Bachelor of Engineering -- Computer Science and Engineering",
    period: "2023 – 2027 (Pursuing)",
    score: ""
  },
  {
    id: "edu-2",
    institution: "Shree Susanskrit Secondary School",
    degree: "12th Grade -- Science (Technical and Vocational)",
    period: "2021",
    score: ""
  },
  {
    id: "edu-3",
    institution: "Shree Susanskrit Secondary School",
    degree: "10th Standard (Technical & Vocational)",
    period: "2019",
    score: ""
  }
];

export const INITIAL_PROFILE: ProfileData = {
  id: "profile-1",
  email_personal: "bhola.dev58@gmail.com",
  address: "Bengaluru, Karnataka, India (Open to On-site / Remote)",
  github: "https://github.com/bhola-dev58",
  linkedin: "https://linkedin.com/in/bhola-dev58",
  leetcode: "https://leetcode.com/u/bhola-dev58",
  status_text: "Final-Year B.E. CSE, CMRIT Bengaluru",
  open_for: "Seeking SDE / Full-Stack & AI Developer roles in Bangalore & Remote"
};
