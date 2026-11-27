import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";

export type SectionKind = "projects" | "certifications" | "experience" | "skills";

const SECTION_META: Record<SectionKind, { title: string; description: string }> = {
  projects: {
    title: "All Projects",
    description: "Explore all software engineering, full-stack, and AI projects by Bhola Yadav.",
  },
  certifications: {
    title: "All Certifications",
    description: "View all verified credentials, certifications, and technical achievements.",
  },
  experience: {
    title: "All Experience",
    description: "View all internship experience and engineering roles.",
  },
  skills: {
    title: "All Technical Skills",
    description: "Explore full technical skills across languages, frameworks, databases, and AI/ML.",
  },
};

export default function SectionCardsPage({ section }: { section: SectionKind }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [section]);

  const meta = SECTION_META[section];

  return (
    <div className="min-h-screen pt-16">
      <SEO title={meta.title} description={meta.description} />
      <main>
        {section === "projects" && <Projects showAll />}
        {section === "certifications" && <Certifications showAll />}
        {section === "experience" && <Experience showAll />}
        {section === "skills" && <Skills showAll />}
      </main>
    </div>
  );
}
