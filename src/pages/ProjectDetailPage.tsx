import { Fragment, ReactNode, useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProjectBySlug, useProjects } from "@/lib/api";
import { Project } from "@/lib/initialData";
import SEO from "@/components/SEO";
import { DocLayout } from "@/components/docs/DocLayout";
import { TocSectionItem } from "@/components/docs/TableOfContents";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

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

        // Handle lead sentence followed by list lines in the same paragraph block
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

const TodoPlaceholder = ({ label }: { label: string }) => (
  <span className="inline-block font-mono text-xs px-2 py-0.5 rounded bg-muted text-foreground/80">
    {label}
  </span>
);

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

  // Build single-source-of-truth sections array for both sidebar ToC and article content
  const sections: DocSection[] = useMemo(() => {
    if (!project) return [];

    const isBrainTumorXai = project.slug === "brain-tumor-xai";
    const isTrustMoss = project.slug === "trustmoss";
    const list: DocSection[] = [];

    // 1. Overview
    if (project.description) {
      list.push({
        id: "overview",
        title: "Overview",
        content: (
          <div className="space-y-4">
            <ArticleProse content={project.description} />
            {isBrainTumorXai && (
              <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/90 my-4">
                Designed for clinical safety and auditability: combines 98.88% diagnostic classification on BraTS 2019 with anatomical tissue-gated saliency so clinicians never rely on skull-edge artifacts.
              </blockquote>
            )}
          </div>
        ),
      });
    }

    // 2. Problem Statement
    if (project.problem && project.problem.trim()) {
      list.push({
        id: "problem-statement",
        title: "Problem Statement",
        content: (
          <div className="space-y-4">
            <ArticleProse content={project.problem} />
          </div>
        ),
      });
    }

    // 3. Dataset (explicit section for ML projects like BrainTumorXAI)
    if (isBrainTumorXai) {
      list.push({
        id: "dataset",
        title: "Dataset",
        content: (
          <div className="space-y-4">
            <p className="text-base leading-7 text-foreground/90">
              Evaluated on the benchmark <strong className="font-semibold text-foreground">BraTS 2019</strong> brain MRI dataset across four diagnostic classes: Glioma, Meningioma, Pituitary Tumor, and No Tumor.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90">
              <li>
                <strong className="font-semibold text-foreground">Validation Cohort:</strong> 1,269 isolated validation MRI scans.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Preprocessing Pipeline:</strong> Min-max intensity normalization paired with dynamic Otsu contour isolation to remove non-brain cranial tissue.
              </li>
              <li>
                <strong className="font-semibold text-foreground">Training / Test Split Breakdown:</strong>{" "}
                <TodoPlaceholder label="TODO: add training & test split counts" />
              </li>
              <li>
                <strong className="font-semibold text-foreground">Class Distribution & Input Resolution:</strong>{" "}
                <TodoPlaceholder label="TODO: add per-class MRI counts and input tensor resolution" />
              </li>
            </ul>
          </div>
        ),
      });
    }

    // 4. Methodology (h3 per model for BrainTumorXAI; Approach + Architecture subsections for all others)
    if (isBrainTumorXai) {
      list.push({
        id: "methodology",
        title: "Methodology",
        content: (
          <div className="space-y-4">
            <ArticleProse content={project.approach} />
            {project.architecture && (
              <div className="pt-2">
                <ArticleProse content={project.architecture} />
              </div>
            )}
          </div>
        ),
        subsections: [
          {
            id: "model-convnext",
            title: "ConvNeXt-Small",
            content: (
              <div className="space-y-2">
                <p className="text-base leading-7 text-foreground/90">
                  Assigned the primary <strong className="font-semibold text-foreground">39%</strong> ensemble voting weight after Nelder-Mead simplex optimization. Captures modern spatial convolutional patch representations across tumor texture boundaries.
                </p>
                <p className="text-sm text-foreground/80">
                  Backbone hyperparameters & training schedule: <TodoPlaceholder label="TODO: add learning rate, epochs, and batch size" />
                </p>
              </div>
            ),
          },
          {
            id: "model-inception",
            title: "InceptionV3",
            content: (
              <div className="space-y-2">
                <p className="text-base leading-7 text-foreground/90">
                  Assigned a <strong className="font-semibold text-foreground">32%</strong> ensemble voting weight. Provides multi-scale spatial receptive fields capable of capturing varying lesion sizes across axial, coronal, and sagittal MRI slices.
                </p>
                <p className="text-sm text-foreground/80">
                  Fine-tuned layer configuration: <TodoPlaceholder label="TODO: add frozen vs unfrozen layer count" />
                </p>
              </div>
            ),
          },
          {
            id: "model-densenet",
            title: "DenseNet121",
            content: (
              <div className="space-y-2">
                <p className="text-base leading-7 text-foreground/90">
                  Assigned a <strong className="font-semibold text-foreground">29%</strong> ensemble voting weight and serves as the primary feature extraction backbone for Brain-Masked Grad-CAM++ gradient computation via dense layer-wise feature reuse.
                </p>
                <p className="text-sm text-foreground/80">
                  Feature target layer details: <TodoPlaceholder label="TODO: add target convolutional layer name" />
                </p>
              </div>
            ),
          },
        ],
      });
    } else if (project.approach || project.architecture || project.architectureImage) {
      const subItems: DocSubsection[] = [];
      if (project.approach && project.approach.trim()) {
        subItems.push({
          id: "methodology-approach",
          title: "Engineering Approach",
          content: <ArticleProse content={project.approach} />,
        });
      }
      if ((project.architecture && project.architecture.trim()) || project.architectureImage) {
        subItems.push({
          id: "methodology-architecture",
          title: "System Architecture",
          content: (
            <div className="space-y-4">
              {project.architecture && <ArticleProse content={project.architecture} />}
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
            </div>
          ),
        });
      }

      list.push({
        id: "methodology",
        title: "Methodology",
        subsections: subItems,
      });
    }

    // 5. Explainability (XAI) Approach (BrainTumorXAI) or Key Features (all projects)
    if (isBrainTumorXai) {
      list.push({
        id: "explainability-xai",
        title: "Explainability (XAI) Approach",
        content: (
          <div className="space-y-4">
            <p className="text-base leading-7 text-foreground/90">
              Standard Grad-CAM visualizations often attribute high importance to cranial bone structures outside the brain parenchyma. BrainTumorXAI addresses this via <strong className="font-semibold text-foreground">Brain-Masked Grad-CAM++</strong>: second-order spatial gradients are computed and multiplicatively gated using dynamic Otsu contour tissue masks (Hadamard gating), eliminating 100% of skull-edge leakage.
            </p>
            <pre className="p-4 rounded-lg border border-border bg-muted/40 overflow-x-auto text-sm font-mono leading-relaxed text-foreground">
              <code>{`# Anatomical Hadamard Gating\nbrain_mask = dynamic_otsu_contour(mri_slice)\nsaliency_map = relu(grad_cam_plus_plus(densenet121, mri_slice))\nanatomical_xai = saliency_map * brain_mask`}</code>
            </pre>
            {(project.keyFeatures || project.highlights) && (
              <ul className="list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90">
                {(project.keyFeatures || project.highlights || []).map((feat, idx) =>
                  renderListItem(feat, idx)
                )}
              </ul>
            )}
          </div>
        ),
      });
    } else if (
      (project.keyFeatures && project.keyFeatures.length > 0) ||
      (project.highlights && project.highlights.length > 0)
    ) {
      const items = project.keyFeatures?.length ? project.keyFeatures : project.highlights || [];
      list.push({
        id: "key-features",
        title: "Key Features",
        content: (
          <ul className="list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90">
            {items.map((feat, idx) => renderListItem(feat, idx))}
          </ul>
        ),
      });
    }

    // 6. Results (Comparison Table for BrainTumorXAI & TrustMoss benchmarks + Prose)
    if (isBrainTumorXai) {
      list.push({
        id: "results",
        title: "Results",
        content: (
          <div className="space-y-6">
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
                    <th scope="row" className="py-3 px-4 font-medium text-foreground">ConvNeXt-Small (39% weight)</th>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add accuracy" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add precision" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add recall" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add F1" /></td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-medium text-foreground">InceptionV3 (32% weight)</th>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add accuracy" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add precision" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add recall" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add F1" /></td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-3 px-4 font-medium text-foreground">DenseNet121 (29% weight)</th>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add accuracy" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add precision" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add recall" /></td>
                    <td className="py-3 px-4"><TodoPlaceholder label="TODO: add F1" /></td>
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
            {project.results && <ArticleProse content={project.results} />}
          </div>
        ),
      });
    } else if (project.results && project.results.trim()) {
      list.push({
        id: "results",
        title: "Results",
        content: (
          <div className="space-y-6">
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
            <ArticleProse content={project.results} />
          </div>
        ),
      });
    }

    // 7. Tech Stack
    const techItems =
      project.technologies && project.technologies.length > 0
        ? project.technologies
        : project.tags || [];
    if (techItems.length > 0) {
      list.push({
        id: "tech-stack",
        title: "Tech Stack",
        content: (
          <div className="space-y-4">
            <ul className="list-disc pl-6 space-y-1.5 text-base leading-7 text-foreground/90 columns-1 sm:columns-2">
              {techItems.map((tech, idx) => (
                <li key={idx} className="break-inside-avoid">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ),
      });
    }

    // 8. Challenges & Learnings (with h3 subsections)
    const hasChallenges = Boolean(project.challenges && project.challenges.trim());
    const hasSolutions = Boolean(project.solutions && project.solutions.trim());
    const hasLearnings = Boolean(project.learnings && project.learnings.trim());
    if (hasChallenges || hasSolutions || hasLearnings) {
      const challengeSubs: DocSubsection[] = [];
      if (hasChallenges || hasSolutions) {
        challengeSubs.push({
          id: "challenges-and-solutions",
          title: "Technical Challenges & Solutions",
          content: (
            <div className="space-y-4">
              {hasChallenges && <ArticleProse content={project.challenges} />}
              {hasSolutions && <ArticleProse content={project.solutions} />}
            </div>
          ),
        });
      }
      if (hasLearnings) {
        challengeSubs.push({
          id: "key-learnings",
          title: "Key Learnings",
          content: <ArticleProse content={project.learnings} />,
        });
      }

      list.push({
        id: "challenges-and-learnings",
        title: "Challenges & Learnings",
        subsections: challengeSubs,
      });
    }

    // 9. Future Work
    list.push({
      id: "future-work",
      title: "Future Work",
      content: isBrainTumorXai ? (
        <ul className="list-disc pl-6 space-y-2 text-base leading-7 text-foreground/90">
          <li>
            Multi-center external clinical dataset validation:{" "}
            <TodoPlaceholder label="TODO: add external validation plan & IRB target" />
          </li>
          <li>
            3D volumetric NIfTI / DICOM series inference support:{" "}
            <TodoPlaceholder label="TODO: add 3D segmentation benchmark goal" />
          </li>
          <li>
            Direct DICOMweb PACS orthanc connector integration:{" "}
            <TodoPlaceholder label="TODO: add hospital integration milestone" />
          </li>
        </ul>
      ) : (
        <p className="text-base leading-7 text-foreground/90">
          Planned roadmap & next engineering milestones:{" "}
          <TodoPlaceholder label={`TODO: add planned future improvements for ${project.title}`} />
        </p>
      ),
    });

    // 10. Links / References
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

  // Sync default active section when project changes
  useEffect(() => {
    if (allObservedIds.length > 0) {
      setActiveId(allObservedIds[0]);
    }
  }, [allObservedIds]);

  // IntersectionObserver scroll-spy across all h2 section & h3 subsection headings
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

  // Previous / Next project navigation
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
        <p className="text-sm text-muted-foreground font-medium">Loading engineering documentation...</p>
      </div>
    );
  }

  if (!project && !isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 max-w-xl mx-auto text-center space-y-6">
        <SEO title="Project Not Found | Bhola Yadav" description="Project case study not found." />
        <h1 className="text-3xl font-bold">Case Study Not Found</h1>
        <p className="text-muted-foreground">
          The requested project documentation could not be found or has not been published yet.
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
        title={`${project.title} | Case Study`}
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
        {/* Document Header Block */}
        <header className="space-y-6 mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-foreground">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="text-lg leading-7 text-foreground/85">
              {project.shortDescription}
            </p>
          )}

          {/* Clean Metadata Row */}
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
            {project.period && (
              <div>
                <dt className="inline font-semibold text-foreground">Timeline: </dt>
                <dd className="inline">{project.period}</dd>
              </div>
            )}
          </dl>

          {/* Tag List as Borderless Flat Chips */}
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

          {/* External Action Links as Real Anchors */}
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
              {project.projectType || "Engineering Case Study"} — {project.title}
            </figcaption>
          </figure>
        </header>

        {/* Documentation Sections (Separated solely by <hr>, zero cards/boxes/shadows) */}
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
                      Previous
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
                      Next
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
