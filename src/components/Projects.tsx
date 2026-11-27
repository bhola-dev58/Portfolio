import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Globe, X, FileText, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { useProjects } from "@/lib/api";
import { Project } from "@/lib/initialData";

const MAX_VISIBLE = 6;

/* ── Variants ─────────────────────────────────────────────────────────────── */
const heading = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const CATEGORIES = ["All", "Full Stack", "AI / ML", "Java", "Python"];

/* ── Main component ───────────────────────────────────────────────────────── */
export const Projects = ({ showAll = false }: { showAll?: boolean }) => {
    const { data: projects = [] } = useProjects();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

    const filteredProjects = projects.filter((project) => {
        if (selectedCategory === "All" || selectedCategory === "Full Stack") return true;
        return project.tags?.some((tag) =>
            tag.toLowerCase().includes(selectedCategory.toLowerCase())
        );
    });

    const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, MAX_VISIBLE);
    const hasMore = !showAll && filteredProjects.length > MAX_VISIBLE;

    return (
        <section id="projects" className="py-16  px-4 sm:px-6 lg:px-8 flex items-center justify-center ">
            <div className="container px-0 mx-auto">
                {showAll && (
                    <div className="max-w-6xl mx-auto mb-6">
                        <Link
                            to="/"
                            state={{ scrollTo: "projects" }}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back to Home</span>
                        </Link>
                    </div>
                )}

                {/* Heading */}
                <motion.h2
                    variants={heading}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-4xl md:text-5xl font-bold mb-8 text-center"
                >
                    Featured <span className="text-gradient">Projects</span>
                </motion.h2>

                {/* Category Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-2 mb-12"
                >
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === cat
                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Responsive Grid Layout */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visibleProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="h-full"
                            >
                                <ProjectCard project={project} onOpenModal={() => setActiveModalProject(project)} />
                            </motion.div>
                        ))}
                    </div>

                    {hasMore && (
                        <div className="mt-8 text-center">
                            <Link
                                to="/projects/all"
                                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-xs sm:text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-md"
                            >
                                <span>See More</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Interactive Project Preview Modal */}
            <AnimatePresence>
                {activeModalProject && (
                    <div
                        onClick={() => setActiveModalProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm cursor-pointer"
                    >
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-card border border-border shadow-2xl rounded-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto cursor-default"
                        >
                            <button
                                onClick={() => setActiveModalProject(null)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-muted/60 hover:bg-muted text-foreground transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="inline-block px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-semibold mb-3">
                                {activeModalProject.period}
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                                {activeModalProject.title}
                            </h3>

                            <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                                {activeModalProject.description}
                            </p>

                            <h4 className="text-lg font-bold text-primary mb-3">Key Highlights & Architecture:</h4>
                            <ul className="space-y-3 mb-6">
                                {activeModalProject.highlights.map((h, i) => (
                                    <li key={i} className="text-sm md:text-base text-foreground/90 flex items-start">
                                        <span className="text-secondary mr-2 shrink-0 font-bold">▸</span>
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {activeModalProject.tags.map((tag, i) => (
                                    <Badge key={i} variant="outline" className="border-primary/50 text-primary text-xs font-semibold px-3 py-1">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                                {activeModalProject.deployed_url && (
                                    <a
                                        href={activeModalProject.deployed_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 shadow-md transition-all text-sm"
                                    >
                                        <Globe className="w-4 h-4" /> Visit Live Site
                                    </a>
                                )}
                                {activeModalProject.github_url && (
                                    <a
                                        href={activeModalProject.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-sm"
                                    >
                                        <ExternalLink className="w-4 h-4" /> View Source Code
                                    </a>
                                )}
                                {activeModalProject.slug && (
                                    <Link
                                        to={`/my-work/${activeModalProject.slug}`}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-md transition-all text-sm"
                                    >
                                        <FileText className="w-4 h-4" /> Read Case Study
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

/* ── Project card ─────────────────────────────────────────────────────────── */
const ProjectCard = ({ project, onOpenModal }: { project: Project; onOpenModal: () => void }) => {
    const summary = project.shortDescription || project.description;
    const tags = project.tags || project.technologies || [];
    const MAX_TAGS = 3;
    const visibleTags = tags.slice(0, MAX_TAGS);
    const remainingTagsCount = tags.length - MAX_TAGS;
    const roleLabel = project.role || project.projectType || project.status || "Featured Build";
    const categoryLabel = project.category || "Project";

    return (
        <div
            onClick={onOpenModal}
            className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/90 text-left shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] focus-within:ring-2 focus-within:ring-primary/40 focus-within:ring-offset-2 focus-within:ring-offset-background"
        >
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal();
                }}
                className="flex flex-1 w-full cursor-pointer flex-col text-left focus:outline-none"
            >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                    {project.image && (
                        <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                    )}
                </div>

                <div className="flex flex-1 w-full flex-col p-3.5 pb-2.5 sm:p-4 sm:pb-3">
                    <div className="flex min-h-[2.5rem] items-center">
                        <h3 className="line-clamp-2 w-full text-sm font-bold text-card-foreground transition-colors group-hover:text-primary">
                            {project.title}
                        </h3>
                    </div>

                    <div className="mt-0.5 flex min-h-[2.25rem] items-center">
                        <p className="line-clamp-2 w-full text-xs leading-snug text-muted-foreground">
                            {summary}
                        </p>
                    </div>

                    <div className="mt-1.5 flex min-h-[1.375rem] flex-wrap items-center gap-1.5">
                        {visibleTags.map((tag, i) => (
                            <span
                                key={i}
                                className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary"
                            >
                                {tag}
                            </span>
                        ))}
                        {remainingTagsCount > 0 && (
                            <span
                                className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                                title={tags.slice(MAX_TAGS).join(", ")}
                            >
                                +{remainingTagsCount}
                            </span>
                        )}
                    </div>

                    <div className="mt-1.5 flex min-h-[1rem] items-center">
                        <p className="w-full truncate text-[11px] text-muted-foreground/80">
                            {roleLabel}
                        </p>
                    </div>
                </div>
            </button>

            <div className="mt-auto px-3.5 pb-3.5 sm:px-4 sm:pb-4">
                <div className="border-t border-border/60 pt-2.5">
                    <div className="flex min-h-[1.25rem] flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/15 px-2 py-0.5 text-[10px] font-semibold text-secondary">
                                {categoryLabel}
                            </span>
                            {project.slug && (
                                <Link
                                    to={`/my-work/${project.slug}`}
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                    <FileText className="h-2.5 w-2.5 shrink-0" />
                                    <span>Read Case Study</span>
                                </Link>
                            )}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground">
                            <Clock className="h-3 w-3 shrink-0 text-secondary" />
                            <span>{project.period}</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};