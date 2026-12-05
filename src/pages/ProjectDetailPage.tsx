import { Fragment, ReactNode, useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProjectBySlug, useProjects } from "@/lib/api";
import { Project } from "@/lib/initialData";
import SEO from "@/components/SEO";
import { DocLayout } from "@/components/docs/DocLayout";
import { TocSectionItem } from "@/components/docs/TableOfContents";
import { StoryPlaceholder } from "@/components/docs/StoryPlaceholder";
import { isTodoText } from "@/types/project";
import { StoryTimeline } from "@/components/docs/StoryTimeline";
import { ChallengeCaseList } from "@/components/docs/ChallengeCaseList";
import { ArchitectureDeepDive } from "@/components/docs/ArchitectureDeepDive";
import { ImplementationStatusMatrix } from "@/components/docs/ImplementationStatusMatrix";
import { InterviewPrepPanel } from "@/components/docs/InterviewPrepPanel";
import { ArrowLeft, ArrowRight, ExternalLink, Users, User } from "lucide-react";

interface ProjectDetailPageProps {
  previewProject?: Project | null;
}

interface DocSubsection {
  id: string;
  title: string;
  content: ReactNode;
}

interface DocSection {
  id: string;
  title: string;
  content?: ReactNode;
  subsections?: DocSubsection[];
}

function renderListItem(rawLine: string, key: number) {
  const cleaned = rawLine
    .replace(/^[•\-▸\s]+/, "")
    .replace(/^\d+\.\s*/, "")
    .replace(/^\(\d+\)\s*/, "");

  const splitMatch = cleaned.match(/^([^:—]+)([:—])\s*(.*)$/);
  if (splitMatch) {
    const [, title, sep, desc] = splitMatch;
    return (
      <li key={key}>
        <strong className="font-semibold text-foreground">
          {title}
          {sep}
        </strong>{" "}
        <span>{desc}</span>
      </li>
    );
  }

  return <li key={key}>{cleaned}</li>;
}

/** Renders structured multi-paragraph and list text cleanly using semantic HTML (<p>, <ul>, <ol>). */
const ArticleProse = ({ content }: { content?: string }) => {
  if (!content) return null;

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {paragraphs.map((para, pIdx) => {
        const lines = para
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);

        const isBulletList = lines.length > 0 && lines.every((l) => /^[•\-▸]/.test(l));
        const isOrderedList = lines.length > 0 && lines.every((l) => /^(\d+\.|\(\d+\))/.test(l));

        const listStartIdx = lines.findIndex((l) => /^[•\-▸]|\d+\.|\(\d+\)/.test(l));
        if (!isBulletList && !isOrderedList && listStartIdx > 0) {
          const leadText = lines.slice(0, listStartIdx).join(" ");
          const listLines = lines.slice(listStartIdx);
          const ordered = /^(\d+\.|\(\d+\))/.test(listLines[0]);
          const ListTag = ordered ? "ol" : "ul";
          const listClass = ordered
            ? "list-decimal pl-6 space-y-2 text-base leading-7 text-foreground/90"
            : "list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90";

          return (
            <div key={pIdx} className="space-y-3">
              <p className="text-base leading-7 text-foreground/90">{leadText}</p>
              <ListTag className={listClass}>
                {listLines.map((line, lIdx) => renderListItem(line, lIdx))}
              </ListTag>
            </div>
          );
        }

        if (isBulletList || isOrderedList) {
          const ListTag = isOrderedList ? "ol" : "ul";
          const listClass = isOrderedList
            ? "list-decimal pl-6 space-y-2 text-base leading-7 text-foreground/90"
            : "list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90";

          return (
            <ListTag key={pIdx} className={listClass}>
              {lines.map((line, lIdx) => renderListItem(line, lIdx))}
            </ListTag>
          );
        }

        return (
          <p key={pIdx} className="text-base leading-7 text-foreground/90">
            {para}
          </p>
        );
      })}
    </div>
  );
};

export const ProjectDetailPage = ({ previewProject }: ProjectDetailPageProps) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: fetchedProject, isLoading } = useProjectBySlug(
    previewProject ? undefined : slug
  );
  const { data: allProjects = [] } = useProjects();

  const cachedProject = useMemo(
    () =>
      slug
        ? allProjects.find((p) => p.slug === slug || p.id === slug)
        : undefined,
    [allProjects, slug]
  );

  const project = previewProject || fetchedProject || cachedProject;

  useEffect(() => {
    if (!previewProject) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [slug, previewProject]);

  const defaultImage =
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80";

  // Build single-source-of-truth sections array for both sidebar ToC and article content (Sections A–L)
  const sections: DocSection[] = useMemo(() => {
    if (!project) return [];

    const isBrainTumorXai = project.slug === "brain-tumor-xai";
    const isTrustMoss = project.slug === "trustmoss";
    const list: DocSection[] = [];

    // A. Overview & Team Context (complementing the header Project Introduction)
    if (project.description || project.teamContext) {
      list.push({
        id: "overview",
        title: "Overview & Scope",
        content: (
          <div className="space-y-4">
            {project.description && <ArticleProse content={project.description} />}

            {isBrainTumorXai && (
              <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/90 my-4">
                Designed for clinical safety and auditability: combines 98.88% diagnostic classification on BraTS 2019 with anatomical tissue-gated saliency so clinicians never rely on skull-edge artifacts.
              </blockquote>
            )}

            {project.teamContext && (
              <div className="rounded-xl border border-border/70 bg-card/60 p-4 space-y-2.5">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
                  {project.teamContext.mode === "Team" ? (
                    <Users className="w-4 h-4 shrink-0" />
                  ) : (
                    <User className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {project.teamContext.mode === "Team"
                      ? "Collaborative Team Project — My Individual Scope"
                      : "Solo End-to-End Build"}
                  </span>
                </p>

                {project.teamContext.collaborators &&
                  project.teamContext.collaborators.length > 0 && (
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      <strong className="text-foreground">Collaborators:</strong>{" "}
                      {project.teamContext.collaborators.join(" · ")}
                    </p>
                  )}

                {project.teamContext.myContributions &&
                  project.teamContext.myContributions.length > 0 && (
                    <div className="space-y-2">
                      {project.teamContext.myContributions.map((item, idx) =>
                        isTodoText(item) ? (
                          <StoryPlaceholder
                            key={idx}
                            label="Individual vs. Team Contributions Needed"
                            text={item}
                          />
                        ) : (
                          <p key={idx} className="text-sm text-foreground/90 leading-relaxed">
                            • {item}
                          </p>
                        )
                      )}
                    </div>
                  )}
              </div>
            )}
          </div>
        ),
      });
    }

    // B. The Beginning – How It Started
    const beg = project.beginning;
    list.push({
      id: "beginning",
      title: "The Beginning — How It Started",
      content: (
        <div className="space-y-4">
          {beg?.origin ? (
            isTodoText(beg.origin) ? (
              <StoryPlaceholder label="Personal Origin Story Needed" text={beg.origin} />
            ) : (
              <p className="text-base leading-7 text-foreground/90">{beg.origin}</p>
            )
          ) : (
            <StoryPlaceholder
              label="Personal Origin Story Needed"
              text={`Add in your own words how ${project.title} originated and what sparked your interest.`}
            />
          )}

          {beg?.inspiration &&
            (isTodoText(beg.inspiration) ? (
              <StoryPlaceholder label="Personal Inspiration Needed" text={beg.inspiration} />
            ) : (
              <p className="text-base leading-7 text-foreground/90">
                <strong className="font-semibold text-foreground">What inspired me:</strong>{" "}
                {beg.inspiration}
              </p>
            ))}

          {beg?.initialGoal && (
            <p className="text-base leading-7 text-foreground/90">
              <strong className="font-semibold text-foreground">Initial goal:</strong>{" "}
              {beg.initialGoal}
            </p>
          )}

          {beg?.expectations && (
            <p className="text-base leading-7 text-foreground/90">
              <strong className="font-semibold text-foreground">Early expectations vs. reality:</strong>{" "}
              {beg.expectations}
            </p>
          )}
        </div>
      ),
    });

    // C. The Problem – Why I Built It
    if (project.problem || project.problemAnalysis) {
      const pa = project.problemAnalysis;
      list.push({
        id: "problem-statement",
        title: "The Problem — Why I Built It",
        content: (
          <div className="space-y-4">
            {project.problem && <ArticleProse content={project.problem} />}
            {pa?.whoExperiencesIt && (
              <p className="text-base leading-7 text-foreground/90">
                <strong className="font-semibold text-foreground">Who experiences this:</strong>{" "}
                {pa.whoExperiencesIt}
              </p>
            )}
            {pa?.whyItMatters && (
              <p className="text-base leading-7 text-foreground/90">
                <strong className="font-semibold text-foreground">Why solving it matters:</strong>{" "}
                {pa.whyItMatters}
              </p>
            )}
            {pa?.existingLimitations && pa.existingLimitations.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-bold text-foreground">Limitations of Existing Approaches</p>
                <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90">
                  {pa.existingLimitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ),
      });
    }

    // D. Research and Planning – Before Writing Code (+ Dataset when BrainTumorXAI)
    const rp = project.researchAndPlanning;
    if (rp || isBrainTumorXai) {
      const subItems: DocSubsection[] = [];

      if (isBrainTumorXai) {
        subItems.push({
          id: "dataset",
          title: "Dataset & Validation Split",
          content: (
            <div className="space-y-3">
              <p className="text-base leading-7 text-foreground/90">
                Evaluated on the benchmark <strong className="font-semibold text-foreground">BraTS 2019</strong> brain MRI dataset across four diagnostic classes: Glioma, Meningioma, Pituitary Tumor, and No Tumor (1,269 isolated validation MRI scans).
              </p>
              <StoryPlaceholder
                label="Per-Class Counts & Tensor Specs Needed"
                text="Add exact training/validation split counts per tumor class and input tensor resolution from your Kaggle notebook."
              />
            </div>
          ),
        });
      }

      if (rp?.researchedConcepts && rp.researchedConcepts.length > 0) {
        subItems.push({
          id: "researched-concepts",
          title: "Concepts Researched Before Coding",
          content: (
            <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90">
              {rp.researchedConcepts.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          ),
        });
      }

      if (rp?.stackDecisions && rp.stackDecisions.length > 0) {
        subItems.push({
          id: "stack-decisions",
          title: "Technology Selection & Alternatives",
          content: (
            <div className="overflow-x-auto border border-border rounded-lg">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-semibold text-foreground">Technology</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-foreground">Why Selected</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-foreground">Alternative Considered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {rp.stackDecisions.map((sd, idx) => (
                    <tr key={idx}>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground align-top whitespace-nowrap">
                        {sd.tech}
                      </th>
                      <td className="py-3 px-4 text-foreground/90 align-top">{sd.reason}</td>
                      <td className="py-3 px-4 text-muted-foreground align-top">
                        {sd.alternativeConsidered || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        });
      }

      if (rp?.roadmap && rp.roadmap.length > 0) {
        subItems.push({
          id: "initial-roadmap",
          title: "Initial Development Roadmap",
          content: (
            <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90">
              {rp.roadmap.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          ),
        });
      }

      if (subItems.length > 0) {
        list.push({
          id: "research-planning",
          title: "Research & Planning",
          subsections: subItems,
        });
      }
    }

    // E. Development Journey – How I Built It
    if ((project.developmentJourney && project.developmentJourney.length > 0) || project.approach || isBrainTumorXai) {
      const journeySubs: DocSubsection[] = [];

      if (isBrainTumorXai) {
        journeySubs.push(
          {
            id: "model-convnext",
            title: "ConvNeXt-Small",
            content: (
              <p className="text-base leading-7 text-foreground/90">
                Modern spatial convolutional backbone capturing tumor texture boundaries across BraTS slices. Configured alongside InceptionV3 and DenseNet121 in soft-voting calibration.
              </p>
            ),
          },
          {
            id: "model-inception",
            title: "InceptionV3",
            content: (
              <p className="text-base leading-7 text-foreground/90">
                Multi-scale receptive field extractor capturing varying lesion extents across axial, coronal, and sagittal MRI projections.
              </p>
            ),
          },
          {
            id: "model-densenet",
            title: "DenseNet121",
            content: (
              <p className="text-base leading-7 text-foreground/90">
                Dense feature-reuse architecture serving as the primary XAI gradient target backbone for Brain-Masked Grad-CAM++.
              </p>
            ),
          }
        );
      } else if (project.approach && project.approach.trim()) {
        journeySubs.push({
          id: "methodology-approach",
          title: "Engineering Approach",
          content: <ArticleProse content={project.approach} />,
        });
      }

      list.push({
        id: "development-journey",
        title: "Development Journey",
        content: project.developmentJourney ? (
          <StoryTimeline stages={project.developmentJourney} />
        ) : undefined,
        subsections: journeySubs.length > 0 ? journeySubs : undefined,
      });
    }

    // F. Technical Challenges – Where I Got Stuck
    if (
      (project.technicalChallenges && project.technicalChallenges.length > 0) ||
      project.challenges ||
      project.solutions
    ) {
      list.push({
        id: "technical-challenges",
        title: "Technical Challenges — Where I Got Stuck",
        content:
          project.technicalChallenges && project.technicalChallenges.length > 0 ? (
            <ChallengeCaseList challenges={project.technicalChallenges} />
          ) : (
            <div className="space-y-4">
              {project.challenges && <ArticleProse content={project.challenges} />}
              {project.solutions && <ArticleProse content={project.solutions} />}
            </div>
          ),
      });
    }

    // G. Learning & Research Resources
    list.push({
      id: "learning-resources",
      title: "Learning & Research Resources",
      content: (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            I use official documentation, community issues, tutorials, and AI coding assistants transparently to inspect unfamiliar APIs and debug errors—then evaluate, adapt, implement, and test every change myself against actual project requirements.
          </p>

          {project.learningResources && project.learningResources.length > 0 ? (
            <div className="space-y-2.5">
              {project.learningResources.map((res, idx) =>
                isTodoText(res.howUsed) ? (
                  <StoryPlaceholder
                    key={idx}
                    label={res.name}
                    text={res.howUsed}
                  />
                ) : (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/70 bg-card/60 px-4 py-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 text-[11px] font-semibold text-secondary">
                        {res.kind}
                      </span>
                      <span className="text-sm font-bold text-foreground">{res.name}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/85">{res.howUsed}</p>
                  </div>
                )
              )}
            </div>
          ) : (
            <StoryPlaceholder
              label="Learning Resources Needed"
              text={`List the official docs, YouTube tutorials, GitHub issues, or AI tools you used while building ${project.title}.`}
            />
          )}
        </div>
      ),
    });

    // H. Architecture & Technical Deep Dive
    const techItems =
      project.technologies && project.technologies.length > 0
        ? project.technologies
        : project.tags || [];
    if (project.architectureDeepDive || project.architecture || techItems.length > 0 || isBrainTumorXai) {
      const deepDiveData = project.architectureDeepDive || {
        overview: project.architecture,
      };
      list.push({
        id: "architecture-deep-dive",
        title: "Architecture & Technical Deep Dive",
        content: (
          <div className="space-y-6">
            <ArchitectureDeepDive data={deepDiveData} />

            {!project.architectureDeepDive && project.architecture && (
              <ArticleProse content={project.architecture} />
            )}

            {isBrainTumorXai && (
              <pre className="p-4 rounded-lg border border-border bg-muted/40 overflow-x-auto text-sm font-mono leading-relaxed text-foreground">
                <code>{`# Anatomical Hadamard Gating\nbrain_mask = dynamic_otsu_contour(mri_slice)\nsaliency_map = relu(grad_cam_plus_plus(densenet121, mri_slice))\nanatomical_xai = saliency_map * brain_mask`}</code>
              </pre>
            )}

            {project.architectureImage && (
              <figure className="my-4 border border-border rounded-lg overflow-hidden">
                <img
                  src={project.architectureImage}
                  alt={`${project.title} architecture diagram`}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="w-full h-auto object-contain max-h-[480px]"
                />
                <figcaption className="px-4 py-2 text-xs text-muted-foreground bg-muted/30">
                  System architecture overview for {project.title}.
                </figcaption>
              </figure>
            )}

            {techItems.length > 0 && (
              <div className="space-y-2 pt-2">
                <h3 className="text-lg font-semibold text-foreground">Technology Stack</h3>
                <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base leading-7 text-foreground/90 columns-1 sm:columns-2">
                  {techItems.map((tech, idx) => (
                    <li key={idx} className="break-inside-avoid">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ),
      });
    }

    // I. Results & Implementation
    if (project.implementationStatus || project.results || isBrainTumorXai || isTrustMoss) {
      list.push({
        id: "results-implementation",
        title: "Results & Implementation Status",
        content: (
          <div className="space-y-6">
            {isBrainTumorXai && (
              <div className="overflow-x-auto border border-border rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Model</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Accuracy</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Precision</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Recall</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">F1</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">ConvNeXt-Small</th>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: individual accuracy]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: precision]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: recall]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: F1]</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">InceptionV3</th>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: individual accuracy]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: precision]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: recall]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: F1]</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">DenseNet121</th>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: individual accuracy]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: precision]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: recall]</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">[TODO: F1]</td>
                    </tr>
                    <tr className="bg-primary/5 font-semibold">
                      <th scope="row" className="py-3 px-4 text-foreground">Heterogeneous Tri-Ensemble (10-Pass TTA)</th>
                      <td className="py-3 px-4 text-primary">98.88%</td>
                      <td className="py-3 px-4 text-primary">98.85%</td>
                      <td className="py-3 px-4 text-primary">98.80%</td>
                      <td className="py-3 px-4 text-primary">98.75%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {isTrustMoss && (
              <div className="overflow-x-auto border border-border rounded-lg">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Metric</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Baseline</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">TrustMoss</th>
                      <th scope="col" className="py-3 px-4 font-semibold text-foreground">Improvement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">P95 Retrieval Latency</th>
                      <td className="py-3 px-4">120ms – 250ms</td>
                      <td className="py-3 px-4 text-primary font-semibold">&lt; 15ms</td>
                      <td className="py-3 px-4">90% faster</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">End-to-End P95 Overhead</th>
                      <td className="py-3 px-4">650ms – 1200ms</td>
                      <td className="py-3 px-4 text-primary font-semibold">&lt; 45ms</td>
                      <td className="py-3 px-4">93% reduction</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">Groundedness Verification</th>
                      <td className="py-3 px-4">350ms – 700ms</td>
                      <td className="py-3 px-4 text-primary font-semibold">&lt; 5ms</td>
                      <td className="py-3 px-4">98.5% lower overhead</td>
                    </tr>
                    <tr>
                      <th scope="row" className="py-3 px-4 font-medium text-foreground">Incident Remediation (MTTR)</th>
                      <td className="py-3 px-4">4.2 minutes</td>
                      <td className="py-3 px-4 text-primary font-semibold">18 seconds</td>
                      <td className="py-3 px-4">93% reduction</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {project.implementationStatus && (
              <ImplementationStatusMatrix status={project.implementationStatus} />
            )}

            {project.results && <ArticleProse content={project.results} />}
          </div>
        ),
      });
    }

    // J. Hands-on Experience – What I Gained
    if (project.learnings || (project.handsOnExperience && project.handsOnExperience.length > 0)) {
      list.push({
        id: "hands-on-experience",
        title: "Hands-On Experience — What I Gained",
        content: (
          <div className="space-y-4">
            {project.learnings && <ArticleProse content={project.learnings} />}
            {project.handsOnExperience && project.handsOnExperience.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90">
                {project.handsOnExperience.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ),
      });
    }

    // K. Reflection – What I Would Improve
    const ref = project.reflection;
    list.push({
      id: "reflection",
      title: "Reflection — What I Would Improve",
      content: (
        <div className="space-y-4">
          {ref?.doDifferently && ref.doDifferently.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm font-bold text-foreground">What I Would Do Differently</p>
              {ref.doDifferently.map((item, idx) =>
                isTodoText(item) ? (
                  <StoryPlaceholder key={idx} label="Personal Reflection Needed" text={item} />
                ) : (
                  <p key={idx} className="text-base leading-7 text-foreground/90">
                    • {item}
                  </p>
                )
              )}
            </div>
          ) : (
            <StoryPlaceholder
              label="Personal Reflection Needed"
              text={`Add what architectural decisions you would revisit or improve if building ${project.title} again.`}
            />
          )}

          {ref?.currentLimitations && ref.currentLimitations.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-foreground">Current Limitations</p>
              <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90">
                {ref.currentLimitations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {ref?.nextToExplore && ref.nextToExplore.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-foreground">Next to Explore</p>
              <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90">
                {ref.nextToExplore.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    });

    // L. Interview Preparation
    if (project.interviewPrep) {
      list.push({
        id: "interview-prep",
        title: "Interview Preparation",
        content: <InterviewPrepPanel prep={project.interviewPrep} />,
      });
    }

    // Links / References
    if (project.github_url || project.deployed_url || project.doc_url) {
      list.push({
        id: "links-references",
        title: "Links & References",
        content: (
          <ul className="list-disc pl-6 space-y-2 text-base leading-7">
            {project.github_url && (
              <li>
                Source Code:{" "}
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  {project.github_url} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            )}
            {project.deployed_url && (
              <li>
                Live Deployment:{" "}
                <a
                  href={project.deployed_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  {project.deployed_url} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            )}
            {project.doc_url && (
              <li>
                Training Notebook / Documentation:{" "}
                <a
                  href={project.doc_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  {project.doc_url} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            )}
          </ul>
        ),
      });
    }

    return list;
  }, [project]);

  const tocItems: TocSectionItem[] = useMemo(
    () =>
      sections.map((s) => ({
        id: s.id,
        title: s.title,
        subsections: s.subsections?.map((sub) => ({ id: sub.id, title: sub.title })),
      })),
    [sections]
  );

  const allObservedIds = useMemo(() => {
    const ids: string[] = [];
    tocItems.forEach((s) => {
      ids.push(s.id);
      s.subsections?.forEach((sub) => ids.push(sub.id));
    });
    return ids;
  }, [tocItems]);

  const [activeId, setActiveId] = useState<string>(allObservedIds[0] || "overview");

  useEffect(() => {
    if (allObservedIds.length > 0) {
      setActiveId(allObservedIds[0]);
    }
  }, [allObservedIds]);

  useEffect(() => {
    if (allObservedIds.length === 0) return;

    const visibleSet = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        });

        const firstVisible = allObservedIds.find((id) => visibleSet.has(id));
        if (firstVisible) {
          setActiveId(firstVisible);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: [0, 0.25],
      }
    );

    allObservedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [allObservedIds]);

  const handleTocClick = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      if (!previewProject) {
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  const { prevProject, nextProject } = useMemo(() => {
    if (previewProject || !project || allProjects.length === 0) {
      return { prevProject: null, nextProject: null };
    }
    const sorted = [...allProjects].sort(
      (a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
    );
    const idx = sorted.findIndex(
      (p) => p.slug === project.slug || p.id === project.id
    );
    if (idx === -1) return { prevProject: null, nextProject: null };
    return {
      prevProject: idx > 0 ? sorted[idx - 1] : null,
      nextProject: idx < sorted.length - 1 ? sorted[idx + 1] : null,
    };
  }, [allProjects, project, previewProject]);

  if (isLoading && !project) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground font-medium">Loading engineering story...</p>
      </div>
    );
  }

  if (!project && !isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 max-w-xl mx-auto text-center space-y-6">
        <SEO title="Project Not Found | Bhola Yadav" description="Project journey not found." />
        <h1 className="text-3xl font-bold">Project Story Not Found</h1>
        <p className="text-muted-foreground">
          The requested engineering journey could not be found or has not been published yet.
        </p>
        <button
          type="button"
          onClick={() => navigate("/my-work")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Work
        </button>
      </div>
    );
  }

  if (!project) return null;

  const displayTags = Array.from(
    new Set([...(project.tags || []), ...(project.technologies?.slice(0, 4) || [])])
  );

  return (
    <>
      <SEO
        title={`${project.title} | Project Journey`}
        description={project.shortDescription || project.description}
      />

      <DocLayout
        tocItems={tocItems}
        activeId={activeId}
        onTocClick={handleTocClick}
        topBar={
          !previewProject ? (
            <Link
              to="/my-work"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              <ArrowLeft className="w-4 h-4" /> Back to My Work
            </Link>
          ) : undefined
        }
      >
        {/* A. Project Introduction Header */}
        <header className="space-y-6 mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-foreground">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="text-lg leading-7 text-foreground/85">
              {project.shortDescription}
            </p>
          )}

          {/* Metadata Row */}
          <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {project.role && (
              <div>
                <dt className="inline font-semibold text-foreground">Role: </dt>
                <dd className="inline">{project.role}</dd>
              </div>
            )}
            {project.category && (
              <div>
                <dt className="inline font-semibold text-foreground">Category: </dt>
                <dd className="inline">{project.category}</dd>
              </div>
            )}
            {project.status && (
              <div>
                <dt className="inline font-semibold text-foreground">Status: </dt>
                <dd className="inline">{project.status}</dd>
              </div>
            )}
            {project.period && (
              <div>
                <dt className="inline font-semibold text-foreground">Timeline: </dt>
                <dd className="inline">{project.period}</dd>
              </div>
            )}
          </dl>

          {/* Flat Tech Chips */}
          {displayTags.length > 0 && (
            <ul aria-label="Project tags" className="flex flex-wrap gap-2">
              {displayTags.map((tag, idx) => (
                <li
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-muted text-foreground/90"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {/* External Links */}
          {(project.deployed_url || project.github_url || project.doc_url) && (
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-semibold">
              {project.deployed_url && (
                <a
                  href={project.deployed_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  GitHub Repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.doc_url && (
                <a
                  href={project.doc_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Report / Notebook <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Hero Figure */}
          <figure className="my-8 border border-border rounded-lg overflow-hidden bg-muted/20">
            <img
              src={project.image || defaultImage}
              alt={`${project.title} preview banner`}
              width={1200}
              height={675}
              loading="lazy"
              className="w-full h-auto max-h-[420px] object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = defaultImage;
              }}
            />
            <figcaption className="px-4 py-2.5 text-xs text-muted-foreground bg-muted/30">
              {project.projectType || "Engineering Journey"} — {project.title}
            </figcaption>
          </figure>
        </header>

        {/* Sections B–L */}
        {sections.map((section, idx) => (
          <Fragment key={section.id}>
            {idx > 0 && <hr className="my-12 border-border/60" />}
            <section
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-24 space-y-5"
            >
              <h2
                id={`${section.id}-heading`}
                className="text-2xl font-bold tracking-tight text-foreground scroll-mt-24"
              >
                {section.title}
              </h2>

              {section.content}

              {section.subsections &&
                section.subsections.map((sub) => (
                  <div key={sub.id} className="pt-3 space-y-3">
                    <h3
                      id={sub.id}
                      className="text-xl font-semibold tracking-tight text-foreground scroll-mt-24"
                    >
                      {sub.title}
                    </h3>
                    {sub.content}
                  </div>
                ))}
            </section>
          </Fragment>
        ))}

        {/* Bottom Prev / Next Project Navigation */}
        {!previewProject && (prevProject || nextProject) && (
          <nav
            aria-label="Project navigation"
            className="mt-16 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm"
          >
            <div>
              {prevProject && (
                <Link
                  to={`/my-work/${prevProject.slug}`}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                      Previous Story
                    </span>
                    <span className="font-semibold text-foreground">{prevProject.title}</span>
                  </span>
                </Link>
              )}
            </div>

            <div className="sm:text-right">
              {nextProject && (
                <Link
                  to={`/my-work/${nextProject.slug}`}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                      Next Story
                    </span>
                    <span className="font-semibold text-foreground">{nextProject.title}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </div>
          </nav>
        )}
      </DocLayout>
    </>
  );
};

export default ProjectDetailPage;
